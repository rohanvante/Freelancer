import React from "react";
import ChatbotModal from "../components/common/ChatbotModal";
import { useState } from "react";

export default function FeaturesPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");

  return (
    <div className="min-h-screen bg-[#111518] text-white">
      <main className="max-w-6xl mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold">Features</h1>
          <p className="text-gray-300 mt-2">Explore platform features designed to help clients and freelancers collaborate better.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard title="AI Job Matching" body="Get personalized job recommendations based on skills and past work." onAsk={() => { setPrompt("Tell me about AI job matching"); setIsOpen(true); }} />
          <FeatureCard title="Secure Payments" body="Escrow-backed payments to keep both parties safe." onAsk={() => { setPrompt("How do payments work?"); setIsOpen(true); }} />
          <FeatureCard title="Project Tracking" body="Milestones, file submissions and messaging in one place." onAsk={() => { setPrompt("Explain project tracking"); setIsOpen(true); }} />
        </div>
      </main>

      <ChatbotModal isOpen={isOpen} onClose={() => setIsOpen(false)} initialMessage={prompt} />
    </div>
  );
}

function FeatureCard({ title, body, onAsk }) {
  return (
    <div className="bg-[#071827] border border-[#0f2732] p-6 rounded-xl">
      <h3 className="text-white text-xl font-semibold">{title}</h3>
      <p className="text-gray-300 mt-2">{body}</p>
      <div className="mt-4 flex justify-end">
        <button onClick={onAsk} className="bg-indigo-600 px-4 py-2 rounded-md text-white">Ask AI</button>
      </div>
    </div>
  );
}
