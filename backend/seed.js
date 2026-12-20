import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDb from "./config/db.js";
import User from "./models/user.model.js";
import Post from "./models/post.model.js";
import Story from "./models/story.model.js";
import Loop from "./models/loop.model.js";
import Conversation from "./models/conversation.model.js";
import Message from "./models/message.model.js";

dotenv.config();

const SEED_USERS = [
  {
    name: "Aarav Mehta",
    userName: "aarav_mehta",
    email: "aarav.mehta@vybe.demo",
    gender: "male",
    profession: "Photographer",
    bio: "Chasing golden hour & city reflections. Shot on 35mm.",
    profileImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Ananya Sharma",
    userName: "ananya_sharma",
    email: "ananya.sharma@vybe.demo",
    gender: "female",
    profession: "Product Designer",
    bio: "Designing calm interfaces, coffee rituals & minimal spaces.",
    profileImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Kabir Verma",
    userName: "kabir_verma",
    email: "kabir.verma@vybe.demo",
    gender: "male",
    profession: "Software Engineer",
    bio: "Building fast web apps, late-night setups & open source.",
    profileImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Zoya Khan",
    userName: "zoya_khan",
    email: "zoya.khan@vybe.demo",
    gender: "female",
    profession: "Filmmaker",
    bio: "Mountains, coastal roads & stories from 18 countries.",
    profileImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Rohan Nair",
    userName: "rohan_nair",
    email: "rohan.nair@vybe.demo",
    gender: "male",
    profession: "Music Producer",
    bio: "Lo-fi synths, vinyl crates & midnight studio sessions.",
    profileImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  },
];

