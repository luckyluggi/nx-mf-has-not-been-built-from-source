# Info
This is a projejct to reproduce the problems i have with setting up module federation in nx.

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