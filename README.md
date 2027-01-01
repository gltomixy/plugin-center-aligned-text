# @tomix-jp/plugin-center-aligned-text

A NocoBase plugin to center-align text fields in tables and detail views.
Nocobase v2.x 
## Installation

### Method 1: Upload via Plugin Manager (Recommended)
1. Download the latest pre-built archive (`*.tar.gz` or `*.zip`) from the 
[Releases]([Releases](https://github.com/gltomixy/plugin-center-aligned-text) page.) page.
2. Open the **Plugin Manager** in NocoBase, click **Upload**, select the downloaded file, and enable the plugin.
3. Open **Column Settings**, go to **Field component**, and select **center-aligned**.

### Method 2: Place Source Code and Build
1. Place the source code in `packages/plugins/@tomix-jp/plugin-center-aligned-text`.
2. Run the following commands in your project root:
   ```bash
   yarn install
   yarn build @tomix-jp/plugin-center-aligned-text
   yarn nocobase pm add @tomix-jp/plugin-center-aligned-text
   yarn nocobase pm enable @tomix-jp/plugin-center-aligned-text
   ```

   ```
