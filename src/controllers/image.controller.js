import { deleteFromCloudinary } from '../lib/cloudinary.js';
import { catchError } from "../middlewares/catchError.js";
import Image from "../models/image.model.js";

export const getAll = catchError(async (req, res) => {
  const results = await Image.findAll();
  return res.json(results);
});


export const remover = catchError(async (req, res) => {
  const { id } = req.params;
  const image = await Image.findByPk(id);
  if(!image) return res.sendStatus(400);
  await deleteFromCloudinary(image.url);
  const result = await Image.destroy({ where: { id } });
  if (result === 0) return res.sendStatus(404);
  return res.sendStatus(204);
});