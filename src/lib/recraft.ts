import { Logo, GenerationRequest } from '@/types';

// Generate a deterministic color from string
function stringToColor(str: string): string {
  const colors = [
    '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981',
    '#3B82F6', '#EF4444', '#14B8A6', '#F97316', '#84CC16',
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

// Icons mapped by industry
const industryIcons: Record<string, string[]> = {
  technology: ['⚡', '💻', '🔷', '◈'],
  restaurant: ['🍔', '☕', '🍕', '🍜'],
  fashion: ['👗', '💎', '👠', '✨'],
  ecommerce: ['🛒', '📦', '🏷️', '💳'],
  education: ['📚', '🎓', '✏️', '📖'],
  healthcare: ['⚕️', '💊', '❤️', '🩺'],
  finance: ['💰', '📈', '💎', '🏦'],
  gaming: ['🎮', '🕹️', '👾', '🎲'],
  music: ['🎵', '🎸', '🎧', '🎤'],
  sports: ['⚽', '🏆', '🎾', '⚾'],
  travel: ['✈️', '🌍', '🗺️', '🏖️'],
  beauty: ['💄', '💅', '✨', '🌸'],
};

// Fallback icons
const defaultIcons = ['◈', '⬡', '◎', '◆'];

// Icons mapped by style
const styleIcons: Record<string, string[]> = {
  minimal: ['○', '□', '△', '◇'],
  modern: ['◉', '▣', '▲', '◆'],
  classic: ['⬟', '⬡', '◎', '◈'],
  playful: ['★', '♥', '♦', '♣'],
  luxury: ['✦', '❖', '✿', '❂'],
  bold: ['■', '●', '▲', '◆'],
};

// Style modifiers
const styleModifiers: Record<string, { shape: string; stroke: string; fill: string }> = {
  minimal: {
    shape: 'none',
    stroke: '#FFFFFF',
    fill: 'solid',
  },
  modern: {
    shape: 'gradient',
    stroke: '#FFFFFF',
    fill: 'gradient',
  },
  classic: {
    shape: 'bordered',
    stroke: '#FFFFFF',
    fill: 'solid',
  },
  playful: {
    shape: 'rounded',
    stroke: '#FFFFFF',
    fill: 'gradient',
  },
  luxury: {
    shape: 'diamond',
    stroke: '#F59E0B',
    fill: 'gradient',
  },
  bold: {
    shape: 'solid',
    stroke: '#FFFFFF',
    fill: 'solid',
  },
};

function generateSvgLogo(brandName: string, industry: string, style: string, index: number, seed: number): string {
  const primaryColor = stringToColor(brandName + seed);
  const secondaryColor = stringToColor(brandName + seed + 1);
  const bgColor = '#1E293B';
  
  // Get icons based on industry
  const industryIconList = industryIcons[industry] || defaultIcons;
  // Get icons based on style
  const styleIconList = styleIcons[style] || styleIcons.modern;
  
  // Combine and pick icons
  const icon = industryIconList[index % industryIconList.length];
  const styleIcon = styleIconList[index % styleIconList.length];
  
  const modifier = styleModifiers[style] || styleModifiers.modern;
  
  // Build SVG based on style
  let shapeSvg = '';
  let iconSvg = '';
  
  if (modifier.shape === 'gradient') {
    // Gradient background shape
    const gradientId = `grad${seed}`;
    shapeSvg = `
    <defs>
      <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${secondaryColor};stop-opacity:1" />
      </linearGradient>
    </defs>
    <circle cx="256" cy="200" r="100" fill="url(#${gradientId})"/>
    <circle cx="256" cy="200" r="80" fill="${bgColor}" opacity="0.2"/>
    <circle cx="256" cy="200" r="60" fill="url(#${gradientId})"/>`;
  } else if (modifier.shape === 'bordered') {
    // Bordered shape
    shapeSvg = `
    <rect x="156" y="100" width="200" height="200" rx="20" fill="${primaryColor}" stroke="${modifier.stroke}" stroke-width="4"/>
    <rect x="176" y="120" width="160" height="160" rx="15" fill="${bgColor}" opacity="0.3"/>`;
  } else if (modifier.shape === 'diamond') {
    // Diamond shape
    const diamondGradientId = `diam${seed}`;
    shapeSvg = `
    <defs>
      <linearGradient id="${diamondGradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${modifier.stroke};stop-opacity:1" />
      </linearGradient>
    </defs>
    <polygon points="256,80 376,200 256,320 136,200" fill="url(#${diamondGradientId})"/>`;
  } else if (modifier.shape === 'rounded') {
    // Rounded pill shape
    shapeSvg = `
    <rect x="126" y="120" width="260" height="160" rx="80" fill="${primaryColor}"/>
    <circle cx="166" cy="200" r="40" fill="${secondaryColor}"/>`;
  } else if (modifier.shape === 'solid') {
    // Solid circle
    shapeSvg = `
    <circle cx="256" cy="200" r="110" fill="${primaryColor}"/>
    <circle cx="256" cy="200" r="70" fill="${secondaryColor}"/>`;
  } else {
    // Default (minimal) - just a border
    shapeSvg = `
    <circle cx="256" cy="200" r="100" fill="none" stroke="${primaryColor}" stroke-width="6"/>
    <circle cx="256" cy="200" r="70" fill="none" stroke="${secondaryColor}" stroke-width="4"/>`;
  }
  
  // Icon based on style (emoji or geometric)
  if (style === 'playful' || style === 'luxury') {
    iconSvg = `<text x="256" y="225" font-size="60" text-anchor="middle" fill="white" font-family="Arial">${icon}</text>`;
  } else {
    iconSvg = `<text x="256" y="225" font-size="70" text-anchor="middle" fill="white" font-family="Arial">${styleIcon}</text>`;
  }

  const svg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="${bgColor}"/>
  <g transform="translate(0, 10)">
    ${shapeSvg}
    ${iconSvg}
  </g>
  <text x="256" y="400" font-size="42" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">${brandName}</text>
  <text x="256" y="440" font-size="22" text-anchor="middle" fill="#94A3B8" font-family="Arial, sans-serif">${style} • ${industry}</text>
</svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export async function generateLogos(request: GenerationRequest): Promise<Logo[]> {
  const { brandName, industry, style } = request;
  const seed = Math.floor(Math.random() * 1000000);

  // Generate 4 different logo variations using different combinations
  const variations = [
    { index: 0, seedMod: 0 },
    { index: 1, seedMod: 100 },
    { index: 2, seedMod: 200 },
    { index: 3, seedMod: 300 },
  ];

  return variations.map(({ index, seedMod }) => ({
    id: `logo-${Date.now()}-${index}`,
    imageUrl: generateSvgLogo(brandName, industry, style, index, seed + seedMod),
    style,
    prompt: `${style} logo for ${brandName} (${industry})`,
  }));
}

export function addWatermark(imageUrl: string): string {
  return imageUrl;
}

export async function downloadHighRes(
  imageUrl: string,
  brandName: string
): Promise<Blob> {
  const response = await fetch(imageUrl);
  return response.blob();
}

export async function checkServiceHealth(): Promise<boolean> {
  return true;
}
