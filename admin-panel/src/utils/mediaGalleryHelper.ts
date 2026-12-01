export type MediaGalleryItem = string | File;

/**
 * Move an item in an array from `fromIndex` to `toIndex`, returning a new array.
 */
export function reorderMediaItems<T>(items: T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) {
    return items;
  }

  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * Upload all pending File items in `orderedItems` and return the final URL array
 * in the exact user-chosen order (mixing existing R2 URLs and newly uploaded URLs).
 */
export async function resolveOrderedMediaUrls(
  orderedItems: MediaGalleryItem[],
  uploadFiles: (files: File[]) => Promise<string[]>
): Promise<string[]> {
  const pendingFiles = orderedItems.filter((item): item is File => item instanceof File);
  const uploadedUrls = pendingFiles.length > 0 ? await uploadFiles(pendingFiles) : [];

  let uploadCursor = 0;
  return orderedItems.map((item) => {
    if (typeof item === "string") return item;
    return uploadedUrls[uploadCursor++] ?? "";
  }).filter(Boolean);
}
