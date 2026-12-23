# REMAINING ISSUES AND MANUAL ACTIONS

These items were not fully closed because they need an owner decision, personal content, a deploy, or a GitHub setting this integration could not change. No DNS, domain, GitHub Pages, or production hosting changes were made. The owner approved branch protection and Dependabot, but those writes returned HTTP 403.

## SEC-05 — Enable HTTPS on GitHub Pages or stop using Pages

**Status:** Requires Owner Action

GitHub Pages still has HTTPS enforcement disabled, and `https://sunilkbishnoi.github.io/bishnoisunil/` previously redirected to `http://sunilbishnoi.in/`.

Manual step:
1. In GitHub, open **Settings → Pages**.
2. The owner decided not to disable GitHub Pages and to keep Vercel as the production host.
3. Enable **Enforce HTTPS** on Pages and confirm the custom domain serves HTTPS only.

## SEC-08 — Protect the main branch

**Status:** Requires Owner Action

The owner approved branch protection. This integration cannot change it: GitHub returned HTTP 403 for both reading and updating `main` protection. The repository currently has one collaborator, `sunilkbishnoi`.

Manual step:
1. In GitHub, open **Settings → Branches**.
2. Add a protection rule for `main`.
3. Require pull requests.
4. Block force-push and deletion.
5. Require at least one review only if another reviewer can approve. The sole collaborator cannot approve their own pull request, so a required review can lock the owner out of merging.

## SEC-11 — Confirm wildcard CORS after deploy

**Status:** Requires Owner Action

`vercel.json` does not add `Access-Control-Allow-Origin: *`. The current live Vercel/Cloudflare response did emit that header during the audit.

Manual step:
1. After deploying this branch, request `https://www.sunilbishnoi.in/` and inspect response headers.
2. If `Access-Control-Allow-Origin: *` is still present and is not required, remove it in the Vercel or Cloudflare header settings.

## SEC-12 — Enable Dependabot alerts

**Status:** Requires Owner Action

The owner approved Dependabot alerts and Dependabot security updates. This integration cannot enable them: GitHub returned HTTP 403 for the vulnerability-alerts and automated-security-fixes APIs.

Manual step:
1. In GitHub, open **Settings → Code security**.
2. Enable Dependabot alerts.
3. Enable Dependabot security updates.
4. This repository has no npm/PyPI manifest, so alerts will mainly matter if workflows or vendored libraries are later tracked.

## SEC-14 — Decide on form abuse protection

**Status:** Requires Owner Action

The contact forms now use POST and keep the existing Webflow handler. No CAPTCHA or rate-limit credential was added.

Manual step:
1. In the Webflow form settings for site `622fbc5a718ac3417fcd3d75`, confirm submissions still arrive and review spam.
2. If you want CAPTCHA or a different form processor, provide that service and credentials. Do not put secrets in the repository.

## SEC-01 residual — No-JS form delivery

**Status:** Requires Owner Action

POST prevents personal data from appearing in the URL. The static host still cannot store a submission if JavaScript is unavailable.

Manual step:
1. Decide whether email-only fallback is enough.
2. If visitors without JavaScript must be able to submit the form, provide a real form backend or confirm that a native POST to the existing Webflow form endpoint is acceptable.

## HSTS and CSP after the independent review

**Status:** Fixed in the repository; production confirmation still requires an approved deploy

`vercel.json` now sends `Strict-Transport-Security: max-age=63072000` without `includeSubDomains` or `preload`. CSP `font-src` allows local fonts and `data:` so the embedded Webflow icon font is not blocked. The Webflow badge request was removed rather than allowing CloudFront images.

Manual step:
1. After an approved merge and deploy, confirm the live HSTS header still has no `preload` or `includeSubDomains`.
2. Confirm the live CSP matches `vercel.json` and that pages load without CSP violations.
3. Do not submit the domain to the browser HSTS preload list unless you later decide to do that separately.

## SEC-02 residual — Deploy header configuration

**Status:** Requires Owner Action

`vercel.json` is in the repository, but production was not deployed.

Manual step:
1. Review and merge the pull request if the changes are acceptable.
2. Deploy through the existing Vercel project.
3. Confirm the live response includes CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, and frame protection, and that the site still loads.

## BUG-05 — Course images

**Status:** Fixed

The owner supplied generated illustrations for the two missing course cards. They are decorative course artwork, not official certificates.

- `assets-global.website-files.com/course2.png` is used for **Introduction to Networking**.
- `assets-global.website-files.com/course3.png` is used for **Cybersecurity for Everyone**.

The homepage and Courses page now reference those files. Course titles, dates, and descriptions were not changed. No further course-image action is required unless the owner later wants different artwork.

## BUG-11 residual — Public PDF resume

**Status:** Requires Owner Action

Internship wording is now the existing IOCL Gujarat Refinery text on the homepage, About page, and HTML resume. The old PDF remains unpublished.

Manual step:
1. If a downloadable PDF is required, supply a current PDF that contains only the personal details you want public. Do not restore the previous PDF without reviewing its contents.

## BUG-16 residual — Further image compression

**Status:** Requires Owner Action

Large images were compressed, but some files are still more than 1 MB.

Manual step:
1. If faster mobile loads are required, provide smaller source images or approve stronger compression.

## BUG-18 residual — photo.html remains public

**Status:** Requires Owner Action

`photo.html` is still in the repository and reachable by URL. It is not linked from the main navigation.

Manual step:
1. Decide whether `/photo.html` should stay public.
2. If not, remove or unpublish that page.

## BUG-20 / INFO-04 — GitHub Pages remains enabled

**Status:** Requires Owner Action

The owner decided that Vercel remains the current production host and that GitHub Pages must not be disabled. Pages HTTPS enforcement is still off, and Pages previously redirected to HTTP.

Manual step:
1. Leave Vercel as the production host.
2. If GitHub Pages stays enabled, enable **Enforce HTTPS** on Pages so the github.io URL does not redirect through HTTP.
3. Do not change DNS unless the owner later chooses a different host.

## INFO-05 — License

**Status:** Fixed

Apache License 2.0 is in `LICENSE`. No further license decision is open.

## Residual runtime notes

- After deploy, confirm contact-form submissions still reach the existing Webflow form inbox. This follow-up intercepted the Webflow POST locally and did not deliver a message.
- CSP currently allows `'unsafe-inline'` because the exported pages still use inline styles and a small inline startup script.
- The independent review items for HSTS preload, CSP font/badge violations, mobile menu ARIA, homepage alt text, the Coursera link, and the photo favicon were fixed in the repository. They still need the owner to review and deploy.
- The two missing course images are now the owner-supplied generated illustrations. They are decorative artwork, not official certificates.
