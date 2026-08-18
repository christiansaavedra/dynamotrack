import CommonPagesLayout from "@/components/ui/layouts/CommonPagesLayout";
import React from "react";

interface Props {
  children: React.ReactNode;
}

export default function LoginLayout({ children }: Props) {
  return <CommonPagesLayout>{children}</CommonPagesLayout>;
}
