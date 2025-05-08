# {{name}}

{{#if description}}
{{#each (arrayify description)}}
{{this}}

{{/each}}
{{/if}}

{{#if see}}
**See Also**: {{#each see}}[{{name}}]({{_link link}}){{#unless @last}}, {{/unless}}{{/each}}
{{/if}}

{{#if properties}}
## Properties

{{#each properties}}
- **`{{name}}`**: `{{type}}`  
  {{#each (arrayify description)}}
  {{this}}
  {{/each}}

{{/each}}
{{/if}}

{{#if methods}}
## Methods

{{#each methods}}
### `{{signature}}`

{{#if return_type}}
**Returns**: `{{return_type}}`  
{{/if}}

{{#each (arrayify description)}}
{{this}}
{{/each}}

{{/each}}
{{/if}}
