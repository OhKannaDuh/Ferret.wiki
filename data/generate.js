const input = __dirname;
const output = __dirname + "/..";

const fs = require("fs");
const handlebars = require("handlebars");

function load_json(name) {
  return JSON.parse(fs.readFileSync(`${input}/${name}.json`, "utf-8"));
}

function load_template(name) {
  return handlebars.compile(
    fs.readFileSync(`${input}/templates/${name}.tpl`, "utf-8"),
    {
      allowedProtoMethods: {
        join: true,
      },
    }
  );
}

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

handlebars.registerHelper("join", function (arr, separator) {
  return Array.isArray(arr) ? arr.join(separator || ", ") : "";
});

const data = {
  extensions: load_json("extensions"),
  templates: load_json("templates"),
  presets: load_json("presets"),
};

const templates = {
  extensions: load_template("extensions"),
  templates: load_template("templates"),
};

for (var extension of Object.values(data.extensions)) {
  const markdown = templates.extensions(extension);
  fs.writeFileSync(`${output}/Extension_${extension.path}.md`, markdown);
}

for (var template of Object.values(data.templates)) {
  const markdown = templates.templates(template);

  fs.writeFileSync(
    `${output}/Template_${template.path.replace("/", "_")}.md`,
    markdown
  );
}

for (var preset of Object.values(data.presets)) {
  const markdown = templates.templates(preset);
  fs.writeFileSync(
    `${output}/Preset_${preset.path.replaceAll("/", "_")}.md`,
    markdown
  );
}
