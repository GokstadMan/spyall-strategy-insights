# Architecture rules

- Manage the application theme with a single next-themes provider using the root `dark` class and persistent storage, so navigation and notifications share the same preference.
- Keep English/Norwegian interface copy in the shared translation dictionary and consume it through the language provider; never translate stored analysis data as interface copy.