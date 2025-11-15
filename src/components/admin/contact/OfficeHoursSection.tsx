import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock, Copy } from "lucide-react";
import { OfficeHours } from "@/types/contact";
import { toast } from "sonner";

interface OfficeHoursSectionProps {
  officeHours: OfficeHours[];
  onUpdate: (officeHours: OfficeHours[]) => void;
}

export function OfficeHoursSection({
  officeHours,
  onUpdate,
}: OfficeHoursSectionProps) {
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [bulkOpenTime, setBulkOpenTime] = useState("09:00");
  const [bulkCloseTime, setBulkCloseTime] = useState("17:00");
  const [bulkClosed, setBulkClosed] = useState(false);

  const handleUpdate = (day: string, updates: Partial<OfficeHours>) => {
    const updated = officeHours.map((h) =>
      h.day === day ? { ...h, ...updates } : h
    );
    onUpdate(updated);
  };

  const toggleDaySelection = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const applyToSelected = () => {
    if (selectedDays.length === 0) {
      toast.error("Please select at least one day");
      return;
    }

    const updated = officeHours.map((h) =>
      selectedDays.includes(h.day)
        ? {
            ...h,
            openTime: bulkOpenTime,
            closeTime: bulkCloseTime,
            isClosed: bulkClosed,
          }
        : h
    );
    onUpdate(updated);
    setSelectedDays([]);
    toast.success(
      `Applied to ${selectedDays.length} day${
        selectedDays.length > 1 ? "s" : ""
      }`
    );
  };

  const selectAllDays = () => {
    if (selectedDays.length === officeHours.length) {
      setSelectedDays([]);
    } else {
      setSelectedDays(officeHours.map((h) => h.day));
    }
  };

  const handleSave = () => {
    toast.success("Office hours updated");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Office Hours
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Bulk Edit Section */}
        <div className="border-2 border-dashed rounded-lg p-4 space-y-4 bg-muted/30">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">Apply to Multiple Days</h3>
            <Button variant="outline" size="sm" onClick={selectAllDays}>
              {selectedDays.length === officeHours.length
                ? "Deselect All"
                : "Select All"}
            </Button>
          </div>

          {/* Day Selection */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {officeHours.map((hours) => (
              <div
                key={hours.day}
                className="flex items-center space-x-2 p-2 rounded hover:bg-muted/50"
              >
                <Checkbox
                  id={`select-${hours.day}`}
                  checked={selectedDays.includes(hours.day)}
                  onCheckedChange={() => toggleDaySelection(hours.day)}
                />
                <Label
                  htmlFor={`select-${hours.day}`}
                  className="cursor-pointer font-medium"
                >
                  {hours.day}
                </Label>
              </div>
            ))}
          </div>

          {/* Bulk Settings */}
          <div className="space-y-3 pt-2 border-t">
            <div className="flex items-center gap-2">
              <Switch
                id="bulk-closed"
                checked={bulkClosed}
                onCheckedChange={setBulkClosed}
              />
              <Label htmlFor="bulk-closed" className="font-medium">
                Mark as Closed
              </Label>
            </div>

            {!bulkClosed && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Open Time</Label>
                  <Input
                    type="time"
                    value={bulkOpenTime}
                    onChange={(e) => setBulkOpenTime(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Close Time</Label>
                  <Input
                    type="time"
                    value={bulkCloseTime}
                    onChange={(e) => setBulkCloseTime(e.target.value)}
                  />
                </div>
              </div>
            )}

            <Button
              onClick={applyToSelected}
              disabled={selectedDays.length === 0}
              className="w-full"
            >
              <Copy className="h-4 w-4 mr-2" />
              Apply to {selectedDays.length} Selected Day
              {selectedDays.length !== 1 ? "s" : ""}
            </Button>
          </div>
        </div>

        {/* Individual Day Settings */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Individual Day Settings</h3>
          {officeHours.map((hours) => (
            <div key={hours.day} className="border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">{hours.day}</Label>
                <div className="flex items-center gap-2">
                  <Label htmlFor={`closed-${hours.day}`}>Closed</Label>
                  <Switch
                    id={`closed-${hours.day}`}
                    checked={hours.isClosed}
                    onCheckedChange={(checked) =>
                      handleUpdate(hours.day, { isClosed: checked })
                    }
                  />
                </div>
              </div>
              {!hours.isClosed && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Open Time</Label>
                    <Input
                      type="time"
                      value={hours.openTime}
                      onChange={(e) =>
                        handleUpdate(hours.day, { openTime: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Close Time</Label>
                    <Input
                      type="time"
                      value={hours.closeTime}
                      onChange={(e) =>
                        handleUpdate(hours.day, { closeTime: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <Button onClick={handleSave} className="w-full">
          Save Office Hours
        </Button>
      </CardContent>
    </Card>
  );
}
