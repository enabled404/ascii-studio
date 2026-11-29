# Security Policy

ASCII Studio is engineered with a **100% client-side privacy architecture** for the web studio and strict input/network isolation for the optional remote Model Context Protocol (MCP) serverless endpoint.

## Security Architecture

### Web Studio (`https://asciipro.vercel.app`)
- **Zero Server Media Uploads**: Images, videos, webcam feeds, and audio tracks stay strictly in local browser RAM. Nothing is uploaded, stored, or logged remotely.
- **Strict Content Security Policy (CSP)**: Enforces `script-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`, `form-action 'self'`, and `upgrade-insecure-requests`.
- **Transport & Isolation Headers**: Serves `Strict-Transport-Security` (HSTS preload), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Cross-Origin-Resource-Policy`, `Referrer-Policy: strict-origin-when-cross-origin`, and scoped `Permissions-Policy`.
- **Safe Share Links & Exporters**: URL hash presets and imported `.json` preset packs strip prototype-pollution keys (`__proto__`, `constructor`, `prototype`) and validate CSS color literals before rendering or exporting HTML, SVG, or React code. ZIP archives sanitize entry filenames against Zip-Slip traversal.

### Remote MCP Serverless Endpoint (`/api/mcp`)
- **No Local Filesystem Reads**: Remote serverless calls disable local file path access (`allowLocalFiles: false`); only `data:image/` URIs and validated public HTTP(S) URLs are accepted.
- **SSRF & Redirect Protection**: Remote image URLs undergo DNS resolution and block loopback, RFC1918 private networks, link-local / cloud metadata ranges (`169.254.0.0/16`, `fe80::/10`), CGNAT, and internal hostnames across all redirect hops.
- **Resource & Decompression Guards**: Enforces request size limits (6 MB), image download limits (5 MB), PNG/BMP dimension caps (4096×4096 / 8M px), `zlib` inflated output caps (32 MB), slug allowlisting against path traversal, and per-IP rate limiting.

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `3.2.x` | Yes |
| `< 3.2` | Please upgrade to the latest release |

## Reporting a Vulnerability

Please **do not** open public GitHub issues for suspected security vulnerabilities.

Instead, report vulnerabilities privately via **GitHub Security Advisories**:
1. Open the [Security Advisories](https://github.com/enabled404/ascii-studio/security/advisories/new) page for `enabled404/ascii-studio`.
2. Include a clear description of the issue, reproduction steps or proof of concept, and potential impact.

Maintainer **Saad Khalid (`@enabled404` / `@saadkhalidhere`)** will acknowledge reports promptly and coordinate a fix and disclosure timeline.
