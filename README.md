# Ruba JavaScript SDK

Use typed clients to connect JavaScript and TypeScript applications to Ruba payments, billing, customers, and webhooks. The package supports Node.js, browser runtimes, ES modules, and CommonJS.

## Install

```bash
npm install @getruba/sdk
```

The package supports both ES modules and CommonJS.

## Create a client

```ts
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env.RUBA_ACCESS_TOKEN ?? "",
});

const organizations = await ruba.organizations.listOrganizations({});

for await (const page of organizations) {
  console.log(page);
}
```

Use `https://sandbox-api.getruba.com` while testing and `https://api.getruba.com` in production. Keep access tokens on the server and never expose them in browser code.

## Verify webhooks

```ts
import { validateEvent } from "@getruba/sdk/webhooks";

const event = validateEvent(rawBody, headers, process.env.RUBA_WEBHOOK_SECRET ?? "");
```

Webhook verification requires the unmodified request body.

## Resources

- [Ruba documentation](https://docs.getruba.com)
- [API reference](https://docs.getruba.com/api-reference/introduction)
- [Report an SDK issue](https://github.com/Rubadot/ruba-js/issues)

## License

MIT
