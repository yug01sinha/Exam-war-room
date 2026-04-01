import { useState } from "react";
import { Brain, ChevronRight, CheckCircle2, XCircle, Lightbulb, Play, BookOpen, Zap } from "lucide-react";

const subjects: Record<string, Record<string, string[]>> = {
  Mathematics: {
    "Algebra": ["Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions"],
    "Trigonometry": ["Introduction to Trigonometry", "Some Applications", "Trigonometric Identities"],
    "Geometry": ["Triangles", "Circles", "Constructions"],
    "Coordinate Geometry": ["Distance Formula", "Section Formula", "Area of Triangle"],
    "Statistics": ["Mean, Median, Mode", "Cumulative Frequency"],
  },
  Science: {
    "Chemistry": ["Chemical Reactions & Equations", "Acids Bases Salts", "Metals & Non-Metals"],
    "Physics": ["Electricity", "Magnetic Effects", "Light — Reflection & Refraction"],
    "Biology": ["Life Processes", "Control & Coordination", "Heredity & Evolution"],
  },
  "Social Science": {
    "History": ["Nationalism in Europe", "Nationalism in India", "The Age of Industrialisation"],
    "Geography": ["Resources & Development", "Water Resources", "Agriculture"],
    "Political Science": ["Power Sharing", "Federalism", "Gender, Religion & Caste"],
  },
};

const learningSteps = [
  {
    step: 1,
    title: "Core Concept Introduction",
    content: "A quadratic equation is a polynomial equation of degree 2 in the form ax² + bx + c = 0, where a ≠ 0. The highest power of the variable is 2. Every quadratic equation has exactly 2 roots (real or complex), and these roots can be found using the quadratic formula.",
  },
  {
    step: 2,
    title: "The Quadratic Formula",
    content: "x = [-b ± √(b² - 4ac)] / 2a\n\nHere, b² - 4ac is called the discriminant (D).\n• If D > 0: Two distinct real roots\n• If D = 0: Two equal real roots (one root)\n• If D < 0: No real roots (complex roots)",
    formula: true,
  },
  {
    step: 3,
    title: "Methods of Solving",
    content: "There are 3 main methods:\n1. Factorization — Split the middle term\n2. Completing the Square — Make a perfect square\n3. Quadratic Formula — Always works, foolproof method\n\nFor CBSE exams, knowing all three methods is important as problems specifically ask for a particular method.",
  },
  {
    step: 4,
    title: "Worked Example",
    content: "Solve: 2x² - 7x + 3 = 0\n\nUsing the quadratic formula:\na=2, b=-7, c=3\nD = (-7)² - 4(2)(3) = 49 - 24 = 25\n√D = 5\n\nx = (7 ± 5) / 4\nx₁ = 12/4 = 3\nx₂ = 2/4 = 1/2\n\nVerification: 2(9) - 7(3) + 3 = 18 - 21 + 3 = 0 ✓",
    formula: true,
  },
];

const simplifiedExplanations: Record<number, string> = {
  1: "Think of a quadratic equation like a curved parabola on a graph. The equation ax² + bx + c = 0 asks: where does this curve touch zero (the x-axis)? The degree 2 (the x²) is what makes it 'quadratic' — from the Latin 'quadratus' meaning square.",
  2: "The formula looks scary but it's a recipe. Just plug in a, b, c from your equation and calculate! The ± means you get two answers. The thing under the square root (b²-4ac) tells you if real answers exist at all.",
  3: "For CBSE: if the question says 'by factorization', split the middle term. If it says 'by completing the square', do that method. If it says 'find roots', use any method — quadratic formula is safest!",
  4: "Break it down: First identify a=2, b=-7, c=3. Plug into formula. Calculate discriminant. Take square root. Get two values of x. Always verify by substituting back!",
};

const practiceQuestions = [
  { q: "Find the roots of 3x² - 5x + 2 = 0 using the quadratic formula.", marks: 3 },
  { q: "For what value of k does kx² + 6x + 1 = 0 have equal roots?", marks: 3 },
  { q: "The sum of a number and its reciprocal is 5.2. Find the number.", marks: 4 },
];

