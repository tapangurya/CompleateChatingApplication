const { Router } = require("express");
const router = Router();
const auth = require("../middleware/auth.middleware");
const userController = require("../controller/user.controller");
router.use(auth);
router.get("/me", userController.getProfile);
router.put("/me", userController.updateProfile);
router.delete("/me", userController.deleteProfile);


module.exports = router;