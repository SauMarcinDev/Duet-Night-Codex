export const INACTIVE_GENIEMON_TRAIT_DEFINITIONS = [
  // Gluttonous
  {
    id: 1001,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5, 4, 3],
    valueKind: "flat",
    values: {
      5: 6,
      4: 4,
      3: 2
    },
  },
  // Frugal
  {
    id: 1002,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 15,
      4: 10,
      3: 5
    },
  },
  // Wise
  {
    id: 1003,
    name: "name",
    description: "description",
    iconKey: "Trait_Battle",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 15,
      4: 10,
      3: 5
    },
  },
  // Tenacious
  {
    id: 1004,
    name: "name",
    description: "description",
    iconKey: "Trait_Battle",
    availableRarities: [5],
    valueKind: "flat",
    values: { 5: 1 },
  },
  // Agile (UNRELEASED)
  /*{
    id: 1005,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
      values: {
      5: 6,
      4: 4,
      3: 2
    },
  },*/
  // Impatient
  {
    id: 1006,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 6,
      4: 4,
      3: 2
    },
  },
  // Swift
  {
    id: 1007,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 6,
      4: 4,
      3: 2
    },
  },
  // Chubby
  {
    id: 1008,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 12,
      4: 8,
      3: 4
    },
  },
  // Vigilant
  {
    id: 1009,
    name: "name",
    description: "description",
    iconKey: "Trait_Speed",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 15,
      4: 10,
      3: 5
    },
  },
  // Fierce
  {
    id: 1010,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 24,
      4: 16,
      3: 8
    },
  },
  // Ironclad
  {
    id: 1011,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 24,
      4: 16,
      3: 8
    },
  },
  // Beefy
  {
    id: 1012,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 24,
      4: 16,
      3: 8
    },
  },
  // Timid
  {
    id: 1013,
    name: "name",
    description: "description",
    iconKey: "Trait_Base",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 24,
      4: 16,
      3: 8
    },
  },
  // Keen
  {
    id: 1014,
    name: "name",
    description: "description",
    iconKey: "Trait_Battle",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 24,
      4: 16,
      3: 8
    },
  },
  // Erudite
  {
    id: 1015,
    name: "name",
    description: "description",
    iconKey: "Trait_World",
    availableRarities: [5, 4, 3],
    valueKind: "percent",
    values: {
      5: 60,
      4: 40,
      3: 20
    },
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
