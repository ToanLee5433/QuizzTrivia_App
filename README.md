# QuizzTrivia

QuizzTrivia is a Vietnamese–English web app for creating and playing quizzes. It includes a quiz editor, multiplayer rooms, a leaderboard preview, and an installable web app (PWA). The repository contains the React/TypeScript frontend and Firebase configuration and functions.

## Local development

Install Node.js and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The available build and test commands are:

```sh
npm run build
npm test
```

Use a separate development Firebase project before trying features that write data, such as creating quizzes or submitting results. Do not deploy to or test writes against the live project with the checked-in configuration. Use fictional quiz and account data for testing.

**Credentials:** Do not put real AI provider secrets into `VITE_*` variables. Vite exposes these values to browser code. Leave AI credentials unset during basic local development; for authenticated provider requests, use a server-side integration instead. Never commit credentials or share them in an issue.

## Reporting a bug

Include the steps to reproduce it, expected and actual behavior, and your browser and app version if known. Use synthetic examples and redact personal data and credentials.

## License

The original QuizzTrivia source code and accompanying documentation are licensed under the [MIT License](LICENSE). Third-party software, media, and other assets remain subject to their respective licenses.
