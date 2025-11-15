import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  Plus,
  Search,
  Trash2,
  Edit2,
  Video,
  FolderOpen,
  Image as ImageIcon,
} from "lucide-react";
import { GalleryFolderDialog } from "@/components/admin/GalleryFolderDialog";
import { FolderImagesDialog } from "@/components/admin/FolderImagesDialog";
import { GalleryVideoDialog } from "@/components/admin/GalleryVideoDialog";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { GalleryFolder, GalleryVideo } from "@/types";
import { toast } from "sonner";
import { galleryFolderStorage } from "@/lib/localStorage";

export default function GalleryManagement() {
  const [searchFolders, setSearchFolders] = useState("");
  const [searchVideos, setSearchVideos] = useState("");
  const [folderDialogOpen, setFolderDialogOpen] = useState(false);
  const [folderImagesDialogOpen, setFolderImagesDialogOpen] = useState(false);
  const [videoDialogOpen, setVideoDialogOpen] = useState(false);
  const [editingFolder, setEditingFolder] = useState<GalleryFolder | null>(
    null
  );
  const [selectedFolder, setSelectedFolder] = useState<GalleryFolder | null>(
    null
  );
  const [editingVideo, setEditingVideo] = useState<GalleryVideo | null>(null);
  const [deleteFolderId, setDeleteFolderId] = useState<string | null>(null);
  const [deleteVideoId, setDeleteVideoId] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const { data: folders = [] } = useQuery<GalleryFolder[]>({
    queryKey: ["gallery-folders"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return galleryFolderStorage.getAll();
    },
  });

  const { data: videos = [] } = useQuery<GalleryVideo[]>({
    queryKey: ["gallery-videos"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { galleryVideoStorage } = await import("@/lib/localStorage");
      return galleryVideoStorage.getAll();
    },
  });

  const folderMutation = useMutation({
    mutationFn: async (folder: Partial<GalleryFolder>) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (folder.id) {
        return galleryFolderStorage.update(folder.id, folder);
      } else {
        return galleryFolderStorage.create({
          title: folder.title!,
          description: folder.description,
          images: [],
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery-folders"] });
      toast.success(
        editingFolder
          ? "Folder updated successfully"
          : "Folder created successfully"
      );
      setFolderDialogOpen(false);
      setEditingFolder(null);
    },
  });

  const deleteFolderMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      galleryFolderStorage.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery-folders"] });
      toast.success("Folder deleted successfully");
      setDeleteFolderId(null);
    },
  });

  const addImagesMutation = useMutation({
    mutationFn: async ({
      folderId,
      imageUrls,
    }: {
      folderId: string;
      imageUrls: string[];
    }) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return galleryFolderStorage.addImages(folderId, imageUrls);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery-folders"] });
      toast.success("Images added successfully");
    },
  });

  const deleteImageMutation = useMutation({
    mutationFn: async ({
      folderId,
      imageUrl,
    }: {
      folderId: string;
      imageUrl: string;
    }) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return galleryFolderStorage.removeImage(folderId, imageUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery-folders"] });
      toast.success("Image deleted successfully");
    },
  });

  const deleteVideoMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { galleryVideoStorage } = await import("@/lib/localStorage");
      galleryVideoStorage.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery-videos"] });
      toast.success("Video deleted successfully");
      setDeleteVideoId(null);
    },
  });

  const filteredFolders = folders.filter(
    (folder) =>
      folder.title?.toLowerCase().includes(searchFolders.toLowerCase()) ||
      folder.description?.toLowerCase().includes(searchFolders.toLowerCase())
  );

  const filteredVideos = videos.filter(
    (video) =>
      video.title?.toLowerCase().includes(searchVideos.toLowerCase()) ||
      video.description?.toLowerCase().includes(searchVideos.toLowerCase())
  );

  const handleCreateFolder = () => {
    setEditingFolder(null);
    setFolderDialogOpen(true);
  };

  const handleEditFolder = (folder: GalleryFolder) => {
    setEditingFolder(folder);
    setFolderDialogOpen(true);
  };

  const handleOpenFolder = (folder: GalleryFolder) => {
    setSelectedFolder(folder);
    setFolderImagesDialogOpen(true);
  };

  const handleSaveFolder = (folder: Partial<GalleryFolder>) => {
    folderMutation.mutate(folder);
  };

  const handleAddImages = (folderId: string, imageUrls: string[]) => {
    addImagesMutation.mutate({ folderId, imageUrls });
  };

  const handleDeleteImage = (folderId: string, imageUrl: string) => {
    deleteImageMutation.mutate({ folderId, imageUrl });
  };

  const handleAddNewVideo = () => {
    setEditingVideo(null);
    setVideoDialogOpen(true);
  };

  const handleEditVideo = (video: GalleryVideo) => {
    setEditingVideo(video);
    setVideoDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gallery Management</h1>
          <p className="text-muted-foreground">
            Manage images and videos for the gallery
          </p>
        </div>
      </div>

      <Tabs defaultValue="images" className="space-y-4">
        <TabsList>
          <TabsTrigger value="images">Images</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
        </TabsList>

        {/* Image Folders Tab */}
        <TabsContent value="images" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search folders..."
                value={searchFolders}
                onChange={(e) => setSearchFolders(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button onClick={handleCreateFolder}>
              <Plus className="h-4 w-4 mr-2" />
              Create Folder
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFolders.map((folder) => (
              <Card
                key={folder.id}
                className="overflow-hidden group cursor-pointer"
                onClick={() => handleOpenFolder(folder)}
              >
                <CardContent className="p-0">
                  <div className="relative aspect-square bg-gray-100">
                    {folder.images.length > 0 ? (
                      <img
                        src={folder.images[0]}
                        alt={folder.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FolderOpen className="h-16 w-16 text-gray-300" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
                      <ImageIcon className="h-3 w-3" />
                      {folder.images.length}
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button
                        size="icon"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditFolder(folder);
                        }}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenFolder(folder);
                        }}
                      >
                        <FolderOpen className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteFolderId(folder.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <FolderOpen className="h-4 w-4 text-blue-600" />
                      {folder.title}
                    </h3>
                    {folder.description && (
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {folder.description}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      {folder.images.length}{" "}
                      {folder.images.length === 1 ? "image" : "images"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredFolders.length === 0 && (
            <div className="text-center py-12">
              <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-2">No folders found</p>
              <Button variant="outline" size="sm" onClick={handleCreateFolder}>
                <Plus className="h-4 w-4 mr-2" />
                Create your first folder
              </Button>
            </div>
          )}
        </TabsContent>

        {/* Videos Tab */}
        <TabsContent value="videos" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search videos..."
                value={searchVideos}
                onChange={(e) => setSearchVideos(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button onClick={handleAddNewVideo}>
              <Plus className="h-4 w-4 mr-2" />
              Add Video
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredVideos.map((video) => (
              <Card key={video.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative aspect-video bg-muted">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}`}
                      title={video.title || "YouTube video"}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                      <Button
                        size="icon"
                        variant="secondary"
                        onClick={() => handleEditVideo(video)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => setDeleteVideoId(video.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {(video.title || video.description) && (
                    <div className="p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Video className="h-4 w-4 text-muted-foreground" />
                        {video.title && (
                          <h3 className="font-semibold truncate">
                            {video.title}
                          </h3>
                        )}
                      </div>
                      {video.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {video.description}
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredVideos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No videos found</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <GalleryFolderDialog
        open={folderDialogOpen}
        onOpenChange={setFolderDialogOpen}
        folder={editingFolder}
        onSave={handleSaveFolder}
      />

      {selectedFolder && (
        <FolderImagesDialog
          open={folderImagesDialogOpen}
          onOpenChange={setFolderImagesDialogOpen}
          folder={selectedFolder}
          onAddImages={handleAddImages}
          onDeleteImage={handleDeleteImage}
        />
      )}

      <GalleryVideoDialog
        open={videoDialogOpen}
        onOpenChange={setVideoDialogOpen}
        video={editingVideo}
      />

      {/* Delete Confirmations */}
      <DeleteConfirmDialog
        open={!!deleteFolderId}
        onOpenChange={(open) => !open && setDeleteFolderId(null)}
        onConfirm={() =>
          deleteFolderId && deleteFolderMutation.mutate(deleteFolderId)
        }
        title="Delete Folder"
        description="Are you sure you want to delete this folder and all its images? This action cannot be undone."
      />

      <DeleteConfirmDialog
        open={!!deleteVideoId}
        onOpenChange={(open) => !open && setDeleteVideoId(null)}
        onConfirm={() =>
          deleteVideoId && deleteVideoMutation.mutate(deleteVideoId)
        }
        title="Delete Video"
        description="Are you sure you want to delete this video? This action cannot be undone."
      />
    </div>
  );
}
