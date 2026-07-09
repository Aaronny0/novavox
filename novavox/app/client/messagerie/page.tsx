"use client";

import { useState } from "react";
import { Send, MessageSquare } from "lucide-react";

type Message = { id: number; sender: "client" | "team"; text: string; time: string };

const threads = [
  { id: 1, project: "Refonte Logo & Identité", lastMsg: "La v3 vous convient-elle ?", time: "14:32", unread: 2 },
  { id: 2, project: "Site Vitrine ACME", lastMsg: "Nous avons démarré la conception.", time: "Hier", unread: 0 },
  { id: 3, project: "Flyers Campagne", lastMsg: "Fichiers finaux disponibles !", time: "3 Jan", unread: 1 },
];

const demoMessages: Message[] = [
  { id: 1, sender: "team", text: "Bonjour ! Voici la version 3 du logo. Qu'en pensez-vous ?", time: "14:10" },
  { id: 2, sender: "client", text: "Super, j'aime beaucoup la direction prise. Peut-on légèrement ajuster la typo ?", time: "14:25" },
  { id: 3, sender: "team", text: "Bien sûr ! Nous allons tester Inter Bold et Poppins SemiBold et vous envoyer les deux versions demain.", time: "14:30" },
  { id: 4, sender: "team", text: "La v3 vous convient-elle mieux ou préférez-vous qu'on pousse dans une autre direction ?", time: "14:32" },
];

export default function ClientMessagerieePage() {
  const [activeThread, setActiveThread] = useState(threads[0]);
  const [messages] = useState<Message[]>(demoMessages);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setNewMessage("");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-white">Messagerie</h1>

      <div className="grid lg:grid-cols-3 gap-5 h-[calc(100vh-200px)] min-h-[500px]">
        {/* Thread list */}
        <div className="card !p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-[rgba(26,111,212,0.15)]">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <MessageSquare size={15} className="text-[#1A6FD4]" />
              Conversations
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {threads.map((thread) => (
              <button
                key={thread.id}
                onClick={() => setActiveThread(thread)}
                className={`w-full text-left p-4 border-b border-[rgba(26,111,212,0.08)] transition-colors ${
                  activeThread.id === thread.id
                    ? "bg-[rgba(26,111,212,0.1)] border-l-2 border-l-[#1A6FD4]"
                    : "hover:bg-[rgba(26,111,212,0.04)]"
                }`}
                aria-current={activeThread.id === thread.id ? "true" : undefined}
              >
                <div className="flex items-start justify-between mb-1">
                  <span className="text-sm font-medium text-white leading-snug pr-2">{thread.project}</span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {thread.unread > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#00C8E0] text-[#0A0E1A] text-xs font-bold flex items-center justify-center">
                        {thread.unread}
                      </span>
                    )}
                    <span className="text-xs text-[#555F7A]">{thread.time}</span>
                  </div>
                </div>
                <p className="text-xs text-[#555F7A] truncate">{thread.lastMsg}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="lg:col-span-2 card !p-0 overflow-hidden flex flex-col">
          {/* Chat header */}
          <div className="p-4 border-b border-[rgba(26,111,212,0.15)]">
            <h2 className="text-sm font-semibold text-white">{activeThread.project}</h2>
            <p className="text-xs text-[#555F7A]">avec l&apos;équipe NOVAVOX</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" role="log" aria-label="Messages de la conversation">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "client" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "team" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center text-xs font-bold text-white mr-2 flex-shrink-0 mt-0.5">
                    N
                  </div>
                )}
                <div className={`max-w-[75%] ${msg.sender === "client" ? "items-end" : "items-start"} flex flex-col`}>
                  <div
                    className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === "client"
                        ? "bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] text-white rounded-tr-sm"
                        : "bg-[rgba(26,111,212,0.1)] text-[#A8B8D8] rounded-tl-sm border border-[rgba(26,111,212,0.15)]"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-xs text-[#555F7A] mt-1 px-1">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Message input */}
          <form onSubmit={handleSend} className="p-4 border-t border-[rgba(26,111,212,0.15)] flex gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Votre message..."
              className="form-input flex-1 !py-3"
              aria-label="Taper un message"
            />
            <button
              type="submit"
              className="btn-primary !py-3 !px-5 flex-shrink-0"
              aria-label="Envoyer le message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
