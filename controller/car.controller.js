const CarSchema = require("../schema/car.schema");
const CustomErrorHandler = require("../utils/custom-error-handler");
const logger = require("../utils/logger");

const getAllCars = async (req, res, next) => {
  try {
    const cars = await CarSchema.find();

    logger.info("Cars fetched", { count: cars.length });

    res.status(200).json(cars);
  } catch (error) {
    logger.error("Car fetch error", error.message);

    next(error);
  }
};

async function search(req, res, next) {
  try {
    const { name } = req.query;

    const searchingResult = await CarSchema.find({
      full_name: {
        $regex: name,
        $options: "i",
      },
    });

    res.status(200).json(searchingResult);
  } catch (error) {
    logger.error("Car search error", error.message);

    next(error);
  }
}

const addCar = async (req, res, next) => {
  try {
    const {
      brand_id,
      model,
      engine,
      color,
      gearbox,
      window_tint,
      year,
      distance,
      price,
      description,
    } = req.body;

    if (!req.user?.id) {
      throw CustomErrorHandler.UnAuthorized("Invalid token payload");
    }

    const admin_id = req.user.id;

    if (
      !req.files?.photo_of_car?.[0] ||
      !req.files?.photo_of_inside?.[0] ||
      !req.files?.photo_of_outside?.[0]
    ) {
      throw CustomErrorHandler.BadRequest({
        message: "All three images are required",
      });
    }
    const photo_of_car = `/images/${req.files.photo_of_car[0].filename}`;
    const photo_of_inside = `/images/${req.files.photo_of_inside[0].filename}`;
    const photo_of_outside = `/images/${req.files.photo_of_outside[0].filename}`;

    await CarSchema.create({
      brand_id,
      model,
      engine,
      color,
      gearbox,
      window_tint,
      year,
      distance,
      price,
      photo_of_car: photo_of_car,
      photo_of_inside: photo_of_inside,
      photo_of_outside: photo_of_outside,
      description,
      admin_id: admin_id,
    });

    logger.info("New Car added from admin", admin_id);

    res.status(201).json({
      message: "Added new Car",
    });
  } catch (error) {
    logger.error("Car add error", error.message);

    next(error);
  }
};

const getOneCar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const Car = await CarSchema.findById(id);

    if (!Car) {
      logger.warn("Car not found");

      throw CustomErrorHandler.NotFound("Car not found");
    }

    logger.info("Car fetched", { car_id: id });

    res.status(200).json(Car);
  } catch (error) {
    logger.error("Car fetch error", error.message);

    next(error);
  }
};


async function updateCar(req, res, next) {
  try {
    const { id } = req.params;
    const Car = await CarSchema.findById(id);

    if (!Car) {
      logger.warn("Car not found");

      throw CustomErrorHandler.NotFound("Car not found");
    }

    const {
      brand_id,
      model,
      engine,
      color,
      gearbox,
      window_tint,
      year,
      distance,
      price,
      photo_of_car,
      photo_of_inside,
      photo_of_outside,
      description,
    } = req.body;

    await CarSchema.findByIdAndUpdate(id, {
      brand_id,
      model,
      engine,
      color,
      gearbox,
      window_tint,
      year,
      distance,
      price,
      photo_of_car,
      photo_of_inside,
      photo_of_outside,
      description,
    });

    logger.info("Car updated from admin", req.user.id);

    res.status(200).json({
      message: "Car updated",
    });
  } catch (error) {
    logger.error("Car update error", error.message);

    next(error);
  }
}


async function deleteCar(req, res, next) {
  try {
    const { id } = req.params;
    const Car = await CarSchema.findById(id);

    if (!Car) {
      logger.warn("Car not found");

      throw CustomErrorHandler.NotFound("Car not found");
    }

    await CarSchema.findByIdAndDelete(id);

    logger.info("Car deleted from admin", req.user.id);

    res.status(200).json({
      message: "Car deleted",
    });
  } catch (error) {
    logger.error("Car delete error", error.message);
    next(error);
  }
}

module.exports = {
  getAllCars,
  addCar,
  getOneCar,
  updateCar,
  deleteCar,
  search,
};
