"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { useFishTank } from "@/hooks/use-fish-tank";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const { authError, login, signup } = useFishTank();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("ryan@example.com");
  const [password, setPassword] = useState("ryan1234");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    const success =
      mode === "login"
        ? await login(email, password)
        : await signup({
            fullName,
            email,
            password,
          });
    setSubmitting(false);

    if (success) {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-6 py-16">
      <div className="mx-auto w-full max-w-md">
        <Card>
          <CardContent className="space-y-6 pt-6">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF]">
                <LockKeyhole className="h-6 w-6 text-[#4F46E5]" />
              </div>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">Fish Tank</p>
              <h1 className="mt-3 text-3xl font-semibold text-[#0F172A]">
                {mode === "login" ? "Log in" : "Create account"}
              </h1>
              <p className="mt-3 text-sm leading-7 text-[#64748B]">
                {mode === "login"
                  ? "Sign in to your private workspace and shared Team ideas."
                  : "Create your account and Fish Tank will set up your personal workspace automatically."}
              </p>
            </div>

            <div className="inline-flex w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={
                  mode === "login"
                    ? "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-[#0F172A] shadow-sm"
                    : "flex-1 rounded-lg px-3 py-2 text-sm text-[#64748B]"
                }
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={
                  mode === "signup"
                    ? "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-[#0F172A] shadow-sm"
                    : "flex-1 rounded-lg px-3 py-2 text-sm text-[#64748B]"
                }
              >
                Sign up
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {mode === "signup" ? (
                <div className="space-y-2">
                  <Label htmlFor="full-name">Full name</Label>
                  <Input
                    id="full-name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Ryan Fox"
                  />
                </div>
              ) : null}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={email} onChange={(event) => setEmail(event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
              {authError ? <p className="text-sm text-rose-600">{authError}</p> : null}
              <Button className="w-full" disabled={submitting} type="submit">
                {submitting
                  ? mode === "login"
                    ? "Signing in..."
                    : "Creating account..."
                  : mode === "login"
                    ? "Sign in"
                    : "Create account"}
              </Button>
            </form>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm leading-6 text-[#64748B]">
              Demo mode accounts: <span className="font-medium text-[#334155]">ryan@example.com / ryan1234</span> and{" "}
              <span className="font-medium text-[#334155]">gavriil@example.com / gavriil1234</span>.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