export default function AITutor() {
  const [subject, setSubject] = useState<string>("");
  const [chapter, setChapter] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [isLearning, setIsLearning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [simplified, setSimplified] = useState<Record<number, boolean>>({});
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showPractice, setShowPractice] = useState(false);

  const chapters = subject ? Object.keys(subjects[subject] || {}) : [];
  const topics = subject && chapter ? subjects[subject]?.[chapter] || [] : [];

  const handleUnderstood = () => {
    setCompletedSteps((prev) => [...prev, currentStep]);
    if (currentStep < learningSteps.length - 1) setCurrentStep(currentStep + 1);
    else setShowPractice(true);
  };

  const handleSimplify = () => {
    setSimplified((prev) => ({ ...prev, [currentStep]: true }));
  };

  return (
    <div className="p-6 space-y-6 relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">AI LEARNING MODULE</div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Brain className="w-6 h-6 text-primary" />
          AI Tutor
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">Adaptive step-by-step learning powered by AI</p>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
      </div>

      {!isLearning ? (
        /* Topic Selector */
        <div className="max-w-2xl space-y-6">
          <div className="bg-card border border-border rounded-lg p-6 space-y-5">
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">SELECT LEARNING TARGET</div>

            {/* Subject */}
            <div>
              <label className="text-xs font-mono text-muted-foreground block mb-2">SUBJECT</label>
              <select
                data-testid="select-subject"
                value={subject}
                onChange={(e) => { setSubject(e.target.value); setChapter(""); setTopic(""); }}
                className="w-full bg-muted border border-border rounded px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="">-- Select Subject --</option>
                {Object.keys(subjects).map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Chapter */}
            <div>
              <label className="text-xs font-mono text-muted-foreground block mb-2">CHAPTER</label>
              <select
                data-testid="select-chapter"
                value={chapter}
                onChange={(e) => { setChapter(e.target.value); setTopic(""); }}
                disabled={!subject}
                className="w-full bg-muted border border-border rounded px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-40"
              >
                <option value="">-- Select Chapter --</option>
                {chapters.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Topic */}
            <div>
              <label className="text-xs font-mono text-muted-foreground block mb-2">TOPIC</label>
              <select
                data-testid="select-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={!chapter}
                className="w-full bg-muted border border-border rounded px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-40"
              >
                <option value="">-- Select Topic --</option>
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <button
              data-testid="button-start-learning"
              onClick={() => setIsLearning(true)}
              disabled={!topic}
              className="w-full py-3 bg-primary text-primary-foreground rounded font-semibold text-sm hover:opacity-90 disabled:opacity-40 transition-all glow-primary flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              Engage Learning Mode
            </button>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Step-by-Step", desc: "Adaptive explanations at your pace", icon: ChevronRight },
              { label: "AI Simplification", desc: "Instant reexplanation if confused", icon: Lightbulb },
              { label: "Practice Generated", desc: "Custom questions after each topic", icon: Zap },
            ].map((card) => (
              <div key={card.label} className="bg-card border border-border rounded-lg p-4 text-center">
                <card.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-sm font-semibold">{card.label}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Learning Panel */
        <div className="max-w-3xl space-y-4">
          {/* Progress */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-muted-foreground">LEARNING PROGRESS</span>
              <span className="text-xs font-mono text-primary">{completedSteps.length}/{learningSteps.length} STEPS</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${(completedSteps.length / learningSteps.length) * 100}%`, boxShadow: "0 0 8px hsl(152 100% 50% / 0.5)" }}
              />
            </div>
            <div className="flex gap-2 mt-3">
              {learningSteps.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrentStep(i); }}
                  className={`flex-1 py-1 rounded text-[10px] font-mono border transition-all ${
                    completedSteps.includes(i) ? "bg-primary/10 border-primary/30 text-primary" :
                    i === currentStep ? "bg-accent/10 border-accent/30 text-accent" :
                    "bg-muted border-border text-muted-foreground"
                  }`}
                >
                  STEP {s.step}
                </button>
              ))}
            </div>
          </div>

          {/* Current Step */}
          {!showPractice && (
            <div className="bg-card border border-primary/20 rounded-lg p-6 space-y-4 glow-primary" style={{ boxShadow: "0 0 30px hsl(152 100% 50% / 0.05)" }}>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-mono text-primary font-bold">
                  {learningSteps[currentStep].step}
                </div>
                <h3 className="text-base font-semibold">{learningSteps[currentStep].title}</h3>
              </div>

              <div className={`text-sm leading-relaxed text-foreground/90 ${learningSteps[currentStep].formula ? "font-mono text-primary bg-muted p-4 rounded border border-border whitespace-pre-line text-xs" : ""}`}>
                {simplified[currentStep] ? simplifiedExplanations[currentStep + 1] : learningSteps[currentStep].content}
              </div>

              {simplified[currentStep] && (
                <div className="flex items-center gap-2 text-xs text-accent bg-accent/10 border border-accent/20 rounded p-2.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Showing simplified explanation</span>
                </div>
              )}

              <div className="pt-2 border-t border-border">
                <div className="text-xs text-muted-foreground mb-3 font-mono">DID YOU UNDERSTAND THIS?</div>
                <div className="flex gap-3">
                  <button
                    data-testid="button-understood"
                    onClick={handleUnderstood}
                    className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 text-primary rounded text-sm hover:bg-primary/20 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Yes, Understood
                  </button>
                  <button
                    data-testid="button-simplify"
                    onClick={handleSimplify}
                    disabled={simplified[currentStep]}
                    className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 text-accent rounded text-sm hover:bg-accent/20 transition-all disabled:opacity-40"
                  >
                    <XCircle className="w-4 h-4" />
                    Need Simplification
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Practice Questions */}
          {showPractice && (
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">PRACTICE QUESTIONS — AI GENERATED</div>
              </div>
              <div className="text-xs text-primary bg-primary/10 border border-primary/20 rounded px-3 py-2 font-mono">
                MISSION COMPLETE — Topic mastery unlocked. +150 XP awarded.
              </div>
              <div className="space-y-3 mt-2">
                {practiceQuestions.map((q, i) => (
                  <div key={i} className="p-4 bg-muted border border-border rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-mono text-primary flex-shrink-0">{i + 1}</div>
                      <div>
                        <p className="text-sm text-foreground">{q.q}</p>
                        <div className="text-[10px] text-muted-foreground mt-1.5 font-mono">[{q.marks} MARKS]</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                data-testid="button-back-selector"
                onClick={() => { setIsLearning(false); setCurrentStep(0); setCompletedSteps([]); setSimplified({}); setShowPractice(false); }}
                className="w-full py-2.5 bg-muted border border-border rounded text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
              >
                Choose New Topic
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
