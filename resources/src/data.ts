export type Data<Key extends string, Value> = Readonly<Partial<Record<Key, Value>>>;

export type Difficulty = 'easy' | 'normal' | 'hard' | 'chaos' | 'extreme';

export const ReleaseDates = Object.freeze({
    furniture: new Date(2022, 7 - 1, 21),
    new_age: new Date(2023, 11 - 1, 16),
    nickyroid: new Date(2023, 12 - 1, 14),
    milestone: new Date(2024, 11 - 1, 21),
    eternal_box: new Date(2024, 12 - 1, 18),
    kalos_fan: new Date(2025, 2 - 1, 13),
    baldrix: new Date(2025, 9 - 1, 24),
    grandis_nerf: new Date(2025, 12 - 1, 18),
    crown: new Date(2026, 6 - 1, 18)
});
export type ReleaseDate = keyof typeof ReleaseDates;

export function dateToString(date: Date): string {
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    return year + '-' + month + '-' + day;
}

export function parseDate(date: string): Date {
    if (!date) {
        return new Date(NaN);
    }
    let split = date.split('-').map(value => parseInt(value));
    if (split.length != 3) {
        return new Date(NaN);
    }
    return new Date(split[0], split[1] - 1, split[2]);
}

export function getMaxDroprate(date: Date): number {
    if (date >= ReleaseDates.milestone) {
        return 500;
    } else {
        return 400;
    }
}

const oldThresholds = [
    [0.16, 0.1642],
    [0.39, 0.397],
    [0.4, 0.6124],
    [0.62, 0.6298],
    [0.63, 0.6412],
    [0.86, 0.8626],
    [1.09, 1.0955],
    [1.1, 1.3109],
    [1.32, 1.3283],
    [1.33, 1.401],
    [1.56, 1.5611],
    [1.79, 1.794],
    [1.8, 2.0094],
    [2.02, 2.0268],
    [2.03, 2.1325],
    [2.25, 2.2596],
    [2.26, 2.271],
    [2.49, 2.4925],
    [2.5, 2.7079],
    [2.72, 2.7253],
    [2.73, 2.8516],
    [2.95, 2.9581],
    [2.96, 3.0056],
    [3.19, 3.191],
    [3.2, 3.4064],
    [3.42, 3.4238],
    [3.43, 3.5641],
    [3.65, 3.6566],
    [3.66, 3.7293],
    [3.88, 3.8894],
    [3.89, 3.9008],
    [3.9, 4.1049],
    [4.12, 4.1223],
    [4.13, 4.2729],
    [4.35, 4.3551],
    [4.36, 4.4464],
    [4.58, 4.5879],
    [4.59, 4.6249],
    [4.6, 4.8034],
    [4.82, 4.8208],
    [4.83, 4.9792],
    [5.05, 5.0536]
];

export interface LootSlot {
    readonly name: string;
    readonly equip: boolean;
    readonly instanced: boolean;
    readonly ignoreDroprate?: boolean;
    readonly skipTotal?: boolean;
    readonly releaseDate?: ReleaseDate;
}

