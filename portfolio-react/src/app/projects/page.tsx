import { Suspense } from "react";
import ProjectsShell from "../components/projectsShell";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#f4f4f1] px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto min-h-screen max-w-[1320px] overflow-hidden rounded-[1.5rem] border border-black/[0.06] bg-white shadow-sm sm:rounded-[2rem]">
        <Suspense fallback={<div className="py-20 text-center">Loading…</div>}>
          <ProjectsShell />
        </Suspense>
      </div>
    </main>
  );
}
