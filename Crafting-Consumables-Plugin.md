# Crafting Consumables Plugin

This plugin will automatically use crafting consumables (food and medicine/potions) when it is alerted that a craft is about to start. Can be configured to use food, medicine or both.

### Configuration
- `food`: `<string>` (optional, default: '') The name of the food item to use in your locale. Add " <HQ>" to the end to use high quality, check Usage below.
- `food_threshold`: `<integer>` (optional, default: 5) If you food buff is at or below this amount, more will be consumed.
- `medicine`: `<string>` (optional, default: '') The name of the medicineitem to use in your locale. Add " <HQ>" to the end to use high quality, check Usage below.
- `medicine_threshold`: `<integer>` (optional, default: 5) If you medicine buff is at or below this amount, more will be consumed.
- `should_eat` and `should_drink` `<function>` These are functions that are both called before their respective action, you can overide them to control under which circumstances you eat and drink at. Each of the is passed a the plugin and a context object, see the `#hooks/PRE_CRAFT` section of your templates wiki page for what this context contains. More details below,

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

#### should_eat and should_drink example
If you're using these configurables with the [Stellar Crafting Relic Automation](https://github.com/OhKannaDuh/Ferret/wiki/Stellar-Crafting-Relic-Template) then you might use them like this:
```
ferret.plugins.crafting_consumables.should_drink = function(_, context) 
        if not context.mission then
            return false
        end

        return mission.class == 'A'
end
```
The above example would only drink on A class missions
