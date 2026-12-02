import { content } from '../data/content';

export default function Gallery() {
  if (content.photos.length === 0) return null;
  return <section className="mt-9 text-left">
    <h3 className="mb-2 text-center font-display text-2xl text-wine">{content.galleryHeading}</h3>
    <p className="mb-5 text-center text-xs text-wine/60">{content.galleryCaption}</p>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {content.photos.map((src, index) => <figure key={src} className="overflow-hidden rounded-2xl border border-white/80 bg-white/60 p-1.5 shadow-md">
        <img src={src} alt={`${content.photoAltPrefix} ${index + 1}`} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
      </figure>)}
    </div>
  </section>;
}
