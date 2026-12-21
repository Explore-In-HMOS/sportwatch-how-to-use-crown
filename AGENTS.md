# How to Use Crown

SportWatch codelab for rotating crown input. One page shows two boxes; tap one to select it, then turn the crown to change its value from 0 to 6 (0 is shown as empty). A hidden slider receives the crown events. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, FA model). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | HarmonyOS, compatible 5.0.0(12), no target set (`build-profile.json5`) |
| System modules | None imported. Uses the `slider` component and its `rotation({ focus })` method |
| Permissions | None |
| Supported devices (README) | Huawei Watch GT 4/5/6, GT 4/5 Pro, Watch Fit 3/4, Watch D2, Watch Ultimate |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | Bundle name, device type, ability, page list |
| `entry/src/main/js/MainAbility/pages/index/index.js` | Box values, selection, crown focus on and off, `handleCrownChange` |
| `entry/src/main/js/MainAbility/pages/index/index.hml`, `index.css` | Hidden slider under the box layer; styles fixed at 454 x 454 px |
| `entry/src/main/js/MainAbility/i18n/` | Default template strings (`hello`, `world`); no page uses them |

## How the crown input works

- The slider with `ref="crownProxy"` is 1 x 1 px with opacity 0. `this.$refs.crownProxy.rotation({ focus: true })` gives it the crown, and its `onchange` event delivers the value.
- Focus is requested in `onShow` and after each selection, and released in `onHide` and `onDestroy`. Keep these pairs.
- Both boxes share the one slider and its value is not set when the selection changes. The next turn therefore continues from the last slider position, not from the value of the selected box.
- Until a box is selected (`selectedBoxIndex` is -1), crown turns are ignored but still move the slider.
- The range comes from `min` and `max` on the slider.

## Build and run

1. Open the repository root in DevEco Studio 6.0.0 or later and let it sync.
2. `signingConfigs` in `build-profile.json5` is empty. Set up signing in DevEco Studio before installing on a watch: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).
3. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools.
4. Crown input needs a SportWatch with a rotating crown, or an emulator that simulates it.

## Conventions

- There is no vibration code here, although the README mentions haptic feedback. It would need `@system.vibrator` and its permission.
- Lite JS only: no `@kit.*` imports and no ArkUI components. Use `@system.*` modules for device features.
- Write "SportWatch" in this repo, not "Lite Wearable". Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", never "HarmonyOS NEXT" or "Harmony OS".
- The first line of `README.md` is the catalog index note; keep it first.
- Titles of how-to repos use "How To ..." with every word capitalized.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) 2026 Explore-In-HMOS`.
