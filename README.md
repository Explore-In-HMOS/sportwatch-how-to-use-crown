> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS Index](https://github.com/Explore-In-HMOS/hmos-index).
>
> **Catalog:** See this project with related samples on the [catalog website](https://explore-in-hmos.github.io/projects/sportwatch-how-to-use-crown/), or [browse all samples](https://explore-in-hmos.github.io/). New here? Read the [introduction article](https://medium.com/huawei-developers/600-open-source-samples-for-building-harmonyos-apps-24bbb370caf6).

# How to Use Crown

This codelab demonstrates how to implement hardware-level interactions on Huawei SportWatch devices. You’ll learn how to bind the Digital Crown (Rotating Crown) to UI components and provide Haptic Feedback (vibration) using the SportWatch JavaScript framework.

# Preview

<div align="left">
    <img src="screenshots/ss1.png" width="25%" />
    <img src="screenshots/ss2.png" width="25%" />
    <img src="screenshots/ss3.png" width="25%" />
</div>

# Use Cases
* Precise Input: Incrementing/decrementing Sudoku cell values using the physical rotating crown.

* Haptic Feedback: Providing a "mechanical click" feel via the vibration motor whenever a value changes.

* Focus Management: Programmatically transferring hardware input focus between different UI elements.

* Efficient UI State: Updating deep-nested grid values in a lightweight environment.

# Tech Stack
**Languages**: JavaScript (JS), HTML, CSS
**Frameworks**: HarmonyOS SDK 5.0.0(12)  
**Tools**: DevEco Studio 6.0.0

# Directory Structure
```
entry\src\main\js
├───js
│   └───MainAbility
│       │   app.js
│       │
│       ├───i18n
│       │       en-US.json
│       │       zh-CN.json
│       │
│       └───pages
│           └───index
│                   index.css
│                   index.hml
│                   index.js
│
└───resources
    ├───base
    │   ├───element
    │   │       string.json
    │   │
    │   └───media
    │           icon.png
    │           icon_small.png
    │
    └───rawfile

```

# Constraints and Restrictions

## Supported Device
- Huawei Sport (Lite) Watch GT 4/5/6
- Huawei Sport (Lite) GT4/5 Pro
- Huawei Sport (Lite) Fit 3/4
- Huawei Sport (Lite) D2
- Huawei Sport (Lite) Ultimate

# License

**How to Use Crown Codelab** is distributed under the terms of the **MIT License**.  
See the [LICENSE](LICENSE) file for more information.  