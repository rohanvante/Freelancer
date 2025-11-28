import React, { useState } from "react";
import ChatbotModal from "../components/common/ChatbotModal";

export default function ServicesPage() {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");

  const onOpen = (text) => { setPrompt(text); setOpen(true); };

  const services = [
    { title: "Web & Mobile", desc: "Product development with React, React Native, Flutter and backend APIs." },
    { title: "Design", desc: "UI/UX, branding and visual systems." },
    { title: "AI & Data", desc: "Custom ML models, data pipelines and analytics." },
  ];

  return (
    <div className="min-h-screen bg-[#111518] text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-4">Services</h1>
        <p className="text-gray-300 mb-6">We offer end-to-end services across product, design and AI.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={i} className="bg-[#071827] border border-[#0f2732] p-6 rounded-xl">
              <h3 className="text-white font-semibold">{s.title}</h3>
              <p className="text-gray-300 mt-2">{s.desc}</p>
              <div className="mt-4 flex justify-end">
                <button onClick={() => onOpen(`Tell me about ${s.title} services`)} className="bg-green-600 px-4 py-2 rounded-md text-white">Chat</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ChatbotModal isOpen={open} onClose={() => setOpen(false)} initialMessage={prompt} />
    </div>
  );
}
