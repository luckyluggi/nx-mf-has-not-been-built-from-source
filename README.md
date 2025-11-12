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
10. run nx migrate (just to be shure)
11. Serve the shop again via `pnpx nx serve shop` after
    1.  adding all remotes the `remotes` array in `apps\hosts\blog\module-federation.config.ts`

## Problem

Now after 9. i get errors like that one:
```
src/app/app.tsx(7,16): error TS6305: Output file 'C:/dev/_try/org/apps/remotes/shop/dist/remote-entry.d.ts' has not been built from source file 'C:/dev/_try/org/apps/remotes/shop/src/remote-entry.ts'.
src/app/app.tsx(10,16): error TS6305: Output file 'C:/dev/_try/org/apps/remotes/todo/dist/remote-entry.d.ts' has not been built from source file 'C:/dev/_try/org/apps/remotes/todo/src/remote-entry.ts'.
```

Even if i run `pnpx nx reset` and then `pnpx nx run-many -t build` and all projects build successfully.
When i then run `pnpx nx serve shop` i still get the "has not been built from source file" error.

Now when i add both remotes to the `remotes` array (like i did in 11.) in `apps\hosts\blog\module-federation.config.ts` i can run serve the shop.
But then i get this error in the browser:
```
Uncaught runtime errors:
×
ERROR
dispatcher.getOwner is not a function
TypeError: dispatcher.getOwner is not a function
    at getOwner (http://localhost:4200/main.js:11061:54)
    at __webpack_modules__.../../../node_modules/.pnpm/react@19.2.0/node_modules/react/cjs/react.development.js.exports.createElement (http://localhost:4200/main.js:11950:9)
    at BrowserRouter (http://localhost:4200/main.js:8512:58)
    at l5 (http://localhost:4202/397.08e15caa8092baa2.js:1:51100)
    at o_ (http://localhost:4202/397.08e15caa8092baa2.js:1:71494)
    at oq (http://localhost:4202/397.08e15caa8092baa2.js:1:82524)
    at iw (http://localhost:4202/397.08e15caa8092baa2.js:1:116157)
    at http://localhost:4202/397.08e15caa8092baa2.js:1:116002
    at ik (http://localhost:4202/397.08e15caa8092baa2.js:1:116010)
    at ii (http://localhost:4202/397.08e15caa8092baa2.js:1:112166)
```
I think this might be a singleton issue, but since all package should be singleton by defauls in this nx/module-federation setup (right?) i dont know why that happens.

## System info
- OS: Windows
- Pnpm : 10.11.0
- Node: v24.11.0
- nx: v22.0.3