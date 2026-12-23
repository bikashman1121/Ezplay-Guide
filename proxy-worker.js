const ORIGIN = "https://broad-flower-a940.bikash-man1121.workers.dev";
const CSS = `
.zx{position:relative}
.zx-card{position:absolute;inset:auto 0 0 0;display:none;gap:8px;padding:8px;pointer-events:none;align-items:flex-end;flex-wrap:wrap}
.zx-card.on{display:flex}
.zx-ps{flex:1 1 150px;background:#16264fee;border:1px solid #2c4585;border-radius:10px;padding:8px;color:#c9d6f5;font:12px/1.3 Outfit,system-ui,sans-serif}
.zx-ps b{display:block;color:#9fdcff;font-weight:500;margin-bottom:4px;font-size:11px}
.zx-ps i{display:block;font-style:normal;padding:3px 6px}
.zx-ps i.h{background:#00B7FF;color:#fff;border-radius:4px}
.zx-ps u{display:block;text-decoration:none;margin-top:5px;border:1px solid #FF7A1A;color:#fff;border-radius:4px;text-align:center;padding:3px}
.zx-note{flex:1 1 150px;background:#fff;border-left:5px solid #FF7A1A;border-radius:10px;padding:8px 10px;color:#0B1E4B;font:12px/1.4 Outfit,system-ui,sans-serif}
.zx-note h4{margin:0 0 3px;font-size:14px;display:flex;gap:6px;align-items:center}
.zx-note h4 s{text-decoration:none;background:#FF7A1A;color:#fff;border-radius:50%;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:12px}
.zx-bar{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.zx-bar button,.zx-spd button{font:500 15px Outfit,system-ui,sans-serif;padding:12px 6px;border-radius:12px;border:2px solid #0B1E4B;background:#fff;color:#0B1E4B;cursor:pointer}
.zx-spd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}
.zx-spd button.on{background:#00B7FF;border-color:#00B7FF;color:#fff}
.zx-share{width:100%;margin-top:8px;font:500 15px Outfit,system-ui,sans-serif;padding:13px;border-radius:12px;border:0;background:#25D366;color:#fff;cursor:pointer}
.zx-lab{font:500 12px Outfit,system-ui,sans-serif;margin-top:8px;color:#5b6b8f}
.zx-test{position:fixed;top:0;left:0;right:0;background:#FF7A1A;color:#fff;text-align:center;font:500 12px system-ui;padding:3px;z-index:99}
@media(prefers-color-scheme:dark){.zx-bar button,.zx-spd button{background:#0f1b3a;color:#fff;border-color:#2c4585}}
`;
const JS = `(function(){

var CFG={vp:{card:[49,62],url:'/ps5-primary/',name:'PS5 Primary'},vs:{card:null,url:'/ps5-secondary/',name:'PS5 Secondary'}};
Object.keys(CFG).forEach(function(id){
 var v=document.getElementById(id);if(!v)return;var c=CFG[id];var p=v.parentNode;p.classList.add('zx');
 var card=null;
 if(c.card){card=document.createElement('div');card.className='zx-card';
  card.innerHTML='<div class="zx-ps"><b>Settings &gt; Users and Accounts</b><i>Account</i><i>Privacy</i><i>Other</i><i class="h">Console Sharing and Offline Play</i><u>Enable</u></div><div class="zx-note"><h4><s>6</s>Find the setting</h4>If it does not ask, go to Settings &gt; Users and Accounts &gt; Other &gt; Console Sharing and Offline Play. Do this on the PS5 you will play on.</div>';
  p.appendChild(card);
  v.addEventListener('timeupdate',function(){var s=v.currentTime;card.classList.toggle('on',s>=c.card[0]&&s<c.card[1])});}
 var w=document.createElement('div');
 w.innerHTML='<div class="zx-bar"><button data-k="b">&#9194; Back 10s</button><button data-k="f">Forward 10s &#9193;</button></div><div class="zx-lab">Speed</div><div class="zx-spd"><button data-s="1" class="on">1x</button><button data-s="1.25">1.25x</button><button data-s="1.5">1.5x</button><button data-s="2">2x</button></div><button class="zx-share">Share on WhatsApp</button>';
 p.parentNode.insertBefore(w,p.nextSibling);
 w.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.k==='b')v.currentTime=Math.max(0,v.currentTime-10);
  else if(b.dataset.k==='f')v.currentTime=Math.min(v.duration||1e9,v.currentTime+10);
  else if(b.dataset.s){v.playbackRate=parseFloat(b.dataset.s);w.querySelectorAll('.zx-spd button').forEach(function(x){x.classList.toggle('on',x===b)})}
  else if(b.classList.contains('zx-share')){window.open('https://wa.me/?text='+encodeURIComponent(c.name+' setup video from EZPlay: https://guide.ezplayofficial.com'+c.url),'_blank')}});
 v.addEventListener('play',function(){var on=w.querySelector('.zx-spd .on');if(on)v.playbackRate=parseFloat(on.dataset.s)});
});
})();`;
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    const r = await env.ORIGIN.fetch(new Request("https://guide.ezplayofficial.com" + u.pathname + u.search, { headers: { accept: req.headers.get("accept") || "*/*", range: req.headers.get("range") || "" } }));
    const ct = r.headers.get("content-type") || "";
    if (!ct.includes("text/html")) return r;
    const h = new Headers(r.headers);  h.delete("content-length");
    return new HTMLRewriter()
      .on("head", { element(e) { e.append("<style>" + CSS + "</style>", { html: true }); } })
      .on("body", { element(e) { e.append("<script>" + JS + "<\/script>", { html: true }); } })
      .transform(new Response(r.body, { status: r.status, headers: h }));
  },
};
