import SessionModel from "../../db/module/auth/SessionModel";
import UserModel from "../../db/module/auth/User";
import { ErrorCode } from "../../types/enums";
import {
  ILoginDTO,
  IRegisterReturnType,
  IUserRegisterDTO,
} from "../../types/generalTyps";
import { AppError } from "../../util/AppError";
import { setCookies } from "../../util/cookies";
import {
  RefreshTokenPayloadType,
  refreshTokenSignOptions,
  signToken,
} from "../../util/jwt";
import { comparePassword } from "../../util/passWordHash";
import type { Response } from "express";
import { userSignUpSchema } from "../../util/validation/auth";

export const login = async (
  user: ILoginDTO,
  res: Response,
  userAgent?: string
) => {
  try {
    const userExist = await UserModel.findOne({ username: user.username });

    if (!userExist) {
      throw new AppError("Invalid credentials", ErrorCode.BAD_USER_INPUT);
    }

    const isCorrectPassword = await comparePassword(
      user.password,
      userExist.password
    );

    if (!isCorrectPassword) {
      throw new AppError("Invalid credentials", ErrorCode.BAD_USER_INPUT);
    }

    const session = await SessionModel.create({
      userId: userExist?._id,
      userAgent,
    });

    if (!session) {
      throw new AppError(
        "Sorry an error occured, try and agin",
        ErrorCode?.INTERNAL_SERVER_ERROR
      );
    }

    const accessToken = signToken({
      userId: userExist._id,
      sessionId: session._id,
    });

    const refreshToken = signToken(
      {
        sessionId: session._id,
      } as RefreshTokenPayloadType,
      refreshTokenSignOptions
    );

    await setCookies(res, accessToken, refreshToken);

    return { userData: userExist };
  } catch (error) {
    throw error;
  }
};

export const signUp = async (user: IUserRegisterDTO):Promise< IRegisterReturnType> => {
  try {

    const isValidUser = userSignUpSchema.parse(user);
    const userExist = await UserModel.findOne({ username: isValidUser.username });

    if (userExist) {
      throw new AppError("Username already taken", ErrorCode.BAD_USER_INPUT);
    }

    const newUser = await UserModel.create({
      username:isValidUser.username,
      email: isValidUser.email,
      password: isValidUser.password,
    });

    return {
        _id: newUser._id,
        username: newUser.username,
        email: newUser.email,
    
    };
  } catch (error) {
    throw error;
  }
};
