# SECURITY AND BUG REMEDIATION REPORT

**Repository:** sunilkbishnoi/bishnoisunil  
**Branch:** `security-remediation`  
**Base:** `main` at `72cc31c88a0d67ede04e069074b3b863a79fca00`  
**Date:** 23 December 2026  
**Production deploy:** not performed  
**Host treated as current production:** Vercel  
**Follow-up:** independent review fixes and owner decisions applied on the same branch

This report covers all 47 findings from `SECURITY_AND_BUG_AUDIT_REPORT.md`. No certificates, courses, projects, internship claims, or contact details were invented. Where verified replacement content did not exist, the existing verified text was kept and the gap is recorded for the owner.

## Status summary

| Status | Count |
|---|---|
| Fixed | 35 |
| Requires Owner Action | 7 |
| Not Applicable | 5 |
| Pending / In Progress | 0 |
| **Total** | **47** |

## Finding status

| ID | Title | Status | What changed | Files |
|---|---|---|---|---|
| SEC-01 | Contact forms used GET | Fixed | Forms now use `method="post"`. Native submit can no longer put name, email, or message in the URL. The existing Webflow handler path is kept: forms still have no `action`, so Webflow JS continues to POST to the real Webflow form endpoint when JavaScript runs. A noscript note points to the existing email address. No fake form endpoint was added. | `contact.html`, `index.html`, `assets-global.website-files.com/js/site.js` |
| SEC-02 | Missing security headers | Fixed | Added repository Vercel header config for CSP, HSTS, XCTO, frame denial, Referrer-Policy, and Permissions-Policy. Live production headers are unchanged until the owner deploys this branch. | `vercel.json` |
| SEC-03 | Third-party CSS/JS without SRI | Fixed | Pages now load vendored local CSS, Webflow JS, and jQuery. jQuery keeps its matching SRI hash. | HTML pages, `assets-global.website-files.com/css/webflow.css`, `assets-global.website-files.com/js/webflow.js`, `assets-global.website-files.com/js/jquery-3.5.1.min.js` |
| SEC-04 | Local CSS/JS did not match loaded CDN files | Fixed | Vendored the CSS/JS bytes the pages previously loaded from the Webflow CDN, rewrote font URLs to local files, and pointed HTML at those local files. | `assets-global.website-files.com/css/webflow.css`, `assets-global.website-files.com/js/webflow.js`, HTML pages |
| SEC-05 | GitHub Pages HTTPS not enforced | Requires Owner Action | Repository cannot change Pages settings. See remaining-issues report. | none |
| SEC-06 | Privacy policy omitted processors | Fixed | Policy now describes contact-form fields, host/CDN request data, Webflow form handling, Vercel hosting, and possible Cloudflare processing. | `privacy-policy.html` |
| SEC-07 | Public PDF exposed phone number and scores | Fixed | Removed `Resume.pdf` from the repository and pointed the About resume link at the existing HTML resume. A replacement PDF, if wanted, needs owner-supplied content. | `assets-global.website-files.com/Resume.pdf` deleted, `about.html` |
| SEC-08 | Branches unprotected | Requires Owner Action | The owner approved branch protection, but this integration received HTTP 403 when reading or updating `main` protection. Protection was not enabled. | none |
| SEC-09 | Fonts/icons loaded from Webflow CDNs | Fixed | Downloaded the font and icon files referenced by the stylesheet and rewrote CSS URLs to local paths. | `assets-global.website-files.com/fonts/*`, `assets-global.website-files.com/css/webflow.css` |
| SEC-10 | `target="_blank"` without noopener | Fixed | External new-tab links now include `rel="noopener noreferrer"`. | HTML pages |
| SEC-11 | Wildcard CORS on live HTML | Requires Owner Action | `vercel.json` does not add ACAO. The live Vercel/Cloudflare response may still emit `Access-Control-Allow-Origin: *` until hosting behavior is confirmed after deploy. | `vercel.json` |
| SEC-12 | Dependabot disabled | Requires Owner Action | The owner approved Dependabot alerts and security updates, but this integration received HTTP 403 when enabling them. They were not enabled. | none |
| SEC-13 | SVG favicon declared as ICO | Fixed | Favicon links now use the local SVG with `type="image/svg+xml"`. Broken remote Webflow favicon URLs were removed. | HTML pages |
| SEC-14 | No form CAPTCHA or rate limit | Requires Owner Action | No first-party form backend or CAPTCHA credential exists. None was invented. | none |
| SEC-15 | Stale `data-wf-domain` | Fixed | Updated the attribute to `www.sunilbishnoi.in`, the current public hostname. | Webflow HTML pages |
| BUG-01 | Placeholder certificate/course/project cards | Fixed | Replaced placeholder cards with certificate, course, and project titles already present on the homepage. No new items were invented. | `certificate.html`, `course.html`, `project.html` |
| BUG-02 | Content hidden until Webflow JS runs | Fixed | Page wrapper starts visible. `visibility.css` forces key content to remain visible if interaction JS does not finish. Local no-JS browser check confirmed homepage and contact content remained visible. | HTML pages, `assets-global.website-files.com/css/visibility.css` |
| BUG-03 | Missing viewport tags | Fixed | Added viewport meta tags to the Webflow pages. Standalone pages already had them. | Webflow HTML pages |
| BUG-04 | Broken `/contact` and `contact.HTML` links | Fixed | Internal links now use `contact.html`. `/contact` still has no rewrite; pages no longer link to it. | HTML pages |
| BUG-05 | Missing course images | Fixed | The owner supplied generated illustrations for the two missing course cards. `course2.png` and `course3.png` were added and referenced from the homepage and Courses page. Course titles, dates, and descriptions were left unchanged. These images are decorative course artwork, not official certificates. | `index.html`, `course.html`, `assets-global.website-files.com/course2.png`, `assets-global.website-files.com/course3.png` |
| BUG-06 | Missing certificate fragment IDs | Fixed | Homepage certificate cards that pointed at missing `#CERTIFICATE2` / `#CERTIFICATE3` now link to `certificate.html`. Listing cards use real destinations or local certificate images. | `index.html`, `certificate.html` |
| BUG-07 | Invalid/nested HTML forms | Fixed | Removed unused Ecommerce cart markup that left an unclosed cart form. HTML validation no longer reports nested-form errors. | Webflow HTML pages |
| BUG-08 | Duplicate HTML IDs | Fixed | Listing cards now have unique IDs. Parser check of `id` attributes found no duplicates. | listing pages and remediated HTML |
| BUG-09 | Contact fields lacked labels | Fixed | Added visible labels for Name, Email, Subject, and Message. | `contact.html`, `index.html` |
| BUG-10 | Icon links and menu button lacked names | Fixed | Social links have `aria-label`. Menu button has `role="button"`, `aria-label`, and `aria-expanded`. | HTML pages, `site.js` |
| BUG-11 | Resume/About/home inconsistency | Fixed | The owner chose the existing IOCL Gujarat Refinery wording. The HTML resume internship entry now uses that wording. iSecurify-specific role text, dates, and bullets were removed rather than rewritten into new IOCL details. | `about.html`, `assets-global.website-files.com/resume.html` |
| BUG-12 | Home marked current on every page | Fixed | `aria-current="page"` is set only for the current page. | HTML pages |
| BUG-13 | Privacy/Terms titled as Home | Fixed | Titles are now `Privacy Policy - Sunil Bishnoi` and `Terms and Conditions - Sunil Bishnoi`. | `privacy-policy.html`, `terms.html` |
| BUG-14 | README did not match repo | Fixed | README now documents the static site, local server, Vercel hosting, and canonical URL. | `README.md` |
| BUG-15 | Broken remote favicon URLs | Fixed | Removed the 403 Webflow favicon/webclip URLs. | `index.html`, `privacy-policy.html`, `terms.html` |
| BUG-16 | Oversized images | Fixed | Compressed and, where needed, downscaled large PNG/JPEG assets. Files remain relatively large; further owner-directed compression is optional. | image files listed below |
| BUG-17 | photo.html full-size link | Fixed | Extracted the embedded portrait to `portrait.png` and linked the image and full-size URL to that file. Removed the data-URI fetch script. | `photo.html`, `assets-global.website-files.com/portrait.png` |
| BUG-18 | Unused publicly accessible files | Fixed | Removed the unused outdated PDF and unused original CSS/JS copies. `photo.html` remains public and is documented for the owner. | deleted unused files |
| BUG-19 | Inconsistent footers | Fixed | Footers now share one link set, including Courses, Projects, Privacy, Terms, and Resume. | Webflow HTML pages |
| BUG-20 | Stale GitHub Pages deployment | Requires Owner Action | The owner kept Vercel as production and asked that GitHub Pages stay enabled. Pages HTTPS enforcement is still off. No DNS or Pages setting was changed. | none |
| BUG-21 | Fragile `../` asset paths | Fixed | Root pages now use `assets-global.website-files.com/...` without `../`. | HTML pages |
| BUG-22 | Non-descriptive alt text | Fixed | Replaced template alt text such as `Img` and `project-2` with descriptions based on existing page content. | HTML pages |
| BUG-23 | About tool cards pointed at generic GitHub | Fixed | GitHub tool cards now use `https://github.com/sunilkbishnoi`. Duplicate tool cards were removed. Other tool cards still point at the vendor sites already named on the page. | `about.html` |
| BUG-24 | Leftover Ecommerce cart UI | Fixed | Removed cart wrappers and currency settings from Webflow pages. | Webflow HTML pages |
| BUG-25 | Branch-trial comment in resume HTML | Fixed | Removed the leftover comment. | `assets-global.website-files.com/resume.html` |
| INFO-01 | No backend/auth/database/payments | Not Applicable | No such systems exist to remediate. | none |
| INFO-02 | No hardcoded secrets confirmed | Not Applicable | Rechecked with Gitleaks after remediation: no leaks found. | none |
| INFO-03 | Scanner false positives | Not Applicable | No code change required. | none |
| INFO-04 | Dual hosting Vercel + GitHub Pages | Requires Owner Action | The owner decided Vercel remains the current production host and GitHub Pages stays enabled. No DNS or hosting change was made. | none |
| INFO-05 | No repository license | Fixed | The owner chose Apache License 2.0. The official license text is in `LICENSE`. | `LICENSE` |
| INFO-06 | html5validator CSS limits on photo.html | Not Applicable | Remaining validator messages are modern CSS properties the bundled checker does not recognize. | none |
| INFO-07 | jQuery 3.5.1 had no confirmed CVE in the audit sources | Not Applicable | jQuery is now served locally with the previously verified SRI hash. | `jquery-3.5.1.min.js` |

