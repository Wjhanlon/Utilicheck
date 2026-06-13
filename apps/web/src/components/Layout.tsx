import { Outlet } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export function Layout() {
  const [dark, setDark] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="px-4 py-3 flex items-center justify-between border-b border-border sticky top-0 z-10 bg-background/80 backdrop-blur">
        <a href="/" className="flex items-center gap-2 text-primary font-semibold tracking-tight">
          <Zap className="w-4 h-4" />
          UtiliCheck
        </a>
        <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            className="p-2 rounded-md hover:bg-muted transition-colors"
            >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      <div className="w-full bg-muted border-b border-dashed border-border flex items-center justify-center h-12 text-xs text-muted-foreground tracking-widest">
        ADVERTISEMENT
      </div>

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-8">
        <Outlet />
      </main>

      <Separator />
      <footer className="text-center text-xs text-muted-foreground py-4">
        UtiliCheck · Data sourced from EIA, FCC, and public records
      </footer>
    </div>
  );
}