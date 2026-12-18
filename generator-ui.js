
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

      <button id="generateButton">Generate Content</button>

      <div id="generatorResults"></div>
    `;

    document.getElementById("generateButton")
      .addEventListener("click", () => this.generate());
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
        <p><b>Description:</b></p>
        <p id="ytDescription"></p>
        <p><b>Tags:</b></p>
        <p id="ytTags"></p>
      </div>

      <div class="card">
        <h3>Facebook Caption</h3>
        <p id="fbCaption"></p>
      </div>

      <div class="card">
        <h3>Instagram Caption</h3>
        <p id="igCaption"></p>
        <p id="igHashtags"></p>
      </div>
    `;

    document.getElementById("ytTitle").textContent = result.youtube.title;
    document.getElementById("ytDescription").textContent = result.youtube.description;
    document.getElementById("ytTags").textContent = result.youtube.tags.join(", ");
    document.getElementById("fbCaption").textContent = result.facebook.caption;
    document.getElementById("igCaption").textContent = result.instagram.caption;
    document.getElementById("igHashtags").textContent = result.instagram.hashtags.join(" ");
  }
};

window.GeneratorUI = GeneratorUI;

document.addEventListener("DOMContentLoaded", () => {
  GeneratorUI.init();
});
