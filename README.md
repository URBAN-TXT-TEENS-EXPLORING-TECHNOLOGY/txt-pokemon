# txt-pokemon

A full-stack Pokémon Pokedex starter project for learning **Express + TypeScript** on the backend and **React Native + Expo** on the frontend.

This repo is the **student version**. It includes `STUDENT TODO` comments where you need to add code. For a completed reference implementation, see the `robs-pokemon` project in the same workspace.

---

## What this project does

- **Server** (`txts-pokemon-server`) — serves starter Pokémon data as JSON from a REST API
- **App** (`txts-pokemon-app`) — mobile Pokedex UI that fetches and displays Pokémon with swipe navigation

Currently included Pokémon: **Squirtle**, **Bulbasaur**, and **Charmander**.

---

## Prerequisites

Before you start, make sure you have:

| Tool | Minimum version | Used for |
|------|-----------------|----------|
| [Node.js](https://nodejs.org/) | v18+ | Server and Expo tooling |
| npm | comes with Node | Installing dependencies |
| [Expo Go](https://expo.dev/go) (optional) | latest | Testing on a physical phone |
| Xcode (macOS only) | latest | iOS Simulator |
| Android Studio (optional) | latest | Android Emulator |

---

## Project structure

```
txt-pokemon/
├── txts-pokemon-server/          # Backend API
│   └── src/
│       ├── server.ts             # App entry point, CORS, middleware
│       ├── routes/
│       │   ├── index.ts          # Route aggregator
│       │   └── pokemon.routes.ts # GET /api/pokemon
│       ├── controllers/
│       │   └── pokemon.controller.ts
│       └── services/
│           └── pokemon.service.ts  # Pokémon data + STUDENT TODOs
│
└── txts-pokemon-app/             # Mobile frontend
    └── src/
        ├── api/pokemon.ts        # Fetches data from the server
        ├── constants/api.ts      # API base URL config
        ├── hooks/usePokemon.ts   # Loading, error, refresh logic
        ├── types/pokemon.ts      # TypeScript interfaces + STUDENT TODOs
        └── components/
            ├── Pokedex.tsx       # Main screen layout
            ├── PokemonCard.tsx   # Single Pokémon display + STUDENT TODOs
            └── PokemonControls.tsx
```

### How data flows

```
PokemonCard  →  usePokemon hook  →  api/pokemon.ts  →  GET /api/pokemon  →  pokemon.service.ts
```

1. **Service** — holds the Pokémon data and business logic
2. **Controller** — handles the HTTP request and sends the response
3. **Routes** — maps URLs to controllers
4. **API client** — fetches JSON from the server in the app
5. **Components** — render the UI

---

## Running the server

Open a terminal:

```bash
cd txts-pokemon-server
npm install
npm run dev
```

You should see:

```
Server is running on http://localhost:3000
```

### Verify it works

Open in a browser or run:

```bash
curl http://localhost:3000/api/pokemon
```

Expected response shape:

```json
{
  "pokemon": [
    {
      "name": "Squirtle",
      "image": "https://www.serebii.net/scarletviolet/pokemon/new/small/007.png",
      "types": [{ "name": "Water", "color": "#6890F0" }]
    }
  ]
}
```

### Server scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload (use this while developing) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled production build |

### Change the port

```bash
PORT=4000 npm run dev
```

If you change the port, update `txts-pokemon-app/src/constants/api.ts` to match.

---

## Running the frontend

Open a **second** terminal (keep the server running in the first):

```bash
cd txts-pokemon-app
npm install
npm start
```

This opens the **Expo Dev Tools**. From there you can:

| Command | Platform |
|---------|----------|
| `npm run ios` | iOS Simulator (macOS only) |
| `npm run android` | Android Emulator |
| `npm run web` | Web browser |
| Scan QR code in Expo Go | Physical iPhone or Android device |

### API URL by platform

The app connects to the server using `src/constants/api.ts`:

| Platform | Default host |
|----------|--------------|
| iOS Simulator | `http://localhost:3000` |
| Android Emulator | `http://10.0.2.2:3000` |
| Physical device | Your computer's local IP (see below) |

### Running on a physical phone

1. Make sure your phone and computer are on the **same Wi-Fi network**
2. Find your computer's IP:
   - macOS: `ipconfig getifaddr en0`
   - Windows: `ipconfig`
3. Update `txts-pokemon-app/src/constants/api.ts`:

```typescript
export const API_BASE_URL = "http://192.168.1.100:3000"; // your IP here
```

4. Restart the Expo app

---

## Your first exercise: classification, height, and weight

Search the project for `STUDENT TODO`. You need to complete work in **three places**:

### 1. Server — `txts-pokemon-server/src/services/pokemon.service.ts`

- [ ] Create a `PokemonMeasurement` interface with `metric` and `imperial` fields
- [ ] Add `classification`, `height`, and `weight` to the `Pokemon` interface
- [ ] Add those fields to each starter Pokémon in `STARTER_POKEMON`

**Example for Squirtle:**

```typescript
classification: "Tiny Turtle Pokémon",
height: { metric: "0.5m", imperial: "1'08\"" },
weight: { metric: "9.0kg", imperial: "19.8lbs" },
```

Restart the server after saving. Confirm with:

```bash
curl http://localhost:3000/api/pokemon
```

### 2. App types — `txts-pokemon-app/src/types/pokemon.ts`

- [ ] Add the same `PokemonMeasurement` interface
- [ ] Add `classification`, `height`, and `weight` to `Pokemon`
- [ ] Add those fields to `PokemonResponse` so TypeScript matches the API

### 3. App UI — `txts-pokemon-app/src/components/PokemonCard.tsx`

- [ ] Render a details section below the type badges showing:
  - Classification
  - Height (metric + imperial)
  - Weight (metric + imperial)
- [ ] Add styles for the new section

**Reference:** see `robs-pokemon/robs-pokemon-app/src/components/PokemonCard.tsx`

---

## Expanding the project

Once the exercise is complete, here are ways to grow the app.

### Add a new Pokémon

**Server** — add an entry to `STARTER_POKEMON` in `pokemon.service.ts`:

```typescript
{
  name: "Pidgey",
  image: "https://www.serebii.net/scarletviolet/pokemon/new/small/016.png",
  types: [{ name: "Normal", color: "#A8A878" }, { name: "Flying", color: "#A890F0" }],
  classification: "Tiny Bird Pokémon",
  height: { metric: "0.3m", imperial: "1'00\"" },
  weight: { metric: "1.8kg", imperial: "4.0lbs" },
},
```

**App** — add a dex number in `src/api/pokemon.ts`:

```typescript
const DEX_NUMBERS: Record<string, string> = {
  // ...
  Pidgey: "016",
};
```

Image URL format: `https://www.serebii.net/scarletviolet/pokemon/new/small/XXX.png` (3-digit dex number).

### Add a new API endpoint

Example: get a single Pokémon by name.

1. **Service** — add a lookup function in `pokemon.service.ts`
2. **Controller** — add a handler in `pokemon.controller.ts`
3. **Route** — register `GET /api/pokemon/:name` in `pokemon.routes.ts`
4. **App** — add a fetch function in `src/api/pokemon.ts`

### Add new Pokémon fields

Examples: `abilities`, `description`, `evolutionChain`.

1. Update the `Pokemon` interface on the **server**
2. Add the data in `pokemon.service.ts`
3. Mirror the interface in `txts-pokemon-app/src/types/pokemon.ts`
4. Render the new fields in `PokemonCard.tsx`

Keep server and app types in sync so TypeScript catches mismatches early.

### Add a detail screen

Use [Expo Router](https://docs.expo.dev/router/introduction/) to navigate from the list to a full detail page:

1. Install Expo Router: `npx expo install expo-router react-native-safe-area-context react-native-screens`
2. Create `app/pokemon/[name].tsx`
3. Pass the Pokémon name as a route param
4. Fetch or pass Pokémon data to the detail screen

### Add search or filtering

- Filter the `pokemon` array in `usePokemon.ts` by name or type
- Add a `TextInput` in `Pokedex.tsx`
- Store the search query in `useState` and filter before passing to `FlatList`

### Add persistent favorites

- Install `@react-native-async-storage/async-storage`
- Save favorited Pokémon IDs when the user taps a heart button
- Load favorites on app start in `usePokemon.ts`

### Connect to a real database

Replace hardcoded data in `pokemon.service.ts` with:

- **SQLite** — good for local/simple projects
- **PostgreSQL + Prisma** — good for production APIs
- **MongoDB** — flexible document storage

The controller and routes stay the same; only the service layer changes.

### Deploy the server

| Platform | Notes |
|----------|-------|
| [Railway](https://railway.app/) | Easy Node.js deploys |
| [Render](https://render.com/) | Free tier available |
| [Fly.io](https://fly.io/) | Good for global edge deploys |

After deploying, update `API_BASE_URL` in the app to your production URL.

### Publish the mobile app

Follow the [Expo build guide](https://docs.expo.dev/build/introduction/) to create builds for the App Store and Google Play.

---

## Troubleshooting

### App shows "Could not connect to server"

- Is the server running? (`npm run dev` in `txts-pokemon-server`)
- Are you using the correct API URL for your platform?
- On a physical device, did you set your computer's local IP?

### Android emulator cannot reach localhost

The app uses `10.0.2.2` instead of `localhost` on Android — this is already configured in `src/constants/api.ts`.

### TypeScript errors after adding new fields

Make sure you updated **both**:

- `txts-pokemon-server/src/services/pokemon.service.ts`
- `txts-pokemon-app/src/types/pokemon.ts`

### Images not loading

Serebii image URLs require an internet connection. Test the URL in a browser first.

### Port 3000 already in use

```bash
PORT=3001 npm run dev
```

Then update `API_BASE_URL` in the app.

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Server runtime | Node.js |
| Server framework | Express 5 |
| Server language | TypeScript |
| Mobile framework | React Native |
| Mobile tooling | Expo 54 |
| API format | JSON REST |

---

## Quick start checklist

- [ ] `cd txts-pokemon-server && npm install && npm run dev`
- [ ] `curl http://localhost:3000/api/pokemon` returns JSON
- [ ] `cd txts-pokemon-app && npm install && npm start`
- [ ] App loads and shows Pokémon sprites
- [ ] Complete all `STUDENT TODO` items
- [ ] Classification, height, and weight appear in the UI
- [ ] Try adding a 4th Pokémon

Happy coding!
