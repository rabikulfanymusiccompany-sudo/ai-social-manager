
const Dashboard = {

  init() {
    this.renderAccounts();
  },

  connect(platform) {
    if (!window.SocialAccounts) {
      alert("Social Accounts প্রস্তুত নয়।");
      return;
    }

    const accountName = prompt(
      platform + " অ্যাকাউন্টের নাম লিখুন:"
    );

    if (!accountName || !accountName.trim()) return;

    SocialAccounts.addAccount(
      platform,
      accountName.trim()
    );

    this.renderAccounts();

    alert(
      platform +
      " অ্যাকাউন্টের নাম ডেমো হিসেবে সংরক্ষিত হয়েছে।"
    );
  },

  removeAccount(id) {
    if (!confirm("এই অ্যাকাউন্টটি মুছবেন?")) return;

    SocialAccounts.removeAccount(id);

    this.renderAccounts();
  },

  renderAccounts() {
    const list = document.getElementById("accountList");
    const count = document.getElementById("accountCount");

    if (!list || !count) return;

    if (!window.SocialAccounts) {
      list.textContent = "Account Manager প্রস্তুত নয়।";
      return;
    }

    const accounts = SocialAccounts.getAccounts();

    count.textContent = accounts.length;
    list.innerHTML = "";

    if (!accounts.length) {
      list.textContent =
        "এখনো কোনো অ্যাকাউন্ট যোগ করা হয়নি।";
      return;
    }

    accounts.forEach(account => {

      const item = document.createElement("div");
      item.className = "card";

      const name = document.createElement("p");
      name.textContent =
        account.platform + " : " + account.name;

      const remove = document.createElement("button");
      remove.textContent = "Remove";

      remove.addEventListener("click", () => {
        this.removeAccount(account.id);
      });

      item.appendChild(name);
      item.appendChild(remove);

      list.appendChild(item);

    });
  }

};

window.Dashboard = Dashboard;

document.addEventListener("DOMContentLoaded", () => {
  Dashboard.init();
});
