import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { OTPVerification } from "@/components/auth/OTPVerification";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { useNavigate } from "react-router-dom";

type AuthStep =
  | "login-initial"
  | "login-password"
  | "register"
  | "otp-login"
  | "otp-register"
  | "forgot-password"
  | "otp-forgot-password"
  | "reset-password";

interface AuthPageProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultStep?: AuthStep;
}

// Mock user database - in real app this would be backend
const mockUsers = [
  { emailOrPhone: "admin@test.com", password: "admin123", isAdmin: true },
  { emailOrPhone: "user@test.com", password: "user1234", isAdmin: false },
  { emailOrPhone: "9876543210", password: "test1234", isAdmin: false },
];

export default function AuthPage({
  open,
  onOpenChange,
  defaultStep = "login-initial",
}: AuthPageProps) {
  const [step, setStep] = useState<AuthStep>(defaultStep);
  const [credentials, setCredentials] = useState({
    emailOrPhone: "",
    password: "",
    name: "",
  });
  const navigate = useNavigate();

  // Reset to default step when dialog opens
  useEffect(() => {
    if (open) {
      setStep(defaultStep);
      setCredentials({ emailOrPhone: "", password: "", name: "" });
    }
  }, [open, defaultStep]);

  // Step 1: User enters email/phone and clicks continue
  const handleLoginInitialSubmit = (emailOrPhone: string) => {
    setCredentials({ ...credentials, emailOrPhone });

    // Check if user exists in mock database
    const userExists = mockUsers.find((u) => u.emailOrPhone === emailOrPhone);

    if (userExists) {
      // User exists - show password field
      setStep("login-password");
    } else {
      // User doesn't exist - redirect to registration with pre-filled email/phone
      setStep("register");
    }
  };

  // Step 2: User enters password and clicks sign in
  const handlePasswordSubmit = (password: string) => {
    setCredentials({ ...credentials, password });
    // Move to OTP verification
    setStep("otp-login");
  };

  // Registration: User fills form and clicks verify mobile number
  const handleRegisterSubmit = (
    name: string,
    phone: string,
    password: string
  ) => {
    setCredentials({ emailOrPhone: phone, password, name });
    setStep("otp-register");
  };

  // Forgot password flow
  const handleForgotPasswordSubmit = (emailOrPhone: string) => {
    setCredentials({ ...credentials, emailOrPhone });
    setStep("otp-forgot-password");
  };

  // After OTP verification in forgot password flow
  const handleForgotPasswordOTPVerified = () => {
    setStep("reset-password");
  };

  // Reset password submit
  const handleResetPasswordSubmit = (password: string) => {
    console.log(
      "Password reset for:",
      credentials.emailOrPhone,
      "New password:",
      password
    );
    // In real app, update password in backend
    setStep("login-initial");
  };

  // OTP verified - complete login/registration
  const handleOTPVerified = (isAdmin: boolean, userData?: any) => {
    onOpenChange(false);
    if (isAdmin) {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  const handleBackToAuth = () => {
    if (step === "login-password") {
      setStep("login-initial");
    } else if (step === "otp-login") {
      setStep("login-password");
    } else if (step === "otp-register") {
      setStep("register");
    } else if (step === "otp-forgot-password") {
      setStep("forgot-password");
    } else if (step === "reset-password") {
      setStep("otp-forgot-password");
    } else if (step === "forgot-password") {
      setStep("login-initial");
    } else {
      setStep("login-initial");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-0 gap-0 max-h-[90vh] overflow-y-auto">
        {step === "login-initial" && (
          <LoginForm
            onSubmit={handleLoginInitialSubmit}
            onSwitchToRegister={() => setStep("register")}
            onForgotPassword={() => setStep("forgot-password")}
          />
        )}
        {step === "login-password" && (
          <LoginForm
            emailOrPhone={credentials.emailOrPhone}
            showPasswordField={true}
            onPasswordSubmit={handlePasswordSubmit}
            onSwitchToRegister={() => setStep("register")}
            onForgotPassword={() => setStep("forgot-password")}
            onBack={handleBackToAuth}
          />
        )}
        {step === "register" && (
          <RegisterForm
            emailOrPhone={credentials.emailOrPhone}
            onSubmit={handleRegisterSubmit}
            onSwitchToLogin={() => setStep("login-initial")}
          />
        )}
        {step === "otp-login" && (
          <OTPVerification
            emailOrPhone={credentials.emailOrPhone}
            password={credentials.password}
            isRegistration={false}
            isForgotPassword={false}
            onVerified={handleOTPVerified}
            onBack={handleBackToAuth}
          />
        )}
        {step === "otp-register" && (
          <OTPVerification
            emailOrPhone={credentials.emailOrPhone}
            password={credentials.password}
            name={credentials.name}
            isRegistration={true}
            isForgotPassword={false}
            onVerified={handleOTPVerified}
            onBack={handleBackToAuth}
          />
        )}
        {step === "otp-forgot-password" && (
          <OTPVerification
            emailOrPhone={credentials.emailOrPhone}
            isRegistration={false}
            isForgotPassword={true}
            onVerified={handleForgotPasswordOTPVerified}
            onBack={handleBackToAuth}
          />
        )}
        {step === "forgot-password" && (
          <ForgotPasswordForm
            onSubmit={handleForgotPasswordSubmit}
            onBack={handleBackToAuth}
          />
        )}
        {step === "reset-password" && (
          <ResetPasswordForm
            emailOrPhone={credentials.emailOrPhone}
            onSubmit={handleResetPasswordSubmit}
            onBack={handleBackToAuth}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
