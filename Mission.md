# Mission
A class representing a single Cosmic Exploration mission.

## Properties

### id
`id: integer`

The unique identifier for the mission.

### name
`name: Translatable`

The translatable name of the mission.

### job
`job: integer`

The job required to undertake the mission.

### class
`class: string`

The class of the mission.

### time_limit
`time_limit: number`

The maximum time allowed to complete the mission.

### silver_threshold
`silver_threshold: number`

Score threshold for achieving a silver rating.

### gold_threshold
`gold_threshold: number`

Score threshold for achieving a gold rating.

### has_secondary_job
`has_secondary_job: boolean`

Whether the mission has a secondary job requirement.

### secondary_job
`secondary_job: integer | nil`

The secondary job if applicable.

### cosmocredit
`cosmocredit: number`

Cosmocredit reward value.

### lunarcredit
`lunarcredit: number`

Lunarcredit reward value.

### exp_reward
`exp_reward: table`

Table containing experience rewards.

### has_multiple_recipes
`has_multiple_recipes: boolean`

Indicates if multiple recipes are involved.

### multi_craft_config
`multi_craft_config: table`

Configuration for crafting multiple recipes.

## Static Properties

### wait_timers
`wait_timers: { pre_synthesize: number, post_synthesize: number }`

Wait times used during crafting.

### last_crafting_action_threshold
`last_crafting_action_threshold: number`

Time threshold for detecting end of crafting actions.

## Methods

### start
`start()`

Starts the mission.

### is_complete
`is_complete(): boolean`

Checks if the mission is complete based on the current score.

### wait_for_crafting_ui_or_mission_complete
`wait_for_crafting_ui_or_mission_complete()`

Waits until the crafting UI is ready or the mission is complete.

### single_recipe
`single_recipe(): boolean`

Handles missions with a single recipe.

### multi_recipe
`multi_recipe(): boolean`

Handles missions with multiple recipes.

### handle
`handle(): boolean`

Executes either single or multi-recipe flow based on mission setup.

### report
`report()`

Reports the mission via the HUD.

### abandon
`abandon()`

Abandons the mission via the HUD.

### to_string
`to_string(): string`

Returns a string representation of the mission object.

