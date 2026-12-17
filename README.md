# QuizzTrivia

![QuizzTrivia: a quiz-workspace illustration, not a product screenshot](docs/quizztrivia-cover.svg)

**Tạo câu hỏi, mở phòng chơi và ôn lại theo nhịp của bạn.**

*A Vietnamese–English quiz workspace for creating, hosting, and practicing.*

[Chức năng](#chức-năng--features) · [Chạy thử](#local-development) · [Góp ý](#góp-ý--contributing) · [MIT](LICENSE)

## Chức năng · Features

| Khi bạn muốn… | QuizzTrivia có… |
| --- | --- |
| Soạn bộ câu hỏi để ôn hoặc dạy | Trình soạn quiz và giao diện tiếng Việt / tiếng Anh |
| Chơi cùng cả nhóm | Phòng nhiều người chơi và giao diện dành cho người chủ trì |
| Xem tiến độ sau khi chơi | Kết quả làm bài và xem trước bảng xếp hạng |
| Mở như một ứng dụng | Hỗ trợ cài PWA và lưu một số tài nguyên quiz để dùng ngoại tuyến |

The app uses React, TypeScript, Vite, and Firebase. Its multiplayer features rely on a configured backend. The illustration above presents the concept; it is not a screenshot or a live demo.

## Mức sử dụng · Usage

**186 người dùng truy cập · 1.398 lượt xem trang** *(01/08/2025–16/12/2026)*

*Google Analytics reports 186 total users for the `page_view` event and 1,398 page views from August 1, 2025 to December 16, 2026. This measures visits, not quiz completions or registered accounts.*

## Local development

1. Use Node.js 24 and npm (verified with Node.js 24.24.0 and npm 11.21.3). Before opening the app, point [the Firebase client configuration](src/lib/firebase/config.ts) to your own development project. Review any service endpoints you plan to use. Do not test against or deploy to the live project, and do not commit local configuration changes.
2. Install packages and start the app from the repository root:

   ```sh
   npm ci
   npm run dev
   ```

3. Open the URL printed by Vite. Use synthetic quiz questions and accounts. Run `npm run build` to build the frontend and `npm run preview` to preview that build locally.

Run `npm test -- --runInBand` for the checked-in Jest regression tests. Tests mock the Firebase callable and do not require production credentials.

**Credentials:** Do not put private provider keys in `VITE_*` variables; Vite exposes them to the browser. Leave provider keys unset for basic development and use a server-side integration for authenticated AI requests. Never publish secrets in issues or commits.

## Góp ý · Contributing

Open a [GitHub issue](https://github.com/ToanLee5433/QuizzTrivia_App/issues) with the feature or workflow, what you expected, what happened, and steps to reproduce. Include the browser and UI language if useful. Use sample data and redact personal information and secrets.

Small, focused pull requests are welcome. Describe the user-visible change, how you tested it, and whether both interface languages were checked when relevant.

## License

The original QuizzTrivia source code and accompanying documentation are licensed under the [MIT License](LICENSE). Third-party software (including packages in `node_modules/`), media, and other assets remain subject to their respective licenses.
