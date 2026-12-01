import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projet" };

// Route dynamique : [id] correspond à l'identifiant du projet dans l'URL
export default async function ProjectPage({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;

  return (
    <div className="px-[100px] py-20">
      <h1 className="font-heading text-2xl font-semibold text-grey-800">Projet {id}</h1>
    </div>
  );
}
