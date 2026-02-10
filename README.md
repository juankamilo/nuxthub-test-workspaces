# nuxthub-test-workspaces
```bash
 ERROR  Failed to launch Drizzle Studio: Cannot find module '@nuxthub/db'
 Require stack:

     ./test-hubdb/node_modules/.pnpm/@nuxthub+core@0.10.6_db0@0.3.4_@libsql+client@0.17.0_drizzle-orm@0.45.1_@cloudflare+wor_def6b336184af1243d24b5270c80723b/node_modules/@nuxthub/core/dist/module.mjs

    at Function._resolveFilename (node:internal/modules/cjs/loader:1383:15)
    at Function.resolve (node:internal/modules/helpers:157:19)
    at jitiResolve (./test-hubdb/node_modules/.pnpm/jiti@2.6.1/node_modules/jiti/dist/jiti.cjs:1:148703)
    at jitiRequire (./test-hubdb/node_modules/.pnpm/jiti@2.6.1/node_modules/jiti/dist/jiti.cjs:1:150290)
    at import (./test-hubdb/node_modules/.pnpm/jiti@2.6.1/node_modules/jiti/dist/jiti.cjs:1:158307)
    at ./test-hubdb/node_modules/.pnpm/@nuxthub+core@0.10.6_db0@0.3.4_@libsql+client@0.17.0_drizzle-orm@0.45.1_@cloudflare+wor_def6b336184af1243d24b5270c80723b/node_modules/@nuxthub/core/dist/module.mjs:891:96
    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)
    at async launchDrizzleStudio (./test-hubdb/node_modules/.pnpm/@nuxthub+core@0.10.6_db0@0.3.4_@libsql+client@0.17.0_drizzle-orm@0.45.1_@cloudflare+wor_def6b336184af1243d24b5270c80723b/node_modules/@nuxthub/core/dist/module.mjs:891:24)
```

the module exist inside apps/test/node_modules/@nuxthub/db but not in the root, maybe is an alias issue?

![reproduction 1](images/img1.png)
![reproduction 2](images/img2.png)