import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HandHeart, Check, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Singapore",
  "UAE",
  "Other",
];

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Puducherry",
  "Chandigarh",
];

export default function Donate() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donationType, setDonationType] = useState<"once" | "monthly">("once");
  const [donorInfo, setDonorInfo] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    panCard: "",
  });

  const donationAmounts = [500, 1000, 5000];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    if (value) {
      setSelectedAmount(0);
    } else {
      setSelectedAmount(500);
    }
  };

  const getDonateButtonAmount = () => {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
    return amount > 0 ? `₹${amount.toLocaleString("en-IN")}` : "₹0";
  };

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();

    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;

    if (!amount || amount < 100) {
      toast({
        title: "Invalid Amount",
        description: "Minimum donation amount is ₹100",
        variant: "destructive",
      });
      return;
    }

    if (
      !donorInfo.name ||
      !donorInfo.email ||
      !donorInfo.phone ||
      !donorInfo.state
    ) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // TODO: Integrate with payment gateway (Razorpay/Stripe)
    toast({
      title: "Thank You!",
      description: `Processing your ${
        donationType === "monthly" ? "monthly recurring" : "one-time"
      } donation of ${getDonateButtonAmount()}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <HandHeart className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {t("donate.title")}
            </h1>
            <p className="text-base text-muted-foreground">
              {t("donate.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">
                  {t("donate.cowsHelped")}
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                <p className="text-muted-foreground">
                  {t("donate.mealsProvided")}
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  ₹50L+
                </div>
                <p className="text-muted-foreground">
                  {t("donate.totalRaised")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Main Donation Form */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-2xl">Make Your Donation</CardTitle>
                <CardDescription>
                  All payments are secure and encrypted.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleDonate} className="space-y-6">
                  {/* Donation Type Selection */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold">
                      Donation Type
                    </Label>
                    <RadioGroup
                      value={donationType}
                      onValueChange={(value) =>
                        setDonationType(value as "once" | "monthly")
                      }
                      className="grid grid-cols-2 gap-4"
                    >
                      <div>
                        <RadioGroupItem
                          value="once"
                          id="once"
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor="once"
                          className="flex items-center justify-center rounded-md border-2 border-muted bg-background p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-smooth"
                        >
                          One-Time Donation
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem
                          value="monthly"
                          id="monthly"
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor="monthly"
                          className="flex items-center justify-center rounded-md border-2 border-muted bg-background p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-smooth"
                        >
                          Monthly Donation
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Donation Amount */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold">
                      Donation Amount
                    </Label>
                    <RadioGroup
                      value={selectedAmount.toString()}
                      className="grid grid-cols-3 gap-4"
                    >
                      {donationAmounts.map((amount) => (
                        <div key={amount}>
                          <RadioGroupItem
                            value={amount.toString()}
                            id={`amount-${amount}`}
                            className="peer sr-only"
                            onClick={() => handleAmountSelect(amount)}
                          />
                          <Label
                            htmlFor={`amount-${amount}`}
                            className="flex items-center justify-center rounded-md border-2 border-muted bg-background p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-smooth"
                          >
                            ₹{amount.toLocaleString("en-IN")}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>

                    <div className="space-y-2">
                      <Label htmlFor="customAmount">Custom Amount</Label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="customAmount"
                          type="number"
                          placeholder="Enter custom amount"
                          value={customAmount}
                          onChange={(e) =>
                            handleCustomAmountChange(e.target.value)
                          }
                          className="pl-10"
                          min="100"
                          step="100"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Minimum amount: ₹100
                      </p>
                    </div>
                  </div>

                  {/* Donor Information */}
                  <div className="space-y-4">
                    <h3 className="text-base font-semibold">
                      Your Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="John Doe"
                          value={donorInfo.name}
                          onChange={(e) =>
                            setDonorInfo({ ...donorInfo, name: e.target.value })
                          }
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">
                          Email Address{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={donorInfo.email}
                          onChange={(e) =>
                            setDonorInfo({
                              ...donorInfo,
                              email: e.target.value,
                            })
                          }
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">
                          Mobile Number{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={donorInfo.phone}
                          onChange={(e) =>
                            setDonorInfo({
                              ...donorInfo,
                              phone: e.target.value,
                            })
                          }
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="country">
                          Country <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={donorInfo.country}
                          onValueChange={(value) =>
                            setDonorInfo({ ...donorInfo, country: value })
                          }
                          required
                        >
                          <SelectTrigger id="country">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            {countries.map((country) => (
                              <SelectItem key={country} value={country}>
                                {country}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state">
                          State <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={donorInfo.state}
                          onValueChange={(value) =>
                            setDonorInfo({ ...donorInfo, state: value })
                          }
                          required
                        >
                          <SelectTrigger id="state">
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            {indianStates.map((state) => (
                              <SelectItem key={state} value={state}>
                                {state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* 80G Tax Benefit */}
                  <div className="space-y-4 p-4 bg-accent/20 rounded-lg border border-accent">
                    <div className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <h3 className="text-base font-semibold">
                        Get the Benefit of 80G
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Avail tax benefits under Section 80G by providing your PAN
                      card number
                    </p>
                    <div className="space-y-2">
                      <Label htmlFor="panCard">
                        PAN Card Number (Optional)
                      </Label>
                      <Input
                        id="panCard"
                        type="text"
                        placeholder="ABCDE1234F"
                        value={donorInfo.panCard}
                        onChange={(e) =>
                          setDonorInfo({
                            ...donorInfo,
                            panCard: e.target.value.toUpperCase(),
                          })
                        }
                        maxLength={10}
                        className="uppercase"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-center text-muted-foreground">
                    <p>
                      Payment will be processed securely through our payment
                      partner.
                    </p>
                    {/* Submit Button */}
                    <Button type="submit" className="w-full" size="lg">
                      <HandHeart className="mr-2 h-5 w-5" />
                      Donate {getDonateButtonAmount()}
                    </Button>
                    <p>Your donation is tax-deductible under Section 80G.</p>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* QR Code Payment Option */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Donate Anonymously</CardTitle>
                <CardDescription className="text-sm">
                  Scan QR code to donate instantly
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-6 rounded-lg flex items-center justify-center">
                  <div className="w-48 h-48 bg-background border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center">
                    <p className="text-sm text-muted-foreground text-center px-4">
                      QR Code
                      <br />
                      (Integration Pending)
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground text-center">
                    <strong className="text-foreground">Note:</strong> For
                    Donation made through QR code, the receipt will not be
                    generated.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">
              {t("donate.whyDonate")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    🌾 {t("donate.impact1Title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("donate.impact1Desc")}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    🏥 {t("donate.impact2Title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("donate.impact2Desc")}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    🏠 {t("donate.impact3Title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("donate.impact3Desc")}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    💚 {t("donate.impact4Title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("donate.impact4Desc")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
