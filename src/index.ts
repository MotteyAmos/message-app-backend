import 'dotenv/config'
import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { expressMiddleware } from '@as-integrations/express5';
import { createServer } from 'http';
import express from 'express';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/use/ws';
import cors from 'cors';
import { mergedResolvers } from './schema/resolvers';
import { mergedTypeDefs } from './schema/type-defs';
import { DBClient } from './db/DBClient';
import { IContext } from './types/generalTyps';
import { appConfig } from './util/appConfig';
import { errorHandler } from './util/errorHandler';


const schema = makeExecutableSchema({ typeDefs: mergedTypeDefs, resolvers:mergedResolvers });


const app = express();
const httpServer = createServer(app);


const wsServer = new WebSocketServer({
  server: httpServer,
  path: '/graphql',
});

const serverCleanup = useServer({ schema }, wsServer);

const server = new ApolloServer<IContext>({
  schema,
  plugins: [
    ApolloServerPluginDrainHttpServer({ httpServer }),

    {
      async serverWillStart() {
        return {
          async drainServer() {
            await serverCleanup.dispose();
          },
        };
      },
    },
  ],
  formatError: (formattedError, error) => {
      return errorHandler(formattedError, error);
      
    }
});




async function start() {
  await server.start();
  await DBClient()
 .then(() => console.log("Database is up"))
  .catch((err) => {
    console.error("Database connection failed:", err);
  });
  app.use(
    '/graphql',
    cors<cors.CorsRequest>({
      origin:   appConfig.CLIENT_ORIGIN,
      credentials: true,
      methods: ['GET', 'POST','PUT', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }),
    express.json(),
    expressMiddleware(server, {
      
      context: async ({req,res})=>{

     
       return {
          userAgent: req?.headers["user-agent"],
          res
      }}
    }),
    
  );

  const PORT =appConfig.PORT;
  httpServer.listen(PORT, () => {
    console.log(`🚀 HTTP: http://localhost:${PORT}/graphql`);
    console.log(`🔌 WS:   ws://localhost:${PORT}/graphql`);
  });
}

start();