## Files modified

### Added
- `vercel.json`
- `assets-global.website-files.com/css/webflow.css`
- `assets-global.website-files.com/css/visibility.css`
- `assets-global.website-files.com/js/webflow.js`
- `assets-global.website-files.com/js/jquery-3.5.1.min.js`
- `assets-global.website-files.com/js/site.js`
- `assets-global.website-files.com/fonts/*`
- `assets-global.website-files.com/icons/*`
- `assets-global.website-files.com/portrait.png`
- `SECURITY_AND_BUG_REMEDIATION_REPORT.md`
- `REMAINING_ISSUES_AND_MANUAL_ACTIONS.md`
- `LICENSE`
- `assets-global.website-files.com/course2.png`
- `assets-global.website-files.com/course3.png`

### Updated
- `404.html`, `about.html`, `certificate.html`, `contact.html`, `course.html`, `index.html`, `photo.html`, `privacy-policy.html`, `project.html`, `terms.html`
- `assets-global.website-files.com/resume.html`
- `README.md`
- Optimized images: `certificate1.png`, `certificate2.png`, `certificate3.png`, `course1.png`, `image.png`, `me.jpg`, `project1.png`, `project2.png`, `project3.png`, `sunil-bishnoi-vadodara.png`

### Deleted
- `assets-global.website-files.com/Resume.pdf`
- `assets-global.website-files.com/css/d7b57776f.css`
- `assets-global.website-files.com/js/e5f4f2a4a.js`

