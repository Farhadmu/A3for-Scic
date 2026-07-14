"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReview = exports.getReviews = void 0;
const Review_1 = __importDefault(require("../models/Review"));
const getReviews = async (req, res) => {
    try {
        const reviews = await Review_1.default.find({ serviceId: req.params.serviceId })
            .populate('userId', 'name')
            .sort({ createdAt: -1 });
        res.json(reviews);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch reviews', error });
    }
};
exports.getReviews = getReviews;
const createReview = async (req, res) => {
    try {
        const review = await Review_1.default.create({ ...req.body, userId: req.user?.id });
        res.status(201).json(review);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to create review', error });
    }
};
exports.createReview = createReview;
