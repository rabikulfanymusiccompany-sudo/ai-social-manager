
const ContentManager = {

  createPost(topic, language = "bn") {

    if (!topic || !topic.trim()) {
      return {
        success: false,
        message: "আগে ভিডিও বা পোস্টের বিষয় লিখুন।"
      };
    }

    const subject = topic.trim();

    const banglaPosts = [
      `${subject} নিয়ে আজকের বিশেষ আয়োজন। আপনাদের মতামত জানতে চাই। ❤️`,
      `জীবনের কিছু কথা কখনো ভোলা যায় না। আজকের বিষয় ${subject}।`,
      `${subject} নিয়ে নতুন একটি ভিডিও আপনাদের জন্য। পাশে থাকবেন।`,
      `একটু সময় নিয়ে দেখুন ${subject} নিয়ে আমাদের এই আয়োজন।`,
      `আপনাদের ভালোবাসা আমাদের এগিয়ে যাওয়ার অনুপ্রেরণা। বিষয়: ${subject}।`
    ];

    const englishPosts = [
      `Today we are sharing something special about ${subject}.`,
      `A new story and a new experience about ${subject}.`,
      `Watch our latest content about ${subject}.`,
      `Your support inspires us to create more content about ${subject}.`,
      `Let's talk about ${subject}. Share your thoughts with us.`
    ];

    const posts = language === "bn"
      ? banglaPosts
      : englishPosts;

    const selected =
      posts[Math.floor(Math.random() * posts.length)];

    return {
      success: true,

      title: subject,

      description:
        selected +
        (language === "bn"
          ? "\n\nভালো লাগলে লাইক, কমেন্ট ও শেয়ার করুন।"
          : "\n\nPlease like, comment and share."),

      hashtags: [
        "#AISocialManager",
        "#YouTube",
        "#Facebook",
        "#Instagram",
        "#NewPost",
        "#Trending",
        "#ContentCreator"
      ]
    };
  },

  getPlatforms() {
    return [
      "YouTube",
      "Facebook",
      "Instagram"
    ];
  }

};

window.ContentManager = ContentManager;
