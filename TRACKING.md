# Tracking on gregweinstein.art

Branch `add-tracking`. Nothing here is live until it is merged into `main`.

## What it does

- **Every part of the site gets its own link** (table below). Opening one goes
  straight to that page or artwork. Today the whole site lives at one address.
- **Google Analytics 4 counts each of those as its own page view**, with the
  artwork's title, so reports show which pieces people actually open.
- **Events:** `generate_lead` (any inquiry or commission email link, with the
  piece and subject), `outbound_click` (Pop Art Gallery links),
  `visit_hub_click`, `zoom_artwork`.
- All of it is in `analytics.js`. The page's own code is untouched apart from
  one script tag.

Until `MEASUREMENT_ID` in `analytics.js` holds a real G- ID, nothing is sent
anywhere; only the per-part links work.

## To go live

1. Create a GA4 property for gregweinstein.art (Greg) and copy its
   Measurement ID (starts `G-`).
2. Put that ID in `analytics.js`.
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

UTM tags go **before** the `#`:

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
