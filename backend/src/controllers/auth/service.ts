import bcrypt from 'bcryptjs';
import env from '../../config/env';
import User from '../../db/models/user.model';
import { generateAccessToken, generateRefreshToken } from '../../utils/jwt';

interface LoginDto {
  email: string;
  password: string;
}

export const loginService = async ({ email, password }: LoginDto) => {
  const user = await User.findOne({
    where: { email },
  });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  if (!user.isActive) {
    throw new Error('User account is inactive');
  }

  const matched = await bcrypt.compare(password, user.password);

  if (!matched) {
    throw new Error('Invalid email or password');
  }

  user.lastLogin = new Date();
  await user.save();

  const accessToken = generateAccessToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  return {
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      profilePic: user.profilePic,
    },
    accessToken,
    refreshToken,
  };
};

export const getProfileService = async (userId: string) => {
  const user = await User.findByPk(userId, {
    attributes: {
      exclude: ['password'],
    },
  });

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

export const updateProfileService = async (userId: string, data: any) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error('User not found');
  }

  await user.update({
    firstName: data.firstName,
    lastName: data.lastName,
    profilePic: data.profilePic,
  });

  return user;
};

export const changePasswordService = async (
  userId: string,
  oldPassword: string,
  newPassword: string,
) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error('User not found');
  }

  const matched = await bcrypt.compare(oldPassword, user.password);

  if (!matched) {
    throw new Error('Old password is incorrect');
  }

  user.password = await bcrypt.hash(newPassword, env.BCRYPT_SALT_ROUNDS);

  await user.save();

  return true;
};
