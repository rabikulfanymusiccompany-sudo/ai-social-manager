
const App = {

  init() {
    console.log("AI Social Manager Ready");

    if (window.Dashboard) {
      Dashboard.init();
    }

    if (window.GeneratorUI) {
      GeneratorUI.init();
    }
  },

  connect(platform) {
    if (window.Dashboard) {
      Dashboard.connect(platform);
    } else {
      alert("Dashboard প্রস্তুত নয়।");
    }
  },

  generateContent() {
    const topic = prompt("কোন বিষয় নিয়ে কনটেন্ট তৈরি করতে চান?");

    if (!topic || !topic.trim()) return;

    if (!window.AIGenerator) {
      alert("AI Generator প্রস্তুত নয়।");
      return;
    }

    const result = AIGenerator.generate(topic);

    if (!result) return;

    alert(
      "Title:\n" + result.youtube.title +
      "\n\nDescription:\n" + result.youtube.description +
      "\n\nTags:\n" + result.youtube.tags.join(", ")
    );
  }

};

window.App = App;

document.addEventListener("DOMContentLoaded", () => {
  App.init();
});
