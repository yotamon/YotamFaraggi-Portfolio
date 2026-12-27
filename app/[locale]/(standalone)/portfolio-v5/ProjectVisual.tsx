import Image from 'next/image';
import type { PortfolioShowcaseProject, ShowcaseMedia } from '@/lib/portfolio-showcase';

type Props = { project: PortfolioShowcaseProject; sizes: string };

/** Extra product states shown beside the hero, by position in the project's gallery. */
const companionIndexes: Record<string, number[]> = {
  wakemyway: [1, 2],
  pileheads: [1],
};

/** A project's real screenshots, composed on a stage in that project's color. */
export default function ProjectVisual({ project, sizes }: Props) {
  const companions = (companionIndexes[project.slug] ?? [])
    .map(index => project.gallery[index])
    .filter((media): media is ShowcaseMedia => Boolean(media));

  return (
    <div className="yf-stage" data-stage={project.slug}>
      {project.hero && (
        <span className="yf-shot yf-shot--main">
          <Image src={project.hero.src} alt={project.hero.alt} fill sizes={sizes} />
        </span>
      )}
      {companions.map((media, index) => (
        <span className={`yf-shot yf-shot--extra-${index + 1}`} key={media.src}>
          <Image src={media.src} alt="" fill sizes="(max-width: 760px) 30vw, 16vw" />
        </span>
      ))}
    </div>
  );
}
