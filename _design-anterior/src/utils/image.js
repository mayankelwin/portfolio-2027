// Resizes and compresses an image file client-side, returning a JPEG data URL
// small enough to embed directly as a Firestore field (docs cap at 1MB total).
export function fileToCompressedBase64(file, { maxWidth = 1400, maxHeight = 1400, quality = 0.82 } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não foi possível ler o arquivo."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Arquivo de imagem inválido."));
      img.onload = () => {
        const ratio = Math.min(1, maxWidth / img.width, maxHeight / img.height);
        const width = Math.round(img.width * ratio);
        const height = Math.round(img.height * ratio);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function base64SizeKb(base64) {
  if (!base64) return 0;
  const clean = base64.split(",")[1] ?? base64;
  return Math.round((clean.length * 3) / 4 / 1024);
}
