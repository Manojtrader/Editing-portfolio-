export type ProjectCategory =
  | 'All'
  | 'Luxury & Product'
  | 'Real Estate'
  | 'Motion Graphics'
  | 'Brand & Fitness';

export interface VideoProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  duration: string;
  aspectRatio: '9:16' | '4:5';
  fps: string;
  craft: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Luxury & Product',
  'Real Estate',
  'Motion Graphics',
  'Brand & Fitness',
];

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'nagpal-jewellery',
    index: '01',
    title: "Nagpal's Jewellery",
    subtitle: 'Heritage Bridal Gold & Pearl Film',
    category: 'Luxury & Product',
    duration: '00:22',
    aspectRatio: '9:16',
    fps: '30 FPS',
    craft: 'Macro Framing · Warm Color Grade · Luxury Reveal',
    description:
      'Intimate bridal jewellery reel pairing rich crimson silk tones with slow, deliberate macro reveals of handcrafted gold necklaces, kadas, and heirloom rings.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_Explore_Practical_family_dinner_ideas_that_are_trending_right_now_across_Pinterest_boards_for_ideas_worth_saving_right_now-pin-_279b104f.mp4',
    posterSrc: '/assets/posters/nagpal-jewellery.jpg',
    featured: true,
  },
  {
    id: 'hublot-horology',
    index: '02',
    title: 'Hublot Big Bang Unico',
    subtitle: 'Black Magic Horology Showcase',
    category: 'Luxury & Product',
    duration: '00:15',
    aspectRatio: '4:5',
    fps: '30 FPS',
    craft: '3D Product Assembly · Atmospheric Audio · Precision Cuts',
    description:
      'Exploded mechanical dial assembly, crisp skeleton movement macro shots, and sleek dark-studio transitions built for luxury watch presentation.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_Aesthetic_old_money_style_looks_that_are_perfect_for_beginners_who_still_want_an_impressive_result_for_ideas_worth_saving_right_a6f9a1f5.mp4',
    posterSrc: '/assets/posters/hublot-horology.jpg',
    featured: true,
  },
  {
    id: 'luxury-estate-walkthrough',
    index: '03',
    title: 'Estate Walkthrough & 3D Titles',
    subtitle: 'Luxury Residence Sales Reel',
    category: 'Real Estate',
    duration: '00:59',
    aspectRatio: '9:16',
    fps: '30 FPS',
    craft: '3D Tracked Typography · Speed Ramps · Drone Integration',
    description:
      'Full-property real estate reel combining exterior 3D camera-tracked titles, rhythmic room-to-room transitions, aerial drone views, and clean presenter captions.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_Soul-soothing_daily_blessings_that_bring_color_comfort_and_meaning_today_for_calm_spiritual_moment-pin-id-774267360982731721_441e3d4a.mp4',
    posterSrc: '/assets/posters/luxury-estate-walkthrough.jpg',
    featured: true,
  },
  {
    id: 'gowra-greendale',
    index: '04',
    title: 'Gowra Greendale — Genome Valley',
    subtitle: 'Land Investment Motion Promo',
    category: 'Real Estate',
    duration: '00:50',
    aspectRatio: '9:16',
    fps: '24 FPS',
    craft: 'Mixed-Media Collage · Map Pin Tracking · Narrative Motion',
    description:
      'Editorial motion-graphics commercial blending ripped-paper transitions, growth charts, satellite location callouts, and clear real estate investment storytelling.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_Mood-lifting_mindset_reminders_for_people_who_love_beauty_with_easy_charm_for_modern_quote_boards-pin-id-608619337188161274_5c96583e.mp4',
    posterSrc: '/assets/posters/gowra-greendale.jpg',
  },
  {
    id: 'olympia-gym-club',
    index: '05',
    title: 'Olympia Gym Club',
    subtitle: 'Commercial Fitness Facility Tour',
    category: 'Brand & Fitness',
    duration: '00:20',
    aspectRatio: '9:16',
    fps: '24 FPS',
    craft: 'Beat-Synced Speed Ramps · Moody Grade · Spatial Pacing',
    description:
      'High-energy commercial gym walkthrough driven by tight beat-matched speed ramps, crisp steel-and-charcoal color grading, and bold architectural framing.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_70_Trending_Digital_Product_Ideas_for_2026-pin-id-1087197166295093526_4de9e679.mp4',
    posterSrc: '/assets/posters/olympia-gym.jpg',
  },
  {
    id: 'rolex-brand-narrative',
    index: '06',
    title: 'Rolex — Selling Status',
    subtitle: 'Luxury Brand Storytelling Edit',
    category: 'Luxury & Product',
    duration: '00:11',
    aspectRatio: '9:16',
    fps: '30 FPS',
    craft: 'Editorial Serif Motion · Depth Parallax · High-Contrast Grade',
    description:
      'Crisp luxury storytelling reel featuring layered depth cutouts, fluid typographic curves, and monochrome-to-gold visual contrast.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_Explore_Dreamy_self-care_Sunday_ideas_for_a_polished_look_people_will_notice_with_enough_variety_to_inspire_your_next_creative_fa979d0b.mp4',
    posterSrc: '/assets/posters/rolex-brand-story.jpg',
  },
  {
    id: 'cinema-craft-study',
    index: '07',
    title: 'Miracle Studios — Visual Craft',
    subtitle: 'Mixed-Media Editorial Motion Reel',
    category: 'Motion Graphics',
    duration: '00:15',
    aspectRatio: '9:16',
    fps: '30 FPS',
    craft: 'Collage Compositing · Dynamic Masks · Sound Design',
    description:
      'Avant-garde motion design piece exploring visual observation, monochrome cinema references, and seamless graphic scale shifts.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_11_Chic_rustic_wedding_sign_ideas_that_feel_fresh_elevated_and_surprisingly_easy_to_recreate_at_home_for_creators_who_love_poli_656a09cd.mp4',
    posterSrc: '/assets/posters/cinema-craft-study.jpg',
  },
  {
    id: 'skill-over-scroll',
    index: '08',
    title: 'Skill Over Scroll',
    subtitle: 'Kinetic Typography & UI Motion',
    category: 'Motion Graphics',
    duration: '00:16',
    aspectRatio: '9:16',
    fps: '30 FPS',
    craft: 'Cursor Keyframing · 3D Device Mockup · Tactile SFX',
    description:
      'Clean grid-based kinetic typography reel incorporating interactive selection frames, 3D smartphone motion, and precision sound effects.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_Natural_flower_field_vibes_with_charm_and_useful_ideas_for_beginners_for_natural_everyday_beauty-pin-id-971581319622974619_99e1a373.mp4',
    posterSrc: '/assets/posters/skill-over-scroll.jpg',
  },
  {
    id: 'structured-decisions',
    index: '09',
    title: '35,000 Decisions',
    subtitle: 'Data & Explainer Motion Graphics',
    category: 'Motion Graphics',
    duration: '00:18',
    aspectRatio: '9:16',
    fps: '30 FPS',
    craft: 'Animated Counters · Vector Charts · Swiss Grid',
    description:
      'Information-driven motion reel translating cognitive decision data into snappy bar animations, rolling counters, and crisp visual metaphors.',
    videoSrc:
      '/assets/aistudio/From_Klickpin.com-_Need_fresh_inspiration_Steal_these_cozy_beach_trip_ideas_youll_want_to_recreate_this_weekend_using_simple_ideas_you_can_actuall_75ef193c.mp4',
    posterSrc: '/assets/posters/structured-decisions.jpg',
  },
];
