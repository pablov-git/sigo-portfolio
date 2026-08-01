# SI-GO

Standalone frontend version of SI-GO, a platform for connecting individuals, organizations, and companies through social impact projects and challenges.

[View the live demo](https://sigo-portfolio.vercel.app/)

## Demo Mode

The original backend is not included in this repository. The application uses a simulated in-browser API with fictional data. Operations are preserved during the session and reset when the page is reloaded.

Available profiles:

| Profile       | Email               | Password   |
| ------------- | ------------------- | ---------- |
| User          | `usuario@sigo.demo` | `Demo1234` |
| NGO           | `ong@sigo.demo`     | `Demo1234` |
| Company       | `empresa@sigo.demo` | `Demo1234` |
| Administrator | `admin@sigo.demo`   | `Demo1234` |

Registration and account creation are deliberately disabled.

## Included Features

* Challenge exploration through a list and map.
* Challenge details and simulated participation.
* User profile, points, levels, and badges.
* Organization dashboard with projects and challenges.
* Administration dashboard with users, organizations, and projects.
* Simulated evidence validation flow.
* In-memory creation of projects and challenges.

## Technologies

* React 19
* Vite
* React Router
* React Hook Form
* Tailwind CSS
* MapLibre GL
* Lightweight local store based on `useSyncExternalStore`

## Local Execution

Requires Node.js 20.19 or later (or Node.js 22.12 or later).

```bash
npm install
npm run dev
```

The demo is enabled by default. It can also be declared explicitly:

```bash
cp .env.example .env
```

## Build

```bash
npm run build
npm run preview
```

## Deployment on Vercel

The `vercel.json` file includes the rewrite required for React Router to work when routes are opened directly.

## Demo Limitations

* Changes exist only in memory and are lost when the page is reloaded.
* No emails are sent and no real files are stored.
* The map and location search require an internet connection because they use Carto and Nominatim/OpenStreetMap.
* Account creation is blocked both in the interface and in the services.

## Recommended Publishing Process

1. Create a new public repository without copying the Git history of the original project.
2. Review the mock data and replace any names or resources that you do not want to publish.
3. Import the repository into Vercel.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Keep `VITE_USE_MOCK_API=true`.
