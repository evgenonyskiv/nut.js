# @evgenonyskiv/libnut-native

This is a placeholder native addon configured for prebuilt binaries using prebuildify.

Replace `src/addon.cpp` with the real implementation and adjust `binding.gyp` accordingly.

Scripts:
- `pnpm run prebuild` – builds prebuilt binaries into `prebuilds/` for Node 18/20/22
- `pnpm pack` / `pnpm publish` – will include `prebuilds/` via `prepack`

Runtime loading uses `node-gyp-build` to resolve the correct `.node` file per platform/arch.

Usage example (placeholder):

```js
const addon = require('@evgenonyskiv/libnut-native');
console.log(addon.hello());
```

Publishing:
- Create a tag like `libnut-native-v0.1.0` and push it.
- GitHub Actions will build prebuilds on Linux/macOS/Windows for Node 18/20/22 and publish the package to npm (requires `NPM_TOKEN` secret).

