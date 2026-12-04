# utm

Build, read and strip tracking parameters on links, using only the browser's `URL`.

- `buildUtmUrl(url, { source, medium, campaign, term, content, id })`: keeps existing parameters, lower-cases values by default.
- `stripTracking(url)`: removes `utm_*`, `fbclid`, `gclid`, `msclkid` and other click ids, and lists what it removed.
- `parseUtm(url)`: reads the UTM values from a link.
