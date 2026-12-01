# Architecture rules

- Keep disconnected price endpoints as explicit unavailable responses with no upstream calls or historical-data writes, so existing callers remain compatible without reconnecting a removed source.