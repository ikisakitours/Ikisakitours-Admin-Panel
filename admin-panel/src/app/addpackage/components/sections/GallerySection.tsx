"use client";

import React from "react";
import { SortableMediaGallery } from "@/components/SortableMediaGallery";
import type { MediaGalleryItem } from "@/utils/mediaGalleryHelper";

interface Props {
  /** Unified ordered list (saved R2 URLs + new Files) — preferred when editing */
  items?: MediaGalleryItem[];
  setItems?: React.Dispatch<React.SetStateAction<MediaGalleryItem[]>>;
  /** New-files-only props (used in Add Package form) */
  selectedFiles?: File[];
  setSelectedFiles?: React.Dispatch<React.SetStateAction<File[]>>;
  disabled?: boolean;
  maxImages?: number;
}

export function GallerySection({
  items,
  setItems,
  selectedFiles = [],
  setSelectedFiles,
  disabled = false,
  maxImages = 12,
}: Props) {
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
      accent="emerald"
      coverLabel="★ Cover"
      sectionTitle="Package Gallery & Cloudflare R2 Media"
      sectionDescription={
        <>
          Maximum <strong className="text-slate-800">{maxImages} photos</strong> allowed. Photo #1 serves as the primary Cover Photo on catalog cards and hero gallery. Drag &amp; drop cards to reorder anytime.
        </>
      }
      dropzoneId="pkg_input_gallery"
      inputId="package-gallery-upload"
      dropzoneTitle="Click to select tour package photos (Interactive 16:9 Cropper)"
      cropperTitle="Crop & Frame Tour Package Photo (16:9 Hero & Cards)"
      cropAspect={16 / 9}
    />
  );
}
