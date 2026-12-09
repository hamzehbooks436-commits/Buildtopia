# Buildtopia Multiplayer

Buildtopia is a shared browser sandbox designed for GitHub Pages. Players can use an online account or choose **Play locally** to save worlds only on their device. Online worlds, planted seeds, edits, presence, trades, and each player's inventory are stored in Firebase Realtime Database.

## Controls

For local play, run **start-buildtopia.bat** and open **http://127.0.0.1:4173/**. The launcher serves this game folder; opening HTML files directly shows a launch guide. Versioned module imports refresh the updated game code. Enter any new world name and choose Normal, Beach, Winter, or Autumn. Previously saved worlds keep their original terrain.

- **A/D** or **arrow keys** — move
- **W**, **Up**, or **Space** — jump
- **Hold click / press a block** — mine or harvest
- **Right click** or **E** — place the selected item on desktop
- **1–5** — select a hotbar slot
- **Mouse wheel** or **+/-** — zoom in and out (you stay centered)
- **Click a White Door** — return to the World Gate (the door is also your respawn point)
- **Pickaxe** (Sky Market, 500 gems) — breaks blocks 55% faster; a tool, not a placeable block
- **I** or the **Inventory** handle above the hotbar expands the backpack. Select a slot to equip it. Drag items on desktop, or hold an item and tap a destination on touch screens. With a slot focused, **Shift+Enter** picks up the item for a keyboard move.
- **Wrench** — select it in Inventory, then tap a World Door to set its destination or tap another online player to request a trade
- **Sky Market** — open the shop
- **World Gate** — save and return to the world-picker page

On iPad and other touch devices, movement and jump buttons appear automatically. Tap an empty tile to place the selected item, tap a compatible planted seed to splice it, or press an occupied tile to mine and harvest. The game controls disable browser text selection so touches stay in the game.

Sky Market opens a section menu: **Seeds & Growing**, **Building Blocks**, and **Tools & Upgrades**. Tap a section to open its own shop view. Use **All sections** or Escape to go back; **Close** exits the market.

## Autumn worlds

Autumn worlds follow a shared 12-minute day/night cycle: eight minutes of daylight and four minutes of night, with warm dusk and dawn transitions, a moon and stars behind drifting clouds, and dimmer nighttime terrain and leaves. Torches and Jack'o Lanterns light nearby surface tiles at night. The cycle continues through saves and applies automatically to existing autumn worlds.


Choose **Autumn** when joining a new world. Worlds are now **256 × 72 blocks**, twice their original area. Autumn maps have a heavily clouded sky, drifting leaves, nearly flat orange ground, sparse one-block yellow/orange/red trees, a cabin, a pumpkin patch, a harvest stall, and a protected family house. Ponds and floating structure labels have been removed. Older 128-wide saves expand without shifting player builds; untouched generated autumn terrain is upgraded to the sparse layout.

- **Pumpkin:** found around the forest and pumpkin patches. Mining returns a Pumpkin and has a **50% chance of one Pumpkin Seed**. Plant the seed to grow a Pumpkin Plant in 45 seconds; harvest for 1–3 pumpkins and a 50% chance of one seed.
- **Pumpkin Seed + Torch Seed → Jack'o Lantern Seed:** splice on the same tile in either order before either grows. The result grows in 60 seconds. Harvest for 1–3 Jack'o Lanterns and a 50% chance of one seed. Placed lanterns light nearby tiles.
- **Leaves Batch Block:** Every real hour, autumn worlds replenish leaf batches up to **five on the map**, counting placed batches too. The clock persists through saves; occupied tiles and buildings are preserved.
- **Wood Background:** every tree type drops two walls. Place these in the background and build or walk in front of them. On desktop, hold click on a wall with empty foreground to mine it. On touch devices, select an empty slot or Pickaxe and hold the wall. Hay Bales, Rustic Fences, Cabin Roofs, Harvest Crates, and Forest Mushrooms can also be collected from generated places and reused.
- **Ghost pets:** select a **Ghost Buster**, click/tap a ghost within four tiles, or press **E** near one. A captured ghost becomes your saved pet and follows you across worlds. Open **Sky Market → Clothes → Pets** to choose a follower or dismiss it. Pets also appear in **Sky Market → Clothes → Pets**, where equipping and dismissing are free. One ghost starts in an autumn world; **one more spawns each real hour, up to two uncaught ghosts**. The saved clock prevents reloads or missed hours from spawning a crowd. Online players can see each other's followers. World claims persist before pet saving and automatically recover after a failed save or on re-entry.
- **Ghost Buster distribution:** only through NPC rewards configured by the admin. In your NPC editor, add **Ghost Buster** under **NPC gives**. It has no shop offer, crafting recipe, starter grant, natural drop, or free-admin-catalogue entry. The generated family does not distribute this tool. Autumn seeds are excluded from random seed packages.

