import { Router } from 'express';

import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  updateUserStatus,
} from './controller';

import { authenticate } from '../../middlewares/auth.middleware';

import { authorize } from '../../middlewares/role.middleware';

import { Role } from '../../enums/role.enum';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management APIs
 */

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *               - password
 *
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Rahul
 *
 *               lastName:
 *                 type: string
 *                 example: Rajeevan
 *
 *               email:
 *                 type: string
 *                 example: rahul@test.com
 *
 *               password:
 *                 type: string
 *                 example: password123
 *
 *               role:
 *                 type: string
 *                 enum:
 *                   - ADMIN
 *                   - USER
 *                   - DELIVERY_EXECUTIVE
 *                 example: USER
 *
 *               profilePic:
 *                 type: string
 *                 example: https://image.com/profile.png
 *
 *     responses:
 *       201:
 *         description: User created successfully
 *
 *       400:
 *         description: Validation error
 */
router.post('/', authorize(Role.ADMIN), createUser);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: Rahul
 *
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum:
 *             - ADMIN
 *             - USER
 *             - DELIVERY_EXECUTIVE
 *
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 */
router.get('/', authorize(Role.ADMIN), getAllUsers);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *
 *     responses:
 *       200:
 *         description: User retrieved successfully
 *
 *       404:
 *         description: User not found
 */
router.get('/:id', authorize(Role.ADMIN), getUserById);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *     responses:
 *       200:
 *         description: User updated successfully
 */
router.put('/:id', authorize(Role.ADMIN), updateUser);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *
 *     responses:
 *       200:
 *         description: User deleted successfully
 */
router.delete('/:id', authorize(Role.ADMIN), deleteUser);

/**
 * @swagger
 * /api/users/{id}/status:
 *   patch:
 *     summary: Update user active status
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *
 *     requestBody:
 *       required: true
 *
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *             required:
 *               - isActive
 *
 *             properties:
 *               isActive:
 *                 type: boolean
 *                 example: true
 *
 *     responses:
 *       200:
 *         description: User status updated successfully
 */
router.patch('/:id/status', authorize(Role.ADMIN), updateUserStatus);

export default router;