## Testing performed and real results

Local server: `python3 -m http.server 8765` from the repository root. Production was not deployed and was not used for form submission.

| Check | Command / method | Result |
|---|---|---|
| HTML validation | `html5validator --root /workspace --ignore /workspace/.git` | Exit 11. 5 remaining messages, all `photo.html` CSS properties the checker does not recognize (`min-height: 100svh`, `margin-inline`, `padding-block`, `text-underline-offset`). No nested-form, unclosed-form, or duplicate-ID errors. |
| Duplicate IDs | HTML parser over every HTML file | No duplicate `id` attributes |
| Internal links and images | Resolved every local `href`/`src`/`srcset` | 333 local references checked, 0 missing |
| Local HTTP | GET of pages, CSS, JS, portrait, course1 | All returned 200 |
| Broken old paths | GET `/contact`, `/contact.HTML`, `/assets-global.website-files.com/Resume.pdf` | 404, as expected after link repair and PDF removal |
| CSS/JS loading | Local GET plus browser check | `webflow.css`, `visibility.css`, jQuery, `webflow.js`, and `site.js` returned 200. Browser confirmed Space Grotesk and dark theme applied |
| jQuery SRI | SHA-256 of vendored jQuery | `9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=` matches the HTML integrity attribute |
| Forms | Markup inspection and local POST | Contact and home forms are `method="post"`. Local POST to `/contact.html` returned 501 from `http.server`, and no form fields were placed in a query string. The form was not submitted to Webflow |
| Navigation | Headless Chrome against localhost | Home, About, Certificate, Courses, Projects, Contact, Privacy, Terms, and Resume opened successfully |
| Responsive layout | 390x844 viewport | Viewport tag present; no horizontal overflow on homepage |
| JavaScript disabled | Headless Chrome | Homepage and contact content remained visible |
| Secret scan | `gitleaks detect --source /workspace --no-git` | no leaks found |
| Previous findings | Rechecked against the remediated tree | See status table |

