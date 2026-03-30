import { Logo, GenerationRequest } from '@/types';

const RECRAFT_API_KEY = process.env.RECRAFT_API_KEY || '';
const RECRAFT_API_URL = 'https://api.recraft.ai/v1';

interface RecraftLogoResponse {
  image_url: string;
  rev: string;
}

export async function generateLogos(request: GenerationRequest): Promise<Logo[]> {
  const { brandName, industry, style } = request;

  // For MVP, we'll simulate logo generation since we don't have a real API key
  // In production, this would call the actual Recraft API
  
  if (!RECRAFT_API_KEY) {
    // Demo mode: return placeholder logos
    return generateDemoLogos(brandName, style);
  }

  try {
    const prompt = `Professional logo for ${brandName}, ${industry} industry, ${style} style, vector style, clean design, minimalist`;

    const response = await fetch(`${RECRAFT_API_URL}/images/generations`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RECRAFT_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'recraft-20b',
        prompt,
        style: 'vector',
        n: 4,
        size: '1024x1024',
      }),
    });

    if (!response.ok) {
      throw new Error(`Recraft API error: ${response.status}`);
    }

    const data = await response.json();
    
    return data.data.map((item: RecraftLogoResponse, index: number) => ({
      id: `logo-${Date.now()}-${index}`,
      imageUrl: item.image_url,
      style,
      prompt,
    }));
  } catch (error) {
    console.error('Logo generation error:', error);
    // Fallback to demo mode
    return generateDemoLogos(brandName, style);
  }
}

function generateDemoLogos(brandName: string, style: string): Logo[] {
  // Generate SVG placeholder logos for demo purposes
  const colors = ['#6366F1', '#F59E0B', '#10B981', '#EF4444'];
  const icons = ['⬡', '◎', '⬢', '◈'];
  
  return Array.from({ length: 4 }, (_, i) => ({
    id: `demo-${Date.now()}-${i}`,
    imageUrl: generateSvgPlaceholder(brandName, colors[i], icons[i], style),
    style,
    prompt: `${style} style logo for ${brandName}`,
  }));
}

function generateSvgPlaceholder(
  brandName: string,
  color: string,
  icon: string,
  style: string
): string {
  // Create a simple SVG logo placeholder
  const svg = `
    <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" fill="#0F172A"/>
      <g transform="translate(256, 200)">
        <text x="0" y="0" font-size="120" text-anchor="middle" fill="${color}">${icon}</text>
      </g>
      <text x="256" y="380" font-size="48" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">${brandName}</text>
      <text x="256" y="430" font-size="24" text-anchor="middle" fill="#94A3B8" font-family="Arial, sans-serif" text-transform="uppercase">${style}</text>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export function addWatermark(imageUrl: string): string {
  // For demo, just return the original URL
  // In production, this would overlay a watermark
  return imageUrl;
}

export async function downloadHighRes(
  imageUrl: string,
  brandName: string
): Promise<Blob> {
  // In production, this would download and process the image
  const response = await fetch(imageUrl);
  return response.blob();
}
