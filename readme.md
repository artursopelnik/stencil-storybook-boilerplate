![Animation in three steps. 1, build it once: a developer holds a building block next to a few lines of Stencil code. 2, see it in Storybook: the component in the light and the dark theme. 3, use it everywhere: the same component in React, Next.js, Vue, Angular and plain HTML.](docs/images/build-once.gif)

<h1 align="center">Stencil Storybook Boilerplate</h1>

<p align="center">
  <b>Build a component once. Use it in React, Next.js, Vue, Angular and plain HTML.</b><br>
  A design system starter with Stencil and Storybook, already wired together.<br>
  Free and open source.
</p>

<p align="center">
  <a href="https://artursopelnik.github.io/stencil-storybook-boilerplate/?path=/docs/components-mycomponent--docs"><b>Live Storybook</b></a> &bull;
  <a href="#what-you-get">What you get</a> &bull;
  <a href="#get-started">Get started</a> &bull;
  <a href="#whats-inside">What's inside</a> &bull;
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <a href="https://github.com/artursopelnik/stencil-storybook-boilerplate/actions/workflows/workflow.yml"><img src="https://github.com/artursopelnik/stencil-storybook-boilerplate/actions/workflows/workflow.yml/badge.svg" alt="Build and deploy to GitHub Pages"></a>
  <a href="https://github.com/stenciljs/core"><img src="https://img.shields.io/badge/Stencil-4-5851ff" alt="Stencil 4"></a>
  <a href="https://github.com/storybookjs/storybook"><img src="https://img.shields.io/badge/Storybook-11-ff4785" alt="Storybook 11"></a>
  <a href="LICENSE.txt"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
</p>

## What you get

- **Packages for React, Vue and Angular**, generated from your Stencil components. You write no wrappers by hand.
- **Server-side rendering** for Next.js, including the App Router.
- **Storybook 11** with a light and a dark theme. Changes show up when you save, accessibility checks are built in.
- **Design tokens** in the [DTCG format](https://styledictionary.com/info/dtcg/). Change a color once, and it changes in every component.
- **Typed props and events**, from the component to the framework.
- **One `aria` prop** for accessibility. It takes an object or a JSON string and reports invalid attributes in the console.

## Get started

You need [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) 24, the version in [`.nvmrc`](.nvmrc).

**1. Get the code.** [Use this template](https://github.com/artursopelnik/stencil-storybook-boilerplate/generate) to start your own repository, or clone it:

```bash
git clone https://github.com/artursopelnik/stencil-storybook-boilerplate.git
cd stencil-storybook-boilerplate
```

**2. Install and build:**

```bash
npm install
npm run build
```

**3. Start Storybook.** It opens on [localhost:6006](http://localhost:6006) and follows your changes to the components:

```bash
cd packages/storybook
npm run storybook
```

**Add your own component:**

```bash
cd packages/core
npm run generate
```

Found it useful? A star helps others find it.

## What's inside

A monorepo with [Lerna](https://lerna.js.org/):

| Package                                                                         | What it is for                                                                                                 |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [`core`](packages/core)                                                         | Your components, written in Stencil                                                                            |
| [`design-tokens`](packages/design-tokens)                                       | Colors, spacing and sizes, built with [Style Dictionary](https://github.com/style-dictionary/style-dictionary) |
| [`storybook`](packages/storybook)                                               | Docs and examples                                                                                              |
| [`react`](packages/react), [`vue`](packages/vue), [`angular`](packages/angular) | Generated packages for each framework                                                                          |

Also on board: [Vite 8](https://github.com/vitejs/vite), TypeScript, ESLint, Prettier and [Playwright](https://playwright.dev/).

## FAQ

<details>
<summary><b>Why Stencil and not Lit?</b></summary>

Both are good. We chose Stencil because it generates the framework packages for us, and because its React output brings server-side rendering for Next.js.

Lit can render on the server in Next.js too, but its package [`@lit-labs/nextjs`](https://www.npmjs.com/package/@lit-labs/nextjs) is still a Lit Labs project, which may change or stop being supported. Lit fits better with Storybook and Vite out of the box. This boilerplate closes that gap for Stencil.

More in the [blog post](https://www.designsystemscollective.com/how-to-use-storybook-with-stencil-in-2025-and-why-lit-isnt-the-best-choice-81fb5c2d521e) from 2025.

</details>

<details>
<summary><b>Why not the official Storybook plugin for Stencil?</b></summary>

As of December 2026, [`@stencil/storybook-plugin`](https://www.npmjs.com/package/@stencil/storybook-plugin) is not finished. Its own readme says "don't use it yet". In our test with Storybook 11, the build failed as soon as Storybook lived in its own package, as it does here. We will switch once the plugin is ready.

</details>

<details>
<summary><b>Can I run Storybook without watching the components?</b></summary>

Yes. Use `npm run storybook.run` in `packages/storybook`. It only follows changes to the stories.

</details>

<details>
<summary><b>Where do I change the colors?</b></summary>

In [`tokens.json`](packages/design-tokens/tokens/tokens.json). Then run `npm run build` in the main folder.

</details>

## Contributing

[Pull requests](https://github.com/artursopelnik/stencil-storybook-boilerplate/pulls) are welcome. For bigger changes, please open an [issue](https://github.com/artursopelnik/stencil-storybook-boilerplate/issues) first, and update the tests.

Built by [Artur Sopelnik](https://artursopelnik.de) ([LinkedIn](https://www.linkedin.com/in/artur-sopelnik-b93656110/), [me@artursopelnik.de](mailto:me@artursopelnik.de)).

[MIT License](LICENSE.txt)
