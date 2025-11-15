import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, Save, Phone, Mail, MapPin } from "lucide-react";
import { ContactPhone, ContactEmail } from "@/types/contact";
import { toast } from "sonner";

interface ContactInfoSectionProps {
  phones: ContactPhone[];
  emails: ContactEmail[];
  address: string;
  onUpdate: (
    phones: ContactPhone[],
    emails: ContactEmail[],
    address: string
  ) => void;
}

export function ContactInfoSection({
  phones,
  emails,
  address,
  onUpdate,
}: ContactInfoSectionProps) {
  const [newPhone, setNewPhone] = useState({ number: "", label: "" });
  const [newEmail, setNewEmail] = useState({ email: "", label: "" });
  const [editAddress, setEditAddress] = useState(address);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const handleAddPhone = () => {
    if (!newPhone.number) {
      toast.error("Please enter a phone number");
      return;
    }

    const phone: ContactPhone = {
      id: Date.now().toString(),
      number: newPhone.number,
      label: newPhone.label,
      isPrimary: phones.length === 0,
    };

    onUpdate([...phones, phone], emails, address);
    setNewPhone({ number: "", label: "" });
    toast.success("Phone number added");
  };

  const handleDeletePhone = (id: string) => {
    const filtered = phones.filter((p) => p.id !== id);
    if (filtered.length > 0 && !filtered.some((p) => p.isPrimary)) {
      filtered[0].isPrimary = true;
    }
    onUpdate(filtered, emails, address);
    toast.success("Phone number removed");
  };

  const handleSetPrimaryPhone = (id: string) => {
    const updated = phones.map((p) => ({
      ...p,
      isPrimary: p.id === id,
    }));
    onUpdate(updated, emails, address);
  };

  const handleAddEmail = () => {
    if (!newEmail.email) {
      toast.error("Please enter an email address");
      return;
    }

    const email: ContactEmail = {
      id: Date.now().toString(),
      email: newEmail.email,
      label: newEmail.label,
      isPrimary: emails.length === 0,
    };

    onUpdate(phones, [...emails, email], address);
    setNewEmail({ email: "", label: "" });
    toast.success("Email address added");
  };

  const handleDeleteEmail = (id: string) => {
    const filtered = emails.filter((e) => e.id !== id);
    if (filtered.length > 0 && !filtered.some((e) => e.isPrimary)) {
      filtered[0].isPrimary = true;
    }
    onUpdate(phones, filtered, address);
    toast.success("Email address removed");
  };

  const handleSetPrimaryEmail = (id: string) => {
    const updated = emails.map((e) => ({
      ...e,
      isPrimary: e.id === id,
    }));
    onUpdate(phones, updated, address);
  };

  const handleUpdateAddress = () => {
    onUpdate(phones, emails, editAddress);
    setIsEditingAddress(false);
    toast.success("Address updated");
  };

  return (
    <div className="space-y-6">
      {/* Phone Numbers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Phone Numbers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border rounded-lg p-4 space-y-4 bg-muted/30">
            <h4 className="font-semibold">Add New Phone Number</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone Number *</Label>
                <Input
                  value={newPhone.number}
                  onChange={(e) =>
                    setNewPhone({ ...newPhone, number: e.target.value })
                  }
                  placeholder="+91 1234567890"
                />
              </div>
              <div className="space-y-2">
                <Label>Label (Optional)</Label>
                <Input
                  value={newPhone.label}
                  onChange={(e) =>
                    setNewPhone({ ...newPhone, label: e.target.value })
                  }
                  placeholder="e.g., Main Office"
                />
              </div>
            </div>
            <Button onClick={handleAddPhone} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Phone
            </Button>
          </div>

          <div className="space-y-3">
            {phones.map((phone) => (
              <div
                key={phone.id}
                className="flex items-center justify-between border rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={phone.isPrimary}
                    onCheckedChange={() => handleSetPrimaryPhone(phone.id)}
                  />
                  <div>
                    <p className="font-medium">{phone.number}</p>
                    {phone.label && (
                      <p className="text-sm text-muted-foreground">
                        {phone.label}
                      </p>
                    )}
                    {phone.isPrimary && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                        Primary
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeletePhone(phone.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Email Addresses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Email Addresses
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border rounded-lg p-4 space-y-4 bg-muted/30">
            <h4 className="font-semibold">Add New Email Address</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Email Address *</Label>
                <Input
                  type="email"
                  value={newEmail.email}
                  onChange={(e) =>
                    setNewEmail({ ...newEmail, email: e.target.value })
                  }
                  placeholder="email@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Label (Optional)</Label>
                <Input
                  value={newEmail.label}
                  onChange={(e) =>
                    setNewEmail({ ...newEmail, label: e.target.value })
                  }
                  placeholder="e.g., General Inquiries"
                />
              </div>
            </div>
            <Button onClick={handleAddEmail} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Email
            </Button>
          </div>

          <div className="space-y-3">
            {emails.map((email) => (
              <div
                key={email.id}
                className="flex items-center justify-between border rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={email.isPrimary}
                    onCheckedChange={() => handleSetPrimaryEmail(email.id)}
                  />
                  <div>
                    <p className="font-medium">{email.email}</p>
                    {email.label && (
                      <p className="text-sm text-muted-foreground">
                        {email.label}
                      </p>
                    )}
                    {email.isPrimary && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                        Primary
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteEmail(email.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Address */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Permanent Address
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditingAddress ? (
            <>
              <div className="space-y-2">
                <Label>Address</Label>
                <Textarea
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  rows={4}
                  placeholder="Enter complete address"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleUpdateAddress} size="sm">
                  <Save className="h-4 w-4 mr-2" />
                  Save Address
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditAddress(address);
                    setIsEditingAddress(false);
                  }}
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="border rounded-lg p-4 bg-muted/30">
                <p className="whitespace-pre-wrap">{address}</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsEditingAddress(true)}
                size="sm"
              >
                Edit Address
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
