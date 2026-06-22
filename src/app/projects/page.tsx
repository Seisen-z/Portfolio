import type { Metadata } from "next";
import AllProjects from "@/components/AllProjects";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects Archive | Zandrix Jan Pongos",
  description: "A detailed list and interactive gallery showcase of all desktop apps, automation suites, games clients, and frontend UI templates built by Zandrix.",
  keywords: [
    "Software Portfolio",
    "Roblox UI Library",
    "Next.js Projects",
    "React Applications",
    "Luau script tools",
    "Electron Desktop Client",
  ],
};

export default function ProjectsPage() {
  return (
    <>
      <main className="flex-grow w-full bg-white pt-12">
        <AllProjects />
      </main>
      <Footer />
    </>
  );
}
