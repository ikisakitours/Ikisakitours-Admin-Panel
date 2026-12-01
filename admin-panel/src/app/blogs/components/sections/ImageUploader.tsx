"use client";

import React from "react";
import { SortableMediaGallery } from "@/components/SortableMediaGallery";
import type { MediaGalleryItem } from "@/utils/mediaGalleryHelper";

interface ImageUploaderProps {
  items?: MediaGalleryItem[];
  setItems?: React.Dispatch<React.SetStateAction<MediaGalleryItem[]>>;
  selectedFiles?: File[];
  setSelectedFiles?: React.Dispatch<React.SetStateAction<File[]>>;
  disabled?: boolean;
  maxImages?: number;
}

export default function ImageUploader({
  items,
  setItems,
  selectedFiles = [],
  setSelectedFiles,
  disabled = false,
  maxImages = 6,
}: ImageUploaderProps) {
  const resolvedItems: MediaGalleryItem[] = items ?? selectedFiles;

  const handleChangeItems = (
    updater: MediaGalleryItem[] | ((prev: MediaGalleryItem[]) => MediaGalleryItem[])
  ) => {
    if (setItems) {
      setItems(updater);
    } else if (setSelectedFiles) {
      setSelectedFiles((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        return next.filter((entry): entry is File => entry instanceof File);
      });
    }
  };

  return (
    <SortableMediaGallery
      items={resolvedItems}
      onChangeItems={handleChangeItems}
      disabled={disabled}
      maxImages={maxImages}
      accent="indigo"
      coverLabel="★ Cover"
      sectionTitle="Blog Article Images & Cloudflare R2 Media"
      sectionDescription={
        <>
          Maximum <strong className="text-slate-800">{maxImages} photos</strong> allowed. Photo #1 = Featured Article Banner. Drag &amp; drop cards to reorder anytime.
        </>
      }
      dropzoneId="blog_input_images"
      dropzoneTitle="Click to select blog article photos (Interactive Cropper)"
      cropperTitle="Crop & Frame Blog Article Photo (16:9 Banner & 1:1 Thumbnail)"
      cropAspect={16 / 9}
    />
  );
}
