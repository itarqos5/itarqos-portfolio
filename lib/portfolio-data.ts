export const discord = "https://discord.com/users/1179751802393079838";
export const github = "https://github.com/itarqos5";

export const services = [
  {
    icon: "server",
    title: "Backend systems",
    description: "APIs, leaderboards, sync services and the infrastructure behind them.",
    tools: "Go · Rust",
  },
  {
    icon: "globe",
    title: "Websites & front ends",
    description: "Fast, polished sites for servers, communities and products.",
    tools: "Next.js · React · TypeScript",
  },
  {
    icon: "pickaxe",
    title: "Plugins & mods",
    description: "Custom gameplay, abilities, world generation and creator tools.",
    tools: "Java · Paper · Fabric",
  },
  {
    icon: "bot",
    title: "Discord bots",
    description: "Bots that connect a community to its server, website and data.",
    tools: "TypeScript · Python · Go",
  },
];

export const projects = [
  {
    name: "Falcon",
    description:
      "Minecraft: Java Edition 26.3 rewritten as a native C++ client with its own launcher, no Java runtime and the game’s own menus. In the same test it reached a world about 3x faster and used about 6x less memory than the Java client.",
    highlights: [
      "Starts in 16 MB in the menus; a 32-chunk world settles at about 200 MB",
      "Its own terrain generator, diffed against the real game block by block: 98.8% of surface columns on one seed",
      "Back-face and leaf-detail culling took a 32-chunk forest from 10.5 ms to 6.5 ms a frame",
    ],
    link: "https://falcon.literaluu.xyz",
    tags: ["C++", "OpenGL", "Vulkan"],
    image: "/projects/falcon.webp",
    featured: true,
  },
  {
    name: "Horizon",
    description:
      "Minecraft: Java Edition rewritten in Rust and checked against the real game with hundreds of differential tests. It already runs faster than Java Edition on the same machine.",
    highlights: [
      "Optimized the rendering pipeline",
      "Optimized the LOD system for distant terrain",
      "Worked on particles and visual effects",
    ],
    link: "https://github.com/horizon-rust/horizon",
    tags: ["Rust", "wgpu"],
    image: "/projects/horizon.webp",
    role: "Former team member",
    featured: true,
  },
  {
    name: "Rustwire-MC",
    description:
      "A lean Minecraft: Java Edition networking library in Rust, covering the protocol from 1.20 to 26.2.",
    highlights: [
      "Zero runtime dependencies in the minimal build",
      "Login, encryption, compression, chunks and NBT",
    ],
    link: "https://github.com/itarqos5/Rustwire-MC",
    tags: ["Rust"],
    image: "/minecraft/swamp.avif",
  },
  {
    name: "Vector",
    description:
      "A low-latency TCP forwarder that routes Minecraft traffic between regions for large networks.",
    highlights: [
      "Non-blocking Netty 4 NIO with pooled buffers",
      "Built for 1,000+ concurrent players",
    ],
    link: "https://github.com/itarqos5/Vector",
    tags: ["Java", "Netty"],
    image: "/minecraft/snow.avif",
  },
];

export const showcases = [
  {
    name: "Rings SMP",
    description:
      "An SMP plugin where every player gets one of nine rings, each with a passive and two abilities. Gameplay footage from the server.",
    video: "/showcase/rings-smp.mp4",
    poster: "/showcase/rings-smp.webp",
    tags: ["Java", "Paper"],
  },
];

export const contributions = [
  {
    name: "wWaypoints",
    description: "The best waypoints mod.",
    summary: "Waypoints for Minecraft",
    icon: "/wwaypoints.webp",
    link: "https://modrinth.com/mod/wwaypoints",
  },
  {
    name: "NPC Studio",
    description: "Be the director of your best thumbnail yet.",
    summary: "Tools for Minecraft creators",
    icon: "https://cdn.modrinth.com/data/DYtNBtIy/0b759a803c347d1d59022c78deea800e33be7462_96.webp",
    link: "https://modrinth.com/mod/npc-studio",
  },
  {
    name: "Flashback Studio",
    description: "An addon to Flashback that lets you add actors after a shot has been taken, and more.",
    summary: "Actors for Flashback replays",
    icon: "https://cdn.modrinth.com/data/qT8iWyUR/cc8af4b46d6903fe986a267814c0aa9ac29d8139_96.webp",
    link: "https://modrinth.com/mod/flashback-studio",
  },
];

