import { useState, useEffect } from "react";
import { FileText, Clock, Zap, CheckCircle2, XCircle, ChevronRight, Trophy } from "lucide-react";

const testTypes = [
  { id: "full", name: "Full Board Test", duration: 180, questions: 40, desc: "Complete CBSE board exam simulation", icon: FileText },
  { id: "chapter", name: "Chapter Sprint", duration: 45, questions: 20, desc: "Focus on one chapter at a time", icon: Zap },
  { id: "speed", name: "Speed Blitz Quiz", duration: 15, questions: 10, desc: "High-speed rapid-fire questions", icon: Clock },
];

const subjects = ["Mathematics", "Science", "Social Science", "English", "Hindi"];

const sampleQuestions = [
  {
    id: 1, text: "If one root of the quadratic equation 2x² + kx + 4 = 0 is 2, find the value of k.",
    options: ["A) -6", "B) 6", "C) -5", "D) 5"],
    correct: 0,
  },
  {
    id: 2, text: "The HCF of 180 and 252 is:",
    options: ["A) 12", "B) 24", "C) 36", "D) 48"],
    correct: 2,
  },
  {
    id: 3, text: "The distance between the points (2, 3) and (4, 1) is:",
    options: ["A) 2", "B) 2√2", "C) √8", "D) 2√3"],
    correct: 1,
  },
  {
    id: 4, text: "A tangent to a circle is ______ to the radius drawn at the point of tangency.",
    options: ["A) Parallel", "B) Perpendicular", "C) Equal", "D) Bisecting"],
    correct: 1,
  },
  {
    id: 5, text: "sin²A + cos²A = ?",
    options: ["A) 0", "B) 2", "C) 1", "D) -1"],
    correct: 2,
  },
];

type Phase = "selector" | "config" | "test" | "results";

