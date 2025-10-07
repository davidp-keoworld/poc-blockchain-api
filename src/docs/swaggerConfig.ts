import swaggerJsdoc from 'swagger-jsdoc';

//import { postCustomerSwaggerSchemas } from '../apps/api/customer/create/post.schema';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tu API',
      version: '1.0.0',
      description: 'Documentación de tu API'
    },
    components: {
      schemas: {
        //...postCustomerSwaggerSchemas
      }
    }
  },
  apis: [
    './src/docs/routes/*.docs.ts',
    './src/apps/api/**/routes/*.ts',
    './src/apps/api/**/*.route.ts',
    './src/apps/api/**/*.schema.ts'
  ]
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerSpec };
