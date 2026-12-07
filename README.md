# RangerVault

**Photograph park animals to earn points, ranks, stamps and badges.** Point your phone at a bison in Yellowstone, a
javelina in Big Bend or a giraffe at BREC's Baton Rouge Zoo. RangerVault works out which of that park's animals
you caught and adds it to your vault.

<!-- Screenshots: replace these placeholders with real captures (no notifications, names or keys on screen). -->
| Passport | Park vault | A catch |
|---|---|---|
| _screenshot: passport home_ | _screenshot: park vault grid_ | _screenshot: catch result_ |

## What it does

- **Catch animals with your camera.** Take a photo, and RangerVault identifies the animal from the species
  list of the park you're in. It picks the park from your location, or you can choose it yourself.
- **Points.** A first catch earns 50, 100, 250 or 500 points, depending on how rare the species is in that park.
  Seeing a species again earns 10 more, at most once per species per day, so spamming photos earns nothing.
  Your first catch in a new park adds a 200-point bonus.
- **Ranks.** Points move you from Junior Ranger to Ranger, Senior Ranger, Chief Ranger and finally Legend of the
  Parks.
- **Stamps.** Each park has a passport stamp. You earn it on your first catch there, and it turns gold once you've
  caught every species on the park's list.
- **Badges.** There are eight: First Catch, Night Owl, Early Bird, Canid Collector, Rare Find, Legendary, Park
  Hopper and Completionist.
- **Fair play.** Photos of a screen, a poster or a printed picture don't count, and neither do toys, statues or
  mounts.
- **Works where the signal doesn't.** Photos taken without signal wait in a queue, and are identified once you're
  back online.

### Parks

| Park | Where | Species |
|---|---|---|
| Big Bend | Texas | 9 |
| Yellowstone | Wyoming · Montana · Idaho | 10 |
| BREC's Baton Rouge Zoo | Louisiana | 15 |

Each species has a fact and a tip on where to look. At the zoo, the facts come from the zoo's own animal pages, and
the tips name the exhibit where the zoo does, such as Realm of the Tiger and the Otter Pond.

## How a photo is identified

```mermaid
flowchart LR
  A[Photo in the app] --> B{Signal?}
  B -- no --> Q[Queued on the phone] -. back online .-> C
  B -- yes --> C[App shrinks it to 1024 px<br/>and sends it with the<br/>park's species list]
  C --> W[Cloudflare Worker<br/>holds the API key,<br/>rate-limits requests]
  W --> M[Claude<br/>chooses from that park's<br/>own species list, or none;<br/>flags screens, prints and toys]
  M --> W --> R[App checks confidence<br/>and saves the catch]
```

- The app sends only the current park's species list, and the Worker forces Claude's answer to be one of those
  species or "none". An animal that isn't on the list can't be counted.
- Claude also reports what the photo shows: a live animal, a screen or print, a toy or model, or no animal. Only live
  animals count.
- The Anthropic API key stays in the Worker and never ships inside the app.

## Built with

- **App:** React Native 0.86, Expo SDK 57, Expo Router, TypeScript
- **Identification:** a Cloudflare Worker (`proxy/`) calling the Claude API with structured output
- **Tests:** Jest, covering the park data, park lookup by location, the species list sent for identification, progress (points, ranks, stamps and badges) and
  how saved catches are migrated

## Run it yourself

You'll need Node.js 24 (see `.nvmrc`) and an iOS or Android simulator or phone.

```sh
npm ci                   # installs exactly what package-lock.json lists
cp .env.example .env     # point EXPO_PUBLIC_IDENTIFY_URL at your Worker
npx expo start
npm run typecheck && npm test
```

To set up the Worker, with your own Anthropic API key and app token, see [`proxy/README.md`](proxy/README.md).

### Changing dependencies

Versions are pinned exactly, and `.npmrc` keeps new ones exact. To keep the app on versions Expo has tested together:

- Add or update an Expo or React Native package with `npx expo install <package>`, not `npm install`.
- After moving to a new Expo SDK, run `npx expo install --fix`.
- Use `npm install` only when you mean to change `package-lock.json`, and commit the lockfile with it.

Every push and pull request runs a check (`.github/workflows/check.yml`): a clean install, typecheck, tests, Expo's
version check and an `app.json` check.
