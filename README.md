# [JSON tools](index.html)

[**Browse all 20 tools**](https://originalweb.github.io/) · [JSON formatter & validator](https://originalweb.github.io/json-formatter/)

**Validate & format** · **Minify**

Check one JSON value. Formatting preserves numeric precision, duplicate keys and string escapes.

Open [index.html](index.html) on GitHub, choose **Download raw file**, then open the saved file in your browser. The example loads automatically. Replace it with your own input to see the result. Processing stays in the tab.

Try pasting `[9007199254740993]`. The formatter keeps every digit by working directly with the original text after syntax validation.

Built by [Tara Swain](https://github.com/taraswain).

## Development

Open the HTML directly in a modern browser. Run `node checks.mjs` from the repository root with Node 20 or newer. No installation is required. Tests read the actual inline transformation functions from the HTML.

Input is limited to 200,000 characters. Processing is local and the tools do not save input. Use only synthetic samples in bug reports. Include your browser, steps, expected result and actual result.

The tool code is available under the MIT license.
