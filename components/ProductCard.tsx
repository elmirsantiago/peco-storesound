
'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/lib/products';
import { currency } from '@/lib/products';
import { productImages } from '@/lib/gallery';
import { useShop } from './ShopProvider';

export function ProductCard({ product: p }: { product: Product }) {
  const { add } = useShop();
  const [photo, setPhoto] = useState(0);
  const touchStart = useRef<number | null>(null);
  const swiped = useRef(false);

  const photos = productImages(p);
  const current = photos[photo % Math.max(photos.length, 1)];

  const nextPhoto = () => {
    if (photos.length > 1) {
      setPhoto(i => (i + 1) % photos.length);
    }
  };

  const previousPhoto = () => {
    if (photos.length > 1) {
      setPhoto(i => (i - 1 + photos.length) % photos.length);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
    swiped.current = false;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;

    const difference =
      e.changedTouches[0].clientX - touchStart.current;

    touchStart.current = null;

    if (Math.abs(difference) > 40 && photos.length > 1) {
      swiped.current = true;

      if (difference < 0) {
        nextPhoto();
      } else {
        previousPhoto();
      }
    }
  };

  return (
    <article className="product-card">
      <div
        className="card-gallery"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Link
          href={'/producto/' + p.slug}
          className="product-image"
          onClick={e => {
            if (swiped.current) {
              e.preventDefault();
              swiped.current = false;
            }
          }}
        >
          {current ? (
            <img
              src={current}
              alt={`${p.name} - foto ${photo + 1}`}
              loading="lazy"
            />
          ) : (
            <span>Imagen no disponible</span>
          )}
        </Link>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              className="card-gallery-arrow card-gallery-prev"
              onClick={previousPhoto}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="card-gallery-arrow card-gallery-next"
              onClick={nextPhoto}
              aria-label="Foto siguiente"
            >
              <ChevronRight size={20} />
            </button>

            <div className="card-gallery-dots">
              {photos.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={
                    'card-gallery-dot' +
                    (i === photo ? ' active' : '')
                  }
                  onClick={() => setPhoto(i)}
                  aria-label={`Ver foto ${i + 1}`}
                  aria-pressed={i === photo}
                />
              ))}
            </div>

            <span className="card-gallery-counter">
              {photo + 1} / {photos.length}
            </span>
          </>
        )}
      </div>

      <div className="product-body">
        <span className="product-category">{p.category}</span>

        <Link
          className="product-name"
          href={'/producto/' + p.slug}
        >
          {p.name}
        </Link>

        <small className="muted">Precio por unidad</small>

        <div className="product-price">
          {currency(p.prices['1'])}
        </div>

        <div className="muted small">
          Ver precios mayoristas en el detalle
        </div>

        <div className="card-actions">
          <Link
            className="btn outline"
            href={'/producto/' + p.slug}
          >
            Ver detalle
          </Link>

          <button
            className="btn icon-add"
            onClick={() => add(p, 1)}
            title="Agregar una unidad"
            aria-label={`Agregar ${p.name}`}
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
