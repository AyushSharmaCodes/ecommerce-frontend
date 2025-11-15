import { useState } from "react";
import { useTranslation } from "react-i18next";
import { X, Play, ArrowLeft, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageLightbox } from "@/components/ImageLightbox";
import { Tag } from "@/components/ui/Tag";

// Types for gallery structure
interface GalleryImage {
  id: number;
  url: string;
  title: string;
  description?: string;
}

interface ImageFolder {
  id: string;
  category: string;
  titleKey: string;
  description?: string;
  images: GalleryImage[];
  imageCount?: number;
  date?: string;
}

interface GalleryVideo {
  id: number;
  youtubeId: string;
  title: string;
  thumbnail: string;
  category: string;
}

// Mock gallery data with folder structure for images
const galleryData: {
  imageFolders: ImageFolder[];
  videos: GalleryVideo[];
} = {
  imageFolders: [
    {
      id: "farm-activities",
      category: "farm",
      titleKey: "gallery.farmActivities",
      description: "Daily activities and care at our farm",
      date: "2024",
      images: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800",
          title: "Morning Care at the Farm",
          description: "Early morning feeding and care routine",
        },
        {
          id: 4,
          url: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800",
          title: "Feeding Time",
          description: "Nutritious feeding for healthy cows",
        },
        {
          id: 7,
          url: "https://images.unsplash.com/photo-1562587865-4c0fa2fda6fa?w=800",
          title: "Green Pastures",
          description: "Cows grazing in natural environment",
        },
        {
          id: 10,
          url: "https://images.unsplash.com/photo-1591105691315-c2f43d04587d?w=800",
          title: "Farm Infrastructure",
          description: "Modern facilities for cow welfare",
        },
      ],
    },
    {
      id: "welfare-programs",
      category: "welfare",
      titleKey: "gallery.cowWelfare",
      description: "Our comprehensive animal welfare initiatives",
      date: "2024",
      images: [
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800",
          title: "Healthy and Happy Cows",
          description: "Well-cared animals in their natural habitat",
        },
        {
          id: 5,
          url: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800",
          title: "Veterinary Checkup",
          description: "Regular health monitoring and care",
        },
        {
          id: 8,
          url: "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?w=800",
          title: "Animal Welfare Programs",
          description: "Specialized care and attention programs",
        },
        {
          id: 11,
          url: "https://images.unsplash.com/photo-1558507652-2d9626c4e67a?w=800",
          title: "Healthcare Facilities",
          description: "Veterinary care and medical facilities",
        },
        {
          id: 12,
          url: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=800",
          title: "Nutrition Programs",
          description: "Balanced diet and nutrition management",
        },
      ],
    },
    {
      id: "community-events",
      category: "community",
      titleKey: "gallery.communityEvents",
      description: "Community gatherings and awareness programs",
      date: "2024",
      images: [
        {
          id: 3,
          url: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800",
          title: "Community Gathering",
          description: "Local community participation",
        },
        {
          id: 6,
          url: "https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?w=800",
          title: "Village Event",
          description: "Traditional cultural celebrations",
        },
        {
          id: 9,
          url: "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=800",
          title: "Community Workshop",
          description: "Educational workshops for farmers",
        },
      ],
    },
    {
      id: "festivals-celebrations",
      category: "festivals",
      titleKey: "gallery.festivals",
      description: "Religious and cultural celebrations",
      date: "2024",
      images: [
        {
          id: 13,
          url: "https://images.unsplash.com/photo-1603048719539-9ecb4aa395e3?w=800",
          title: "Festival Celebrations",
          description: "Traditional religious ceremonies",
        },
        {
          id: 14,
          url: "https://images.unsplash.com/photo-1604357209793-fca5dca89f97?w=800",
          title: "Special Events",
          description: "Community celebration moments",
        },
      ],
    },
    {
      id: "products-dairy",
      category: "products",
      titleKey: "gallery.products",
      description: "Our organic dairy products",
      date: "2024",
      images: [
        {
          id: 15,
          url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800",
          title: "Fresh Dairy Products",
          description: "Pure and organic dairy items",
        },
        {
          id: 16,
          url: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=800",
          title: "Product Range",
          description: "Variety of dairy products",
        },
      ],
    },
  ],
  videos: [
    {
      id: 1,
      youtubeId: "dQw4w9WgXcQ",
      title: "Daily Cow Care Routine",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "farm",
    },
    {
      id: 2,
      youtubeId: "jNQXAC9IVRw",
      title: "Cow Welfare Awareness",
      thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
      category: "welfare",
    },
    {
      id: 3,
      youtubeId: "V-_O7nl0Ii0",
      title: "Community Impact Stories",
      thumbnail: "https://img.youtube.com/vi/V-_O7nl0Ii0/maxresdefault.jpg",
      category: "community",
    },
  ],
};

