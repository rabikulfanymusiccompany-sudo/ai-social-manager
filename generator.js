
const AIGenerator = {

  API_URL:
    "https://damp-sound-cbd0ai-social-manager-api.rabikulfanymusiccompany.workers.dev/generate",

  async fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(
        new Error("ফাইল পড়া যায়নি।")
      );

      reader.readAsDataURL(file);
    });
  },

  async generate(
    topic,
    language = "bn",
    platform = "all",
    file = null
  ) {

    if ((!topic || !topic.trim()) && !file) {
      alert("লেখা, ছবি অথবা ভিডিও দিন।");
      return null;
    }

    try {

      const body = {
        topic: (topic || "").trim(),
        language,
        platform
      };

      if (file) {

        const allowedTypes = [
          "image/jpeg",
          "image/png",
          "image/webp",
          "video/mp4",
          "video/webm",
          "video/quicktime"
        ];

        if (!allowedTypes.includes(file.type)) {
          throw new Error(
            "JPG, PNG, WEBP, MP4, WEBM অথবা MOV ফাইল দিন।"
          );
        }

        if (file.size > 12 * 1024 * 1024) {
          throw new Error(
            "ফাইল ১২ MB-এর মধ্যে হতে হবে।"
          );
        }

        const base64Data = await this.fileToBase64(file);

        body.media = {
          mimeType: file.type,
          data: base64Data
        };
      }

      const response = await fetch(this.API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "AI Content তৈরি করা যায়নি।"
        );
      }

      if (!data.content) {
        throw new Error(
          "AI থেকে Content পাওয়া যায়নি।"
        );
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
