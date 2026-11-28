const berries = [

    {
        id: "pomeg",

        name: "Pomeg Berry",

        image: "images/Pomeg_Berry.png",

        description:
            "Lowers the Pokemon's HP EVs by 10 while raising friendship. Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "EV",
            target: "HP",
            chance: 100
        }
    },

    {
        id: "wepear",

        name: "Wepear Berry",

        image: "images/Wepear_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sour", value: 5 }
        ],

        bait: {
            category: "Nature",
            target: "Sp. Def",
            chance: 25
        }
    },

    {
        id: "oran",

        name: "Oran Berry",

        image: "images/Oran_Berry.png",

        description:
            "Restores 10 HP when at 1/2 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Misc",
            effect: "Bite Time",
            chance: 100,
            amount: 100
        }
    },

    {
        id: "yache",

        name: "Yache Berry",

        image: "images/Yache_Berry.png",

        description:
            "Halves damage taken from a supereffective Ice-type attack.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "sour", value: 15 }
        ],

        bait: {
            category: "Type",
            target: "Ice",
            chance: 100,
            multiplier: 10
        }
    },

    {
        id: "occa",

        name: "Occa Berry",

        image: "images/Occa_Berry.png",

        description:
            "Halves damage taken from a supereffective Fire-type attack",

        flavors: [
            { name: "spicy", value: 15 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Type",
            target: "Fire",
            chance: 100,
            multiplier: 10
        }
    },

    {
        id: "nomel",

        name: "Nomel Berry",

        image: "images/Nomel_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "sour", value: 20 },
            { name: "spicy", value: 10 }
        ],

        bait: {
            category: "Nature",
            target: "Defense",
            chance: 75,
        }
    },

    {
        id: "rowap",

        name: "Rowap Berry",

        image: "images/Rowap_Berry.png",

        description:
            "If holder is hit by a special move, attacker loses 1/8 of its max HP.",

        flavors: [
            { name: "sour", value: 40 },
            { name: "spicy", value: 10 }
        ],

        bait: {
            category: "Size",
            amount: -0.5,
            chance: 100,
        }
    },

    {
        id: "babiri",

        name: "Babiri Berry",

        image: "images/Babiri_Berry.png",

        description:
            "Halves damage taken from a supereffective Steel-type attack.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "spicy", value: 20 }
        ],

        bait: {
            category: "Type",
            target: "Steel",
            multiplier: 10,
            chance: 100,
        }
    },
    {
        id: "haban",

        name: "Haban Berry",

        image: "images/Haban_Berry.png",

        description:
            "Halves damage taken from a supereffective Dragon-type attack.",

        flavors: [
            { name: "bitter", value: 20 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Type",
            target: "Dragon",
            multiplier: 10,
            chance: 100,
        }
    },
    {
        id: "liechi",

        name: "Liechi Berry",

        image: "images/Liechi_Berry.png",

        description:
            "Raises holder's attack by 1 stage when at 1/4 max HP or less.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "spicy", value: 30 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "IV",
            target: "Attack",
            chance: 100,
            amount: 5,
        }
    },
    {
        id: "watmel",

        name: "Watmel Berry",

        image: "images/Watmel_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "Nature",
            target: "Speed",
            chance: 100,
        }
    },

    {
        id: "kasib",

        name: "Kasib Berry",

        image: "images/Kasib_Berry.png",

        description:
            "Halves damage taken from a supereffective Ghost-type attack.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "sweet", value: 20 }
        ],

        bait: {
            category: "Type",
            target: "Ghost",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "jacoba",

        name: "Jacoba Berry",

        image: "images/Jacoba_Berry.png",

        description:
            "If holder is hit by a physical move, attacker loses 1/8 of its max HP.",

        flavors: [
            { name: "bitter", value: 40 },
            { name: "sour", value: 10 }
        ],

        bait: {
            category: "Size",
            amount: +0.5,
            chance: 100,
        }
    },

    {
        id: "lansat",

        name: "Lansat Berry",

        image: "images/Lansat_Berry.png",

        description:
            "Holder gains the Focus Energy effect when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 30 },
            { name: "spicy", value: 30 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "IV",
            target: "HP",
            chance: 100,
            amount: 5
        }
    },

    {
        id: "maranga",

        name: "Maranga Berry",

        image: "images/Maranga_Berry.png",

        description:
            "Raises holder's Sp. Def. by 1 stage after being hit by a special move.",

        flavors: [
            { name: "bitter", value: 30 },
            { name: "dry", value: 10 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "Gender",
            target: "Male",
            chance: 25,
        }
    },

    {
        id: "hopo",

        name: "Hopo Berry",

        image: "images/Hopo_Berry.png",

        description:
            "Restores 10 PP to the selected move when fed to a Pokemon.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Alpha",
            chance: 2
        }
    },

    {
        id: "spelon",

        name: "Spelon Berry",

        image: "images/Spelon_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "spicy", value: 30 }
        ],

        bait: {
            category: "Nature",
            target: "Attack",
            chance: 100
        }
    },

    {
        id: "iapapa",

        name: "Iapapa Berry",

        image: "images/Iapapa_Berry.png",

        description:
            "Restores 1/3 Max HP at 1/4 max HP or less; confuses if -Def Nature.",

        flavors: [
            { name: "sour", value: 15 }
        ],

        bait: {
            category: "Nature",
            target: "Defense",
            chance: 100
        }
    },

    {
        id: "custap",

        name: "Custap Berry",

        image: "images/Custap_Berry.png",

        description:
            "Holder moves first in its priority bracket when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sweet", value: 30 },
        ],

        bait: {
            category: "Reroll",
            target: "Drops",
            chance: 100,
            multiplier: 1
        }
    },

    {
        id: "pecha",

        name: "Pecha Berry",

        image: "images/Pecha_Berry.png",

        description:
            "Holder is cured if it is poisoned.",

        flavors: [
            { name: "sweet", value: 10 },
        ],

        bait: {
            category: "EggGroup",

            entries: [
                {
                    target: "Water 3",
                    chance: 100,
                    multiplier: 10
                },

                {
                    target: "Bug",
                    chance: 100,
                    multiplier: 10
                }
            ]
        }
    },

// Continue here

    {
        id: "starf",

        name: "Starf Berry",

        image: "images/Starf_Berry.png",

        description:
            "Raises a random stat by 2 when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 30 },
            { name: "spicy", value: 30 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "Shiny",
            chance: 100,
            multiplier: 5
        }
    },

    {
        id: "leppa",

        name: "Leppa Berry",

        image: "images/Leppa_Berry.png",

        description:
            "Restores 10 PP to the first move that reaches 0 PP.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Level",
            chance: 100,
            amount: 5
        }
    },





    {
        id: "rawst",

        name: "Rawst Berry",

        image: "images/Rawst_Berry.png",

        description:
            "Holder is cured if it is burned.",

        flavors: [
            { name: "bitter", value: 10 }
        ],

        bait: {
            category: "EggGroup",
            target: "Field",
            chance: 100,
            multiplier: 10
        }
    }

];