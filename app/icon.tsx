import { iconContentType, renderAppIcon } from "@/components/appIcon";

export const size = { width: 32, height: 32 };
export const contentType = iconContentType;

export default function Icon() {
  return renderAppIcon(size.width);
}
