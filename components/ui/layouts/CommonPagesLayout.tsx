import React from "react";

interface CommonPagesLayoutProps {
  children: React.ReactNode;
}

export default function CommonPagesLayout({
  children,
}: CommonPagesLayoutProps) {
  return <div className="flex min-h-svh p-6">{children}</div>;
}