The family house, including its walls, background, foundation and doorways, is protected against mining and building. **Mara** trades 10 Pumpkins for 50 Sky Gems; **Rowan** trades 5 Forest Mushrooms for 20 Sky Gems; **Elias** trades 20 Autumn Trees in any colour mix for one Pickaxe. All three trades are repeatable and preserve payment on insufficient funds or bag space. Harvesting autumn trees now also gives the tree itself for collection, replanting or trading. Family NPCs work in local and online worlds and are kept separate from admin-created NPCs.

## Winter worlds

Choose **Winter** when joining a new world. Winter worlds contain mineable Snow Blocks, snowy pines that drop wood, and a wide frozen lake made from slippery Ice Blocks.

The winter sky follows a 12-minute cycle: eight minutes of daylight and four minutes of night, with smooth sky transitions. Northern lights appear only at night and change their colour palette each night. Random gentle snow showers can happen during either day or night, with clear periods between them. Weather uses a shared clock for local and online play. Summer flowers do not naturally grow in winter worlds.

New winter worlds also include:

- **Ice caves:** two connected underground chambers. The ladder entrance is east of the snowy pines, before the frozen lake. Mine glowing Ice Crystals for collectible crystal decorations and gems.
- **Igloos:** two snow-built structures with doorways on the right and recessed snow-brick background walls. Background walls are decorative and stay in saves; intact older igloos receive them on loading. Explore igloos or buy an **Igloo Kit** in **Building Blocks** for **250 gems**. Select the kit, then click/tap a clear site or place with E/right-click: the target is the bottom middle of the interior. Allow nine tiles of width and five tiles of headroom. Snow Blocks can also be used to build your own design.
- **Penguins:** friendly creatures that waddle around the frozen lake and turn at obstacles and ledges.
- **Icicles:** ceiling hazards that shake for a moment before falling when someone approaches below. A hit returns the player to their checkpoint or spawn; icicles shatter on landing. Mine them carefully and hang collected icicles beneath solid ceilings.
- **Snowballs:** mining each Snow Block gives three snowballs; **Tools & Upgrades** sells 20 for **10 gems**. Select snowballs and click/tap to aim and throw, or press **E** to throw forward. They travel in an arc, splat against walls and players, and tag friends without damage or respawning. Online throws are shared through player presence.

The caves and igloos generate in new Winter worlds. Snowball collection, kits, and collected decorations also work in existing worlds.

## Parkour blocks

In **Sky Market → Building Blocks**, buy the **Parkour Package** for **1,500 gems**: 15 Ice Blocks, 20 Spike Blocks, 4 Checkpoints, 35 Lava, 15 Wooden Platforms, and 5 Bounce Pads. The whole package requires inventory space; failed purchases spend no gems. Checkpoints are also sold individually there for 500 gems each. Ice, spikes, platforms and bounce pads are available through the package.

