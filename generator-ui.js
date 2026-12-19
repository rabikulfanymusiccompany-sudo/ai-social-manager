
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

      <button id="generateButton">
        Generate Content
      </button>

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
        const copied = document.execCommand("copy");
        area.remove();

        if (!copied) throw new Error("Copy failed");
      }

      alert("কপি হয়েছে!");
    } catch (error) {
      alert("কপি করা যায়নি। আবার চেষ্টা করুন।");
    }
  },

  generate() {
    const topic = document.getElementById("generatorTopic").value;
    const result = AIGenerator.generate(topic);

    if (!result) return;

    const output = document.getElementById("generatorResults");

    output.innerHTML = `
      <div class="card">
        <h3>YouTube SEO</h3>

        <p><b>Title:</b></p>
        <p id="ytTitle"></p>
        <button id="copyTitle">Copy Title</button>

        <p><b>Description:</b></p>
        <p id="ytDescription"></p>
        <button id="copyDescription">Copy Description</button>

        <p><b>Tags:</b></p>
        <p id="ytTags"></p>
        <button id="copyTags">Copy Tags</button>
      </div>

      <div class="card">
        <h3>Facebook Caption</h3>
        <p id="fbCaption"></p>
        <button id="copyFacebook">Copy Caption</button>
      </div>

      <div class="card">
        <h3>Instagram Caption</h3>
        <p id="igCaption"></p>
        <button id="copyInstagram">Copy Caption</button>

        <p id="igHashtags"></p>
        <button id="copyHashtags">Copy Hashtags</button>
      </div>
    `;

    document.getElementById("ytTitle").textContent =
      result.youtube.title;

    document.getElementById("ytDescription").textContent =
      result.youtube.description;

    document.getElementById("ytTags").textContent =
      result.youtube.tags.join(", ");

    document.getElementById("fbCaption").textContent =
      result.facebook.caption;

    document.getElementById("igCaption").textContent =
      result.instagram.caption;

    document.getElementById("igHashtags").textContent =
      result.instagram.hashtags.join(" ");

    document.getElementById("copyTitle").onclick =
      () => this.copyText(result.youtube.title);

    document.getElementById("copyDescription").onclick =
      () => this.copyText(result.youtube.description);

    document.getElementById("copyTags").onclick =
      () => this.copyText(result.youtube.tags.join(", "));

    document.getElementById("copyFacebook").onclick =
      () => this.copyText(result.facebook.caption);

    document.getElementById("copyInstagram").onclick =
      () => this.copyText(result.instagram.caption);

    document.getElementById("copyHashtags").onclick =
      () => this.copyText(result.instagram.hashtags.join(" "));
  }

};

window.GeneratorUI = GeneratorUI;

document.addEventListener("DOMContentLoaded", () => {
  GeneratorUI.init();
});
