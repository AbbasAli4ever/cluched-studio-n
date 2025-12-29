"use client";
import { Header } from "@/screens/Desing/sections/Header/Header";
import AOSInit from "@/components/AOSInit";
import { ContentWrapperSection } from "@/screens/Desing/sections/ContentWrapperSection/ContentWrapperSection";
import { DesktopLayoutSection } from "@/screens/Desing/sections/DesktopLayoutSection/DesktopLayoutSection";
import { usePathname } from "next/navigation";

export function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMultihopPage = pathname === "/games/multihop";

  return (
    <>
      <AOSInit />
      {!isMultihopPage && <Header />}
      {children}
      {!isMultihopPage && <ContentWrapperSection />}
      {!isMultihopPage && <DesktopLayoutSection />}
    </>
  );
}
