# decky.win

My personal site and blog, built with [Astro](https://astro.build) and Tailwind CSS, with
[Bun](https://bun.com) 1.5 as the toolchain.

```sh
bun install
bun run dev        # http://localhost:4321
bun run build      # static site in dist/
bun run verify     # everything CI checks: format, lint, types, build
```

| Command         | What it does                                                            |
| --------------- | ----------------------------------------------------------------------- |
| `bun run fmt`   | Formats the project with `bun fmt` (`.astro` files go through Prettier) |
| `bun run lint`  | Runs `bun lint`; any warning fails                                      |
| `bun run check` | Type-checks `.ts` and `.astro` files with `bun check`                   |

## Where things are

- `src/content/blog/`: posts, as `.md` or `.mdx`. Set `draft: true` to keep one off the site.
- `src/data/projects.ts`: the featured projects, their screenshots and the other repositories.
- `src/assets/projects/`: the screenshots. Astro makes the smaller sizes at build time.
- `src/components/PhotoStack.astro`: the pile of photo prints the screenshots are shown in.

Pushing to `master` deploys to GitHub Pages.
