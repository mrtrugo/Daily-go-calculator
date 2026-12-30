# Daily Go Calculator

A blue-and-white, mobile-first, offline-friendly daily wellness journal. This open-source edition focuses on meal notes, hydration and everyday movement.

> **Health & age-safety note:** Daily Go intentionally does not calculate calorie targets, BMI, BMR, TDEE, macro targets, weight-loss plans or weight progress. It is a general journaling tool, not medical advice.

## Features
- No account, login, server database or analytics
- First-launch terms and privacy notice
- Searchable Indian food catalogue (80+ entries)
- Meal-wise journal and custom food notes
- Hydration check-ins and activity notes
- 14-day local journal history
- JSON backup, validated restore and reset confirmation
- Offline caching through a service worker
- Responsive blue-and-white interface

## Run locally
You can open `index.html` directly for basic use. For service-worker/offline support, serve the folder from a local HTTP server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Privacy and security
- Data is stored in browser `localStorage`; there is no remote data transfer by the app.
- Browser storage is **not encrypted by this app**. Anyone with access to the browser profile may be able to inspect it. Do not store sensitive health information.
- Content is rendered as text, not trusted HTML. Imported JSON is size- and shape-validated.
- A restrictive Content Security Policy is included in `index.html`.
- No external runtime dependencies, API keys or build step.

## Screenshots
Add screenshots here after capturing the app on desktop and mobile.

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately using the process in [SECURITY.md](SECURITY.md).

## License
MIT — see [LICENSE](LICENSE).