export type ServerRecord = {
  name: string;
  icon: string;
  status: "Working" | "Resigned" | "Term ended";
  role: string;
  members?: number;
  website?: string;
  work?: string;
  featured?: boolean;
};

export const servers: ServerRecord[] = [
  {
    name: "Unstable Network",
    icon: "/unstable-network.png",
    status: "Resigned",
    role: "Resigned Developer",
    members: 7000,
    work: "Terrain generation for the network’s Far Lands.",
    featured: true,
  },
  {
    name: "Niche Tiers",
    icon: "/niche-tiers.png",
    status: "Resigned",
    role: "Resigned Developer",
    members: 750,
    work: "The website and backend behind the tier leaderboard, plus the Discord bot.",
    featured: true,
  },
  {
    name: "Striker's Dev Team",
    icon: "https://cdn.discordapp.com/icons/1529321742059700414/62390cb287a2f6ebb0b4df2ed453e3fd.webp?size=1024",
    status: "Working",
    role: "",
  },
  {
    name: "wSmoothie's Blender",
    icon: "https://cdn.discordapp.com/icons/1373123900354854932/4c6f3e65abba17d9d806b8f068703986.webp?size=1024",
    status: "Term ended",
    role: "Developer",
    members: 1500,
    work: "Backend for wWaypoints sharing, and faster terrain generation for wWorldMap, which is still in development.",
    featured: true,
  },
  {
    name: "Minecraft Design Hub",
    icon: "https://cdn.discordapp.com/icons/972091816004444170/f4457c7980f91b0bbbc2ecb7af0f0ecf.webp?size=1024",
    status: "Working",
    role: "Developer",
    members: 8500,
    work: "Worked on the NPC Studio mod and the MDH Sage and MDH Vision Discord bots.",
    featured: true,
  },
  {
    name: "MAGHREB SMP",
    icon: "https://cdn.discordapp.com/icons/1369653377319043114/a_55e413b348255ff6c269f52d45e309f0.webp?size=1024",
    status: "Working",
    role: "Developer",
    members: 4800,
    website: "https://discord.gg/msmp",
    featured: true,
  },
  {
    name: "MonkeySMP",
    icon: "https://cdn.discordapp.com/icons/1471589904612851843/7c7b409c66149a2fe8e4db1da206fcae.webp?size=1024",
    status: "Resigned",
    role: "",
  },
  {
    name: "OceaniaMC",
    icon: "https://cdn.discordapp.com/icons/1493868758429733004/e5631e0f2ef2c34b6bbf5e3218825436.webp?size=1024",
    status: "Resigned",
    role: "",
  },
  {
    name: "Purpify Host",
    icon: "https://cdn.discordapp.com/icons/1368671101579690018/6a8334d3df5e9e176371e153ec9d7a12.webp?size=1024",
    status: "Resigned",
    role: "Co-Founder",
  },
  {
    name: "MythMC",
    icon: "https://cdn.discordapp.com/icons/1299444406843215933/a5a447b547722208af9065b5fb159f29.webp?size=1024",
    status: "Resigned",
    role: "",
  },
  {
    name: "RyzenMC",
    icon: "https://cdn.discordapp.com/icons/1348351504071004250/76aea4d46989aa26eaa0778e1e7d5a3e.webp?size=100",
    status: "Resigned",
    role: "",
  },
];

