import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Eye, EyeOff, User, Wrench, Shield } from "lucide-react";
import { useSignInMutation } from "@/lib/redux/api";
import { toast } from "react-toastify";
import { getMutationError } from "@/lib/utils";
import { useDispatch } from "react-redux";
import { setUser } from "@/lib/redux/features/authSlice";

export type SignInInputType = {
  email: string;
  password: string;
};

const demoAccounts: {
  label: string;
  email: string;
  password: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    label: "Customer",
    email: "customer@servly.com",
    password: "Customer1",
    icon: User,
  },
  {
    label: "Provider",
    email: "provider@servly.com",
    password: "Provider1",
    icon: Wrench,
  },
  {
    label: "Admin",
    email: "admin@servly.com",
    password: "Admin1",
    icon: Shield,
  },
];

const SignInForm = () => {
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);

  const [signIn, { isLoading }] = useSignInMutation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignInInputType>({
    defaultValues: { email: "", password: "" },
  });

  const fillDemo = (email: string, password: string) => {
    setValue("email", email, { shouldValidate: true });
    setValue("password", password, { shouldValidate: true });
  };

  const onSubmit = async (data: SignInInputType) => {
    const res = await signIn(data);

    if (res.data) {
      dispatch(setUser(res.data.data));
      toast.success("Sign in successful!");
    } else {
      toast.error(getMutationError(res.error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* ---------- Demo accounts ---------- */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground">
          Quick fill — demo accounts
        </p>
        <div className="grid grid-cols-3 gap-2">
          {demoAccounts.map(({ label, email, password, icon: Icon }) => (
            <Button
              key={label}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fillDemo(email, password)}
              className="flex items-center gap-1.5"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Button>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border/60" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">or</span>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-foreground">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          className="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
        />
        {errors.email && (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-foreground">
            Password
          </Label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-primary underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            aria-invalid={!!errors.password}
            className="border-input bg-background pr-10 text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50"
            {...register("password", {
              required: "Password is required",
            })}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground transition hover:text-foreground"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-destructive">{errors.password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={isSubmitting || isLoading}
      >
        {isSubmitting || isLoading ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
};

export default SignInForm;