const lootSlots = Object.freeze({
    abso_weapon: Object.freeze({
        name: 'AbsoLab Weapon Box',
        equip: false,
        instanced: true,
        ignoreDroprate: true
    }),
    abso_armor: Object.freeze({
        name: 'AbsoLab Armor Box',
        equip: false,
        instanced: true,
        ignoreDroprate: true
    }),
    arcane_weapon: Object.freeze({
        name: 'Arcane Umbra Weapon Box',
        equip: false,
        instanced: true,
        ignoreDroprate: true,
        skipTotal: true
    }),
    arcane_armor: Object.freeze({
        name: 'Arcane Umbra Armor Box',
        equip: false,
        instanced: true,
        ignoreDroprate: true,
        skipTotal: true
    }),
    eternal_armor: Object.freeze({
        name: 'Eternal Armor Box',
        equip: false,
        instanced: true,
        ignoreDroprate: true,
        skipTotal: true,
        releaseDate: 'eternal_box'
    }),
    dawn_normal: Object.freeze({
        name: 'Dawn Boss Accessory (Normal)',
        equip: true,
        instanced: false
    }),
    dawn: Object.freeze({
        name: 'Dawn Boss Accessory (Hard/Chaos)',
        equip: true,
        instanced: false
    }),
    pitched: Object.freeze({
        name: 'Pitched Boss Accessory',
        equip: true,
        instanced: false
    }),
    pitched_extreme: Object.freeze({
        name: 'Pitched Boss Accessory (Extreme)',
        equip: true,
        instanced: false
    }),
    black_heart: Object.freeze({
        name: 'Damaged Black Heart',
        equip: false,
        instanced: false,
        skipTotal: true
    }),
    brilliant: Object.freeze({
        name: 'Brilliant Boss Accessory',
        equip: true,
        instanced: false
    }),
    ruin_shield: Object.freeze({
        name: 'Ruin Force Shield',
        equip: true,
        instanced: false,
        skipTotal: true
    }),
    android_shared: Object.freeze({
        name: 'Android (Shared)',
        equip: true,
        instanced: false
    }),
    android_instanced: Object.freeze({
        name: 'Android (Instanced)',
        equip: true,
        instanced: true
    }),
    ring_box_1: Object.freeze({
        name: 'Green Jade Ring Box',
        equip: false,
        instanced: true,
        skipTotal: true,
        releaseDate: 'new_age'
    }),
    ring_box_2: Object.freeze({
        name: 'Red Jade Ring Box',
        equip: false,
        instanced: true,
        skipTotal: true,
        releaseDate: 'new_age'
    }),
    ring_box_3: Object.freeze({
        name: 'Black Jade Ring Box',
        equip: false,
        instanced: true,
        skipTotal: true,
        releaseDate: 'new_age'
    }),
    ring_box_4: Object.freeze({
        name: 'White Jade Ring Box',
        equip: false,
        instanced: true,
        skipTotal: true,
        releaseDate: 'new_age'
    }),
    ring_box_5: Object.freeze({
        name: 'Life Boss Ring Box',
        equip: false,
        instanced: true,
        skipTotal: true,
        releaseDate: 'baldrix'
    }),
    ring_stone: Object.freeze({
        name: 'Grindstone of Life',
        equip: false,
        instanced: false,
        skipTotal: true,
        releaseDate: 'new_age'
    }),
    ring_stone_2: Object.freeze({
        name: 'Grindstone of Faith',
        equip: false,
        instanced: false,
        skipTotal: true,
        releaseDate: 'baldrix'
    }),
    pitched_upgrade: Object.freeze({
        name: 'Exceptional Hammer',
        equip: false,
        instanced: false,
        ignoreDroprate: true
    }),
    furniture: Object.freeze({
        name: 'Furniture',
        equip: false,
        instanced: false,
        releaseDate: 'furniture'
    })
});
export type LootSlotType = keyof typeof lootSlots;
export const LootSlots: Readonly<Record<LootSlotType, LootSlot>> = lootSlots;

export interface Modifier {
    readonly lootSlots: Set<LootSlotType>;
    readonly multiplier: number;
    readonly startDate?: Date;
    readonly endDate?: Date;
}

export const Modifiers = Object.freeze({
    arcane_nerf: Object.freeze({
        lootSlots: new Set<LootSlotType>([
            'abso_weapon',
            'abso_armor',
            'arcane_weapon',
            'arcane_armor'
        ]),
        multiplier: 0.5,
        startDate: new Date(2025, 11 - 1, 13),
        endDate: new Date(2025, 12 - 1, 23)
    }),
    arcane_buff: Object.freeze({
        lootSlots: new Set<LootSlotType>([
            'abso_weapon',
            'abso_armor',
            'arcane_weapon',
            'arcane_armor'
        ]),
        multiplier: 1.5,
        startDate: new Date(2025, 12 - 1, 23),
        endDate: new Date(2026, 2 - 1, 5)
    })
});
export type ModifierName = keyof typeof Modifiers;

export interface LootInfo {
    readonly nameOverride?: string;
    readonly noEquip?: boolean;
    readonly excludeFromTotal?: boolean;
    readonly releaseDateOverride?: ReleaseDate;
    readonly summaryClarifier?: string;
    readonly removed?: ReleaseDate;
}

export interface Boss {
    readonly name: string;
    readonly maxPartySize?: number;
    readonly difficulties: Data<Difficulty, BossDifficulty>;
};

export interface BossDifficulty {
    readonly maxPartySize?: number;
    readonly loots: Data<LootSlotType, LootInfo>;
}

