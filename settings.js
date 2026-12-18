
const AppSettings = {
  language: "bn",
  theme: "dark",
  notifications: true,
  autoPublish: false,

  getSettings() {
    return {
      language: this.language,
      theme: this.theme,
      notifications: this.notifications,
      autoPublish: this.autoPublish
    };
  },

  setLanguage(language) {
    this.language = language;
    return this.language;
  },

  setTheme(theme) {
    this.theme = theme;
    document.body.dataset.theme = theme;
    return theme;
  },

  toggleNotifications() {
    this.notifications = !this.notifications;
    return this.notifications;
  }
};

window.AppSettings = AppSettings;
