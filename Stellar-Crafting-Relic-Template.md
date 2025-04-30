# Stellar Crafting Relic Template
**Supported Plugins:** [Repair](https://github.com/OhKannaDuh/Ferret/wiki/Repair-Plugin), [Extract Materia](https://github.com/OhKannaDuh/Ferret/wiki/Extract-Materia-Plugin), [Crafting Consumables](https://github.com/OhKannaDuh/Ferret/wiki/Crafting-Consumables-Plugin)

**Supported Lanuages:** `en`, `de`, `fr`, `jp`

### Configuration
- See: [[Global Configuration]]
- `blacklist`: <[MissionList]()> This is a blacklist to stop certain missions from being selected by the scorer. Usually this can be left blank as failed missions are automatically blacklisted.
- `auto_blacklist`: <boolean> `(optional, default: true)` Determines whether failed jobs are automatically added to your blacklist.
- `job_order` <integer[]> A table of job IDs, to determine the order in which jobs will be completed in. Any job at rank 9 relic will be skipped over. This can also usually be left as default (Which is the 8 crafting jobs in order), unless you wanted to do a specific class before another.

### Methods
- `StellarCraftingRelic:slow_mode()`: Adds a number of wait times between calls

### Usage
The most basic usage would look like this, and most additional configuration should go between the first line where we require our template and where we start:
```
local ferret = require("Ferret/Templates/StellarCraftingRelic")

ferret:start()
```

#### Setting up a black list
As mentioned this isn't usually needed, but can be done as follows:

```
--- This example will black list any missions that start with "A-3"
ferret.blacklist = ferret.cosmic_exploration.mission_list:filter(function (mission)
    return String:starts_with(mission.name:get(), "A-3")
end)
```
See [Mission List] and [Mission] for other methods and properties.

### Hooks
#### PRE_CRAFT

- `mission`: [[Mission]] The current selected mission

