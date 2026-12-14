// Deal Hunter catalog + deterministic search logic.
// Shared by the page UI, the instant (no-key) chat, site-actions.js and the bridge.
// Catalog policy: evergreen free tiers and standing student/NGO/startup programs only,
// plus clearly-dated trial credits. No seasonal sales: they expire before judging.
// Every entry carries the date it was last checked; offers change, so the UI always
// tells visitors to confirm on the vendor page before signing up.
export const CATALOG_CHECKED = "2026-12-14";

// [id, name, category, offer, regular/renewal price, eligibility, expiry, url, renewal trap, tags]
const ROWS = [
["gemini-api","Google Gemini API (AI Studio)","AI","Free tier: free input/output tokens on Flash and Flash-Lite models, no card","Pay-as-you-go after free tier","Anyone with a Google account","Evergreen free tier","https://ai.google.dev/pricing","Free-tier prompts may be used to improve Google products; per-project daily caps apply","ai llm api free gemini google"],
["groq","Groq Free Plan","AI","Free hosted open models (gpt-oss, Qwen, Whisper), e.g. 1,000 requests/day on gpt-oss-120b","Paid Developer plan for higher limits","Anyone, no card","Evergreen free tier","https://console.groq.com/docs/rate-limits","Low tokens-per-minute on big models; limits are per model","ai llm api free fast whisper"],
["openrouter","OpenRouter :free Models","AI","20+ free models behind one OpenAI-compatible key, 50 requests/day","1,000 free requests/day after a one-time $10 credit purchase","Anyone, no card","Evergreen free tier","https://openrouter.ai/models","Failed attempts count toward the daily cap; free model lineup rotates","ai llm api free router models"],
["cloudflare-workers-ai","Cloudflare Workers AI","AI","10,000 neurons/day free on any Workers plan","$0.011 per 1,000 neurons above the free amount on Workers Paid","Cloudflare account","Evergreen free tier","https://developers.cloudflare.com/workers-ai/platform/pricing/","Neuron cost varies a lot by model; check per-model pricing before scaling","ai llm api free cloudflare edge"],
["elevenlabs-free","ElevenLabs Free Plan","AI","Free monthly credits for text-to-speech and voice tools","Creator plan from about $22/month after free credits","Anyone","Evergreen free tier","https://elevenlabs.io/pricing","Free plan requires attribution and has no commercial license","ai voice tts audio free"],
["huggingface","Hugging Face","AI","Free account: model hub, Spaces hosting, datasets","PRO $9/month adds $2/month inference credits","Anyone","Evergreen free tier","https://huggingface.co/pricing","Free accounts no longer get monthly inference credits (ended Oct 2026)","ai models spaces free ml"],
["github-student","GitHub Student Developer Pack","Student","80+ partner offers: GitHub Pro, JetBrains, Azure $100, Heroku credits, free domain","Free while verified as a student","Verified students","Standing program","https://education.github.com/pack","Copilot Student new sign-ups were paused in 2026; DigitalOcean credit left the pack in Jul 2026","student github pack dev tools free"],
["jetbrains-student","JetBrains Student License","Student","All Products Pack free (WebStorm, IntelliJ, PyCharm...), renewed yearly","All Products Pack about $289/year after graduation","Verified students and teachers","Standing program","https://www.jetbrains.com/community/education/","License ends when student status ends; plan the renewal cliff before graduation","student jetbrains ide webstorm free"],
["azure-students","Microsoft Azure for Students","Student","$100 credit for 12 months plus 25+ free services, no card","Pay-as-you-go after credit","Students 18+ at accredited institutions","Standing program","https://azure.microsoft.com/en-us/free/students","Credit expires after 12 months even if unspent; renewable yearly while enrolled","student azure cloud credit microsoft"],
["heroku-student","Heroku Student Credits","Student","$13/month platform credit for 24 months via GitHub Student Pack","Standard Heroku pricing after credits","Verified students (GitHub Pack)","Standing program","https://www.heroku.com/github-students","Monthly credit does not roll over; dynos bill continuously if left running","student heroku hosting cloud credit"],
["figma-education","Figma Education","Student","Free Professional plan for students and educators","Professional from $15/editor/month","Verified students/educators","Standing program","https://www.figma.com/education/","Verification expires; files stay but plan downgrades","student figma design free education"],
["notion-education","Notion Education","Student","Free Plus plan with school email","Plus about $10/user/month","Students/teachers with school email","Standing program","https://www.notion.com/product/notion-for-education","Needs a school-issued email domain; personal workspaces only","student notion notes free education"],
["google-nonprofit","Google for Nonprofits","NGO","Free Google Workspace for Nonprofits (up to 2,000 users) + Ad Grants up to $10,000/month","Workspace Business Standard $3.50/user/month nonprofit rate","Registered charities in listed countries, verified","Standing program","https://www.google.com/nonprofits/","Religious-instruction orgs and schools are excluded in many countries; Ad Grants has strict usage rules","ngo nonprofit google workspace ads free charity"],
["microsoft-nonprofit","Microsoft for Nonprofits","NGO","Microsoft 365 Business Basic free up to 300 users + $2,000/year Azure grant","Business Premium $5.50/user/month nonprofit rate","Recognized charitable status","Standing program","https://www.microsoft.com/en-us/nonprofits","Free Business Premium grant ended Jul 2025; 85% active-use attestation required","ngo nonprofit microsoft 365 azure free charity"],
["canva-nonprofit","Canva for Nonprofits","NGO","Canva Pro free for one team of up to 50 people","Canva Pro/Teams list pricing after eligibility ends","Registered charitable nonprofits","Standing program","https://www.canva.com/canva-for-nonprofits/","One free team per org; schools, foundations and membership orgs excluded","ngo nonprofit canva design free charity"],
["slack-nonprofit","Slack for Nonprofits","NGO","Free Pro upgrade for workspaces of 250 or fewer members; 85% off larger","Pro list pricing without the program","Eligible nonprofits via TechSoup review","Standing program","https://slack.com/help/articles/204368833-Slack-for-Nonprofits","Eligibility is at Slack's discretion; member count changes your tier","ngo nonprofit slack chat free charity"],
["aws-nonprofit","AWS Nonprofit Credit Program","NGO","Up to $5,000 AWS credit per fiscal year via TechSoup","Standard AWS pricing after credit","501(c)(3) and some other nonprofit types","Standing program","https://aws.amazon.com/government-education/nonprofits/","Credit expires within the fiscal year; US-centric eligibility","ngo nonprofit aws cloud credit charity"],
["salesforce-nonprofit","Salesforce Power of Us","NGO","10 Nonprofit Cloud licenses free","Additional licenses at nonprofit discount","Eligible nonprofits","Standing program","https://www.salesforce.org/power-of-us/","Implementation cost is real even when licenses are free","ngo nonprofit salesforce crm free charity"],
["oracle-always-free","Oracle Cloud Always Free","Cloud","2 AMD micro VMs + Arm allowance (2 OCPU/12 GB), 200 GB storage, 10 TB egress, no end date","Paid shapes beyond the free allowance","Anyone; card usually required for verification","Evergreen free tier","https://www.oracle.com/cloud/free/","Idle VMs can be reclaimed; Arm capacity is scarce in popular regions","cloud vps free oracle server always"],
["gcp-free","Google Cloud Free Tier + Trial","Cloud","$300 trial credit for 90 days; always-free e2-micro VM in 3 US regions","Pay-as-you-go after trial","New Google Cloud customers","Trial credit + evergreen tier","https://cloud.google.com/free","Billing account required; free VM only in us-west1/us-central1/us-east1, egress is tiny","cloud google gcp free vm credit trial"],
["aws-free","AWS Free Plan","Cloud","$100 credit at signup plus up to $100 more from activities, up to 6 months","Paid plan after credits or 6 months","New AWS customers","Trial credit","https://aws.amazon.com/free/","Free plan account closes after 6 months or when credits run out","cloud aws free credit trial amazon"],
["azure-free","Azure Free Account","Cloud","$200 credit for 30 days + 12 months of small VMs + 65+ always-free services","Pay-as-you-go after 30 days","New Azure customers","Trial credit + evergreen tier","https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account","The $200 window is only 30 days; spend it on purpose or lose it","cloud azure free credit trial microsoft"],
["cloudflare-free","Cloudflare Free Plan","Cloud","Free CDN, DNS, SSL, Workers (100k requests/day), Pages hosting","Pro plan from $20/month","Anyone","Evergreen free tier","https://www.cloudflare.com/plans/","Workers free tier has CPU-time limits per request","cloud cdn dns hosting free cloudflare workers pages"],
["vercel-hobby","Vercel Hobby","Hosting","Free hosting for personal projects with generous bandwidth","Pro $20/user/month","Personal, non-commercial projects","Evergreen free tier","https://vercel.com/pricing","Hobby is non-commercial only; team seats push you to Pro","hosting vercel free deploy frontend"],
["netlify-free","Netlify Free","Hosting","Free static hosting, deploys, forms and functions allowance","Pro from $19/user/month","Anyone","Evergreen free tier","https://www.netlify.com/pricing/","Bandwidth overages bill automatically on paid plans","hosting netlify free deploy static"],
["github-pages","GitHub Pages","Hosting","Free static site hosting from a public repo, custom domain + HTTPS","Free; private-repo Pages needs a paid plan","GitHub account","Evergreen free tier","https://pages.github.com/","Public repos only on free plan; soft bandwidth limits apply","hosting github pages free static"],
["supabase-free","Supabase Free","Database","Free Postgres project: 500 MB database, auth, storage, realtime","Pro $25/month per organization","Anyone","Evergreen free tier","https://supabase.com/pricing","Free projects pause after a week of inactivity","database postgres supabase free backend auth"],
["firebase-spark","Firebase Spark Plan","Database","Free Firestore, Auth, Hosting and Functions allowance","Blaze pay-as-you-go after free quotas","Google account","Evergreen free tier","https://firebase.google.com/pricing","Blaze has no hard spending cap by default; set budget alerts","database firebase firestore free google backend"],
["neon-free","Neon Free Tier","Database","Serverless Postgres free tier with branching","Paid plans from about $19/month","Anyone","Evergreen free tier","https://neon.tech/pricing","Compute autosuspends; storage and compute hours are capped","database postgres neon free serverless"],
["mongodb-atlas-free","MongoDB Atlas Free","Database","Free M0 cluster (512 MB) forever","Dedicated clusters from about $57/month","Anyone; students get $50 credit via GitHub Pack","Evergreen free tier","https://www.mongodb.com/pricing","M0 is shared and slow; backups need a paid tier","database mongodb atlas free nosql"],
["render-free","Render Free Tier","Hosting","Free web services and static sites for hobby projects","Paid instances from $7/month","Anyone","Evergreen free tier","https://render.com/pricing","Free web services spin down when idle; first request is slow","hosting render free deploy web service"],
["sentry-free","Sentry Developer Plan","DevTools","Free error tracking for one user with monthly event allowance","Team plan from $26/month","Anyone","Evergreen free tier","https://sentry.io/pricing/","Event quotas are shared; noisy errors burn the month fast","devtools sentry errors monitoring free"],
["posthog-free","PostHog Free Tier","DevTools","Free product analytics with generous monthly event allowance","Usage-based pricing after free allowance","Anyone","Evergreen free tier","https://posthog.com/pricing","Session replay and surveys have separate quotas","devtools analytics posthog free product"],
["tailscale-free","Tailscale Personal","DevTools","Free mesh VPN for personal use, up to 100 devices","Paid plans per user for teams","Personal use","Evergreen free tier","https://tailscale.com/pricing","Personal plan is not for company use","devtools vpn tailscale free network"],
["bitwarden-free","Bitwarden Free","Security","Free password manager with unlimited devices and sync","Premium $10/year","Anyone","Evergreen free tier","https://bitwarden.com/pricing/","Advanced 2FA options and reports need Premium","security password manager bitwarden free"],
["proton-free","Proton Free","Security","Free encrypted email, VPN (limited) and drive storage","Paid plans from about $4/month billed yearly","Anyone","Evergreen free tier","https://proton.me/pricing","Free VPN picks the server for you; storage is small","security proton email vpn free privacy"],
["airtable-free","Airtable Free","SaaS","Free bases with records, views and automations allowance","Team plan from $20/user/month","Anyone; nonprofit discounts exist","Evergreen free tier","https://airtable.com/pricing","Record and attachment caps hit fast on real projects","saas airtable database spreadsheet free"],
["miro-free","Miro Free","SaaS","Free whiteboard with 3 editable boards","Starter from $8/user/month","Anyone; education/nonprofit programs exist","Evergreen free tier","https://miro.com/pricing/","Only 3 editable boards; old boards lock","saas miro whiteboard design free"],
["todoist-free","Todoist Free","SaaS","Free task manager; students/educators get Pro discount","Pro from $4/month billed yearly","Anyone; education discount with school email","Evergreen free tier","https://todoist.com/pricing","Reminders and calendar features need Pro","saas todoist tasks productivity free student"],
["zapier-free","Zapier Free","SaaS","Free automation allowance (limited tasks/month, single-step Zaps)","Professional from about $20/month","Anyone","Evergreen free tier","https://zapier.com/pricing","Multi-step Zaps and premium apps need a paid plan","saas zapier automation free integration"],
["make-free","Make Free","SaaS","Free automation with monthly operations allowance","Core plan from about $9/month","Anyone","Evergreen free tier","https://www.make.com/en/pricing","Operations burn faster than expected on polling scenarios","saas make automation free integration"],
["stripe-atlas-credits","Startup Credit Programs (AWS/Google/Microsoft)","Startup","Cloud credits for startups: AWS Activate, Google for Startups, Microsoft for Startups Founders Hub","Standard cloud pricing after credits","Startups, usually with a website and business email; some need VC/accelerator backing","Standing programs","https://aws.amazon.com/startups/credits","Credits expire (often 1-2 years) and usually cannot stack across programs","startup cloud credits aws google microsoft founders"],
["digitalocean-new","DigitalOcean New Account Credit","Cloud","Small new-account credit (about $5 for 90 days as of late 2026)","Droplets from $4/month","New accounts","Trial credit","https://www.digitalocean.com/pricing","The old $200 GitHub Student credit ended Jul 2026; do not count on it","cloud digitalocean droplet credit trial"],
["namecheap-student","Namecheap Student Domain","Student","Free .me domain for a year plus discounted SSL via GitHub Student Pack","Domain renews at standard price after year one","Verified students (GitHub Pack)","Standing program","https://www.namecheap.com/education/students/","Renewal price is the real price; set a reminder before year two","student domain namecheap free me"],
["datacamp-student","DataCamp Student Offer","Student","3 months full course library via GitHub Student Pack","Subscription pricing after the free months","Verified students (GitHub Pack)","Standing program","https://www.datacamp.com/github-students","Auto-renews into a paid plan if you add a card; cancel in time","student datacamp courses learning free"],
["gitkraken-student","GitKraken Student Plan","Student","Free GitKraken/GitLens for 6 months, then deep student discount","Pro pricing after student status","Verified students (GitHub Pack)","Standing program","https://www.gitkraken.com/github-student-developer-pack","Discount shrinks after the first 6 months","student gitkraken git devtools free"],
["mongodb-student","MongoDB Student Credit","Student","$50 Atlas credit plus Compass and University access via GitHub Pack","Atlas paid tiers after credit","Verified students (GitHub Pack)","Standing program","https://www.mongodb.com/students","One-time credit; clusters keep billing after it runs out","student mongodb atlas database credit"],
["cloud9-jetbrains-perk","Hackathon Participant Perks (example: JetBrains codes)","DevTools","Some hackathons give every registrant tool licenses/credits, e.g. JetBrains All Products + AI Ultimate codes for Cloud9 x JetBrains registrants","Normal license pricing after the perk period","Registered hackathon participants, while supplies last","Time-boxed per event","https://devpost.com/hackathons","Codes arrive by email days later and expire; redeem All Products before AI add-ons","devtools hackathon jetbrains perk free license devpost"],
];

