import type { Response } from "express";
import { sevenDaysFromNow, tenMinutesFromNow } from "./date-time";


export const setCookies =async (
  res: Response,
  accessToken: string,
  refreshToken: string
) => {
  res
    .cookie("access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV == "development"? false: true,
      sameSite: "lax",
      expires: tenMinutesFromNow(),
    })
    .cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure:  process.env.NODE_ENV == "development"? false: true,
      sameSite: "lax",
      expires: sevenDaysFromNow(),
    });
};
