# Repair Plugin

This plugin will automatically repair your gear at the start of Ferret's loop, whenever a piece of gear falls below the threshold property.

### Configuration
- `threshold`: `<integer>` (optional, default: 50) A percentage threshold, your gear will be repaired if it falls below this or matches it.

### Usage
As with all plugins, Repair is auto registered to ferret when required after requiring Ferret or a template.
```
require("Ferret/Plugins/Repair")
```

#### How to access properties
```
local ferret = require("Ferret/Templates/StellarCraftingRelic")
require("Ferret/Plugins/Repair")
ferret.plugins.repair.threshold = 20
```