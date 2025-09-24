const express = require("express");
const router = express.Router();
const UserController = require("../controllers/usercontroller"); 
const authMiddleware = require("../middlewares/authMiddleware");


router.get("/", authMiddleware, UserController.getUsers);
router.get("/:id", authMiddleware, UserController.getUserById);
router.put("/:id", authMiddleware, UserController.updateUser);
router.delete("/:id", authMiddleware, UserController.deleteUser);

router.get("/by-username/:username", UserController.getUserByUsername); 

module.exports = router;
