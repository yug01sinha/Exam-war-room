import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import AITutor from "@/pages/AITutor";
import DoubtSolver from "@/pages/DoubtSolver";
import StudyPlanner from "@/pages/StudyPlanner";
import MockTests from "@/pages/MockTests";
import NotesChatbot from "@/pages/NotesChatbot";
import Performance from "@/pages/Performance";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/ai-tutor" component={AITutor} />
        <Route path="/doubt-solver" component={DoubtSolver} />
        <Route path="/study-planner" component={StudyPlanner} />
        <Route path="/mock-tests" component={MockTests} />
        <Route path="/notes-chatbot" component={NotesChatbot} />
        <Route path="/performance" component={Performance} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
