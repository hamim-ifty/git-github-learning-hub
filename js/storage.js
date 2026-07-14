const Storage = {
  prefix: 'gitLearn_',

  getKey(key) {
    return this.prefix + key;
  },

  get(key, defaultValue = null) {
    try {
      const value = localStorage.getItem(this.getKey(key));
      return value ? JSON.parse(value) : defaultValue;
    } catch (e) {
      console.error('Storage get error:', e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(this.getKey(key), JSON.stringify(value));
    } catch (e) {
      console.error('Storage set error:', e);
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(this.getKey(key));
    } catch (e) {
      console.error('Storage remove error:', e);
    }
  },

  clear() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach((key) => {
        if (key.startsWith(this.prefix)) {
          localStorage.removeItem(key);
        }
      });
    } catch (e) {
      console.error('Storage clear error:', e);
    }
  },

  // Cookie helpers for smaller data
  setCookie(name, value, days = 30) {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${this.getKey(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict`;
  },

  getCookie(name) {
    const key = this.getKey(name);
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      const [k, v] = cookie.trim().split('=');
      if (k === key) return decodeURIComponent(v);
    }
    return null;
  },

  deleteCookie(name) {
    document.cookie = `${this.getKey(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Strict`;
  }
};
