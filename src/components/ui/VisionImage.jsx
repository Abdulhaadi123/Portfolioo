import Image from "next/image";

/**
 * The computer vision illustration: a camera view with detection boxes, pose skeletons, a tracked vehicle and a
 * safety alert. It is an illustration of what a vision system produces, not footage from a client.
 */
export default function VisionImage({ priority = false, sizes = "(min-width: 1024px) 560px, 100vw", className = "" }) {
  return (
    <Image
      src="/vision/computer-vision.webp"
      alt="Illustration of a computer vision system: a camera view with detection boxes around people and a vehicle, pose skeletons, a restricted zone and a missing hard hat alert."
      width={1600}
      height={1000}
      sizes={sizes}
      priority={priority}
      className={`block h-auto w-full rounded-2xl ${className}`}
    />
  );
}
