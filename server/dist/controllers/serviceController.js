"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteService = exports.createService = exports.getServiceById = exports.getMyServices = exports.getServices = void 0;
const Service_1 = __importDefault(require("../models/Service"));
const getServices = async (req, res) => {
    try {
        const { search, category, sort, page = '1', limit = '12', minPrice, maxPrice } = req.query;
        const filters = {};
        if (search && typeof search === 'string') {
            filters.$or = [
                { title: { $regex: search, $options: 'i' } },
                { shortDescription: { $regex: search, $options: 'i' } },
                { fullDescription: { $regex: search, $options: 'i' } },
            ];
        }
        if (category && typeof category === 'string' && category.toLowerCase() !== 'all') {
            filters.category = category;
        }
        if (minPrice && typeof minPrice === 'string') {
            filters.price = { ...(filters.price || {}), $gte: Number(minPrice) };
        }
        if (maxPrice && typeof maxPrice === 'string') {
            filters.price = { ...(filters.price || {}), $lte: Number(maxPrice) };
        }
        const sortOptions = { createdAt: -1 };
        if (sort === 'price_asc')
            sortOptions.price = 1;
        else if (sort === 'price_desc')
            sortOptions.price = -1;
        else if (sort === 'rating')
            sortOptions.rating = -1;
        const pageNumber = Math.max(1, Number(page));
        const pageSize = Math.max(1, Math.min(50, Number(limit)));
        const total = await Service_1.default.countDocuments(filters);
        const services = await Service_1.default.find(filters)
            .sort(sortOptions)
            .skip((pageNumber - 1) * pageSize)
            .limit(pageSize);
        res.json({ total, page: pageNumber, pages: Math.ceil(total / pageSize), services });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch services', error });
    }
};
exports.getServices = getServices;
const getMyServices = async (req, res) => {
    try {
        const userId = req.user?.id;
        const services = await Service_1.default.find({ freelancerId: userId }).sort({ createdAt: -1 });
        res.json(services);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch user services', error });
    }
};
exports.getMyServices = getMyServices;
const getServiceById = async (req, res) => {
    try {
        const service = await Service_1.default.findById(req.params.id).populate('freelancerId', 'name email profileImage');
        if (!service)
            return res.status(404).json({ message: 'Service not found' });
        res.json(service);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch service', error });
    }
};
exports.getServiceById = getServiceById;
const createService = async (req, res) => {
    try {
        const service = await Service_1.default.create({ ...req.body, freelancerId: req.user?.id });
        res.status(201).json(service);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to create service', error });
    }
};
exports.createService = createService;
const deleteService = async (req, res) => {
    try {
        const service = await Service_1.default.findById(req.params.id);
        if (!service)
            return res.status(404).json({ message: 'Service not found' });
        if (service.freelancerId.toString() !== req.user?.id) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        await service.deleteOne();
        res.json({ message: 'Service deleted' });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to delete service', error });
    }
};
exports.deleteService = deleteService;
