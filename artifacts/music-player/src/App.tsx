import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { PlayerProvider } from "@/context/PlayerContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { BottomPlayer } from "@/components/layout/BottomPlayer";
import { MobileTabNav } from "@/components/layout/MobileTabNav";
import Home from "@/pages/home";
import Search from "@/pages/search";
import Library from "@/pages/library";
import Podcast from "@/pages/podcast";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex w-full overflow-hidden bg-black text-white h-[calc(100vh-120px)] md:h-[calc(100vh-90px)]">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/search" component={Search} />
          <Route path="/library" component={Library} />
          <Route path="/podcast" component={Podcast} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <PlayerProvider>
          <div className="h-screen w-full flex flex-col bg-black overflow-hidden">
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
              <MobileTabNav />
            </WouterRouter>
            <BottomPlayer />
          </div>
          <Toaster />
        </PlayerProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
