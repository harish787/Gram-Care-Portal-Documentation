"use client";

import { cn } from "@/lib/utils";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "setup", label: "Setup Instructions" },
  { id: "how-it-works", label: "How It Works" },
];

export default function Sidebar({
  activeSection,
  setActiveSection,
  onNavigate,
}: {
  activeSection?: string;
  setActiveSection?: (id: string) => void;
  onNavigate?: () => void;
}) {
  return (
    <nav className="p-4 sticky top-0 h-screen overflow-auto bg-white shadow-md">
      <h2 className="text-lg font-bold mb-6">Gram Care Portal</h2>
      <ul className="space-y-2">
        {sections.map((section) => (
          <li key={section.id}>
            <button
              onClick={() => {
                setActiveSection?.(section.id);
                onNavigate?.();
              }}
              className={cn(
                "w-full text-left px-3 py-2 rounded-md transition",
                activeSection === section.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent"
              )}
            >
              {section.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
