<a href="https://samerlul.github.io/Voslund/"><img src="assets/voslund.jpg" alt="Voslund — a launcher for Minecraft: Java Edition" width="100%"></a>

<p align="center">
  <a href="https://samerlul.github.io/Voslund/"><strong>Website</strong></a> &nbsp; · &nbsp;
  <a href="https://samerlul.github.io/Voslund/#screenshots">Launcher tour</a> &nbsp; · &nbsp;
  <a href="https://samerlul.github.io/Voslund/performance.html">Speed tests</a> &nbsp; · &nbsp;
  <a href="https://samerlul.github.io/Voslund/release.html">Release notes</a> &nbsp; · &nbsp;
  <a href="https://github.com/samerlul/Voslund/issues">Issues</a>
</p>

**Voslund** is an independent Minecraft: Java Edition launcher for Windows x64. Keep your survival world, a heavily modded pack and a clean test setup side by side. Each instance has its own game version, loader and mods.

> [!NOTE]
> **Development preview · 0.1.0-dev.13**<br>
> This repository contains the website, screenshots and benchmark data. This preview has no public installer. Microsoft sign-in and Play are disabled in this build.

[![Voslund home screen with the Coastal Retreat landscape, pinned instances and quick actions](assets/home.png)](https://samerlul.github.io/Voslund/#screenshots)

## One setup for each world

- **Try a change safely.** Copy an instance before swapping mods. Preview files before importing a setup and keep the original in place.
- **Find compatible mods.** Browse Modrinth by game version and loader. Choose Fabric, Forge, NeoForge, Quilt or vanilla, and manage Java per instance.
- **Get back to a favorite.** Pin the packs you use most. Switch between the [grid](assets/grid.png) and [compact list](assets/list.png) without losing your search.

## How fast does it open?

Voslund reached an enabled **New instance** button in **475.2 ms** at the median. That took **26% less time** than Launcher A and **37% less** than Launcher B.

| Windows launcher | Median ready time |
| :--- | ---: |
| **Voslund** | **475.2 ms** |
| Launcher A | 643.8 ms |
| Launcher B | 752.5 ms |

Each launcher ran 20 warm starts on the same PC, signed out with an empty library. A showed an offline warning. B’s timing includes dismissing a setup prompt. These measurements cover launcher readiness only.

[Read the test method](https://samerlul.github.io/Voslund/performance.html) · [Inspect the raw samples](Voslund-dev13-samples.csv)

## Help improve Voslund

[Open an issue](https://github.com/samerlul/Voslund/issues/new) with the steps to reproduce a problem, what you expected and what happened. Include your Windows version and the relevant build or browser. Remove account details, tokens and personal file paths from screenshots and logs.

For website changes, open `index.html` in a browser. The site uses plain HTML, CSS and JavaScript. Check your changes on a phone-sized screen and a desktop before opening a pull request.

[Privacy](https://samerlul.github.io/Voslund/privacy.html) · [Terms](https://samerlul.github.io/Voslund/terms.html)

Voslund is not an official Minecraft product. It is not approved by or associated with Mojang or Microsoft.
