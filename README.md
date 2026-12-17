# QuizzTrivia

QuizzTrivia is a Vietnamese–English web app for creating and playing quizzes. It includes a quiz editor, multiplayer rooms, a leaderboard preview, and an installable web app (PWA). The repository contains the React/TypeScript frontend and Firebase configuration and functions.

## Local development

1. Before opening the app, point the Firebase client configuration in [`src/lib/firebase/config.ts`](src/lib/firebase/config.ts) to a separate development project. Review any service endpoints you plan to use. Do not test against or deploy to the live project, and do not commit local configuration changes. Use fictional accounts and quiz data.
2. With Node.js 22 and npm installed, run these commands from the repository root:

   ```sh
   npm ci
   npm run dev
   ```

3. Open the local URL printed by Vite. To build a preview for deployment, run `npm run build`.

**Credentials:** Never put private AI provider keys in `VITE_*` variables. Vite exposes them to browser code. Leave AI provider keys unset for basic development. Authenticated AI calls should go through a server-side integration. Do not commit credentials or include them in issue reports.

## Reporting a bug

Include steps to reproduce the issue, the expected and actual behavior, and your browser and app version if known. Use fictional examples and redact personal data and credentials.

## License

The original QuizzTrivia source code and accompanying documentation are licensed under the [MIT License](LICENSE). Third-party software (including packages in `node_modules/`), media, and other assets remain subject to their respective licenses.
