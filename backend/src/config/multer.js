// src/config/multer.js
import multer from "multer";
import path from "path";
import fs from "fs";

const rootUpload = path.join(process.cwd(), "uploads");

// ensure folders exist
const ensure = (p) => { if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true }); };
ensure(rootUpload);
ensure(path.join(rootUpload, "resumes"));
ensure(path.join(rootUpload, "coverletters"));
ensure(path.join(rootUpload, "videos"));
ensure(path.join(rootUpload, "projects"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // route uses fieldname to decide
    const map = {
      resume: "resumes",
      coverLetter: "coverletters",
      interviewVideo: "videos",
      projectFile: "projects",
    };
    const folder = map[file.fieldname] || "others";
    const dest = path.join(rootUpload, folder);
    ensure(dest);
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/\s+/g, "_");
    cb(null, `${Date.now()}-${safe}`);
  },
});

export const uploadFields = multer({ storage });
export default { uploadFields, rootUpload };