### Before and after

| Area | Before | After |
|---|---|---|
| Contact form method | `get` | `post` |
| Form labels | placeholders only | visible labels |
| CSS/JS | remote Webflow CDN, no SRI on Webflow files | local vendored files |
| Fonts | remote Webflow CDN | local `fonts/` |
| Page wrapper | `opacity:0` | visible; no-JS check passed |
| Viewport | missing on Webflow pages | present |
| Listing pages | identical placeholder cards | verified homepage titles and existing images where available |
| Contact links | `/contact` and `contact.HTML` | `contact.html` |
| Resume download | outdated public PDF | existing HTML resume; PDF removed from repo |
| Security headers | absent from repo config | present in `vercel.json` |
| HTML validator | 60 errors | 5 photo.html CSS checker limitations |

## Confirmed fixed vulnerabilities and defects

Confirmed fixed in the repository:

- GET contact-form leakage of personal data
- Missing in-repo security header configuration
- Third-party Webflow CSS/JS/font loading without local control
- Local/CDN asset mismatch for the files pages now load
- Incomplete privacy-policy processor disclosure
- Public outdated resume PDF in the repository
- Incorrect favicon MIME and dead remote favicon URLs
- `target="_blank"` links without noopener
- Placeholder listing pages, broken internal contact links, missing certificate fragment destinations
- Nested/unclosed cart form markup
- Missing viewport, hidden no-JS content, unlabeled fields, unnamed icon controls
- Fragile asset paths, inconsistent footers, README mismatch, photo full-size link

These fixes are in `security-remediation` only. The live Vercel site is unchanged until the owner reviews and deploys.

## Issues that require external account or hosting changes

- GitHub Pages HTTPS enforcement or Pages disablement (SEC-05, BUG-20, INFO-04)
- Branch protection on `main` (SEC-08)
- Dependabot alerts/settings (SEC-12)
- Confirmation of live response headers and any remaining platform CORS header after deploy (SEC-02, SEC-11)

## Issues that require owner personal information or approval

- Course images are now the owner-supplied generated illustrations. No further course-image decision is open.
- Internship wording is now the existing IOCL Gujarat Refinery text. No further internship decision is open.
- Whether a new public PDF resume should be published (SEC-07)
- Whether `photo.html` should stay publicly reachable (BUG-18)
- License is Apache 2.0.
- CAPTCHA or form-backend credentials if the owner wants abuse protection or no-JS form delivery (SEC-01 residual, SEC-14)

## Remaining security risks

- Live production still serves the old site until this branch is reviewed and deployed.
- Contact delivery still depends on the existing Webflow form handler when JavaScript runs. Without JavaScript, POST no longer leaks data into the URL, but the static host does not store the message. The page tells the visitor to email instead.
- The Webflow badge handler now returns immediately, so the hidden badge images are not requested.
- CSP allows `'unsafe-inline'` because the Webflow export still uses inline styles and a small inline startup script.
- `photo.html` remains publicly reachable if the URL is known.
- Internship copy now uses the existing IOCL Gujarat Refinery wording.

See `REMAINING_ISSUES_AND_MANUAL_ACTIONS.md` for the exact owner steps.

## Independent review follow-up

The owner asked for the confirmed in-repository findings from the independent review of PR #11 to be fixed. These changes do not invent internship details, course images, a form backend, or a replacement PDF.

