# Localization System (i18n)

This project uses a modular localization system designed for easy contribution and maintenance.

## Directory Structure

```text
data/locales/
├── en/
│   ├── characters/       # Character-specific data
│   │   ├── 3101.json     # Linen (Lynn)
│   │   └── 999.json      # Test Character
│   ├── shared/
│   │   ├── common.json   # Shared skill names (e.g., ATK Boost)
│   │   └── sources.json  # Shared wedge source strings
│   ├── ui.json           # Interface translations
│   └── ...
├── es/
└── fr/
```

## How to Contribute

### 1. Adding a New Character
If you want to add translations for a new character (e.g., character ID `1234`):
1. Create a file named `1234.json` in `data/locales/[language]/characters/`.
2. Follow this structure:
   ```json
   {
     "name": "Character Name",
     "skills": {
       "123401": {
         "name": "Skill Name",
         "description": "Skill Description..."
       }
     },
     "introns": {
       "iLvl1": "Intron 1 effect...",
       "iLvl2": "Intron 2 effect..."
     }
   }
   ```

### 2. Using Translation Keys in Code
In character data files (e.g., `data/characters/linen.ts`), use nested keys:
- Character Name: `"name"` (will be resolved within the character's JSON)
- Skill Name: `"skills.123401.name"`
- Intron: `"introns.iLvl1"`

### 3. Shared Stats/Skills
If a skill node is shared across many characters (like generic Stat Boosts), add it to `shared/common.json` under the `skills` key. It will be automatically available to all characters.

## Technical Details
The `lib/i18n.ts` utility handles dynamic loading. When you request a character's dictionary, it automatically merges:
1. `shared/common.json` (Base stats/skills)
2. `characters/[charId].json` (Character-specific data)

This means you can reuse common keys or override them if needed.
