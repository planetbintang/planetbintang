# Email Analytics Dashboard

Interactive, responsive email-performance dashboard for the `planetbintang/.L` static site.

## Menu
- **Overview** — KPI summary, Campaign Comparison, Geographic Distribution, recent campaigns.
- **Delivery** — delivered volume, delivery rate, campaign delivery comparison.
- **Opens** — estimated opens and weighted open rate.
- **Clicks** — estimated clicks, CTR, and click-to-open estimate.
- **Bounces** — estimated bounce volume/rate and campaign health review.
- **Unsubscribes** — estimated unsubscribe volume and rate.
- **Geography** — sent volume by recipient region.

## Functions
- Period selector: Last 7 Days, Last 30 Days, Last 90 Days, Last 12 Months.
- Add Campaign: adds a campaign row and refreshes all metrics.
- Export CSV: downloads campaign-level report for spreadsheet tools.
- Reset demo: restores the original sample dataset.
- Responsive navigation and chart redraw on resize.
- Local persistence using `localStorage` key `pb-email-analytics-v1`.

## File integration
- HTML, CSS, and JavaScript are bundled in `email-analytics.html`.
- Relative navigation uses `./` links so this page can be opened from the `.L` folder.
- Pair page: [Email Analytics Dashboard](./email-analytics.html).
- Existing menu index: [Report & Analytics Settings](./README.md).

## Data and production integration
The included dataset is illustrative demo data, not live email-provider reporting. Delivery, open, click, bounce, and unsubscribe figures are computed from the sample campaign records. Data added in the browser persists only in that browser/device.

For production, replace the seed/load layer with a secured backend endpoint connected to an email service provider (ESP). Keep API credentials on the server; never place provider secrets in this static HTML. Use server-side authorization and validate campaign data before accepting writes.

## Publish
Commit this folder on branch `io`. Configure GitHub Pages for the repository's `io` branch and the appropriate folder (repository root if Pages serves the root; otherwise configure the site's existing publishing folder). The page URL follows the repository's GitHub Pages base URL plus `/.L/email-analytics.html`.
