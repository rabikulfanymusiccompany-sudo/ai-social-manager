
const AIGenerator = {

  history: {},

  pick(key, items) {
    let index = Math.floor(Math.random() * items.length);

    if (items.length > 1 && this.history[key] === index) {
      index = (index + 1) % items.length;
    }

    this.history[key] = index;
    return items[index];
  },

  generate(topic) {

    if (!topic || !topic.trim()) {
      alert("আগে ভিডিওর বিষয় লিখুন।");
      return null;
    }

    const subject = topic.trim();

    const titles = [
      `${subject} | হৃদয় ছুঁয়ে যাওয়া বাস্তব কাহিনী`,
      `${subject} নিয়ে অজানা কিছু কথা`,
      `${subject} | দেখলে আপনার মন ছুঁয়ে যাবে`,
      `${subject} | জীবনের এক কঠিন বাস্তবতা`,
      `${subject} নিয়ে আজকের বিশেষ আয়োজন`,
      `${subject} | এক অন্যরকম অনুভূতি`,
      `${subject} | বাস্তব জীবনের গল্প`,
      `${subject} | শেষ পর্যন্ত দেখুন`
    ];

    const descriptions = [
      `আজকের ভিডিওতে তুলে ধরেছি ${subject}। পুরো ভিডিওটি দেখুন এবং আপনার মতামত জানান।`,
      `${subject} আমাদের জীবনের একটি গুরুত্বপূর্ণ বিষয়। ভিডিওটি দেখে আপনার অনুভূতি কমেন্টে লিখুন।`,
      `কিছু কথা হৃদয় ছুঁয়ে যায়। আজকের ভিডিওর বিষয় ${subject}। ভালো লাগলে সবার সঙ্গে শেয়ার করুন।`,
      `${subject} নিয়ে তৈরি এই বিশেষ ভিডিওটি আপনাদের জন্য। শেষ পর্যন্ত দেখার অনুরোধ রইল।`,
      `জীবনের নানা অভিজ্ঞতার মধ্যে ${subject} একটি বিশেষ জায়গা রাখে। ভিডিওটি কেমন লাগল জানাবেন।`,
      `আজকের আয়োজন ${subject} নিয়ে। আপনাদের ভালোবাসা ও সহযোগিতা আমাদের এগিয়ে যাওয়ার শক্তি।`,
      `${subject} নিয়ে আমাদের এই ভিডিওটি দেখুন। ভালো লাগলে Like, Comment ও Subscribe করুন।`,
      `নতুন ভিডিও, নতুন অনুভূতি। আজকের বিষয় ${subject}। আপনাদের মতামতের অপেক্ষায় রইলাম।`
    ];

    const facebookPosts = [
      `${subject} নিয়ে আজকের এই ভিডিওটি আপনাদের জন্য। দেখে কেমন লাগল জানাবেন। ❤️`,
      `কিছু অনুভূতি ভাষায় প্রকাশ করা কঠিন। ${subject} নিয়ে আমাদের আজকের আয়োজন।`,
      `আপনাদের সঙ্গে আজ ভাগ করে নিলাম ${subject}। ভালো লাগলে বন্ধুদের সঙ্গে শেয়ার করবেন।`,
      `একটু সময় নিয়ে ভিডিওটি দেখুন। ${subject} নিয়ে আপনাদের মতামত জানতে চাই।`,
      `নতুন একটি ভিডিও নিয়ে হাজির হয়েছি। বিষয়: ${subject}। পাশে থাকবেন। 💗`,
      `আপনাদের ভালোবাসাই আমাদের পথচলার অনুপ্রেরণা। আজকের ভিডিও ${subject} নিয়ে।`
    ];

    const instagramPosts = [
      `${subject} ❤️ কিছু অনুভূতি কখনো ভোলা যায় না।`,
      `${subject} নিয়ে আজকের বিশেষ মুহূর্ত। আপনাদের ভালোবাসা চাই।`,
      `নতুন ভিডিও, নতুন গল্প। বিষয় ${subject}।`,
      `${subject} | মন ছুঁয়ে যাওয়ার মতো একটি আয়োজন।`,
      `আপনার মতামতই আমাদের কাছে সবচেয়ে মূল্যবান। ${subject} ❤️`,
      `${subject} নিয়ে আমাদের আজকের উপস্থাপনা।`
    ];

    const hashtagSets = [
      ["#BanglaVideo", "#Assam", "#GramTV", "#Trending"],
      ["#Darrang", "#Dalgaon", "#BanglaContent", "#ViralVideo"],
      ["#Assam", "#IndianCreator", "#NewVideo", "#Entertainment"],
      ["#GramTV", "#BanglaStory", "#Reels", "#Explore"],
      ["#Bangla", "#Assamese", "#Video", "#Share"]
    ];

    const title = this.pick("title", titles);
    const description = this.pick("description", descriptions);
    const facebook = this.pick("facebook", facebookPosts);
    const instagram = this.pick("instagram", instagramPosts);
    const hashtags = this.pick("hashtags", hashtagSets);

    return {

      youtube: {
        title: title,
        description: description +
          "\n\nভিডিওটি ভালো লাগলে Like, Comment, Share ও Subscribe করুন।",
        tags: [
          "Bangla Video",
          "Assam",
          "Gram TV",
          "Bangla Content",
          "Darrang",
          "Dalgaon",
          "Trending Video",
          "Viral Video",
          "Indian Creator",
          "New Video",
          "Bangla Entertainment",
          subject
        ]
      },

      facebook: {
        caption: facebook
      },

      instagram: {
        caption: instagram,
        hashtags: hashtags
      }

    };
  }

};

window.AIGenerator = AIGenerator;
