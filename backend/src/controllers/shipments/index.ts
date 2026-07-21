import { Router } from 'express';

import {
  createShipment,
  getShipments,
  getShipmentById,
  updateShipment,
  deleteShipment,
  updateShipmentStatus,
  getShipmentHistory,
} from './controller';

import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/role.middleware';

import { Role } from '../../enums/role.enum';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Shipments
 *   description: Shipment management APIs
 */

/**
 * @swagger
 * /api/shipments:
 *   post:
 *     summary: Create shipment
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authorize(Role.ADMIN, Role.USER), createShipment);

/**
 * @swagger
 * /api/shipments:
 *   get:
 *     summary: Get all shipments
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  '/',
  authorize(Role.ADMIN, Role.USER, Role.DELIVERY_EXECUTIVE),
  getShipments,
);

/**
 * @swagger
 * /api/shipments/{id}:
 *   get:
 *     summary: Get shipment by id
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  '/:id',
  authorize(Role.ADMIN, Role.USER, Role.DELIVERY_EXECUTIVE),
  getShipmentById,
);

/**
 * @swagger
 * /api/shipments/{id}:
 *   put:
 *     summary: Update shipment
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:id', authorize(Role.ADMIN), updateShipment);

/**
 * @swagger
 * /api/shipments/{id}:
 *   delete:
 *     summary: Delete shipment
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 */
router.delete('/:id', authorize(Role.ADMIN), deleteShipment);

/**
 * @swagger
 * /api/shipments/{id}/status:
 *   patch:
 *     summary: Update shipment status
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  '/:id/status',
  authorize(Role.ADMIN, Role.DELIVERY_EXECUTIVE),
  updateShipmentStatus,
);

/**
 * @swagger
 * /api/shipments/history/{id}:
 *   get:
 *     summary: Get shipment history
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  '/history/:id',
  authorize(Role.ADMIN, Role.USER, Role.DELIVERY_EXECUTIVE),
  getShipmentHistory,
);

export default router;
