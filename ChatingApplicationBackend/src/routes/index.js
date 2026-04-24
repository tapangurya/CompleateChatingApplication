const { Router } = require("express");
const RouterWrapper = require("./routerWrap.js");

const router = RouterWrapper.wrap(Router());

const authRoutes = require("./auth.routes.js");
const userRoutes = require("./user.routes.js");

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running 🚀",
  });
});

router.use("/auth", authRoutes);
router.use("/user", userRoutes);


module.exports = router;
