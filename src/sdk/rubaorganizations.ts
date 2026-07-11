import { customerPortalOrganizationsGet } from "../funcs/customerPortalOrganizationsGet.js";
import { ClientSDK, RequestOptions } from "../lib/sdks.js";
import { CustomerOrganizationData } from "../models/components/customerorganizationdata.js";
import { CustomerPortalOrganizationsGetRequest } from "../models/operations/customerportalorganizationsget.js";
import { unwrapAsync } from "../types/fp.js";

export class RubaOrganizations extends ClientSDK {
  /**
   * Get Organization
   *
   * @remarks
   * Get a customer portal's organization by slug.
   */
  async get(
    request: CustomerPortalOrganizationsGetRequest,
    options?: RequestOptions,
  ): Promise<CustomerOrganizationData> {
    return unwrapAsync(customerPortalOrganizationsGet(
      this,
      request,
      options,
    ));
  }
}
