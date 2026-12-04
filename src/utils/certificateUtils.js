const BACKEND_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1").replace(/\/api\/v1\/?$/, "");

export const resolveCertificateUrl = (fileUrl) => {
  if (!fileUrl) return "";
  if (fileUrl.startsWith("data:") || fileUrl.startsWith("blob:") || fileUrl.startsWith("http")) {
    return fileUrl;
  }
  if (fileUrl.startsWith("/uploads/")) {
    return `${BACKEND_ORIGIN}${fileUrl}`;
  }
  return "";
};

export const isImageCertificate = (fileUrl = "", fileName = "", mimeType = "") => {
  if (mimeType && mimeType.startsWith("image/")) return true;
  if (fileUrl && fileUrl.startsWith("data:image/")) return true;
  const target = (fileUrl || fileName || "").toLowerCase();
  return /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/.test(target);
};

export const isPdfCertificate = (fileUrl = "", fileName = "", mimeType = "") => {
  if (mimeType === "application/pdf") return true;
  if (fileUrl && fileUrl.startsWith("data:application/pdf")) return true;
  const target = (fileUrl || fileName || "").toLowerCase();
  return /\.pdf(\?.*)?$/.test(target);
};
