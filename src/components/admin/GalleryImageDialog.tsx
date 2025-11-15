import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { GalleryImage } from '@/types';
import { toast } from 'sonner';

const formSchema = z.object({
  url: z.string().min(1, 'Image URL is required'),
  title: z.string().optional(),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface GalleryImageDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  image?: GalleryImage | null;
}

export function GalleryImageDialog({ open, onOpenChange, image }: GalleryImageDialogProps) {
  const [images, setImages] = useState<string[]>([]);
  const queryClient = useQueryClient();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: '',
      title: '',
      description: '',
    },
  });

  useEffect(() => {
    if (image) {
      form.reset({
        url: image.url,
        title: image.title || '',
        description: image.description || '',
      });
      setImages([image.url]);
    } else {
      form.reset({
        url: '',
        title: '',
        description: '',
      });
      setImages([]);
    }
  }, [image, form]);

  const mutation = useMutation({
    mutationFn: async (data: FormValues) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { galleryImageStorage } = await import('@/lib/localStorage');
      
      if (image) {
        galleryImageStorage.update(image.id, data);
      } else {
        galleryImageStorage.create({ 
          url: data.url!, 
          title: data.title, 
          description: data.description 
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gallery-images'] });
      toast.success(image ? 'Image updated successfully' : 'Image added successfully');
      onOpenChange(false);
      form.reset();
      setImages([]);
    },
    onError: () => {
      toast.error('Failed to save image');
    },
  });

  const handleImagesChange = (newImages: string[]) => {
    setImages(newImages);
    if (newImages.length > 0) {
      form.setValue('url', newImages[0]);
    } else {
      form.setValue('url', '');
    }
  };

  const onSubmit = (data: FormValues) => {
    mutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{image ? 'Edit Image' : 'Add New Image'}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image Upload</FormLabel>
                  <FormControl>
                    <div className="space-y-2">
                      <ImageUpload
                        images={images}
                        onChange={handleImagesChange}
                        maxImages={1}
                      />
                      <Input
                        placeholder="Or enter image URL"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          if (e.target.value && !images.includes(e.target.value)) {
                            setImages([e.target.value]);
                          }
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter image title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter image description"
                      {...field}
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={mutation.isPending}>
                {mutation.isPending ? 'Saving...' : image ? 'Update' : 'Add Image'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
