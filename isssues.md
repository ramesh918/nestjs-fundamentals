1. Issues 
   ```PalinText
   import { Report } from "../reports/reports.entity";
    ^^^^^^
    SyntaxError: Cannot use import statement outside a module
        at wrapSafe (node:internal/modules/cjs/loader:1378:20)
        at Module._compile (node:internal/modules/cjs/loader:1428:41)
        at Module._extensions..js (node:internal/modules/cjs/loader:1548:10)
        at Module.load (node:internal/modules/cjs/loader:1288:32)
        at Module._load (node:internal/modules/cjs/loader:1104:12)
        at Module.require (node:internal/modules/cjs/loader:1311:19)
        at require (node:internal/modules/helpers:179:18)
        at tryToRequire (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\ImportUtils.ts:22:17)
        at importOrRequireFile (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\ImportUtils.ts:36:25)
        at async <anonymous> (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\DirectoryExportedClassesLoader.ts:57:45)
    [Nest] 440  - 24/10/2025, 4:54:23 am   ERROR [TypeOrmModule] Unable to connect to the database. Retrying (2)...
    D:\EightLacJob\nestjs-fundamentals\src\users\user.entity.ts:1
    import { Report } from "../reports/reports.entity";
    ^^^^^^
    SyntaxError: Cannot use import statement outside a module
        at wrapSafe (node:internal/modules/cjs/loader:1378:20)
        at Module._compile (node:internal/modules/cjs/loader:1428:41)
        at Module._extensions..js (node:internal/modules/cjs/loader:1548:10)
        at Module.load (node:internal/modules/cjs/loader:1288:32)
        at Module._load (node:internal/modules/cjs/loader:1104:12)
        at Module.require (node:internal/modules/cjs/loader:1311:19)
        at require (node:internal/modules/helpers:179:18)
        at tryToRequire (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\ImportUtils.ts:22:17)
        at importOrRequireFile (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\ImportUtils.ts:36:25)
        at async <anonymous> (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\DirectoryExportedClassesLoader.ts:57:45)
    [Nest] 440  - 24/10/2025, 4:54:26 am   ERROR [TypeOrmModule] Unable to connect to the database. Retrying (3)...
    D:\EightLacJob\nestjs-fundamentals\src\users\user.entity.ts:1
    import { Report } from "../reports/reports.entity";
    ^^^^^^
    SyntaxError: Cannot use import statement outside a module
        at wrapSafe (node:internal/modules/cjs/loader:1378:20)
        at Module._compile (node:internal/modules/cjs/loader:1428:41)
        at Module._extensions..js (node:internal/modules/cjs/loader:1548:10)
        at Module.load (node:internal/modules/cjs/loader:1288:32)
        at Module._load (node:internal/modules/cjs/loader:1104:12)
        at Module.require (node:internal/modules/cjs/loader:1311:19)
        at require (node:internal/modules/helpers:179:18)
        at tryToRequire (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\ImportUtils.ts:22:17)
        at importOrRequireFile (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\ImportUtils.ts:36:25)
        at async <anonymous> (D:\EightLacJob\nestjs-fundamentals\node_modules\typeorm\util\src\util\DirectoryExportedClassesLoader.ts:57:45)
        [Nest] 440  - 24/10/2025, 4:54:29 am   ERROR [TypeOrmModule] Unable to connect to the database. Retrying (4)...
        D:\EightLacJob\nestjs-fundamentals\src\users\user.entity.ts:1
        import { Report } from "../reports/reports.entity";
    ```


    1. change the datasource.ts file only migraion key
       1. `  migrations: [ 'dist/migrations/**/*.{ts,js}'],`
    2. Cange the package.json
       1. ```Json
            "migration:generate": "npm run build && cross-env NODE_ENV=development npm run typeorm -- migration:generate -d dist/data-source.js",
            "migration:run": "npm run build && cross-env NODE_ENV=development npm run typeorm -- migration:run -d dist/data-source.js"
            "start:dev": "cross-env NODE_ENV=development ts-node -r tsconfig-paths/register src/main.ts",

    3. command for generating migration file `npm run migration:generate -- src/migrations/Init`
    4. then build `npm run build`
    5. then run migrations  `npm run migration:run`
    6. Finally run the server `npm run start:dev`
   