const bossList = Object.freeze({
    lotus: Object.freeze({
        name: 'Lotus',
        difficulties: Object.freeze({
            hard: Object.freeze({
                loots: Object.freeze({
                    abso_weapon: Object.freeze({}),
                    abso_armor: Object.freeze({}),
                    pitched: Object.freeze({ nameOverride: 'Berserked', summaryClarifier: 'Zerk' }),
                    black_heart: Object.freeze({}),
                    android_shared: Object.freeze({ nameOverride: 'Lotusroid' }),
                    ring_box_2: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            }),
            extreme: Object.freeze({
                maxPartySize: 2,
                loots: Object.freeze({
                    abso_weapon: Object.freeze({}),
                    abso_armor: Object.freeze({}),
                    pitched: Object.freeze({ nameOverride: 'Total Control', summaryClarifier: 'TC' }),
                    pitched_extreme: Object.freeze({ nameOverride: 'Berserked', summaryClarifier: 'Zerk' }),
                    black_heart: Object.freeze({}),
                    android_shared: Object.freeze({ nameOverride: 'Annihilation Weaon Lotusroid' }),
                    ring_box_4: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    damien: Object.freeze({
        name: 'Damien',
        difficulties: Object.freeze({
            hard: Object.freeze({
                loots: Object.freeze({
                    abso_weapon: Object.freeze({}),
                    abso_armor: Object.freeze({}),
                    pitched: Object.freeze({ nameOverride: 'Magic Eyepatch' }),
                    ruin_shield: Object.freeze({}),
                    android_shared: Object.freeze({ nameOverride: 'Damienroid' }),
                    ring_box_2: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    slime: Object.freeze({
        name: 'Guardian Angel Slime',
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    dawn_normal: Object.freeze({
                        nameOverride: 'Guardian Angel Ring',
                        excludeFromTotal: true
                    }),
                    ring_box_1: Object.freeze({})
                })
            }),
            chaos: Object.freeze({
                loots: Object.freeze({
                    dawn: Object.freeze({
                        nameOverride: 'Guardian Angel Ring',
                        excludeFromTotal: true
                    }),
                    ring_box_3: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    lucid: Object.freeze({
        name: 'Lucid',
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    dawn_normal: Object.freeze({ nameOverride: 'Twilight Mark' }),
                    ring_box_1: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    dawn: Object.freeze({ nameOverride: 'Twilight Mark' }),
                    pitched: Object.freeze({ nameOverride: 'Dreamy Belt' }),
                    android_instanced: Object.freeze({ nameOverride: 'Lucidroid' }),
                    ring_box_2: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    will: Object.freeze({
        name: 'Will',
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    dawn_normal: Object.freeze({ nameOverride: 'Twilight Mark' }),
                    ring_box_1: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    dawn: Object.freeze({ nameOverride: 'Twilight Mark' }),
                    pitched: Object.freeze({
                        nameOverride: 'Cursed Spellbook',
                        noEquip: true
                    }),
                    ring_box_2: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    gloom: Object.freeze({
        name: 'Gloom',
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    dawn_normal: Object.freeze({ nameOverride: 'Estella Earrings' }),
                    ring_box_1: Object.freeze({})
                })
            }),
            chaos: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    dawn: Object.freeze({ nameOverride: 'Estella Earrings' }),
                    pitched: Object.freeze({ nameOverride: 'Endless Terror' }),
                    ring_box_3: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    vhilla: Object.freeze({
        name: 'Verus Hilla',
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    dawn_normal: Object.freeze({ nameOverride: 'Daybreak Pendant' }),
                    ring_box_2: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    dawn: Object.freeze({ nameOverride: 'Daybreak Pendant' }),
                    pitched: Object.freeze({ nameOverride: 'Source of Suffering' }),
                    ring_box_3: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    darknell: Object.freeze({
        name: 'Darknell',
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    dawn_normal: Object.freeze({ nameOverride: 'Estella Earrings' }),
                    ring_box_1: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    dawn: Object.freeze({ nameOverride: 'Estella Earrings' }),
                    pitched: Object.freeze({ nameOverride: 'Commanding Force Earrings' }),
                    ring_box_3: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            })
        })
    }),
    black_mage: Object.freeze({
        name: 'Black Mage',
        difficulties: Object.freeze({
            hard: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    pitched: Object.freeze({
                        nameOverride: 'Genesis Badge',
                        excludeFromTotal: true
                    }),
                    ring_box_4: Object.freeze({}),
                    furniture: Object.freeze({ excludeFromTotal: true })
                })
            }),
            extreme: Object.freeze({
                loots: Object.freeze({
                    arcane_weapon: Object.freeze({}),
                    arcane_armor: Object.freeze({}),
                    pitched_extreme: Object.freeze({
                        nameOverride: 'Genesis Badge',
                        excludeFromTotal: true
                    }),
                    ring_box_4: Object.freeze({}),
                    pitched_upgrade: Object.freeze({ excludeFromTotal: true }),
                    furniture: Object.freeze({ excludeFromTotal: true })
                })
            })
        })
    }),
    seren: Object.freeze({
        name: 'Chosen Seren',
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    dawn_normal: Object.freeze({ nameOverride: 'Daybreak Pendant' }),
                    ring_box_3: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    dawn: Object.freeze({ nameOverride: 'Daybreak Pendant' }),
                    pitched: Object.freeze({
                        nameOverride: 'Mitra\'s Rage',
                        noEquip: true,
                        excludeFromTotal: true
                    }),
                    ring_box_4: Object.freeze({}),
                    furniture: Object.freeze({})
                })
            }),
            extreme: Object.freeze({
                loots: Object.freeze({
                    dawn: Object.freeze({
                        nameOverride: 'Daybreak Pendant',
                        excludeFromTotal: true
                    }),
                    pitched_extreme: Object.freeze({
                        nameOverride: 'Mitra\'s Rage',
                        noEquip: true,
                        excludeFromTotal: true
                    }),
                    ring_box_4: Object.freeze({}),
                    pitched_upgrade: Object.freeze({}),
                    furniture: Object.freeze({ excludeFromTotal: true })
                })
            })
        })
    }),
    kalos: Object.freeze({
        name: 'Kalos the Guardian',
        difficulties: Object.freeze({
            easy: Object.freeze({
                loots: Object.freeze({
                    ring_box_4: Object.freeze({}),
                    ring_stone: Object.freeze({ removed: 'baldrix' })
                })
            }),
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({
                        nameOverride: 'Nickyroid',
                        releaseDateOverride: 'nickyroid'
                    }),
                    ring_box_4: Object.freeze({}),
                    ring_stone: Object.freeze({}),
                    furniture: Object.freeze({ releaseDateOverride: 'kalos_fan' })
                })
            }),
            chaos: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Divine Eternal Armor Box' }),
                    android_shared: Object.freeze({
                        nameOverride: 'Nickyroid',
                        releaseDateOverride: 'nickyroid'
                    }),
                    ring_box_4: Object.freeze({ removed: 'baldrix' }),
                    ring_box_5: Object.freeze({ releaseDateOverride: 'baldrix' }),
                    ring_stone: Object.freeze({})
                })
            }),
            extreme: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Divine Eternal Armor Box' }),
                    android_shared: Object.freeze({
                        nameOverride: 'Nickyroid',
                        releaseDateOverride: 'nickyroid'
                    }),
                    ring_box_4: Object.freeze({ removed: 'baldrix' }),
                    ring_box_5: Object.freeze({ releaseDateOverride: 'baldrix' }),
                    ring_stone: Object.freeze({}),
                    pitched_upgrade: Object.freeze({})
                })
            })
        })
    }),
    first_adversary: Object.freeze({
        name: 'First Adversary',
        maxPartySize: 3,
        difficulties: Object.freeze({
            easy: Object.freeze({
                loots: Object.freeze({
                    ring_box_4: Object.freeze({})
                })
            }),
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({ nameOverride: 'Adversaryroid' }),
                    ring_box_4: Object.freeze({}),
                    ring_stone: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Ancient Eternal Armor Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Adversaryroid' }),
                    brilliant: Object.freeze({ nameOverride: 'Immortal Legacy' }),
                    ring_box_5: Object.freeze({}),
                    ring_stone: Object.freeze({})
                })
            }),
            extreme: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Ancient Eternal Armor Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Adversaryroid' }),
                    brilliant: Object.freeze({ nameOverride: 'Immortal Legacy' }),
                    ring_box_5: Object.freeze({}),
                    ring_stone: Object.freeze({}),
                    pitched_upgrade: Object.freeze({})
                })
            })
        })
    }),
    kaling: Object.freeze({
        name: 'Kaling',
        difficulties: Object.freeze({
            easy: Object.freeze({
                loots: Object.freeze({
                    ring_box_4: Object.freeze({}),
                    ring_stone: Object.freeze({ removed: 'baldrix' })
                })
            }),
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({ nameOverride: 'Kalingroid' }),
                    ring_box_4: Object.freeze({}),
                    ring_stone: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Ferocious Beast Eternal Armor Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Kalingroid' }),
                    ring_box_4: Object.freeze({ removed: 'baldrix' }),
                    ring_box_5: Object.freeze({ releaseDateOverride: 'baldrix' }),
                    ring_stone: Object.freeze({ removed: 'grandis_nerf' }),
                    ring_stone_2: Object.freeze({ releaseDateOverride: 'grandis_nerf' })
                })
            }),
            extreme: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Ferocious Beast Eternal Armor Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Kalingroid' }),
                    ring_box_4: Object.freeze({ removed: 'baldrix' }),
                    ring_box_5: Object.freeze({ releaseDateOverride: 'baldrix' }),
                    ring_stone: Object.freeze({ removed: 'grandis_nerf' }),
                    ring_stone_2: Object.freeze({ releaseDateOverride: 'grandis_nerf' }),
                    pitched_upgrade: Object.freeze({})
                })
            })
        })
    }),
    malefic_star: Object.freeze({
        name: 'Malefic Star',
        maxPartySize: 3,
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({ nameOverride: 'Maleficroid' }),
                    ring_box_4: Object.freeze({}),
                    ring_stone: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Eternal Armor of Radiance Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Maleficroid' }),
                    brilliant: Object.freeze({ nameOverride: 'Blissful Nightmare' }),
                    ring_box_5: Object.freeze({}),
                    ring_stone_2: Object.freeze({})
                })
            })
        })
    }),
    bellona: Object.freeze({
        name: 'Bellona',
        maxPartySize: 3,
        difficulties: Object.freeze({
            easy: Object.freeze({
                loots: Object.freeze({
                    ring_box_4: Object.freeze({})
                })
            }),
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({ nameOverride: 'Bellonaroid' }),
                    ring_box_4: Object.freeze({}),
                    ring_stone: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Berserk Eternal Armor Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Bellonaroid' }),
                    brilliant: Object.freeze({ nameOverride: 'Sanguinary Spirit '}),
                    ring_box_5: Object.freeze({}),
                    ring_stone_2: Object.freeze({})
                })
            })
        })
    }),
    limbo: Object.freeze({
        name: 'Limbo',
        maxPartySize: 3,
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({ nameOverride: 'Limboroid' }),
                    ring_box_4: Object.freeze({ removed: 'baldrix' }),
                    ring_box_5: Object.freeze({ releaseDateOverride: 'baldrix' }),
                    ring_stone_2: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Eternal Armor of Desire Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Limboroid' }),
                    brilliant: Object.freeze({ nameOverride: 'Whisper of the Source' }),
                    ring_box_4: Object.freeze({ removed: 'baldrix' }),
                    ring_box_5: Object.freeze({ releaseDateOverride: 'baldrix' }),
                    ring_stone_2: Object.freeze({})
                })
            })
        })
    }),
    baldrix: Object.freeze({
        name: 'Baldrix',
        maxPartySize: 3,
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({ nameOverride: 'Baldrixroid' }),
                    ring_box_5: Object.freeze({}),
                    ring_stone_2: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Eternal Armor of Oaths Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Baldrixroid' }),
                    brilliant: Object.freeze({ nameOverride: 'Oath of Death' }),
                    ring_box_5: Object.freeze({}),
                    ring_stone_2: Object.freeze({})
                })
            })
        })
    }),
    jupiter: Object.freeze({
        name: 'Jupiter',
        maxPartySize: 3,
        difficulties: Object.freeze({
            normal: Object.freeze({
                loots: Object.freeze({
                    android_shared: Object.freeze({ nameOverride: 'Jupiteroid' }),
                    ring_box_5: Object.freeze({}),
                    ring_stone_2: Object.freeze({})
                })
            }),
            hard: Object.freeze({
                loots: Object.freeze({
                    eternal_armor: Object.freeze({ nameOverride: 'Eternal Twisted Armor Box' }),
                    android_shared: Object.freeze({ nameOverride: 'Jupiteroid' }),
                    brilliant: Object.freeze({ nameOverride: 'Original Sin of Pride' }),
                    ring_box_5: Object.freeze({}),
                    ring_stone_2: Object.freeze({})
                })
            })
        })
    })
});
export type BossType = keyof typeof bossList;
export const BossList: Readonly<Record<BossType, Boss>> = bossList;

export function getMaxPartySize(boss: BossType, difficulty: Difficulty): number {
    return BossList[boss].difficulties[difficulty]?.maxPartySize ?? BossList[boss].maxPartySize ?? 6;
}
