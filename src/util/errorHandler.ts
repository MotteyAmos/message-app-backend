import { GraphQLFormattedError } from "graphql";
import { AppError } from "./AppError";
import * as z from "zod";
import { ErrorCode } from "../types/enums";

export const errorHandler = (
  formattedError: GraphQLFormattedError,
  error: any
): any => {
  const original = error.originalError;

  if (original && original instanceof z.ZodError) {
    const errors = error?.issues?.map((err:any) => ({
      field: err.path.join("."),
      message: err.message,
    }));
    return {
        message: "Validation failed",
        code: ErrorCode.BAD_USER_INPUT,
        details: errors,
    }
  }

  if (original && original instanceof AppError) {
  
    return {
      message: formattedError.message,
      code: formattedError?.extensions?.code,
      details: formattedError?.extensions?.details,
    };
  }

  return {
    message: formattedError.message || "Internal Server Error",
    code: original?.code || "INTERNAL_SERVER_ERROR",
  };
};
