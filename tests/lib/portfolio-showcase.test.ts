import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getPortfolioShowcases } from '@/lib/portfolio-showcase';

describe('personal portfolio showcase data', () => {
  it('keeps one canonical project order for navigation', () => {
    expect(getPortfolioShowcases('en').map(project => project.slug)).toEqual([
      'starlinker',
      'pileheads',
      'rightflow',
      'wakemyway',
      'cartshift-studio',
      'ensemblis',
      'faraggi-family',
    ]);
  });

  it('links the family tree to its page on this site and credits the archive', () => {
    for (const locale of ['en', 'he'] as const) {
      const project = getPortfolioShowcases(locale).find(item => item.slug === 'faraggi-family');
      expect(project?.liveUrl).toMatch(/\/faraggi-family$/);
      expect(project?.gallery.some(media => media.caption.includes('CC BY-NC-SA'))).toBe(true);
    }
    for (const file of ['app.js', 'data.js', 'land.js', 'style.css', 'og.jpg']) {
      expect(existsSync(join(process.cwd(), 'public/faraggi-family', file)), file).toBe(true);
    }
  });

  it('exposes complete proof metadata for every project', () => {
    for (const project of getPortfolioShowcases('en')) {
      expect(project.status).toBeTruthy();
      expect(project.role).toBeTruthy();
      expect(project.highlights).toHaveLength(3);
      expect(project.technologies.length).toBeGreaterThanOrEqual(5);
      expect(Number.isNaN(Date.parse(project.updatedAt))).toBe(false);
    }
  });


  it('gives each portfolio project a meaningful visual preview in both locales', () => {
    for (const locale of ['en', 'he'] as const) {
      for (const project of getPortfolioShowcases(locale)) {
        expect(project.hero?.src, project.slug).toBeTruthy();
        expect(project.hero?.alt.length, project.slug).toBeGreaterThan(20);
        expect(project.hero?.caption.length, project.slug).toBeGreaterThan(15);
      }
    }
  });

  it('labels conceptual artwork transparently instead of implying a product screenshot', () => {
    const ensemblis = getPortfolioShowcases('en').find(project => project.slug === 'ensemblis');
    expect(ensemblis?.hero?.src).toBe('/images/cv/portfolio/ensemblis-editorial.svg');
    expect(ensemblis?.hero?.alt).toContain('not a product screenshot');
  });

  it('exposes PILEHEADS as a playable project with honest playtest status and tabletop evidence', () => {
    const project = getPortfolioShowcases('en').find(item => item.slug === 'pileheads');
    expect(project?.status).toBe('Active playtest product');
    expect(project?.liveUrl).toBe('https://pileheads.com/play');
    expect(project?.repositoryUrl).toBe('https://github.com/CartShift/pileheads');
    expect(project?.hero?.src).toContain('pileheads-table.webp');
    expect(project?.gallery.some(media => media.src.endsWith('/pileheads-deck.webp'))).toBe(true);
    expect(project?.summary).toContain('58-card');
    expect(getPortfolioShowcases('he').find(item => item.slug === 'pileheads')?.summary).toContain('58');
  });

  it('serves every local portfolio media reference from the public directory', () => {
    for (const locale of ['en', 'he'] as const) {
      for (const project of getPortfolioShowcases(locale)) {
        for (const media of [project.hero, ...project.gallery]) {
          if (media?.src.startsWith('/')) expect(existsSync(join(process.cwd(), 'public', media.src.slice(1))), media.src).toBe(true);
        }
      }
    }
  });

  it('does not send recruiters to a private CartShift repository', () => {
    expect(getPortfolioShowcases('en').find(project => project.slug === 'cartshift-studio')?.repositoryUrl).toBeUndefined();
  });

  it('links Ensemblis to its site here and keeps its private beta explicit', () => {
    const ensemblis = getPortfolioShowcases('en').find(project => project.slug === 'ensemblis');
    expect(ensemblis?.status).toBe('Private beta');
    expect(ensemblis?.liveUrl).toMatch(/\/ensemblis$/);
  });
});
