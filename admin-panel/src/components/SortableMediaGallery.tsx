"use client";

import React, { useMemo, useEffect, useState } from "react";
import {
  Image as ImageIcon,
  X,
  UploadCloud,
  CheckCircle,
  Sparkles,
  AlertCircle,
  Crop as CropIcon,
  GripVertical,
} from "lucide-react";
import { ImageCropperModal, CropQueueItem } from "@/components/ImageCropperModal";
import { formatFileSize } from "@/utils/fileSizeHelper";
import { reorderMediaItems, type MediaGalleryItem } from "@/utils/mediaGalleryHelper";

export type MediaAccentTheme = "emerald" | "indigo";

interface SortableMediaGalleryProps {
  /** Unified ordered list of saved R2 URLs and/or pending WebP File objects */
  items: MediaGalleryItem[];
  onChangeItems: (updater: MediaGalleryItem[] | ((prev: MediaGalleryItem[]) => MediaGalleryItem[])) => void;
  disabled?: boolean;
  maxImages?: number;
  accent?: MediaAccentTheme;
  coverLabel?: string;
  sectionTitle: string;
  sectionDescription: React.ReactNode;
  dropzoneId: string;
  inputId?: string;
  dropzoneTitle: string;
  cropperTitle: string;
  cropAspect?: number;
  supportsDarkMode?: boolean;
}

interface ResolvedFileMeta {
  url: string;
  formattedOriginalSize: string;
  formattedSize: string;
  savedPercent: number;
}

