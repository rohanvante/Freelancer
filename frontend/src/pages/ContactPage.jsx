import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    // mock send - you can wire to your API
    console.log("contact", form);
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#111518] text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-4">Contact</h1>
        <p className="text-gray-300 mb-6">Have a question or need support? Send us a message.</p>

        <form onSubmit={submit} className="bg-[#071827] border border-[#0f2732] rounded-xl p-6">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full p-3 mb-3 rounded-md bg-[#06121a] border border-[#0f2732] text-gray-200" />
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full p-3 mb-3 rounded-md bg-[#06121a] border border-[#0f2732] text-gray-200" />
          <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Message" className="w-full p-3 mb-3 rounded-md bg-[#06121a] border border-[#0f2732] text-gray-200" rows={6} />
          <div className="flex justify-end">
            <button type="submit" className="bg-indigo-600 px-5 py-2 rounded-md text-white">Send Message</button>
          </div>
          {sent && <div className="mt-3 text-green-400">Message sent (mock)</div>}
        </form>
      </div>
    </div>
  );
}