export default function MockTests() {
  const [phase, setPhase] = useState<Phase>("selector");
  const [selectedTest, setSelectedTest] = useState<typeof testTypes[0] | null>(null);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (phase !== "test" || timeLeft <= 0) return;
    const interval = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(interval);
  }, [phase, timeLeft]);

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const handleLaunchTest = () => {
    if (!selectedTest) return;
    setTimeLeft(selectedTest.duration * 60);
    setCurrentQ(0);
    setAnswers({});
    setPhase("test");
  };

  const handleAnswer = (optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [currentQ]: optionIdx }));
  };

  const handleSubmit = () => setPhase("results");

  const score = sampleQuestions.reduce((acc, q, i) => {
    return acc + (answers[i] === q.correct ? 1 : 0);
  }, 0);
  const percentage = Math.round((score / sampleQuestions.length) * 100);

  if (phase === "selector") {
    return (
      <div className="p-6 space-y-6 relative">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="relative">
          <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">ASSESSMENT CENTER</div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2"><FileText className="w-6 h-6 text-primary" />Mock Tests</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Select your combat mode and launch the assessment</p>
          <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
        </div>
        <div className="max-w-3xl grid grid-cols-3 gap-4">
          {testTypes.map((test) => (
            <div
              key={test.id}
              onClick={() => { setSelectedTest(test); setPhase("config"); }}
              className="bg-card border border-border rounded-lg p-5 cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-all group"
              data-testid={`test-type-${test.id}`}
            >
              <test.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold mb-1">{test.name}</h3>
              <p className="text-xs text-muted-foreground mb-4">{test.desc}</p>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{test.duration} minutes</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{test.questions} questions</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-border">
                <div className="flex items-center text-xs text-primary font-medium">Select Mode <ChevronRight className="w-3.5 h-3.5 ml-auto" /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (phase === "config") {
    return (
      <div className="p-6 space-y-6 relative">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="relative">
          <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">ASSESSMENT CONFIGURATION</div>
          <h1 className="text-2xl font-bold">{selectedTest?.name}</h1>
          <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
        </div>
        <div className="max-w-md bg-card border border-border rounded-lg p-6 space-y-5">
          <div>
            <label className="text-xs font-mono text-muted-foreground block mb-2">SELECT SUBJECT</label>
            <select
              data-testid="select-test-subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full bg-muted border border-border rounded px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
            >
              <option value="">-- Select Subject --</option>
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-muted border border-border rounded p-3 text-center">
              <div className="text-xl font-bold font-mono text-primary">{selectedTest?.duration}m</div>
              <div className="text-xs text-muted-foreground">Duration</div>
            </div>
            <div className="bg-muted border border-border rounded p-3 text-center">
              <div className="text-xl font-bold font-mono text-accent">{selectedTest?.questions}</div>
              <div className="text-xs text-muted-foreground">Questions</div>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setPhase("selector")} className="flex-1 py-2.5 bg-muted border border-border rounded text-sm text-muted-foreground hover:text-foreground transition-all">Back</button>
            <button
              data-testid="button-launch-test"
              onClick={handleLaunchTest}
              disabled={!selectedSubject}
              className="flex-1 py-2.5 bg-primary text-primary-foreground rounded font-semibold text-sm hover:opacity-90 disabled:opacity-40 transition-all glow-primary"
            >
              Launch Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "test") {
    const q = sampleQuestions[currentQ];
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="p-6 space-y-4 relative">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        {/* Timer Bar */}
        <div className="flex items-center justify-between bg-card border border-border rounded-lg px-5 py-3">
          <div className="flex items-center gap-2">
            <Clock className={`w-4 h-4 ${timeLeft < 300 ? "text-red-400" : "text-primary"}`} />
            <span className={`font-mono font-bold text-lg ${timeLeft < 300 ? "text-red-400" : "text-primary"}`}>{formatTime(timeLeft)}</span>
          </div>
          <span className="text-xs text-muted-foreground font-mono">Q{currentQ + 1} of {sampleQuestions.length}</span>
          <button
            data-testid="button-submit-test"
            onClick={handleSubmit}
            className="px-4 py-1.5 bg-primary text-primary-foreground rounded text-sm font-semibold hover:opacity-90 transition-all"
          >
            Submit Test
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {/* Question */}
          <div className="col-span-3 space-y-4">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="text-[10px] font-mono text-muted-foreground mb-3">QUESTION {currentQ + 1}</div>
              <p className="text-base font-medium leading-relaxed">{q.text}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  data-testid={`option-${i}`}
                  className={`p-4 rounded-lg border text-sm text-left transition-all ${
                    answers[currentQ] === i
                      ? "bg-primary/10 border-primary/30 text-primary glow-primary"
                      : "bg-card border-border hover:border-primary/30 hover:bg-muted"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setCurrentQ((c) => Math.max(0, c - 1))} disabled={currentQ === 0} className="px-4 py-2 bg-muted border border-border rounded text-sm disabled:opacity-40 hover:border-primary/30 transition-all">Previous</button>
              <button onClick={() => setCurrentQ((c) => Math.min(sampleQuestions.length - 1, c + 1))} disabled={currentQ === sampleQuestions.length - 1} className="px-4 py-2 bg-muted border border-border rounded text-sm disabled:opacity-40 hover:border-primary/30 transition-all">Next</button>
            </div>
          </div>

          {/* Question Nav */}
          <div className="col-span-1 bg-card border border-border rounded-lg p-4">
            <div className="text-[10px] font-mono text-muted-foreground mb-3">NAVIGATION PANEL</div>
            <div className="grid grid-cols-4 gap-1.5">
              {sampleQuestions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentQ(i)}
                  data-testid={`nav-q${i + 1}`}
                  className={`aspect-square rounded text-xs font-mono font-bold transition-all ${
                    i === currentQ ? "bg-accent text-accent-foreground" :
                    answers[i] !== undefined ? "bg-primary/20 text-primary border border-primary/30" :
                    "bg-muted text-muted-foreground hover:bg-primary/10"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-3 space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><div className="w-3 h-3 rounded bg-primary/20 border border-primary/30" /><span>Answered ({answeredCount})</span></div>
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><div className="w-3 h-3 rounded bg-muted" /><span>Not Visited ({sampleQuestions.length - answeredCount})</span></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="relative">
        <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">ASSESSMENT COMPLETE</div>
        <h1 className="text-2xl font-bold">Results</h1>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
      </div>
      <div className="max-w-2xl space-y-4">
        {/* Score Card */}
        <div className="bg-card border border-primary/20 rounded-lg p-6 text-center">
          <Trophy className="w-12 h-12 text-primary mx-auto mb-3" style={{ filter: "drop-shadow(0 0 12px hsl(152 100% 50% / 0.5))" }} />
          <div className={`text-5xl font-bold font-mono mb-1 ${percentage >= 70 ? "text-primary" : percentage >= 50 ? "text-accent" : "text-red-400"}`}>{percentage}%</div>
          <div className="text-muted-foreground text-sm">{score} out of {sampleQuestions.length} correct</div>
          <div className="mt-3 text-xs font-mono px-3 py-1.5 rounded border inline-block bg-primary/10 border-primary/20 text-primary">+{score * 50} XP EARNED</div>
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card border border-primary/20 rounded-lg p-4 text-center">
            <CheckCircle2 className="w-6 h-6 text-primary mx-auto mb-1" />
            <div className="text-2xl font-bold text-primary font-mono">{score}</div>
            <div className="text-xs text-muted-foreground">Correct</div>
          </div>
          <div className="bg-card border border-red-400/20 rounded-lg p-4 text-center">
            <XCircle className="w-6 h-6 text-red-400 mx-auto mb-1" />
            <div className="text-2xl font-bold text-red-400 font-mono">{sampleQuestions.length - score}</div>
            <div className="text-xs text-muted-foreground">Incorrect</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Clock className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
            <div className="text-2xl font-bold text-foreground font-mono">0</div>
            <div className="text-xs text-muted-foreground">Skipped</div>
          </div>
        </div>

        <button
          data-testid="button-retake"
          onClick={() => setPhase("selector")}
          className="w-full py-3 bg-primary text-primary-foreground rounded font-semibold hover:opacity-90 transition-all glow-primary"
        >
          Take Another Test
        </button>
      </div>
    </div>
  );
}
