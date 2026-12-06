# Hawaiʻi trip planner

## Background photos

Four compressed Unsplash photos live in `photos/` and are listed in `LOCAL_PHOTOS` in `index.html`. To add one, drop the image into `photos/` and add a line to that list.

## Live data (free, no API keys)
- Volcano: the newest USGS Hawaiian Volcano Observatory notice, refreshed every 15 minutes while the page is open.
- Eruption alerts: GitHub Actions checks every 12 hours in the background (`.github/workflows/volcano.yml` + `scripts/volcano-watch.mjs`) and pushes new eruption forecasts, or an eruption in progress, to the ntfy topic `hawaii-trip-kilauea-a9a32bf4e1`. Install the ntfy app and subscribe to that topic. You can run it by hand from the repo's Actions tab. When a forecast lands on Dec 19–21, the volcano day moves automatically; "Keep the original plan" turns that off.
- Weather: daily rain chance from Open-Meteo, refreshed every 30 minutes, up to 16 days ahead.
- Road closures: HDOT's public lane-closure layer, matched to each day's route, refreshed every 30 minutes.
- Preview the volcano adjustment: add `?erupt=2026-12-19` or `?erupt=now` to the URL.

## Map
- Each day has a map: Big Island days show the driving route (OSRM); Oʻahu is car-free, so a dashed line shows the order.
- The search box finds places; tapping the map lists nearby places to add to the day (Photon). "Google Maps ↗" opens the whole day in Google Maps.
- Tiles come from OpenStreetMap; place coordinates are in `COORDS` in `index.html`.

## Deploying on Vercel

Import this GitHub repo in Vercel; no environment variables are needed. Every `git push` redeploys.

## Files
- `index.html`: the site
- `photos/`: background photos
- `scripts/volcano-watch.mjs`, `.github/workflows/volcano.yml`: the background eruption alerts
