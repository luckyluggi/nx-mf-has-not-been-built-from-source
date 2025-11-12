# Info

This is a project to reproduce the problems i have with setting up module federation in nx.
I am sorry for adding that many apps and libs, but i think the problem does only occur when having multiple libs and appps that depend on each other.
But i still think that this is not an overly complex or special project.

## Reproduction steps

1. Init the nx Monotepo via `pnpx create-nx-workspace --pm pnpm --workspaces` with 
   1. Where would you like to create your workspace? -> `org`
   2. Which stack do you want to use? -> `None`
   3. Would you like to use Prettier for code formatting? -> `No`
   4. Which AI agents, if any, would you like to set up? -> `Cursor`, `Github Copilot for VsCode`
   5. Which CI provider would you like to use? -> `Do it Later`
   6. Would you like remote caching to make your build faster? -> `No`
2. Add nx react package via `pnpm add @nx/react -D`
3. Init the host application via `pnpx nx g @nx/react:host apps/hosts/blog` with
   1. Which stylesheet format would you like to use? -> `Css`
   2. Which E2E test runner would you like to use? -> `none`
   3. Which bundler do you want to use to build the application? -> `rspack`
4. Init the 1st remote via `pnpx nx g @nx/react:remote apps/remotes/shop` with
   1. Which stylesheet format would you like to use? -> `None`
   2. Which E2E test runner would you like to use? -> `None`
   3. Which bundler do you want to use to build the application? -> `rspack`
4. Init the 2nd remote via `pnpx nx g @nx/react:remote apps/remotes/todo` with
   1. Which stylesheet format would you like to use? -> `None`
   2. Which E2E test runner would you like to use? -> `None`
   3. Which bundler do you want to use to build the application? -> `rspack`
5. Init auth lib via `pnpx nx g @nx/react:library libs/auth` with
   1. What unit test runner should be used? -> `vite`
   2. What unit test runner should be used? -> `none`
6. Serve the shop app via `pnpx nx serve shop` after
   1. adding routes and layouts to blog, shop and todos
   2. adding workspace deps in `apps\hosts\blog\package.json`
   3. adding `dependsOn` `blog:serve` in `apps\remotes\shop\package.json` and `apps\remotes\todo\package.json`
   4. running `pnpm i` and `pnpx nx reset`
7. Init design-system lib via `pnpx nx g @nx/react:library libs/design-system` with
   1. Which bundler would you like to use to build the library? -> `vite`
8. Init utils lib via `pnpx nx g @nx/js:library libs/utils` with
   1. Which bundler would you like to use to build the library? -> `vite`
   2. Which linter would you like to use? -> `eslint`
   3. Which unit test runner would you like to use? -> `none`
9. Serve the shop again via `pnpx nx serve shop` after
   1.  adding components and functions to the design-system, utils and auth libs
   2.  using these componens in libs, host and remotes
   3.  updating the dependencies in the respective package.json files
   4. running `pnpm i` and `pnpx nx reset`
