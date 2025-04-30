# Stellar Missions Template
**Supported Plugins:** [Repair](https://github.com/OhKannaDuh/Ferret/wiki/Repair-Plugin), [Extract Materia](https://github.com/OhKannaDuh/Ferret/wiki/Extract-Materia-Plugin), [Crafting Consumables](https://github.com/OhKannaDuh/Ferret/wiki/Crafting-Consumables-Plugin)

**Supported Lanuages:** `en`, `de`, `fr`, `jp`

### Configuration
- See: [[Global Configuration]]
- `StellarMissions.mission_list`: [[MissionList]] This is a whitelist for missions for the farming script to run, likely created with `StellarMissions:create_job_list`, `StellarMissions:create_job_list_by_names` or `StellarMissions:create_job_list_by_ids`.
- `StellarMissions.mission_order`: `MissionOrder` Either `MissionOrder.TopPriority` or `MissionOrder.Random`, with the former trying to priorities missions at the top of your `mission_list` and the former being random.

### Methods
- `StellarMissions:slow_mode()`: Adds a number of wait times between calls
- `StellarMissions:create_job_list(function(<[Mission]>): <bool>): <MissionList>`: Create a mission list from a callback function, that takes in a `Mission` object and returns a `bool`, returning true will add the relevant mission to a `MissionList` that it returns.
- `StellarMissions:create_job_list_from_names(<string[]>): <MissionList>`: Takes in a case-insensitive array of mission names, and creates a `MissionList` where they match.
- `StellarMissions:create_job_list_from_ids(<int[]>): <MissionList>`: Takes in an array of mission ids, and creates a `MissionList` where they match.


### Usage
The most basic usage would look like this, and most additional configuration should go between the first line where we require our template and where we set the job and mission list:
```
local ferret = require("Ferret/Templates/StellarMissions")

ferret.job = GetClassJobId()
ferret.mission_list = ferret:create_job_list(function(mission) 
    return mission.class ~= "A"
end)

ferret:start()
```

#### Mission list from names
```
ferret.mission_list = ferret:create_job_list_by_names({
    "A-1: High-grade Paper",
    "A-1: Specialized Materials I",
    "Heat-resistant Resin",
    "A-1: Starship Insulation",
})
```
#### Mission list from ids
```
ferret.mission_list = ferret:create_job_list_by_names({
    23,
    35,
    17,
    24,
})
```