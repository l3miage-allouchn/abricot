import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tableau de bord" };

export default function DashboardPage() {
  return (
    <div className="px-[100px] py-20">
      <h1 className="font-heading text-2xl font-semibold text-grey-800">Tableau de bord</h1>
    </div>
  );
}
