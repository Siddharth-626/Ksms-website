import { SectionHeading } from '@/components/common/SectionHeading';
import { SectionShell } from '@/components/common/SectionShell';
import { galleryItems } from '@/data/gallery';

export function GallerySection() {
  return (
    <SectionShell>
      <SectionHeading title="Campus Gallery" kicker="School Life" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item) => (
          <div key={item} className="group relative h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 p-4 transition hover:-translate-y-1 hover:shadow-soft">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition group-hover:opacity-100" />
            <p className="relative text-sm font-semibold text-ksms-deep">{item}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
