import './stories/story.css';
import type { ComponentType } from 'react';
import type { PortfolioShowcaseProject } from '@/lib/portfolio-showcase';
import ContactBand from '../../portfolio-v5/ContactBand';
import V5Navigation from '../../portfolio-v5/V5Navigation';
import { translations } from '../../portfolio-v5/v5-copy';
import CartShiftStory from './stories/CartShiftStory';
import EnsemblisStory from './stories/EnsemblisStory';
import FamilyStory from './stories/FamilyStory';
import PileheadsStory from './stories/PileheadsStory';
import RightFlowStory from './stories/RightFlowStory';
import StarLinkerStory from './stories/StarLinkerStory';
import WakeMyWayStory from './stories/WakeMyWayStory';
import { storyFonts } from './stories/fonts';
import { NextStory, type StoryProps } from './stories/parts';

type Props = {
  project: PortfolioShowcaseProject;
  nextProject: PortfolioShowcaseProject | null;
  locale: string;
  email: string;
  /** Lets the same stories serve the legacy and the current portfolio routes. */
  projectBasePath?: string;
};

const stories: Record<string, ComponentType<StoryProps>> = {
  starlinker: StarLinkerStory,
  pileheads: PileheadsStory,
  rightflow: RightFlowStory,
  wakemyway: WakeMyWayStory,
  'cartshift-studio': CartShiftStory,
  ensemblis: EnsemblisStory,
  'faraggi-family': FamilyStory,
};

/** The frame around a case study. The story itself is different for every project, on purpose. */
export default function ProjectShowcase({ project, nextProject, locale, email, projectBasePath = `/${locale}/portfolio` }: Props) {
  const he = locale === 'he';
  const language = he ? 'he' : 'en';
  const Story = stories[project.slug];

  return (
    <main data-project={project.slug} dir={he ? 'rtl' : 'ltr'} className={`st ${storyFonts[project.slug] ?? ''}`}>
      <a className="yf-skip" href="#story">{translations[language].skip}</a>
      <V5Navigation locale={language} section="work" path={`/work/${project.slug}`} />
      <span id="story" tabIndex={-1} />
      <Story project={project} he={he} />
      {nextProject && <NextStory project={nextProject} he={he} basePath={projectBasePath} />}
      <div className="yf-page yf-page--embed" dir={he ? 'rtl' : 'ltr'}>
        <ContactBand locale={language} email={email} />
      </div>
    </main>
  );
}
