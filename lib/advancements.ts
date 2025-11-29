import { type Advancement } from "../components/AdvancementCard";

export type AdvancementCategory =
  | "minecraft"
  | "nether"
  | "end"
  | "husbandry"
  | "adventure";

export const ADVANCEMENT_CATEGORIES: Record<AdvancementCategory, Advancement[]> = {
  minecraft: [
    {
      id: "minecraft-stone-age",
      title: "Stone Age",
      description: "Mine stone with your new pickaxe.",
      percentage: 45,
      imageSrc: "/convex.svg",
      imageAlt: "Stone Age",
    },
    {
      id: "minecraft-getting-an-upgrade",
      title: "Getting an Upgrade",
      description: "Construct a better pickaxe.",
      percentage: 30,
      imageSrc: "/convex.svg",
      imageAlt: "Getting an Upgrade",
    },
    {
      id: "minecraft-acquire-hardware",
      title: "Acquire Hardware",
      description: "Smelt an iron ingot.",
      percentage: 60,
      imageSrc: "/convex.svg",
      imageAlt: "Acquire Hardware",
    },
    {
      id: "minecraft-suit-up",
      title: "Suit Up",
      description: "Protect yourself with a piece of iron armor.",
      percentage: 25,
      imageSrc: "/convex.svg",
      imageAlt: "Suit Up",
    },
    {
      id: "minecraft-ice-bucket-challenge",
      title: "Ice Bucket Challenge",
      description: "Form and mine a block of Obsidian.",
      percentage: 15,
      imageSrc: "/convex.svg",
      imageAlt: "Ice Bucket Challenge",
    },
  ],
  nether: [
    {
      id: "nether-we-need-to-go-deeper",
      title: "We Need to Go Deeper",
      description: "Build, place and light a Nether Portal.",
      percentage: 20,
      imageSrc: "/convex.svg",
      imageAlt: "We Need to Go Deeper",
    },
    {
      id: "nether-subspace-bubble",
      title: "Subspace Bubble",
      description: "Use the Nether to travel 7 km in the Overworld.",
      percentage: 10,
      imageSrc: "/convex.svg",
      imageAlt: "Subspace Bubble",
    },
    {
      id: "nether-a-terrible-fortress",
      title: "A Terrible Fortress",
      description: "Break your way into a Nether Fortress.",
      percentage: 35,
      imageSrc: "/convex.svg",
      imageAlt: "A Terrible Fortress",
    },
    {
      id: "nether-spooky-skeletons",
      title: "Spooky Scary Skeleton",
      description: "Obtain a Wither Skeleton's skull.",
      percentage: 5,
      imageSrc: "/convex.svg",
      imageAlt: "Spooky Scary Skeleton",
    },
  ],
  end: [
    {
      id: "end-free-the-end",
      title: "Free the End",
      description: "Good luck.",
      percentage: 0,
      imageSrc: "/convex.svg",
      imageAlt: "Free the End",
    },
    {
      id: "end-the-end",
      title: "The End?",
      description: "You've done it, you've won the game. What now?",
      percentage: 0,
      imageSrc: "/convex.svg",
      imageAlt: "The End?",
    },
    {
      id: "end-remote-getaway",
      title: "Remote Getaway",
      description: "Throw an Ender Pearl 100 blocks.",
      percentage: 40,
      imageSrc: "/convex.svg",
      imageAlt: "Remote Getaway",
    },
    {
      id: "end-the-city-at-the-end-of-the-game",
      title: "The City at the End of the Game",
      description: "Go on in, what could go wrong?",
      percentage: 0,
      imageSrc: "/convex.svg",
      imageAlt: "The City at the End of the Game",
    },
  ],
  husbandry: [
    {
      id: "husbandry-the-healings",
      title: "The Healings",
      description: "Use a Golden Apple to heal a zombie villager.",
      percentage: 50,
      imageSrc: "/convex.svg",
      imageAlt: "The Healings",
    },
    {
      id: "husbandry-best-friends-forever",
      title: "Best Friends Forever",
      description: "Tame an animal.",
      percentage: 70,
      imageSrc: "/convex.svg",
      imageAlt: "Best Friends Forever",
    },
    {
      id: "husbandry-whatever-floats-your-goat",
      title: "Whatever Floats Your Goat!",
      description: "Get in a Boat with a Goat.",
      percentage: 55,
      imageSrc: "/convex.svg",
      imageAlt: "Whatever Floats Your Goat!",
    },
    {
      id: "husbandry-plant-all-the-seeds",
      title: "Plant All The Seeds!",
      description: "Plant every type of seed.",
      percentage: 65,
      imageSrc: "/convex.svg",
      imageAlt: "Plant All The Seeds!",
    },
    {
      id: "husbandry-a-balanced-diet",
      title: "A Balanced Diet",
      description:
        "Eat everything that is edible, even if it's not good for you.",
      percentage: 30,
      imageSrc: "/convex.svg",
      imageAlt: "A Balanced Diet",
    },
  ],
  adventure: [
    {
      id: "adventure-adventuring-time",
      title: "Adventuring Time",
      description: "Discover every biome.",
      percentage: 20,
      imageSrc: "/convex.svg",
      imageAlt: "Adventuring Time",
    },
    {
      id: "adventure-sweet-dreams",
      title: "Sweet Dreams",
      description: "Sleep in a bed to change your respawn point.",
      percentage: 80,
      imageSrc: "/convex.svg",
      imageAlt: "Sweet Dreams",
    },
    {
      id: "adventure-hero-of-the-village",
      title: "Hero of the Village",
      description: "Successfully defend a village from a raid.",
      percentage: 25,
      imageSrc: "/convex.svg",
      imageAlt: "Hero of the Village",
    },
    {
      id: "adventure-monster-hunter",
      title: "Monster Hunter",
      description: "Kill any hostile monster.",
      percentage: 90,
      imageSrc: "/convex.svg",
      imageAlt: "Monster Hunter",
    },
    {
      id: "adventure-take-aim",
      title: "Take Aim",
      description: "Shoot something with a bow and arrow.",
      percentage: 75,
      imageSrc: "/convex.svg",
      imageAlt: "Take Aim",
    },
  ],
};

export const CATEGORY_DISPLAY_NAMES: Record<AdvancementCategory, string> = {
  minecraft: "Minecraft",
  nether: "Nether",
  end: "End",
  husbandry: "Husbandry",
  adventure: "Adventure",
};

