
const ContentManager = {
  createPost(topic, language = "bn") {
    if (!topic || !topic.trim()) {
      return {
        success: false,
        message: "আগে ভিডিও বা পোস্টের বিষয় লিখুন।"
      };
    }

    const title = topic.trim();

    const description = language === "bn"
      ? `${title}\n\nভিডিওটি ভালো লাগলে লাইক, কমেন্ট ও শেয়ার করুন।`
      : `${title}\n\nIf you enjoy this post, please like, comment and share.`;

    return {
      success: true,
      title: title,
      description: description,
      hashtags: [
        "#AISocialManager",
        "#YouTube",
        "#Facebook",
        "#Instagram",
        "#NewPost"
      ]
    };
  },

  getPlatforms() {
    return ["YouTube", "Facebook", "Instagram"];
  }
};

window.ContentManager = ContentManager;
