import { Router } from 'express';

import {
  create,
  findAll,
  findOne,
  update,
  deleteExecutive,
  updateStatus,
} from './controller';

import { authenticate } from '../../middlewares/auth.middleware';

import { authorize } from '../../middlewares/role.middleware'; 
import { Role } from '../../enums/role.enum';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Delivery Executives
 *   description: Delivery executive management APIs
 */

/**
 * @swagger
 * /api/delivery-executives:
 *   post:
 *     summary: Create delivery executive
 *     tags: [Delivery Executives]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', authorize(Role.ADMIN), create);

/**
 * @swagger
 * /api/delivery-executives:
 *   get:
 *     summary: Get all delivery executives
 *     tags: [Delivery Executives]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *           example: 1
 *
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *           example: 10
 *
 *       - name: search
 *         in: query
 *         schema:
 *           type: string
 *           example: Rahul
 *
 *       - name: status
 *         in: query
 *         schema:
 *           type: string
 *           enum:
 *             - AVAILABLE
 *             - BUSY
 *             - OFFLINE
 *
 *     responses:
 *       200:
 *         description: Delivery executives retrieved successfully
 */
router.get(
  '/',
  authorize(Role.ADMIN, Role.USER, Role.DELIVERY_EXECUTIVE),
  findAll,
);

/**
 * @swagger
 * /api/delivery-executives/{id}:
 *   get:
 *     summary: Get delivery executive by id
 *     tags: [Delivery Executives]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  '/:id',
  authorize(Role.ADMIN, Role.USER, Role.DELIVERY_EXECUTIVE),
  findOne,
);

/**
 * @swagger
 * /api/delivery-executives/{id}:
 *   put:
 *     summary: Update delivery executive
 *     tags: [Delivery Executives]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:id', authorize(Role.ADMIN), update);

/**
 * @swagger
 * /api/delivery-executives/{id}:
 *   delete:
 *     summary: Delete delivery executive
 *     tags: [Delivery Executives]
 *     security:
 *       - bearerAuth: []
 */
router.delete('/:id', authorize(Role.ADMIN), deleteExecutive);

/**
 * @swagger
 * /api/delivery-executives/{id}/status:
 *   patch:
 *     summary: Update delivery executive status
 *     tags: [Delivery Executives]
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - AVAILABLE
 *                   - BUSY
 *                   - OFFLINE
 */
router.patch(
  '/:id/status',
  authorize(Role.ADMIN, Role.DELIVERY_EXECUTIVE),
  updateStatus,
);

export default router;
