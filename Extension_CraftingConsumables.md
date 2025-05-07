# Crafting Consumables

Configure consumables to eat before crafting.

While every config option for this plugin is optional, it won&#x27;t do anything without either a configured food or medicine


## Configuration

- **`food`**: `string` *(optional, default: `""`)*  
    The in-game name of the food you want to eat. Add &lt;HQ&gt; to the end for high-quality.

    Example: &#x60;Rroneek Steak &lt;HQ&gt;&#x60;


- **`food_threshold`**: `integer` *(optional, default: `5`)*  
    The amount of minutes or less that must be remaining on your Well Fed buff before re-eating


- **`medicine`**: `string` *(optional, default: `""`)*  
    The in-game name of the medicine you want to eat. Add &lt;HQ&gt; to the end for high-quality. e.g. Cunning Craftsman&#x27;s Tisane &lt;HQ&gt;


- **`food_threshold`**: `integer` *(optional, default: `5`)*  
    The amount of minutes or less that must be remaining on your Medicated buff before re-drinking



## Advanced Configuration

- **`should_eat`**: `function(self: Extension, context: Context): boolean` *(optional, default: ``)*  
    A callback to determine whether you should eat food or not. Variables present in the Context will vary depending on your Template, see its wiki entry for more details.


- **`should_drink`**: `function(self: Extension, context: Context): boolean` *(optional, default: ``)*  
    A callback to determine whether you should drink medicine or not. Variables present in the Context will vary depending on your Template, see its wiki entry for more details.


