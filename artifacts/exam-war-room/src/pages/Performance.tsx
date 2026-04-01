import { BarChart3, TrendingUp, TrendingDown, Target, ShieldAlert } from "lucide-react";

const subjects = ["Mathematics", "Science", "Social Science", "English", "Hindi"];

const chapterCompletion: Record<string, { chapter: string; percent: number }[]> = {
  Mathematics: [
    { chapter: "Real Numbers", percent: 95 },
    { chapter: "Polynomials", percent: 80 },
    { chapter: "Linear Equations", percent: 75 },
    { chapter: "Quadratic Equations", percent: 60 },
    { chapter: "Trigonometry", percent: 35 },
    { chapter: "Coordinate Geometry", percent: 40 },
    { chapter: "Statistics", percent: 70 },
  ],
  Science: [
    { chapter: "Chemical Reactions", percent: 90 },
    { chapter: "Acids Bases Salts", percent: 85 },
    { chapter: "Metals & Non-Metals", percent: 70 },
    { chapter: "Carbon Compounds", percent: 55 },
    { chapter: "Life Processes", percent: 65 },
    { chapter: "Light", percent: 50 },
    { chapter: "Electricity", percent: 30 },
  ],
};

const swot = {
  strengths: [
    { subject: "Mathematics", topic: "Algebra & Polynomials", score: 92 },
    { subject: "Science", topic: "Chemical Reactions", score: 89 },
    { subject: "Social Science", topic: "Geography", score: 85 },
    { subject: "English", topic: "Reading Comprehension", score: 88 },
  ],
  weaknesses: [
    { subject: "Mathematics", topic: "Trigonometry", score: 42 },
    { subject: "Science", topic: "Electricity", score: 38 },
    { subject: "Mathematics", topic: "Coordinate Geometry", score: 45 },
    { subject: "Science", topic: "Carbon Compounds", score: 50 },
  ],
};

const testHistory = [
  { date: "Mar 15", subject: "Mathematics", score: 74, percentile: 78, trend: "up" },
  { date: "Mar 10", subject: "Science", score: 68, percentile: 65, trend: "down" },
  { date: "Mar 5", subject: "Full Board", score: 71, percentile: 72, trend: "up" },
  { date: "Feb 28", subject: "Social Science", score: 80, percentile: 84, trend: "up" },
  { date: "Feb 22", subject: "English", score: 77, percentile: 80, trend: "neutral" },
  { date: "Feb 15", subject: "Mathematics", score: 65, percentile: 61, trend: "up" },
];

function getHeatColor(value: number) {
  if (value > 0.8) return "hsl(152 100% 50% / 0.8)";
  if (value > 0.6) return "hsl(152 100% 50% / 0.5)";
  if (value > 0.4) return "hsl(22 100% 57% / 0.5)";
  if (value > 0.2) return "hsl(22 100% 57% / 0.3)";
  if (value > 0) return "hsl(0 0% 50% / 0.2)";
  return "hsl(var(--muted))";
}

