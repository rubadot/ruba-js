import { ClientSDK } from "../lib/sdks.js";
import { CustomerSession } from "./customersession.js";
import { Downloadables } from "./downloadables.js";
import { RubaBenefitGrants } from "./rubabenefitgrants.js";
import { RubaCustomerMeters } from "./rubacustomermeters.js";
import { RubaCustomers } from "./rubacustomers.js";
import { RubaLicenseKeys } from "./rubalicensekeys.js";
import { RubaMembers } from "./rubamembers.js";
import { RubaOrders } from "./rubaorders.js";
import { RubaOrganizations } from "./rubaorganizations.js";
import { RubaSubscriptions } from "./rubasubscriptions.js";
import { Seats } from "./seats.js";
import { Wallets } from "./wallets.js";

export class CustomerPortal extends ClientSDK {
  private _benefitGrants?: RubaBenefitGrants;
  get benefitGrants(): RubaBenefitGrants {
    return (this._benefitGrants ??= new RubaBenefitGrants(this._options));
  }

  private _customers?: RubaCustomers;
  get customers(): RubaCustomers {
    return (this._customers ??= new RubaCustomers(this._options));
  }

  private _customerMeters?: RubaCustomerMeters;
  get customerMeters(): RubaCustomerMeters {
    return (this._customerMeters ??= new RubaCustomerMeters(this._options));
  }

  private _seats?: Seats;
  get seats(): Seats {
    return (this._seats ??= new Seats(this._options));
  }

  private _customerSession?: CustomerSession;
  get customerSession(): CustomerSession {
    return (this._customerSession ??= new CustomerSession(this._options));
  }

  private _downloadables?: Downloadables;
  get downloadables(): Downloadables {
    return (this._downloadables ??= new Downloadables(this._options));
  }

  private _licenseKeys?: RubaLicenseKeys;
  get licenseKeys(): RubaLicenseKeys {
    return (this._licenseKeys ??= new RubaLicenseKeys(this._options));
  }

  private _members?: RubaMembers;
  get members(): RubaMembers {
    return (this._members ??= new RubaMembers(this._options));
  }

  private _orders?: RubaOrders;
  get orders(): RubaOrders {
    return (this._orders ??= new RubaOrders(this._options));
  }

  private _organizations?: RubaOrganizations;
  get organizations(): RubaOrganizations {
    return (this._organizations ??= new RubaOrganizations(this._options));
  }

  private _subscriptions?: RubaSubscriptions;
  get subscriptions(): RubaSubscriptions {
    return (this._subscriptions ??= new RubaSubscriptions(this._options));
  }

  private _wallets?: Wallets;
  get wallets(): Wallets {
    return (this._wallets ??= new Wallets(this._options));
  }
}
