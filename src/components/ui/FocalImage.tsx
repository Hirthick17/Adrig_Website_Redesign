import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * Cover-fit image that keeps a chosen point (a face) centred in its frame,
 * whatever the frame's aspect ratio. Pure CSS (container query units), so it
 * renders correctly on the server and never shifts after hydration.
 *
 * focus:   point to centre, as fractions of the image (0–1).
 * zoom:    minimum scale over a plain cover fit (enlarges a small face).
 * maxZoom: the image zooms only as far as needed to bring an off-centre
 *          face to the middle, and never past this cap (keeps it sharp).
 * anchorY: where the focus point should sit vertically in the frame.
 */
export default function FocalImage({
  src,
  alt,
  focus,
  zoom = 1,
  maxZoom = 1.3,
  anchorY = 0.42,
  aspect = 0.8,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  focus: [number, number];
  zoom?: number;
  maxZoom?: number;
  anchorY?: number;
  aspect?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const vars = {
    "--fx": focus[0],
    "--fy": focus[1],
    "--m": Math.max(0.05, Math.min(focus[0], 1 - focus[0])),
    "--z": zoom,
    "--zmax": Math.max(zoom, maxZoom),
    "--a": aspect,
    "--ay": anchorY,
  } as CSSProperties;

  return (
    <div className="focal-frame" style={vars}>
      <div className={`focal-img ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </div>
  );
}
