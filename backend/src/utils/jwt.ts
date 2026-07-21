import jwt, { SignOptions } from 'jsonwebtoken';
import env from '../config/env';

const signOptions = (expiresIn: string): SignOptions => ({
  expiresIn: expiresIn as unknown as SignOptions['expiresIn'],
});

export const generateAccessToken = (payload: object) => {
  return jwt.sign(payload, env.JWT_SECRET, signOptions(env.JWT_EXPIRES_IN));
};

export const generateRefreshToken = (payload: object) => {
  return jwt.sign(payload, env.JWT_SECRET, signOptions(env.REFRESH_EXPIRES_IN));
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, env.JWT_SECRET);
};
