# Team project interview: AlexJsNett

- Candidate: Alex ([@AlexJsNett](https://github.com/AlexJsNett))
- Teammate: Vlad ([@IvanovVlad](https://github.com/IvanovVlad))

## Links

- Interview video (Alex is the candidate): https://drive.google.com/file/d/1DU-5zGTIlLWNPuev3uRKrzZeyGXROUFU/view?usp=drive_link
- Deployed app: https://alexjsnett.github.io/bazaario/
- Repository: https://github.com/AlexJsNett/bazaario
- Task board: https://github.com/users/AlexJsNett/projects/3

## About the project

Bazaario is a frontend-only online marketplace. The user can browse a product catalog with search, filters, sorting and pagination, open a product page with reviews and recommendations, add products to the cart and to favorites, and see the total price. Data is stored in the project (JSON files) and in `localStorage`.

Stack: TypeScript, Vite, Vitest, SCSS, ESLint, Prettier, Husky, commitlint, GitHub Actions, GitHub Pages.

## My contribution (Alex)

- Project setup: Vite, TypeScript, Vitest, SCSS, folder structure (#49)
- Design: DESIGN.md, logo, design tokens, UI kit page, Button and Input (#51, #52, #57, #58, #59)
- Docs and team rules: AGENTS.md, localStorage and types rules, `@` alias (#60, #62, #66, #78)
- Logic: favorites storage, catalog search, filters and sorting (#64, #65, #67)
- Pages: header and footer, About page, catalog page with state in the URL, product page with reviews and recommendations (#70, #71, #75, #80)
- Tests: unit tests for `getRecommendations` edge cases (#84)
- Code review of Vlad's pull requests, including the home page (#81)

## Teammate contribution (Vlad)

CI workflow, products data and images, router, price, badge and rating components, product card, cart, favorites page and home page (#61, #63, #68, #69, #72, #73, #74, #81).

## How we worked

- Tasks on a GitHub Projects board with statuses and assignees
- Feature branches, Conventional Commits, one pull request per task
- Every pull request needs 1 approval and passing checks (`ci-auto-test`, `pr-title`), squash merge
