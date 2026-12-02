# Kheti Diary — Farming Blog Demo

A responsive, Hindi-first static blog prototype for farmers and people interested in agriculture, built with HTML, CSS and vanilla JavaScript.

## Features
- Farming-focused homepage and sample articles
- Categories for crops, soil and fertilizer, irrigation, and farmer information
- Topic filters and live search
- Hindi article detail pages with general farming education
- Browser-local article editor (create, edit, delete, reset)
- Browser-local newsletter signup demonstration
- No build step or third-party runtime dependency

## Run locally
Open `index.html` in a browser, or serve this folder with any static file server. For example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demo limitations
The editor and newsletter form use `localStorage`. Data is limited to the current browser profile and device, can be edited by the visitor, and is not sent to a server. The editor has no authentication and must not be treated as a secure admin panel. Newsletter addresses are not emailed or uploaded. If this browser already has older demo stories saved, use the editor's reset option to load the farming sample set.

Farming information is general and should be checked against local conditions and current guidance from the agriculture department or a qualified local expert.

## Production work still required
- Choose and implement a backend/API and persistent database
- Add authenticated, role-based admin access and server-side validation
- Store secrets only in server-side environment configuration
- Connect a consent-compliant email/newsletter provider
- Add automated tests, accessibility review, and security review
- Configure production domain/hosting and verify deployment

## Static hosting
A GitHub Pages workflow is included. Enable Pages in repository settings and select **GitHub Actions** as the deployment source. The workflow publishes the repository's static files; it does not provide a backend, database, or secure admin.
