import { useState, useEffect } from "react";
import { CalendarDays, Play, Pause, RotateCcw, CheckCircle2, Circle, Clock } from "lucide-react";

type TaskStatus = "not-started" | "in-progress" | "completed";

interface Task {
  id: string;
  topic: string;
  subject: string;
  duration: string;
  status: TaskStatus;
}

interface Day {
  day: string;
  date: string;
  tasks: Task[];
}

const initialDays: Day[] = [
  {
    day: "MON", date: "Mar 31",
    tasks: [
      { id: "t1", topic: "Quadratic Equations", subject: "Math", duration: "90m", status: "completed" },
      { id: "t2", topic: "Chemical Reactions", subject: "Science", duration: "60m", status: "completed" },
    ],
  },
  {
    day: "TUE", date: "Apr 1",
    tasks: [
      { id: "t3", topic: "Light — Reflection", subject: "Science", duration: "120m", status: "in-progress" },
      { id: "t4", topic: "Federalism", subject: "SST", duration: "60m", status: "not-started" },
    ],
  },
  {
    day: "WED", date: "Apr 2",
    tasks: [
      { id: "t5", topic: "Trigonometry", subject: "Math", duration: "90m", status: "not-started" },
      { id: "t6", topic: "Unseen Passage", subject: "English", duration: "45m", status: "not-started" },
      { id: "t7", topic: "Metals & Non-Metals", subject: "Science", duration: "60m", status: "not-started" },
    ],
  },
  {
    day: "THU", date: "Apr 3",
    tasks: [
      { id: "t8", topic: "Coordinate Geometry", subject: "Math", duration: "75m", status: "not-started" },
      { id: "t9", topic: "Life Processes", subject: "Science", duration: "90m", status: "not-started" },
    ],
  },
  {
    day: "FRI", date: "Apr 4",
    tasks: [
      { id: "t10", topic: "Full Mock Test", subject: "All", duration: "180m", status: "not-started" },
    ],
  },
  {
    day: "SAT", date: "Apr 5",
    tasks: [
      { id: "t11", topic: "Mock Test Analysis", subject: "All", duration: "60m", status: "not-started" },
      { id: "t12", topic: "Weak Topic Revision", subject: "Math", duration: "120m", status: "not-started" },
      { id: "t13", topic: "Essay Writing", subject: "English", duration: "60m", status: "not-started" },
    ],
  },
  {
    day: "SUN", date: "Apr 6",
    tasks: [
      { id: "t14", topic: "Heredity & Evolution", subject: "Science", duration: "90m", status: "not-started" },
      { id: "t15", topic: "Resources & Development", subject: "SST", duration: "60m", status: "not-started" },
    ],
  },
];

const statusColors: Record<TaskStatus, string> = {
  "completed": "bg-primary/10 border-primary/20 text-primary",
  "in-progress": "bg-accent/10 border-accent/20 text-accent",
  "not-started": "bg-muted border-border text-muted-foreground",
};

const statusLabel: Record<TaskStatus, string> = {
  "completed": "DONE",
  "in-progress": "ACTIVE",
  "not-started": "PENDING",
};

const subjectColors: Record<string, string> = {
  "Math": "text-primary",
  "Science": "text-blue-400",
  "SST": "text-cyan-400",
  "English": "text-purple-400",
  "All": "text-accent",
};

const POMODORO_DURATION = 25 * 60;

