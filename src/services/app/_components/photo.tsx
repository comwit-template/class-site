import { thumbBackground, type ImageAsset } from "@/lib/image";
import { cn } from "@/lib/utils/cn";

/** 사진 한 장. `small` 은 목록과 카드처럼 폭 480px 아래로 보일 때 쓴다. 사진이 없으면 옅은 바탕만 남는다. */
export function Photo({
  image,
  alt = "",
  small = false,
  eager = false,
  className,
}: {
  image: ImageAsset | null | undefined;
  alt?: string;
  small?: boolean;
  eager?: boolean;
  className?: string;
}) {
  if (!image) return <div aria-hidden className={cn("bg-muted", className)} />;
  return (
    <img
      src={small ? (image.thumb ?? image.url) : image.url}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      style={small ? undefined : thumbBackground(image)}
      className={cn("bg-muted object-cover", className)}
    />
  );
}