- **Wooden Platform**: jump through from below or the sides and land on its top.
- **Bounce Pad**: landing on top automatically launches you higher than a normal jump.
- **Ice Block**: slippery ground that slows stopping and changing direction.
- **Spike Block**: touching it immediately returns you to your activated checkpoint, or the world spawn if you have none.

## Seed splicing

Normal worlds have surface trees and exactly **40 underground Coal deposits** when first generated. Existing normal saves receive the resources once, replacing only underground Rock and using empty surface tiles; mined deposits never refill automatically.

- Trees give **1–3 Wood Blocks** and have a **50% chance of one Wood Seed** (never more than one).
- Breaking a Wood Block returns the block, plus independent **50% chances** of **one Wood Seed** and **one gem**.
- Mining Coal gives one Coal block and one Coal Seed. Plant a Wood Seed to grow a tree in 30 seconds, or a Coal Seed to grow a coal plant in 60 seconds.
- **Wood Seed + Coal Seed → Torch Seed**: plant either seed and place the other on the same tile before it grows. The Torch Seed grows in **45 seconds** into a Torch Plant. Harvest it for **1–3 torches** and a **50% chance of one Torch Seed**. Place torches to light ground within five tiles; mine them to relocate them. Underground ground becomes darker with depth, making torch light useful.

Plant one seed, then select the second seed and tap, use **E**, or right click the exact same tile before the first seed grows. Either order works. Both seeds become one new planted seed with a fresh growth timer. Mine it before it grows to collect the resulting seed, or let it grow and harvest the mature plant. Open the **Recipe Book** from the backpack to browse every seed combination. The book stays in your inventory.

Only seeds splice together. Mining Sand in Beach worlds has a 50% chance to drop a Sand Seed. Glass Blocks and Ladders are also available in the Sky Market.

- Clay Seed + Red Flower Seed → Red Block Seed
- Clay Seed + Blue Flower Seed → Blue Block Seed
- Clay Seed + Green Flower Seed → Green Block Seed
- Clay Seed + Yellow Flower Seed → Yellow Block Seed
- Clay Seed + Rock Seed → Brick Seed (grows in 55 seconds)
- Rock Seed + Sand Seed → Glass Block Seed (grows in 50 seconds and yields 2–4 Glass Blocks)
- Yellow Flower Seed + Wood Seed → Ladder Seed (grows in 45 seconds and yields 2–4 Ladders)
- Rock Seed + Coal Seed → Stone Wall Seed (grows in 55 seconds and yields 2–4 solid Stone Wall Blocks)
- Rock Seed + Wood Seed → Stone Background Seed (grows in 45 seconds and yields 2–4 decorative Stone Background blocks)

Incompatible pairs do not consume seeds. Splicing uses the same reach and world-lock restrictions as planting.


## Furniture and building materials

Sky Market → Building Blocks sells ten collectible, walk-through furnishings: Wooden Chair, Dining Table, Cozy Bed, Soft Sofa, Bookshelf, Wooden Cabinet, Floor Lamp, Woven Rug, Potted Plant and Stone Fireplace. Lamps and fireplaces light nearby tiles. Mine furniture to collect it and move it; it persists in existing and new worlds.

Furniture is placed exactly like any other block: select it in Inventory or the hotbar, then right-click or press **E** on desktop, or tap an empty tile on touch devices. Normal reach, inventory consumption, occupied-space checks, world locks and family-house protection apply. Hold click/press to mine furniture and collect it again.

Building Blocks now sells wood, brick, glass, background walls and ladders in bulk, plus a 150-gem Builder Pack containing 50 Wood Blocks, 50 Brick Blocks, 20 Glass Blocks, 50 Wood Background walls and 10 Ladders. Market categories have Prev/Next pages to keep cards readable on phones.


Wooden Door: buy in Sky Market → Building Blocks for 20 gems. Place it like any other block to make a walk-through entrance. It stays in the same world and does not teleport players. Hold click/press to mine it and collect the door again.
