"use client";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Users, Plus, Linkedin, Mail, Phone } from "lucide-react";

export default function ContactsPage() {
  const { isSignedIn } = useUser();
  const [contacts, setContacts] = useState<any[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", title: "", company: "", linkedinUrl: "", email: "" });

  useEffect(() => {
    if (!isSignedIn) return;
    fetch("/api/contacts").then(r => r.json()).then(setContacts).catch(() => {});
  }, [isSignedIn]);

  const addContact = async () => {
    const res = await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      const c = await res.json();
      setContacts(prev => [c, ...prev]);
      setShowAdd(false);
      setForm({ name: "", title: "", company: "", linkedinUrl: "", email: "" });
    }
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Users size={24} />
          <h1 className="font-serif-display text-2xl">Contacts</h1>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-3 py-1.5 bg-[#1A1A2E] text-white rounded-lg text-sm">
          <Plus size={16} /> Add Contact
        </button>
      </div>

      <div className="grid gap-3">
        {contacts.map(c => (
          <div key={c.id} className="bg-white rounded-lg border border-gray-100 p-4 flex items-start gap-4 card-hover">
            <div className="w-10 h-10 rounded-full bg-[#00D084]/10 flex items-center justify-center text-[#00D084] font-medium">
              {c.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-sm">{c.name}</h3>
              <p className="text-xs text-gray-500">{c.title} at {c.company}</p>
              <div className="flex gap-3 mt-2">
                {c.linkedinUrl && <a href={c.linkedinUrl} target="_blank" className="text-gray-400 hover:text-[#00D084]"><Linkedin size={14} /></a>}
                {c.email && <span className="text-gray-400 flex items-center gap-1"><Mail size={14} />{c.email}</span>}
              </div>
            </div>
          </div>
        ))}
        {contacts.length === 0 && <p className="text-center py-12 text-gray-300 text-sm">No contacts yet. Add your network.</p>}
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-sm space-y-3" onClick={e => e.stopPropagation()}>
            <h2 className="font-serif-display text-lg">Add Contact</h2>
            <input placeholder="Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded text-sm" />
            <input placeholder="Title" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded text-sm" />
            <input placeholder="Company" value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded text-sm" />
            <input placeholder="LinkedIn URL" value={form.linkedinUrl} onChange={e => setForm(p => ({ ...p, linkedinUrl: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded text-sm" />
            <input placeholder="Email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded text-sm" />
            <button onClick={addContact} disabled={!form.name} className="w-full py-2 bg-[#1A1A2E] text-white rounded text-sm disabled:opacity-50">Save</button>
          </div>
        </div>
      )}
    </div>
  );
}
