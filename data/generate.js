const input = __dirname;
const output = __dirname + "/..";

const fs = require("fs");

require("./handlebars_helpers");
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

const data = {
  extensions: load_json("extensions"),
  templates: load_json("templates"),
  presets: load_json("presets"),
};

const templates = {
  extensions: load_template("extensions"),
  templates: load_template("templates"),
  sidebar: load_template("sidebar"),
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

const extensions = [];
data.extensions.forEach((extension) => {
  extensions.push({
    name: extension.name,
    link: `https://github.com/OhKannaDuh/Ferret/wiki/Extension_${extension.path})`,
  });
});

const ferretTemplates = [];
data.templates.forEach((extension) => {
  ferretTemplates.push({
    name: extension.name,
    link: `https://github.com/OhKannaDuh/Ferret/wiki/Template_${extension.path.replaceAll(
      "/",
      "_"
    )})`,
  });
});

const sidebar = templates.sidebar({
  extensions,
  templates: ferretTemplates,
});

fs.writeFileSync(`${output}/_Sidebar.md`, sidebar);
