import { Router } from "express";
import { getKPIs, getAnalytics } from "./controller";
import { authenticate } from "../../middlewares/auth.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard APIs
 */

/**
 * @swagger
 * /api/dashboard/kpis:
 *   get:
 *     summary: Get dashboard KPI cards
 *     description: Returns shipment and delivery executive summary statistics.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: KPIs retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  "/kpis",
  authenticate,
  getKPIs
);

/**
 * @swagger
 * /api/dashboard/analytics:
 *   get:
 *     summary: Get dashboard analytics
 *     description: Returns monthly shipment and shipment status analytics.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: string
 *           example: "2026"
 *         required: false
 *         description: Filter analytics by year
 *       - in: query
 *         name: month
 *         schema:
 *           type: string
 *           example: "07"
 *         required: false
 *         description: Filter analytics by month
 *     responses:
 *       200:
 *         description: Analytics retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  "/analytics",
  authenticate,
  getAnalytics
);

export default router;