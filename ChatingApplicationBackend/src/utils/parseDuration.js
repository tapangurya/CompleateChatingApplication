class ParseDuration {
  /**
   * Parse duration string like '10m', '1h', '2d' into milliseconds
   * @param {string} duration
   * @returns {number} milliseconds
   */
  handle(duration) {
    const units = {
      s: 1000,
      m: 60000,
      h: 3600000,
      d: 86400000,
    };

    const match = duration.match(/^(\d+)([smhd])$/);
    if (!match) return 0;

    const value = parseInt(match[1]);
    const unit = match[2];

    return value * units[unit];
  }
}

module.exports = new ParseDuration();
