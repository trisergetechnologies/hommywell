import { fetchAdminUploadAuth } from "@/lib/api/admin";

export type UploadedImage = {
  url: string;
  fileId: string;
  name?: string;
};

/**
 * Client-side ImageKit upload (auth from Hommywell admin API).
 * https://docs.imagekit.io/api-reference/upload-file-api/client-side-file-upload
 */
export async function uploadImageToImageKit(file: File): Promise<UploadedImage> {
  const auth = await fetchAdminUploadAuth();

  const form = new FormData();
  form.append("file", file);
  form.append("fileName", file.name || `hommywell-${Date.now()}`);
  form.append("publicKey", auth.publicKey);
  form.append("signature", auth.signature);
  form.append("expire", String(auth.expire));
  form.append("token", auth.token);
  form.append("folder", "/hommywell");

  const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    body: form,
  });

  const json = (await res.json()) as {
    url?: string;
    fileId?: string;
    name?: string;
    message?: string;
  };

  if (!res.ok || !json.url || !json.fileId) {
    throw new Error(json.message || "Image upload failed");
  }

  return { url: json.url, fileId: json.fileId, name: json.name };
}
