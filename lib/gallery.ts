/** Galería con compatibilidad para productos antiguos de una sola imagen. */
export const MAX_PRODUCT_IMAGES = 8;
export function normalizeGallery(raw: unknown, legacyImage: unknown): {image: string; images: string[]} {
  if (raw !== undefined && !Array.isArray(raw)) throw new Error('La galería debe ser una lista de imágenes');
  if (Array.isArray(raw) && raw.length > MAX_PRODUCT_IMAGES) throw new Error(`Máximo ${MAX_PRODUCT_IMAGES} fotos por producto`);
  const value = Array.isArray(raw) ? raw : (typeof legacyImage === 'string' && legacyImage.trim() ? [legacyImage] : []);
  const images: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string') throw new Error('Ruta de imagen inválida');
    const img = item.trim();
    if (!img || images.includes(img)) continue;
    if (img.length > 2048 || !(img.startsWith('/') && !img.startsWith('//') || /^https:\/\/[^\s]+$/i.test(img))) throw new Error('Usá una ruta local o una URL HTTPS para las imágenes');
    images.push(img);
  }
  return { image: images[0] ?? '', images };
}
export function productImages(product: {image?: string;images?: string[]}): string[] {
  return Array.isArray(product.images) && product.images.length > 0 ? [...new Set(product.images.filter(Boolean))] : product.image ? [product.image] : [];
}
