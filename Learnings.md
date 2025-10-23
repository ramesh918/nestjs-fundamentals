1. Request --> Middlewares --> Guards --> Interceptros -->Requst Handler -->Intercetptors -->Response
   1. Interceptors come aftre the Middlewares and Gurads, these two should not depend on interceptors
2. typeorm -> QueryBuilder 
   1. if you use more than one where condtions, last will be considered, to overcome this we will use andWhere
   2. OrderBy will not take the second argument like Where and andWhere, so you have setParamters
3. Creting the migrations First time 
   1. First setup the datastore that path is `src/data-source.ts`
   2. Insid the `data-source-ts` setup the code like this.
      1. 
      ```Javascript
            
               import { DataSource } from 'typeorm';

               // Determine environment (default to development)
               const env = process.env.NODE_ENV || 'development';

               // Set DB config based on environment
               let database = '';
               switch (env) {
               case 'production':
                  database = 'prod-db.sqlite';
                  break;
               case 'testing':
                  database = 'test-db.sqlite';
                  break;
               case 'development':
               default:
                  database = 'db.sqlite';
                  break;
               }

               const AppDataSource = new DataSource({
               type: 'sqlite',
               database,               // dynamic DB file based on environment
               synchronize: false,     // migrations are used instead
               logging: true,
               entities: ['src/**/*entity.ts'],
               migrations: ['src/migration/**/*.ts'],
               });

               export default AppDataSource;
            

   3. Commad for generataing migrations first time `npm run typeorm migration:generate -- -d src/data-source.ts src/migration/initial-schema`
   4. Now to create a original tables in the database run this command `npm run typeorm migration:run -- -d src/data-source.ts`
   5. 
