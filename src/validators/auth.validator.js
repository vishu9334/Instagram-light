import { body, validationResult } from "express-validator";

function validate(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array(),
            success: false,
        })
    }

    next()
}

export const registerValidator = [
   body("username")
  .notEmpty().withMessage("Username is required").bail()
  .isString().withMessage("Username must be a string").bail()
  .isLength({ min: 3 }).withMessage("Username must be at least 3 characters long"),

body("email")
  .notEmpty().withMessage("Email is required").bail()
  .isEmail().withMessage("Invalid email address"),

body("fullname")
  .notEmpty().withMessage("Fullname is required").bail()
  .isString().withMessage("Fullname must be a string").bail()
  .isLength({ min: 3, max: 50 }).withMessage("Fullname must be between 3 to 50 characters"),

body("password")
  .notEmpty().withMessage("Password is required").bail()
  .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long").bail()
  .matches(/\d/).withMessage("Password must contain at least one number").bail()
  .matches(/[A-Z]/).withMessage("Password must contain at least one uppercase letter").bail()
  .matches(/[a-z]/).withMessage("Password must contain at least one lowercase letter").bail()
  .matches(/[@$!%*?&]/).withMessage("Password must contain at least one special character"),
    validate
]

export const loginValidation = [

  // ✅ email optional
  body("email")
    .optional()
    .isEmail().withMessage("Invalid email"),

  // ✅ username optional
  body("username")
    .optional()
    .isString().withMessage("Username must be a string"),

  // ✅ at least one required
  body().custom((_, { req }) => {
    if (!req.body.email && !req.body.username) {
      throw new Error("Email or username is required");
    }
    return true;
  }),

  // ✅ password required
  body("password")
    .notEmpty().withMessage("Password is required"),

  validate
];

