# LicenseKeys

## Overview

### Available Operations

* [list](#list) - List License Keys
* [get](#get) - Get License Key
* [update](#update) - Update License Key
* [getActivation](#getactivation) - Get Activation
* [validate](#validate) - Validate License Key
* [activate](#activate) - Activate License Key
* [deactivate](#deactivate) - Deactivate License Key

## list

Get license keys connected to the given organization & filters.

**Scopes**: `license_keys:read` `license_keys:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="license_keys:list" method="get" path="/v1/license-keys/" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.licenseKeys.list({
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { licenseKeysList } from "@getruba/sdk/funcs/licenseKeysList.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await licenseKeysList(ruba, {
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("licenseKeysList failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.LicenseKeysListRequest](../../models/operations/licensekeyslistrequest.md)                                                                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.LicenseKeysListResponse](../../models/operations/licensekeyslistresponse.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.Unauthorized        | 401                        | application/json           |
| errors.ResourceNotFound    | 404                        | application/json           |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## get

Get a license key.

**Scopes**: `license_keys:read` `license_keys:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="license_keys:get" method="get" path="/v1/license-keys/{id}" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.licenseKeys.get({
    id: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { licenseKeysGet } from "@getruba/sdk/funcs/licenseKeysGet.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await licenseKeysGet(ruba, {
    id: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("licenseKeysGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.LicenseKeysGetRequest](../../models/operations/licensekeysgetrequest.md)                                                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.LicenseKeyWithActivations](../../models/components/licensekeywithactivations.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.Unauthorized        | 401                        | application/json           |
| errors.ResourceNotFound    | 404                        | application/json           |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## update

Update a license key.

**Scopes**: `license_keys:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="license_keys:update" method="patch" path="/v1/license-keys/{id}" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.licenseKeys.update({
    id: "<value>",
    licenseKeyUpdate: {},
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { licenseKeysUpdate } from "@getruba/sdk/funcs/licenseKeysUpdate.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await licenseKeysUpdate(ruba, {
    id: "<value>",
    licenseKeyUpdate: {},
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("licenseKeysUpdate failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.LicenseKeysUpdateRequest](../../models/operations/licensekeysupdaterequest.md)                                                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.LicenseKeyRead](../../models/components/licensekeyread.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.Unauthorized        | 401                        | application/json           |
| errors.ResourceNotFound    | 404                        | application/json           |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## getActivation

Get a license key activation.

**Scopes**: `license_keys:read` `license_keys:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="license_keys:get_activation" method="get" path="/v1/license-keys/{id}/activations/{activation_id}" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.licenseKeys.getActivation({
    id: "<value>",
    activationId: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { licenseKeysGetActivation } from "@getruba/sdk/funcs/licenseKeysGetActivation.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await licenseKeysGetActivation(ruba, {
    id: "<value>",
    activationId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("licenseKeysGetActivation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.LicenseKeysGetActivationRequest](../../models/operations/licensekeysgetactivationrequest.md)                                                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.LicenseKeyActivationRead](../../models/components/licensekeyactivationread.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.Unauthorized        | 401                        | application/json           |
| errors.ResourceNotFound    | 404                        | application/json           |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## validate

Validate a license key.

**Scopes**: `license_keys:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="license_keys:validate" method="post" path="/v1/license-keys/validate" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.licenseKeys.validate({
    key: "<key>",
    organizationId: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { licenseKeysValidate } from "@getruba/sdk/funcs/licenseKeysValidate.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await licenseKeysValidate(ruba, {
    key: "<key>",
    organizationId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("licenseKeysValidate failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.LicenseKeyValidate](../../models/components/licensekeyvalidate.md)                                                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.ValidatedLicenseKey](../../models/components/validatedlicensekey.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.ResourceNotFound    | 404                        | application/json           |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## activate

Activate a license key instance.

**Scopes**: `license_keys:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="license_keys:activate" method="post" path="/v1/license-keys/activate" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.licenseKeys.activate({
    key: "<key>",
    organizationId: "<value>",
    label: "<value>",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { licenseKeysActivate } from "@getruba/sdk/funcs/licenseKeysActivate.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await licenseKeysActivate(ruba, {
    key: "<key>",
    organizationId: "<value>",
    label: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("licenseKeysActivate failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.LicenseKeyActivate](../../models/components/licensekeyactivate.md)                                                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.LicenseKeyActivationRead](../../models/components/licensekeyactivationread.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.NotPermitted        | 403                        | application/json           |
| errors.ResourceNotFound    | 404                        | application/json           |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## deactivate

Deactivate a license key instance.

**Scopes**: `license_keys:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="license_keys:deactivate" method="post" path="/v1/license-keys/deactivate" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  await ruba.licenseKeys.deactivate({
    key: "<key>",
    organizationId: "<value>",
    activationId: "<value>",
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { licenseKeysDeactivate } from "@getruba/sdk/funcs/licenseKeysDeactivate.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await licenseKeysDeactivate(ruba, {
    key: "<key>",
    organizationId: "<value>",
    activationId: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;

  } else {
    console.log("licenseKeysDeactivate failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.LicenseKeyDeactivate](../../models/components/licensekeydeactivate.md)                                                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<void\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.ResourceNotFound    | 404                        | application/json           |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |