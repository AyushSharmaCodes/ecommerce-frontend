import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/authStore";
import { Navigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OrderHistory } from "@/components/profile/OrderHistory";
import { DonationHistory } from "@/components/profile/DonationHistory";
import { ProfileSettings } from "@/components/profile/ProfileSettings";
import { User, Package, Heart } from "lucide-react";

export default function Profile() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState(
    user?.role === "admin" ? "settings" : "orders"
  );

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const isAdmin = user?.role === "admin";

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Profile Header */}
        <div className="bg-card rounded-lg shadow-soft p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {user?.name}
              </h1>
              <p className="text-muted-foreground">
                {(() => {
                  // If email exists and is not a dummy email (doesn't end with @example.com)
                  if (user?.email && !user.email.endsWith("@example.com")) {
                    return user.email;
                  }
                  // Otherwise show phone number if available
                  if (user?.phone) {
                    return user.phone;
                  }
                  // Fallback to email if no phone
                  return user?.email || "";
                })()}
              </p>
            </div>
          </div>
        </div>

        {/* Admin only sees settings */}
        {isAdmin ? (
          <ProfileSettings />
        ) : (
          /* Customer sees all tabs */
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-6"
          >
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
              <TabsTrigger value="orders" className="gap-2">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">{t("profile.orders")}</span>
              </TabsTrigger>
              <TabsTrigger value="donations" className="gap-2">
                <Heart className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {t("profile.donations")}
                </span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {t("profile.settings")}
                </span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders">
              <OrderHistory />
            </TabsContent>

            <TabsContent value="donations">
              <DonationHistory />
            </TabsContent>

            <TabsContent value="settings">
              <ProfileSettings />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
