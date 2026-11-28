# Job Autoapply — Public landing page

A small, static, responsive informational site for the privately maintained Job Autoapply workflow. **This is not the automation source code.** No cookies, external fonts, tracking pixels, analytics, API calls, application forms, or credentials are embedded.

## Pages

- `index.html` — landing page
- `privacy.html` — Google-account data and privacy disclosures
- `terms.html` — terms of use
- `styles.css`, `script.js`, `assets/favicon.svg` — styling, accessible mobile menu, favicon

## Deployment to GitHub Pages

This repository is deployed from **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**. The website is static and does not need a custom deployment workflow.

Expected Pages URLs after successful deployment:
- Homepage: https://r-gluk.github.io/job-autoapply-site/
- Privacy Policy: https://r-gluk.github.io/job-autoapply-site/privacy.html
- Terms: https://r-gluk.github.io/job-autoapply-site/terms.html

Before using the URLs in Google OAuth Branding, verify that all three pages return HTTP 200. Enabling Pages or having committed HTML files alone is not proof of a live site. Public website pages do not restore an expired OAuth refresh token.

## Personal-data publishing checklist

The public website intentionally publishes **no personal email address**. Its Contact links point to the dedicated public GitHub repository Issues page; verify those links after creating the repository. The Google Cloud developer contact email remains in Google Cloud settings and must not be added to the public files. Do not publish any actual CV, recruiter records, application Tracker exports, OAuth secrets, or source code from private repositories. The stated privacy practices must remain accurate if the workflow changes.

## Local preview

Open `index.html` directly, or run `python -m http.server 8000` in this directory and navigate to `http://localhost:8000`.