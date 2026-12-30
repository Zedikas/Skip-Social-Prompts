# Skip Social Prompts

[Install the userscript](https://raw.githubusercontent.com/Zedikas/Skip-Social-Prompts/main/Skip-Social-Prompts.user.js) · [Review the source](./Skip-Social-Prompts.user.js)

This Tampermonkey script displays links already included in two landing pages without asking you to paste an X post, follow accounts or join Telegram.

## Installation

1. Enable Tampermonkey in your browser and open the install link above.
2. Review the script and select **Install**. If the browser displays plain text, copy the entire script into a new Tampermonkey script, replace the template and save.
3. Allow the extension to run on the supported domains and reload the page.

## Supported pages

- `free-18-sites-ea.pages.dev` — Adults only. The directory appears after you manually confirm your age on the page.
- `all-in-one-netflixio.pages.dev` — Displays the external link already in the page. You decide whether to open it.

The script makes no network requests of its own. The original pages and external destinations may make requests. External destinations have not been verified.

## Testing and limitations

Version 1.0.0 was tested in Chromium using saved copies of both pages. Installation through Tampermonkey and iOS Safari has not been tested. Changes to the page layouts can stop the script from working. Disable the script and reload to restore the original pages.
