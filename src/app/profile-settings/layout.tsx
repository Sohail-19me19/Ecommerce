import type { Metadata } from "next";
import "../globals.css";
import { auth } from "@/libs";
import NavBar from "@/layout/navbar";
import { Content } from "antd/es/layout/layout";

export const metadata: Metadata = {
  title: "Ecommerce App",
  description: "full stack app",
};

export default async function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <div className="min-h-screen overflow-auto bg-[#fafafa]">
      <NavBar user={session?.user} />
      <Content className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">{children}</Content>
    </div>
  );
}
