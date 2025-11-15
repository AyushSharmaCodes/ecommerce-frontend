import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { validators, ValidationError } from "@/lib/validation";
import { FormError } from "@/components/ui/form-error";
import { toast } from "@/hooks/use-toast";

interface LoginFormProps {
  emailOrPhone?: string;
  showPasswordField?: boolean;
  onSubmit?: (value: string) => void;
  onPasswordSubmit?: (password: string) => void;
  onSwitchToRegister: () => void;
  onForgotPassword: () => void;
  onBack?: () => void;
}

export function LoginForm({
  emailOrPhone: initialEmailOrPhone = "",
  showPasswordField = false,
  onSubmit,
  onPasswordSubmit,
  onSwitchToRegister,
  onForgotPassword,
  onBack,
}: LoginFormProps) {
  const { t } = useTranslation();
  const [emailOrPhone, setEmailOrPhone] = useState(initialEmailOrPhone);
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<ValidationError>({});

  const validateEmailOrPhone = (value: string): string | null => {
    const requiredError = validators.required(value, "Email or Phone");
    if (requiredError) return requiredError;

    // Check if it's email or phone
    const emailError = validators.email(value);
    const phoneError = validators.phone(value);

    // Valid if either email or phone is valid
    if (!emailError || !phoneError) {
      return null;
    }

    return "Please enter a valid email address or 10-digit phone number";
  };

  const handleEmailOrPhoneChange = (value: string) => {
    setEmailOrPhone(value);
    const error = validateEmailOrPhone(value);
    setErrors((prev) => ({ ...prev, emailOrPhone: error }));
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    const error =
      validators.required(value, "Password") ||
      validators.minLength(value, 6, "Password");
    setErrors((prev) => ({ ...prev, password: error }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate based on current step
    const newErrors: ValidationError = {};

    if (!showPasswordField) {
      const emailOrPhoneError = validateEmailOrPhone(emailOrPhone);
      if (emailOrPhoneError) {
        newErrors.emailOrPhone = emailOrPhoneError;
      }
    } else {
      const passwordError =
        validators.required(password, "Password") ||
        validators.minLength(password, 6, "Password");
      if (passwordError) {
        newErrors.password = passwordError;
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors before continuing",
        variant: "destructive",
      });
      return;
    }

    if (showPasswordField && onPasswordSubmit) {
      onPasswordSubmit(password);
    } else if (onSubmit) {
      onSubmit(emailOrPhone);
    }
  };

  return (
    <div className="p-6 sm:p-8">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <span className="text-3xl">🐄</span>
          </div>
        </div>
        <h2 className="text-lg font-semibold text-foreground mb-1">
          Welcome Back
        </h2>
        <p className="text-sm text-muted-foreground">Sign in to continue</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {onBack && (
          <Button
            variant="ghost"
            className="absolute top-4 left-4"
            onClick={onBack}
          >
            Back
          </Button>
        )}
        <div className="space-y-2">
          <Label htmlFor="emailOrPhone">
            Email / Phone Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="emailOrPhone"
            type="text"
            value={emailOrPhone}
            onChange={(e) => handleEmailOrPhoneChange(e.target.value)}
            placeholder="Enter your email or phone number"
            disabled={showPasswordField}
            className={errors.emailOrPhone ? "border-destructive" : ""}
          />
          <FormError error={errors.emailOrPhone} />
        </div>

        {showPasswordField && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="password">
                Password <span className="text-destructive">*</span>
              </Label>
              <Button
                variant="link"
                className="h-auto p-0 text-xs text-primary"
                type="button"
                onClick={onForgotPassword}
              >
                Forgot Password?
              </Button>
            </div>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              placeholder="Enter your password"
              className={errors.password ? "border-destructive" : ""}
            />
            <FormError error={errors.password} />
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center">
          By continuing, you agree to our{" "}
          <Button
            variant="link"
            className="h-auto p-0 text-xs text-primary"
            type="button"
            onClick={() => window.open("/terms", "_blank")}
          >
            Terms of Use
          </Button>{" "}
          and{" "}
          <Button
            variant="link"
            className="h-auto p-0 text-xs text-primary"
            type="button"
            onClick={() => window.open("/privacy", "_blank")}
          >
            Privacy Policy
          </Button>
          .
        </p>

        <Button type="submit" className="w-full" size="lg">
          {showPasswordField ? "Sign In" : "Continue"}
        </Button>
      </form>

      {/* Divider */}
      {!showPasswordField && (
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
          </div>
        </div>
      )}

      {/* Google OAuth */}
      {!showPasswordField && (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          size="lg"
          onClick={() => {
            // Mock Google OAuth - In production, integrate with Google OAuth API
            console.log("Google OAuth clicked");
          }}
        >
          <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </Button>
      )}

      {/* Switch to Register */}
      <p className="text-center mt-6 text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Button
          variant="link"
          className="px-1 text-primary"
          onClick={onSwitchToRegister}
        >
          Register here
        </Button>
      </p>

      {/* Social Media Links */}
      <div className="mt-6 pt-4 border-t">
        <p className="text-center text-xs text-muted-foreground mb-3">
          Follow Us
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Facebook className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Twitter className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Instagram className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Youtube className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
