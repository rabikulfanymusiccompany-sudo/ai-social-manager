
const Dashboard = {
  init() {
    this.showWelcome();
    this.showDate();
  },

  showWelcome() {
    console.log("Welcome to AI Social Manager");
  },

  showDate() {
    const today = new Date();
    console.log("Today:", today.toLocaleDateString("bn-BD"));
  },

  connect(platform) {
    alert(platform + " অ্যাকাউন্ট সংযোগের ব্যবস্থা পরবর্তী ধাপে যুক্ত হবে।");
  },

  generateContent() {
    alert("AI Content Generator পরবর্তী ধাপে যুক্ত হবে।");
  },

  schedulePost() {
    alert("Post Scheduling পরবর্তী ধাপে যুক্ত হবে।");
  }
};

window.Dashboard = Dashboard;

document.addEventListener("DOMContentLoaded", () => {
  Dashboard.init();
});
