
import env from "dotenv";
env.config();


const getEnv = (key:string, defaultValue?:string): string=>{
    const envValue = process.env[key] || defaultValue;
    // console.log(process.env)
    if (envValue == undefined){
        throw new Error(`Environment variable key: ${key} is not set`);
    }
    return  envValue;
   
}


const config = ()=>({
    PORT: getEnv("PORT"),
    JWT_REFRESH_SECRET:getEnv("JWT_REFRESH_SECRET"),
    JWT_ACCESS_SECRET: getEnv("JWT_ACCESS_SECRET"),
    JWT_ACCESS_EXPIRES_IN: getEnv("JWT_ACCESS_EXPIRES_IN"),
    JWT_REFRESH_EXPIRES_IN: getEnv("JWT_REFRESH_EXPIRES_IN"),
    CLIENT_ORIGIN: getEnv("CLIENT_ORIGIN"),
})


export const appConfig = config();





