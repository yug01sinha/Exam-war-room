import { useState, useRef } from "react";
import { MessageSquare, Upload, Send, FileText, X, BookOpen } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
  source?: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "user",
    text: "What is the difference between exothermic and endothermic reactions?",
  },
  {
    id: "2",
    role: "ai",
    text: "Exothermic reactions release heat energy to the surroundings, causing the temperature of the environment to rise. Examples include burning of fuel and respiration. \n\nEndothermic reactions absorb heat energy from the surroundings, causing the temperature to fall. Examples include photosynthesis and dissolving ammonium chloride in water.\n\nKey indicator: if the reaction feels hot, it's exothermic. If it feels cold (like an ice pack), it's endothermic.",
    source: "Page 14 of Chapter 1 — Chemical Reactions and Equations",
  },
  {
    id: "3",
    role: "user",
    text: "What are the types of chemical reactions in CBSE Class 10?",
  },
  {
    id: "4",
    role: "ai",
    text: "According to your uploaded notes, there are 5 main types of chemical reactions:\n\n1. Combination Reaction — Two or more substances combine to form a single product\n2. Decomposition Reaction — A single compound breaks down into simpler substances\n3. Displacement Reaction — A more reactive element displaces a less reactive element\n4. Double Displacement Reaction — Exchange of ions between two compounds\n5. Oxidation-Reduction (Redox) Reaction — Simultaneous oxidation and reduction",
    source: "Page 22-28 of Chapter 1 — Chemical Reactions and Equations",
  },
];

const uploadedFiles = [
  { name: "Chemistry_Ch1_Notes.pdf", size: "2.4 MB", pages: 42 },
  { name: "Science_Formula_Sheet.pdf", size: "1.1 MB", pages: 15 },
];

const aiResponses = [
  {
    text: "Based on your notes, a catalyst is a substance that increases the rate of a chemical reaction without being consumed in the process. It provides an alternative pathway with lower activation energy for the reaction to proceed.",
    source: "Page 31 of Chapter 1 — Chemical Reactions and Equations",
  },
  {
    text: "Your notes define corrosion as the process where metals react with substances in the environment (oxygen, water, acids) to form unwanted compounds. Iron rusting is the most common example. The chemical formula for rust is Fe₂O₃·xH₂O.",
    source: "Page 8 of Chapter 3 — Metals and Non-Metals",
  },
  {
    text: "According to your uploaded material, the activity series (reactivity series) lists metals in order of decreasing reactivity. Metals higher in the series displace metals below them from their salt solutions. K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au > Pt",
    source: "Page 11 of Chapter 3 — Metals and Non-Metals",
  },
];

export default function NotesChatbot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [files, setFiles] = useState(uploadedFiles);
  const [input, setInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [responseIdx, setResponseIdx] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", text: input };
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "ai",
      text: aiResponses[responseIdx % aiResponses.length].text,
      source: aiResponses[responseIdx % aiResponses.length].source,
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setResponseIdx((r) => r + 1);
    setInput("");
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setFiles((prev) => [...prev, { name: file.name, size: `${(file.size / 1024 / 1024).toFixed(1)} MB`, pages: Math.floor(Math.random() * 50) + 10 }]);
    }
  };

  return (
    <div className="p-6 space-y-6 relative h-full">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">NOTES INTELLIGENCE MODULE</div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-primary" />
          Notes Chatbot
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">Chat with your uploaded study materials using AI</p>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
      </div>

      <div className="grid grid-cols-3 gap-4" style={{ minHeight: "600px" }}>
        {/* Left — Upload + Files */}
        <div className="col-span-1 space-y-3">
          {/* Upload Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 hover:bg-primary/5"}`}
            data-testid="upload-zone"
          >
            <Upload className={`w-8 h-8 mx-auto mb-2 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
            <div className="text-sm font-medium">Drop files here</div>
            <div className="text-xs text-muted-foreground mt-1">PDF, DOCX supported</div>
          </div>

          {/* Uploaded Files */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">LOADED INTELLIGENCE FILES</div>
            <div className="space-y-2">
              {files.map((f, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 bg-muted border border-border rounded text-xs" data-testid={`file-${i}`}>
                  <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{f.name}</div>
                    <div className="text-muted-foreground text-[10px]">{f.size} · {f.pages} pages</div>
                  </div>
                  <button onClick={() => setFiles((prev) => prev.filter((_, fi) => fi !== i))} className="text-muted-foreground hover:text-foreground transition-colors">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="col-span-2 bg-card border border-border rounded-lg flex flex-col" style={{ maxHeight: "640px" }}>
          <div className="px-4 py-3 border-b border-border flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono text-muted-foreground">RAG INTELLIGENCE ACTIVE — {files.length} FILES INDEXED</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] ${msg.role === "user" ? "bg-primary/10 border border-primary/20 rounded-l-lg rounded-br-lg" : "bg-muted border border-border rounded-r-lg rounded-bl-lg"} p-3`}>
                  {msg.role === "ai" && (
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div className="w-4 h-4 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                        <span className="text-[8px] text-primary font-bold">AI</span>
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground">WAR ROOM INTELLIGENCE</span>
                    </div>
                  )}
                  <p className="text-xs leading-relaxed whitespace-pre-line">{msg.text}</p>
                  {msg.source && (
                    <div className="mt-2 flex items-center gap-1.5 text-[10px] text-primary bg-primary/5 border border-primary/10 rounded px-2 py-1">
                      <BookOpen className="w-2.5 h-2.5" />
                      <span>Source: {msg.source}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border flex gap-2">
            <input
              data-testid="input-chat"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask something from your notes..."
              className="flex-1 bg-muted border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all"
            />
            <button
              data-testid="button-send"
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-2 bg-primary text-primary-foreground rounded hover:opacity-90 disabled:opacity-40 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
