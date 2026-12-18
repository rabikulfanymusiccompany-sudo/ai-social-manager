
const SocialAccounts = {
  accounts: [],

  addAccount(platform, accountName) {
    const account = {
      id: Date.now(),
      platform: platform,
      name: accountName,
      connected: false
    };

    this.accounts.push(account);
    return account;
  },

  getAccounts() {
    return this.accounts;
  },

  removeAccount(id) {
    this.accounts = this.accounts.filter(
      account => account.id !== id
    );
  },

  getCount() {
    return this.accounts.length;
  }
};

window.SocialAccounts = SocialAccounts;
