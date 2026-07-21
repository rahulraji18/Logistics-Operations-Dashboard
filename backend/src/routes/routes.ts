import { Router } from "express";
import authRoutes from "../controllers/auth";
import userRoutes from "../controllers/users";
import deliveryExecutiveRoutes from "../controllers/delivery-executives";
import shipmentRoutes from "../controllers/shipments";
import dashboardRoutes from "../controllers/dashboard";

const router = Router();

router.use('/auth', authRoutes);

router.use('/users', userRoutes);

router.use('/delivery-executives', deliveryExecutiveRoutes);

router.use('/shipments', shipmentRoutes);

router.use('/dashboard', dashboardRoutes);

export default router;