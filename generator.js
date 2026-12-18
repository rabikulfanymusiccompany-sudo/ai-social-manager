
const AIGenerator = {
  generate(topic) {
    if (!topic || !topic.trim()) {
      alert("আগে ভিডিওর বিষয় লিখুন।");
      return null;
    }

    const subject = topic.trim();

    return {
      youtube: {
        title: subject,
        description:
          subject +
          "\n\nভিডিওটি ভালো লাগলে Like, Comment ও Subscribe করুন।",
        tags: [
          "Bangla Video",
          "Assam",
          "Gram TV",
          "Bangla Content",
          "Trending Video"
        ]
      },

      facebook: {
        caption:
          subject +
          "\n\nভিডিওটি ভালো লাগলে শেয়ার করে পাশে থাকুন।"
      },

      instagram: {
        caption:
          subject +
          "\n\nআপনাদের ভালোবাসাই আমাদের অনুপ্রেরণা।",
        hashtags: [
          "#BanglaVideo",
          "#Assam",
          "#GramTV",
          "#Reels",
          "#Trending"
        ]
      }
    };
  }
};

window.AIGenerator = AIGenerator;
