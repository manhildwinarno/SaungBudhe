"use client";

import { cn } from "cn";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";
import { useRouter } from "@/i18n/navigation";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const router = useRouter();

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="bg-orange-100 dark:bg-orange-600">
        <CardHeader>
          <CardTitle className="text-red-900/90 dark:text-white text-base sm:text-lg font-bold">
            Login to your account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel
                  className="text-red-900/90 dark:text-white"
                  htmlFor="email"
                >
                  Email
                </FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="mak'e@gmail.com"
                  className="bg-orange-200 dark:bg-amber-600 shadow-lg border-2 border-transparent font-medium focus:outline-none focus:border-2 focus:border-red-950 transition-colors duration-300 hover:border-red-950 hover:bg-orange-300/80 dark:hover:bg-amber-700 placeholder:text-gray-200"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  id="password"
                  type="password"
                  className="bg-orange-200 dark:bg-amber-600 shadow-lg border-2 border-transparent font-medium focus:outline-none focus:border-2 focus:border-red-950 transition-colors duration-300 hover:border-red-950 hover:bg-orange-300/80 dark:hover:bg-amber-700 placeholder:text-gray-200"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Field>
              <Field>
                <Button type="submit" disabled={loading === true}>
                  Login
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await supabase.auth.signInWithPassword({ email, password });
      router.push("/admin");
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    }
  }
}
