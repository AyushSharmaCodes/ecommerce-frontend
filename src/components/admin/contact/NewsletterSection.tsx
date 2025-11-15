import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { NewsletterConfig } from "@/types/contact";
import { toast } from "sonner";

interface NewsletterSectionProps {
  newsletter: NewsletterConfig;
  onUpdate: (newsletter: NewsletterConfig) => void;
}

export function NewsletterSection({
  newsletter,
  onUpdate,
}: NewsletterSectionProps) {
  const [editData, setEditData] = useState(newsletter);

  const handleSave = () => {
    if (!editData.senderName || !editData.senderEmail) {
      toast.error("Sender name and email are required");
      return;
    }
    onUpdate(editData);
    toast.success("Newsletter configuration updated");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="h-5 w-5" />
          Newsletter Configuration
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>
            Sender Name <span className="text-destructive">*</span>
          </Label>
          <Input
            value={editData.senderName}
            onChange={(e) =>
              setEditData({ ...editData, senderName: e.target.value })
            }
            placeholder="e.g., Goshala Newsletter"
          />
        </div>

        <div className="space-y-2">
          <Label>
            Sender Email <span className="text-destructive">*</span>
          </Label>
          <Input
            type="email"
            value={editData.senderEmail}
            onChange={(e) =>
              setEditData({ ...editData, senderEmail: e.target.value })
            }
            placeholder="newsletter@example.com"
          />
        </div>

        <div className="space-y-2">
          <Label>Footer Text (Optional)</Label>
          <Textarea
            value={editData.footerText}
            onChange={(e) =>
              setEditData({ ...editData, footerText: e.target.value })
            }
            rows={3}
            placeholder="This text will appear at the bottom of newsletter emails"
          />
        </div>

        <Button onClick={handleSave}>Save Newsletter Configuration</Button>
      </CardContent>
    </Card>
  );
}
