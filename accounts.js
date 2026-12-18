
const SocialAccounts = {
  accounts: JSON.parse(localStorage.getItem("socialAccounts") || "[]"),

  save() {
    localStorage.setItem("socialAccounts", JSON.stringify(this.accounts));
  },

  addAccount(platform, accountName) {
    const account = {
      id: Date.now(),
      platform,
      name: accountName,
      connected: false
    };

    this.accounts.push(account);
    this.save();
    return account;
  },

  getAccounts() {
    return [...this.accounts];
  },

  removeAccount(id) {
    this.accounts = this.accounts.filter(
      account => account.id !== Number(id)
    );
    this.save();
  },

  getCount() {
    return this.accounts.length;
  }
};

window.SocialAccounts = SocialAccounts;
