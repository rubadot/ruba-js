# Metrics

## Overview

### Available Operations

* [get](#get) - Get Metrics
* [export](#export) - Export Metrics
* [limits](#limits) - Get Metrics Limits
* [listDashboards](#listdashboards) - List Metric Dashboards
* [createDashboard](#createdashboard) - Create Metric Dashboard
* [getDashboard](#getdashboard) - Get Metric Dashboard
* [deleteDashboard](#deletedashboard) - Delete Metric Dashboard
* [updateDashboard](#updatedashboard) - Update Metric Dashboard

## get

Get metrics about your orders and subscriptions.

Currency values are output in cents.

**Scopes**: `metrics:read`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:get" method="get" path="/v1/metrics/" -->
```typescript
import { Ruba } from "@getruba/sdk";
import { RFCDate } from "@getruba/sdk/types/rfcdate.js";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.metrics.get({
    startDate: new RFCDate("2025-03-14"),
    endDate: new RFCDate("2025-03-18"),
    interval: "hour",
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { metricsGet } from "@getruba/sdk/funcs/metricsGet.js";
import { RFCDate } from "@getruba/sdk/types/rfcdate.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsGet(ruba, {
    startDate: new RFCDate("2025-03-14"),
    endDate: new RFCDate("2025-03-18"),
    interval: "hour",
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("metricsGet failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.MetricsGetRequest](../../models/operations/metricsgetrequest.md)                                                                                                   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.MetricsResponse](../../models/components/metricsresponse.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## export

Export metrics as a CSV file.

**Scopes**: `metrics:read`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:export" method="get" path="/v1/metrics/export" -->
```typescript
import { Ruba } from "@getruba/sdk";
import { RFCDate } from "@getruba/sdk/types/rfcdate.js";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.metrics.export({
    startDate: new RFCDate("2026-07-17"),
    endDate: new RFCDate("2024-05-06"),
    interval: "year",
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { metricsExport } from "@getruba/sdk/funcs/metricsExport.js";
import { RFCDate } from "@getruba/sdk/types/rfcdate.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsExport(ruba, {
    startDate: new RFCDate("2026-07-17"),
    endDate: new RFCDate("2024-05-06"),
    interval: "year",
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("metricsExport failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.MetricsExportRequest](../../models/operations/metricsexportrequest.md)                                                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.MetricsExportResponse](../../models/operations/metricsexportresponse.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## limits

Get the interval limits for the metrics endpoint.

**Scopes**: `metrics:read`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:limits" method="get" path="/v1/metrics/limits" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.metrics.limits();

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { metricsLimits } from "@getruba/sdk/funcs/metricsLimits.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsLimits(ruba);
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("metricsLimits failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.MetricsLimits](../../models/components/metricslimits.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| errors.SDKError | 4XX, 5XX        | \*/\*           |

## listDashboards

List user-defined metric dashboards.

**Scopes**: `metrics:read`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:list_dashboards" method="get" path="/v1/metrics/dashboards" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.metrics.listDashboards({
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { metricsListDashboards } from "@getruba/sdk/funcs/metricsListDashboards.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsListDashboards(ruba, {
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("metricsListDashboards failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.MetricsListDashboardsRequest](../../models/operations/metricslistdashboardsrequest.md)                                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.MetricDashboardSchema[]](../../models/.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## createDashboard

Create a user-defined metric dashboard.

**Scopes**: `metrics:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:create_dashboard" method="post" path="/v1/metrics/dashboards" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.metrics.createDashboard({
    name: "<value>",
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { metricsCreateDashboard } from "@getruba/sdk/funcs/metricsCreateDashboard.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsCreateDashboard(ruba, {
    name: "<value>",
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("metricsCreateDashboard failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.MetricDashboardCreate](../../models/components/metricdashboardcreate.md)                                                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.MetricDashboardSchema](../../models/components/metricdashboardschema.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## getDashboard

Get a user-defined metric dashboard by ID.

**Scopes**: `metrics:read`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:get_dashboard" method="get" path="/v1/metrics/dashboards/{id}" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.metrics.getDashboard({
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
import { metricsGetDashboard } from "@getruba/sdk/funcs/metricsGetDashboard.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsGetDashboard(ruba, {
    id: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("metricsGetDashboard failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.MetricsGetDashboardRequest](../../models/operations/metricsgetdashboardrequest.md)                                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.MetricDashboardSchema](../../models/components/metricdashboardschema.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## deleteDashboard

Delete a user-defined metric dashboard.

**Scopes**: `metrics:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:delete_dashboard" method="delete" path="/v1/metrics/dashboards/{id}" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  await ruba.metrics.deleteDashboard({
    id: "<value>",
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { metricsDeleteDashboard } from "@getruba/sdk/funcs/metricsDeleteDashboard.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsDeleteDashboard(ruba, {
    id: "<value>",
  });
  if (res.ok) {
    const { value: result } = res;

  } else {
    console.log("metricsDeleteDashboard failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.MetricsDeleteDashboardRequest](../../models/operations/metricsdeletedashboardrequest.md)                                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<void\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |

## updateDashboard

Update a user-defined metric dashboard.

**Scopes**: `metrics:write`

### Example Usage

<!-- UsageSnippet language="typescript" operationID="metrics:update_dashboard" method="patch" path="/v1/metrics/dashboards/{id}" -->
```typescript
import { Ruba } from "@getruba/sdk";

const ruba = new Ruba({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await ruba.metrics.updateDashboard({
    id: "<value>",
    metricDashboardUpdate: {},
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { RubaCore } from "@getruba/sdk/core.js";
import { metricsUpdateDashboard } from "@getruba/sdk/funcs/metricsUpdateDashboard.js";

// Use `RubaCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const ruba = new RubaCore({
  accessToken: process.env["RUBA_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const res = await metricsUpdateDashboard(ruba, {
    id: "<value>",
    metricDashboardUpdate: {},
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("metricsUpdateDashboard failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.MetricsUpdateDashboardRequest](../../models/operations/metricsupdatedashboardrequest.md)                                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.MetricDashboardSchema](../../models/components/metricdashboardschema.md)\>**

### Errors

| Error Type                 | Status Code                | Content Type               |
| -------------------------- | -------------------------- | -------------------------- |
| errors.HTTPValidationError | 422                        | application/json           |
| errors.SDKError            | 4XX, 5XX                   | \*/\*                      |