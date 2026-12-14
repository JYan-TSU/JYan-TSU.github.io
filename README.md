# Jing Yan research website

A six-page academic website (Home, About, Research, Team, Publications & Funding, Contact) built with Jekyll, which GitHub Pages builds automatically. No plugins or build tools are needed.

## Updating content

All content lives in plain-text files in `_data/`. You rarely need to touch the page files.

| To change | Edit |
|---|---|
| Name, bio, education, contact info, profile links, contact form | `_data/profile.yml` |
| Research agenda, research area cards and research themes | `_data/research.yml` |
| Projects and funding | `_data/projects.yml` |
| Publications | `_data/publications.yml` |
| Team members, visiting scholars and visiting students | `_data/team.yml` |
| CV | Replace `assets/cv/Jing_Yan_CV.pdf` (keep the file name) |
| Headshot | Add the image to `assets/img/`, then set `photo:` in `profile.yml` |
| Team photos | Add images to `assets/img/team/`, then set `photo:` for that person |

Anything written as `[ADD: ...]` is a placeholder. It shows highlighted in yellow on the site, and a notice bar appears at the top of each page until every placeholder on that page is filled in.

Each file starts with comments explaining every field. Key points:

- **Projects and funding share one file.** A project with `funded: true` appears under Research Funding. `featured: true` puts it on the Home page, and `funding_highlight: true` adds it to Funding Highlights.
- **Your role** is one of `pi`, `co-pi`, `collaborator` or `other` (with `role_other` filled in). The site spells it out in full, so a Co-PI role is never shown as PI.
- **Research areas connect everything.** Tag projects, publications and team members with `areas` (`ai`, `analytics`, `stem`, `hbcu`), and each theme on the Research page automatically lists its related projects, publications and people.
- **Publications** are sorted newest first and shown in APA style. `selected: true` puts one on the Home page.

## Contact form

GitHub Pages cannot receive form messages on its own. To turn the form on:

1. Create a free account at https://formspree.io and make a new form that sends to your email.
2. Copy the form address (it looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it as `form_endpoint` in `_data/profile.yml`.

Until then the form is shown greyed out with a placeholder note.

## Search engines

Once the site is live, set `url` in `_config.yml` to its address (for example `https://jingyan.github.io`). That fills in the sitemap and canonical links. Each page already has its own title, description and structured data naming you, your position and Tennessee State University. Adding the site link to your Google Scholar, ORCID, LinkedIn and TSU profiles helps it show up in searches for your name.

## Publishing on GitHub Pages

1. Create a GitHub repository named `<your-username>.github.io` (or any name).
2. Upload all files in this folder to the repository.
3. In the repository, go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. The site appears at `https://<your-username>.github.io` within a few minutes.

If the repository is not named `<your-username>.github.io`, set `baseurl: "/<repository-name>"` in `_config.yml`.

You can edit any file directly on github.com (pencil icon); the site rebuilds automatically after each change.

## Previewing locally (optional)

```
gem install bundler jekyll
jekyll serve
```

Then open http://localhost:4000.
