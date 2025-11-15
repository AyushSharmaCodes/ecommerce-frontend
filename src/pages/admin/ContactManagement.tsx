import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Globe,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Building2,
} from "lucide-react";
import { SocialMediaSection } from "@/components/admin/contact/SocialMediaSection.tsx";
import { ContactInfoSection } from "@/components/admin/contact/ContactInfoSection.tsx";
import { OfficeHoursSection } from "@/components/admin/contact/OfficeHoursSection.tsx";
import { NewsletterSection } from "@/components/admin/contact/NewsletterSection.tsx";
import { BankDetailsSection } from "@/components/admin/contact/BankDetailsSection.tsx";
import { contactSettingsStorage } from "@/lib/contactSettings";
import { ContactSettings } from "@/types/contact";

export default function ContactManagement() {
  const [activeTab, setActiveTab] = useState("social");
  const queryClient = useQueryClient();

  const { data: settings, isLoading } = useQuery<ContactSettings>({
    queryKey: ["contactSettings"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      return contactSettingsStorage.get();
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (newSettings: ContactSettings) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      contactSettingsStorage.update(newSettings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactSettings"] });
    },
  });

  if (isLoading || !settings) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Loading contact settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Contact Management</h1>
        <p className="text-muted-foreground">
          Manage contact information, social media, and communication settings
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="social" className="gap-2">
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">Social Media</span>
          </TabsTrigger>
          <TabsTrigger value="contact" className="gap-2">
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Contact Info</span>
          </TabsTrigger>
          <TabsTrigger value="hours" className="gap-2">
            <Clock className="h-4 w-4" />
            <span className="hidden sm:inline">Office Hours</span>
          </TabsTrigger>
          <TabsTrigger value="newsletter" className="gap-2">
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Newsletter</span>
          </TabsTrigger>
          <TabsTrigger value="bank" className="gap-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Bank Details</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="social" className="space-y-4">
          <SocialMediaSection
            socialMedia={settings.socialMedia}
            onUpdate={(socialMedia) =>
              updateMutation.mutate({ ...settings, socialMedia })
            }
          />
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <ContactInfoSection
            phones={settings.phones}
            emails={settings.emails}
            address={settings.address}
            onUpdate={(phones, emails, address) =>
              updateMutation.mutate({ ...settings, phones, emails, address })
            }
          />
        </TabsContent>

        <TabsContent value="hours" className="space-y-4">
          <OfficeHoursSection
            officeHours={settings.officeHours}
            onUpdate={(officeHours) =>
              updateMutation.mutate({ ...settings, officeHours })
            }
          />
        </TabsContent>

        <TabsContent value="newsletter" className="space-y-4">
          <NewsletterSection
            newsletter={settings.newsletter}
            onUpdate={(newsletter) =>
              updateMutation.mutate({ ...settings, newsletter })
            }
          />
        </TabsContent>

        <TabsContent value="bank" className="space-y-4">
          <BankDetailsSection
            bankDetails={settings.bankDetails}
            onUpdate={(bankDetails) =>
              updateMutation.mutate({ ...settings, bankDetails })
            }
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
