import { Logo, GenerationRequest } from '@/types';

const POLLINATIONS_URL = 'https://image.pollinations.ai/prompt';

export async function generateLogos(request: GenerationRequest): Promise<Logo[]> {
  const { brandName, industry, style } = request;

  // Build logo-specific prompts
  const prompts = [
    `professional minimalist ${style} logo for ${brandName}, ${industry} business, clean vector design, transparent background, 2d`,
    `creative modern ${style} emblem for ${brandName} ${industry} brand, sleek design, flat colors`,
    `elegant simple ${style} icon for ${brandName} ${industry} company, minimalist style, geometric shape`,
    `unique ${style} symbol for ${brandName} ${industry} startup, contemporary design, trendy colors`,
  ];

  // Generate 4 logos in parallel
  const logoPromises = prompts.map((prompt, index) => 
    generateSingleLogo(prompt, brandName, style, index)
  );

  const logos = await Promise.all(logoPromises);
  return logos;
}

async function generateSingleLogo(
  prompt: string,
  brandName: string,
  style: string,
  index: number
): Promise<Logo> {
  const seed = Math.floor(Math.random() * 1000000) + index * 1000;
  
  // Build the Pollinations URL
  const encodedPrompt = encodeURIComponent(prompt);
  const imageUrl = `${POLLINATIONS_URL}/${encodedPrompt}?width=1024&height=1024&seed=${seed}&nologo=true`;

  return {
    id: `logo-${Date.now()}-${index}`,
    imageUrl,
    style,
    prompt,
  };
}

export function addWatermark(imageUrl: string): string {
  // Pollinations free tier may add a small watermark
  // For production, consider self-hosting or paid tier
  return imageUrl;
}

export async function downloadHighRes(
  imageUrl: string,
  brandName: string
): Promise<Blob> {
  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error('Failed to download image');
  }
  return response.blob();
}

// Check if Pollinations service is available
export async function checkServiceHealth(): Promise<boolean> {
  try {
    const testUrl = `${POLLINATIONS_URL}/test?width=256&height=256`;
    const response = await fetch(testUrl, { 
      method: 'HEAD',
      signal: AbortSignal.timeout(5000)
    });
    return response.ok;
  } catch {
    return false;
  }
}
