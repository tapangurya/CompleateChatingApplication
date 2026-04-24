const passport = require("passport");
const AppError = require("../utils/appError");

const auth = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (err, user, info) => {
    if (err || !user) {
      return next(new AppError("Please authenticate", 401));
    }
    req.user = user;
    next();
  })(req, res, next);
};

module.exports = auth;
