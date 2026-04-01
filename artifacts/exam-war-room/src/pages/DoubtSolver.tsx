import { useState } from "react";
import { Search, ImageIcon, Zap, AlertCircle, ChevronRight } from "lucide-react";

const sampleSolution = {
  question: "A ball is thrown vertically upward with a velocity of 20 m/s. Calculate the maximum height reached and time taken to reach the maximum height. (g = 10 m/s²)",
  steps: [
    {
      number: 1,
      title: "Identify Given Information",
      content: "Initial velocity (u) = 20 m/s (upward)\nFinal velocity (v) = 0 m/s (at maximum height)\nAcceleration (a) = -g = -10 m/s² (opposing motion)",
      type: "given",
    },
    {
      number: 2,
      title: "Select the Appropriate Formula",
      content: "For maximum height: v² = u² + 2as\nFor time: v = u + at",
      formula: "v² = u² + 2as\nv = u + at",
      type: "formula",
    },
    {
      number: 3,
      title: "Calculate Maximum Height",
      content: "v² = u² + 2as\n(0)² = (20)² + 2 × (-10) × s\n0 = 400 - 20s\n20s = 400\ns = 20 m",
      formula: "s = u²/(2g) = (20)²/(2×10) = 400/20 = 20 m",
      type: "calculation",
    },
    {
      number: 4,
      title: "Calculate Time to Maximum Height",
      content: "v = u + at\n0 = 20 + (-10) × t\n10t = 20\nt = 2 seconds",
      formula: "t = u/g = 20/10 = 2 s",
      type: "calculation",
    },
    {
      number: 5,
      title: "State the Final Answer",
      content: "Maximum height reached = 20 m\nTime to reach maximum height = 2 seconds",
      type: "answer",
    },
  ],
  concepts: [
    "Equations of Motion (SUVAT equations)",
    "Projectile Motion — Vertical component",
    "Effect of Gravity on upward motion",
  ],
};

export default function DoubtSolver() {
  const [doubt, setDoubt] = useState("");
  const [isSolved, setIsSolved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSolve = () => {
    if (!doubt.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSolved(true);
    }, 1800);
  };

  return (
    <div className="p-6 space-y-6 relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">DOUBT RESOLUTION ENGINE</div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Search className="w-6 h-6 text-primary" />
          Doubt Solver
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">Submit any CBSE question for instant step-by-step breakdown</p>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
      </div>

      {/* Input Section */}
      <div className="max-w-3xl space-y-4">
        <div className="bg-card border border-border rounded-lg p-5 space-y-4">
          <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">ENTER YOUR DOUBT</div>
          <textarea
            data-testid="input-doubt"
            value={doubt}
            onChange={(e) => setDoubt(e.target.value)}
            placeholder="Paste your doubt or question here... (e.g. A ball is thrown vertically upward with a velocity of 20 m/s...)"
            className="w-full bg-muted border border-border rounded px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none h-28 transition-all"
          />

          <div className="flex items-center justify-between">
            <button
              data-testid="button-upload-image"
              className="flex items-center gap-2 px-4 py-2 bg-muted border border-border rounded text-xs text-muted-foreground cursor-not-allowed opacity-60"
              disabled
            >
              <ImageIcon className="w-4 h-4" />
              Upload Image (OCR — Coming Soon)
            </button>

            <button
              data-testid="button-solve"
              onClick={handleSolve}
              disabled={!doubt.trim() || isLoading}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded font-semibold text-sm hover:opacity-90 disabled:opacity-40 transition-all glow-primary"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Engage Solver
                </>
              )}
            </button>
          </div>
        </div>

        {/* Try Example */}
        {!isSolved && !isLoading && (
          <button
            data-testid="button-try-example"
            onClick={() => {
              setDoubt(sampleSolution.question);
              setTimeout(() => { setIsLoading(true); setTimeout(() => { setIsLoading(false); setIsSolved(true); }, 1800); }, 100);
            }}
            className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
          >
            <ChevronRight className="w-3.5 h-3.5" />
            Try an example question
          </button>
        )}

        {/* Solution Panel */}
        {isSolved && (
          <div className="space-y-4" data-testid="solution-panel">
            {/* Question recap */}
            <div className="bg-card border border-primary/20 rounded-lg p-4">
              <div className="text-[10px] font-mono text-primary tracking-[0.2em] mb-2">QUESTION ANALYZED</div>
              <p className="text-sm text-foreground/80 italic">{sampleSolution.question}</p>
            </div>

            {/* Steps */}
            <div className="space-y-3">
              <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">STEP-BY-STEP SOLUTION</div>
              {sampleSolution.steps.map((step) => (
                <div
                  key={step.number}
                  className={`bg-card border rounded-lg p-4 ${
                    step.type === "answer" ? "border-primary/30 bg-primary/5" :
                    step.type === "formula" ? "border-accent/20" :
                    "border-border"
                  }`}
                  data-testid={`step-${step.number}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold font-mono flex-shrink-0 ${
                      step.type === "answer" ? "bg-primary/20 border border-primary/30 text-primary" :
                      step.type === "formula" ? "bg-accent/20 border border-accent/30 text-accent" :
                      "bg-muted border border-border text-muted-foreground"
                    }`}>
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold mb-2">{step.title}</h4>
                      <p className="text-xs text-foreground/80 leading-relaxed whitespace-pre-line">{step.content}</p>
                      {step.formula && (
                        <div className="mt-2 px-3 py-2 bg-muted border border-accent/20 rounded font-mono text-xs text-accent whitespace-pre-line">
                          {step.formula}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Key Concepts */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-accent" />
                <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">KEY CONCEPTS APPLIED</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {sampleSolution.concepts.map((c) => (
                  <span key={c} className="px-2.5 py-1 bg-accent/10 border border-accent/20 rounded text-xs text-accent font-mono">{c}</span>
                ))}
              </div>
            </div>

            <button
              data-testid="button-new-doubt"
              onClick={() => { setIsSolved(false); setDoubt(""); }}
              className="w-full py-2.5 bg-muted border border-border rounded text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
            >
              Solve Another Doubt
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
