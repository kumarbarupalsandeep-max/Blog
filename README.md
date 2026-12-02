# Fieldnotes — Editorial Blog Demo

A responsive, static editorial blog prototype built with HTML, CSS and vanilla JavaScript.

## Features
- Responsive editorial homepage and story cards
- Topic filters and live search
- Sample article detail pages
- Browser-local story editor (create, edit, delete, reset)
- Browser-local newsletter signup demonstration
- No build step or third-party runtime dependency

## Run locally
Open `index.html` in a browser, or serve this folder with any static file server. For example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demo limitations
The editor and newsletter form use `localStorage`. Data is limited to the current browser profile and device, can be edited by the visitor, and is not sent to a server. The editor has no authentication and must not be treated as a secure admin panel. Newsletter addresses are not emailed or uploaded.

## Production work still required
- Choose and implement a backend/API and persistent database
- Add authenticated, role-based admin access and server-side validation
- Store secrets only in server-side environment configuration
- Connect a consent-compliant email/newsletter provider
- Add automated tests, accessibility review, and security review
- Configure production domain/hosting and verify deployment

## Static hosting
A GitHub Pages workflow is included. Enable Pages in repository settings and select **GitHub Actions** as the deployment source. The workflow publishes the repository's static files; it does not provide a backend, database, or secure admin.
