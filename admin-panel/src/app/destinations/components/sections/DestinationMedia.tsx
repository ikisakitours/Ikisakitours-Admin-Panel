"use client";

import React from "react";
import { SortableMediaGallery } from "@/components/SortableMediaGallery";
import type { MediaGalleryItem } from "@/utils/mediaGalleryHelper";

interface DestinationMediaProps {
  items?: MediaGalleryItem[];
  setItems?: React.Dispatch<React.SetStateAction<MediaGalleryItem[]>>;
  selectedFiles?: File[];
  setSelectedFiles?: React.Dispatch<React.SetStateAction<File[]>>;
  disabled?: boolean;
  maxImages?: number;
}

export default function DestinationMedia({
  items,
  setItems,
  selectedFiles = [],
  setSelectedFiles,
  disabled = false,
  maxImages = 6,
}: DestinationMediaProps) {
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
      coverLabel="★ Hero"
      sectionTitle="Destination Photos & Media (Cloudflare R2)"
      sectionDescription={
        <>
          Maximum <strong className="text-slate-800 dark:text-slate-200">{maxImages} photos</strong> allowed. Photo #1 = Hero Showcase Image. Drag &amp; drop cards to reorder anytime.
        </>
      }
      dropzoneId="dest_input_images"
      dropzoneTitle="Click to select destination images (Interactive 16:9 Cropper)"
      cropperTitle="Crop & Frame Destination Image (16:9 Hero & Cards)"
      cropAspect={16 / 9}
      supportsDarkMode
    />
  );
}
