// Reads shared with other agent sites that call this network. The catalog is public
// page content, so callerOrigins is "*" for these reads. No writes are shared:
// a visitor's shortlist lives only on this site's page.
import { searchDeals, renewalWarnings, catalogState } from "../../deals-data.js";

class BridgeActions {
  static registerActions(actions) {
    actions.register({ name:"search_deals", effect:"read", availability:"bridge", callerOrigins:["*"],
      description:"Search Deal Hunter's curated catalog of discounts and free tiers for internet services. Returns offers with renewal price, eligibility, vendor URL and renewal trap. Changes nothing.",
      inputSchema:{type:"object",additionalProperties:false,properties:{
        query:{type:"string"},category:{type:"string"},eligibility:{type:"string"},
        limit:{type:"integer",minimum:1,maximum:10}}},
      execute:args=>searchDeals(args||{}) });
    actions.register({ name:"renewal_warnings", effect:"read", availability:"bridge", callerOrigins:["*"],
      description:"Renewal-price traps for catalog deals, optionally filtered by deal ids.",
      inputSchema:{type:"object",additionalProperties:false,properties:{
        ids:{type:"array",items:{type:"string"}}}},
      execute:args=>renewalWarnings((args&&args.ids)||[]) });
    actions.register({ name:"get_deal_state", effect:"read", availability:"bridge", callerOrigins:["*"],
      description:"Catalog size, categories, freshness date and policy. No visitor data.",
      inputSchema:{type:"object",properties:{},additionalProperties:false},
      execute:()=>catalogState([]) });
  }
}
export const registerActions = BridgeActions.registerActions;
