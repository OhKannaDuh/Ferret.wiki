# Cosmic Exploration: Relic Automator

**Path**: `Ferret/Templates/CosmicExploration/RelicAutomator`


**Supported Extensions**: [CraftingConsumables](https://github.com/OhKannaDuh/Ferret/wiki/Extension_CraftingConsumables), [ExtraceMateria](https://github.com/OhKannaDuh/Ferret/wiki/Extension_ExtraceMateria), [Repair](https://github.com/OhKannaDuh/Ferret/wiki/Extension_Repair)

**Supported Languages**: `en`, `de`, `fr`, `jp`


**See Also**:  [Mission]([Model/Mission](https://github.com/OhKannaDuh/Ferret/wiki/Model_Mission)),   [MissionList]([Model/MissionList](https://github.com/OhKannaDuh/Ferret/wiki/Model_MissionList)) 

This template will farm crafting relics for each of your jobs, upgrading them ay Researchingway along the way. Once a relic is finished it will move onto the next job.

Missions are chosen using an algorith based on how much exp them mission gives and the amounts of exp tou need.


## Configuration

- **`black_list`**: `MissionList`  
  This is a that will prevent missions from being chosen by the mission choosing algorithm.&#x60;

- **`job_order`**: `Job[]`  
  A table of job IDs, to determine the order in which jobs will be completed in.
Any job at rank 9 relic will be skipped over. This can also usually be left as default (Which is the 8 crafting jobs in order), unless you wanted to do a specific class before another.

- **`auto_blacklist`**: `boolean`  
  Determines whether failed jobs are automatically added to your blacklist.


## Usage

The most basic usage would look like this, and most additional configuration should go between the first line where we require our template and where we start:
```
local ferret = require("Ferret/Templates/CosmicExploration/RelicAutomator")

ferret:start()
```

### Examples

#### Setting up a black list

As mentioned this isn't usually needed, but can be done as follows:

```
--- This example will black list any missions that start with "A-3"
ferret.blacklist = ferret.cosmic_exploration.mission_list:filter(function (mission)
    return String:starts_with(mission.name:get(), "A-3")
end)
```


## Events

### `PRE_CRAFT`

**Context:**
- **`mission`**: `Mission`  
  The active mission.


