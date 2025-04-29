# Global Configuration

#### _language

`_language` If you play on an non-English client, then it is important to set the language before you require `Ferret` or any `Templates`:
```
_language = 'de' -- 'en', 'de', 'fr', or 'jp'
```
This is used when determining which translations to load, so it is importnat we set it before loading anything. Some parts of Ferret will not function correctly if you do not set this on a non-English client.

### Logger

All logger configuration should be done after requireing `Ferret` or any `Template` and before calling `start`

#### log_file_directory

Configure this if you want Ferret to log to a file. Choose an appropriate path.
```
Logger.log_file_directory = 'C:/logs`
```

#### file_only
If `file_only` is true, then Ferret will skip logging via `echo`. Should be used in conjunction with `log_file_directory`.
```
Logger.file_only = false
```

#### show_debug
Enables any calls to `Logger:debug` to execute. Very important when reporting a bug.
```
Logger.show_debug = true
```