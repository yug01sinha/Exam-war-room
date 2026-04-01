import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Brain,
  HelpCircle,
  CalendarDays,
  FileText,
  MessageSquare,
  BarChart3,
  Shield,
  Zap,
  Flame,
} from "lucide-react";

const navItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/ai-tutor", icon: Brain, label: "AI Tutor" },
  { path: "/doubt-solver", icon: HelpCircle, label: "Doubt Solver" },
  { path: "/study-planner", icon: CalendarDays, label: "Study Planner" },
  { path: "/mock-tests", icon: FileText, label: "Mock Tests" },
  { path: "/notes-chatbot", icon: MessageSquare, label: "Notes Chatbot" },
  { path: "/performance", icon: BarChart3, label: "Performance" },
];

const XP_CURRENT = 4280;
const XP_NEXT = 5000;
const XP_PERCENT = Math.round((XP_CURRENT / XP_NEXT) * 100);

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 min-h-screen flex flex-col bg-sidebar border-r border-border relative">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      {/* Logo */}
      <div className="px-5 py-5 border-b border-border relative">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-primary/10 border border-primary/30 flex items-center justify-center glow-primary">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="text-xs font-mono text-primary tracking-[0.2em] text-glow-primary">EXAM</div>
            <div className="text-sm font-bold tracking-[0.15em] text-foreground -mt-0.5">WAR ROOM</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 relative">
        <div className="text-[10px] font-mono text-muted-foreground tracking-[0.15em] px-3 pb-2">OPERATIONS</div>
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              data-testid={`nav-${item.label.toLowerCase().replace(/ /g, "-")}`}
              className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-all duration-150 group relative ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/20 glow-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-full glow-primary" />
              )}
              <item.icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
              <span>{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary glow-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="px-4 py-4 border-t border-border relative">
        <div className="bg-card border border-border rounded-lg p-3 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary">
              AS
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-foreground truncate">Arjun Sharma</div>
              <div className="text-[10px] text-primary font-mono tracking-wide flex items-center gap-1">
                <Zap className="w-2.5 h-2.5" />
                COMMANDER
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-accent">
              <Flame className="w-3.5 h-3.5" />
              <span className="font-semibold">14 day streak</span>
            </div>
            <div className="text-primary font-mono text-[11px]">{XP_CURRENT.toLocaleString()} XP</div>
          </div>

          <div>
            <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
              <span>Commander → General</span>
              <span>{XP_PERCENT}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${XP_PERCENT}%`, boxShadow: "0 0 8px hsl(152 100% 50% / 0.6)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
