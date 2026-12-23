# REMAINING ISSUES AND MANUAL ACTIONS

These items were not fully closed in the repository because they need an owner decision, personal content, or an external account/hosting change. No DNS, domain, GitHub Pages, branch-protection, or Dependabot account settings were changed.

## SEC-05 — Enable HTTPS on GitHub Pages or stop using Pages

**Status:** Requires Owner Action

GitHub Pages still has HTTPS enforcement disabled, and `https://sunilkbishnoi.github.io/bishnoisunil/` previously redirected to `http://sunilbishnoi.in/`.

Manual step:
1. In GitHub, open **Settings → Pages**.
2. If Vercel is the only intended host, disable GitHub Pages.
3. If Pages must remain, enable **Enforce HTTPS** and confirm the custom domain serves HTTPS only.

## SEC-08 — Protect the main branch

**Status:** Requires Owner Action

Manual step:
1. In GitHub, open **Settings → Branches**.
2. Add a protection rule for `main`.
3. Require pull requests and at least one review before merge.
4. Block force-push and deletion.

## SEC-11 — Confirm wildcard CORS after deploy

**Status:** Requires Owner Action

`vercel.json` does not add `Access-Control-Allow-Origin: *`. The current live Vercel/Cloudflare response did emit that header during the audit.

Manual step:
1. After deploying this branch, request `https://www.sunilbishnoi.in/` and inspect response headers.
2. If `Access-Control-Allow-Origin: *` is still present and is not required, remove it in the Vercel or Cloudflare header settings.

## SEC-12 — Enable Dependabot alerts

**Status:** Requires Owner Action

Manual step:
1. In GitHub, open **Settings → Code security**.
2. Enable Dependabot alerts and, if desired, Dependabot security updates.
3. This repository has no npm/PyPI manifest, so alerts will mainly matter if workflows or vendored libraries are later tracked.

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

## BUG-05 — Supply missing course images

**Status:** Requires Owner Action

`course2.png` and `course3.png` are still absent. Broken image tags were removed. The course titles already present on the homepage remain.

Manual step:
1. Provide the real images for **Introduction to Networking** and **Cybersecurity for Everyone**.
2. Add them as `assets-global.website-files.com/course2.png` and `course3.png`, or tell the maintainer the correct existing filenames.

## BUG-11 — Confirm current internship and public resume

**Status:** Requires Owner Action

About and the homepage description still mention an IOCL Gujarat Refinery internship. The HTML resume mentions a cybersecurity internship at iSecurify from June 2026. Those statements were not rewritten.

Manual step:
1. Confirm which internship text is current.
2. Update About, homepage, and resume so they match.
3. If a downloadable PDF is required, supply a current PDF that contains only the personal details you want public. The previous PDF was removed from this branch because it exposed a phone number and academic scores.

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

## BUG-20 / INFO-04 — Choose one production host

**Status:** Requires Owner Action

Vercel currently serves the public site. GitHub Pages is still enabled and its last recorded Pages build was older than current `main`.

Manual step:
1. Keep Vercel as production, or intentionally switch hosts.
2. If Pages is unused, disable it.
3. If Pages remains, rebuild it from the intended branch after merge.
4. Do not change DNS until you decide the canonical host.

## INFO-05 — Choose a license

**Status:** Requires Owner Action

The repository has no license file.

Manual step:
1. Choose a license, or explicitly decide the repository should remain unlicensed.
2. Add the license file only after that decision.

## Residual runtime notes

- After deploy, confirm contact-form submissions still reach the existing Webflow form inbox. This follow-up intercepted the Webflow POST locally and did not deliver a message.
- CSP currently allows `'unsafe-inline'` because the exported pages still use inline styles and a small inline startup script.
- The independent review items for HSTS preload, CSP font/badge violations, mobile menu ARIA, homepage alt text, the Coursera link, and the photo favicon were fixed in the repository. They still need the owner to review and deploy.
