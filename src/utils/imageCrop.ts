export function cropImageToSquare(file: File, targetSize = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Formato de imagen no compatible.'));
    };

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      const minSide = Math.min(width, height);
      if (minSide <= 0) {
        reject(new Error('La imagen está vacía o dañada.'));
        return;
      }

      const startX = (width - minSide) / 2;
      const startY = (height - minSide) / 2;

      const canvas = document.createElement('canvas');
      canvas.width = targetSize;
      canvas.height = targetSize;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('No se pudo procesar la imagen en este navegador.'));
        return;
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetSize, targetSize);
      ctx.drawImage(img, startX, startY, minSide, minSide, 0, 0, targetSize, targetSize);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
      resolve(dataUrl);
    };

    img.src = objectUrl;
  });
}
