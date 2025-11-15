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
import { Tag } from "@/components/ui/Tag";
import {
  FileText,
  Search,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Plus,
} from "lucide-react";
import { BlogDialog } from "@/components/admin/BlogDialog";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { toast } from "@/hooks/use-toast";
import type { Blog } from "@/types";
import { format } from "date-fns";

export default function BlogsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [blogDialogOpen, setBlogDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const queryClient = useQueryClient();

  const { data: blogs = [], isLoading } = useQuery({
    queryKey: ["admin-blogs", searchQuery],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { blogStorage } = await import("@/lib/localStorage");
      const allBlogs = blogStorage.getAll();
      return allBlogs.filter((b) =>
        b.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    },
  });

  const blogMutation = useMutation({
    mutationFn: async (blog: Partial<Blog>) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { blogStorage } = await import("@/lib/localStorage");

      if (blog.id) {
        return blogStorage.update(blog.id, blog);
      } else {
        return blogStorage.create(blog as Omit<Blog, "id" | "date">);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blogs"] });
      toast({
        title: "Success",
        description: selectedBlog
          ? "Blog updated successfully"
          : "Blog created successfully",
      });
      setBlogDialogOpen(false);
      setSelectedBlog(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { blogStorage } = await import("@/lib/localStorage");
      blogStorage.delete(id);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blogs"] });
      toast({
        title: "Success",
        description: "Blog deleted successfully",
      });
      setDeleteDialogOpen(false);
      setSelectedBlog(null);
    },
  });

  const togglePublishMutation = useMutation({
    mutationFn: async ({
      id,
      published,
    }: {
      id: string;
      published: boolean;
    }) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { blogStorage } = await import("@/lib/localStorage");
      blogStorage.update(id, { published });
      return { id, published };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blogs"] });
      toast({
        title: "Success",
        description: "Blog status updated successfully",
      });
    },
  });

  const handleAddBlog = () => {
    setSelectedBlog(null);
    setBlogDialogOpen(true);
  };

  const handleEditBlog = (blog: Blog) => {
    setSelectedBlog(blog);
    setBlogDialogOpen(true);
  };

  const handleDeleteBlog = (blog: Blog) => {
    setSelectedBlog(blog);
    setDeleteDialogOpen(true);
  };

  const handleSaveBlog = (blog: Partial<Blog>) => {
    blogMutation.mutate(blog);
  };

  const handleConfirmDelete = () => {
    if (selectedBlog) {
      deleteMutation.mutate(selectedBlog.id);
    }
  };

  const handleTogglePublish = (blog: Blog) => {
    togglePublishMutation.mutate({
      id: blog.id,
      published: !blog.published,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Blogs Management</h2>
        <p className="text-muted-foreground">
          Create and manage blog posts and articles
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              All Blogs ({blogs.length})
            </CardTitle>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search blogs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button onClick={handleAddBlog}>
                <Plus className="h-4 w-4 mr-2" />
                Add Blog
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-12">Loading...</div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No blogs found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Blog Post</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blogs.map((blog) => (
                    <TableRow key={blog.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {blog.image && (
                            <img
                              src={blog.image}
                              alt={blog.title}
                              className="w-16 h-16 rounded object-cover"
                            />
                          )}
                          <div className="max-w-md">
                            <p className="font-medium line-clamp-1">
                              {blog.title}
                            </p>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {blog.excerpt}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{blog.author}</TableCell>
                      <TableCell className="text-sm">
                        {format(new Date(blog.date), "MMM dd, yyyy")}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={blog.published ? "default" : "secondary"}
                        >
                          {blog.published ? "Published" : "Draft"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleTogglePublish(blog)}
                            title={blog.published ? "Unpublish" : "Publish"}
                          >
                            {blog.published ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditBlog(blog)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteBlog(blog)}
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
        </CardContent>
      </Card>

      <BlogDialog
        open={blogDialogOpen}
        onOpenChange={setBlogDialogOpen}
        blog={selectedBlog}
        onSave={handleSaveBlog}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Blog"
        description={`Are you sure you want to delete "${selectedBlog?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
