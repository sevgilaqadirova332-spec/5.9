const Joi = require("joi");

const ForgotPasswordValidator = async (data) =>
  Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().trim().min(8).required(),
    otp: Joi.string().trim().required(),
  }).validate(data, { abortEarly: false });

const VerifyValidator = async (data) =>
  Joi.object({
    email: Joi.string().email().required(),
    otp: Joi.string().required(),
  }).validate(data, { abortEarly: false });


const ResendOTPValidator = async (data) =>
  Joi.object({
    email: Joi.string().email().required(),
  }).validate(data, { abortEarly: false });


const RegisterValidator = async (data) =>
  Joi.object({
    username: Joi.string().trim().alphanum().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().trim().min(8).required(),
    birth_year: Joi.number()
      .integer()
      .min(1900)
      .max(new Date().getFullYear())
      .required(),
  }).validate(data, { abortEarly: false });

const LoginValidator = async (data) =>
  Joi.object({
    email: Joi.string().email().required(),

    password: Joi.string().trim().required(),
  }).validate(data, { abortEarly: false });

module.exports = {
  LoginValidator,
  RegisterValidator,
  ResendOTPValidator,
  VerifyValidator,
  ForgotPasswordValidator,
};
