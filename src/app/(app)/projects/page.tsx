import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projets" };

export default function ProjectsPage() {
  return (
    <div className="px-[100px] py-20">
      <h1 className="font-heading text-2xl font-semibold text-grey-800">Mes projets</h1>
    </div>
  );
}
