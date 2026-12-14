# Verification — client-focused portfolio review

Source: uploaded `03 portfolio.zip`. Date: 14 December 2026.

## Local checks
- 12 HTML pages; every page has one main and H1; IDs unique.
- All 242 local file and fragment references verified (includes image links, posters, scripts, styles, and video paths).
- 72 Chromium layout tests (12 pages × 320, 390, 768, 1024, 1440 and 1920 pixels): no horizontal overflow, no failed embedded screenshot loads, and no JavaScript console errors during rendering.
- Mobile navigation menu open and Escape dismiss tested. Email CTA verified to have a mailto destination and prefilled subject/body.
- `node --check script.js` passed.
- 14 authentic screenshots and seven posters created from the supplied original videos; images are WebP, and gallery images lazy-load.
- All 14 original/optimized MP4 files passed ffprobe and a one-second FFmpeg decode sample; all seven optimized case-study videos advanced playback in Chromium using local media embedded as data URLs. The Work page retains the original muted, looped, independent autoplay attributes and no single-video pause handler.
- Normal HTTP navigation was blocked by this environment. Layout rendering used locally embedded CSS, JS and images; media playback was tested independently. This is not an end-to-end deployed-site, physical-device, Safari or Firefox test.

## External destinations
All seven GitHub repository pages resolved to the expected repositories. The portfolio's GitHub links now use the standard repository browser URLs (without `.git`). Every Vercel hostname matches repository metadata or README. Direct opening of the seven Vercel deployments was blocked or unavailable to the web-checking tool, so uptime and backend flows were not confirmed.

| Project | Repository | Live destination | Cross-check |
|---|---|---|---|
| SyncSpace | https://github.com/maurya0607/SyncSpace-Axlero | https://sync-space-axlero.vercel.app/ | Repository deployment section |
| Forma-AI | https://github.com/chandrusm171-ux/Forma-AI | https://forma-ai-liart.vercel.app/ | Repository About |
| LMS | https://github.com/chandrusm171-ux/Learning-Management-System---LMS | https://learning-management-system-lms-neon.vercel.app/ | Repository About |
| Luma Studio | https://github.com/chandrusm171-ux/Appointment-Booking-System | https://appointment-booking-system-six-mu.vercel.app/ | README explicitly lists this URL; About lists a different five-alpha URL. Kept user's original README-backed URL pending browser confirmation. |
| ClientFlow | https://github.com/chandrusm171-ux/Client-Flow | https://client-flow-red.vercel.app/ | README / About |
| Ember & Olive | https://github.com/chandrusm171-ux/Ember-Olive-Restaurant- | https://ember-olive-restaurant-lake.vercel.app/ | README / About |
| Attendance | https://github.com/chandrusm171-ux/Attendance-Management-System | https://attendance-management-system-black-five.vercel.app/login/ | Repository About confirms hostname; preserved original login route |

## Content and remaining checks
Internship and education dates/descriptions preserved exactly as supplied; no certificates or independent evidence provided, so accuracy cannot be independently authenticated. No client outcomes, testimonials or quantitative metrics added. ClientFlow and Ember & Olive frontend-demo limitations retained. The new How I Work section describes a proposed client workflow rather than claims of past engagements. Confirm the seven deployed demos and the prefilled email opens in your configured email client after copying files. Original Work-page videos remain large by design; simultaneous autoplay is bandwidth-intensive.
