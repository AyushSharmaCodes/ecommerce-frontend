# Gallery Folders Implementation

## Overview

The Gallery Management system has been redesigned to use a folder-based organization for images, allowing admins to group related images together (e.g., "Goshala Images", "Event Photos", etc.).

## Key Features

### Folder Management

- **Create Folders**: Admin can create folders with:
  - Title (mandatory)
  - Description (optional)
- **Edit Folders**: Update folder title and description
- **Delete Folders**: Remove entire folder and all its images
- **Search**: Search folders by title or description

### Image Management

- **Add Images**: Upload multiple images to a folder (up to 50 at a time)
- **View Images**: See all images within a folder in a grid layout
- **Delete Images**: Remove individual images from a folder
- **No Individual Metadata**: Images don't have titles or descriptions (folder provides context)

### Folder Display

- **Thumbnail**: First image in folder shown as thumbnail
- **Placeholder**: Empty folders show a folder icon
- **Image Count**: Badge showing number of images in folder
- **Hover Actions**: Edit, Open, Delete buttons on hover

## Technical Implementation

### 1. Type Definition (`src/types/index.ts`)

```typescript
export interface GalleryFolder {
  id: string;
  title: string;
  description?: string;
  images: string[];
  createdAt: string;
}
```

### 2. Storage Layer (`src/lib/localStorage.ts`)

New `galleryFolderStorage` object with methods:

- `getAll()`: Get all folders
- `getById(id)`: Get specific folder
- `create(data)`: Create new folder
- `update(id, data)`: Update folder info
- `delete(id)`: Delete folder
- `addImages(id, imageUrls)`: Add multiple images to folder
- `removeImage(folderId, imageUrl)`: Remove specific image from folder

### 3. Components

#### GalleryFolderDialog (`src/components/admin/GalleryFolderDialog.tsx`)

- Purpose: Create/edit folder information
- Fields: Title (required), Description (optional)
- Styling: Consistent with Products/Events/Blogs forms
- Border-sectioned layout

#### FolderImagesDialog (`src/components/admin/FolderImagesDialog.tsx`)

- Purpose: Manage images within a folder
- Features:
  - Toggle between add mode and view mode
  - ImageUpload integration (max 50 images)
  - Grid display of existing images (2-4 columns responsive)
  - Delete individual images with confirmation
  - Shows folder metadata and image count
  - Empty state with instructions

#### GalleryManagement (`src/pages/admin/GalleryManagement.tsx`)

- Redesigned to use folder-based system
- Two tabs: "Image Folders" and "Videos"
- Folder grid showing:
  - First image as thumbnail (or folder icon if empty)
  - Folder title and description
  - Image count badge
  - Hover actions (Edit, Open, Delete)
- Click folder to open and manage images

## User Workflow

### Creating a Folder

1. Click "Create Folder" button
2. Enter folder title (required)
3. Optionally add description
4. Click "Save"

### Adding Images to Folder

1. Click on a folder card (or click "Open" button on hover)
2. Click "Add Images" button
3. Upload multiple images (drag-drop or click)
4. Images are added to the folder

### Deleting Images

1. Open folder
2. Hover over image
3. Click delete button
4. Confirm deletion

### Editing Folder Info

1. Hover over folder card
2. Click "Edit" button (pencil icon)
3. Update title or description
4. Click "Save"

### Deleting Folder

1. Hover over folder card
2. Click "Delete" button (trash icon)
3. Confirm deletion
4. Folder and all images are removed

## Videos Tab

The Videos tab remains unchanged with the existing video management functionality.

## Data Structure Example

```json
{
  "id": "folder-123",
  "title": "Goshala Images",
  "description": "Photos from our cow sanctuary",
  "images": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg",
    "https://example.com/image3.jpg"
  ],
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

## Benefits

1. **Better Organization**: Group related images together
2. **Easier Management**: Manage images in logical collections
3. **Scalability**: Handle large numbers of images efficiently
4. **Flexibility**: Create folders for any purpose (events, locations, themes)
5. **User-Friendly**: Intuitive folder metaphor familiar to users

## Future Enhancements

- Backend API integration for persistent storage
- Drag-and-drop image reordering within folders
- Folder categories or tags
- Image preview/lightbox within folder view
- Bulk operations (move images between folders)
