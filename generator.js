
const AIGenerator = {

  API_URL:
    "https://damp-sound-cbd0ai-social-manager-api.rabikulfanymusiccompany.workers.dev/generate",

  // Read image or video safely
  async fileToBase64(file) {

    try {

      const buffer = await file.arrayBuffer();
      const bytes = new Uint8Array(buffer);

      let binary = "";
      const chunkSize = 8192;

      for (
        let i = 0;
        i < bytes.length;
        i += chunkSize
      ) {

        binary += String.fromCharCode(
          ...bytes.subarray(i, i + chunkSize)
        );

      }

      return "data:" + file.type +
        ";base64," + btoa(binary);

    } catch (error) {

      console.error("File Read Error:", error);

      throw new Error("ফাইল পড়া যায়নি।");

    }

  },

  // Generate AI Content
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

        language: language,

        platform: platform

      };

      // File validation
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

        // Convert file
        const base64Data =
          await this.fileToBase64(file);

        body.media = {

          mimeType: file.type,

          data: base64Data

        };

      }

      // API request
      const response = await fetch(
        this.API_URL,
        {

          method: "POST",

          headers: {

            "Content-Type": "application/json"

          },

          body: JSON.stringify(body)

        }
      );

      let data;

      try {

        data = await response.json();

      } catch {

        throw new Error(
          "Server থেকে সঠিক JSON পাওয়া যায়নি।"
        );

      }

      if (!response.ok || !data.success) {

        throw new Error(
          data.message ||
          data.details ||
          "AI Content তৈরি করা যায়নি।"
        );

      }

      if (!data.content) {

        throw new Error(
          "AI থেকে Content পাওয়া যায়নি।"
        );

      }

      return data.content;

    } catch (error) {

      console.error(
        "AI Generator Error:",
        error
      );

      alert(
        "AI Content তৈরি করতে সমস্যা হয়েছে: " +
        error.message
      );

      return null;

    }

  }

};

window.AIGenerator = AIGenerator;
