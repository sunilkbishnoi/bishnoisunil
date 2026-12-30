# Bishnoi Sunil Portfolio

Personal portfolio for Sunil Bishnoi. This repository is a static HTML/CSS/JS site.

**Canonical site:** [https://www.sunilbishnoi.in/](https://www.sunilbishnoi.in/)  
**Vercel URL:** [https://bishnoisunil.vercel.app/](https://bishnoisunil.vercel.app/)  
**GitHub repository:** [https://github.com/sunilkbishnoi/bishnoisunil](https://github.com/sunilkbishnoi/bishnoisunil)

## About the project

The site presents cybersecurity and networking background, certificates, courses, projects, and contact details. It started as a Webflow export and now serves reviewed local CSS, JavaScript, fonts, and images from this repository.

## Features

- Static pages with no application server or database in this repository
- Local copies of the stylesheet, Webflow runtime, jQuery, fonts, and icons
- Contact forms that submit with POST
- Security headers configured in `vercel.json` for Vercel hosting

## Tech stack

- HTML, CSS, and JavaScript
- Vendored jQuery 3.5.1 and the Webflow front-end runtime
- Hosted on Vercel

See [remaining deployment and owner checks](REMAINING_ISSUES_AND_MANUAL_ACTIONS.md) before publishing changes.

## Run locally

This project does not use npm. From the repository root:

```bash
python3 -m http.server 8765
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

Opening `index.html` directly from the filesystem can break some relative paths. Use a local static server.

## Pages

- `index.html` — home
- `about.html` — about
- `certificate.html` — certificates already listed on the home page
- `course.html` — courses already listed on the home page
- `project.html` — projects already listed on the home page
- `contact.html` — contact form
- `privacy-policy.html` and `terms.html`
- `assets-global.website-files.com/resume.html` — current HTML resume
- `photo.html` — portrait page

## Contact

- GitHub: [sunilkbishnoi](https://github.com/sunilkbishnoi)
- Website: [www.sunilbishnoi.in](https://www.sunilbishnoi.in/)
- Email: [sunilkbishnoi83@gmail.com](mailto:sunilkbishnoi83@gmail.com)
