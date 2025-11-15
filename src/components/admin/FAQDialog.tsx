import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { FAQ } from "@/types";

interface FAQDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (faq: Partial<FAQ>) => void;
  faq: FAQ | null;
  categories: string[];
}

export function FAQDialog({
  open,
  onOpenChange,
  onSave,
  faq,
  categories,
}: FAQDialogProps) {
  const [formData, setFormData] = useState<Partial<FAQ>>({
    question: "",
    answer: "",
    category: "",
    isActive: true,
  });
  const [newCategory, setNewCategory] = useState("");
  const [showNewCategory, setShowNewCategory] = useState(false);

  useEffect(() => {
    if (faq) {
      setFormData(faq);
      setShowNewCategory(false);
      setNewCategory("");
    } else {
      setFormData({
        question: "",
        answer: "",
        category: categories[0] || "",
        isActive: true,
      });
      setShowNewCategory(false);
      setNewCategory("");
    }
  }, [faq, open, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCategory =
      showNewCategory && newCategory ? newCategory : formData.category;

    onSave({ ...formData, category: finalCategory });
  };

  const handleCategoryChange = (value: string) => {
    if (value === "__new__") {
      setShowNewCategory(true);
      setFormData({ ...formData, category: "" });
    } else {
      setShowNewCategory(false);
      setFormData({ ...formData, category: value });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {faq ? "Edit FAQ" : "Add New FAQ"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="overflow-y-auto max-h-[calc(90vh-180px)] pr-4">
            <div className="space-y-6 py-2">
              {/* Category Selection */}
              <div className="space-y-4 border rounded-lg p-4">
                <h3 className="text-base font-semibold">Category</h3>

                <div className="space-y-2">
                  <Label htmlFor="category">
                    FAQ Category <span className="text-destructive">*</span>
                  </Label>
                  {!showNewCategory ? (
                    <Select
                      value={formData.category}
                      onValueChange={handleCategoryChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                        <SelectItem value="__new__">
                          + Add New Category
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="space-y-2">
                      <Input
                        id="newCategory"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="Enter new category name"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setShowNewCategory(false);
                          setFormData({
                            ...formData,
                            category: categories[0] || "",
                          });
                          setNewCategory("");
                        }}
                      >
                        Cancel New Category
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Question & Answer */}
              <div className="space-y-4 border rounded-lg p-4">
                <h3 className="text-base font-semibold">FAQ Content</h3>

                <div className="space-y-2">
                  <Label htmlFor="question">
                    Question <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="question"
                    value={formData.question}
                    onChange={(e) =>
                      setFormData({ ...formData, question: e.target.value })
                    }
                    placeholder="Enter the FAQ question"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="answer">
                    Answer <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="answer"
                    value={formData.answer}
                    onChange={(e) =>
                      setFormData({ ...formData, answer: e.target.value })
                    }
                    placeholder="Enter the detailed answer"
                    rows={8}
                    required
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    Provide a clear and comprehensive answer to help users.
                  </p>
                </div>
              </div>

              {/* Visibility Settings */}
              <div className="space-y-4 border rounded-lg p-4 bg-muted/30">
                <h3 className="text-base font-semibold">Visibility Settings</h3>

                <div className="flex items-center justify-between p-4 border rounded-lg bg-background">
                  <div className="space-y-0.5">
                    <Label htmlFor="isActive" className="text-base">
                      Active Status
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {formData.isActive
                        ? "This FAQ will be visible on the website"
                        : "This FAQ will be hidden from the website"}
                    </p>
                  </div>
                  <Switch
                    id="isActive"
                    checked={formData.isActive !== false}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, isActive: checked })
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">{faq ? "Update FAQ" : "Create FAQ"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
