# Verification report

## Passed

- All 12 HTML pages: normalized main content, original page title and footer text match the uploaded source. All 153 original anchor text/destination pairs match, in order. Two additional functional anchors provide skip-to-content and selected-work scrolling.
- 190 relative local resource references resolve, with exact case-sensitive paths. No missing referenced files. All original PNG and MP4 media match the source archive's CRC-32 checksums.
- `node --check script.js` passed; shared CSS parsed with PostCSS.
- Chromium rendering: 72 page/viewport combinations (12 pages × 1920, 1440, 1024, 768, 390 and 320 px). All passed horizontal-overflow, one-H1, current-navigation and paused-video-controls checks after correcting a 320 px hero-panel sizing issue.
- Keyboard navigation, mobile menu open/close, Escape and focus return, link-triggered closing, scroll anchor, skip link, no-JavaScript fallback, reduced-motion rendering, and standard-motion reveal passed.
- Native H.264 playback and one-at-a-time pause behavior passed using an inline locally encoded sample from the original ClientFlow recording. FFprobe recognized all seven original MP4s and their durations.
- The three homepage screenshot resources decreased from 1,865,028 bytes to 119,670 bytes (93.6% smaller); seven preview posters total 204,650 bytes. Original files are kept for content preservation; the browser uses the optimized resources for initial display.

## Testing scope and limitations

The environment blocks normal HTTP and file-URL browser navigation. Chromium was therefore used to render and interact with the actual local HTML, CSS, JavaScript and inline copies of screenshot/poster assets. Local links were separately resolved against the filesystem. Full browser navigation over HTTP, deployed third-party destinations, mail/phone handlers, full playback of each original recording, real mobile devices, Firefox/Safari, and formal WCAG conformance were not verified. Original URLs remain unchanged, including all 16 unique external HTTPS links. This static site has no build step. The original MP4s were not recompressed, so the full archive remains large and a hosting provider may impose file size limits.
