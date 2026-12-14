import { searchDeals, renewalWarnings, catalogState } from "../deals-data.js";
export function registerActions(actions) {
  actions.register({ name:"get_deal_state", effect:"read",
    description:"Catalog size, categories, freshness date and policy.",
    inputSchema:{type:"object",properties:{},additionalProperties:false}, execute:()=>catalogState([]) });
  actions.register({ name:"search_deals", effect:"read",
    description:"Search the shared deals catalog. For student questions pass eligibility student.",
    inputSchema:{type:"object",additionalProperties:false,properties:{query:{type:"string"},category:{type:"string"},eligibility:{type:"string"},limit:{type:"integer",minimum:1,maximum:10}}},
    execute:args=>searchDeals(args||{}) });
  actions.register({ name:"renewal_warnings", effect:"read",
    description:"Renewal-price traps, optionally filtered by deal ids.",
    inputSchema:{type:"object",additionalProperties:false,properties:{ids:{type:"array",items:{type:"string"}}}},
    execute:args=>renewalWarnings((args&&args.ids)||[]) });
}
