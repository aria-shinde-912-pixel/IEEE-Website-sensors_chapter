import {
  Wrench,
  Mic,
  Users2,
  Trophy,
  FlaskConical,
  GraduationCap,
} from 'lucide-react';
import type { ScGalleryItem } from './types';

/**
 * No chapter photographs exist yet for this section. Each tile below is an
 * illustrative color-block placeholder labeled by category — replace with
 * real chapter photography once available. No existing site assets are
 * reused or overwritten here.
 */
export const SC_GALLERY_ITEMS: ScGalleryItem[] = [
  {
    id: 'sc-gal-1',
    category: 'Workshops',
    caption: 'Illustrative placeholder — workshop photography to be added',
    gradientFrom: '#0B6B4F',
    gradientTo: '#00629B',
    icon: Wrench,
    placeholder: true,
  },
  {
    id: 'sc-gal-2',
    category: 'Talks',
    caption: 'Illustrative placeholder — guest talk photography to be added',
    gradientFrom: '#00629B',
    gradientTo: '#002855',
    icon: Mic,
    placeholder: true,
  },
  {
    id: 'sc-gal-3',
    category: 'Gatherings',
    caption: 'Illustrative placeholder — chapter gathering photography to be added',
    gradientFrom: '#17A673',
    gradientTo: '#0B6B4F',
    icon: Users2,
    placeholder: true,
  },
  {
    id: 'sc-gal-4',
    category: 'Competitions',
    caption: 'Illustrative placeholder — competition photography to be added',
    gradientFrom: '#002855',
    gradientTo: '#0B6B4F',
    icon: Trophy,
    placeholder: true,
  },
  {
    id: 'sc-gal-5',
    category: 'Projects',
    caption: 'Illustrative placeholder — project showcase photography to be added',
    gradientFrom: '#0B6B4F',
    gradientTo: '#17A673',
    icon: FlaskConical,
    placeholder: true,
  },
  {
    id: 'sc-gal-6',
    category: 'Training',
    caption: 'Illustrative placeholder — training session photography to be added',
    gradientFrom: '#00629B',
    gradientTo: '#17A673',
    icon: GraduationCap,
    placeholder: true,
  },
];