/** "7K", "750", "1.5K" — how Discord shows a server's size. */
export function formatMembers(count: number) {
  if (count < 1000) return `${count}`;
  const thousands = count / 1000;
  return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}K`;
}

const memberTotal = servers.reduce(
  (total, server) => total + (server.members ?? 0),
  0,
);

export const stats = [
  { value: 6, suffix: "", label: "years building" },
  { value: 20, suffix: "+", label: "plugins delivered" },
  {
    value: Math.floor(memberTotal / 100) / 10,
    suffix: "K",
    label: "members across servers",
    decimals: 1,
  },
  { value: 10, suffix: "+", label: "servers worked with" },
  { value: 4.7, suffix: "/5", label: "average client rating", decimals: 1 },
];

export const reviews = [
  {
    name: "JustIcyXD",
    text: "Great plugins, 9/10, quick speed & cooperative",
    avatar:
      "https://cdn.discordapp.com/avatars/1482323231267491881/d3c66b3f17ed09c7db5333593fd8f0fa.webp?size=1024",
  },
  {
    name: "Arctifyy",
    text: "Dude made me a custom sword plugin in less than 2 days! Super quick and great particles and lots of cool features, 9/10",
    avatar:
      "https://cdn.discordapp.com/avatars/1038856661688909885/52cd3e886c27b28fe8d8fabd6b49ae6f.webp?size=1024",
  },
  {
    name: "DashPum4",
    text: "Great mods and makes them very quickly! 9/10, very good developer.",
    avatar:
      "https://cdn.discordapp.com/avatars/287999428340613122/1c00577ee32fcc1f2172b1dd9324ddeb.webp?size=1024",
  },
  {
    name: "Ruby",
    text: "Literal was my developer and I would honestly say for customer service 5/5. Every time there was a problem or a new add literal would be really quick and do it instantly and very professionally.",
    avatar:
      "https://cdn.discordapp.com/avatars/1057059862414118982/aa2f938014f99984142a0a604a56ca26.webp?size=1024",
  },
  {
    name: "qbqmbiii",
    text: "Got a custom plugin built to extactly the way i wanted it and response time was reasonable and fast and the workers are very nice and know what they are doing! highly recommend",
    avatar:
      "https://cdn.discordapp.com/avatars/1356708595278020618/5eb0863afb4abf5b64f8db6445594167.webp?size=128",
  },
  {
    name: "Tokiodan",
    text: "Literal has made me very good plugins at a very good price and very quickly",
    avatar:
      "https://cdn.discordapp.com/avatars/1175249149441085441/cbeaf5f699d1a5f1e28251a3b73f2790.webp?size=1024",
  },
  {
    name: "wSmoothie",
    text: "in like 3 weeks he’s done significant work on all 4 projects, additionally multiple backend repos. I ended up giving literal work to do on my projects not because he applied to be a dev, but because he reached out to me how I can fix an issue with wwaypoints. The issue itself wasn’t that big of a deal but his expertise was immediately clear in vc that he’s expecerienced in a ton of languages and use cases",
    avatar:
      "https://cdn.discordapp.com/avatars/526816781029998608/2bfc5b582f36128338b03be1019d7af5.webp?size=1024",
    href: "https://wsmoothie.com/mods",
  },
  {
    name: "Seltop",
    text: "Very good work, I hired him for a deal and he's shown that he's very experienced with everything he's doing.",
    avatar:
      "https://cdn.discordapp.com/avatars/316546939481096192/a_6c6a7e54417dd7801b66ed2c931f7432.webp?size=1024&animated=true",
  },
];

const creatorChannels: Record<string, string> = {
  DashPum4: "https://www.youtube.com/@DashPum4",
  Seltop: "https://www.youtube.com/@Seltop",
  wSmoothie: "https://www.youtube.com/@wSmoothie",
};

export const creatorReviews = reviews
  .filter((review) => review.name in creatorChannels)
  .map((review) => ({ ...review, channel: creatorChannels[review.name] }));

export const clientReviews = reviews.filter(
  (review) => !(review.name in creatorChannels),
);

export const skills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Go",
  "Rust",
  "Java",
  "C#",
  "C++",
];

export const technologies = [
  "Next.js",
  "Express",
  "React",
  "Supabase",
  "Django",
  "FastAPI",
  "Flask",
  "Svelte",
];
