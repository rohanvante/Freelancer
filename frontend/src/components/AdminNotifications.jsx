// frontend/src/components/AdminNotifications.jsx
import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const s = io(SOCKET_URL);
    setSocket(s);

    // Join admin room
    s.on("connect", () => {
      console.log("Admin connected to socket:", s.id);
      s.emit("joinRoom", "admins");
    });

    // Receive real-time notifications
    s.on("new_notification", (data) => {
      console.log("NEW NOTIFICATION:", data); // for debugging
      setNotifications((prev) => [data, ...prev]); // show latest first
    });

    return () => {
      s.disconnect();
    };
  }, []);

  if (notifications.length === 0) {
    return (
      <div className="bg-gray-900 text-gray-400 p-4 rounded-md">
        No notifications yet...
      </div>
    );
  }

  return (
    <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
      <h2 className="text-white text-lg mb-3">📢 New Notifications</h2>

      <div className="space-y-3">
        {notifications.map((n, index) => (
          <div
            key={index}
            className="bg-gray-800 p-3 rounded-md border border-gray-700"
          >
            <div className="text-white font-semibold">
              Freelancer: {n.freelancer.name}
            </div>
            <div className="text-gray-300 text-sm">
              Email: {n.freelancer.email}
            </div>
            <div className="text-gray-300 text-sm">
              Job ID: {n.jobId}
            </div>
            <div className="text-gray-500 text-xs">
              {new Date(n.createdAt).toLocaleString()}
            </div>

            {n.freelancer.resumeUrl && (
              <a
                href={n.freelancer.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 text-sm mt-2 inline-block underline"
              >
                View Resume
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
