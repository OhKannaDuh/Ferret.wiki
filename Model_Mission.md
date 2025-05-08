# Mission

Represents a Cosmic Exploration Mission


**See Also**: [MissionList]([Model/MissionList](https://github.com/OhKannaDuh/Ferret/wiki/Model_MissionList))

## Properties

- **`id`**: `integer`  
  Mission identifier

- **`name`**: `Translatable`  
  Localized name of the mission

- **`job`**: `integer`  
  Primary job for the mission

- **`class`**: `string`  
  Class type for the mission

- **`time_limit`**: `number`  
  Time limit to complete the mission

- **`silver_threshold`**: `number`  
  Minimum score required for silver rating

- **`gold_threshold`**: `number`  
  Minimum score required for gold rating

- **`has_secondary_job`**: `boolean`  
  True if a secondary job is required

- **`secondary_job`**: `integer | nil`  
  Optional secondary job

- **`cosmocredit`**: `number`  
  CosmoCredit reward value

- **`lunarcredit`**: `number`  
  LunarCredit reward value

- **`exp_reward`**: `table`  
  Experience rewards given for mission completion

- **`has_multiple_recipes`**: `boolean`  
  True if the mission supports multiple recipes

- **`multi_craft_config`**: `table`  
  Configuration for multi-crafting setup


## Methods

### ``




