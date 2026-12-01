import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mon compte" };

export default function ProfilePage() {
  return (
    <div className="px-[100px] py-20">
      <h1 className="font-heading text-2xl font-semibold text-grey-800">Mon compte</h1>
    </div>
  );
}
