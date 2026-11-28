# Job Autoapply — Public landing page

A small, static, responsive informational site for the privately maintained Job Autoapply workflow. **This is not the automation source code.** No cookies, external fonts, tracking pixels, analytics, API calls, application forms, or credentials are embedded.

## Pages

- `index.html` — landing page
- `privacy.html` — Google-account data and privacy disclosures
- `terms.html` — terms of use
- `styles.css`, `script.js`, `assets/favicon.svg` — styling, accessible mobile menu, favicon

## Deployment to GitHub Pages

Publish **only this folder's contents** to the root of a new, dedicated **public** GitHub repository, e.g. `job-autoapply-site` (not the private main code repository). In that repository, go to **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**, then Save. GitHub gives an address resembling `https://r-gluk.github.io/job-autoapply-site/` after deployment. This URL is illustrative, not a verified live website.

Use the exact live HTTPS URLs in Google OAuth Branding:
- Homepage: `<published-base>/`
- Privacy policy: `<published-base>/privacy.html`
- Terms: `<published-base>/terms.html`

Don't submit placeholder URLs to Google OAuth. If brand verification is required, Google may ask to prove domain ownership and to satisfy additional privacy-policy requirements. Publishing pages does not guarantee OAuth verification or fix an expired refresh token by itself.

## Personal-data publishing checklist

The public website intentionally publishes **no personal email address**. Its Contact links point to the dedicated public GitHub repository Issues page; verify those links after creating the repository. The Google Cloud developer contact email remains in Google Cloud settings and must not be added to the public files. Do not publish any actual CV, recruiter records, application Tracker exports, OAuth secrets, or source code from private repositories. The stated privacy practices must remain accurate if the workflow changes.

## Local preview

Open `index.html` directly, or run `python -m http.server 8000` in this directory and navigate to `http://localhost:8000`.