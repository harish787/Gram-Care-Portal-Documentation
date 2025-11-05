"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "@/components/Sidebar";

import OverviewSection from "@/components/sections/OverviewSection";
import SetupSection from "@/components/sections/SetupSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";

export default function Layout() {
  const [activeSection, setActiveSection] = useState("overview");
  const [open, setOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <OverviewSection />;
      case "setup":
        return <SetupSection />;
      case "how-it-works":
        return <HowItWorksSection />;
      default:
        return <OverviewSection />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-foreground">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 border-b">
        <h1 className="text-lg font-semibold">Gram Care Portal</h1>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="p-2 rounded-md hover:bg-accent transition">
              <Menu className="w-5 h-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0">
            <Sidebar
              activeSection={activeSection}
              setActiveSection={setActiveSection}
              onNavigate={() => setOpen(false)}
            />
          </SheetContent>
        </Sheet>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 border-r">
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">{renderContent()}</main>
    </div>
  );
}
