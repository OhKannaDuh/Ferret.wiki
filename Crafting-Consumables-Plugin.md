# Crafting Consumables Plugin

This plugin will automatically use crafting consumables (food and medicine/potions) when it is alerted that a craft is about to start. Can be configured to use food, medicine or both.

### Configuration
- `food`: `<string>` (optional, default: '') The name of the food item to use in your locale. Add " <HQ>" to the end to use high quality, check Usage below.
- `food_threshold`: `<integer>` (optional, default: 5) If you food buff is at or below this amount, more will be consumed.
- `medicine`: `<string>` (optional, default: '') The name of the medicineitem to use in your locale. Add " <HQ>" to the end to use high quality, check Usage below.
- `medicine_threshold`: `<integer>` (optional, default: 5) If you medicine buff is at or below this amount, more will be consumed.

### Usage
As with all plugins, Crafting Consumables is auto registered to ferret when required after requiring Ferret or a template. However if neither `food` or `medicine` is configured, then it will do nothing.
```
require("Ferret/Plugins/CraftingConsumables")
```

#### Configuring
```
local ferret = require("Ferret/Templates/StellarCraftingRelic")
require("Ferret/Plugins/CraftingConsumables")
ferret.plugins.crafting_consumables.food = "Rroneek Steak <HQ>"
ferret.plugins.crafting_consumables.medicine = "Cunning Craftsman's Tisane <HQ>"
ferret.plugins.crafting_consumables.medicine_threshold = 1
```