const API = "https://vousucfboetqtppjywlg.supabase.co/rest/v1/rpc/";
const KEY = "sb_publishable_mOLSxtGicEchOdWIdPL6BA_aaybClra";
async function rpc(fn, body) {
  const r = await fetch(API + fn, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const t = await r.text();
  const d = t ? JSON.parse(t) : null;
  if (!r.ok) throw new Error((d && d.message) || "Something went wrong");
  return d;
}