export default function Performance() {
  const heatmapData = subjects.map((sub) => ({
    subject: sub,
    values: Array.from({ length: 7 }, () => Math.random()),
  }));

  return (
    <div className="p-6 space-y-6 relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">INTELLIGENCE REPORT</div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-primary" />
          Performance Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">Comprehensive analysis of your academic combat effectiveness</p>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
      </div>

      {/* Heatmap */}
      <div className="bg-card border border-border rounded-lg p-5">
        <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-4">SUBJECT-WISE ACTIVITY HEATMAP — LAST 7 DAYS</div>
        <div className="space-y-2">
          {heatmapData.map((row) => (
            <div key={row.subject} className="flex items-center gap-3">
              <div className="w-32 text-xs text-muted-foreground text-right">{row.subject.replace("Social Science", "Soc. Science")}</div>
              <div className="flex gap-1.5 flex-1">
                {row.values.map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 h-7 rounded"
                    style={{ background: getHeatColor(v) }}
                    title={`${Math.round(v * 100)}% intensity`}
                  />
                ))}
              </div>
            </div>
          ))}
          <div className="flex gap-3 ml-[140px] mt-1">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div key={d} className="flex-1 text-center text-[10px] text-muted-foreground">{d}</div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 text-[10px] text-muted-foreground">
          <span>Low</span>
          {[0.1, 0.3, 0.5, 0.7, 0.9].map((v) => (
            <div key={v} className="w-4 h-3 rounded-sm" style={{ background: getHeatColor(v) }} />
          ))}
          <span>High</span>
        </div>
      </div>

      {/* Chapter Completion */}
      <div className="grid grid-cols-2 gap-4">
        {Object.entries(chapterCompletion).map(([subject, chapters]) => (
          <div key={subject} className="bg-card border border-border rounded-lg p-5">
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-4">{subject.toUpperCase()} — CHAPTER COMPLETION</div>
            <div className="space-y-2.5">
              {chapters.map((ch) => (
                <div key={ch.chapter}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-foreground/80">{ch.chapter}</span>
                    <span className={`font-mono font-bold ${ch.percent >= 70 ? "text-primary" : ch.percent >= 50 ? "text-accent" : "text-red-400"}`}>
                      {ch.percent}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${ch.percent}%`,
                        background: ch.percent >= 70 ? "hsl(152 100% 50%)" : ch.percent >= 50 ? "hsl(22 100% 57%)" : "hsl(0 84% 60%)",
                        boxShadow: `0 0 6px ${ch.percent >= 70 ? "hsl(152 100% 50% / 0.4)" : "hsl(22 100% 57% / 0.4)"}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SWOT */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card border border-primary/20 rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-primary" />
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">STRENGTHS</div>
          </div>
          <div className="space-y-2.5">
            {swot.strengths.map((s) => (
              <div key={s.topic} className="flex items-center gap-3 p-2.5 bg-primary/5 border border-primary/15 rounded">
                <TrendingUp className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs font-medium">{s.topic}</div>
                  <div className="text-[10px] text-muted-foreground">{s.subject}</div>
                </div>
                <div className="text-sm font-bold font-mono text-primary">{s.score}%</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-accent/20 rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-4 h-4 text-accent" />
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">WEAKNESSES — PRIORITY TARGETS</div>
          </div>
          <div className="space-y-2.5">
            {swot.weaknesses.map((s) => (
              <div key={s.topic} className="flex items-center gap-3 p-2.5 bg-accent/5 border border-accent/15 rounded">
                <TrendingDown className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs font-medium">{s.topic}</div>
                  <div className="text-[10px] text-muted-foreground">{s.subject}</div>
                </div>
                <div className="text-sm font-bold font-mono text-accent">{s.score}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Test History */}
      <div className="bg-card border border-border rounded-lg p-5">
        <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-4">MOCK TEST HISTORY</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-[10px] font-mono text-muted-foreground">DATE</th>
                <th className="text-left py-2 px-3 text-[10px] font-mono text-muted-foreground">SUBJECT</th>
                <th className="text-right py-2 px-3 text-[10px] font-mono text-muted-foreground">SCORE</th>
                <th className="text-right py-2 px-3 text-[10px] font-mono text-muted-foreground">PERCENTILE</th>
                <th className="text-right py-2 px-3 text-[10px] font-mono text-muted-foreground">TREND</th>
              </tr>
            </thead>
            <tbody>
              {testHistory.map((t, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-2.5 px-3 text-xs text-muted-foreground font-mono">{t.date}</td>
                  <td className="py-2.5 px-3 text-xs font-medium">{t.subject}</td>
                  <td className={`py-2.5 px-3 text-right font-bold font-mono text-sm ${t.score >= 75 ? "text-primary" : t.score >= 60 ? "text-accent" : "text-red-400"}`}>{t.score}%</td>
                  <td className="py-2.5 px-3 text-right text-xs text-muted-foreground">{t.percentile}th</td>
                  <td className="py-2.5 px-3 text-right">
                    {t.trend === "up" && <TrendingUp className="w-4 h-4 text-primary ml-auto" />}
                    {t.trend === "down" && <TrendingDown className="w-4 h-4 text-red-400 ml-auto" />}
                    {t.trend === "neutral" && <span className="text-muted-foreground text-xs">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
