
const AIGenerator = {

  API_URL:
    "https://damp-sound-cbd0ai-social-manager-api.rabikulfanymusiccompany.workers.dev/generate",

  async generate(topic, language = "bn", platform = "all") {

    if (!topic || !topic.trim()) {
      alert("আগে ভিডিও বা পোস্টের বিষয় লিখুন।");
      return null;
    }

    try {

      const response = await fetch(this.API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          topic: topic.trim(),
          language: language,
          platform: platform
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "AI Content তৈরি করা যায়নি।"
        );
      }

      if (!data.content) {
        throw new Error("AI থেকে Content পাওয়া যায়নি।");
      }

      return data.content;

    } catch (error) {

      console.error("AI Generator Error:", error);

      alert(
        "AI Content তৈরি করতে সমস্যা হয়েছে: " +
        error.message
      );

      return null;
    }
  }

};

window.AIGenerator = AIGenerator;
