<!-- Start SDK Example Usage [usage] -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.organizations.listOrganizations({});

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End SDK Example Usage [usage] -->