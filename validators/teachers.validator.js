const {body, validationResult } = require('express-validator')

const teacherAddValidation = [
  body('f_name')
  .exists()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('m_names')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('l_name')
  .exists()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('phone_number')
  .exists()
  .isLength({min: 9, max: 9})
  .withMessage('This is required and must be exactly 9 digits'),
  body('salary')
  .isInt()
  .withMessage('This is required and must be an Integer'),
]




const teacherEditValidation = [
  body('f_name')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('m_names')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('l_name')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('phone_number')
  .optional()
  .isLength({min: 9})
  .withMessage('Must be exactly 9')
]

module.exports = {
  teacherAddValidation,
  teacherEditValidation
}