const seed = async () => {
  try {
    await connectDb();

    // Rename any older handle-style seeded usernames in-place
    const renameMap = [
      ["aarav.lens", { userName: "aarav_mehta", name: "Aarav Mehta" }],
      ["maya.creates", { userName: "ananya_sharma", name: "Ananya Sharma" }],
      ["kabir.dev", { userName: "kabir_verma", name: "Kabir Verma" }],
      ["zoya.travels", { userName: "zoya_khan", name: "Zoya Khan" }],
      ["rohan.beats", { userName: "rohan_nair", name: "Rohan Nair" }],
    ];
    for (const [oldUserName, update] of renameMap) {
      await User.updateOne({ userName: oldUserName }, { $set: update });
    }

    const existing = await User.findOne({ userName: "aarav_mehta" });
    if (existing) {
      await ensureAllUsersPopulated();
      await seedVideoPosts();
      await seedConversationsForAllUsers();
      await mongoose.disconnect();
      return;
    }

    const hashedPassword = await bcrypt.hash("password123", 10);

    const users = await User.insertMany(
      SEED_USERS.map((u) => ({ ...u, password: hashedPassword }))
    );

    const [aarav, maya, kabir, zoya, rohan] = users;

    // Mutual follows so feeds, suggestions, and profiles look connected
    const followPairs = [
      [aarav, [maya._id, zoya._id, kabir._id]],
      [maya, [aarav._id, zoya._id, rohan._id]],
      [kabir, [aarav._id, maya._id, rohan._id]],
      [zoya, [aarav._id, maya._id, kabir._id]],
      [rohan, [maya._id, zoya._id, kabir._id]],
    ];

    for (const [user, followingIds] of followPairs) {
      user.following = followingIds;
      await user.save();
    }

    for (const user of users) {
      const followerIds = users
        .filter((other) => other.following.some((id) => id.equals(user._id)))
        .map((other) => other._id);
      user.followers = followerIds;
      await user.save();
    }

    // Posts
    const postsData = [
      {
        author: aarav._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=80",
        caption: "Neon rain after midnight — downtown always hits different.",
        likes: [maya._id, kabir._id, zoya._id],
        comments: [
          { author: maya._id, message: "The reflections on the street are unreal!" },
          { author: zoya._id, message: "Pure cinema 🔥" },
        ],
      },
      {
        author: maya._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
        caption: "Clean desk, warm coffee, and shipping the new design system today.",
        likes: [aarav._id, kabir._id, rohan._id],
        comments: [
          { author: kabir._id, message: "Minimal setup goals!" },
        ],
      },
      {
        author: zoya._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
        caption: "First light over the valley. Worth every 4 AM alarm.",
        likes: [aarav._id, maya._id, kabir._id, rohan._id],
        comments: [
          { author: aarav._id, message: "That light is perfection." },
          { author: rohan._id, message: "Need to score a track to this view." },
        ],
      },
      {
        author: kabir._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
        caption: "Late-night refactor finally turning all tests green.",
        likes: [maya._id, rohan._id],
        comments: [
          { author: maya._id, message: "Best feeling ever!" },
        ],
      },
      {
        author: rohan._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
        caption: "New lo-fi EP mastered and ready for Friday drop.",
        likes: [aarav._id, zoya._id, maya._id],
        comments: [
          { author: zoya._id, message: "Can't wait to use this in my next vlog!" },
        ],
      },
      {
        author: aarav._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1000&q=80",
        caption: "Skyline geometry from the 42nd floor.",
        likes: [zoya._id, kabir._id],
        comments: [],
      },
    ];

    const createdPosts = await Post.insertMany(postsData);
    for (const post of createdPosts) {
      await User.findByIdAndUpdate(post.author, { $push: { posts: post._id } });
    }

    // Stories (24h TTL)
    const storiesData = [
      {
        author: aarav._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80",
        viewers: [maya._id],
      },
      {
        author: maya._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        viewers: [aarav._id, kabir._id],
      },
      {
        author: zoya._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
        viewers: [aarav._id, rohan._id],
      },
      {
        author: rohan._id,
        mediaType: "image",
        media:
          "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80",
        viewers: [maya._id],
      },
    ];

    const createdStories = await Story.insertMany(storiesData);
    for (const story of createdStories) {
      await User.findByIdAndUpdate(story.author, { story: story._id });
    }

    // Loops (Reels / short videos)
    const loopsData = [
      {
        author: zoya._id,
        media:
          "https://res.cloudinary.com/demo/video/upload/sea_turtle.mp4",
        caption: "Underwater dive & coastal reef — quick 15s cut.",
        likes: [aarav._id, maya._id, rohan._id],
        comments: [
          { author: aarav._id, message: "Color grading on this is super clean!" },
        ],
      },
      {
        author: aarav._id,
        media:
          "https://res.cloudinary.com/demo/video/upload/dog.mp4",
        caption: "Golden hour motion test on the new gimbal.",
        likes: [zoya._id, kabir._id],
        comments: [
          { author: kabir._id, message: "Smooth!" },
        ],
      },
      {
        author: rohan._id,
        media:
          "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        caption: "Morning macro timelapse before heading to the studio.",
        likes: [maya._id, zoya._id, kabir._id],
        comments: [
          { author: maya._id, message: "Vibes are immaculate ✨" },
        ],
      },
    ];

    const createdLoops = await Loop.insertMany(loopsData);
    for (const loop of createdLoops) {
      await User.findByIdAndUpdate(loop.author, { $push: { loops: loop._id } });
    }

    await ensureAllUsersPopulated();
    await seedVideoPosts();
    await seedConversationsForAllUsers();

    console.log(
      `Seeded ${users.length} users, ${createdPosts.length} posts, ${createdStories.length} stories, and ${createdLoops.length} loops.`
    );
    await mongoose.disconnect();
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

const FALLBACK_POSTS = [
  {
    media: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
    caption: "Weekend road trip views — nothing beats open skies.",
  },
  {
    media: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80",
    caption: "Deep focus mode with coffee and code.",
  },
  {
    media: "https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=1000&q=80",
    caption: "Golden hour calm before the city wakes up.",
  },
];

const FALLBACK_STORIES = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
];

const FALLBACK_LOOPS = [
  {
    media: "https://res.cloudinary.com/demo/video/upload/sea_turtle.mp4",
    caption: "Quick highlight reel from this week.",
  },
  {
    media: "https://res.cloudinary.com/demo/video/upload/dog.mp4",
    caption: "Testing smooth motion shots on the move.",
  },
  {
    media: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    caption: "Good energy and weekend vibes.",
  },
];

const ensureAllUsersPopulated = async () => {
  const allUsers = await User.find({});
  let updatedFollows = 0;
  let addedPosts = 0;
  let addedStories = 0;
  let addedLoops = 0;

  for (let i = 0; i < allUsers.length; i++) {
    const user = allUsers[i];
    const others = allUsers.filter((u) => !u._id.equals(user._id));
    if (others.length === 0) continue;

    // Ensure mutual followers & following (at least 3 each)
    const targetFollows = others.slice(0, Math.min(3, others.length));
    for (const target of targetFollows) {
      if (!user.following.some((id) => id.equals(target._id))) {
        user.following.push(target._id);
        updatedFollows += 1;
      }
      if (!target.followers.some((id) => id.equals(user._id))) {
        target.followers.push(user._id);
        await target.save();
      }
      if (!user.followers.some((id) => id.equals(target._id))) {
        user.followers.push(target._id);
      }
      if (!target.following.some((id) => id.equals(user._id))) {
        target.following.push(user._id);
        await target.save();
      }
    }

    // Ensure at least 1 post
    if (user.posts.length === 0) {
      const sample = FALLBACK_POSTS[i % FALLBACK_POSTS.length];
      const likers = others.slice(0, Math.min(2, others.length)).map((u) => u._id);
      const commenter = others[0];
      const post = await Post.create({
        author: user._id,
        mediaType: "image",
        media: sample.media,
        caption: sample.caption,
        likes: likers,
        comments: commenter ? [{ author: commenter._id, message: "Looks awesome!" }] : [],
      });
      user.posts.push(post._id);
      addedPosts += 1;
    }

    // Ensure active story
    if (!user.story) {
      const story = await Story.create({
        author: user._id,
        mediaType: "image",
        media: FALLBACK_STORIES[i % FALLBACK_STORIES.length],
        viewers: others.slice(0, Math.min(2, others.length)).map((u) => u._id),
      });
      user.story = story._id;
      addedStories += 1;
    }

    // Ensure at least 1 loop
    if (user.loops.length === 0) {
      const loopSample = FALLBACK_LOOPS[i % FALLBACK_LOOPS.length];
      const loop = await Loop.create({
        author: user._id,
        media: loopSample.media,
        caption: loopSample.caption,
        likes: others.slice(0, Math.min(2, others.length)).map((u) => u._id),
        comments: others[0] ? [{ author: others[0]._id, message: "Great clip!" }] : [],
      });
      user.loops.push(loop._id);
      addedLoops += 1;
    }

    await user.save();
  }

  console.log(
    `Populated all users: +${updatedFollows} follow links, +${addedPosts} posts, +${addedStories} stories, +${addedLoops} loops.`
  );
};

const seedVideoPosts = async () => {
  // Replace any broken sample video URLs already in DB with verified MP4s
  const replacements = [
    [
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      "https://res.cloudinary.com/demo/video/upload/sea_turtle.mp4",
    ],
    [
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      "https://res.cloudinary.com/demo/video/upload/dog.mp4",
    ],
    [
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    ],
  ];
  for (const [oldUrl, newUrl] of replacements) {
    await Post.updateMany({ media: oldUrl }, { $set: { media: newUrl } });
    await Loop.updateMany({ media: oldUrl }, { $set: { media: newUrl } });
  }

  const [aarav, zoya, rohan, maya] = await Promise.all([
    User.findOne({ userName: "aarav_mehta" }),
    User.findOne({ userName: "zoya_khan" }),
    User.findOne({ userName: "rohan_nair" }),
    User.findOne({ userName: "ananya_sharma" }),
  ]);

  if (!aarav || !zoya || !rohan || !maya) return;

  const existingVideo = await Post.exists({
    author: { $in: [aarav._id, zoya._id, rohan._id] },
    mediaType: "video",
  });
  if (existingVideo) return;

  const videoPosts = [
    {
      author: zoya._id,
      mediaType: "video",
      media: "https://res.cloudinary.com/demo/video/upload/sea_turtle.mp4",
      caption: "Underwater dive & coastal reef — full travel film dropping soon!",
      likes: [aarav._id, maya._id, rohan._id],
      comments: [
        { author: aarav._id, message: "Those underwater shots are insane!" },
        { author: maya._id, message: "Feels like a movie!" },
      ],
    },
    {
      author: rohan._id,
      mediaType: "video",
      media: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      caption: "Morning macro timelapse before heading to the studio.",
      likes: [aarav._id, zoya._id],
      comments: [{ author: zoya._id, message: "So calming!" }],
    },
    {
      author: aarav._id,
      mediaType: "video",
      media: "https://res.cloudinary.com/demo/video/upload/dog.mp4",
      caption: "Handheld motion test at golden hour.",
      likes: [maya._id, rohan._id],
      comments: [{ author: maya._id, message: "Super smooth tracking!" }],
    },
  ];

  const created = await Post.insertMany(videoPosts);
  for (const post of created) {
    await User.findByIdAndUpdate(post.author, { $push: { posts: post._id } });
  }
  console.log(`Seeded ${created.length} video posts.`);
};

const SAMPLE_EXCHANGES = [
  [
    "Hey! Loved your latest post on Vybe.",
    "Thanks so much! Really appreciate you checking it out.",
  ],
  [
    "Are we still on for the weekend shoot?",
    "Yes! Sending over the location details shortly.",
  ],
  [
    "That edit turned out super clean!",
    "Glad you liked it — tried a new color grade this time.",
  ],
];

const seedConversationsForAllUsers = async () => {
  const allUsers = await User.find({});
  const partners = allUsers.filter((u) =>
    ["aarav_mehta", "ananya_sharma", "zoya_khan", "rohan_nair", "kabir_verma"].includes(u.userName)
  );
  const pool = partners.length >= 2 ? partners : allUsers;

  let convCount = 0;
  let msgCount = 0;

  for (const user of allUsers) {
    const existingConvs = await Conversation.countDocuments({ participants: user._id });
    if (existingConvs >= 2) continue;

    let needed = 2 - existingConvs;
    for (const partner of pool) {
      if (needed <= 0) break;
      if (partner._id.equals(user._id)) continue;

      const alreadyExists = await Conversation.exists({
        participants: { $all: [user._id, partner._id] },
      });
      if (alreadyExists) continue;

      const [line1, line2] = SAMPLE_EXCHANGES[(convCount + needed) % SAMPLE_EXCHANGES.length];
      const createdMsgs = await Message.insertMany([
        { sender: partner._id, receiver: user._id, message: line1 },
        { sender: user._id, receiver: partner._id, message: line2 },
      ]);

      await Conversation.create({
        participants: [user._id, partner._id],
        messages: createdMsgs.map((m) => m._id),
      });

      convCount += 1;
      msgCount += createdMsgs.length;
      needed -= 1;
    }
  }

  console.log(`Seeded ${convCount} new conversations and ${msgCount} messages across all users.`);
};

seed();
