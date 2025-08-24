const { body, validationResult } = require('express-validator')
const validateAddStudent = [
  body('f_name')
      .exists()
      .isLength({min: 3})
      .withMessage("This field is required and must be at Least 3 chars"),
  body('l_name').isLength({min: 3}),
  body('phone_number')
  .exists().withMessage('This field is required and must be 9 digits')
  .isLength({min: 9}).withMessage('This is less than 9')
  .isLength({max: 9}).withMessage('This is more than 9'),
  body('first_term_id')
    .exists()
    .notEmpty()
    .withMessage('Hmmmmmmmmm..first_term_id is required')
    .isInt()
    .withMessage('This field must be an Integer (a number without the floating point (.))')
  ]



const validateEditStudent = [
  body('f_name')
      .optional()
      .isLength({min: 3})
      .withMessage("This field is required and must be at Least 3 chars"),
  body('l_name')
  .optional()
  .isLength({min: 3}),
  body('phone_number')
  .optional()
  .isLength({min: 9})
  .isLength({max: 9})
  .withMessage('This field is required and must be 9 digits'),
  body('first_term_id')
    .optional()
    .notEmpty()
    .withMessage('Hmmmmmmmmm..first_term_id is required')
    .isInt()
    .withMessage('This field must be an Integer (a number without the floating point (.))')
  ]

  module.exports = { validateAddStudent , validateEditStudent}
