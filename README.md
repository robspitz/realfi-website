# RealFi Website

I am Head of Marketing at RealFi, and I own and built this website.

RealFi is taking a yield product from testnet to mainnet. The site had to explain the product clearly, build trust with partners, and turn interest into activated wallets. The launch I led marketing for brought in $5.6M deposited in month one (December 2026), with 3,195 activated wallets against a 2,000 target.

I am keeping this repo public as portfolio proof of the work - the site I owned, briefed, iterated on, and shipped changes to myself.

To be clear about scope: this is the marketing website, not the RealFi app. The app itself was rebuilt by developers, who owned the sensitive code. I owned the site and the growth around the launch - this repo is the evidence of that work, commit history included.

## What the site does

- Explains the RealFi yield product, including yield and APY comparison content to help people compare options
- Product pages that walk through how it works and who it is for
- A partner ecosystem section, with partner logos
- A partner-enquiry form for businesses that wanted to work with RealFi, backed by a database migration
- A live-data module, so key figures on the site could stay current
- Tests covering key parts of the site - 7 test files in total

## The evidence

- 336 commits in this repo (7 October to 23 December 2026), preserved in the history - the iteration is all there to read
- 137 files, including 7 test files
- Launch outcome: $5.6M deposited in month one (December 2026), 3,195 activated wallets against a 2,000 target ([RealFi on Token Terminal](https://tokenterminal.com/explorer/projects/realfi))
- Testnet to mainnet launch, with marketing led by me and this site owned and built by me

## My role

- Owned the website as Head of Marketing
- Wrote the briefs and decided what the site needed to say and do
- Iterated on copy, structure, and pages based on the launch
- Shipped changes myself with Lovable, rather than handing every update to an engineering queue

## Stack

- TypeScript and React 19
- TanStack Start and TanStack Router, with TanStack Query
- Vite
- Tailwind CSS 4, with Radix UI components and Lucide icons
- Supabase for the backend and partner-enquiry form data
- React Hook Form and Zod for forms and validation
- Recharts for charts
- Vitest and Testing Library for tests
- ESLint and Prettier

## Built with Lovable

This project was built with [Lovable](https://lovable.dev) and stayed in two-way sync with this repo - changes made in Lovable were committed here, and pushes to `main` synced back into Lovable.

## Running it locally

You need Node.js and npm.

```sh
git clone https://github.com/robspitz/realfi-website.git
cd realfi-website
npm i
npm run dev
```

Other scripts:

```sh
npm run build
npm run preview
npm run test
npm run lint
npm run format
```