export function SortableMediaGallery({
  items,
  onChangeItems,
  disabled = false,
  maxImages = 12,
  accent = "emerald",
  coverLabel = "★ Cover",
  sectionTitle,
  sectionDescription,
  dropzoneId,
  inputId,
  dropzoneTitle,
  cropperTitle,
  cropAspect = 16 / 9,
  supportsDarkMode = false,
}: SortableMediaGalleryProps) {
  const totalImages = items.length;
  const remainingSlots = Math.max(0, maxImages - totalImages);
  const isLimitReached = totalImages >= maxImages;

  // Cropper Modal state (tracks optional in-place re-crop index so order is never lost)
  const [cropperQueue, setCropperQueue] = useState<CropQueueItem[]>([]);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [recropIndex, setRecropIndex] = useState<number | null>(null);

  // Drag & drop state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Create preview object URLs & WebP size metadata for File entries
  const fileMetaMap = useMemo(() => {
    const map = new Map<File, ResolvedFileMeta>();
    for (const item of items) {
      if (item instanceof File && !map.has(item)) {
        const originalSize = (item as File & { originalSize?: number }).originalSize || item.size;
        const compressedSize = item.size;
        const savedPercent =
          originalSize > compressedSize
            ? Math.min(99, Math.round(((originalSize - compressedSize) / originalSize) * 100))
            : 0;

        map.set(item, {
          url: URL.createObjectURL(item),
          formattedOriginalSize: formatFileSize(originalSize),
          formattedSize: formatFileSize(compressedSize),
          savedPercent,
        });
      }
    }
    return map;
  }, [items]);

  // Clean up object URLs on unmount or when items change
  useEffect(() => {
    return () => {
      fileMetaMap.forEach((meta) => URL.revokeObjectURL(meta.url));
    };
  }, [fileMetaMap]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const incoming = Array.from(e.target.files).slice(0, remainingSlots);
    if (incoming.length > 0) {
      const queue: CropQueueItem[] = incoming.map((f) => ({
        file: f,
        previewUrl: URL.createObjectURL(f),
      }));
      setRecropIndex(null);
      setCropperQueue(queue);
      setIsCropperOpen(true);
    }
    e.target.value = "";
  };

  const handleCropperComplete = (croppedFiles: File[]) => {
    setIsCropperOpen(false);
    cropperQueue.forEach((q) => URL.revokeObjectURL(q.previewUrl));
    setCropperQueue([]);

    if (croppedFiles.length > 0) {
      if (recropIndex !== null) {
        // Non-destructive in-place replacement keeps exact gallery position
        const targetIdx = recropIndex;
        onChangeItems((prev) =>
          prev.map((entry, idx) => (idx === targetIdx ? croppedFiles[0] : entry))
        );
      } else {
        onChangeItems((prev) => [...prev, ...croppedFiles].slice(0, maxImages));
      }
    }
    setRecropIndex(null);
  };

  const handleCropperCancel = () => {
    setIsCropperOpen(false);
    cropperQueue.forEach((q) => URL.revokeObjectURL(q.previewUrl));
    setCropperQueue([]);
    setRecropIndex(null);
  };

  const handleRecropItem = (index: number) => {
    const target = items[index];
    if (!(target instanceof File)) return;

    const sourceFile =
      (target as File & { originalSourceFile?: File }).originalSourceFile || target;

    setRecropIndex(index);
    setCropperQueue([
      {
        file: sourceFile,
        previewUrl: URL.createObjectURL(sourceFile),
      },
    ]);
    setIsCropperOpen(true);
  };

  const handleRemoveItem = (index: number) => {
    onChangeItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDropOnCard = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (disabled || draggedIndex === null) return;
    const fromIdx = draggedIndex;
    setDraggedIndex(null);
    setDragOverIndex(null);
    if (fromIdx !== targetIndex) {
      onChangeItems((prev) => reorderMediaItems(prev, fromIdx, targetIndex));
    }
  };

  const isEmerald = accent === "emerald";
  const accentIconCls = isEmerald ? "text-emerald-600" : "text-indigo-600";
  const countBadgeCls = isLimitReached
    ? supportsDarkMode
      ? "bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300"
      : "bg-amber-50 text-amber-800 border-amber-300"
    : isEmerald
      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
      : supportsDarkMode
        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
        : "bg-indigo-50 text-indigo-700 border border-indigo-200";
  const dropHoverBorder = isEmerald
    ? "hover:border-emerald-500 hover:bg-emerald-50/20"
    : "hover:border-indigo-500 hover:bg-indigo-50/20";
  const coverPillBg = isEmerald ? "bg-emerald-600" : "bg-indigo-600";
  const newCardBorder = isEmerald
    ? "border-emerald-300"
    : supportsDarkMode
      ? "border-indigo-300 dark:border-indigo-600"
      : "border-indigo-300";
  const dropRingCls = isEmerald
    ? "ring-4 ring-emerald-500 border-emerald-500 scale-[1.03] shadow-lg"
    : "ring-4 ring-indigo-500 border-indigo-500 scale-[1.03] shadow-lg";

  const savedCount = items.filter((item) => typeof item === "string").length;
  const newCount = items.length - savedCount;

  return (
    <div
      className={`space-y-4 pt-4 border-t border-slate-100 ${
        supportsDarkMode ? "dark:border-gray-800" : ""
      }`}
    >
      {/* Interactive Image Cropper Modal */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        queue={cropperQueue}
        defaultAspect={cropAspect}
        title={cropperTitle}
        onComplete={handleCropperComplete}
        onCancel={handleCropperCancel}
      />

      {/* Header & Counter */}
      <div className="space-y-2">
        <h3
          className={`text-sm font-bold text-slate-800 flex items-center gap-2 ${
            supportsDarkMode ? "dark:text-gray-200" : ""
          }`}
        >
          <ImageIcon className={`w-4 h-4 ${accentIconCls}`} />
          <span>{sectionTitle}</span>
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">{sectionDescription}</p>
        <div className="flex justify-end pt-0.5">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap shadow-2xs transition-all ${countBadgeCls}`}
          >
            <Sparkles className={`w-3.5 h-3.5 shrink-0 ${accentIconCls}`} />
            <span>
              {totalImages} / {maxImages} Images{" "}
              {isLimitReached ? "(Max Reached)" : `(${remainingSlots} left)`}
            </span>
          </span>
        </div>
      </div>

      {/* File Upload Trigger */}
      {!isLimitReached ? (
        <div
          id={dropzoneId}
          className={`relative border-2 border-dashed border-slate-200 ${
            supportsDarkMode ? "dark:border-gray-700 bg-slate-50/50 dark:bg-gray-800/40" : "bg-slate-50/50"
          } ${dropHoverBorder} rounded-2xl p-5 transition-all text-center`}
        >
          <input
            type="file"
            id={inputId}
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif,image/heic"
            onChange={handleFileSelect}
            disabled={disabled}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />
          <div className="flex flex-col items-center justify-center gap-2 pointer-events-none">
            <div
              className={`w-10 h-10 rounded-full bg-white ${
                supportsDarkMode ? "dark:bg-gray-700 dark:border-gray-600" : ""
              } border border-slate-200 shadow-2xs flex items-center justify-center ${accentIconCls}`}
            >
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <p
                className={`text-xs font-bold text-slate-800 ${
                  supportsDarkMode ? "dark:text-gray-200" : ""
                }`}
              >
                {dropzoneTitle}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Maximum {maxImages} images • Zoom &amp; frame live with zero cropping error on website
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2.5 text-xs text-amber-900 ${
            supportsDarkMode ? "dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-200" : ""
          }`}
        >
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>
              Maximum limit reached ({maxImages}/{maxImages} images).
            </strong>{" "}
            To upload or replace images, remove an existing photo first.
          </span>
        </div>
      )}

      {/* Unified Draggable Media Gallery */}
      {items.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-xs font-bold flex items-center gap-1.5 ${
                isEmerald
                  ? "text-emerald-800"
                  : supportsDarkMode
                    ? "text-indigo-700 dark:text-indigo-300"
                    : "text-indigo-700"
              }`}
            >
              <CheckCircle className={`w-3.5 h-3.5 ${accentIconCls}`} />
              <span>
                Gallery Order ({items.length})
                {savedCount > 0 && newCount > 0
                  ? ` • ${savedCount} Saved, ${newCount} New`
                  : ""}
              </span>
            </span>

            {items.length > 1 ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-100 dark:bg-gray-800 px-2.5 py-1 rounded-lg border border-slate-200/80 dark:border-gray-700">
                <GripVertical className="w-3.5 h-3.5 text-slate-400" />
                Drag &amp; drop photos to reorder (#1 = {coverLabel.replace("★ ", "")})
              </span>
            ) : (
              <span className="text-[10px] text-slate-400">
                #1 is displayed as the main {coverLabel.replace("★ ", "")} image
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {items.map((item, idx) => {
              const isCover = idx === 0;
              const isExisting = typeof item === "string";
              const fileMeta = item instanceof File ? fileMetaMap.get(item) : undefined;
              const previewUrl = isExisting ? item : fileMeta?.url || "";
              const isDraggingThis = draggedIndex === idx;
              const isDropTarget = dragOverIndex === idx && draggedIndex !== null && draggedIndex !== idx;
              const cardKey = isExisting
                ? `r2-${idx}-${item}`
                : `file-${idx}-${item.name}-${item.size}-${item.lastModified}`;

              return (
                <div
                  key={cardKey}
                  draggable={!disabled}
                  onDragStart={(e) => {
                    if (disabled) return;
                    setDraggedIndex(idx);
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", String(idx));
                  }}
                  onDragOver={(e) => {
                    if (disabled || draggedIndex === null) return;
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                    if (dragOverIndex !== idx) setDragOverIndex(idx);
                  }}
                  onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      if (dragOverIndex === idx) setDragOverIndex(null);
                    }
                  }}
                  onDrop={(e) => handleDropOnCard(e, idx)}
                  onDragEnd={() => {
                    setDraggedIndex(null);
                    setDragOverIndex(null);
                  }}
                  title={items.length > 1 ? "Drag to reorder gallery position" : undefined}
                  className={`group relative rounded-xl overflow-hidden shadow-2xs aspect-4/3 flex flex-col select-none transition-all duration-150 ${
                    disabled ? "cursor-not-allowed opacity-70" : "cursor-grab active:cursor-grabbing"
                  } ${
                    isExisting
                      ? `border border-slate-200 ${supportsDarkMode ? "dark:border-gray-700 bg-white dark:bg-gray-800" : "bg-white"}`
                      : `border-2 ${newCardBorder} ${supportsDarkMode ? "bg-white dark:bg-gray-800" : "bg-white"}`
                  } ${isDraggingThis ? "opacity-40 scale-95 ring-2 ring-dashed ring-slate-400" : ""} ${
                    isDropTarget ? dropRingCls : ""
                  }`}
                >
                  <img
                    src={previewUrl}
                    alt={isExisting ? `Saved photo ${idx + 1}` : `New upload ${item.name}`}
                    draggable={false}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 pointer-events-none"
                    loading={isExisting ? "lazy" : undefined}
                  />

                  {/* Drop Target Overlay Indicator */}
                  {isDropTarget && (
                    <div className="absolute inset-0 z-30 bg-slate-950/55 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
                      <span className={`px-2.5 py-1 rounded-full ${coverPillBg} text-white text-[10px] font-extrabold shadow-lg`}>
                        Move to #{idx + 1}
                      </span>
                    </div>
                  )}

                  {/* Top-Left Order + Cloud/WebP Badges */}
                  <div className="absolute top-1.5 left-1.5 flex flex-col gap-1 pointer-events-none z-10 max-w-[78%]">
                    <div className="flex items-center gap-1">
                      <span
                        className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-extrabold shadow-xs ${
                          isCover
                            ? `${coverPillBg} text-white`
                            : "bg-slate-900/85 text-white border border-white/15"
                        }`}
                      >
                        #{idx + 1} {isCover ? coverLabel : ""}
                      </span>
                    </div>

                    {isExisting ? (
                      <span className="self-start px-1.5 py-0.5 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-medium rounded shadow-xs">
                        R2 Cloud
                      </span>
                    ) : (
                      fileMeta && (
                        <>
                          <div className="flex flex-col gap-0.5 px-2 py-1 rounded-md bg-slate-950/95 backdrop-blur-md text-white font-mono text-[9px] border border-slate-700/80 shadow-md">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-[8px] uppercase tracking-wider text-slate-400 font-sans font-semibold">
                                Actual:
                              </span>
                              <span className="font-bold text-slate-200">
                                {fileMeta.formattedOriginalSize}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-[8px] uppercase tracking-wider text-emerald-400 font-sans font-semibold">
                                WebP:
                              </span>
                              <span className="font-extrabold text-emerald-300">
                                {fileMeta.formattedSize}
                              </span>
                            </div>
                          </div>
                          {fileMeta.savedPercent > 0 && (
                            <div className="self-start inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-600/95 backdrop-blur-md text-white text-[9px] font-extrabold shadow-md border border-emerald-400/40">
                              <span>↓ {fileMeta.savedPercent}% Saved (WebP)</span>
                            </div>
                          )}
                        </>
                      )
                    )}
                  </div>

                  {/* Top-Right Actions: Re-Crop (for Files) & Remove */}
                  <div
                    className="absolute top-1.5 right-1.5 flex items-center gap-1 z-20"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    {!isExisting && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRecropItem(idx);
                        }}
                        disabled={disabled}
                        title="Adjust Crop & Framing"
                        className={`w-6 h-6 rounded-full bg-slate-900/90 ${
                          isEmerald ? "hover:bg-emerald-600" : "hover:bg-indigo-600"
                        } text-white flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-110 transition-all shadow-md cursor-pointer disabled:opacity-50`}
                      >
                        <CropIcon className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveItem(idx);
                      }}
                      disabled={disabled}
                      title={isExisting ? "Remove image (deletes from R2 on save)" : "Remove selected image"}
                      className={`w-6 h-6 rounded-full ${
                        isExisting ? "bg-rose-600" : "bg-slate-800/90 hover:bg-rose-600"
                      } text-white flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-110 transition-all shadow-md cursor-pointer disabled:opacity-50`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Bottom Bar: File Name / Drag Hint */}
                  <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-mono px-1.5 py-0.5 flex items-center justify-between gap-1">
                    <GripVertical className="w-3 h-3 text-slate-300 shrink-0 opacity-80 group-hover:opacity-100" />
                    <span className="truncate flex-1 text-center">
                      {isExisting ? "Drag to reorder" : item.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
