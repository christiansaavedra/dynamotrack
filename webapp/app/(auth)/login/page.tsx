"use client";

import { Button } from "@/components/ui/button";
import { useAuthStore } from "../lib/providers";

export default function LoginPage() {
  const { user, setUser } = useAuthStore((state) => state);

  return (
    <div className="justify align-center flex flex-col justify-center gap-2">
      <h1>{user?.name ?? "No name"}</h1>
      <Button
        variant="destructive"
        onClick={() => setUser({ name: "Chris", email: "test" })}
      >
        Test
      </Button>
    </div>
  );
}
