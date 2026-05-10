const express = require("express");
const router = express.Router();

const {
  addSchool,
  listSchools
} = require("../controllers/schoolController");

const { body } = require("express-validator");


// VALIDATION
const schoolValidation = [
  body("name").notEmpty().withMessage("Name is required"),

  body("address").notEmpty().withMessage("Address is required"),

  body("latitude")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Valid latitude required"),

  body("longitude")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Valid longitude required")
];


// ROUTES
router.post("/addSchool", schoolValidation, addSchool);

router.get("/listSchools", listSchools);

module.exports = router;