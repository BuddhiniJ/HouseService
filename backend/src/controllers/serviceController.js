import Service from "../models/Service.js";

// CREATE Service
export const createService = async (req, res) => {
  const { category, title, description, pricingModel, price, durationMinutes } = req.body;
  const providerId = req.user.id;

  try {
    const service = await Service.create({
      providerId,
      category,
      title,
      description,
      pricingModel,
      price,
      durationMinutes
    });

    res.status(201).json({ message: "Service created", service });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create service" });
  }
};

// UPDATE Service
export const updateService = async (req, res) => {
  const { serviceId } = req.params;
  const providerId = req.user.id;

  try {
    const service = await Service.findOne({ _id: serviceId, providerId });
    if (!service) return res.status(404).json({ message: "Service not found" });

    Object.assign(service, req.body);
    await service.save();

    res.json({ message: "Service updated", service });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update service" });
  }
};

// DELETE Service
export const deleteService = async (req, res) => {
  const { serviceId } = req.params;
  const providerId = req.user.id;

  try {
    const service = await Service.findOneAndDelete({ _id: serviceId, providerId });
    if (!service) return res.status(404).json({ message: "Service not found" });

    res.json({ message: "Service deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete service" });
  }
};

// GET Provider's Services
export const getMyServices = async (req, res) => {
  const providerId = req.user.id;
  try {
    const services = await Service.find({ providerId });
    res.json({ services });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch services" });
  }
};

//GET All Services
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().exec();
    res.json({ services });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch services" });
  }
};

//GET Service
export const getService = async (req, res) => {
  const { serviceId } = req.params;

  try {
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch service" });
  }
};



