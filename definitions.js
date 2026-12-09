import { FURNITURE } from "./furniture.js";

const BLOCK_2_4 = [{ count: 2, weight: 1 }, { count: 3, weight: 1 }, { count: 4, weight: 1 }];

export const TILE_DEFS = {
  108: { name: "Wooden Door", solid: false, furnitureId: "wooden_door", breakTime: 350, drops: [{ item: "wooden_door", count: 1 }], color: "#b78653" },
  0: { name: "Empty", solid: false, color: "transparent" },
  1: { name: "Dirt", solid: true, breakTime: 420, drops: [{ item: "dirt_seed", count: 1, chance: .5 }, { item: "dirt_block", count: 1, chance: .2 }], color: "#9f633f", sprite: [84, 12, 20, 20] },
  2: { name: "Rock", solid: true, breakTime: 1200, drops: [{ item: "rock_seed", count: 1, chance: .5 }, { item: "rock", count: 1, chance: .2 }, { item: "gems", count: 1, chance: .35 }], color: "#9992e4", sprite: [139, 12, 20, 20] },
  3: { name: "Bedrock", solid: true, unbreakable: true, color: "#403c55", sprite: [314, 286, 18, 18] },
  4: { name: "Clay", solid: true, breakTime: 700, drops: [{ item: "clay_seed", count: 1, chance: .5 }, { item: "clay_block", count: 1, chance: .2 }], color: "#ebafdf", sprite: [84, 40, 20, 20] },
  5: { name: "Lava", solid: false, breakTime: 1600, drops: [{ item: "lava_seed", count: 1, chance: .5 }, { item: "lava_block", count: 1, chance: .2 }], color: "#ff8846", sprite: [139, 40, 20, 20] },
  6: { name: "White Door", solid: false, unbreakable: true, door: true, color: "#e8e6f2", sprite: [314, 40, 18, 18] },
  7: { name: "World Lock", solid: true, breakTime: 800, drops: [{ item: "world_lock", count: 1 }], color: "#f2c14e", sprite: [314, 64, 18, 18] },

  10: { name: "Dirt Seed", solid: false, breakTime: 180, drops: [{ item: "dirt_seed", count: 1 }], growTime: 30000, growsInto: 20, color: "#70e65d", sprite: [3, 193, 18, 18] },
  11: { name: "Moonflower Seed", solid: false, breakTime: 180, drops: [{ item: "moon_seed", count: 1 }], growTime: 45000, growsInto: 21, color: "#71d7ff", sprite: [4, 223, 18, 18] },
  12: { name: "Clay Seed", solid: false, breakTime: 180, drops: [{ item: "clay_seed", count: 1 }], growTime: 40000, growsInto: 25, color: "#ebafdf", sprite: [4, 130, 18, 18] },
  13: { name: "Rock Seed", solid: false, breakTime: 180, drops: [{ item: "rock_seed", count: 1 }], growTime: 60000, growsInto: 26, color: "#9992e4", sprite: [26, 130, 18, 18] },
  14: { name: "Lava Seed", solid: false, breakTime: 180, drops: [{ item: "lava_seed", count: 1 }], growTime: 60000, growsInto: 27, color: "#ff8846", sprite: [48, 130, 18, 18] },
  15: { name: "Red Flower Seed", solid: false, breakTime: 180, drops: [{ item: "red_flower_seed", count: 1 }], growTime: 20000, growsInto: 28, color: "#ff628c", sprite: [70, 130, 18, 18] },
  16: { name: "Blue Flower Seed", solid: false, breakTime: 180, drops: [{ item: "blue_flower_seed", count: 1 }], growTime: 20000, growsInto: 29, color: "#43b9ff", sprite: [92, 130, 18, 18] },
  17: { name: "Green Flower Seed", solid: false, breakTime: 180, drops: [{ item: "green_flower_seed", count: 1 }], growTime: 20000, growsInto: 31, color: "#65ec81", sprite: [114, 130, 18, 18] },
  18: { name: "Yellow Flower Seed", solid: false, breakTime: 180, drops: [{ item: "yellow_flower_seed", count: 1 }], growTime: 20000, growsInto: 32, color: "#ffdb42", sprite: [136, 130, 18, 18] },
  19: { name: "Red Block Seed", solid: false, breakTime: 180, drops: [{ item: "red_block_seed", count: 1 }], growTime: 50000, growsInto: 33, color: "#ff5975", sprite: [158, 130, 18, 18] },
  22: { name: "Blue Block Seed", solid: false, breakTime: 180, drops: [{ item: "blue_block_seed", count: 1 }], growTime: 50000, growsInto: 34, color: "#359ef5", sprite: [180, 130, 18, 18] },
  23: { name: "Green Block Seed", solid: false, breakTime: 180, drops: [{ item: "green_block_seed", count: 1 }], growTime: 50000, growsInto: 35, color: "#4edb79", sprite: [202, 130, 18, 18] },
  24: { name: "Yellow Block Seed", solid: false, breakTime: 180, drops: [{ item: "yellow_block_seed", count: 1 }], growTime: 50000, growsInto: 36, color: "#ffcf3f", sprite: [224, 130, 18, 18] },

  20: { name: "Tree", solid: false, breakTime: 480, harvest: { drops: [{ item: "wood_block", min: 1, max: 3 }, { item: "wood_seed", count: 1, chance: .5 }, { item: "wood_background", count: 2 }] }, color: "#6e9e4a", sprite: [4, 17, 20, 20] },
  21: { name: "Moonflower", solid: false, breakTime: 500, harvest: { drops: [{ item: "moon_seed", weighted: [{ count: 1, weight: 9 }, { count: 2, weight: 1 }] }, { item: "gems", min: 5, max: 10 }] }, color: "#d982ff", sprite: [18, 194, 18, 18] },
  25: { name: "Clay Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "clay_block", weighted: BLOCK_2_4 }, { item: "clay_seed", count: 1, chance: .35 }] }, color: "#ebafdf", sprite: [4, 160, 20, 20] },
  26: { name: "Rock Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "rock", weighted: BLOCK_2_4 }, { item: "rock_seed", count: 1, chance: .35 }, { item: "gems", count: 1, chance: .35 }] }, color: "#9992e4", sprite: [26, 160, 20, 20] },
  27: { name: "Lava Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "lava_block", weighted: BLOCK_2_4 }, { item: "lava_seed", count: 1, chance: .35 }] }, color: "#ff8846", sprite: [48, 160, 20, 20] },
  28: { name: "Red Flower Plant", solid: false, breakTime: 300, harvest: { drops: [{ item: "red_flower", weighted: BLOCK_2_4 }, { item: "red_flower_seed", count: 1, chance: .35 }] }, color: "#ff628c", sprite: [70, 160, 20, 20] },
  29: { name: "Blue Flower Plant", solid: false, breakTime: 300, harvest: { drops: [{ item: "blue_flower", weighted: BLOCK_2_4 }, { item: "blue_flower_seed", count: 1, chance: .35 }] }, color: "#43b9ff", sprite: [92, 160, 20, 20] },
  31: { name: "Green Flower Plant", solid: false, breakTime: 300, harvest: { drops: [{ item: "green_flower", weighted: BLOCK_2_4 }, { item: "green_flower_seed", count: 1, chance: .35 }] }, color: "#65ec81", sprite: [114, 160, 20, 20] },
  32: { name: "Yellow Flower Plant", solid: false, breakTime: 300, harvest: { drops: [{ item: "yellow_flower", weighted: BLOCK_2_4 }, { item: "yellow_flower_seed", count: 1, chance: .35 }] }, color: "#ffdb42", sprite: [136, 160, 20, 20] },
  33: { name: "Red Block Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "red_block", weighted: BLOCK_2_4 }, { item: "red_block_seed", count: 1, chance: .35 }] }, color: "#ff5975", sprite: [158, 160, 20, 20] },
  34: { name: "Blue Block Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "blue_block", weighted: BLOCK_2_4 }, { item: "blue_block_seed", count: 1, chance: .35 }] }, color: "#359ef5", sprite: [180, 160, 20, 20] },
  35: { name: "Green Block Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "green_block", weighted: BLOCK_2_4 }, { item: "green_block_seed", count: 1, chance: .35 }] }, color: "#4edb79", sprite: [202, 160, 20, 20] },
  36: { name: "Yellow Block Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "yellow_block", weighted: BLOCK_2_4 }, { item: "yellow_block_seed", count: 1, chance: .35 }] }, color: "#ffcf3f", sprite: [224, 160, 20, 20] },

  37: { name: "Brick Seed", solid: false, breakTime: 180, drops: [{ item: "brick_seed", count: 1 }], growTime: 55000, growsInto: 38, color: "#f57e66", sprite: [246, 130, 18, 18] },
  38: { name: "Brick Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "brick_block", weighted: BLOCK_2_4 }, { item: "brick_seed", count: 1, chance: .35 }] }, color: "#f57e66", sprite: [246, 160, 20, 20] },
  109: { name: "Sand Seed", solid: false, breakTime: 180, drops: [{ item: "sand_seed", count: 1 }], growTime: 30000, growsInto: 110, color: "#f4d27b", sprite: [4, 368, 18, 18] },
  110: { name: "Sand Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "sand_block", weighted: BLOCK_2_4 }, { item: "sand_seed", count: 1, chance: .35 }] }, color: "#f4d27b", sprite: [26, 368, 20, 20] },
  111: { name: "Glass Block Seed", solid: false, breakTime: 180, drops: [{ item: "glass_block_seed", count: 1 }], growTime: 50000, growsInto: 112, color: "#9de8f2", sprite: [50, 368, 18, 18] },
  112: { name: "Glass Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "glass_block", weighted: BLOCK_2_4 }, { item: "glass_block_seed", count: 1, chance: .35 }] }, color: "#9de8f2", sprite: [72, 368, 20, 20] },
  113: { name: "Ladder Seed", solid: false, breakTime: 180, drops: [{ item: "ladder_seed", count: 1 }], growTime: 45000, growsInto: 114, color: "#d79b51", sprite: [96, 368, 18, 18] },
  114: { name: "Ladder Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "ladder", weighted: BLOCK_2_4 }, { item: "ladder_seed", count: 1, chance: .35 }] }, color: "#d79b51", sprite: [118, 368, 20, 20] },
  115: { name: "Stone Wall Seed", solid: false, breakTime: 180, drops: [{ item: "stone_wall_seed", count: 1 }], growTime: 55000, growsInto: 116, color: "#c5c0b5", sprite: [142, 368, 18, 18] },
  116: { name: "Stone Wall Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "stone_wall", weighted: BLOCK_2_4 }, { item: "stone_wall_seed", count: 1, chance: .35 }] }, color: "#c5c0b5", sprite: [164, 368, 20, 20] },
  117: { name: "Stone Background Seed", solid: false, breakTime: 180, drops: [{ item: "stone_background_seed", count: 1 }], growTime: 45000, growsInto: 118, color: "#93989d", sprite: [188, 368, 18, 18] },
  118: { name: "Stone Background Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "stone_background", weighted: BLOCK_2_4 }, { item: "stone_background_seed", count: 1, chance: .35 }] }, color: "#93989d", sprite: [210, 368, 20, 20] },
  119: { name: "Stone Wall Block", solid: true, breakTime: 750, drops: [{ item: "stone_wall", count: 1 }], color: "#c5c0b5", spriteSheet: "stoneWall" },
  120: { name: "Stone Background", solid: false, backgroundOnly: true, breakTime: 350, drops: [{ item: "stone_background", count: 1 }], color: "#93989d", spriteSheet: "stoneBackground" },

  54: { name: "Brick Block", solid: true, breakTime: 800, drops: [{ item: "brick_seed", count: 1, chance: .5 }, { item: "brick_block", count: 1, chance: .2 }], color: "#f57e66", sprite: [100, 90, 20, 20] },

  55: { name: "Sand", solid: true, breakTime: 320, drops: [{ item: "sand_block", count: 1 }, { item: "sand_seed", count: 1, chance: .5 }], color: "#f4d27b", sprite: [124, 90, 20, 20] },
  56: { name: "Wood Block", solid: true, breakTime: 520, drops: [{ item: "wood_block", count: 1 }, { item: "wood_seed", count: 1, chance: .5 }, { item: "gems", count: 1, chance: .5 }], color: "#b8753d", sprite: [148, 90, 20, 20] },
  57: { name: "Glass Block", solid: true, breakTime: 420, drops: [{ item: "glass_block", count: 1 }], color: "#9de8f2", sprite: [172, 90, 20, 20] },
  58: { name: "World Door", solid: false, breakTime: 420, drops: [{ item: "door_block", count: 1 }], worldDoor: true, color: "#59b9dd", sprite: [196, 90, 20, 20] },
  59: { name: "Ladder", solid: false, breakTime: 260, drops: [{ item: "ladder", count: 1 }], ladder: true, color: "#d79b51", sprite: [220, 90, 20, 20] },
  60: { name: "Checkpoint", solid: false, breakTime: 600, drops: [{ item: "checkpoint_block", count: 1 }], checkpoint: true, color: "#55d98a", sprite: [244, 90, 20, 20] },
  61: { name: "Water", solid: false, unbreakable: true, water: true, color: "#39bde8", sprite: [268, 90, 20, 20] },
  62: { name: "Palm Tree", solid: false, breakTime: 520, harvest: { drops: [{ item: "wood_block", min: 1, max: 3 }, { item: "coconut_block", count: 1, chance: .5 }, { item: "wood_background", count: 2 }] }, color: "#42c66c", sprite: [292, 90, 20, 20] },
  63: { name: "Coconut Block", solid: true, breakTime: 360, drops: [{ item: "coconut_block", count: 1 }], color: "#8a552e", sprite: [280, 190, 20, 20] },
  64: { name: "Wooden Platform", solid: false, oneWay: true, breakTime: 400, drops: [{ item: "wooden_platform", count: 1 }], color: "#df985b", sprite: [4, 250, 20, 20] },
  65: { name: "Bounce Pad", solid: true, bounce: true, breakTime: 500, drops: [{ item: "bounce_pad", count: 1 }], color: "#d982ff", sprite: [28, 250, 20, 20] },
  66: { name: "Ice Block", solid: true, ice: true, breakTime: 420, drops: [{ item: "ice_block", count: 1 }], color: "#9ae7ff", sprite: [52, 250, 20, 20] },
  67: { name: "Spike Block", solid: false, hazard: true, breakTime: 500, drops: [{ item: "spike_block", count: 1 }], color: "#ef6683", sprite: [76, 250, 20, 20] },
  68: { name: "Snow Block", solid: true, breakTime: 320, drops: [{ item: "snow_block", count: 1 }, { item: "snowball", count: 3 }], color: "#effaff", sprite: [100, 250, 20, 20] },
  69: { name: "Snowy Pine Tree", solid: false, breakTime: 520, harvest: { drops: [{ item: "wood_block", min: 2, max: 4 }, { item: "wood_background", count: 2 }] }, color: "#64c9bd", sprite: [124, 250, 20, 20] },
  70: { name: "Ice Crystal", solid: false, glow: true, breakTime: 450, drops: [{ item: "ice_crystal", count: 1 }, { item: "gems", min: 4, max: 8 }], color: "#b2a1ff", sprite: [148, 250, 20, 20] },
  71: { name: "Icicle", solid: false, icicle: true, breakTime: 350, drops: [{ item: "icicle", count: 1 }], color: "#b0f3ff", sprite: [172, 250, 20, 20] },
  72: { name: "Igloo Background Wall", solid: false, unbreakable: true, backgroundOnly: true, color: "#abcbdc", sprite: [268, 250, 20, 20] },
  73: { name: "Snowman", solid: false, breakTime: 450, drops: [{ item: "snowball", count: 5 }], color: "#effaff", sprite: [292, 250, 20, 20] },

  74: { name: "Coal", solid: true, breakTime: 1000, drops: [{ item: "coal_block", count: 1 }, { item: "coal_seed", count: 1 }], color: "#394457", sprite: [4, 280, 20, 20] },
  75: { name: "Wood Seed", solid: false, breakTime: 180, drops: [{ item: "wood_seed", count: 1 }], growTime: 30000, growsInto: 20, color: "#b8753d", sprite: [28, 280, 18, 18] },
  76: { name: "Coal Seed", solid: false, breakTime: 180, drops: [{ item: "coal_seed", count: 1 }], growTime: 60000, growsInto: 77, color: "#394457", sprite: [50, 280, 18, 18] },
  77: { name: "Coal Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "coal_block", min: 1, max: 3 }, { item: "coal_seed", count: 1 }] }, color: "#394457", sprite: [72, 280, 20, 20] },
  78: { name: "Torch", solid: false, breakTime: 220, drops: [{ item: "torch", count: 1 }], lightRadius: 5, color: "#ffca55", sprite: [96, 280, 20, 20] },
  79: { name: "Torch Seed", solid: false, breakTime: 180, drops: [{ item: "torch_seed", count: 1 }], growTime: 45000, growsInto: 80, color: "#ffca55", sprite: [120, 280, 18, 18] },
  80: { name: "Torch Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "torch", min: 1, max: 3 }, { item: "torch_seed", count: 1, chance: .5 }] }, color: "#ffca55", sprite: [142, 280, 20, 20] },

  81: { name: "Pumpkin", solid: true, breakTime: 450, drops: [{ item: "pumpkin_block", count: 1 }, { item: "pumpkin_seed", count: 1, chance: .5 }], color: "#e88a32", sprite: [4, 320, 20, 20] },
  82: { name: "Pumpkin Seed", solid: false, breakTime: 180, drops: [{ item: "pumpkin_seed", count: 1 }], growTime: 45000, growsInto: 83, color: "#e88a32", sprite: [28, 320, 18, 18] },
  83: { name: "Pumpkin Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "pumpkin_block", min: 1, max: 3 }, { item: "pumpkin_seed", count: 1, chance: .5 }] }, color: "#e88a32", sprite: [50, 320, 20, 20] },
  84: { name: "Jack'o Lantern", solid: true, breakTime: 450, lightRadius: 5, drops: [{ item: "jack_o_lantern", count: 1 }, { item: "jack_o_lantern_seed", count: 1, chance: .5 }], color: "#ffa64c", sprite: [74, 320, 20, 20] },
  85: { name: "Jack'o Lantern Seed", solid: false, breakTime: 180, drops: [{ item: "jack_o_lantern_seed", count: 1 }], growTime: 60000, growsInto: 86, color: "#ffa64c", sprite: [98, 320, 18, 18] },
  86: { name: "Jack'o Lantern Plant", solid: false, breakTime: 400, harvest: { drops: [{ item: "jack_o_lantern", min: 1, max: 3 }, { item: "jack_o_lantern_seed", count: 1, chance: .5 }] }, color: "#ffa64c", sprite: [120, 320, 20, 20] },
  87: { name: "Leaves Batch Block", solid: true, breakTime: 250, drops: [{ item: "leaves_batch", count: 1 }], color: "#ce703d", sprite: [144, 320, 20, 20] },
  88: { name: "Wood Background", solid: false, backgroundOnly: true, breakTime: 350, drops: [{ item: "wood_background", count: 1 }], color: "#876044", sprite: [168, 320, 20, 20] },
  89: { name: "Autumn Ground", solid: true, breakTime: 420, drops: [{ item: "autumn_ground", count: 1 }, { item: "dirt_seed", count: 1, chance: .5 }], color: "#c3773f", sprite: [192, 320, 20, 20] },
  90: { name: "Golden Autumn Tree", solid: false, breakTime: 480, harvest: { drops: [{ item: "tile_90", count: 1 }, { item: "wood_block", min: 1, max: 3 }, { item: "wood_seed", count: 1, chance: .5 }, { item: "wood_background", count: 2 }] }, color: "#e7ba42", sprite: [216, 320, 20, 20] },
  91: { name: "Orange Autumn Tree", solid: false, breakTime: 480, harvest: { drops: [{ item: "tile_91", count: 1 }, { item: "wood_block", min: 1, max: 3 }, { item: "wood_seed", count: 1, chance: .5 }, { item: "wood_background", count: 2 }] }, color: "#e1873b", sprite: [240, 320, 20, 20] },
  92: { name: "Red Autumn Tree", solid: false, breakTime: 480, harvest: { drops: [{ item: "tile_92", count: 1 }, { item: "wood_block", min: 1, max: 3 }, { item: "wood_seed", count: 1, chance: .5 }, { item: "wood_background", count: 2 }] }, color: "#b94840", sprite: [264, 320, 20, 20] },
  93: { name: "Hay Bale", solid: true, breakTime: 400, drops: [{ item: "hay_bale", count: 1 }], color: "#d5ad51", sprite: [288, 320, 20, 20] },
  94: { name: "Rustic Fence", solid: false, breakTime: 300, drops: [{ item: "rustic_fence", count: 1 }], color: "#b98251", sprite: [4, 344, 20, 20] },
  95: { name: "Cabin Roof", solid: true, breakTime: 600, drops: [{ item: "cabin_roof", count: 1 }], color: "#694839", sprite: [28, 344, 20, 20] },
  96: { name: "Harvest Crate", solid: true, breakTime: 450, drops: [{ item: "harvest_crate", count: 1 }], color: "#c18b53", sprite: [52, 344, 20, 20] },
  97: { name: "Forest Mushroom", solid: false, breakTime: 200, drops: [{ item: "forest_mushroom", count: 1 }], color: "#ba5844", sprite: [76, 344, 20, 20] },

  40: { name: "Red Flower", solid: false, breakTime: 200, drops: [{ item: "red_flower_seed", count: 1, chance: .5 }, { item: "red_flower", count: 1, chance: .2 }], color: "#ff628c", sprite: [4, 60, 18, 18] },
  41: { name: "Blue Flower", solid: false, breakTime: 200, drops: [{ item: "blue_flower_seed", count: 1, chance: .5 }, { item: "blue_flower", count: 1, chance: .2 }], color: "#43b9ff", sprite: [26, 60, 18, 18] },
  42: { name: "Green Flower", solid: false, breakTime: 200, drops: [{ item: "green_flower_seed", count: 1, chance: .5 }, { item: "green_flower", count: 1, chance: .2 }], color: "#65ec81", sprite: [48, 60, 18, 18] },
  43: { name: "Yellow Flower", solid: false, breakTime: 200, drops: [{ item: "yellow_flower_seed", count: 1, chance: .5 }, { item: "yellow_flower", count: 1, chance: .2 }], color: "#ffdb42", sprite: [70, 60, 18, 18] },

  50: { name: "Red Block", solid: true, breakTime: 700, drops: [{ item: "red_block_seed", count: 1, chance: .5 }, { item: "red_block", count: 1, chance: .2 }], color: "#ff5975", sprite: [4, 90, 20, 20] },
  51: { name: "Blue Block", solid: true, breakTime: 700, drops: [{ item: "blue_block_seed", count: 1, chance: .5 }, { item: "blue_block", count: 1, chance: .2 }], color: "#359ef5", sprite: [28, 90, 20, 20] },
  52: { name: "Green Block", solid: true, breakTime: 700, drops: [{ item: "green_block_seed", count: 1, chance: .5 }, { item: "green_block", count: 1, chance: .2 }], color: "#4edb79", sprite: [52, 90, 20, 20] },
  53: { name: "Yellow Block", solid: true, breakTime: 700, drops: [{ item: "yellow_block_seed", count: 1, chance: .5 }, { item: "yellow_block", count: 1, chance: .2 }], color: "#ffcf3f", sprite: [76, 90, 20, 20] },
};

// Sorted tile pairs make splicing work in either planting order.
export const SEED_RECIPES = {
  "12+15": "red_block_seed",
  "12+16": "blue_block_seed",
  "12+17": "green_block_seed",
  "12+18": "yellow_block_seed",
  "12+13": "brick_seed",
  "13+109": "glass_block_seed",
  "13+76": "stone_wall_seed",
  "13+75": "stone_background_seed",
  "18+75": "ladder_seed",
  "75+76": "torch_seed",
  "79+82": "jack_o_lantern_seed",
};

export function spliceResult(firstTile, secondTile) {
  if (!TILE_DEFS[firstTile]?.growTime || !TILE_DEFS[secondTile]?.growTime) return null;
  return SEED_RECIPES[[firstTile, secondTile].sort((a, b) => a - b).join("+")] ?? null;
}

export const ITEM_DEFS = {
  wooden_door: { name: "Wooden Door", placesTile: 108, furnitureId: "wooden_door", color: "#b78653", description: "An open wooden doorway you can walk through. Place like a block; mine to collect and move it." },
  pumpkin_block: { name: "Pumpkin", placesTile: 81, color: "#e88a32", sprite: [4, 320, 20, 20], description: "Found in autumn worlds. Mining gives a Pumpkin and a 50% chance of one Pumpkin Seed." },
  pumpkin_seed: { name: "Pumpkin Seed", placesTile: 82, excludeFromSeedPackage: true, color: "#e88a32", sprite: [28, 320, 18, 18], description: "50% chance from pumpkins. Grows in 45 seconds. Splice with a Torch Seed for a Jack'o Lantern Seed." },
  jack_o_lantern: { name: "Jack'o Lantern", placesTile: 84, color: "#ffa64c", sprite: [74, 320, 20, 20], description: "A carved pumpkin that lights five nearby tiles. Grow from a Jack'o Lantern Seed." },
  jack_o_lantern_seed: { name: "Jack'o Lantern Seed", placesTile: 85, excludeFromSeedPackage: true, color: "#ffa64c", sprite: [98, 320, 18, 18], description: "Splice Pumpkin Seed + Torch Seed on the same tile, in either order. Grows in 60 seconds." },
  leaves_batch: { name: "Leaves Batch Block", placesTile: 87, color: "#ce703d", sprite: [144, 320, 20, 20], description: "Autumn worlds replenish leaf batches every real hour, up to five on the map, including placed batches." },
  wood_background: { name: "Wood Background", placesTile: 88, backgroundOnly: true, color: "#876044", sprite: [168, 320, 20, 20], description: "All trees drop two wood walls. Decorative background: walk and build in front of it. Mine an empty foreground tile to remove its wall." },
  autumn_ground: { name: "Autumn Ground", placesTile: 89, color: "#c3773f", sprite: [192, 320, 20, 20], description: "Orange earth from autumn worlds." },
  hay_bale: { name: "Hay Bale", placesTile: 93, color: "#d5ad51", sprite: [288, 320, 20, 20], description: "Harvest-village building material. Mine and reuse it." },
  rustic_fence: { name: "Rustic Fence", placesTile: 94, color: "#b98251", sprite: [4, 344, 20, 20], description: "A decorative fence found around pumpkin patches and harvest villages." },
  cabin_roof: { name: "Cabin Roof", placesTile: 95, color: "#694839", sprite: [28, 344, 20, 20], description: "Dark timber shingles from woodland cabins." },
  harvest_crate: { name: "Harvest Crate", placesTile: 96, color: "#c18b53", sprite: [52, 344, 20, 20], description: "A reusable wooden crate from harvest villages." },
  forest_mushroom: { name: "Forest Mushroom", placesTile: 97, color: "#ba5844", sprite: [76, 344, 20, 20], description: "A small woodland decoration found beside autumn trees and ponds." },
  ghost_buster: { name: "Ghost Buster", tool: true, npcOnly: true, color: "#84d9c6", sprite: [100, 344, 20, 20], description: "Available only from NPC rewards configured by the admin. Select it and click/tap a nearby ghost, or press E to catch the nearest ghost. Caught ghosts become pets." },
  wood_seed: { name: "Wood Seed", placesTile: 75, color: "#b8753d", sprite: [28, 280, 18, 18], description: "Plant to grow a Tree in 30 seconds. Splice with Coal Seed for Torch Seed or with Yellow Flower Seed for Ladder Seed." },
  coal_seed: { name: "Coal Seed", placesTile: 76, color: "#394457", sprite: [50, 280, 18, 18], description: "Found by mining underground Coal. Grows in 60 seconds. Combine with a Wood Seed for a Torch Seed." },
  coal_block: { name: "Coal", placesTile: 74, color: "#394457", sprite: [4, 280, 20, 20], description: "Normal worlds start with 40 underground deposits. Mining gives Coal and one replantable Coal Seed." },
  torch_seed: { name: "Torch Seed", placesTile: 79, color: "#ffca55", sprite: [120, 280, 18, 18], description: "Splice Wood Seed + Coal Seed on the same tile. Grows in 45 seconds; harvest for 1–3 torches and a 50% chance of one Torch Seed." },
  torch: { name: "Torch", placesTile: 78, color: "#ffca55", sprite: [96, 280, 20, 20], description: "Harvested from a Torch Plant. Lights nearby ground within five tiles; mine to move it." },
  ice_crystal: { name: "Ice Crystal", placesTile: 70, color: "#b2a1ff", sprite: [148, 250, 20, 20], description: "Mine glowing crystals in ice caves. Place them as luminous decorations." },
  icicle: { name: "Icicle", placesTile: 71, color: "#b0f3ff", sprite: [172, 250, 20, 20], description: "Hang below a solid ceiling. Shakes, then falls when someone approaches underneath." },
  snowball: { name: "Snowball", throwable: true, color: "#effaff", sprite: [196, 250, 20, 20], description: "Mine Snow Blocks or buy in Tools & Upgrades. Select and click/tap or press E to throw. Harmless snowball tags!" },
  igloo_kit: { name: "Igloo Kit", buildsIgloo: true, color: "#ceeafa", sprite: [220, 250, 20, 20], description: "Place on a clear 9-tile-wide area with 5 tiles of headroom. The doorway opens on the right." },
  snow_block: { name: "Snow Block", placesTile: 68, color: "#effaff", sprite: [100, 250, 20, 20], description: "Mine snow in ice and snow worlds, then build with it." },
  wooden_platform: { name: "Wooden Platform", placesTile: 64, color: "#df985b", sprite: [4, 250, 20, 20], description: "Jump through from below and land on top." },
  bounce_pad: { name: "Bounce Pad", placesTile: 65, color: "#d982ff", sprite: [28, 250, 20, 20], description: "Land on top to launch high into the air." },
  ice_block: { name: "Ice Block", placesTile: 66, color: "#9ae7ff", sprite: [52, 250, 20, 20], description: "Slippery footing: momentum takes longer to stop or reverse." },
  spike_block: { name: "Spike Block", placesTile: 67, color: "#ef6683", sprite: [76, 250, 20, 20], description: "Touching spikes sends you to your checkpoint, or world spawn." },
  brick_seed: { name: "Brick Seed", placesTile: 37, color: "#f57e66", sprite: [246, 130, 18, 18], description: "Splice Clay and Rock Seeds on the same tile. Grows into a Brick Plant." },
  brick_block: { name: "Brick Block", placesTile: 54, color: "#f57e66", sprite: [100, 90, 20, 20], description: "A sturdy brick building block." },
  sand_block: { name: "Sand", placesTile: 55, color: "#f4d27b", sprite: [124, 90, 20, 20], description: "Found in beach worlds. Mining has a 50% chance to drop a Sand Seed." },
  sand_seed: { name: "Sand Seed", placesTile: 109, color: "#f4d27b", sprite: [4, 368, 18, 18], description: "Grows Sand in 30 seconds. Splice with a Rock Seed for a Glass Block Seed." },
  glass_block_seed: { name: "Glass Block Seed", placesTile: 111, color: "#9de8f2", sprite: [50, 368, 18, 18], description: "Splice Rock Seed and Sand Seed. Grows in 50 seconds and yields 2–4 Glass Blocks." },
  ladder_seed: { name: "Ladder Seed", placesTile: 113, color: "#d79b51", sprite: [96, 368, 18, 18], description: "Splice Yellow Flower Seed and Wood Seed. Grows in 45 seconds and yields 2–4 Ladders." },
  stone_wall_seed: { name: "Stone Wall Seed", placesTile: 115, excludeFromSeedPackage: true, color: "#c5c0b5", sprite: [142, 368, 18, 18], description: "Splice Rock Seed and Coal Seed. Grows in 55 seconds and yields 2–4 Stone Wall Blocks." },
  stone_background_seed: { name: "Stone Background Seed", placesTile: 117, excludeFromSeedPackage: true, color: "#93989d", sprite: [188, 368, 18, 18], description: "Splice Rock Seed and Wood Seed. Grows in 45 seconds and yields 2–4 Stone Background blocks." },
  stone_wall: { name: "Stone Wall Block", placesTile: 119, color: "#c5c0b5", description: "A solid building block that connects to nearby Stone Wall Blocks. Mine to move it." },
  stone_background: { name: "Stone Background", placesTile: 120, backgroundOnly: true, color: "#93989d", description: "A stone wall you can walk and build in front of. Mine it where the foreground is empty." },
  wood_block: { name: "Wood Block", placesTile: 56, color: "#b8753d", sprite: [148, 90, 20, 20], description: "Trees drop wood and two Wood Background walls. Breaking wood has independent 50% chances for one Wood Seed and one gem." },
  glass_block: { name: "Glass Block", placesTile: 57, color: "#9de8f2", sprite: [172, 90, 20, 20], description: "Clear building glass from the Sky Market or a Glass Plant." },
  door_block: { name: "World Door", placesTile: 58, color: "#59b9dd", sprite: [196, 90, 20, 20], description: "Walk through it to visit its destination. Select the Wrench and tap it to choose a world." },
  ladder: { name: "Ladder", placesTile: 59, color: "#d79b51", sprite: [220, 90, 20, 20], description: "Hold jump while touching it to climb at a steady speed." },
  checkpoint_block: { name: "Checkpoint", placesTile: 60, color: "#55d98a", sprite: [244, 90, 20, 20], description: "Walk over it to set your respawn point in this world." },
  coconut_block: { name: "Coconut Block", placesTile: 63, color: "#8a552e", sprite: [280, 190, 20, 20], description: "A tropical block found in beach worlds." },
  wrench: { name: "Wrench", tool: true, color: "#f4ca58", sprite: [314, 112, 18, 18], description: "Select it, then tap World Doors to configure them or players to request a trade." },
  dirt_seed: { name: "Dirt Seed", placesTile: 10, color: "#8cd46f", sprite: [3, 193, 18, 18], description: "Grows into a Tree that drops Wood Blocks." },
  moon_seed: { name: "Moonflower Seed", placesTile: 11, color: "#9ac8ff", sprite: [4, 223, 18, 18], description: "Grows into a Moonflower." },
  clay_seed: { name: "Clay Seed", placesTile: 12, color: "#b8b4c8", sprite: [4, 130, 18, 18], description: "Grows into a Clay Plant. Place a flower seed on the same tile for colored block seeds, or a Rock Seed for a Brick Seed." },
  rock_seed: { name: "Rock Seed", placesTile: 13, color: "#948ea7", sprite: [26, 130, 18, 18], description: "Splice with Clay Seed for Brick Seed or with Sand Seed for Glass Block Seed." },
  lava_seed: { name: "Lava Seed", placesTile: 14, color: "#ff9a4a", sprite: [48, 130, 18, 18], description: "Grows into a Lava Plant." },
  red_flower_seed: { name: "Red Flower Seed", placesTile: 15, color: "#ff628c", sprite: [70, 130, 18, 18], description: "Grows Red Flowers. Place it on the same tile as a Clay Seed for a Red Block Seed." },
  blue_flower_seed: { name: "Blue Flower Seed", placesTile: 16, color: "#43b9ff", sprite: [92, 130, 18, 18], description: "Grows Blue Flowers. Place it on the same tile as a Clay Seed for a Blue Block Seed." },
  green_flower_seed: { name: "Green Flower Seed", placesTile: 17, color: "#65ec81", sprite: [114, 130, 18, 18], description: "Grows Green Flowers. Place it on the same tile as a Clay Seed for a Green Block Seed." },
  yellow_flower_seed: { name: "Yellow Flower Seed", placesTile: 18, color: "#ffdb42", sprite: [136, 130, 18, 18], description: "Splice with Clay Seed for Yellow Block Seed or with Wood Seed for Ladder Seed." },
  red_block_seed: { name: "Red Block Seed", placesTile: 19, color: "#ff5975", sprite: [158, 130, 18, 18], description: "Grows into a Red Block Plant." },
  blue_block_seed: { name: "Blue Block Seed", placesTile: 22, color: "#359ef5", sprite: [180, 130, 18, 18], description: "Grows into a Blue Block Plant." },
  green_block_seed: { name: "Green Block Seed", placesTile: 23, color: "#4edb79", sprite: [202, 130, 18, 18], description: "Grows into a Green Block Plant." },
  yellow_block_seed: { name: "Yellow Block Seed", placesTile: 24, color: "#ffcf3f", sprite: [224, 130, 18, 18], description: "Grows into a Yellow Block Plant." },
  dirt_block: { name: "Dirt Block", placesTile: 1, color: "#a96a46", sprite: [84, 12, 20, 20], description: "A sturdy building block." },
  rock: { name: "Rock", placesTile: 2, color: "#948ea7", sprite: [139, 12, 20, 20], description: "A durable building block." },
  clay_block: { name: "Clay", placesTile: 4, color: "#b8b4c8", sprite: [84, 40, 20, 20], description: "Smooth building clay." },
  lava_block: { name: "Lava", placesTile: 5, color: "#ff9a4a", sprite: [139, 40, 20, 20], description: "Molten rock. Handle with care." },
  red_flower: { name: "Red Flower", placesTile: 40, color: "#ff628c", sprite: [4, 60, 18, 18], description: "A bright decorative flower." },
  blue_flower: { name: "Blue Flower", placesTile: 41, color: "#43b9ff", sprite: [26, 60, 18, 18], description: "A calm decorative flower." },
  green_flower: { name: "Green Flower", placesTile: 42, color: "#65ec81", sprite: [48, 60, 18, 18], description: "A fresh decorative flower." },
  yellow_flower: { name: "Yellow Flower", placesTile: 43, color: "#ffdb42", sprite: [70, 60, 18, 18], description: "A sunny decorative flower." },
  red_block: { name: "Red Block", placesTile: 50, color: "#ffb0b6", sprite: [4, 90, 20, 20], description: "A colorful building block." },
  blue_block: { name: "Blue Block", placesTile: 51, color: "#9ae7ff", sprite: [28, 90, 20, 20], description: "A colorful building block." },
  green_block: { name: "Green Block", placesTile: 52, color: "#b3ff91", sprite: [52, 90, 20, 20], description: "A colorful building block." },
  yellow_block: { name: "Yellow Block", placesTile: 53, color: "#fff59b", sprite: [76, 90, 20, 20], description: "A colorful building block." },
  gems: { name: "Sky Gems", currency: true, color: "#ffdf5f", sprite: [280, 220, 18, 18], description: "Spend these in the Sky Market." },
  pickaxe: { name: "Pickaxe", color: "#c8c8d4", sprite: [314, 88, 18, 18], description: "Breaks blocks 55% faster. A tool — it can't be placed." },
  white_door: { name: "White Door", placesTile: 6, color: "#f4f2fa", sprite: [314, 40, 18, 18], description: "Click it to return to the World Gate. You respawn here." },
  world_lock: { name: "World Lock", placesTile: 7, color: "#f2c14e", sprite: [314, 64, 18, 18], description: "Locks a world so only you can build or break in it." },
};

for (const furniture of FURNITURE) {
  const { id, tile, name, color, lightRadius } = furniture;
  TILE_DEFS[tile] = { name, color, solid: false, furnitureId: id, lightRadius, breakTime: 300, drops: [{ item: id, count: 1 }] };
  ITEM_DEFS[id] = { name, color, placesTile: tile, furnitureId: id, description: lightRadius ? "Walk-through furniture that lights nearby tiles. Mine to move it." : "Walk-through furniture for your home. Mine to move it." };
}

// These plants use their seed forms in inventories, including former crop items in old saves.
const plantInventorySeeds = new Map([
  [25, "clay_seed"], [26, "rock_seed"], [27, "lava_seed"],
  [28, "red_flower_seed"], [29, "blue_flower_seed"],
  [31, "green_flower_seed"], [32, "yellow_flower_seed"],
  [33, "red_block_seed"], [34, "blue_block_seed"],
  [35, "green_block_seed"], [36, "yellow_block_seed"], [38, "brick_seed"],
  [110, "sand_seed"], [112, "glass_block_seed"], [114, "ladder_seed"],
  [116, "stone_wall_seed"], [118, "stone_background_seed"],
]);

export function canonicalItemId(itemId) {
  if (typeof itemId !== "string" || !itemId.startsWith("tile_")) return itemId;
  return plantInventorySeeds.get(Number(itemId.slice(5))) ?? itemId;
}

// Include terrain and decorations in the admin catalogue.
for (const [id, tile] of Object.entries(TILE_DEFS)) {
  const tileId = Number(id);
  if (tileId === 0 || plantInventorySeeds.has(tileId) || Object.values(ITEM_DEFS).some(item => item.placesTile === tileId)) continue;
  ITEM_DEFS[`tile_${id}`] = { name: tile.name, placesTile: tileId, color: tile.color, sprite: tile.sprite, backgroundOnly: tile.backgroundOnly === true, description: `Place ${tile.name}.` };
}

export const SLOT_UPGRADE = { item: "inventory_slots", amount: 5, cost: 500 };

export const SHOP_ITEMS = [
  { item: "wooden_door", amount: 1, cost: 20 },
  ...FURNITURE.map(item => ({ item: item.id, amount: 1, cost: item.cost })),
  { item: "wood_block", amount: 25, cost: 25 },
  { item: "brick_block", amount: 25, cost: 40 },
  { item: "glass_block", amount: 10, cost: 20 },
  { item: "wood_background", amount: 25, cost: 15 },
  { item: "ladder", amount: 10, cost: 20 },
  { item: "builder_package", name: "Builder Pack", icon: "wood_block", amount: 1, cost: 150, rewards: [
    { item: "wood_block", amount: 50 }, { item: "brick_block", amount: 50 },
    { item: "glass_block", amount: 20 }, { item: "wood_background", amount: 50 },
    { item: "ladder", amount: 10 },
  ] },
  { item: "seed_package", amount: 3, cost: 250 },
  { item: "dirt_seed", amount: 2, cost: 2 },
  { item: "moon_seed", amount: 1, cost: 25 },
  { item: "dirt_block", amount: 4, cost: 4 },
  { item: "rock", amount: 2, cost: 6 },
  { item: "igloo_kit", amount: 1, cost: 250 },
  { item: "checkpoint_block", amount: 1, cost: 500 },
  { item: "parkour_package", name: "Parkour Package", amount: 1, cost: 1500, rewards: [
    { item: "ice_block", amount: 15 },
    { item: "spike_block", amount: 20 },
    { item: "checkpoint_block", amount: 4 },
    { item: "lava_block", amount: 35 },
    { item: "wooden_platform", amount: 15 },
    { item: "bounce_pad", amount: 5 },
  ] },
  SLOT_UPGRADE,
  { item: "pickaxe", amount: 1, cost: 750 },
  { item: "snowball", amount: 20, cost: 10 },
  { item: "world_lock", amount: 1, cost: 15000 },
];

export const SHOP_SECTIONS = [
  { id: "seeds", name: "Seeds & Growing", icon: "dirt_seed", description: "Seeds and surprise packages", items: ["seed_package", "dirt_seed", "moon_seed"] },
  { id: "building", name: "Building Blocks", icon: "dirt_block", description: "Blocks, furniture, igloos and parkour packs", items: ["wooden_door", "builder_package", "wood_block", "brick_block", "glass_block", "wood_background", "ladder", "dirt_block", "rock", "igloo_kit", "checkpoint_block", "parkour_package", ...FURNITURE.map(item => item.id)] },
  { id: "upgrades", name: "Tools & Upgrades", icon: "pickaxe", description: "Equipment, snowballs and upgrades", items: ["pickaxe", "snowball", "inventory_slots", "world_lock"] },
];

export function isSolid(tileId) {
  return Boolean(TILE_DEFS[tileId]?.solid);
}
