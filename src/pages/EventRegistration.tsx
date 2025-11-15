import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Calendar, MapPin, Clock, Banknote, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { mockApi } from "@/lib/mockData";
import { useAuthStore } from "@/store/authStore";
import { PolicyDialog } from "@/components/PolicyDialog";

const EventRegistration = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isAuthenticated, user } = useAuthStore();

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showTermsDialog, setShowTermsDialog] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: event, isLoading } = useQuery({
    queryKey: ["event", eventId],
    queryFn: () => mockApi.getEventById(eventId || ""),
    enabled: !!eventId,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s+/g, ""))) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!agreedToTerms) {
      newErrors.terms = "You must agree to the terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.email || user.email.trim() === "") {
      setErrors((prev) => ({
        ...prev,
        email:
          "Please add your email address in profile settings before registering for an event.",
      }));
      return;
    }

    if (validateForm()) {
      setShowConfirmDialog(true);
    }
  };

  const handleConfirmRegistration = () => {
    const registrationAmount = event?.data?.registrationAmount || 0;
    const isFree = registrationAmount === 0;

    console.log("Registration confirmed:", {
      eventId,
      ...formData,
      amount: registrationAmount,
    });

    setShowConfirmDialog(false);

    if (isFree) {
      // Free event - complete registration directly
      // In production, you would save registration to backend
      alert(
        `Registration successful! You have been registered for ${event?.data?.title}. A confirmation email will be sent to ${formData.email}.`
      );
      navigate("/events");
    } else {
      // Paid event - redirect to payment gateway
      // In production, you would call your backend API here
      // which would create a Razorpay order and return the payment details
      alert(
        "Razorpay integration will be handled on the backend. You will be redirected to payment gateway."
      );
      navigate("/events");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">
          Loading event details...
        </div>
      </div>
    );
  }

  if (!event?.data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Event not found</h2>
          <Button onClick={() => navigate("/events")}>Back to Events</Button>
        </div>
      </div>
    );
  }

  const eventData = event.data;
  const registrationAmount = eventData.registrationAmount || 0;
  const isFree = registrationAmount === 0;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        {/* Title Section */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2">Registration</h1>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        {/* Registration Card */}
        <Card className="overflow-hidden border-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left Side - Form */}
            <div className="p-6 bg-background">
              <h2 className="text-xl font-bold mb-5">Book Your Seat</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName">Name</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className={errors.fullName ? "border-destructive" : ""}
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email ID</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone No.</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className={errors.phone ? "border-destructive" : ""}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone}</p>
                  )}
                </div>

                {/* Registration Amount Display */}
                <div className="space-y-2">
                  <Label>Registration Amount</Label>
                  <div className="bg-muted/50 p-4 rounded-lg border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">
                        Amount:
                      </span>
                      <span className="text-lg font-bold">
                        {isFree ? "Free" : `₹${registrationAmount}`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => {
                      setAgreedToTerms(checked as boolean);
                      if (errors.terms) {
                        setErrors((prev) => ({ ...prev, terms: "" }));
                      }
                    }}
                    className={errors.terms ? "border-destructive" : ""}
                  />
                  <Label htmlFor="terms" className="text-sm cursor-pointer">
                    I agree to the{" "}
                    <button
                      type="button"
                      className="text-primary hover:underline"
                      onClick={() => setShowTermsDialog(true)}
                    >
                      terms & conditions
                    </button>
                  </Label>
                </div>
                {errors.terms && (
                  <p className="text-sm text-destructive">{errors.terms}</p>
                )}

                {/* Submit Button */}
                <Button type="submit" className="w-full" size="lg">
                  Confirm Registration
                </Button>
              </form>
            </div>

            {/* Right Side - Event Image */}
            <div className="relative h-full min-h-[500px] lg:min-h-0">
              {eventData.image ? (
                <img
                  src={eventData.image}
                  alt={eventData.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">
                      No event image available
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Registration</AlertDialogTitle>
            <AlertDialogDescription className="space-y-4">
              <div>Please confirm your registration details:</div>
              <div className="bg-muted p-4 rounded-lg space-y-2 text-sm">
                <div>
                  <strong>Name:</strong> {formData.fullName}
                </div>
                <div>
                  <strong>Email:</strong> {formData.email}
                </div>
                <div>
                  <strong>Phone:</strong> {formData.phone}
                </div>
                <div>
                  <strong>Event:</strong> {eventData.title}
                </div>
                <div>
                  <strong>Amount:</strong>{" "}
                  {isFree ? "Free Entry" : `₹${registrationAmount}`}
                </div>
              </div>
              {!isFree && (
                <div className="text-sm">
                  You will be redirected to the payment gateway to complete your
                  registration.
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmRegistration}>
              {isFree ? "Confirm Registration" : "Proceed to Payment"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Terms and Conditions Dialog */}
      <PolicyDialog
        type="terms"
        open={showTermsDialog}
        onOpenChange={setShowTermsDialog}
      />
    </div>
  );
};

export default EventRegistration;
