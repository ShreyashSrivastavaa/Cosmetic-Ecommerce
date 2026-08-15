export interface QuizQuestion {
  id: string;
  title: string;
  subtitle: string;
  options: {
    label: string;
    description: string;
    value: string;
    icon: string;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'skinType',
    title: 'How does your skin feel 1 hour after cleansing?',
    subtitle: 'Select the option that best matches your bare skin condition.',
    options: [
      { label: 'Oily & Shiny', description: 'Excess oil across T-zone and cheeks.', value: 'Oily', icon: 'Sparkles' },
      { label: 'Tight & Dry', description: 'Feels parched, flakey, or uncomfortable.', value: 'Dry', icon: 'Droplets' },
      { label: 'Combination', description: 'Oily T-zone but normal or dry cheeks.', value: 'Combination', icon: 'Layers' },
      { label: 'Sensitive & Red', description: 'Easily irritated or prone to redness.', value: 'Sensitive', icon: 'ShieldAlert' }
    ]
  },
  {
    id: 'concern',
    title: 'What is your primary skincare goal or concern?',
    subtitle: 'We will target key active botanical ingredients to address this.',
    options: [
      { label: 'Anti-Aging & Firmness', description: 'Smooth fine lines, boost collagen and elasticity.', value: 'Anti-aging', icon: 'Hourglass' },
      { label: 'Deep Hydration', description: 'Restore moisture barrier and quench dryness.', value: 'Hydration', icon: 'Droplet' },
      { label: 'Brightening & Even Tone', description: 'Fade dark spots, hyperpigmentation & dullness.', value: 'Brightening', icon: 'Sun' },
      { label: 'Acne & Pore Refining', description: 'Clear breakouts and reduce visible pore size.', value: 'Acne', icon: 'Target' }
    ]
  },
  {
    id: 'finish',
    title: 'What finish do you prefer for your daily complexion?',
    subtitle: 'Choose your desired glow aesthetic.',
    options: [
      { label: 'Dewy Glass Skin', description: 'Luminous, high-shine radiant finish.', value: 'dewy', icon: 'Sun' },
      { label: 'Velvet Satin-Matte', description: 'Natural soft-focus finish with zero shine.', value: 'matte', icon: 'Feather' },
      { label: 'Natural Bare Skin', description: 'Minimalist weightless feel with natural radiance.', value: 'natural', icon: 'Smile' }
    ]
  }
];
