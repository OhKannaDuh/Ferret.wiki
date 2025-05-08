const handlebars = require("handlebars");

handlebars.registerHelper("extension_links", function (extensions) {
  if (!Array.isArray(extensions)) return "";
  return extensions
    .map(
      (ext) =>
        `[${ext}](https://github.com/OhKannaDuh/Ferret/wiki/Extension_${ext})`
    )
    .join(", ");
});

handlebars.registerHelper("preset_links", function (presets) {
  if (!Array.isArray(presets)) return "";
  return presets
    .map(
      (ext) =>
        `[${ext}](https://github.com/OhKannaDuh/Ferret/wiki/Preset_${ext})`
    )
    .join(", ");
});

handlebars.registerHelper("template_link", function (name) {
  return `[${name.replace(
    "_",
    "/"
  )}](https://github.com/OhKannaDuh/Ferret/wiki/Template_${name})`;
});

handlebars.registerHelper("_link", function (name) {
  return `[${name.replace(
    "_",
    "/"
  )}](https://github.com/OhKannaDuh/Ferret/wiki/${name})`;
});

handlebars.registerHelper("join", function (arr, separator) {
  return Array.isArray(arr) ? arr.join(separator || ", ") : "";
});

handlebars.registerHelper("arrayify", function (value) {
  return Array.isArray(value) ? value : [value];
});
