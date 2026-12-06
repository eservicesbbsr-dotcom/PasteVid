# PasteVid v2 — integrated frontend + backend

## What's included
- Responsive PasteVid web interface served by Express
- Frontend calls `POST /api/inspect`
- `GET /api/health` health check
- Direct media URL extension validation
- Helmet security headers and API rate limiting

## Run locally
Requires Node.js 20+.

```bash
npm install
npm start
```

Open `http://localhost:3000`. Health check: `http://localhost:3000/api/health`.

## Deploy on Render (free tier, if currently available)
1. Create a GitHub repository and upload all files in this folder.
2. In Render, create a **Web Service** and connect the repository.
3. Runtime: Node. Build command: `npm install`. Start command: `npm start`.
4. Deploy. Render supplies a public URL.
5. Test `/api/health`, then open the root URL.

Free-plan limits and availability can change. This app does not store uploaded media.

## Current capability and limitations
The backend validates the URL format only; it deliberately does not fetch arbitrary remote URLs or proxy media. The browser tries to play/download direct media links. Cross-origin policies, signed URLs, and host download settings can prevent this.

YouTube, Facebook, Instagram, X and TikTok URL extraction is not implemented. Integrate only official/authorized APIs and download flows. Do not bypass DRM, private content restrictions, authentication or access controls.
