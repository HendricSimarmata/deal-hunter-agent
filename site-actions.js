// Registers Deal Hunter operations with the agent runtime (website_* tools).
import { App } from "./app.js";

const idsSchema = { type:"array", items:{ type:"string", enum: App.page.catalogIds() },
  description:"Deal ids from website_search_deals results." };

class SiteActions {
  static registerActions(actions) {
    actions.register({ name:"get_deal_state", effect:"read",
      description:"Read the catalog size, categories, freshness date, catalog policy and the visitor's current shortlist with its version. Call before answering about the catalog or shortlist, and again in each turn that needs it.",
      inputSchema:{type:"object",properties:{},additionalProperties:false},
      execute:()=>App.page.getState() });
    actions.register({ name:"search_deals", effect:"read",
      description:"Search the curated deals catalog by keywords, category (AI, Student, NGO, Cloud, Hosting, Database, DevTools, Security, SaaS, Startup) or eligibility. Returns offers with renewal price, eligibility, expiry kind, vendor URL and renewal trap. Call this before recommending any deal; never invent offers.",
      inputSchema:{type:"object",additionalProperties:false,properties:{
        query:{type:"string",description:"Keywords, e.g. 'free AI API' or 'student cloud credits'."},
        category:{type:"string",description:"Optional category filter."},
        eligibility:{type:"string",description:"Optional eligibility keyword, e.g. student, nonprofit, startup."},
        limit:{type:"integer",minimum:1,maximum:10,description:"Max deals to return."}}},
      execute:args=>App.page.searchDeals(args) });
    actions.register({ name:"compare_deals", effect:"read",
      description:"Compare specific deals by id side by side, including renewal prices and traps. Use ids from website_search_deals.",
      inputSchema:{type:"object",additionalProperties:false,required:["ids"],properties:{ids:idsSchema}},
      execute:args=>App.page.compareDeals(args) });
    actions.register({ name:"renewal_warnings", effect:"read",
      description:"List renewal-price traps. With no ids, covers the whole catalog; with ids, only those deals. Call when the visitor asks about catches, renewal or what happens after free.",
      inputSchema:{type:"object",additionalProperties:false,properties:{ids:idsSchema}},
      execute:args=>App.page.renewalWarnings(args) });
    actions.register({ name:"expiring_soon", effect:"read",
      description:"Explain which offers are time-boxed trial credits. The catalog holds evergreen free tiers and standing programs, not seasonal sales, so answer honestly from this result.",
      inputSchema:{type:"object",properties:{},additionalProperties:false},
      execute:()=>App.page.expiringSoon() });
    actions.register({ name:"save_shortlist", effect:"write",
      description:"Call it only when the visitor asks to save or shortlist deals. Adds deal ids to the visitor's shortlist in their browser, keeping existing items. Reversible on the page.",
      inputSchema:{type:"object",additionalProperties:false,required:["ids"],properties:{ids:idsSchema}},
      execute:args=>App.page.saveShortlist(args) });
    actions.register({ name:"clear_shortlist", effect:"irreversible",
      description:"Clear the visitor's whole shortlist. In the turn you call it, first call website_get_deal_state and pass its version as expectedVersion. The browser asks the visitor to confirm. Cannot be undone.",
      inputSchema:{type:"object",additionalProperties:false,required:["expectedVersion"],properties:{
        expectedVersion:{type:"integer",minimum:0,description:"Latest shortlist version from website_get_deal_state in this turn."}}},
      execute:args=>App.page.clearShortlist(args) });
  }
}
export const registerActions = SiteActions.registerActions;
