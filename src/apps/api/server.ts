/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Nullable } from '@keo/domain';
import bodyParser from 'body-parser';
import compress from 'compression';
import cors from 'cors';
import errorHandler from 'errorhandler';
import express from 'express';
import Router from 'express-promise-router';
import helmet from 'helmet';
import * as http from 'http';

//import { swaggerSpec } from '../../docs/swaggerConfig';
import { registerRoutes } from './routes';

export class Server {
  private readonly express: express.Express;
  private readonly port: string;
  private httpServer?: http.Server;

  constructor(port: string) {
    this.port = port;
    this.express = express();

    this.express.use(bodyParser.json());
    this.express.use(bodyParser.urlencoded({ extended: true }));

    this.express.use(
      helmet({
        contentSecurityPolicy: false,
        crossOriginEmbedderPolicy: false
      })
    );
    this.express.use(helmet.xssFilter());
    this.express.use(helmet.noSniff());
    this.express.use(helmet.hidePoweredBy());
    this.express.use(helmet.frameguard({ action: 'deny' }));

    /*const swaggerOptions: swaggerUi.SwaggerUiOptions = {
      explorer: true,
      swaggerOptions: {
        persistAuthorization: true,
        docExpansion: 'none',
        filter: true
      }
    };
    this.express.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerOptions));
    */
   
    // Compresión
    this.express.use(compress());

    // CORS
    this.express.use(cors({
      origin: ['http://localhost:3000', 'http://localhost:3001']
    }))

    // Router y manejo de errores
    const router = Router();
    router.use(errorHandler());
    this.express.use(router);

    registerRoutes(router);

    /*router.use((err: Error, req: Request, res: Response) => {
      // eslint-disable-next-line no-console
      console.log(err);
      res.status(httpStatus.INTERNAL_SERVER_ERROR).send(err.message);
    });*/
  }

  async listen(): Promise<void> {
    return new Promise(resolve => {
      this.httpServer = this.express.listen(this.port, () => {
        // eslint-disable-next-line no-console
        console.log(` App is running at http://localhost:${this.port} in ${this.express.get('env')} mode`);
        // eslint-disable-next-line no-console
        console.log(` Swagger documentation available at http://localhost:${this.port}/api-docs`);
        // eslint-disable-next-line no-console
        console.log('  Press CTRL-C to stop\n');
        resolve();
      });
    });
  }

  getHTTPServer(): Nullable<http.Server> {
    return this.httpServer;
  }

  async stop(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.httpServer) {
        this.httpServer.close(error => {
          if (error) {
            reject(error);

            return;
          }
          resolve();
        });
      }
      resolve();
    });
  }
}
