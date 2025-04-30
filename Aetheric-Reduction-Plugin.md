# Aetheric Reduction Plugin

This plugin will reduce items in your inventory upon reaching a number of remaining free slots in your inventory.

### Configuration
- `reduce_at`: `<integer>` (optional, default: 10) The number of free spaces in your inventory to reduce at.
### Usage
As with all plugins,Aetheric Reduction is auto registered to ferret when required after requiring Ferret or a template.
```
require("Ferret/Plugins/AethericReduction")
```

#### Configuring
```
local ferret = require("Ferret/Templates/StellarCraftingRelic")
require("Ferret/Plugins/AethericReduction")
ferret.plugins.aetheric_reduction.reduce_at = 15
```