export default function Gallery() {
  const { t } = useTranslation();
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const selectedFolderData = galleryData.imageFolders.find(
    (folder) => folder.category === selectedFolder
  );

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{t("gallery.title")}</h1>
          <p className="text-muted-foreground">{t("gallery.subtitle")}</p>
        </div>

        {/* Gallery Content */}
        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="photos">{t("gallery.photos")}</TabsTrigger>
            <TabsTrigger value="videos">{t("gallery.videos")}</TabsTrigger>
          </TabsList>

          {/* Photos Tab */}
          <TabsContent value="photos" className="mt-0">
            {selectedFolder ? (
              <div>
                {/* Back button and folder info */}
                <div className="mb-8">
                  <Button
                    variant="outline"
                    className="mb-4"
                    onClick={() => setSelectedFolder(null)}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {t("gallery.backToAlbums")}
                  </Button>

                  {/* Folder header info */}
                  {selectedFolderData && (
                    <div className="bg-muted/50 rounded-lg p-6 mb-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold mb-2">
                            {t(selectedFolderData.titleKey)}
                          </h2>
                          {selectedFolderData.description && (
                            <p className="text-muted-foreground mb-3">
                              {selectedFolderData.description}
                            </p>
                          )}
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span>
                              {selectedFolderData.images.length} images
                            </span>
                            {selectedFolderData.date && (
                              <>
                                <span>•</span>
                                <span>{selectedFolderData.date}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <Tag variant="category">
                          {selectedFolderData.category}
                        </Tag>
                      </div>
                    </div>
                  )}
                </div>

                {/* Images grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {selectedFolderData?.images.map((image, index) => (
                    <div
                      key={image.id}
                      className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer hover-scale transition-all duration-300 shadow-md hover:shadow-xl"
                      onClick={() => handleImageClick(index)}
                    >
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-white font-semibold text-base mb-1">
                            {image.title}
                          </h3>
                          {image.description && (
                            <p className="text-white/80 text-xs line-clamp-2">
                              {image.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryData.imageFolders.map((folder) => (
                  <div
                    key={folder.id}
                    className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer hover-scale transition-all duration-300"
                    onClick={() => setSelectedFolder(folder.category)}
                  >
                    {/* Folder thumbnail - shows first image */}
                    <img
                      src={folder.images[0]?.url}
                      alt={t(folder.titleKey)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                    {/* Folder icon and info */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                        <FolderOpen className="h-5 w-5 text-primary" />
                      </div>
                    </div>

                    {/* Image count badge */}
                    <div className="absolute top-4 left-4">
                      <Tag
                        variant="info"
                        size="sm"
                        className="backdrop-blur-sm"
                      >
                        {folder.images.length}{" "}
                        {folder.images.length === 1 ? "photo" : "photos"}
                      </Tag>
                    </div>

                    {/* Folder details */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-white font-bold text-xl mb-2">
                        {t(folder.titleKey)}
                      </h3>
                      {folder.description && (
                        <p className="text-white/80 text-sm line-clamp-2 mb-2">
                          {folder.description}
                        </p>
                      )}
                      {folder.date && (
                        <p className="text-white/60 text-xs">{folder.date}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos" className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryData.videos.map((video) => (
                <div
                  key={video.id}
                  className="group relative overflow-hidden rounded-lg aspect-video cursor-pointer hover-scale"
                  onClick={() => setSelectedVideo(video.youtubeId)}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play
                        className="h-8 w-8 text-primary-foreground ml-1"
                        fill="currentColor"
                      />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-white font-semibold">{video.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Lightbox */}
      {lightboxOpen && selectedFolderData && (
        <ImageLightbox
          images={selectedFolderData.images.map((img) => img.url)}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
          titles={selectedFolderData.images.map((img) => img.title)}
        />
      )}

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/10"
            onClick={() => setSelectedVideo(null)}
          >
            <X className="h-6 w-6" />
          </Button>
          <div
            className="w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}
