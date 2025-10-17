# Fluffin Video Setup Instructions

## How to Add Videos for Each Language

The Fluffin landing page supports different video content for each language (English, Spanish, Russian).

### Step 1: Upload Your Videos
Upload your video files to a hosting service (YouTube, Vimeo, or direct hosting).

### Step 2: Add Video URLs
Edit the file: `/app/frontend/src/translations.js`

Find the `videoURLs` object and add your video URLs:

```javascript
export const videoURLs = {
  en: 'https://your-video-host.com/english-video.mp4', // English video URL
  es: 'https://your-video-host.com/spanish-video.mp4', // Spanish video URL
  ru: 'https://your-video-host.com/russian-video.mp4'  // Russian video URL
};
```

### Step 3: Supported Video Formats
- MP4 (recommended)
- WebM
- OGG

### Video Placement
The video appears in the "Full-Service Agency" section (About section) of the landing page. It automatically changes when users switch languages using the language selector in the header.

### Example
```javascript
export const videoURLs = {
  en: 'https://example.com/fluffin-english.mp4',
  es: 'https://example.com/fluffin-spanish.mp4',
  ru: 'https://example.com/fluffin-russian.mp4'
};
```

### Notes
- Videos should be optimized for web (compressed, reasonable file size)
- Recommended resolution: 1920x1080 or 1280x720
- If a video URL is empty, a placeholder with play button icon will be shown
- The video player includes native HTML5 controls (play, pause, volume, etc.)

## Updating Other Content

All text content can be updated in `/app/frontend/src/translations.js`. Each language has its own complete translation object with all page content.
