export const MAX_FILES = 5;
export const MAX_VIDEO_SECONDS = 30;
const MAX_EDGE = 1600;

async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8));
  return blob && blob.size < file.size ? new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file;
}

function videoSeconds(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); };
    video.onerror = () => { URL.revokeObjectURL(url); reject(new Error("unreadable")); };
    video.src = url;
  });
}

/** Memeriksa dan mengecilkan satu file. Melempar Error dengan pesan yang siap ditampilkan. */
export async function prepareMedia(file: File): Promise<File> {
  if (file.type.startsWith("video/")) {
    const seconds = await videoSeconds(file).catch(() => { throw new Error("Video tidak bisa dibaca"); });
    if (seconds > MAX_VIDEO_SECONDS + 0.5) throw new Error(`Video lebih dari ${MAX_VIDEO_SECONDS} detik`);
    return file;
  }
  if (!file.type.startsWith("image/")) throw new Error("Bukan foto atau video");
  return compressImage(file).catch(() => { throw new Error("Foto tidak bisa dibaca"); });
}
