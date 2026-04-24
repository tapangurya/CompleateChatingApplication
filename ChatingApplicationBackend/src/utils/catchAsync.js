// utils/catchAsync.js

class CatchAsync {
  /**
   * Wrap async route/controller functions
   * and forward errors to Express error middleware
   */
  
  handle(fn) {
    return (req, res, next) => {
      Promise.resolve(fn(req, res, next)).catch(next);
    };
  }
}

module.exports = new CatchAsync();
