import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex h-[68px] items-center justify-between bg-white px-[30px]">
      <Image src="/images/logo-black.svg" alt="Abricot" width={101} height={13} />
      <p className="text-grey-950">Abricot {new Date().getFullYear()}</p>
    </footer>
  );
}
