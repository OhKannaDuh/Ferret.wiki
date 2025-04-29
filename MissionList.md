# MissionList
A collection class for storigin Missions

@see [[Mission]]

## Properties

### missions
`missions: Mission[]`

The missions in this collection

## Methods

### add
`add(mission: Mission)`

Adds a Mission to the list.

#### filter
`filter(callback: fun(mission: Mission): boolean): MissionList`

Returns a new MissionList containing only the missions that satisfy the provided callback predicate.

#### filter_by_job
`filter_by_job(job: Job): MissionList`

Returns a new list of missions where the mission.job matches the given job.

#### filter_by_class
`filter_by_class(class: string): MissionList`

Returns a new list of missions where the mission.class matches the specified class string.

#### filter_by_names
`filter_by_names(names: string[]): MissionList`

Filters the list to include only missions whose names (case-insensitive) match one of the given names.

#### filter_by_ids
`filter_by_ids(ids: integer[]): MissionList`

Filters the list to include only missions whose IDs are in the provided ids array.

#### find_by_name
`find_by_name(name: string): Mission | nil`

Finds a mission whose name contains the given name (case-insensitive), starting within the first 4 characters. Returns nil if not found.

#### first
`first(): Mission | nil`

Returns the first mission in the list, or nil if the list is empty.

#### random
`random(): Mission | nil`

Returns a random mission from the list, or nil if the list is empty.

#### has_id
`has_id(id: integer): boolean`

Checks if any mission in the list has the specified ID.

#### get_overlap
`get_overlap(other: MissionList): MissionList`

Returns a new MissionList containing missions that exist in both the current list and another MissionList, based on matching id.

#### to_string
`to_string(): string`

Returns a comma-separated string of mission names, prefixed with "Mission List: ".