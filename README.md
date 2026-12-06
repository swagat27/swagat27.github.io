# Swagat Baghel, Personal Website

The source for my personal website, live at **https://swagat27.github.io/**.

It is the canonical page for who I am and what I have built: a final-year B.Tech Mechanical Engineering student at IIT BHILAI (graduating May 2027), a Business Functions Intern at Myntra in Bengaluru, an AI product builder, and Vice-Captain of Team Agnishul. It also exists to end a real confusion: there is a medical professional with the same name, and this site makes clear I am the engineering student and Myntra intern, not a doctor, not a NEET mentor, and not a General Physician.

## What is on the site

- **Home:** a short introduction, featured work, and how to reach me.
- **About:** the longer story, from core engineering and motorsport to category management and AI products, plus current work and recognition.
- **Case studies:** BoxPilot, GSearch, ToneShift, and AapdaSetu, each with what it does, how it was built, and links to the code or live demo.
- **Playground:** small interactive experiments, including tic-tac-toe and a pixel canvas.
- **Live demos hosted here:** [GSearch](https://swagat27.github.io/gsearch/) and [BoxPilot](https://swagat27.github.io/boxpilot/). The ToneShift website lives in its own repo at [swagat27.github.io/toneshift](https://swagat27.github.io/toneshift/).

## Tech and SEO

- Static site, hosted on GitHub Pages from the `main` branch. No build step, no framework, no tracking.
- Design: a cream, editorial style, meant to feel interactive when opened, not to reveal everything at once.
- Favicon: a single S in champagne gold (#d4af69) on navy (#0d1220), matching my GitHub profile and ToneShift.
- SEO: unique titles and descriptions per page, canonical URLs, Open Graph and Twitter cards, Person, FAQ, and ProfilePage JSON-LD, plus `llms.txt`, `llms-full.txt`, and a sitemap. The site is verified in Google Search Console and indexed.

## Preview locally

```bash
git clone https://github.com/swagat27/swagat27.github.io.git
cd swagat27.github.io
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Push to `main`. GitHub Pages publishes automatically. There is nothing else to run.

## Links

- Website: https://swagat27.github.io/
- GitHub: https://github.com/swagat27
- YouTube: https://www.youtube.com/@Swagat-IITBH
- Instagram: https://www.instagram.com/swg4t
- Email: swagatb@iitbhilai.ac.in
- ORCID: https://orcid.org/0009-0001-7302-4623

## License

The site content and design are mine. The projects it links to carry their own licenses; see each repository.