| Review item | Status | Change | Verification |
|---|---|---|---|
| HSTS included `preload` and `includeSubDomains` | Fixed | `Strict-Transport-Security` is now `max-age=63072000` only. The domain was not submitted for browser preload. | Local header server returned `Strict-Transport-Security: max-age=63072000` with neither `preload` nor `includeSubDomains`. |
| CSP blocked the embedded Webflow icon font | Fixed | Added `data:` to `font-src` only. `img-src` was not widened to third-party hosts. | Headless Chrome loaded every page with the `vercel.json` headers and recorded no CSP violations. |
| Webflow runtime requested hidden CloudFront badge images | Fixed | `webflow.js` brand `ready` handler now returns immediately, so the badge and its two CloudFront images are not requested. | Chrome recorded zero third-party requests and zero `.w-webflow-badge` elements on every checked page. |
| Mobile menu ARIA state did not update | Fixed | `site.js` now uses a `MutationObserver` on the menu button and nav class list. | At 390×844: closed `aria-expanded="false"` / `Open menu`; open `aria-expanded="true"` / `Close menu`; closed again `false` / `Open menu`. |
| Generic homepage image alt text | Fixed | Alts now use the adjacent existing titles. | Browser read: `Tools of the Trade: Linux and SQL certificate`, `Java Object-Oriented Programming certificate`, `Basics of Python course from Cambridge International, UK certificate`, `Terminal-based Portfolio`, `Hand gesture mouse control`. |
| Homepage Coursera certificate link | Fixed | Homepage certificate 1 now opens the same Coursera URL in a new tab with `rel="noopener noreferrer"`, matching the certificate listing page. | Browser read `target="_blank"` and `rel="noopener noreferrer"`. |
| `photo.html` requested missing `/favicon.ico` | Fixed | Added a local favicon link to the existing `SK.svg`. | Photo page load recorded no failed requests. `SK.svg` returned 200. |

### Follow-up verification results

| Check | Result |
|---|---|
| `node --check` on `site.js`, `webflow.js`, `jquery-3.5.1.min.js` | All succeeded |
| Internal local `href`/`src`/`srcset` check | 334 checked, 0 missing |
| CSP against all pages with injected `vercel.json` headers | 11 pages returned 200; 0 CSP console violations; 0 failed requests; 0 third-party requests |
| Mobile menu open and close | ARIA state matched the actual open class in both directions |
| HSTS | `max-age=63072000` only |
| Contact form | Still `method="post"` with no `action`. Local intercepted submit issued one POST to `https://webflow.com/api/v1/form/622fbc5a718ac3417fcd3d75` with a body. The request was aborted locally and was not delivered. Page URL query stayed empty. |

### Still unchanged by instruction

- Course titles, dates, and descriptions were not changed.
- No new contact-form backend or CAPTCHA was added.
- Both forms still use POST and the existing Webflow handler.
- The old `Resume.pdf` was not restored.
- Git history was not rewritten.
- Production hosting, DNS, and GitHub Pages settings were not changed.
- Branch protection and Dependabot were not changed because the GitHub write APIs returned HTTP 403.

## Owner decisions applied on 23 December 2026

- Internship wording: the HTML resume now uses the existing IOCL Gujarat Refinery wording from the portfolio. No new internship dates, roles, or duties were added.
- License: Apache License 2.0 added as `LICENSE`.
- Course images: the owner later supplied generated illustrations for Introduction to Networking and Cybersecurity for Everyone. Those files were added as decorative course artwork, not official certificates.
- Hosting: Vercel remains the current production host. GitHub Pages was not disabled. DNS and production hosting were not changed.
- Branch protection and Dependabot: the owner approved both, but the GitHub integration returned HTTP 403 for the write APIs. Neither setting was changed. The repository has one collaborator, `sunilkbishnoi`. If protection is enabled later, requiring a review may lock that owner out of merging their own pull request, because GitHub does not let an author approve their own PR.

## Course illustration follow-up

The owner supplied generated illustrations for the two course cards that previously had no images. These files are decorative course artwork, not official certificates.

| Check | Result |
|---|---|
| `course.html` cards | Introduction to Networking loaded `course2.png` at 1152×864. Cybersecurity for Everyone loaded `course3.png` at 1152×864. Titles, dates, and descriptions were unchanged. |
| Homepage slider | Both restored course images loaded with the existing course text. |
| Local image references | 344 local `href`/`src`/`srcset` references checked, 0 missing. |
| HTTP | `course2.png` and `course3.png` returned 200 as `image/png`. |
