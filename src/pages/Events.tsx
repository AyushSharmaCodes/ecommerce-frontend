import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Calendar, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { EventCard } from "@/components/EventCard";
import { Event } from "@/types";
import { useAuthStore } from "@/store/authStore";

// Mock events data
const mockEvents: Event[] = [
  {
    id: "1",
    title: "Cow Care Workshop",
    description:
      "Learn the fundamentals of cow care, nutrition, and health management. Expert veterinarians will share best practices for maintaining healthy cattle.",
    startDate: "2025-12-20",
    startTime: "10:00 AM",
    endDate: "2025-12-20",
    endTime: "4:00 PM",
    location: { address: "Gaushala Complex, Vrindavan, Uttar Pradesh" },
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800",
    capacity: 100,
    registrations: 45,
    registrationAmount: 300,
    category: "workshop",
    status: "upcoming",
  },
  {
    id: "2",
    title: "Gau Seva Day",
    description:
      "Join us for a day of service dedicated to cow welfare. Activities include feeding, grooming, and facility maintenance. All volunteers welcome!",
    startDate: "2025-11-15",
    startTime: "7:00 AM",
    endDate: "2025-11-17",
    endTime: "6:00 PM",
    location: { address: "Shri Krishna Gaushala, Mathura, Uttar Pradesh" },
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800",
    capacity: 200,
    registrations: 167,
    registrationAmount: 0,
    category: "other",
    status: "ongoing",
  },
  {
    id: "3",
    title: "Ramayan Katha - 7 Days",
    description:
      "Sacred discourse on Ramayan by renowned Katha Vachak. Join us for this spiritual journey and learn about dharma and cow protection.",
    startDate: "2025-12-25",
    startTime: "6:00 PM",
    endDate: "2025-12-31",
    endTime: "9:00 PM",
    contactAddress: "Ram Mandir Complex, Ayodhya, Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800",
    capacity: 500,
    registrations: 320,
    registrationAmount: 0,
    category: "katha",
    kathaVachak: "Pandit Pradeep Mishra",
    status: "upcoming",
  },
  {
    id: "4",
    title: "Veterinary Health Camp",
    description:
      "Free health checkups for cows by experienced veterinarians. Includes vaccination, deworming, and general health assessment.",
    startDate: "2025-11-10",
    startTime: "8:00 AM",
    endTime: "4:00 PM",
    location: { address: "Village Community Center, Bangalore Rural District" },
    image: "https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?w=800",
    capacity: 150,
    registrations: 150,
    registrationAmount: 0,
    category: "awareness",
    status: "completed",
  },
  {
    id: "5",
    title: "Organic Farming & Cattle",
    description:
      "Workshop on integrating cattle care with organic farming practices. Learn about sustainable agriculture and cow-based farming.",
    startDate: "2025-10-28",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: { address: "Pune Agricultural Training Center, Maharashtra" },
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800",
    capacity: 80,
    registrations: 80,
    registrationAmount: 750,
    category: "workshop",
    status: "completed",
  },
  {
    id: "6",
    title: "Youth Awareness Program",
    description:
      "Educational program for students about the importance of cow protection, traditional knowledge, and animal welfare.",
    startDate: "2025-12-05",
    startTime: "11:00 AM",
    endTime: "3:00 PM",
    location: { address: "Mumbai University Campus, Kalina, Mumbai" },
    image: "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=800",
    capacity: 300,
    registrations: 125,
    registrationAmount: 100,
    category: "awareness",
    status: "upcoming",
  },
];

export default function Events() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { user } = useAuthStore();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [registrationData, setRegistrationData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const upcomingEvents = mockEvents.filter((e) => e.status === "upcoming");
  const ongoingEvents = mockEvents.filter((e) => e.status === "ongoing");
  const completedEvents = mockEvents.filter((e) => e.status === "completed");

  const handleRegister = (event: Event) => {
    setSelectedEvent(event);
    setRegistrationOpen(true);
  };

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.email || user.email.trim() === "") {
      toast({
        title: "Email Required",
        description:
          "Please add your email address in profile settings before registering for an event.",
        variant: "destructive",
      });
      return;
    }

    if (
      !registrationData.name ||
      !registrationData.email ||
      !registrationData.phone
    ) {
      toast({
        title: t("events.error"),
        description: t("events.fillRequired"),
        variant: "destructive",
      });
      return;
    }

    // TODO: Submit registration to backend
    toast({
      title: t("events.registrationSuccess"),
      description: t("events.confirmationSent"),
    });

    setRegistrationOpen(false);
    setRegistrationData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{t("events.pageTitle")}</h1>
          <p className="text-muted-foreground">{t("events.pageSubtitle")}</p>
        </div>

        {/* Events Tabs */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="upcoming">
              {t("events.upcoming")} ({upcomingEvents.length})
            </TabsTrigger>
            <TabsTrigger value="ongoing">
              {t("events.ongoing")} ({ongoingEvents.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              {t("events.completed")} ({completedEvents.length})
            </TabsTrigger>
          </TabsList>

          {/* Upcoming Events */}
          <TabsContent value="upcoming" className="mt-0">
            {upcomingEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="w-full max-w-[420px] mx-auto">
                    <EventCard event={event} onRegister={handleRegister} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">
                  {t("events.noUpcoming")}
                </p>
              </div>
            )}
          </TabsContent>

          {/* Ongoing Events */}
          <TabsContent value="ongoing" className="mt-0">
            {ongoingEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ongoingEvents.map((event) => (
                  <div key={event.id} className="w-full max-w-[420px] mx-auto">
                    <EventCard event={event} onRegister={handleRegister} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">
                  {t("events.noOngoing")}
                </p>
              </div>
            )}
          </TabsContent>

          {/* Completed Events */}
          <TabsContent value="completed" className="mt-0">
            {completedEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedEvents.map((event) => (
                  <div key={event.id} className="w-full max-w-[420px] mx-auto">
                    <EventCard event={event} onRegister={handleRegister} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <CheckCircle2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">
                  {t("events.noCompleted")}
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Registration Dialog */}
      <Dialog open={registrationOpen} onOpenChange={setRegistrationOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("events.registerFor")}</DialogTitle>
            <DialogDescription>{selectedEvent?.title}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitRegistration} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reg-name">
                {t("events.fullName")}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="reg-name"
                type="text"
                value={registrationData.name}
                onChange={(e) =>
                  setRegistrationData({
                    ...registrationData,
                    name: e.target.value,
                  })
                }
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reg-email">
                {t("events.email")} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="reg-email"
                type="email"
                value={registrationData.email}
                onChange={(e) =>
                  setRegistrationData({
                    ...registrationData,
                    email: e.target.value,
                  })
                }
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reg-phone">
                {t("events.phone")} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="reg-phone"
                type="tel"
                value={registrationData.phone}
                onChange={(e) =>
                  setRegistrationData({
                    ...registrationData,
                    phone: e.target.value,
                  })
                }
                placeholder="+91 98765 43210"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reg-message">{t("events.message")}</Label>
              <Textarea
                id="reg-message"
                value={registrationData.message}
                onChange={(e) =>
                  setRegistrationData({
                    ...registrationData,
                    message: e.target.value,
                  })
                }
                placeholder={t("events.messagePlaceholder")}
                rows={3}
              />
            </div>

            {selectedEvent && (
              <div className="bg-muted p-3 rounded-md text-sm space-y-1">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{format(selectedEvent.date, "PPP")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{selectedEvent.location}</span>
                </div>
              </div>
            )}

            <Button type="submit" className="w-full">
              {t("events.confirmRegistration")}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
