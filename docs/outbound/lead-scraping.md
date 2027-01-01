# Lead scraping workflow (Fractional CFO / accounting directories)

Public directories in this first pass:

- `https://usfractionalcfo.com/members-sitemap.xml` - 50 fractional CFO, controller and accountant member profiles.
- `https://www.digitalreference.co/directory/fractional-executive/finance` (+ `/united-states`, `/united-kingdom`, `/canada`) - 16 fractional finance executive profiles.
- `https://rlz.io` - Realize, a paid community for accounting firm leaders. Not a directory; join to reach it.
- `https://thefractioncollective.com` - agency ownership-transition consultancy, not a fractional CFO list. Not a lead source.

## Run it

```bash
node scripts/scrape-leads.mjs        # writes data/leads/fractional-cfo-leads.json and .csv
node scripts/build-seatable-rows.mjs # writes data/leads/seatable-rows.json
node scripts/serve-rows.mjs          # serves rows on :3211 for the SeaTable MCP insert
# then, in the agent runtime: fetch http://localhost:3211/ and call tools.seatable.append_rows({ table: 'Leads', rows })
```

`data/` is gitignored, so scraped lead data stays local.

## Fit score (0-100)

| Signal | Points |
|---|---|
| Owner/leader title (Founder, CEO, Owner, Managing Partner, Principal) | +25 |
| Firm/team signals in title, company or bio | +15 |
| 20+ years experience (+10) or 10+ years (+5) | +10 |
| Mentions AI, automation or software | +10 |
| Publishes pricing ($ / £ / per month / retainer) | +10 |
| Serves professional services or high-value industries | +10 |
| Accepting new clients | +5 |
| Has a firm name | +5 |
| Location published | +5 |

Tiers: **A** >= 65, **B** >= 45, **C** below 45.

## SeaTable

Table `Leads` (base connected through the SeaTable MCP) columns:
`Primary Contact Name`, `Client Name`, `Company Name`, `Contact Email`, `Email`,
`Acquisition Source` (`<source> | fit <tier> (<score>) | <profile url>`),
`Industry` (title | industries), `Company Size` (Boutique firm est. / Solo practitioner est.),
`Date Added`, `Status` (`new · fit <tier> (<score>)`).

## Limits

- The directories publish no email addresses. Emails have to come from each profile's own website/LinkedIn.
- Positional fit is a heuristic. Check the profile before an email.
- Re-run after adding a new directory: add a scraper function in `scripts/scrape-leads.mjs`.
