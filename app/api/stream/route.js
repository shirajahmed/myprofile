import { NextResponse } from 'next/server';

const sanitizeToken = (val, fallback = "item") => {
  const cleaned = String(val || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);
  return cleaned || fallback;
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const platform = sanitizeToken(searchParams.get('platform'), 'youtube');
    const rawId = searchParams.get('id');
    const id = sanitizeToken(rawId, '');
    const quality = sanitizeToken(searchParams.get('quality'), '720');

    if (!id) {
      return NextResponse.json({ error: "Valid video ID is required" }, { status: 400 });
    }

    const mockFileContent = generateMockFile(platform, quality);
    
    const headers = new Headers();
    headers.set('Content-Type', getContentType(quality));
    headers.set('Content-Disposition', `attachment; filename="${getFileName(platform, id, quality)}"`);
    headers.set('Content-Length', mockFileContent.length.toString());

    return new NextResponse(mockFileContent, { headers });

  } catch (error) {
    console.error('Stream API Error:', error);
    return NextResponse.json(
      { error: "Failed to stream content" },
      { status: 500 }
    );
  }
}

function generateMockFile(platform, quality) {
  // Generate a small mock file for demo
  const mockContent = `Mock ${platform} file - Quality: ${quality}\nGenerated at: ${new Date().toISOString()}`;
  return new TextEncoder().encode(mockContent);
}

function getContentType(quality) {
  if (quality === 'audio' || quality.includes('mp3')) {
    return 'audio/mpeg';
  } else if (quality.includes('image') || quality.includes('jpg')) {
    return 'image/jpeg';
  } else {
    return 'video/mp4';
  }
}

function getFileName(platform, id, quality) {
  const timestamp = Date.now();
  
  if (quality === 'audio' || quality.includes('mp3')) {
    return `${platform}_${id}_audio_${timestamp}.mp3`;
  } else if (quality.includes('image') || quality.includes('jpg')) {
    return `${platform}_${id}_image_${timestamp}.jpg`;
  } else {
    return `${platform}_${id}_${quality}_${timestamp}.mp4`;
  }
}

// Alternative implementation using actual download services
export async function POST(request) {
  try {
    const { url, format } = await request.json();
    
    // This would integrate with actual download services like:
    // - yt-dlp for YouTube
    // - Instagram Basic Display API for Instagram
    // - Facebook Graph API for Facebook
    // - TikTok API for TikTok
    // - Twitter API for Twitter
    
    // Example with yt-dlp (requires server-side installation):
    /*
    const { exec } = require('child_process');
    const ytDlpCommand = `yt-dlp -f "${format}" "${url}" --get-url`;
    
    return new Promise((resolve, reject) => {
      exec(ytDlpCommand, (error, stdout, stderr) => {
        if (error) {
          reject(new Error(`yt-dlp error: ${error.message}`));
          return;
        }
        
        const downloadUrl = stdout.trim();
        resolve(NextResponse.redirect(downloadUrl));
      });
    });
    */
    
    return NextResponse.json({ 
      message: "Download service not implemented in demo",
      note: "In production, this would use yt-dlp or similar tools"
    });
    
  } catch {
    return NextResponse.json(
      { error: "Download failed" },
      { status: 500 }
    );
  }
}
