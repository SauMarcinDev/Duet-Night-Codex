export const INACTIVE_GENIEMON_TRAIT_DEFINITIONS = [
  // Gluttonous
  {
    id: 1001,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5, 4, 3],
    valueKind: "meters",
    values: {},
  },
  // Frugal
  {
    id: 1002,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Wise
  {
    id: 1003,
    name: "name",
    description: "description",
    iconKey: "Trait_Battle",
    availableRarities: [5, 4, 3],
    valueKind: "flat",
    values: {},
  },
  // Tenacious
  {
    id: 1004,
    name: "name",
    description: "description",
    iconKey: "Trait_Battle",
    availableRarities: [5],
    valueKind: "flat",
    values: {},
  },
  // Agile
  {
    id: 1005,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Impatient
  {
    id: 1006,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Swift
  {
    id: 1007,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Chubby
  {
    id: 1008,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Vigilant
  {
    id: 1009,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "seconds",
    values: {},
  },
  // Fierce
  {
    id: 1010,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Ironclad
  {
    id: 1011,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Beefy
  {
    id: 1012,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Timid
  {
    id: 1013,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {},
  },
  // Keen
  {
    id: 1014,
    name: "name",
    description: "description",
    iconKey: "Trait_Battle",
    availableRarities: [5, 4, 3],
    valueKind: "seconds",
    values: {},
  },
  // Erudite
  {
    id: 1015,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5, 4, 3],
    valueKind: "flat",
    values: {},
  },
  // Deft
  {
    id: 1016,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5],
    valueKind: "toggle",
    values: {},
  },
  // At peace
  {
    id: 1017,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5],
    valueKind: "toggle",
    values: {},
  },
] as const;

export type InactiveGeniemonTraitDefinitionRecord = typeof INACTIVE_GENIEMON_TRAIT_DEFINITIONS[number];
export type InactiveGeniemonTraitId = InactiveGeniemonTraitDefinitionRecord["id"];

export const INACTIVE_GENIEMON_TRAITS: InactiveGeniemonTraitId[] = INACTIVE_GENIEMON_TRAIT_DEFINITIONS.map(
  (trait) => trait.id
);

export const INACTIVE_GENIEMON_TRAIT_BY_ID = Object.fromEntries(
  INACTIVE_GENIEMON_TRAIT_DEFINITIONS.map((trait) => [trait.id, trait])
) as Record<InactiveGeniemonTraitId, InactiveGeniemonTraitDefinitionRecord>;
