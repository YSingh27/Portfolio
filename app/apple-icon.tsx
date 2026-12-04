import { iconContentType, renderAppIcon } from "@/components/appIcon";

// Apple touch icons are composited on an opaque tile and rounded by iOS.
export const size = { width: 180, height: 180 };
export const contentType = iconContentType;

export default function AppleIcon() {
  return renderAppIcon(size.width);
}
