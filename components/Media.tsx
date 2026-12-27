import { assetUrl } from "@/lib/urls";

/** An image, or a grey placeholder box with a label when `image` is empty. */
export default function Media({ image, label, alt }: { image?: string; label?: string; alt?: string }) {
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element -- static export, images aren't optimised anyway
    return <img src={assetUrl(image)} alt={alt || label || ""} loading="lazy" />;
  }
  return <div className="ph">{label || "Image"}</div>;
}