export const DEALS = ROWS.map(([id,name,category,offer,renewal,eligibility,expiry,url,trap,tags]) =>
  ({id,name,category,offer,renewal,eligibility,expiry,url,trap,tags,checked:CATALOG_CHECKED}));

export const CATEGORIES = [...new Set(DEALS.map(d=>d.category))];

const SYNONYMS = {students:"student",school:"student",university:"student",college:"student",
  nonprofit:"ngo",charity:"ngo",foundation:"ngo",llm:"ai",chatbot:"ai",host:"hosting",
  server:"cloud",vps:"cloud",credits:"credit",discounts:"deal",deals:"deal",freebies:"free"};

export function searchDeals({query="",category="",eligibility="",limit=6}={}) {
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
    .map(t=>SYNONYMS[t]||t).filter(t=>!["the","a","for","me","any","show","find","get","what","are","is","in","on","of","to","please"].includes(t));
  const scored = DEALS.map(d=>{
    const hay = `${d.name} ${d.category} ${d.offer} ${d.eligibility} ${d.tags}`.toLowerCase();
    let score = 0;
    for (const t of terms) { if (hay.includes(t)) score += d.tags.includes(t)?3:1; }
    if (category && d.category.toLowerCase()===category.toLowerCase()) score += 5;
    if (eligibility && hay.includes(eligibility.toLowerCase())) score += 5;
    return {d,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
  const picked = (scored.length?scored:DEALS.map(d=>({d,score:0}))).slice(0,limit).map(x=>x.d);
  return {query,category,eligibility,count:picked.length,catalogSize:DEALS.length,checked:CATALOG_CHECKED,deals:picked};
}

export function compareDeals(ids=[]) {
  const found = ids.map(id=>DEALS.find(d=>d.id===id)).filter(Boolean);
  return {count:found.length,deals:found,
    note:"Compare the renewal price and the trap, not just the free headline."};
}

export function renewalWarnings(ids=[]) {
  const pool = ids.length?ids.map(id=>DEALS.find(d=>d.id===id)).filter(Boolean):DEALS;
  return {count:pool.length,checked:CATALOG_CHECKED,
    warnings:pool.map(d=>({id:d.id,name:d.name,renewal:d.renewal,trap:d.trap,expiry:d.expiry}))};
}

export function expiringSoon() {
  // Catalog holds no seasonal sales; the honest answer is which offers are time-boxed.
  const timeBoxed = DEALS.filter(d=>/trial|time-boxed/i.test(d.expiry));
  return {count:timeBoxed.length,checked:CATALOG_CHECKED,deals:timeBoxed,
    note:"This catalog lists evergreen free tiers and standing programs, not seasonal sales. These are the time-boxed trial credits: start them only when you are ready to use them."};
}

export function catalogState(shortlist=[]) {
  return {catalogSize:DEALS.length,categories:CATEGORIES,checked:CATALOG_CHECKED,
    policy:"Evergreen free tiers and standing student/NGO/startup programs; no seasonal sales. Confirm on the vendor page before signing up.",
    shortlist};
}
