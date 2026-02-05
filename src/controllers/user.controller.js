import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { catchError } from "../middlewares/catchError.js";
import User from "../models/user.model.js";
import { env } from '../config/env.js';

export const getAll = catchError(async (req, res) => {
  const results = await User.findAll();
  return res.json(results);
});

export const create = catchError(async (req, res) => {
  const {email} = req.body;
  const user = await User.findOne({ where: {email}});
  if (user) return res.sendStatus(409);
  const result = await User.create(req.body);
  return res.status(201).json(result);
});

export const login = catchError(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: "Credenciales Invalidas" });
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword)//si es falso
    return res.status(401).json({ message: "Credenciales Invalidas" }); 
    //crear el token
    const token = jwt.sign({user}, env.SECRET_KEY, { expiresIn: env.EXPIRES_IN });
    return res.json({ message: "Login Exitoso", user, token });
});


export const getOne = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await User.findByPk(id);
  if (!result) return res.sendStatus(404);
  return res.json(result);
});

export const remover = catchError(async (req, res) => {
  const { id } = req.params;
  const deleted = await User.destroy({ where: { id } });
  console.log(deleted);
  if (!deleted) return res.sendStatus(404);
  return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
  const { id } = req.params;
  const { password, ...restBody } = req.body;
  const result = await User.update(req.body, {
    where: { id },
    returning: true,
  });
  if (result[0] === 0) return res.sendStatus(404);
  return res.json(result[1][0]);
});
