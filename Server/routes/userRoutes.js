const express = require("express");
const { getUsers, createUser, deleteUser, updateUser, handlestatusUser,filterupdateUser } = require("../Controllers/userControllers.js");

const router = express.Router();

router.get("/", getUsers);
router.get("/updatedfilter/:data", filterupdateUser);


router.post("/", createUser);

router.put("/:_id",  updateUser);
router.put("/updatedstatus/:_id", handlestatusUser);



router.delete("/:_id",deleteUser) ;

module.exports = router;