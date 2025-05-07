# Cosmic Exploration: Mission Farmer

**Path**: `Ferret/Templates/CosmicExploration/MissionFarmer`

**Supported Extensions**: [[[Extension_CraftingConsumables]]], [[[Extension_ExtraceMateria]]], [[[Extension_Repair]]]

**Supported Languages**: `en`, `de`, `fr`, `jp`

**Presets**: PointFarm

## Configuration

- **`mission_list`**: `MissionList`  
  This is a whitelist for missions for the farming script to run, likely created with &#x60;CosmicExploration:create_mission_list&#x60;, &#x60;CosmicExploration:create_mission_list_from_names&#x60; or &#x60;CosmicExploration&#x60;:create_mission_list_from_ids&#x60;

- **`mission_order`**: `MissionOrder`  
  Either &#x60;MissionOrder.TopPriority&#x60; or &#x60;MissionOrder.Random&#x60;, with the former trying to priorities missions at the top of your &#x60;mission_list&#x60; and the former being random.

## Usage

The most basic usage would look like this, and most additional configuration should go between the first line where we require our template and where we set the job and mission list
&#x60;&#x60;&#x60;
local ferret &#x3D; require(&quot;Ferret/Templates/StellarMissions&quot;)

ferret.job &#x3D; GetClassJobId()
ferret.mission_list &#x3D; ferret:create_job_list(function(mission)
return mission.class ~&#x3D; &quot;A&quot;
end)

ferret:start()
&#x60;&#x60;&#x60;

### Examples

#### Mission list from names

&#x60;&#x60;&#x60;
ferret.mission_list &#x3D; ferret:create_mission_list_from_names({
&quot;A-1: High-grade Paper&quot;,
&quot;A-1: Specialized Materials I&quot;,
&quot;Heat-resistant Resin&quot;,
&quot;A-1: Starship Insulation&quot;,
})
&#x60;&#x60;&#x60;

#### Mission list from ids

&#x60;&#x60;&#x60;
ferret.mission_list &#x3D; ferret:create_mission_list_from_ods({
23,
35,
17,
24,
})
&#x60;&#x60;&#x60;
