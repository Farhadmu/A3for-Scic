"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const reviewController_1 = require("../controllers/reviewController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
router.get('/:serviceId', reviewController_1.getReviews);
router.post('/', authMiddleware_1.authMiddleware, reviewController_1.createReview);
exports.default = router;
