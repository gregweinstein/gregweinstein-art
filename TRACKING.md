# Tracking on gregweinstein.art

Branch `add-tracking`. Nothing here is live until it is merged into `main`.

Counter: **GoatCounter** (goatcounter.com). Free for a personal site or small
business, no cookies, no personal data, so no cookie banner.

## What it does

- **Every part of the site gets its own link** (table below). Opening one goes
  straight to that page or artwork. Today the whole site lives at one address.
- **Each part is counted as its own page** in GoatCounter: `/process`,
  `/work/gallery/spider` and so on, titled with the artwork's name.
- **Events** (named with the piece on screen): `inquiry-email-...` for any
  inquiry or commission email link, `outbound-popartny.com-...`,
  `visit-hub-...`, `zoom-...`.
- All of it is in `analytics.js`. The page's own code is untouched apart from
  one script tag.

Until `SITE_CODE` in `analytics.js` is filled in, nothing is sent anywhere;
only the per-part links work.

## To go live

1. Sign up at goatcounter.com (Greg). Done Dec 4: site code `gregweinstein`,
   which gives `gregweinstein.goatcounter.com`.
2. Put that code in `SITE_CODE` in `analytics.js`. Done.
3. Make the build keep it (below), since `build-site.py` rewrites `index.html`.
4. Merge this branch into `main`. Pages republishes in about a minute.

## The build change

`build-site.py` writes `index.html` from the Cowork source, so the script tag
has to come from the build. `analytics.js` itself survives a rebuild, because
the build only clears `img/`. In `build-site.py`:

```python
TAIL = "\n<script src=\"analytics.js\"></script>\n</body>\n</html>\n"
```

Optionally keep a master copy at `Projects/Collage Art Website/analytics.js`
and add to `main()`:

```python
shutil.copy(os.path.join(HERE, "analytics.js"), os.path.join(OUT, "analytics.js"))
```

## Tagged links

GoatCounter shows `utm_source` (or `ref`) as where the visit came from. Tags go
**before** the `#`:

    https://gregweinstein.art/?utm_source=instagram&utm_medium=social&utm_campaign=bio#work/gallery/spider

## Every part of the site

| Part | Link |
|---|---|
| Work (home) | https://gregweinstein.art/ |
| Process | https://gregweinstein.art/#process |
| About | https://gregweinstein.art/#about |
| Commissions | https://gregweinstein.art/#commissions |
| Now at Pop Art Gallery: Wonderstruck | https://gregweinstein.art/#work/gallery/wonder |
| Now at Pop Art Gallery: Mensch of Steel | https://gregweinstein.art/#work/gallery/mensch |
| Now at Pop Art Gallery: Spider-Spangled Banner | https://gregweinstein.art/#work/gallery/spider |
| Now at Pop Art Gallery: SuperStar | https://gregweinstein.art/#work/gallery/superstar |
| Now at Pop Art Gallery: People of the Comic Book | https://gregweinstein.art/#work/gallery/israel |
| Selected work: Spider-Spangled Banner | https://gregweinstein.art/#work/piece/spider |
| Selected work: Betty & Veronica Chronicles | https://gregweinstein.art/#work/piece/betty |
| Selected work: Fab Four Ever | https://gregweinstein.art/#work/piece/beatles |
| Selected work: Chai and Mighty | https://gregweinstein.art/#work/piece/chai |
| Selected work: Friend of the Crowd | https://gregweinstein.art/#work/piece/garcia |
| Selected work: Cherry Garcia: A Pint of View | https://gregweinstein.art/#work/piece/pint |
| Selected work: Kicks and Capes | https://gregweinstein.art/#work/piece/kicks |
| From the Studio: Chips Ahoy, Captain! | https://gregweinstein.art/#work/studio/captain |
| From the Studio: Does Whatever a Toucan Can | https://gregweinstein.art/#work/studio/spiderman |
| From the Studio: Claws and Oates | https://gregweinstein.art/#work/studio/wolverine |
| From the Studio: Milk's Favorite Vigilante | https://gregweinstein.art/#work/studio/batman |
| From the Studio: Stark White | https://gregweinstein.art/#work/studio/ironman |
| From the Studio: Sweet | https://gregweinstein.art/#work/studio/sweet |
| From the Studio: All-Star Spangled Banner | https://gregweinstein.art/#work/studio/allstar |
| From the Studio: Chai: Batman | https://gregweinstein.art/#work/studio/chaibatman |
| From the Studio: Chai: Spider-Man and Captain America | https://gregweinstein.art/#work/studio/chaispider |
| From the Studio: Chai: Superman | https://gregweinstein.art/#work/studio/chaisuper |
| From the Studio: Chai: Heroes | https://gregweinstein.art/#work/studio/chaiheroes |
| Selected Commissions: Riverdale, U.S.A. | https://gregweinstein.art/#work/commission/riverdale |
| Selected Commissions: Sgt. Pepper's Lonely Mascots Brand | https://gregweinstein.art/#work/commission/sgtpepper |
| Selected Commissions: Fizzadelic | https://gregweinstein.art/#work/commission/parliament |
| Selected Commissions: Wakandew | https://gregweinstein.art/#work/commission/panther |
| Selected Commissions: Thirst Down | https://gregweinstein.art/#work/commission/eagles |
| Selected Commissions: Quack Open a Cold One | https://gregweinstein.art/#work/commission/cola |
| Selected Commissions: The Grainest of All Time | https://gregweinstein.art/#work/commission/ali |
| Selected Commissions: Chai Society | https://gregweinstein.art/#work/commission/chai |
