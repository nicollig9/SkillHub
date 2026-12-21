const TARGET_AVATAR_SIZE = 256;
const TARGET_QUALITY = 0.82;

/**
 * Redimensiona e comprime uma imagem no cliente via Canvas para armazenamento local leve.
 */
export async function processAvatarImageFile(file: File): Promise<string> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('Processamento de imagem disponível apenas no navegador.');
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () =>
        reject(new Error('Não foi possível carregar a imagem selecionada.'));
      image.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = TARGET_AVATAR_SIZE;
    canvas.height = TARGET_AVATAR_SIZE;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Não foi possível inicializar o editor de imagem.');
    }

    // Recorte central quadrado (object-cover)
    const minSide = Math.min(img.width, img.height);
    const sx = Math.max(0, (img.width - minSide) / 2);
    const sy = Math.max(0, (img.height - minSide) / 2);

    ctx.drawImage(
      img,
      sx,
      sy,
      minSide,
      minSide,
      0,
      0,
      TARGET_AVATAR_SIZE,
      TARGET_AVATAR_SIZE
    );

    const webpDataUrl = canvas.toDataURL('image/webp', TARGET_QUALITY);
    if (webpDataUrl.startsWith('data:image/webp')) {
      return webpDataUrl;
    }

    return canvas.toDataURL('image/jpeg', TARGET_QUALITY);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
