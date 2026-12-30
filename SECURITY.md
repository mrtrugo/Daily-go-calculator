# Security Policy

## Supported versions
Security fixes are provided for the latest version on the default branch.

## Reporting a vulnerability
Please do not publish exploitable details in a public issue. Contact the repository owner privately through GitHub's Security Advisories feature. Include affected files, impact, reproduction steps and a suggested mitigation where possible.

## Security notes
Daily Go is a static client-side app. It does not include authentication or a server. `localStorage` is not encrypted by this app and is accessible to scripts executing in the same origin. Do not store sensitive health information. Treat imported backups as untrusted input.
