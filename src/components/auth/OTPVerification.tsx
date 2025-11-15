import { useState, useRef, KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/hooks/use-toast";

interface OTPVerificationProps {
  emailOrPhone: string;
  password?: string;
  name?: string;
  isRegistration?: boolean;
  isForgotPassword?: boolean;
  onVerified: (isAdmin: boolean, userData?: any) => void;
  onBack: () => void;
}

export function OTPVerification({
  emailOrPhone,
  password,
  name,
  isRegistration = false,
  isForgotPassword = false,
  onVerified,
  onBack,
}: OTPVerificationProps) {
  const { t } = useTranslation();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const login = useAuthStore((state) => state.login);

  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);

    // Focus last filled input or next empty
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerify = () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      toast({
        title: t("auth.error"),
        description: t("auth.invalidOTP"),
        variant: "destructive",
      });
      return;
    }

    setIsVerifying(true);

    // Mock OTP verification
    setTimeout(() => {
      if (isForgotPassword) {
        // Just verify OTP for password reset, don't login
        toast({
          title: t("auth.success"),
          description: "OTP verified successfully",
        });
        setIsVerifying(false);
        onVerified(false);
        return;
      }

      // Determine role based on email/phone
      // Admin if email contains 'admin' or phone starts with '999'
      const isAdmin =
        emailOrPhone.toLowerCase().includes("admin") ||
        emailOrPhone.startsWith("999");

      // Mock user data
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: name || (isRegistration ? "New User" : "Existing User"),
        email: emailOrPhone.includes("@")
          ? emailOrPhone
          : `${emailOrPhone}@example.com`,
        phone: emailOrPhone.includes("@") ? undefined : emailOrPhone,
        role: isAdmin ? ("admin" as const) : ("customer" as const),
        addresses: [],
      };

      const mockToken =
        "mock-jwt-token-" + Math.random().toString(36).substr(2);

      login(mockUser, mockToken);

      toast({
        title: t("auth.success"),
        description: isRegistration
          ? "Registration successful!"
          : isAdmin
          ? t("auth.adminLoginSuccess")
          : t("auth.loginSuccess"),
      });

      setIsVerifying(false);
      onVerified(isAdmin, mockUser);
    }, 1500);
  };

  const getTitle = () => {
    if (isForgotPassword) return "Reset Password";
    if (isRegistration) return "Verify Registration";
    return "Verify OTP";
  };

  const getDescription = () => {
    if (isForgotPassword)
      return `Enter the 6-digit code sent to ${emailOrPhone} to reset your password`;
    if (isRegistration)
      return `Enter the 6-digit code sent to ${emailOrPhone} to verify your account`;
    return `Enter the 6-digit code sent to ${emailOrPhone}`;
  };

  const handleResendOTP = () => {
    toast({
      title: t("auth.success"),
      description: `OTP has been resent to ${emailOrPhone}`,
    });
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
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
          {getTitle()}
        </h2>
        <p className="text-sm text-muted-foreground">
          {getDescription()}
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="ml-1 h-auto p-1 inline-flex"
          >
            <Pencil className="h-3 w-3" />
          </Button>
        </p>
      </div>

      {/* OTP Input - 6 Separate Boxes */}
      <div className="space-y-6">
        <div className="flex justify-center gap-2">
          {otp.map((digit, index) => (
            <Input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className="w-12 h-12 text-center text-lg font-semibold"
              autoFocus={index === 0}
            />
          ))}
        </div>

        <Button
          onClick={handleVerify}
          className="w-full"
          size="lg"
          disabled={isVerifying || otp.join("").length !== 6}
        >
          {isVerifying ? "Verifying..." : "Verify & Continue"}
        </Button>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Didn't receive the code?
          </p>
          <Button
            variant="link"
            className="text-primary"
            onClick={handleResendOTP}
            disabled={isVerifying}
          >
            Resend OTP
          </Button>
        </div>
      </div>
    </div>
  );
}
