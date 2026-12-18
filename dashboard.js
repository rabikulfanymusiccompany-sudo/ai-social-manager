
const Dashboard = {
  init() {
    this.updateAccountCount();
    console.log("AI Social Manager Ready");
  },

  connect(platform) {
    const accountName = prompt(
      platform + " অ্যাকাউন্টের নাম লিখুন:"
    );

    if (!accountName || !accountName.trim()) {
      return;
    }

    if (!window.SocialAccounts) {
      alert("Account Manager পাওয়া যায়নি।");
      return;
    }

    SocialAccounts.addAccount(platform, accountName.trim());
    this.updateAccountCount();

    alert(
      platform + " অ্যাকাউন্টের নাম ডেমো হিসেবে সংরক্ষিত হয়েছে।\n\nএটি এখনো আসল অ্যাকাউন্ট সংযোগ নয়।"
    );
  },

  updateAccountCount() {
    const countElement = document.getElementById("accountCount");

    if (countElement && window.SocialAccounts) {
      countElement.textContent = SocialAccounts.getCount();
    }
  }
};

window.Dashboard = Dashboard;

document.addEventListener("DOMContentLoaded", function() {
  Dashboard.init();
});
