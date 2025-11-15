import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  HelpCircle,
  Download,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FAQDialog } from "@/components/admin/FAQDialog";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { toast } from "@/hooks/use-toast";
import { downloadCSV, flattenObject } from "@/lib/exportUtils";
import type { FAQ } from "@/types";

const ITEMS_PER_PAGE = 10;

export default function FAQsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [faqDialogOpen, setFaqDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState<FAQ | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const queryClient = useQueryClient();

  const { data: faqs = [], isLoading } = useQuery({
    queryKey: ["admin-faqs", searchQuery, categoryFilter],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { faqStorage } = await import("@/lib/localStorage");
      let allFaqs = faqStorage.getAll();

      if (categoryFilter !== "all") {
        allFaqs = allFaqs.filter((f) => f.category === categoryFilter);
      }

      if (searchQuery) {
        allFaqs = allFaqs.filter(
          (f) =>
            f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            f.answer.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      return allFaqs.sort((a, b) => (a.order || 0) - (b.order || 0));
    },
  });

  // Calculate pagination
  const totalPages = Math.ceil((faqs?.length || 0) / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedFaqs = faqs.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (value: string) => {
    setCategoryFilter(value);
    setCurrentPage(1);
  };

  const { data: categories = [] } = useQuery({
    queryKey: ["faq-categories"],
    queryFn: async () => {
      const { faqStorage } = await import("@/lib/localStorage");
      return faqStorage.getCategories();
    },
  });

  const faqMutation = useMutation({
    mutationFn: async (faq: Partial<FAQ>) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { faqStorage } = await import("@/lib/localStorage");

      if (faq.id) {
        return faqStorage.update(faq.id, faq);
      } else {
        return faqStorage.create(faq as Omit<FAQ, "id" | "createdAt">);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-faqs"] });
      queryClient.invalidateQueries({ queryKey: ["faq-categories"] });
      toast({
        title: "Success",
        description: selectedFaq
          ? "FAQ updated successfully"
          : "FAQ created successfully",
      });
      setFaqDialogOpen(false);
      setSelectedFaq(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { faqStorage } = await import("@/lib/localStorage");
      faqStorage.delete(id);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-faqs"] });
      queryClient.invalidateQueries({ queryKey: ["faq-categories"] });
      toast({
        title: "Success",
        description: "FAQ deleted successfully",
      });
      setDeleteDialogOpen(false);
      setSelectedFaq(null);
    },
  });

  const toggleActiveMutation = useMutation({
    mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { faqStorage } = await import("@/lib/localStorage");
      return faqStorage.update(id, { isActive });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-faqs"] });
      toast({
        title: "Success",
        description: "FAQ status updated successfully",
      });
    },
  });

  const handleAddFaq = () => {
    setSelectedFaq(null);
    setFaqDialogOpen(true);
  };

  const handleEditFaq = (faq: FAQ) => {
    setSelectedFaq(faq);
    setFaqDialogOpen(true);
  };

  const handleDelete = (faq: FAQ) => {
    setSelectedFaq(faq);
    setDeleteDialogOpen(true);
  };

  const handleToggleActive = (faq: FAQ) => {
    toggleActiveMutation.mutate({
      id: faq.id,
      isActive: !faq.isActive,
    });
  };

  const handleExport = () => {
    const exportData = faqs.map((faq) => flattenObject(faq));
    downloadCSV(exportData, "faqs");
    toast({
      title: "Success",
      description: "FAQs exported successfully",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">FAQ Management</h1>
          <p className="text-muted-foreground">
            Manage frequently asked questions and categories
          </p>
        </div>
        <Button onClick={handleAddFaq}>
          <Plus className="mr-2 h-4 w-4" />
          Add FAQ
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            FAQs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search FAQs..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select
                value={categoryFilter}
                onValueChange={handleCategoryChange}
              >
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>

            {/* Table */}
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading FAQs...
              </div>
            ) : faqs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No FAQs found. Add your first FAQ to get started.
              </div>
            ) : (
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Question</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedFaqs.map((faq) => (
                      <TableRow key={faq.id}>
                        <TableCell className="max-w-md">
                          <div className="space-y-1">
                            <p className="font-medium line-clamp-2">
                              {faq.question}
                            </p>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {faq.answer}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{faq.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={faq.isActive ? "default" : "secondary"}
                          >
                            {faq.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(faq.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleToggleActive(faq)}
                              title={faq.isActive ? "Hide FAQ" : "Show FAQ"}
                            >
                              {faq.isActive ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditFaq(faq)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(faq)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Pagination & Stats */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                <p>
                  Showing {faqs.length > 0 ? startIndex + 1 : 0} to{" "}
                  {Math.min(endIndex, faqs.length)} of {faqs.length} FAQ
                  {faqs.length !== 1 ? "s" : ""}
                </p>
                <p className="mt-1">
                  Active: {faqs.filter((f) => f.isActive).length} | Inactive:{" "}
                  {faqs.filter((f) => !f.isActive).length}
                </p>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className="w-9"
                        >
                          {page}
                        </Button>
                      )
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <FAQDialog
        open={faqDialogOpen}
        onOpenChange={setFaqDialogOpen}
        onSave={(faq) => faqMutation.mutate(faq)}
        faq={selectedFaq}
        categories={categories}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={() => selectedFaq && deleteMutation.mutate(selectedFaq.id)}
        title="Delete FAQ"
        description={`Are you sure you want to delete "${selectedFaq?.question}"? This action cannot be undone.`}
      />
    </div>
  );
}
