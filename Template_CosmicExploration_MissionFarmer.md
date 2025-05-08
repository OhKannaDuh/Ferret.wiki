# Cosmic Exploration: Mission Farmer

**Path**: `Ferret/Templates/CosmicExploration/MissionFarmer`


**Supported Extensions**: [CraftingConsumables](https://github.com/OhKannaDuh/Ferret/wiki/Extension_CraftingConsumables), [ExtraceMateria](https://github.com/OhKannaDuh/Ferret/wiki/Extension_ExtraceMateria), [Repair](https://github.com/OhKannaDuh/Ferret/wiki/Extension_Repair)

**Supported Languages**: `en`, `de`, `fr`, `jp`

**Presets**: [PointFarm](https://github.com/OhKannaDuh/Ferret/wiki/Preset_PointFarm)


This template will try to run missions in your configured whitelist (mission_list), abnadoning missions to refresh the list if required.


## Configuration

- **`mission_list`**: `MissionList`  
  This is a whitelist for missions for the farming script to run, likely created with &#x60;CosmicExploration:create_mission_list&#x60;, &#x60;CosmicExploration:create_mission_list_from_names&#x60; or &#x60;CosmicExploration&#x60;:create_mission_list_from_ids&#x60;

- **`mission_order`**: `MissionOrder`  
  Either &#x60;MissionOrder.TopPriority&#x60; or &#x60;MissionOrder.Random&#x60;, with the former trying to priorities missions at the top of your &#x60;mission_list&#x60; and the former being random.


## Usage

The most basic usage would look like this, and most additional configuration should go between the first line where we require our template and where we set the job and mission list
```
local ferret = require("Ferret/Templates/CosmicExploration/MissionFarmer")

ferret.mission_list = CosmicExploration:create_mission_list(function(mission)
    return mission.class ~= "A"
end)

ferret:start()
```

### Examples

#### Mission list from names

```
ferret.mission_list = CosmicExploration:create_mission_list_from_names({
    "A-1: High-grade Paper",
    "A-1: Specialized Materials I",
    "Heat-resistant Resin",
    "A-1: Starship Insulation",
})
```

#### Mission list from ids

```
ferret.mission_list = CosmicExploration:create_mission_list_from_ids({
    23,
    35,
    17,
    24,
})
```


