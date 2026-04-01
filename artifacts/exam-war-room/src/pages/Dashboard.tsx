import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  Flame,
  Trophy,
  Target,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Circle,
  BookOpen,
} from "lucide-react";

const subjectCountdowns = [
  {
    subject: "Mathematics",
    days: 47,
    color: "text-primary",
    bg: "bg-primary/10 border-primary/20",
  },
  {
    subject: "Science",
    days: 52,
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
  {
    subject: "English",
    days: 38,
    color: "text-purple-400",
    bg: "bg-purple-400/10 border-purple-400/20",
  },
  {
    subject: "Hindi",
    days: 35,
    color: "text-accent",
    bg: "bg-accent/10 border-accent/20",
  },
  {
    subject: "Social Science",
    days: 55,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10 border-cyan-400/20",
  },
];

const mockTestTrend = [
  { test: "T1", score: 58 },
  { test: "T2", score: 63 },
  { test: "T3", score: 61 },
  { test: "T4", score: 69 },
  { test: "T5", score: 74 },
  { test: "T6", score: 73 },
];

const weeklyStudy = [
  { day: "Mon", hours: 3.5 },
  { day: "Tue", hours: 4.0 },
  { day: "Wed", hours: 2.5 },
  { day: "Thu", hours: 5.0 },
  { day: "Fri", hours: 3.0 },
  { day: "Sat", hours: 6.5 },
  { day: "Sun", hours: 4.5 },
];

const weakTopics = [
  { topic: "Trigonometry", subject: "Mathematics", severity: "critical" },
  { topic: "Electricity", subject: "Science", severity: "high" },
  { topic: "Coordinate Geometry", subject: "Mathematics", severity: "high" },
];

const todayPlan = [
  {
    topic: "Quadratic Equations",
    subject: "Math",
    time: "1h 30m",
    status: "completed",
  },
  {
    topic: "Light — Reflection & Refraction",
    subject: "Science",
    time: "2h",
    status: "in-progress",
  },
  {
    topic: "Federalism",
    subject: "Social Science",
    time: "1h",
    status: "not-started",
  },
  {
    topic: "Unseen Passage Practice",
    subject: "English",
    time: "45m",
    status: "not-started",
  },
];

const achievements = [
  { name: "7-Day Warrior", unlocked: true },
  { name: "Perfect Score", unlocked: true },
  { name: "Speed Demon", unlocked: false },
  { name: "Night Owl", unlocked: false },
  { name: "Subject Master", unlocked: false },
];

const READINESS = 73;

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6 relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">
              MISSION CONTROL
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Command Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Board Exam Campaign — Class X CBSE 2025
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground font-mono">
              ALERT LEVEL
            </div>
            <div className="text-accent font-mono font-bold tracking-wider text-sm">
              MODERATE
            </div>
          </div>
        </div>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
      </div>

      {/* Exam Countdowns */}
      <div>
        <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">
          EXAM COUNTDOWN — DAYS REMAINING
        </div>
        <div className="grid grid-cols-5 gap-3">
          {subjectCountdowns.map((s) => (
            <div
              key={s.subject}
              className={`border rounded-lg p-3 bg-card ${s.bg} text-center`}
              data-testid={`countdown-${s.subject.toLowerCase()}`}
            >
              <div
                className={`text-3xl font-bold font-mono ${s.color}`}
                style={{ textShadow: "0 0 20px currentColor" }}
              >
                {s.days}
              </div>
              <div className="text-[9px] text-muted-foreground mt-1 uppercase tracking-wider leading-tight">
                {s.subject}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Readiness + Streak */}
      <div className="grid grid-cols-3 gap-4">
        {/* Readiness Score */}
        <div className="col-span-1 bg-card border border-border rounded-lg p-5 flex flex-col items-center justify-center">
          <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">
            READINESS SCORE
          </div>
          <div className="relative w-28 h-28">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="hsl(152 100% 50%)"
                strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - READINESS / 100)}`}
                strokeLinecap="round"
                style={{
                  filter: "drop-shadow(0 0 8px hsl(152 100% 50% / 0.6))",
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold font-mono text-primary">
                {READINESS}%
              </span>
              <span className="text-[9px] text-muted-foreground">READY</span>
            </div>
          </div>
          <div className="mt-3 w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{
                width: `${READINESS}%`,
                boxShadow: "0 0 8px hsl(152 100% 50% / 0.5)",
              }}
            />
          </div>
        </div>

        {/* Study Streak */}
        <div className="col-span-1 bg-card border border-border rounded-lg p-5">
          <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">
            STUDY STREAK
          </div>
          <div className="flex items-center gap-2 mb-4">
            <Flame
              className="w-8 h-8 text-accent"
              style={{ filter: "drop-shadow(0 0 8px hsl(22 100% 57% / 0.7))" }}
            />
            <div>
              <div className="text-3xl font-bold font-mono text-accent">14</div>
              <div className="text-xs text-muted-foreground">days active</div>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {Array.from({ length: 30 }).map((_, i) => {
              const intensity =
                i < 14
                  ? Math.random() > 0.2
                    ? 1
                    : 0.5
                  : Math.random() > 0.7
                    ? 0.3
                    : 0;
              return (
                <div
                  key={i}
                  className="aspect-square rounded-sm"
                  style={{
                    background:
                      intensity > 0
                        ? `hsl(22 100% 57% / ${intensity})`
                        : "hsl(var(--muted))",
                  }}
                />
              );
            })}
          </div>
          <div className="text-[10px] text-muted-foreground mt-2">
            Last 30 days activity
          </div>
        </div>

        {/* Achievements */}
        <div className="col-span-1 bg-card border border-border rounded-lg p-5">
          <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">
            ACHIEVEMENTS
          </div>
          <div className="space-y-2">
            {achievements.map((a) => (
              <div
                key={a.name}
                className={`flex items-center gap-2 py-1.5 px-2 rounded text-xs ${a.unlocked ? "bg-primary/10 border border-primary/20 text-primary" : "bg-muted/50 text-muted-foreground"}`}
              >
                <Trophy
                  className={`w-3.5 h-3.5 ${a.unlocked ? "text-primary" : "text-muted-foreground"}`}
                />
                <span className="font-medium">{a.name}</span>
                {!a.unlocked && (
                  <div className="ml-auto text-[10px]">LOCKED</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Mock Test Trend */}
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">
              MOCK TEST PERFORMANCE TREND
            </div>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={mockTestTrend}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="test"
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                domain={[50, 100]}
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="hsl(152 100% 50%)"
                strokeWidth={2}
                dot={{ fill: "hsl(152 100% 50%)", r: 3 }}
                style={{
                  filter: "drop-shadow(0 0 4px hsl(152 100% 50% / 0.5))",
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Study */}
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-accent" />
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">
              HOURS STUDIED THIS WEEK
            </div>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={weeklyStudy}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Bar
                dataKey="hours"
                fill="hsl(22 100% 57%)"
                radius={[2, 2, 0, 0]}
                style={{
                  filter: "drop-shadow(0 0 4px hsl(22 100% 57% / 0.4))",
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weak Topics + Today's Plan */}
      <div className="grid grid-cols-2 gap-4">
        {/* Weak Topics */}
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-accent" />
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">
              WEAK TOPIC SPOTLIGHT
            </div>
          </div>
          <div className="space-y-3">
            {weakTopics.map((t, i) => (
              <div
                key={t.topic}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted border border-border"
              >
                <div
                  className={`text-sm font-bold font-mono ${i === 0 ? "text-red-400" : "text-accent"}`}
                >
                  {i === 0 ? "!" : i + 1}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{t.topic}</div>
                  <div className="text-[10px] text-muted-foreground">
                    {t.subject}
                  </div>
                </div>
                <div
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border ${i === 0 ? "text-red-400 border-red-400/30 bg-red-400/10" : "text-accent border-accent/30 bg-accent/10"}`}
                >
                  {t.severity.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Plan */}
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4 text-primary" />
            <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em]">
              TODAY'S OPERATION PLAN
            </div>
          </div>
          <div className="space-y-2">
            {todayPlan.map((task) => (
              <div
                key={task.topic}
                className="flex items-center gap-3 p-2.5 rounded bg-muted border border-border"
              >
                {task.status === "completed" && (
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                )}
                {task.status === "in-progress" && (
                  <div className="w-4 h-4 rounded-full border-2 border-accent flex-shrink-0 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                )}
                {task.status === "not-started" && (
                  <Circle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs font-medium truncate ${task.status === "completed" ? "line-through text-muted-foreground" : "text-foreground"}`}
                  >
                    {task.topic}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {task.subject}
                  </div>
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">
                  {task.time}
                </div>
                <div
                  className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    task.status === "completed"
                      ? "bg-primary/10 text-primary"
                      : task.status === "in-progress"
                        ? "bg-accent/10 text-accent"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {task.status === "completed"
                    ? "DONE"
                    : task.status === "in-progress"
                      ? "ACTIVE"
                      : "PENDING"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
