# {{name}}

**Path**: `Ferret/Templates/{{path}}`

{{#if parent}}
**Temaplate**: {{{template_link parent}}}
{{/if}}

{{#if supported_extensions}}
**Supported Extensions**: {{{extension_links supported_extensions}}}
{{/if}}

{{#if supported_languages}}
**Supported Languages**: `{{{join supported_languages "`, `"}}}`
{{/if}}

{{#if presets}}
**Presets**: {{{preset_links presets}}}
{{/if}}

{{#if see}}
**See Also**: {{#each see}} [{{name}}]({{_link link}}){{#unless @last}}, {{/unless}} {{/each}}
{{/if}}

{{#each description}}
{{this}}

{{/each}}

{{#if config}}
## Configuration

{{#each config}}
- **`{{key}}`**: `{{type}}`  
  {{#each description}}{{this}}
  {{/each}}

{{/each}}
{{/if}}

{{#if usage}}
## Usage

{{#each usage.description}}
{{{this}}}
{{/each}}

{{#if usage.segments}}
### Examples

{{#each usage.segments}}
#### {{name}}

{{#each description}}
{{{this}}}
{{/each}}

{{/each}}
{{/if}}
{{/if}}

{{#if events}}
## Events

{{#each events}}
### `{{event}}`

{{#if context}}
**Context:**
{{#each context}}
- **`{{key}}`**: `{{type}}`  
  {{#each description}}{{this}}
  {{/each}}

{{/each}}
{{/if}}

{{/each}}
{{/if}}