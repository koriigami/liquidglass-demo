"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/glass-badge";
import { Button } from "@/components/ui/glass-button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/glass-card";
import { Input } from "@/components/ui/glass-input";
import { Checkbox } from "@/components/ui/glass-checkbox";
import { Switch } from "@/components/ui/glass-toggle";

export default function LoginPage() {
  const [rememberMe, setRememberMe] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: darkMode
          ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)"
          : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
      }}
    >
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <Badge variant="frost">Beta v0.1</Badge>
            <div className="flex items-center gap-2">
              <span className="text-sm text-white/70">Dark</span>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
                aria-label="Toggle dark mode"
              />
            </div>
          </div>
          <CardTitle className="text-2xl pt-4">Welcome back</CardTitle>
          <CardDescription>
            Sign in to your account to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-white/90"
            >
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-white/90"
            >
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full"
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked === true)}
              />
              <label
                htmlFor="remember"
                className="text-sm text-white/70 cursor-pointer"
              >
                Remember me
              </label>
            </div>
            <Button variant="ghost" size="sm" className="text-white/70">
              Forgot password?
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button variant="solid" className="w-full" size="lg">
            Sign In
          </Button>
          <Button variant="frost" className="w-full">
            Continue with Google
          </Button>
          <p className="text-sm text-center text-white/60">
            Don&apos;t have an account?{" "}
            <Button variant="ghost" size="sm" className="text-white/90 p-0">
              Sign up
            </Button>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
