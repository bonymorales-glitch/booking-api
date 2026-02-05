import { Op, Sequelize } from 'sequelize';
import { catchError } from "../middlewares/catchError.js";
import Hotel from "../models/hotel.model.js";
import City from "../models/city.model.js";
import Image from '../models/image.model.js';
import Review from '../models/review.model.js';
import { uploadBufferToCloudinary } from '../lib/cloudinary.js';


export const getAll = catchError(async (req, res) => {
  const { name, cityId } = req.query; // { name, cityId }
  const where = {};
  if (name) where.name = { [Op.iLike]: `%${name}%` };
  if (cityId) where.cityId = cityId;
  const results = await Hotel.findAll({
    where,
    include: [
      { model: City, attributes: ['id', 'name'] },
     // { model: Image, attributes: ['id', 'url'] },
      { model: Review, attributes: [] }],
    attributes: {
      include: [
        //[Sequelize.fn('ROUND', Sequelize.fn('AVG', Sequelize.col('reviews.rating')), 1), 'rating']
         [
      Sequelize.literal(`(
        SELECT ROUND(AVG("rating")::numeric, 1)
        FROM "reviews"
        WHERE "reviews"."hotelId" = "hotel"."id"
      )`),
      'rating'
    ],
     [
        Sequelize.literal(`(
          SELECT json_agg("images".*)
          FROM "images"
          WHERE "images"."hotelId" = "hotel"."id"
        )`),
        'images'
      ]
      ]
    },
    group: ['hotel.id', 'city.id'],
  });
  return res.json(results);
});

export const create = catchError(async (req, res) => {
  const result = await Hotel.create(req.body);
  return res.status(201).json(result);
});

export const getOne = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await Hotel.findByPk(id, {
    include: [City, Image, {
      model: Review,
      attributes: []
    }],
    attributes: {
      include: [
        [Sequelize.fn('ROUND', Sequelize.fn('AVG', Sequelize.col('reviews.rating')), 1), 'rating']
      ]
    },
    group: ['hotel.id', 'city.id', 'images.id'],
  });
  if (!result) return res.sendStatus(404);
  return res.json(result);
});

export const remover = catchError(async (req, res) => {
  const { id } = req.params;
  const deleted = await Hotel.destroy({ where: { id } });
  console.log(deleted);
  if (!deleted) return res.sendStatus(404);
  return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await Hotel.update(req.body, {
    where: { id },
    returning: true,
  });
  if (result[0] === 0) return res.sendStatus(404);
  return res.json(result[1][0]);
});

export const addHotelImages = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await Hotel.findByPk(id);
  if (!result) return res.sendStatus(404);
  if (!req.files || req.files.length === 0) return res.sendStatus(400);
  const uploadPromise = req.files.map(file => uploadBufferToCloudinary(file.buffer, 'hotels'));
  const uploadImages = await Promise.all(uploadPromise);
  const imagesFiles = uploadImages.map(img => ({ url: img.url, hotelId: id }));
  const images = await Image.bulkCreate(imagesFiles);
  return res.status(201).json(images);
});