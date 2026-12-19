
const AIGenerator = {

  generate(topic) {
    if (!topic || !topic.trim()) {
      alert("আগে ভিডিওর বিষয় লিখুন।");
      return null;
    }

    const subject = topic.trim();

    return {
      youtube: {
        title: subject + " | বাংলা ভিডিও | Gram TV",

        description: `
${subject}

এই ভিডিওতে তুলে ধরা হয়েছে ${subject} বিষয়টি।

ভিডিওটি শেষ পর্যন্ত দেখুন।
ভালো লাগলে Like, Comment, Share ও Subscribe করুন।

আপনাদের ভালোবাসা আমাদের অনুপ্রেরণা।

#BanglaVideo #Assam #GramTV
        `.trim(),

        tags: [
          "Bangla Video",
          "Assam",
          "Gram TV",
          "Bangla Content",
          "Trending Video",
          "Assamese Video",
          "Darrang",
          "Dalgaon",
          "Indian Video",
          "Viral Video",
          "Bangla Entertainment",
          "New Video",
          subject
        ]
      },

      facebook: {
        caption: `
${subject}

নতুন ভিডিও নিয়ে হাজির হয়েছি।
ভিডিওটি ভালো লাগলে শেয়ার করবেন।
আপনাদের মতামত কমেন্টে জানাবেন।

অসংখ্য ধন্যবাদ পাশে থাকার জন্য। ❤️
        `.trim()
      },

      instagram: {
        caption: `
${subject}

আপনাদের ভালোবাসাই আমাদের অনুপ্রেরণা।
ভিডিওটি ভালো লাগলে Share করুন। ❤️
        `.trim(),

        hashtags: [
          "#BanglaVideo",
          "#Assam",
          "#GramTV",
          "#Darrang",
          "#Dalgaon",
          "#Trending",
          "#ViralVideo",
          "#BanglaContent",
          "#IndianCreator",
          "#NewVideo",
          "#Entertainment",
          "#Reels"
        ]
      }
    };
  }

};

window.AIGenerator = AIGenerator;
