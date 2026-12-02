# Aldo Lim Saputra

Source code for my personal site: **[aldo-portfolio-psi.vercel.app](https://aldo-portfolio-psi.vercel.app)**

I am a Computer Science (Cyber Security) student at Asia Pacific University and a CTF player focused on reverse engineering, forensics and OSINT. The site collects my projects, competition results and experience in one place.

![The home page: the name shown as a hex dump, with the letter D selected and its byte details in the status bar](docs/images/home-dark.png)

## What is on the site

- **Projects**: case studies covering the problem, how it was built, key decisions and security considerations, with live repository details from GitHub.
- **CTF results**: placements from jeopardy and attack-and-defense competitions, filterable by format and scope.
- **Experience**: internships in IT and networking, SOC analysis and mobile development, plus certifications.
- **Writeups**: CTF solutions and lessons learned.
- **Contact**: a contact form and direct links.

## Design

The home page treats my name as a file in a hex editor: offsets on the left, bytes in the middle, the text on the right. Hover or tap a letter to select it and the status bar shows its offset, hex value and binary. The same amber selection highlight is used for every hover across the site, so links, buttons, project rows and the CTF scoreboard all feel like selecting bytes.

| Light theme | CTF scoreboard | Mobile |
| --- | --- | --- |
| ![Home page in the light theme](docs/images/home-light.png) | ![CTF results shown as a scoreboard with large rank numbers](docs/images/ctf-dark.png) | ![Home page on a phone](docs/images/home-mobile.png) |

Other details:

- Light and dark themes that follow your device and remember your choice.
- A command palette (`Ctrl K`) to jump to any page, project or result.
- An interactive terminal with a few hidden commands.
- A short loading screen that any key or tap skips.
- Keyboard focus styles, reduced-motion support and layouts down to 320 pixels wide.

Type is set in Archivo, using its wide styles for headings, with JetBrains Mono for offsets, bytes and the terminal.

## Built with

Next.js and React with TypeScript, Tailwind CSS, MDX for writeups, the GitHub API for live project details, Resend for the contact form, and Playwright for end-to-end tests. Hosted on Vercel.

To run it yourself, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Credits

Fonts and the loading-screen sprite are credited in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