export default function StudyPlanner() {
  const [days, setDays] = useState<Day[]>(initialDays);
  const [timer, setTimer] = useState(POMODORO_DURATION);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) { setIsRunning(false); return POMODORO_DURATION; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const toggleTask = (dayIdx: number, taskId: string) => {
    setDays((prev) => prev.map((d, di) => {
      if (di !== dayIdx) return d;
      return {
        ...d,
        tasks: d.tasks.map((t) => {
          if (t.id !== taskId) return t;
          return { ...t, status: t.status === "completed" ? "not-started" : "completed" };
        }),
      };
    }));
  };

  const totalTasks = days.flatMap((d) => d.tasks).length;
  const completedTasks = days.flatMap((d) => d.tasks).filter((t) => t.status === "completed").length;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="p-6 space-y-6 relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="text-[10px] font-mono text-primary tracking-[0.25em] mb-1">TACTICAL OPERATIONS</div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <CalendarDays className="w-6 h-6 text-primary" />
          War Room Operations
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">Week 3 of 8 — Campaign Phase 3: Core Subject Mastery</p>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent" />
      </div>

      {/* Progress + Pomodoro */}
      <div className="grid grid-cols-3 gap-4">
        {/* Weekly Progress */}
        <div className="col-span-2 bg-card border border-border rounded-lg p-5">
          <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">WEEK PROGRESS</div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold">Week 3 of 8 — {progressPercent}% Complete</span>
            <span className="text-xs font-mono text-primary">{completedTasks}/{totalTasks} tasks</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${progressPercent}%`, boxShadow: "0 0 8px hsl(152 100% 50% / 0.5)" }}
            />
          </div>
          <div className="mt-2 text-xs text-muted-foreground">{totalTasks - completedTasks} tasks remaining this week</div>
        </div>

        {/* Pomodoro Timer */}
        <div className="bg-card border border-border rounded-lg p-5 flex flex-col items-center">
          <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">POMODORO TIMER</div>
          <div className={`text-4xl font-bold font-mono mb-4 ${isRunning ? "text-primary text-glow-primary" : "text-foreground"}`}>
            {formatTime(timer)}
          </div>
          <div className="flex gap-2">
            <button
              data-testid="button-timer-toggle"
              onClick={() => setIsRunning((r) => !r)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded text-xs hover:bg-primary/20 transition-all"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isRunning ? "Pause" : "Start"}
            </button>
            <button
              data-testid="button-timer-reset"
              onClick={() => { setIsRunning(false); setTimer(POMODORO_DURATION); }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-muted border border-border text-muted-foreground rounded text-xs hover:text-foreground transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div>
        <div className="text-[10px] font-mono text-muted-foreground tracking-[0.2em] mb-3">WEEKLY OPERATION SCHEDULE</div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, di) => (
            <div
              key={day.day}
              className={`bg-card border rounded-lg p-3 space-y-2 ${di === 1 ? "border-primary/30 glow-primary" : "border-border"}`}
              data-testid={`day-${day.day}`}
            >
              <div className={`text-center ${di === 1 ? "text-primary" : "text-muted-foreground"}`}>
                <div className="text-[10px] font-bold font-mono tracking-wider">{day.day}</div>
                <div className="text-[10px]">{day.date}</div>
                {di === 1 && <div className="text-[8px] text-primary font-mono mt-0.5">TODAY</div>}
              </div>
              <div className="space-y-1.5">
                {day.tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(di, task.id)}
                    className="cursor-pointer group"
                    data-testid={`task-${task.id}`}
                  >
                    <div className={`p-1.5 rounded border text-[9px] transition-all ${statusColors[task.status]} hover:opacity-80`}>
                      <div className="flex items-center gap-1 mb-0.5">
                        {task.status === "completed" ? (
                          <CheckCircle2 className="w-2.5 h-2.5 flex-shrink-0" />
                        ) : (
                          <Circle className="w-2.5 h-2.5 flex-shrink-0" />
                        )}
                        <span className={`font-bold font-mono text-[8px] ${subjectColors[task.subject] || "text-muted-foreground"}`}>{task.subject}</span>
                      </div>
                      <div className={`leading-tight font-medium ${task.status === "completed" ? "line-through opacity-60" : ""}`}>{task.topic}</div>
                      <div className="flex items-center gap-0.5 mt-0.5 opacity-60">
                        <Clock className="w-2 h-2" />
                        <span>{task.duration}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground mt-2 font-mono">CLICK ANY TASK TO TOGGLE COMPLETION STATUS</p>
      </div>
    </div>
  );
}
