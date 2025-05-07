# {{name}}

{{#each description}}
{{this}}

{{/each}}

{{#if config}}
## Configuration

{{#each config}}
- **`{{key}}`**: `{{type}}`{{#if optional}} *(optional, default: `{{{default}}}`)*{{/if}}  
    {{#each description}}
    {{this}}

    {{/each}}

{{/each}}
{{/if}}

{{#if advanced_config}}
## Advanced Configuration

{{#each advanced_config}}
- **`{{key}}`**: `{{type}}`{{#if optional}} *(optional, default: `{{{default}}}`)*{{/if}}  
    {{#each description}}
    {{this}}

    {{/each}}

{{/each}}
{{/if}}
