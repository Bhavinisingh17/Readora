const express = require("express");
const router = express.Router();

const { getBooks, getbookbyid } = require("../controller/bookcontroller");

router.get("/", getBooks);



router.get("/:id", getbookbyid);

module.exports = router;
