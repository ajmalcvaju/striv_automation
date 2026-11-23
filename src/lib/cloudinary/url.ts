/**
 * Transforms a Cloudinary asset URL to enforce automatic format (WebP/AVIF),
 * automatic quality compression, and responsive width delivery.
 * Passes local /images/... paths through unchanged for Next.js Image optimization.
 */
export function getOptimizedMediaUrl(
  url: string,
  options?: { width?: number; quality?: string; resourceType?: "image" | "video" }
): string {
  if (!url || !url.includes("res.cloudinary.com")) {
    return url;
  }

  const widthParam = options?.width ? `w_${options.width},c_limit,` : "";
  const qualityParam = options?.quality || "q_auto";
  const transform = `f_auto,${qualityParam},${widthParam}dpr_auto`;

  if (url.includes("/upload/")) {
    return url.replace("/upload/", `/upload/${transform}/`);
  }

  return url;
}
