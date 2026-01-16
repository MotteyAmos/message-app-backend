
import { ErrorCode } from "../types/enums";
import { GraphQLError } from "graphql";


export class AppError extends GraphQLError {
    constructor(message:string, code:ErrorCode, details?:Record<string, any>){
        super(message,{
            extensions:{
                code: code ?? ErrorCode.INTERNAL_SERVER_ERROR,
                details
            }
        })
    }
}


