import type { Project } from '@/content/projects';
import { AdaptiveImage } from '@/components/ui/AdaptiveImage';
import { ArtworkPlaceholder } from '@/components/ui/ArtworkPlaceholder';

export function ProjectGallery({ project }: { project: Project }) {
  return (
    <div className="mt-12 space-y-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-panel">
        <AdaptiveImage
          src={project.cover}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 1180px"
          className="object-cover"
          fallback={
            <ArtworkPlaceholder
              label={project.title}
              accent={project.accent}
              className="absolute inset-0"
            />
          }
        />
      </div>
      {project.gallery.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {project.gallery.map((src, index) => (
            <div
              key={src}
              className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-panel"
            >
              <AdaptiveImage
                src={src}
                alt={`${project.title} — view ${index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
                fallback={
                  <ArtworkPlaceholder
                    label={`${project.title} 0${index + 1}`}
                    accent={project.accent}
                    className="absolute inset-0"
                  />
                }
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
