
const GeneratorUI = {

  init() {
    const container = document.getElementById("generatorArea");
    if (!container) return;

    container.innerHTML = `
      <h2>AI Content Generator</h2>

      <p>ভিডিও বা পোস্টের বিষয় লিখুন</p>

      <textarea id="generatorTopic"
        placeholder="যেমন: নদী ভাঙন ও মানুষের কষ্ট"
        rows="4"
        style="width:100%;padding:12px;border-radius:8px;">
      </textarea>

      <br><br>

      <label for="generatorLanguage">Content Language</label>

      <select id="generatorLanguage"
        style="width:100%;padding:12px;border-radius:8px;">
        <option value="bn">বাংলা</option>
        <option value="en">English</option>
        <option value="as">অসমীয়া</option>
        <option value="hi">हिन्दी</option>
        <option value="ur">اردو</option>
      </select>

      <br><br>

      <button id="generateButton">
        Generate AI Content
      </button>

      <p id="generatorStatus"></p>

      <div id="generatorResults"></div>
    `;

    document.getElementById("generateButton")
      .addEventListener("click", () => this.generate());
  },

  async copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();

        if (!document.execCommand("copy")) {
          throw new Error("Copy failed");
        }

        area.remove();
      }

      alert("কপি হয়েছে!");
    } catch (error) {
      alert("কপি করা যায়নি। আবার চেষ্টা করুন।");
    }
  },

  addSection(container, heading, fields) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = heading;
    card.appendChild(title);

    fields.forEach(field => {
      const label = document.createElement("p");
      label.textContent = field.label;
      card.appendChild(label);

      const value = document.createElement("p");
      value.textContent = Array.isArray(field.value)
        ? field.value.join(", ")
        : (field.value || "Content পাওয়া যায়নি");

      card.appendChild(value);

      const button = document.createElement("button");
      button.textContent = "Copy " + field.label;

      button.addEventListener("click", () => {
        this.copyText(
          Array.isArray(field.value)
            ? field.value.join(", ")
            : (field.value || "")
        );
      });

      card.appendChild(button);
    });

    container.appendChild(card);
  },

  async generate() {
    const topic =
      document.getElementById("generatorTopic").value.trim();

    const language =
      document.getElementById("generatorLanguage").value;

    const button =
      document.getElementById("generateButton");

    const status =
      document.getElementById("generatorStatus");

    const output =
      document.getElementById("generatorResults");

    if (!topic) {
      alert("আগে ভিডিও বা পোস্টের বিষয় লিখুন।");
      return;
    }

    button.disabled = true;
    button.textContent = "Generating...";
    status.textContent = "AI Content তৈরি হচ্ছে, অপেক্ষা করুন...";
    output.innerHTML = "";

    try {
      const result = await AIGenerator.generate(
        topic,
        language,
        "all"
      );

      if (!result) return;

      output.innerHTML = "";

      this.addSection(output, "YouTube SEO", [
        {
          label: "বাংলা / Selected Title",
          value: result.youtube?.title
        },
        {
          label: "English Title",
          value: result.youtube?.title_english
        },
        {
          label: "বাংলা / Selected Description",
          value: result.youtube?.description
        },
        {
          label: "English Description",
          value: result.youtube?.description_english
        },
        {
          label: "Tags",
          value: result.youtube?.tags
        }
      ]);

      this.addSection(output, "Facebook", [
        {
          label: "বাংলা / Selected Caption",
          value: result.facebook?.caption
        },
        {
          label: "English Caption",
          value: result.facebook?.caption_english
        }
      ]);

      this.addSection(output, "Instagram", [
        {
          label: "বাংলা / Selected Caption",
          value: result.instagram?.caption
        },
        {
          label: "English Caption",
          value: result.instagram?.caption_english
        },
        {
          label: "Hashtags",
          value: result.instagram?.hashtags
        },
        {
          label: "English Hashtags",
          value: result.instagram?.hashtags_english
        }
      ]);

      status.textContent = "AI Content তৈরি হয়েছে!";

    } catch (error) {
      console.error(error);
      status.textContent =
        "সমস্যা হয়েছে: " + error.message;

    } finally {
      button.disabled = false;
      button.textContent = "Generate AI Content";
    }
  }

};

window.GeneratorUI = GeneratorUI;

document.addEventListener("DOMContentLoaded", () => {
  GeneratorUI.init();
});
