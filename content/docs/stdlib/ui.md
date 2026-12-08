---
title: "std/ui"
linkTitle: "ui"
description: "Early: the API may change until decision 0659's stage 1 is done."
toc: true
module: "std/ui"
source: "https://github.com/xo-lang/xo/blob/main/std/ui.xo"
generated: "scripts/sync-content.py from `xo doc std/ui`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`PATH_KEY`](#PATH_KEY)
- const [`NOT_FOUND_ATTR`](#NOT_FOUND_ATTR)
- const [`NOT_FOUND_MARK`](#NOT_FOUND_MARK)
- const [`SERVER_CLIENT`](#SERVER_CLIENT)
- const [`commit_tries`](#commit_tries)
- const [`FIELD_MARK`](#FIELD_MARK)
- const [`forwarded`](#forwarded)
- const [`USER_SCOPE`](#USER_SCOPE)
- const [`RUNTIME_JS`](#RUNTIME_JS)
- const [`ROOM_JS`](#ROOM_JS)
- type [`App`](#App)
  - method [`App.public_user`](#App.public_user)
  - method [`App.with_server`](#App.with_server)
  - method [`App.step`](#App.step)
  - method [`App.confirming`](#App.confirming)
  - method [`App.with_path_view`](#App.with_path_view)
  - method [`App.with_url_view`](#App.with_url_view)
  - method [`App.with_user`](#App.with_user)
  - method [`App.with_user_path_view`](#App.with_user_path_view)
  - method [`App.user_part`](#App.user_part)
  - method [`App.show`](#App.show)
- type [`UserPart`](#UserPart)
- type [`Html`](#Html)
- type [`Attr`](#Attr)
- type [`Envelope`](#Envelope)
- type [`Entry`](#Entry)
- type [`Refusal`](#Refusal)
- type [`Up`](#Up)
- type [`UserUp`](#UserUp)
- type [`UserDown`](#UserDown)
- type [`Snapshot`](#Snapshot)
- type [`Down`](#Down)
- type [`Server`](#Server)
  - method [`Server.model`](#Server.model)
  - method [`Server.version`](#Server.version)
  - method [`Server.applied`](#Server.applied)
  - method [`Server.receive`](#Server.receive)
  - method [`Server.receive_as`](#Server.receive_as)
  - method [`Server.is_forgotten`](#Server.is_forgotten)
  - method [`Server.forget`](#Server.forget)
  - method [`Server.clients`](#Server.clients)
  - method [`Server.apply`](#Server.apply)
  - method [`Server.reply`](#Server.reply)
  - method [`Server.batch`](#Server.batch)
  - method [`Server.compact`](#Server.compact)
  - method [`Server.replay`](#Server.replay)
- type [`Batch`](#Batch)
- type [`Store`](#Store)
- type [`Snap`](#Snap)
- type [`Logged`](#Logged)
- type [`Scope`](#Scope)
  - method [`Scope.load_snapshot`](#Scope.load_snapshot)
  - method [`Scope.catch_up`](#Scope.catch_up)
  - method [`Scope.commit`](#Scope.commit)
  - method [`Scope.commit_all`](#Scope.commit_all)
  - method [`Scope.back`](#Scope.back)
  - method [`Scope.receive`](#Scope.receive)
  - method [`Scope.receive_as`](#Scope.receive_as)
  - method [`Scope.apply`](#Scope.apply)
  - method [`Scope.forget`](#Scope.forget)
  - method [`Scope.reply`](#Scope.reply)
  - method [`Scope.model`](#Scope.model)
  - method [`Scope.version`](#Scope.version)
  - method [`Scope.compact`](#Scope.compact)
  - method [`Scope.fresh`](#Scope.fresh)
- type [`Change`](#Change)
- type [`Objects`](#Objects)
- type [`Bus`](#Bus)
- type [`Replica`](#Replica)
  - method [`Replica.send`](#Replica.send)
  - method [`Replica.model`](#Replica.model)
  - method [`Replica.awaiting`](#Replica.awaiting)
  - method [`Replica.confirmed`](#Replica.confirmed)
  - method [`Replica.version`](#Replica.version)
  - method [`Replica.pending`](#Replica.pending)
  - method [`Replica.outbox`](#Replica.outbox)
  - method [`Replica.receive`](#Replica.receive)
  - method [`Replica.forgotten`](#Replica.forgotten)
  - method [`Replica.renew`](#Replica.renew)
  - method [`Replica.drop_through`](#Replica.drop_through)
- type [`PageState`](#PageState)
- type [`Sync`](#Sync)
- type [`ClientIn`](#ClientIn)
- type [`ClientOut`](#ClientOut)
- type [`Lease`](#Lease)
- type [`Commands`](#Commands)
- type [`Held`](#Held)
- type [`LeaseRec`](#LeaseRec)
- type [`Host`](#Host)
  - method [`Host.slot`](#Host.slot)
  - method [`Host.uslot`](#Host.uslot)
  - method [`Host.held`](#Host.held)
  - method [`Host.shown`](#Host.shown)
  - method [`Host.shaped`](#Host.shaped)
  - method [`Host.digest`](#Host.digest)
  - method [`Host.subscribe`](#Host.subscribe)
  - method [`Host.news`](#Host.news)
  - method [`Host.uwoken`](#Host.uwoken)
  - method [`Host.unsubscribe`](#Host.unsubscribe)
  - method [`Host.live`](#Host.live)
  - method [`Host.apply`](#Host.apply)
  - method [`Host.try_apply`](#Host.try_apply)
  - method [`Host.planned`](#Host.planned)
  - method [`Host.run_commands`](#Host.run_commands)
  - method [`Host.commands_running`](#Host.commands_running)
  - method [`Host.model`](#Host.model)
  - method [`Host.forget`](#Host.forget)
  - method [`Host.version_of`](#Host.version_of)
  - method [`Host.leader`](#Host.leader)
  - method [`Host.try_lease`](#Host.try_lease)
  - method [`Host.take_lease`](#Host.take_lease)
  - method [`Host.read_lease`](#Host.read_lease)
  - method [`Host.poll`](#Host.poll)
  - method [`Host.poll_every`](#Host.poll_every)
  - method [`Host.user_state`](#Host.user_state)
  - method [`Host.user_sync`](#Host.user_sync)
  - method [`Host.write_queued`](#Host.write_queued)
  - method [`Host.scope_for`](#Host.scope_for)
  - method [`Host.mount`](#Host.mount)
  - method [`Host.frame`](#Host.frame)
- type [`Slot`](#Slot)
- type [`Frame`](#Frame)
- type [`Push`](#Push)
- type [`Waiting`](#Waiting)
- type [`Sub`](#Sub)
- type [`RoomEvent`](#RoomEvent)
- type [`Game`](#Game)
- type [`Inbox`](#Inbox)
- type [`RoomOut`](#RoomOut)
- type [`RoomConn`](#RoomConn)
- type [`Room`](#Room)
- type [`RoomUp`](#RoomUp)
- type [`Rooms`](#Rooms)
  - method [`Rooms.stats`](#Rooms.stats)
  - method [`Rooms.tick_of`](#Rooms.tick_of)
  - method [`Rooms.join`](#Rooms.join)
  - method [`Rooms.leave`](#Rooms.leave)
  - method [`Rooms.snapshot`](#Rooms.snapshot)
  - method [`Rooms.run`](#Rooms.run)
  - method [`Rooms.mount`](#Rooms.mount)
- type [`RoomStats`](#RoomStats)
- fn [`split_path`](#split_path)
- fn [`from_client`](#from_client)
- fn [`app`](#app)
- fn [`text`](#text)
- fn [`el`](#el)
- fn [`attr`](#attr)
- fn [`flag`](#flag)
- fn [`not_found`](#not_found)
- fn [`refusal`](#refusal)
- fn [`public_json`](#public_json)
- fn [`on`](#on)
- fn [`on_user`](#on_user)
- fn [`name_ok`](#name_ok)
- fn [`void_tag`](#void_tag)
- fn [`url_attr`](#url_attr)
- fn [`safe_url`](#safe_url)
- fn [`render`](#render)
- fn [`write_html`](#write_html)
- fn [`server`](#server)
- fn [`memory_store`](#memory_store)
- fn [`scope`](#scope)
- fn [`ui_scope`](#ui_scope)
- fn [`dir_store`](#dir_store)
- fn [`sql_store`](#sql_store)
- fn [`sql_create`](#sql_create)
- fn [`sql_top`](#sql_top)
- fn [`sql_msg`](#sql_msg)
- fn [`fs_msg`](#fs_msg)
- fn [`object_store`](#object_store)
- fn [`obj_dir`](#obj_dir)
- fn [`obj_name`](#obj_name)
- fn [`obj_starts`](#obj_starts)
- fn [`note_from`](#note_from)
- fn [`obj_fetch`](#obj_fetch)
- fn [`obj_snap_decode`](#obj_snap_decode)
- fn [`dir_scope`](#dir_scope)
- fn [`dir_name`](#dir_name)
- fn [`dir_batches`](#dir_batches)
- fn [`dir_top`](#dir_top)
- fn [`dir_encode`](#dir_encode)
- fn [`dir_decode`](#dir_decode)
- fn [`local_bus`](#local_bus)
- fn [`local_bus_of`](#local_bus_of)
- fn [`pg_bus`](#pg_bus)
- fn [`pg_pending_put`](#pg_pending_put)
- fn [`pg_notify_batches`](#pg_notify_batches)
- fn [`pg_listen`](#pg_listen)
- fn [`replica`](#replica)
- fn [`page`](#page)
- fn [`field`](#field)
- fn [`predict`](#predict)
- fn [`client_main`](#client_main)
- fn [`serve_runtime`](#serve_runtime)
- fn [`runtime_url`](#runtime_url)
- fn [`plain`](#plain)
- fn [`runtime_stamp`](#runtime_stamp)
- fn [`cache_control`](#cache_control)
- fn [`accepts_gzip`](#accepts_gzip)
- fn [`commands`](#commands)
- fn [`host`](#host)
- fn [`host_with`](#host_with)
- fn [`waker`](#waker)
- fn [`host_core`](#host_core)
- fn [`slot_in`](#slot_in)
- fn [`lease_key`](#lease_key)
- fn [`serve_live`](#serve_live)
- fn [`game`](#game)
- fn [`rooms`](#rooms)
- fn [`room_frame`](#room_frame)
- fn [`room_view`](#room_view)
- fn [`serve_room`](#serve_room)

## Constants

### PATH_KEY {#PATH_KEY}

```xo
pub const PATH_KEY = "xo-path"
```

The query key that carries the page's path under the Host's prefix
for with_path_view (decision 0787); the runtime and the Host add it,
and a view never sees it.

[Source: `std/ui.xo:61`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L61)

### NOT_FOUND_ATTR {#NOT_FOUND_ATTR}

```xo
const NOT_FOUND_ATTR = "data-xo-status"
```

[Source: `std/ui.xo:267`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L267)

### NOT_FOUND_MARK {#NOT_FOUND_MARK}

```xo
const NOT_FOUND_MARK = " data-xo-status=\"404\""
```

[Source: `std/ui.xo:268`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L268)

### SERVER_CLIENT {#SERVER_CLIENT}

```xo
pub const SERVER_CLIENT = "~server"
```

The client id of the Msgs the server applies itself (Server.apply,
Host.apply). The runtime's ids never take it, and a sync naming it is
refused.

[Source: `std/ui.xo:622`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L622)

### commit_tries {#commit_tries}

```xo
const commit_tries = 100
```

[Source: `std/ui.xo:852`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L852)

### FIELD_MARK {#FIELD_MARK}

```xo
const FIELD_MARK = "\u{E000}"
```

[Source: `std/ui.xo:1744`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1744)

### forwarded {#forwarded}

```xo
const forwarded = "X-Xo-Ui-Forwarded"
```

[Source: `std/ui.xo:1998`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1998)

### USER_SCOPE {#USER_SCOPE}

```xo
const USER_SCOPE = "~user/"
```

[Source: `std/ui.xo:2058`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2058)

### RUNTIME_JS {#RUNTIME_JS}

```xo
const RUNTIME_JS = r#"""(function(){
"use strict";
// morph-begin
// The new view is patched into the live one instead of replacing it: a
// node that matches (same tag, and same data-key or id when it has one)
// is kept and updated, so what the view does not describe survives: focus,
// the text of the input being typed in, scroll positions, an open
// <details>, a selection.
function xoKey(n){return n.nodeType===1?(n.getAttribute("data-key")||n.id||null):null;}
function xoSame(x,y){return x.nodeType===y.nodeType&&(x.nodeType!==1||(x.tagName===y.tagName&&xoKey(x)===xoKey(y)));}
function xoPatch(x,y,focus){
  if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;return;}
  var i,at=y.attributes;
  for(i=0;i<at.length;i++){if(x.getAttribute(at[i].name)!==at[i].value)x.setAttribute(at[i].name,at[i].value);}
  var old=[];for(i=0;i<x.attributes.length;i++)old.push(x.attributes[i].name);
  for(i=0;i<old.length;i++){if(!y.hasAttribute(old[i])&&!(x.tagName==="DETAILS"&&old[i]==="open"))x.removeAttribute(old[i]);}
  var t=x.tagName;
  if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"){
    if(x!==focus){
      if(t==="TEXTAREA"){if(x.value!==y.textContent)x.value=y.textContent;}
      else if(t==="INPUT"&&(x.type==="checkbox"||x.type==="radio"))x.checked=y.hasAttribute("checked");
      else if(t==="INPUT"){var v=y.getAttribute("value")||"";if(x.value!==v)x.value=v;}
    }
    if(t==="TEXTAREA")return;
  }
  // an option's live selection follows its selected attribute (0787)
  if(t==="OPTION"&&!(focus&&focus.tagName==="SELECT"&&focus.contains(x)))x.selected=y.hasAttribute("selected");
  xoMorph(x,y,focus);
}
function xoMorph(cur,next,focus){
  var a=cur.firstChild,b=next.firstChild;
  while(b){
    var nb=b.nextSibling,k=xoKey(b),m=a;
    if(k!==null){m=null;for(var x=a;x;x=x.nextSibling){if(xoKey(x)===k){m=x;break;}}if(m&&m!==a)cur.insertBefore(m,a);}
    if(m&&xoSame(m,b)){xoPatch(m,b,focus);a=m.nextSibling;}
    else cur.insertBefore(b,a);
    b=nb;
  }
  while(a){var na=a.nextSibling;cur.removeChild(a);a=na;}
}
// morph-end
var drainers={},mods={};
function boot(){
  var root=document.getElementById("xo-ui");
  // the page's query; with_path_view adds its path under data-xo-base
  // as xo-path (decision 0787), so every sync, frame and render has it
  function pq(){var s=location.search.slice(1),b=root&&root.getAttribute?root.getAttribute("data-xo-base"):null;if(b==null)return s;var p=location.pathname;if(p.indexOf(b)===0)p=p.slice(b.length);if(p.charAt(0)!=="/")p="/"+p;var k="xo-path="+encodeURIComponent(p);return s?k+"&"+s:k;}
  var stEl=document.getElementById("xo-state");
  if(!root||!stEl)return null;
  var url=root.getAttribute("data-xo-sync")||"/_xo/sync";
  var live=root.getAttribute("data-xo-live");
  var ws=null,wsUp=false,backoff=1000,tick=0;
  var st=JSON.parse(stEl.textContent);
  var wasmUrl=root.getAttribute("data-xo-wasm");
  // a query subscription (Host subset): this page holds only its query's
  // part of the model
  var subset=root.hasAttribute("data-xo-subset");
  var build=root.getAttribute("data-xo-build")||"",stale=false;
  function editing(){var a=document.activeElement;return !!(a&&root.contains(a)&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&a.value!=="");}
  var mod=null,full=false,confirmed=st.model;
  var KEY="xo-ui:"+location.pathname+":"+url;
  if(drainers[KEY])drainers[KEY]();
  // stopped: navigated away (no view, listeners or socket; the queue still
  // drains); dead: replaced by a new instance for the same page
  var stopped=false,dead=false,offs=[],iv=0;
  function on(t,n,f,c){t.addEventListener(n,f,c);offs.push(function(){t.removeEventListener(n,f,c);});}
  var NOATTR={setAttribute:function(){},removeAttribute:function(){}};
  function H(){return stopped?NOATTR:document.documentElement;}
  var MARK="";
  // Each tab is its own client: its id lives in sessionStorage (a reload
  // keeps it), its queue in localStorage under KEY|id. A new tab adopts the
  // queue a closed tab left (marked free on pagehide, or not seen for 10
  // minutes), so offline work survives closing the tab. Two tabs never
  // share an id: the server keeps one seq per client.
  function ls(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
  var client=null;
  try{client=sessionStorage.getItem(KEY);}catch(e){}
  if(!client){
    try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(KEY+"|")===0){var e=ls(k);if(e&&e.client&&(e.free||Date.now()-(e.seen||0)>600000)){client=e.client;e.free=false;e.seen=Date.now();localStorage.setItem(k,JSON.stringify(e));break;}}}}catch(e){}
  }
  function newId(){return "c"+Math.random().toString(36).slice(2)+Date.now().toString(36);}
  if(!client)client=newId();
  try{sessionStorage.setItem(KEY,client);}catch(e){}
  var saved=ls(KEY+"|"+client);
  var next=(saved&&saved.next)||1;
  var queue=(saved&&saved.queue)||[];
  var acked=(saved&&saved.acked)||0;
  // the principal's own actions (App.with_user, decision 0672), sent
  // with their own seqs; predict folds them (ClientIn.upending)
  var hasUser=typeof st.user==="string"&&st.user!=="";
  var uconfirmed=hasUser?st.user:null,uver=st.uver||0;
  var unext=(saved&&saved.unext)||1;
  var uqueue=(saved&&saved.uqueue)||[];
  var uacked=(saved&&saved.uacked)||0;
  function waiting(){return queue.length+uqueue.length;}
  // The server forgot this id (Host.forget, Down.forgotten): the tab takes
  // a new id and sends what it still holds again, numbered from 1.
  function renew(){
    var old=client;client=newId();
    try{localStorage.removeItem(KEY+"|"+old);sessionStorage.setItem(KEY,client);}catch(e){}
    var ren={};queue.forEach(function(e,i){ren[e.seq]=i+1;});
    if(typeof resets!=="undefined")resets=resets.filter(function(f){return ren[f.seq]!=null;}).map(function(f){return {seq:ren[f.seq],form:f.form};});
    queue=queue.map(function(e,i){return {seq:i+1,msg:e.msg};});next=queue.length+1;acked=0;
    uqueue=uqueue.map(function(e,i){return {seq:i+1,msg:e.msg};});unext=uqueue.length+1;uacked=0;
    again=true;
  }
  // the digest of the page shown (Sync.seen): a Host with redact answers
  // `same` while this viewer's page did not change
  var dg=root.getAttribute("data-xo-seen")||"";
  var ver=st.ver;
  var last=root.innerHTML;
  var busy=false,again=false,heard=0,uheard=0;
  function save(free){try{localStorage.setItem(KEY+"|"+client,JSON.stringify({client:client,next:next,queue:queue,acked:acked,unext:unext,uqueue:uqueue,uacked:uacked,seen:Date.now(),free:!!free}));}catch(e){}}
  // decision 0787: a submitting form is reset once the server accepts its
  // Msg; a refused one keeps its input, and the reason shows in every
  // [data-xo-reason] element of the view (ui.refusal) until the next
  // accepted Msg
  var resets=[],reason="";
  function showReason(){var h=H();if(reason)h.setAttribute("data-xo-refused-reason",reason);else h.removeAttribute("data-xo-refused-reason");if(!root.querySelectorAll)return;var r=root.querySelectorAll("[data-xo-reason]");for(var i=0;i<r.length;i++){if(r[i].textContent!==reason)r[i].textContent=reason;}}
  function settle(down){
    var bad={},i;var rs=down.refusals||[];
    for(i=0;i<rs.length;i++)bad[rs[i].seq]=rs[i].reason||"refused";
    var keep=[],took=false;
    for(i=0;i<resets.length;i++){var f=resets[i];if(f.seq>acked){keep.push(f);continue;}if(bad[f.seq]!=null)reason=bad[f.seq];else{took=true;if(f.form.reset)f.form.reset();}}
    resets=keep;
    if(rs.length)reason=bad[rs[rs.length-1].seq];else if(took)reason="";
    showReason();
  }
  function mark(){var h=H();if(waiting())h.setAttribute("data-xo-pending","");else h.removeAttribute("data-xo-pending");}
  // Other tabs' queues of this page: a tab killed without pagehide (an iOS
  // app kill, a tab crash) leaves its entry looking live, so no tab adopts
  // it for 10 minutes (task #760). Its unconfirmed Msgs are sent here
  // under its own id: the server applies a (client, seq) once, so this is
  // safe while that tab lives and sends them too. Its entry keeps its seen
  // time, so it is still adopted after 10 minutes.
  var draining={};
  function drainOthers(){
    var ks=[];
    try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(KEY+"|")===0&&k!==KEY+"|"+client)ks.push(k);}}catch(e){return;}
    ks.forEach(function(k){
      var e=ls(k);if(!e||!e.client||draining[k])return;
      var ms=(e.queue||[]).filter(function(m){return m.seq>(e.acked||0);});
      var us=(e.uqueue||[]).filter(function(m){return m.seq>(e.uacked||0);});
      if(!ms.length&&!us.length)return;
      draining[k]=true;
      var up={client:e.client,ver:ver,msgs:ms,seen:"",query:pq()};
      if(us.length)up.user={ver:uver,msgs:us};
      fetch(url+(url.indexOf("?")<0?"?":"&")+"thin=1",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(up),credentials:"same-origin"})
      .then(function(r){if(r.status===403){try{localStorage.removeItem(k);}catch(x){}return null;}return r.ok?r.json():null;})
      .then(function(s){
        if(!s||!s.down)return;
        // read again: its own tab may have written since
        var c=ls(k);if(!c)return;
        if(s.down.acked>(c.acked||0))c.acked=s.down.acked;
        if(s.user&&s.user.acked>(c.uacked||0))c.uacked=s.user.acked;
        c.queue=(c.queue||[]).filter(function(m){return m.seq>(c.acked||0);});
        c.uqueue=(c.uqueue||[]).filter(function(m){return m.seq>(c.uacked||0);});
        try{localStorage.setItem(k,JSON.stringify(c));}catch(x){}
        if(!stopped)sync();
      })
      .catch(function(){})
      .then(function(){delete draining[k];});
    });
  }
  // The last state the server confirmed, kept for a cold start from an
  // older copy of the page with no network (decision 0752's shell, a
  // browser's cached page; task #761): its version, model, the
  // principal's state and the server's view ("" when the wasm client
  // renders). One per page and query, shared by tabs (the newest wins),
  // used only by the same build; dropped on 401 and 403.
  var CKEY=KEY+"#confirmed:"+pq();
  function keep(html){
    var o=ls(CKEY);
    if(o&&o.build===build&&(o.ver>ver||(o.ver===ver&&(o.uver||0)>uver)))return;
    if(!html&&o&&o.build===build&&o.ver===ver)html=o.html||"";
    try{localStorage.setItem(CKEY,JSON.stringify({build:build,ver:ver,model:confirmed,uver:uver,user:uconfirmed,html:html}));}catch(e){}
  }
  var restored=false;
  function restore(){
    var o=ls(CKEY);
    if(!o||o.build!==build||!(o.ver>ver||(o.ver===ver&&(o.uver||0)>uver)))return;
    ver=o.ver;confirmed=o.model;dg="";
    if(hasUser&&o.user!=null){uconfirmed=o.user;uver=o.uver||0;}
    restored=true;
    if(o.html)show(o.html);
  }
  function fill(v,get){
    if(typeof v==="string"&&v.charAt(0)===MARK){var x=get(v.slice(1));return x==null?"":String(x);}
    if(Array.isArray(v))return v.map(function(e){return fill(e,get);});
    if(v&&typeof v==="object"){var o={};for(var k in v)if(Object.prototype.hasOwnProperty.call(v,k))o[k]=fill(v[k],get);return o;}
    return v;
  }
  function run(input){
    var enc=new TextEncoder(),inb=enc.encode(input),pos=0,out=[],mem;
    var dv=function(){return new DataView(mem.buffer);},u8=function(){return new Uint8Array(mem.buffer);};
    function Exit(c){this.code=c;}
    var w={
      fd_read:function(fd,iovs,n,nr){if(fd!==0)return 8;var t=0,v=dv();for(var i=0;i<n;i++){var p=v.getUint32(iovs+i*8,true),l=v.getUint32(iovs+i*8+4,true),k=Math.min(l,inb.length-pos);u8().set(inb.subarray(pos,pos+k),p);pos+=k;t+=k;if(k<l)break;}v.setUint32(nr,t,true);return 0;},
      fd_write:function(fd,iovs,n,nw){var t=0,v=dv();for(var i=0;i<n;i++){var p=v.getUint32(iovs+i*8,true),l=v.getUint32(iovs+i*8+4,true);if(fd===1)out.push(u8().slice(p,p+l));t+=l;}v.setUint32(nw,t,true);return 0;},
      proc_exit:function(c){throw new Exit(c);},
      args_sizes_get:function(a,b){dv().setUint32(a,0,true);dv().setUint32(b,0,true);return 0;},
      args_get:function(){return 0;},
      environ_sizes_get:function(a,b){dv().setUint32(a,0,true);dv().setUint32(b,0,true);return 0;},
      environ_get:function(){return 0;},
      clock_time_get:function(id,pr,p){dv().setBigUint64(p,BigInt(Math.round(performance.now()*1e6)),true);return 0;},
      random_get:function(p,l){crypto.getRandomValues(u8().subarray(p,p+l));return 0;}
    };
    var imp={wasi_snapshot_preview1:new Proxy(w,{get:function(o,k){return o[k]||function(){return 52;};}})};
    var inst=new WebAssembly.Instance(mod,imp);mem=inst.exports.memory;var code=0;
    try{inst.exports._start();}catch(e){if(e instanceof Exit)code=e.code;else throw e;}
    if(code!==0)throw new Error("xo-ui client exit "+code);
    var len=0;out.forEach(function(b){len+=b.length;});var all=new Uint8Array(len),o=0;out.forEach(function(b){all.set(b,o);o+=b.length;});
    return new TextDecoder().decode(all);
  }
  // a replace between pointerdown and pointerup removes the element under
  // the pointer, so its click never fires: hold it until the click is done
  // (at most a second: a pointerup outside the window may never arrive).
  // A page script that moves the view itself (a drag) sets data-xo-hold
  // on the html element: views wait while it is there, however long, and
  // the last one shows at the next pointerup or view after it is gone.
  var down=false,downAt=0,held=null;
  on(document,"pointerdown",function(){down=true;downAt=Date.now();},true);
  function release(){down=false;if(held!==null){setTimeout(function(){if(!down&&held!==null){var h=held;held=null;show(h);}},0);}}
  on(document,"pointerup",release,true);
  on(document,"pointercancel",release,true);
  function show(html){
    if(stopped||html===last)return;
    var hd=document.documentElement;
    if(down&&Date.now()-downAt<1000||hd&&hd.hasAttribute&&hd.hasAttribute("data-xo-hold")){held=html;return;}
    held=null;
    if(document.createElement){
      var t=document.createElement("template");t.innerHTML=html;
      xoMorph(root,t.content,document.activeElement);
    }else root.innerHTML=html;
    last=html;
    if(reason)showReason();
  }
  function predict(q){
    if(!mod||stopped)return false;
    var r;
    try{r=JSON.parse(run(JSON.stringify({model:confirmed,user:uconfirmed,pending:queue.map(function(e){return e.msg;}),upending:uqueue.map(function(e){return e.msg;}),query:q==null?pq():q})));}catch(e){return false;}
    show(r.html);
    var h=H();if(r.awaiting>0)h.setAttribute("data-xo-awaiting",String(r.awaiting));else h.removeAttribute("data-xo-awaiting");
    return true;
  }
  function send(msg){queue.push({seq:next++,msg:msg});save();mark();predict();sync();}
  function usend(msg){uqueue.push({seq:unext++,msg:JSON.stringify(msg)});save();mark();predict();sync();}
  function sync(){
    if(dead)return;
    if(busy){again=true;return;}
    busy=true;
    var msgs=queue.filter(function(e){return e.seq>acked;});
    var up={client:client,ver:ver,msgs:msgs,seen:dg,query:pq()};
    if(hasUser||uqueue.length)up.user={ver:uver,msgs:uqueue.filter(function(e){return e.seq>uacked;})};
    // with its module a wasm client renders the reply's model itself (view=0);
    // after a render that failed it asks for the server's view (full)
    var nv=!!mod&&!full;
    fetch(url+(url.indexOf("?")<0?"?":"&")+(mod?(nv?"thin=1&model=1&view=0":"thin=1&model=1"):"thin=1"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(up),credentials:"same-origin"})
    .then(function(r){
      var h=H();
      if(dead)throw new Error("sync dead");
      if(r.status===403){try{localStorage.removeItem(KEY+"|"+client);localStorage.removeItem(CKEY);sessionStorage.removeItem(KEY);}catch(e){}queue=[];uqueue=[];if(!stopped)location.reload();throw new Error("sync 403");}
      if(r.status===401){try{localStorage.removeItem(CKEY);}catch(e){}h.setAttribute("data-xo-signed-out","");throw new Error("sync 401");}
      h.removeAttribute("data-xo-signed-out");
      if(!r.ok)throw new Error("sync "+r.status);return r.json();})
    .then(function(s){
      if(dead)return;
      if(s.down.acked>acked)acked=s.down.acked;
      if(s.down.refused>0)H().setAttribute("data-xo-refused",String(s.down.refused));else H().removeAttribute("data-xo-refused");
      settle(s.down);
      queue=queue.filter(function(e){return e.seq>acked;});
      if(s.user){if(s.user.acked>uacked)uacked=s.user.acked;uqueue=uqueue.filter(function(e){return e.seq>uacked;});uver=s.user.ver;uconfirmed=s.user.state;hasUser=true;}
      if(s.down.forgotten||(s.user&&s.user.forgotten))renew();
      ver=s.ver;dg=s.seen||"";
      if(s.model!=null)confirmed=s.model;
      if(!s.same)keep(nv?"":s.html);
      if(!(queue.length&&predict())){if(!s.same){if(!nv)show(s.html);else if(!predict()){full=true;again=true;}}H().removeAttribute("data-xo-awaiting");}
      H().removeAttribute("data-xo-offline");
      save();mark();
      // a new build is served: reload once nothing waits to be sent and no
      // input is being typed in (the new page runs the new runtime)
      if(s.build&&build&&s.build!==build&&!stopped){stale=true;H().setAttribute("data-xo-stale","");}
      if(stale&&!stopped&&!waiting()&&!editing())location.reload();
    })
    .catch(function(e){if(!/sync (40[13]|dead)/.test(String(e)))H().setAttribute("data-xo-offline","");})
    .then(function(){busy=false;if(again||heard>ver||uheard>uver){again=false;heard=0;uheard=0;sync();}});
  }
  // a live notice while a sync is in flight: that sync's reply may bring
  // the version it names (the tab's own Msg made it), so it is only noted
  // and synced for after the reply when still newer (task #500: each
  // action made two syncs)
  function heardWhileBusy(v,u){if(v>heard)heard=v;if(u>uheard)uheard=u;}
  function handler(ev,name,u){
    var at="data-xo-"+(u?"u":"")+name;
    var t=ev.target&&ev.target.closest?ev.target.closest("["+at+"]"):null;
    if(!t||!root.contains(t))return;
    var msg;
    try{msg=JSON.parse(t.getAttribute(at));}catch(e){return;}
    var get;
    if(name==="submit"){ev.preventDefault();var fd=new FormData(t);get=function(k){return fd.get(k);};}
    else{if(name==="click")ev.preventDefault();get=function(k){if(t.name===k)return t.type==="checkbox"?(t.checked?"on":""):t.value;var f=t.form;var e=f&&f.elements[k];return e?e.value:null;};}
    if(u)usend(fill(msg,get));else send(fill(msg,get));
    // a user act is not asked of allow: its form resets at once (0787)
    if(name==="submit"&&t.reset){if(u)t.reset();else resets.push({seq:next-1,form:t});}
  }
  ["click","submit","change"].forEach(function(n){on(root,n,function(ev){handler(ev,n,false);handler(ev,n,true);});});
  function connect(){
    if(!live||!window.WebSocket)return;
    // a thin page is sent each new view (decision 0689)
    var lu=live+(live.indexOf("?")<0?"?":"&")+(wasmUrl?"":"push=1&")+"q="+encodeURIComponent(pq());
    try{ws=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+lu);}catch(e){return;}
    ws.onopen=function(){wsUp=true;backoff=1000;sync();};// catch up on what changed while the socket was down
    ws.onmessage=function(ev){
      var d=String(ev.data);
      if(d.charAt(0)==="u"){if(busy)heardWhileBusy(0,+d.slice(1));else if(+d.slice(1)>uver||waiting())sync();return;}
      if(d.charAt(0)!=="{"){if(busy)heardWhileBusy(+d,0);else if(+d>ver||waiting())sync();return;}
      var f;try{f=JSON.parse(d);}catch(e){sync();return;}
      // a page with Msgs to send, a sync in flight, a predicting client or
      // another query syncs instead
      if(busy){heardWhileBusy(f.ver,f.uver||0);return;}
      if(waiting()||mod||f.q!==pq()){if(f.ver>ver||(f.uver||0)!==uver||waiting())sync();return;}
      if(f.ver<ver||(f.ver===ver&&(f.uver||0)===uver))return;
      ver=f.ver;uver=f.uver||0;dg=f.seen||"";show(f.html);
      if(f.build&&build&&f.build!==build&&!stopped){stale=true;H().setAttribute("data-xo-stale","");}
      if(stale&&!stopped&&!waiting()&&!editing())location.reload();
    };
    ws.onclose=function(){wsUp=false;if(stopped)return;setTimeout(connect,backoff);backoff=Math.min(backoff*2,30000);};
  }
  on(window,"online",function(){sync();drainOthers();});
  on(window,"pagehide",function(){save(true);});
  on(window,"pageshow",function(){save();});
  on(document,"visibilitychange",function(){if(!document.hidden){save();sync();}});
  iv=setInterval(function(){if(stopped){if(dead||!waiting()){clearInterval(iv);if(drainers[KEY]===kill)delete drainers[KEY];}else sync();return;}if(stale&&!waiting()&&!editing()){location.reload();return;}tick++;if(tick%15===0){save();drainOthers();}if(!document.hidden&&(!wsUp||tick%15===0))sync();},2000);
  restore();
  connect();
  save();
  mark();
  drainOthers();
  if(wasmUrl&&window.WebAssembly){
    var mp=mods[wasmUrl]||(mods[wasmUrl]=fetch(wasmUrl).then(function(r){if(!r.ok)throw new Error("wasm "+r.status);return WebAssembly.compileStreaming?WebAssembly.compileStreaming(r):r.arrayBuffer().then(function(b){return WebAssembly.compile(b);});}));
    mp.then(function(m){if(stopped)return;mod=m;if(waiting()||restored)predict();sync();})
    .catch(function(){delete mods[wasmUrl];});
  }
  if(waiting())sync();
  function kill(){dead=true;stopped=true;clearInterval(iv);}
  // leave this page: the view, listeners and socket go; Msgs still queued
  // keep syncing to this page's endpoint until they drain
  var stop=function(){
    stopped=true;
    offs.forEach(function(f){f();});offs=[];
    if(ws){ws.onclose=null;try{ws.close();}catch(e){}}
    save();
    if(waiting())drainers[KEY]=kill;else kill();
  };
  // another query of this page (tab state, App.with_url_view): with the
  // client loaded, the view for it is rendered here, without a fetch; the
  // server would render the same from the same model
  stop.path=location.pathname;
  // the same path (the page layer checks), so with_path_view's xo-path
  // goes first as pq() gives it (0787)
  stop.local=function(search){var s=search.replace(/^\?/,""),k=pq();if(k.indexOf("xo-path=")===0){var e=k.indexOf("&");if(e>=0)k=k.slice(0,e);s=s?k+"&"+s:k;}return !subset&&predict(s);};
  return stop;
}
var cur=boot();
// a page the runtime takes over: a std/ui App page, or a server page
// whose body carries data-xo-page (decision 0670)
function isPage(d){return !!((d.body&&d.body.hasAttribute&&d.body.hasAttribute("data-xo-page"))||(d.getElementById("xo-ui")&&d.getElementById("xo-state")));}
if(!cur&&!isPage(document))return;
// nav-begin
// Links, forms and frames between pages that load the runtime are
// followed without a full load (decisions 0668, 0670): fetch the page,
// patch its head and body (or one frame) in, and boot the runtime for
// it. Anything else (another origin, a page without the runtime or with
// another build of it, a failed fetch, data-xo-reload, a modifier key, a
// target) is an ordinary navigation.
var navN=0,ctl=null,deb=0;
// While a navigation or form waits, the root element carries data-xo-busy
// and aria-busy, a submitted POST form's buttons are disabled (no double
// submit), and after 150 ms a thin bar shows at the top: an in-place swap
// gets no spinner from the browser. The bar is outside <body>, so a patch
// never removes it; --xo-progress sets its color.
var busyT=0,barT=0,bar=null,barW=0,held=[];
function busy(on,f){
  var h=document.documentElement;
  clearTimeout(busyT);clearInterval(barT);
  held.forEach(function(b){b.disabled=false;});held=[];
  if(on){
    h.setAttribute("data-xo-busy","");h.setAttribute("aria-busy","true");
    if(f){var bs=f.querySelectorAll("button,input[type=submit]");for(var i=0;i<bs.length;i++)if(!bs[i].disabled){bs[i].disabled=true;held.push(bs[i]);}}
    busyT=setTimeout(function(){
      if(!bar){bar=document.createElement("div");bar.id="xo-progress";bar.setAttribute("aria-hidden","true");bar.style.cssText="position:fixed;top:0;left:0;height:3px;width:0;z-index:2147483647;background:var(--xo-progress,#29d);transition:width .2s ease-out,opacity .3s;pointer-events:none";}
      if(bar.parentNode!==h)h.appendChild(bar);
      barW=8;bar.style.opacity="1";bar.style.width=barW+"%";
      barT=setInterval(function(){barW+=(90-barW)*0.1;bar.style.width=barW+"%";},200);
    },150);
  }else{
    h.removeAttribute("data-xo-busy");h.removeAttribute("aria-busy");
    if(bar&&bar.parentNode){bar.style.width="100%";bar.style.opacity="0";var b=bar;setTimeout(function(){if(!h.hasAttribute("data-xo-busy")&&b.parentNode)b.parentNode.removeChild(b);},300);}
  }
}
try{history.scrollRestoration="manual";history.replaceState({xo:1,y:0},"",location.href);}catch(e){}
function here(){return location.pathname+location.search;}
// the stamp of the runtime a document loads: null when it loads none
function stampOf(d){var x=d.querySelector&&d.querySelector('script[src*="/_xo/ui.js"]');if(!x)return null;var m=/[?&]v=([^&#]+)/.exec(x.getAttribute("src")||"");return m?m[1]:"";}
var mine=stampOf(document);
function app(){return document.getElementById("xo-ui");}
// o.mode: push (a new entry), replace (this entry: typing in a search
// box), pop (back or forward: no entry, the entry's scroll); o.method and
// o.body for a POST form; o.frame: the id of the only element to patch
function visit(href,o){
  // a GET of this App page with another query renders locally when the
  // client can (no round trip for a filter); the URL changes as usual
  if((!o.method||o.method==="GET")&&!o.frame&&cur&&cur.local&&app()){
    var lu=new URL(href,location.href);
    // (the path the App runs on: on back and forward location is already
    // the entry's)
    if(lu.origin===location.origin&&lu.pathname===cur.path&&!lu.hash&&cur.local(lu.search)){
      ++navN;if(ctl){try{ctl.abort();}catch(e){}}busy(false);
      if(o.mode==="push"&&lu.pathname+lu.search!==here()){try{history.replaceState({xo:1,y:window.scrollY},"",location.href);}catch(e){}history.pushState({xo:1,y:0},"",lu.href);}
      else if(o.mode!=="pop"){try{history.replaceState({xo:1,y:window.scrollY},"",lu.href);}catch(e){}}
      at=here();
      return Promise.resolve();
    }
  }
  var n=++navN;
  if(ctl){try{ctl.abort();}catch(e){}}
  ctl=window.AbortController?new AbortController():null;
  var init={credentials:"same-origin",headers:{"Accept":"text/html"}};
  if(ctl)init.signal=ctl.signal;
  if(o.method==="POST"){init.method="POST";init.body=o.body;}
  busy(true,o.method==="POST"?o.form:null);
  function done(){if(n===navN)busy(false);}
  return fetch(href,init).then(function(r){
    var ct=r.headers.get("Content-Type")||"";
    // a 422 is a form shown again with its errors (Turbo's rule)
    if((!r.ok&&r.status!==422)||ct.indexOf("text/html")<0)throw 0;
    return r.text().then(function(t){return {url:r.url||href,text:t,redirected:!!r.redirected,status:r.status};});
  }).then(function(p){
    if(n!==navN)return;
    var d=new DOMParser().parseFromString(p.text,"text/html");
    if(new URL(p.url,location.href).origin!==location.origin||!isPage(d)||stampOf(d)!==mine)throw 0;
    var mode=o.mode;
    // a POST answered by a redirect is the page it went to; answered in
    // place (422 or 200) it is shown without a new URL
    if(o.method==="POST")mode=p.redirected?"push":"none";
    if(p.status===422)mode="none";
    var nu=new URL(p.url,location.href);
    if(mode==="push"&&nu.pathname+nu.search===here())mode="replace";
    if(mode==="push"){try{history.replaceState({xo:1,y:window.scrollY},"",location.href);}catch(e){}history.pushState({xo:1,y:0},"",p.url);}
    else if(mode==="replace"){try{history.replaceState({xo:1,y:window.scrollY},"",p.url);}catch(e){}}
    at=here();
    var focus=document.activeElement;
    if(o.frame){
      var nf=d.getElementById(o.frame),cf=document.getElementById(o.frame);
      // a frame outside a running App's view: patch only it
      if(nf&&cf&&cf.hasAttribute("data-xo-frame")&&!(app()&&app().contains(cf))){xoPatch(cf,nf,focus);done();return;}
    }
    if(cur)cur();
    document.title=d.title;
    xoMorph(document.head,d.head,null);
    xoPatch(document.body,d.body,focus);
    var st=history.state;
    if(mode==="push")window.scrollTo(0,0);else if(mode==="pop")window.scrollTo(0,(st&&st.y)||0);
    cur=boot();
    done();
  }).catch(function(e){
    if(n!==navN||(e&&e.name==="AbortError"))return;
    done();
    // a POST is never repeated as a GET: submit the form for real
    if(o.method==="POST"&&o.form)HTMLFormElement.prototype.submit.call(o.form);
    else location.href=href;
  });
}
function skip(el){return el.hasAttribute("data-xo-reload")||el.hasAttribute("download");}
document.addEventListener("click",function(ev){
  if(ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
  var a=ev.target&&ev.target.closest?ev.target.closest("a[href]"):null;
  if(!a||skip(a)||(a.target&&a.target!=="_self"))return;
  var u=new URL(a.href,location.href);
  if(u.origin!==location.origin)return;
  if(u.pathname+u.search===here()&&u.hash)return;
  ev.preventDefault();
  visit(u.href,{mode:a.getAttribute("data-xo-action")==="replace"?"replace":"push",frame:a.getAttribute("data-xo-frame")});
});
// the URL and body a form submits (its submitter's formaction,
// formmethod and name=value count)
function formReq(f,s){
  var method=((s&&s.getAttribute("formmethod"))||f.getAttribute("method")||"get").toUpperCase();
  var u=new URL((s&&s.getAttribute("formaction"))||f.getAttribute("action")||location.href,location.href);
  var fd;try{fd=s?new FormData(f,s):new FormData(f);}catch(e){fd=new FormData(f);}
  if(method==="GET"){u.search=new URLSearchParams(fd).toString();u.hash="";return {url:u,method:"GET"};}
  var multi=(f.getAttribute("enctype")||"").toLowerCase()==="multipart/form-data";
  return {url:u,method:method,body:multi?fd:new URLSearchParams(fd)};
}
document.addEventListener("submit",function(ev){
  var f=ev.target,s=ev.submitter||null;
  if(ev.defaultPrevented||!f||f.tagName!=="FORM"||skip(f)||(s&&s.hasAttribute&&s.hasAttribute("data-xo-reload")))return;
  var tg=(s&&s.getAttribute("formtarget"))||f.getAttribute("target");
  if(tg&&tg!=="_self")return;
  var q=formReq(f,s);
  if(q.url.origin!==location.origin||(q.method!=="GET"&&q.method!=="POST"))return;
  ev.preventDefault();
  clearTimeout(deb);
  visit(q.url.href,{mode:f.getAttribute("data-xo-action")==="replace"?"replace":"push",method:q.method,body:q.body,frame:f.getAttribute("data-xo-frame"),form:f});
});
// a GET form with data-xo-submit-on-input="MS" submits MS ms after the
// last input (search as you type), replacing this history entry
document.addEventListener("input",function(ev){
  var f=ev.target&&ev.target.form;
  if(!f||!f.hasAttribute("data-xo-submit-on-input"))return;
  clearTimeout(deb);
  deb=setTimeout(function(){
    var q=formReq(f,null);
    if(q.method!=="GET"||q.url.origin!==location.origin)return;
    visit(q.url.href,{mode:"replace",frame:f.getAttribute("data-xo-frame"),form:f});
  },(+f.getAttribute("data-xo-submit-on-input"))||250);
});
var at=here();
window.addEventListener("popstate",function(ev){
  if(here()===at)return;
  at=here();
  visit(location.href,{mode:"pop"});
});
// nav-end
})();
"""#
```

The browser runtime (served at prefix/_xo/ui.js). Thin until decision
0659 stage 3: it sends the Msgs of `on` events (click, submit, change;
`field` placeholders filled from the form or the element), keeps
unacknowledged Msgs in localStorage, syncs after each event, when the
live websocket announces a newer version, every 2 s while the page is
visible and the websocket is down (every 30 s while it is up), when it
becomes visible and when the browser comes back online,
and replaces the view with the server's when it changed. The html
element carries data-xo-pending while Msgs wait and data-xo-offline
after a failed sync, for the app's CSS.

[Source: `std/ui.xo:3130`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3130)

### ROOM_JS {#ROOM_JS}

```xo
const ROOM_JS = r#"""(function(){
"use strict";
function uv(b,o){var x=0,s=1,c;do{c=b[o.i++];x+=(c&127)*s;s*=128;}while(c&128);return x;}
window.xoRoom=function(url,onframe){
  var last=new Uint8Array(0),seq=0,ws=null,wait=250,q=[];
  function open(){
    ws=new WebSocket(url);ws.binaryType="arraybuffer";
    ws.onopen=function(){wait=250;last=new Uint8Array(0);while(q.length)ws.send(q.shift());};
    ws.onmessage=function(e){
      var f=new Uint8Array(e.data),o={i:1},kind=f[0],tick=uv(f,o),ack=uv(f,o),v;
      if(kind===0){v=f.slice(o.i);}
      else{var n=uv(f,o),pos=0;v=new Uint8Array(n);
        while(o.i<f.length){var k=uv(f,o),c=uv(f,o);v.set(last.subarray(pos,pos+k),pos);pos+=k;v.set(f.subarray(o.i,o.i+c),pos);pos+=c;o.i+=c;}
        if(pos<n)v.set(last.subarray(pos,n),pos);}
      last=v;onframe(v,tick,ack);
    };
    ws.onclose=function(){setTimeout(open,wait);wait=Math.min(wait*2,5000);};
  }
  open();
  return{send:function(input){seq++;var t=JSON.stringify({s:seq,i:input});if(ws&&ws.readyState===1)ws.send(t);else q.push(t);return seq;}};
};
})();
"""#
```

The browser's room client (served at prefix/_xo/room.js).

[Source: `std/ui.xo:4079`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L4079)

## Types

### App {#App}

```xo
pub struct App[M, E, sx: Effects] {
  pub init: M
  pub update: fn(M, E) -> M
  pub view: fn(M) -> Html
  pub url_view: (fn(M, url.Values) -> Html)?
  pub confirm: fn(E) -> Bool
  user: UserPart[M, E]? = None
  serve: (fn(M, E) -> M uses sx)? = None
  paths: Bool = false
}
```

A UI program.

[Source: `std/ui.xo:34`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L34)

#### App.public_user {#App.public_user}

```xo
fn (a: App[M, E, sx]) public_user(u: Str) -> Str
```

[Source: `std/ui.xo:93`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L93)

#### App.with_server {#App.with_server}

```xo
pub fn (a: App[M, E, ()]) with_server[sx: Effects](serve: fn(M, E) -> M uses sx) -> App[M, E, sx]
```

The same App with serve run after update for each Msg the server
applies, and only there: never in a client, predict or the wasm build.
serve may read and write the model's `server` fields, which update and
view cannot (decision 0659 point 5, task #200).

[Source: `std/ui.xo:104`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L104)

#### App.step {#App.step}

```xo
fn (a: App[M, E, sx]) step(m: M, e: E) -> M uses sx
```

[Source: `std/ui.xo:109`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L109)

#### App.confirming {#App.confirming}

```xo
pub fn (a: App[M, E, sx]) confirming(confirm: fn(E) -> Bool) -> App[M, E, sx]
```

The same App with confirm deciding which Msgs wait for the server.

[Source: `std/ui.xo:123`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L123)

#### App.with_path_view {#App.with_path_view}

```xo
pub fn (a: App[M, E, sx]) with_path_view(view: fn(M, Str, url.Values) -> Html) -> App[M, E, sx]
```

The same App whose view reads the page's path under the Host's prefix
and its query (decision 0787): "/" for the prefix itself, "/item/1" for
prefix/item/1. A Host serves the page at every path under its prefix
(its routes before mount's, such as an API, still match first), and a
link to another path is followed in place by the page layer (decision
0670), as a query change is. For a path it does not know, a view
answers `not_found(page)`: the Host sends that page with status 404.

[Source: `std/ui.xo:134`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L134)

#### App.with_url_view {#App.with_url_view}

```xo
pub fn (a: App[M, E, sx]) with_url_view(view: fn(M, url.Values) -> Html) -> App[M, E, sx]
```

The same App whose view also reads the page's query: tab state (a
filter, a sort, a selected row, a step) kept in the URL, so reload,
back and forward and a shared link show it, and the server renders it
on a first load (decision 0672). A link or a GET form changes it (the
page layer of decision 0670 fetches the new URL and morphs the page);
the shared model is not touched, and other viewers see nothing.

[Source: `std/ui.xo:148`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L148)

#### App.with_user {#App.with_user}

```xo
pub fn (a: App[M, E, sx]) with_user[U: Json, UA: Json](init: U, update: fn(M, U, UA) -> (U, List[E]), view: fn(M, U, url.Values) -> Html) -> App[M, E, sx]
```

The same App with state of each signed in user (decision 0672): a
U per principal, the same on every device it signs in on, that other
principals never see (a draft, a cart, settings, what was last read).
An act (`on_user`) changes it with update, given the shared model,
and may emit shared Msgs, which go through `allow` as the principal's;
view shows the shared model, the user's state and the page's query.
A Host refuses user state without `auth` (a fault at host).

[Source: `std/ui.xo:159`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L159)

#### App.with_user_path_view {#App.with_user_path_view}

```xo
pub fn (a: App[M, E, sx]) with_user_path_view[U: Json, UA: Json](init: U, update: fn(M, U, UA) -> (U, List[E]), view: fn(M, U, Str, url.Values) -> Html) -> App[M, E, sx]
```

with_user whose view also gets the page's path under the Host's prefix,
as with_path_view's does (decision 0787, task #1508): per-user state on
an App with detail pages. The Host serves every path under its prefix,
and `not_found(page)` answers 404.

[Source: `std/ui.xo:167`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L167)

#### App.user_part {#App.user_part}

```xo
fn (a: App[M, E, sx]) user_part[U: Json, UA: Json](init: U, update: fn(M, U, UA) -> (U, List[E]), view: fn(M, U, url.Values) -> Html, paths: Bool) -> App[M, E, sx]
```

[Source: `std/ui.xo:176`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L176)

#### App.show {#App.show}

```xo
fn (a: App[M, E, sx]) show(m: M, query: Str, user: Str? = None) -> Html
```

[Source: `std/ui.xo:197`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L197)

### UserPart {#UserPart}

```xo
struct UserPart[M, E] {
  init: Str
  step: fn(M, Str, Str) -> (Str, List[E])?
  view: fn(M, Str, url.Values) -> Html
  public: fn(Str) -> Str
}
```

[Source: `std/ui.xo:76`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L76)

### Html {#Html}

```xo
pub enum Html {
  Text(s: Str)
  El(tag: Str, attrs: List[Attr], kids: List[Html])
}
```

A view: text or an element. There is no raw HTML: text and attribute
values are always escaped.

[Source: `std/ui.xo:211`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L211)

### Attr {#Attr}

```xo
pub struct Attr {
  pub name: Str
  pub value: Str
  pub off: Bool = false
}
```

An attribute; build one with `attr`, `flag` or `on`.

[Source: `std/ui.xo:217`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L217)

### Envelope {#Envelope}

```xo
pub struct Envelope[E] {
  pub seq: Int
  pub msg: E
} derive Json
```

One Msg from a client, numbered from 1 per client.

[Source: `std/ui.xo:399`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L399)

### Entry {#Entry}

```xo
pub struct Entry[E] {
  pub ver: Int
  pub client: Str
  pub seq: Int
  pub msg: E
  pub refused: Bool = false
  pub reason: Str = ""
} derive Json
```

A Msg the server applied: the log's entry `ver` (from 1).

[Source: `std/ui.xo:405`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L405)

### Refusal {#Refusal}

```xo
pub struct Refusal {
  pub seq: Int
  pub reason: Str
} derive Eq, Json
```

A Msg of this sync the server refused, and why (decision 0787): the
client runtime keeps the submitting form's input and shows reason in
the view's `ui.refusal()` element.

[Source: `std/ui.xo:420`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L420)

### Up {#Up}

```xo
pub struct Up[E] {
  pub client: Str
  pub ver: Int
  pub msgs: List[Envelope[E]]
  pub seen: Str = ""
  pub query: Str = ""
  pub user: UserUp? = None
} derive Json
```

A client's sync: its Msgs the server has not acknowledged, and the log
version it has.

[Source: `std/ui.xo:427`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L427)

### UserUp {#UserUp}

```xo
pub struct UserUp {
  pub ver: Int
  pub msgs: List[Envelope[Str]]
} derive Json
```

A client's sync of its principal's state (App.with_user): the user
version it has and its actions (each msg the action's JSON text),
numbered from 1 per client as Envelopes are.

[Source: `std/ui.xo:445`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L445)

### UserDown {#UserDown}

```xo
pub struct UserDown {
  pub ver: Int
  pub acked: Int
  pub state: Str
  pub forgotten: Bool = false
} derive Json
```

The principal's state after a sync: its version, the last seq of this
client the server applied, and the state as JSON text.

[Source: `std/ui.xo:452`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L452)

### Snapshot {#Snapshot}

```xo
pub struct Snapshot[M] {
  pub ver: Int
  pub model: M
  pub applied: Int
} derive Json
```

The model at a log version, sent to a client too far behind for the
log the server kept (or ahead of it). `applied` is the last seq of
this client's Msgs the snapshot includes.

[Source: `std/ui.xo:465`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L465)

### Down {#Down}

```xo
pub struct Down[M, E] {
  pub acked: Int
  pub reset: Snapshot[M]?
  pub entries: List[Entry[E]]
  pub refused: Int = 0
  pub refusals: List[Refusal] = []
  pub forgotten: Bool = false
} derive Json
```

The server's reply: the last seq of this client it applied, a
snapshot when the client must restart from one, and the log after the
client's version (at most the server's batch).

[Source: `std/ui.xo:474`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L474)

### Server {#Server}

```xo
pub struct Server[M, E, sx: Effects] {
  app: App[M, E, sx]
  model: M
  base: Int
  base_model: M
  base_seqs: Map[Str, Int]
  log: List[Entry[E]]
  last_seq: Map[Str, Int]
  max_batch: Int
  owners: Map[Str, Str] = {}
}
```

The authority: the model, the log, and each client's last seq.

[Source: `std/ui.xo:491`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L491)

#### Server.model {#Server.model}

```xo
pub fn (s: Server[M, E, sx]) model() -> M
```

The authoritative model.

[Source: `std/ui.xo:513`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L513)

#### Server.version {#Server.version}

```xo
pub fn (s: Server[M, E, sx]) version() -> Int
```

The log version of the model: the number of Msgs logged (applied, or
refused by `allow`).

[Source: `std/ui.xo:519`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L519)

#### Server.applied {#Server.applied}

```xo
pub fn (s: Server[M, E, sx]) applied(client: Str) -> Int
```

The last seq applied for a client (0 for none).

[Source: `std/ui.xo:524`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L524)

#### Server.receive {#Server.receive}

```xo
pub fn (var s: Server[M, E, sx]) receive(up: Up[E]) -> Down[M, E] uses sx
```

Applies the client's next Msgs (each seq once, in order: a duplicate
or one after a gap is skipped, and the client sends it again) and
returns the reply. A client id the server does not know whose first
Msg is not seq 1 (forget dropped it) gets a reply with forgotten set
and nothing applied.

[Source: `std/ui.xo:533`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L533)

#### Server.receive_as {#Server.receive_as}

```xo
pub fn (var s: Server[M, E, sx]) receive_as(up: Up[E], principal: Str, allow: fn(M, Str, E) -> Str?) -> Down[M, E]? uses sx
```

receive for a client acting as principal (decision 0664): a client id
belongs to the principal of its first call, and None answers another
principal using it. allow answers None to apply each next Msg, or
Some(reason) to refuse it (decisions 0664, 0787): a refused Msg is
acknowledged, counted in the reply's refused, named with its reason in
the reply's refusals and logged as refused with the reason, not applied.

[Source: `std/ui.xo:554`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L554)

#### Server.is_forgotten {#Server.is_forgotten}

```xo
fn (s: Server[M, E, sx]) is_forgotten(up: Up[E]) -> Bool
```

Whether up comes from a client id the server forgot (or never knew)
that carries on past seq 1.

[Source: `std/ui.xo:585`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L585)

#### Server.forget {#Server.forget}

```xo
pub fn (var s: Server[M, E, sx]) forget(client: Str)
```

Forgets a client id (task #888, decision #388): its last seq, its
principal and its seq at the log's base, so the server keeps nothing
per id for clients that left; the host decides when (an idle time, a
signed out session). The log's entries of the client stay until
compact drops them. The id's next sync with Msgs past seq 1 gets a
reply with forgotten set, and the client starts again under a new id;
a client still waiting on Msgs the server applied sends them again
under that id, so forget a client only once it has nothing in flight.
SERVER_CLIENT is never forgotten.

[Source: `std/ui.xo:604`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L604)

#### Server.clients {#Server.clients}

```xo
pub fn (s: Server[M, E, sx]) clients() -> Int
```

The number of client ids the server keeps a seq for (SERVER_CLIENT's
too, once it applied a Msg).

[Source: `std/ui.xo:615`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L615)

#### Server.apply {#Server.apply}

```xo
pub fn (var s: Server[M, E, sx]) apply(msg: E) uses sx
```

Applies a Msg of the server's own (data loaded from elsewhere, a
timer): logged as the next seq of SERVER_CLIENT, so every replica
applies it in order; `allow` is not asked.

[Source: `std/ui.xo:627`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L627)

#### Server.reply {#Server.reply}

```xo
pub fn (s: Server[M, E, sx]) reply(client: Str, ver: Int) -> Down[M, E]
```

The reply for a client at version ver, without new Msgs.

[Source: `std/ui.xo:635`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L635)

#### Server.batch {#Server.batch}

```xo
fn (s: Server[M, E, sx]) batch(from: Int) -> List[Entry[E]]
```

[Source: `std/ui.xo:644`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L644)

#### Server.compact {#Server.compact}

```xo
pub fn (var s: Server[M, E, sx]) compact(keep: Int) uses sx
```

Drops all but the newest keep log entries; a client older than the
rest gets a snapshot.

[Source: `std/ui.xo:651`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L651)

#### Server.replay {#Server.replay}

```xo
fn (var s: Server[M, E, sx]) replay(e: Entry[E], principal: Str) uses sx
```

[Source: `std/ui.xo:797`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L797)

### Batch {#Batch}

```xo
pub struct Batch {
  pub after: Int
  pub count: Int
  pub data: Bytes
}
```

One append to a scope's log: count entries as the versions after
`after`, encoded by the Scope (a backend never reads them).

[Source: `std/ui.xo:674`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L674)

### Store {#Store}

```xo
pub struct Store[fx: Effects] {
  pub append: fn(Str, Batch) -> Bool ! Str uses fx
  pub read: fn(Str, Int) -> List[Batch] ! Str uses fx
  pub snapshot: fn(Str) -> Batch? ! Str uses fx
  pub put_snapshot: fn(Str, Batch) -> () ! Str uses fx
}
```

Where scoped logs are kept. append is the one atomic operation, a
conditional create that every durable backend has (memory, a
directory, Postgres, S3, ...): it writes the batch only if the
scope's log ends at `after`, and answers false when another writer
took that version first.

[Source: `std/ui.xo:685`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L685)

### Snap {#Snap}

```xo
struct Snap[M] {
  model: M
  seqs: Map[Str, Int]
  owners: Map[Str, Str]
} derive Json
```

[Source: `std/ui.xo:746`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L746)

### Logged {#Logged}

```xo
struct Logged[E] {
  entry: Entry[E]
  principal: Str
  forget: List[Str] = []
} derive Json
```

[Source: `std/ui.xo:754`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L754)

### Scope {#Scope}

```xo
pub struct Scope[M: Json, E: Json, fx: Effects, sx: Effects] {
  s: Server[M, E, sx]
  store: Store[fx]
  key: Str
  loaded: Bool = false
  lost: Int = 0
  done: List[Entry[E]] = []
  done_from: M? = None
  forgets: List[Str] = []
}
```

A Server kept in step with one scope of a store: any number of Scopes
(in one process or many) share a scope's log, and each Msg is applied
once whichever Scope receives it. Each change reads the batches the
Scope lacks, applies the Msgs, and appends the new entries after the
version it read; when another Scope appended first it reads that
batch and applies the Msgs again.

[Source: `std/ui.xo:769`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L769)

#### Scope.load_snapshot {#Scope.load_snapshot}

```xo
fn (var c: Scope[M, E, fx, sx]) load_snapshot() -> Bool ! Str uses (sync, fx) uses sx
```

[Source: `std/ui.xo:809`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L809)

#### Scope.catch_up {#Scope.catch_up}

```xo
pub fn (var c: Scope[M, E, fx, sx]) catch_up() -> () ! Str uses (sync, fx) uses sx
```

Reads and applies the entries other Scopes appended (from the store's
snapshot first when this copy is older than the batches kept).

[Source: `std/ui.xo:821`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L821)

#### Scope.commit {#Scope.commit}

```xo
fn (var c: Scope[M, E, fx, sx]) commit[T](principal: Str, change: fn(var Server[M, E, sx]) -> T uses sx) -> T ! Str uses (sync, fx, sx)
```

[Source: `std/ui.xo:857`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L857)

#### Scope.commit_all {#Scope.commit_all}

```xo
fn (var c: Scope[M, E, fx, sx]) commit_all[T](changes: List[Change[M, E, T, sx]]) -> List[T] ! Str uses (sync, fx, sx)
```

[Source: `std/ui.xo:870`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L870)

#### Scope.back {#Scope.back}

```xo
fn (var c: Scope[M, E, fx, sx]) back(before: Server[M, E, sx], v: Int)
```

[Source: `std/ui.xo:937`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L937)

#### Scope.receive {#Scope.receive}

```xo
pub fn (var c: Scope[M, E, fx, sx]) receive(up: Up[E]) -> Down[M, E] ! Str uses (sync, fx, sx)
```

Server.receive through the store.

[Source: `std/ui.xo:946`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L946)

#### Scope.receive_as {#Scope.receive_as}

```xo
pub fn (var c: Scope[M, E, fx, sx]) receive_as(up: Up[E], principal: Str, allow: fn(M, Str, E) -> Str?) -> Down[M, E]? ! Str uses (sync, fx, sx)
```

Server.receive_as through the store.

[Source: `std/ui.xo:951`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L951)

#### Scope.apply {#Scope.apply}

```xo
pub fn (var c: Scope[M, E, fx, sx]) apply(msg: E) -> () ! Str uses (sync, fx, sx)
```

Server.apply through the store.

[Source: `std/ui.xo:956`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L956)

#### Scope.forget {#Scope.forget}

```xo
pub fn (var c: Scope[M, E, fx, sx]) forget(client: Str)
```

Server.forget on this Scope's copy (task #919). The store keeps the
forget with the scope's next append (or the next snapshot, which no
longer names the id), and every Scope that reads that append forgets
the id too, so a copy started later from the store does not take it
back. Until then only this copy forgot it; a Scope dropped before its
next append leaves the id known, which costs memory, not correctness.

[Source: `std/ui.xo:966`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L966)

#### Scope.reply {#Scope.reply}

```xo
pub fn (var c: Scope[M, E, fx, sx]) reply(client: Str, ver: Int) -> Down[M, E] ! Str uses (sync, fx) uses sx
```

Server.reply after catching up.

[Source: `std/ui.xo:977`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L977)

#### Scope.model {#Scope.model}

```xo
pub fn (c: Scope[M, E, fx, sx]) model() -> M
```

The model and version this Scope has read (catch_up first for the
store's newest).

[Source: `std/ui.xo:984`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L984)

#### Scope.version {#Scope.version}

```xo
pub fn (c: Scope[M, E, fx, sx]) version() -> Int
```

[Source: `std/ui.xo:988`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L988)

#### Scope.compact {#Scope.compact}

```xo
pub fn (var c: Scope[M, E, fx, sx]) compact(keep: Int) -> () ! Str uses (sync, fx) uses sx
```

Server.compact on this Scope's copy, and a snapshot at the new base
for the store (which may then drop the batches before it).

[Source: `std/ui.xo:994`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L994)

#### Scope.fresh {#Scope.fresh}

```xo
fn (var c: Scope[M, E, fx, sx]) fresh(latest: Int, again: Bool = false) -> () ! Str uses (sync, fx) uses sx
```

[Source: `std/ui.xo:1005`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1005)

### Change {#Change}

```xo
struct Change[M: Json, E: Json, T, sx: Effects] {
  principal: Str
  run: fn(var Server[M, E, sx]) -> T uses sx
}
```

[Source: `std/ui.xo:862`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L862)

### Objects {#Objects}

```xo
pub struct Objects[fx: Effects] {
  pub create: fn(Str, Bytes) -> Bool ! Str uses fx
  pub put: fn(Str, Bytes) -> () ! Str uses fx
  pub get: fn(Str) -> Bytes? ! Str uses fx
  pub list: fn(Str, Str) -> List[Str] ! Str uses fx
}
```

Objects in a bucket (S3, R2, GCS, MinIO, ...): the four calls
object_store needs, which a program writes over its SDK.

[Source: `std/ui.xo:1188`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1188)

### Bus {#Bus}

```xo
pub struct Bus[fx: Effects] {
  pub publish: fn(Str, Int) uses fx
  pub subscribe: fn(fn(Str, Int) uses sync) uses fx
}
```

Notices of new versions between instances (decision 0686), chosen
apart from the store: an instance publishes after each append, and
every instance subscribed to the scope hears it (in process, Postgres
LISTEN/NOTIFY, Redis, NATS, or polling the store).
A subscriber hears each (scope, version) appended, for every scope (an
instance keeps the scopes it serves and skips the rest), and a negative
version when notices may have been missed (a reconnect): it then reads
the store before it trusts any copy again.

[Source: `std/ui.xo:1394`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1394)

### Replica {#Replica}

```xo
pub struct Replica[M, E] {
  app: App[M, E]
  client: Str
  confirmed: M
  ver: Int
  pending: List[Envelope[E]]
  next_seq: Int
  acked: Int
  lost: Bool = false
}
```

A client's copy: the confirmed model at a log version and its own
Msgs not yet in the log.

[Source: `std/ui.xo:1543`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1543)

#### Replica.send {#Replica.send}

```xo
pub fn (var r: Replica[M, E]) send(msg: E)
```

Applies msg locally at once and queues it for the server.

[Source: `std/ui.xo:1562`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1562)

#### Replica.model {#Replica.model}

```xo
pub fn (r: Replica[M, E]) model() -> M
```

What the client shows: its pending Msgs over the confirmed model,
except those the App confirms (they wait for the server).

[Source: `std/ui.xo:1569`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1569)

#### Replica.awaiting {#Replica.awaiting}

```xo
pub fn (r: Replica[M, E]) awaiting() -> List[E]
```

The pending Msgs the App confirms, oldest first: the view shows them
as waiting, never as done.

[Source: `std/ui.xo:1577`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1577)

#### Replica.confirmed {#Replica.confirmed}

```xo
pub fn (r: Replica[M, E]) confirmed() -> M
```

The confirmed model, as the server had it at version().

[Source: `std/ui.xo:1583`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1583)

#### Replica.version {#Replica.version}

```xo
pub fn (r: Replica[M, E]) version() -> Int
```

The log version the confirmed model is at.

[Source: `std/ui.xo:1588`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1588)

#### Replica.pending {#Replica.pending}

```xo
pub fn (r: Replica[M, E]) pending() -> Int
```

The number of Msgs not yet confirmed.

[Source: `std/ui.xo:1593`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1593)

#### Replica.outbox {#Replica.outbox}

```xo
pub fn (r: Replica[M, E]) outbox() -> Up[E]
```

The sync to send: the Msgs the server has not acknowledged. Send it
whenever there is a connection; a lost one is sent again next time.

[Source: `std/ui.xo:1599`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1599)

#### Replica.receive {#Replica.receive}

```xo
pub fn (var r: Replica[M, E]) receive(d: Down[M, E])
```

Takes the server's reply: a snapshot if any, then the log entries that
follow the confirmed version (others are skipped); confirmed Msgs of
this client leave pending.

[Source: `std/ui.xo:1607`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1607)

#### Replica.forgotten {#Replica.forgotten}

```xo
pub fn (r: Replica[M, E]) forgotten() -> Bool
```

Whether the server's last reply said it forgot this client's id
(Down.forgotten): the replica waits for renew.

[Source: `std/ui.xo:1634`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1634)

#### Replica.renew {#Replica.renew}

```xo
pub fn (var r: Replica[M, E]) renew(client: Str)
```

Takes client as the replica's new id after the server forgot the old
one: the pending Msgs are numbered again from 1 and sent with the
next outbox.

[Source: `std/ui.xo:1641`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1641)

#### Replica.drop_through {#Replica.drop_through}

```xo
fn (var r: Replica[M, E]) drop_through(seq: Int)
```

[Source: `std/ui.xo:1653`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1653)

### PageState {#PageState}

```xo
pub struct PageState[M] {
  pub ver: Int
  pub model: M
  pub user: Str = ""
  pub uver: Int = 0
} derive Json
```

The page's state as the client runtime reads it.

[Source: `std/ui.xo:1665`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1665)

### Sync {#Sync}

```xo
pub struct Sync[M, E] {
  pub down: Down[M, E]
  pub ver: Int
  pub html: Str
  pub model: M? = None
  pub same: Bool = false
  pub build: Str = ""
  pub seen: Str = ""
  pub user: UserDown? = None
} derive Json
```

The reply to the browser runtime: the protocol reply, the log version
the server is at, and the view rendered for the server's model.

[Source: `std/ui.xo:1758`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1758)

### ClientIn {#ClientIn}

```xo
pub struct ClientIn[M, E] {
  pub model: M
  pub pending: List[E]
  pub query: Str = ""
  pub user: Str? = None
  pub upending: List[Str] = []
} derive Json
```

What a browser hands its App's client program: the server's confirmed
model and the Msgs it has sent that the server has not confirmed.

[Source: `std/ui.xo:1784`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1784)

### ClientOut {#ClientOut}

```xo
pub struct ClientOut {
  pub html: Str
  pub awaiting: Int
} derive Json
```

What the client program answers: the view of the predicted model, and
how many of the pending Msgs wait for the server (App.confirm).

[Source: `std/ui.xo:1800`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1800)

### Lease {#Lease}

```xo
pub struct Lease[fx: Effects] {
  pub me: Str
  pub forward: fn(Str, http.Request) -> http.Response ! Str uses fx
  pub now_ms: fn() -> Int uses fx
  pub term_ms: Int = 10000
}
```

How Hosts on one store share a hot scope (decision 0686). An instance
that loses an append race on a scope takes a lease on it, kept in the
store, and the other instances forward that scope's syncs to it while
the lease lasts: one instance appends, batching what arrives together,
instead of every instance racing for each version. A lease only routes
work: appends stay conditional, so an instance that has not heard of a
lease, or whose holder is unreachable, still writes correctly. The
Host performs what the calls do (they reach other instances and read
a clock).

[Source: `std/ui.xo:1941`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1941)

### Commands {#Commands}

```xo
pub struct Commands[M, E, cx: Effects] {
  plan: fn(M, E) -> List[fn() -> E? uses cx]
  tasks: task.Group
  running: Atomic[Int]
}
```

Side effects a Msg asks for (decision 0692): the commands planned for
each Msg the Host commits, run once each, by the instance that
committed the Msg, after the append, in a task of `tasks`. A command's
result, if any, is applied as a server Msg (Host.apply), so every
replica sees it. At most once: a crash before a command finishes
loses it.

[Source: `std/ui.xo:1960`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1960)

### Held {#Held}

```xo
struct Held {
  term: Int = 0
  holder: Str = ""
  until: Int = 0
}
```

[Source: `std/ui.xo:1985`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1985)

### LeaseRec {#LeaseRec}

```xo
struct LeaseRec {
  holder: Str
  ms: Int
} derive Json
```

[Source: `std/ui.xo:1992`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1992)

### Host {#Host}

```xo
pub struct Host[M: Json, E: Json, fx: Effects, bx: Effects, lx: Effects, cx: Effects, sx: Effects] {
  app: App[M, E, sx]
  store: Store[fx]
  bus: Bus[bx]
  key: Str
  scope_of: (fn(Str, Str) -> Str?)?
  max_batch: Int
  slots: Mutex[Map[Str, Slot[M, E, fx, sx]]]
  max_scopes: Int
  tick: Atomic[Int]
  title: Str
  css: Str
  client: Bytes
  client_gz: Bytes
  client_tag: Str
  auth: (fn(http.Request) -> Str? uses sync)?
  allow: (fn(M, Str, E) -> Str?)?
  redact: (fn(M, Str) -> M)?
  subset: (fn(M, url.Values) -> M)?
  signin_url: Str
  keep: Int
  subs: Mutex[Map[Int, Sub]]
  next_sub: Atomic[Int]
  lease: Lease[lx]?
  commands: Commands[M, E, cx]?
  uslots: Mutex[Map[Str, Slot[Str, Str, fx, ()]]]
}
```

An App served over HTTP (decision 0686): its state in scopes of a
store, each scope this instance serves cached here behind its own lock.

[Source: `std/ui.xo:2002`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2002)

#### Host.slot {#Host.slot}

```xo
fn (h: Host[M, E, fx, bx, lx, cx, sx]) slot(key: Str) -> Slot[M, E, fx, sx]
```

[Source: `std/ui.xo:2195`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2195)

#### Host.uslot {#Host.uslot}

```xo
fn (h: Host[M, E, fx, bx, lx, cx, sx]) uslot(p: Str) -> Slot[Str, Str, fx, ()]
```

[Source: `std/ui.xo:2209`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2209)

#### Host.held {#Host.held}

```xo
fn (h: Host[M, E]) held() -> Int
```

[Source: `std/ui.xo:2258`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2258)

#### Host.shown {#Host.shown}

```xo
fn (h: Host[M, E]) shown(m: M, p: Str, q: Str = "") -> M
```

[Source: `std/ui.xo:2264`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2264)

#### Host.shaped {#Host.shaped}

```xo
fn (h: Host[M, E]) shaped() -> Bool
```

[Source: `std/ui.xo:2278`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2278)

#### Host.digest {#Host.digest}

```xo
fn (h: Host[M, E]) digest(m: M, p: Str, q: Str = "") -> Str
```

[Source: `std/ui.xo:2284`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2284)

#### Host.subscribe {#Host.subscribe}

```xo
fn (h: Host[M, E]) subscribe(p: Str = "", scope: Str? = None) -> (Int, Chan[Int])
```

[Source: `std/ui.xo:2291`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2291)

#### Host.news {#Host.news}

```xo
fn (h: Host[M, E]) news(p: Str, last: Str, key: Str? = None, q: Str = "") -> Str?
```

[Source: `std/ui.xo:2307`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2307)

#### Host.uwoken {#Host.uwoken}

```xo
fn (h: Host[M, E]) uwoken(id: Int) -> Bool
```

[Source: `std/ui.xo:2316`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2316)

#### Host.unsubscribe {#Host.unsubscribe}

```xo
fn (h: Host[M, E]) unsubscribe(id: Int)
```

[Source: `std/ui.xo:2325`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2325)

#### Host.live {#Host.live}

```xo
pub fn (h: Host[M, E]) live() -> Int
```

The number of live connections.

[Source: `std/ui.xo:2330`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2330)

#### Host.apply {#Host.apply}

```xo
pub fn (h: Host[M, E]) apply(msg: E, scope: Str? = None) uses sync
```

Applies a Msg of the server's own (Server.apply) to a scope (the
Host's own by default) and wakes its live pages: how data from
elsewhere (a database, a queue, a timer) reaches the model.

[Source: `std/ui.xo:2337`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2337)

#### Host.try_apply {#Host.try_apply}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) try_apply(msg: E, scope: Str? = None) -> () ! Str uses (sync, fx, bx, lx, cx, sx)
```

Host.apply, with the store's error (decision 0686).

[Source: `std/ui.xo:2342`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2342)

#### Host.planned {#Host.planned}

```xo
fn (h: Host[M, E, fx, bx, lx, cx, sx]) planned(c: Scope[M, E, fx, sx]) -> List[fn() -> E? uses cx]
```

[Source: `std/ui.xo:2375`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2375)

#### Host.run_commands {#Host.run_commands}

```xo
fn (h: Host[M, E, fx, bx, lx, cx, sx]) run_commands(key: Str, jobs: List[fn() -> E? uses cx]) uses (sync, fx, bx, lx, cx, sx)
```

[Source: `std/ui.xo:2394`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2394)

#### Host.commands_running {#Host.commands_running}

```xo
pub fn (h: Host[M, E]) commands_running() -> Int
```

The commands started and not yet finished (their result applied).

[Source: `std/ui.xo:2410`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2410)

#### Host.model {#Host.model}

```xo
pub fn (h: Host[M, E]) model(scope: Str? = None) -> M uses sync
```

The model of a scope (the Host's own by default) now.

[Source: `std/ui.xo:2418`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2418)

#### Host.forget {#Host.forget}

```xo
pub fn (h: Host[M, E]) forget(client: Str) uses sync
```

Forgets a client id (Server.forget, task #919) in every scope this
instance holds and in each principal's own state it holds
(App.with_user): the host decides when (an idle time, a signed out
session), once the client has nothing in flight. Each scope's store
keeps the forget with that scope's next append, so other instances
and an instance started later from the store forget the id too. The
client's next sync with Msgs gets Down.forgotten (UserDown.forgotten
for its own state), and the browser runtime takes a new id and sends
its queued Msgs again, numbered from 1.

[Source: `std/ui.xo:2438`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2438)

#### Host.version_of {#Host.version_of}

```xo
fn (h: Host[M, E]) version_of(key: Str) -> Int
```

[Source: `std/ui.xo:2458`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2458)

#### Host.leader {#Host.leader}

```xo
fn (h: Host[M, E]) leader(key: Str) -> Str?
```

[Source: `std/ui.xo:2465`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2465)

#### Host.try_lease {#Host.try_lease}

```xo
fn (h: Host[M, E]) try_lease(key: Str)
```

[Source: `std/ui.xo:2489`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2489)

#### Host.take_lease {#Host.take_lease}

```xo
fn (h: Host[M, E]) take_lease(key: Str, term: Int)
```

[Source: `std/ui.xo:2505`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2505)

#### Host.read_lease {#Host.read_lease}

```xo
fn (h: Host[M, E]) read_lease(key: Str, term: Int) -> Held
```

[Source: `std/ui.xo:2533`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2533)

#### Host.poll {#Host.poll}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) poll() -> Int uses (sync, fx)
```

Reads the store for each scope this instance holds (the polling bus of
decision 0686, for a store no notice service sits beside): a scope
another instance appended to since this one last read it wakes its
live pages, as a notice on a bus would. Answers how many scopes had
news; a scope the store cannot read now is tried at the next poll.

[Source: `std/ui.xo:2564`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2564)

#### Host.poll_every {#Host.poll_every}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) poll_every(tasks: task.Group, clock: Clock, every: Duration = 1s) uses (sync, fx, clock)
```

Polls (Host.poll) every `every` in a task of tasks until it is
canceled: with local_bus, Hosts on one store hear each other's appends
within `every`, at one store read per held scope each time.

[Source: `std/ui.xo:2607`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2607)

#### Host.user_state {#Host.user_state}

```xo
fn (h: Host[M, E]) user_state(p: Str) -> (Str, Int) uses sync
```

[Source: `std/ui.xo:2621`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2621)

#### Host.user_sync {#Host.user_sync}

```xo
fn (h: Host[M, E]) user_sync(p: Str, client: Str, uu: UserUp, shown: M) -> (UserDown, List[E])? ! Str uses sync
```

[Source: `std/ui.xo:2635`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2635)

#### Host.write_queued {#Host.write_queued}

```xo
fn (h: Host[M, E, fx, bx, lx, cx, sx]) write_queued(key: Str, sl: Slot[M, E, fx, sx]) uses (bx, fx, lx, cx, sx)
```

[Source: `std/ui.xo:2700`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2700)

#### Host.scope_for {#Host.scope_for}

```xo
fn (h: Host[M, E]) scope_for(page: Str, p: Str) -> Str?
```

[Source: `std/ui.xo:2761`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2761)

#### Host.mount {#Host.mount}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) mount(var r: http.Router, prefix: Str = "") uses (bx, cx, fx, lx, sx)
```

Adds the routes to r under prefix ("" or a path like "/todo"): GET
prefix/ (the page), GET prefix/_xo/ui.js (the runtime), POST
prefix/_xo/sync (an Up as JSON, answered with a Sync) and GET
prefix/_xo/live (a websocket that sends the server's version as text
now and whenever it changes). The sync route
takes only `Content-Type: application/json`, which a cross-site form
cannot send without CORS (415 otherwise); a body that is not an Up is
400. `?thin=1` leaves the log entries out of the reply, for a client
that shows the rendered view; `?model=1` adds the model the client
predicts from, and `?model=1&view=0` leaves the rendered view out, for
a wasm client that renders its own (task #451).

[Source: `std/ui.xo:2781`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2781)

#### Host.frame {#Host.frame}

```xo
fn (h: Host[M, E]) frame(key: Str, p: Str, q: Str, build: Str) -> Str
```

[Source: `std/ui.xo:3009`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3009)

### Slot {#Slot}

```xo
struct Slot[M: Json, E: Json, fx: Effects, sx: Effects] {
  state: Mutex[Scope[M, E, fx, sx]]
  latest: Atomic[Int]
  resync: Atomic[Int]
  used: Atomic[Int]
  held: Mutex[Held]
  queue: Mutex[List[Waiting[M, E, sx]]]
  writing: Atomic[Int]
  frames: Mutex[Map[Str, Frame]]
}
```

[Source: `std/ui.xo:2063`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2063)

### Frame {#Frame}

```xo
struct Frame {
  ver: Int
  uver: Int
  text: Str
}
```

[Source: `std/ui.xo:2080`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2080)

### Push {#Push}

```xo
struct Push {
  ver: Int
  html: Str
  seen: Str
  build: Str
  q: Str
  uver: Int = 0
} derive Json
```

[Source: `std/ui.xo:2089`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2089)

### Waiting {#Waiting}

```xo
struct Waiting[M: Json, E: Json, sx: Effects] {
  change: Change[M, E, Down[M, E]?, sx]
  out: Chan[Result[Down[M, E]?, Str]]
}
```

[Source: `std/ui.xo:2100`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2100)

### Sub {#Sub}

```xo
struct Sub {
  p: Str
  key: Str
  ch: Chan[Int]
  uwake: Atomic[Int]
}
```

[Source: `std/ui.xo:2185`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2185)

### RoomEvent {#RoomEvent}

```xo
pub enum RoomEvent[I] {
  Join(player: Str)
  Leave(player: Str)
  Input(player: Str, input: I)
}
```

What a room's step is given each tick (decision 0695): the events the
room received since the last tick, in the order it received them.

[Source: `std/ui.xo:3661`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3661)

### Game {#Game}

```xo
pub struct Game[S, I] {
  pub init: fn(Str) -> S
  pub step: fn(S, List[RoomEvent[I]]) -> S
  pub view: fn(S, Str) -> Bytes
}
```

A real-time game (decision 0695): a room's state S starts at init
(given the room's key) or the room's last snapshot, steps on a fixed
tick through step with the tick's events, and each player is sent
view's bytes of it, as a delta from the bytes they were last sent (a
fixed layout keeps deltas small).

[Source: `std/ui.xo:3675`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3675)

### Inbox {#Inbox}

```xo
struct Inbox[I] {
  events: List[RoomEvent[I]]
  seqs: Map[Int, Int]
}
```

[Source: `std/ui.xo:3687`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3687)

### RoomOut {#RoomOut}

```xo
struct RoomOut {
  tick: Int
  ack: Int
  view: Bytes
}
```

[Source: `std/ui.xo:3695`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3695)

### RoomConn {#RoomConn}

```xo
struct RoomConn {
  player: Str
  out: Chan[RoomOut]
}
```

[Source: `std/ui.xo:3701`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3701)

### Room {#Room}

```xo
struct Room[I] {
  key: Str
  inbox: Mutex[Inbox[I]]
  conns: Mutex[Map[Int, RoomConn]]
  tick: Atomic[Int]
}
```

[Source: `std/ui.xo:3708`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3708)

### RoomUp {#RoomUp}

```xo
struct RoomUp[I] {
  s: Int
  i: I
} derive Json
```

[Source: `std/ui.xo:3716`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3716)

### Rooms {#Rooms}

```xo
pub struct Rooms[S: Json, I: Json, fx: Effects] {
  game: Game[S, I]
  store: Store[fx]
  tasks: task.Group
  clock: Clock
  hz: Int
  snapshot_ms: Int
  idle_ms: Int
  auth: (fn(http.Request) -> Str? uses sync)?
  room_of: (fn(Str, Str) -> Str?)?
  open: Mutex[Map[Str, Room[I]]]
  next: Atomic[Int]
  ticks: Atomic[Int]
  step_us: Atomic[Int]
  late: Atomic[Int]
  snaps: Atomic[Int]
}
```

The rooms of a Game (decision 0695), each stepped hz times a second by
a task of the instance serving it while a player is connected, and
for idle_ms after the last leaves; its state is put in store as a
snapshot every snapshot_ms and when it closes, never per input, and a
room opened again starts from its snapshot. One instance serves a
room (route a room's connections to one instance until rooms take a
lease).

[Source: `std/ui.xo:3728`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3728)

#### Rooms.stats {#Rooms.stats}

```xo
pub fn (r: Rooms[S, I, fx]) stats() -> RoomStats uses sync
```

[Source: `std/ui.xo:3773`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3773)

#### Rooms.tick_of {#Rooms.tick_of}

```xo
pub fn (r: Rooms[S, I, fx]) tick_of(key: Str) -> Int? uses sync
```

The tick room key is at, None when it is not open.

[Source: `std/ui.xo:3778`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3778)

#### Rooms.join {#Rooms.join}

```xo
fn (r: Rooms[S, I, fx]) join(key: Str, player: Str) -> (Room[I], Int, RoomConn) uses (sync, fx, clock)
```

[Source: `std/ui.xo:3784`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3784)

#### Rooms.leave {#Rooms.leave}

```xo
fn (r: Rooms[S, I, fx]) leave(room: Room[I], id: Int, player: Str) uses sync
```

[Source: `std/ui.xo:3805`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3805)

#### Rooms.snapshot {#Rooms.snapshot}

```xo
fn (r: Rooms[S, I, fx]) snapshot(key: Str, s: S, tick: Int) uses fx
```

[Source: `std/ui.xo:3814`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3814)

#### Rooms.run {#Rooms.run}

```xo
fn (r: Rooms[S, I, fx]) run(room: Room[I]) uses (sync, fx, clock)
```

[Source: `std/ui.xo:3823`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3823)

#### Rooms.mount {#Rooms.mount}

```xo
pub fn (r: Rooms[S, I, fx]) mount(var router: http.Router, prefix: Str = "") uses (sync, fx, clock)
```

Serves the rooms: a room's websocket at prefix/_xo/room?room=NAME,
and the browser's room client at prefix/_xo/room.js (xoRoom(url,
onframe) connects, calls onframe(view, tick, ack) with each view as a
Uint8Array, and answers an object whose send(input) sends an input
and answers its seq).

[Source: `std/ui.xo:4058`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L4058)

### RoomStats {#RoomStats}

```xo
pub struct RoomStats {
  pub open: Int
  pub ticks: Int
  pub step_us: Int
  pub late: Int
  pub snapshots: Int
}
```

What the rooms did: open rooms, ticks stepped, time in step and view
(microseconds), ticks that started late, and snapshots put.

[Source: `std/ui.xo:3765`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3765)

## Functions

### split_path {#split_path}

```xo
fn split_path(q: url.Values) -> (Str, url.Values)
```

[Source: `std/ui.xo:64`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L64)

### from_client {#from_client}

```xo
fn from_client[T: Json](v: T) -> T ! json.DecodeErr
```

[Source: `std/ui.xo:88`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L88)

### app {#app}

```xo
pub fn app[M, E](init: M, update: fn(M, E) -> M, view: fn(M) -> Html) -> App[M, E, ()]
```

An App whose Msgs all show at once (confirm says false for each).

[Source: `std/ui.xo:118`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L118)

### text {#text}

```xo
pub fn text(s: Str) -> Html
```

A text node.

[Source: `std/ui.xo:225`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L225)

### el {#el}

```xo
pub fn el(tag: Str, attrs: List[Attr] = [], kids: List[Html] = []) -> Html
```

An element. A tag is lower case letters, digits and `-`, starting with
a letter; `script`, `style`, `iframe`, `object` and `embed` are
refused (a fault at render), since a view never carries code.

[Source: `std/ui.xo:232`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L232)

### attr {#attr}

```xo
pub fn attr(name: Str, value: Str) -> Attr
```

An attribute. A name is lower case letters, digits and `-`, starting
with a letter, and never `on...` (event handlers are `on`); a fault at
render otherwise. A URL attribute (href, src, action, formaction)
whose scheme is not http, https, mailto or tel, or relative, renders
as `about:invalid#xo-unsafe` (html/template's rule).

[Source: `std/ui.xo:241`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L241)

### flag {#flag}

```xo
pub fn flag(name: Str, on: Bool) -> Attr
```

A boolean attribute (checked, disabled, selected, required, hidden,
open): rendered as `name=""` when on, left out when not (decision
0787). `ui.flag("checked", item.done)`. The client runtime keeps a
checkbox's, radio's and option's live state in step with it.

[Source: `std/ui.xo:249`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L249)

### not_found {#not_found}

```xo
pub fn not_found(page: Html) -> Html
```

The page for a path the view does not know (with_path_view,
with_user_path_view; task #1507): the Host answers it with status 404.
It marks page's root element (`data-xo-status="404"`); a text page is
wrapped in a div.

[Source: `std/ui.xo:257`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L257)

### refusal {#refusal}

```xo
pub fn refusal(attrs: List[Attr] = []) -> Html
```

Where the client runtime shows why the server refused this page's last
Msg (`refuse`, decision 0787): a `<p role="alert">` the runtime fills,
empty again after the next accepted Msg. The root element carries
`data-xo-refused-reason` too, for CSS.

[Source: `std/ui.xo:274`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L274)

### public_json {#public_json}

```xo
fn public_json[T: Json](status: Int, v: T) -> http.Response
```

[Source: `std/ui.xo:281`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L281)

### on {#on}

```xo
pub fn on[E: Json](event: Str, msg: E) -> Attr
```

An event that sends msg: `on("click", Msg.Add)` renders
`data-xo-click` holding msg as JSON, which the client runtime sends.

[Source: `std/ui.xo:287`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L287)

### on_user {#on_user}

```xo
pub fn on_user[UA: Json](event: Str, act: UA) -> Attr
```

An event that sends act to the principal's own state (App.with_user):
renders `data-xo-u` and the event (`data-xo-uclick`), queued apart from
shared Msgs and synced to every device of the principal. `field`
placeholders work as in `on`.

[Source: `std/ui.xo:295`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L295)

### name_ok {#name_ok}

```xo
fn name_ok(s: Str) -> Bool
```

[Source: `std/ui.xo:299`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L299)

### void_tag {#void_tag}

```xo
fn void_tag(t: Str) -> Bool
```

[Source: `std/ui.xo:319`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L319)

### url_attr {#url_attr}

```xo
fn url_attr(n: Str) -> Bool
```

[Source: `std/ui.xo:326`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L326)

### safe_url {#safe_url}

```xo
fn safe_url(v: Str) -> Bool
```

[Source: `std/ui.xo:330`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L330)

### render {#render}

```xo
pub fn render(h: Html) -> Str
```

The HTML text of a view.

[Source: `std/ui.xo:349`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L349)

### write_html {#write_html}

```xo
fn write_html(var b: BytesBuilder, h: Html)
```

[Source: `std/ui.xo:355`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L355)

### server {#server}

```xo
pub fn server[M, E, sx: Effects](app: App[M, E, sx], max_batch: Int = 256) -> Server[M, E, sx]
```

A server at the app's initial model. A reply carries at most
max_batch log entries (at least 1).

[Source: `std/ui.xo:508`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L508)

### memory_store {#memory_store}

```xo
pub fn memory_store() -> Store[sync]
```

A store in this process's memory: one instance, or tests of several
Scopes sharing it.

[Source: `std/ui.xo:700`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L700)

### scope {#scope}

```xo
pub fn scope[M: Json, E: Json, fx: Effects, sx: Effects](app: App[M, E, sx], store: Store[fx], key: Str = "", max_batch: Int = 256) -> Scope[M, E, fx, sx]
```

A Scope of store's log key, for app.

[Source: `std/ui.xo:788`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L788)

### ui_scope {#ui_scope}

```xo
fn ui_scope[M: Json, E: Json, fx: Effects, sx: Effects](app: App[M, E, sx], store: Store[fx], key: Str, max_batch: Int) -> Scope[M, E, fx, sx]
```

[Source: `std/ui.xo:792`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L792)

### dir_store {#dir_store}

```xo
pub fn dir_store(f: Fs, dir: Str) -> Store[fs]
```

A store in a directory (decision 0686): one directory per scope, a file
per batch named by its `after`, and `snapshot.json`. An append holds
the scope's file lock, checks the log ends at `after`, and renames the
batch into place, so processes on one host (or one shared file system
with working locks) share it and a reader never sees part of a batch.

[Source: `std/ui.xo:1021`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1021)

### sql_store {#sql_store}

```xo
pub fn sql_store[fx: Effects](db: sql.Db[fx], table: Str = "xo_ui_log") -> Store[(net.dial, fx)] ! Str uses (net.dial, fx)
```

A store in SQL tables (decision 0686): Postgres (or any std/sql
database), `table` for batches and `table_snap` for snapshots, both
created if missing. An append is one INSERT that writes the batch only
when the log ends at `after`; the key (scope, after) turns a race into
a lost append. Instances on any number of hosts share it.
Open db with max_idle at max_open: with sql.open's 2 a loaded Host
closes and redials connections until it runs out of local ports.

[Source: `std/ui.xo:1088`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1088)

### sql_create {#sql_create}

```xo
fn sql_create[fx: Effects](db: sql.Db[fx], q: Str) -> () ! Str uses (net.dial, fx)
```

[Source: `std/ui.xo:1152`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1152)

### sql_top {#sql_top}

```xo
fn sql_top[fx: Effects](db: sql.Db[fx], t: Str, ts: Str, scope: Str) -> Int ! Str uses (net.dial, fx)
```

[Source: `std/ui.xo:1166`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1166)

### sql_msg {#sql_msg}

```xo
fn sql_msg(e: sql.SqlErr) -> Str
```

[Source: `std/ui.xo:1178`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1178)

### fs_msg {#fs_msg}

```xo
fn fs_msg(e: FsErr) -> Str
```

[Source: `std/ui.xo:1182`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1182)

### object_store {#object_store}

```xo
pub fn object_store[fx: Effects](o: Objects[fx], prefix: Str = "xo-ui/") -> Store[(sync, fx)]
```

A store in a bucket (decision 0686): an object per batch named by the
scope (in hex) and its `after`, zero padded, and one snapshot object
per scope. An append is a conditional create: a writer appends only at
the end of the log it read, so the name is free exactly when the log
still ends there, and instances on any number of hosts share it with
no lock. Batches stay after a snapshot (a deleted name could be taken
again by a writer that had not seen it, so a bucket lifecycle rule
must not expire them); readers start at the snapshot's batch, so the
old ones are not read.

[Source: `std/ui.xo:1212`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1212)

### obj_dir {#obj_dir}

```xo
fn obj_dir(prefix: Str, scope: Str) -> Str
```

[Source: `std/ui.xo:1282`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1282)

### obj_name {#obj_name}

```xo
fn obj_name(after: Int) -> Str
```

[Source: `std/ui.xo:1287`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1287)

### obj_starts {#obj_starts}

```xo
fn obj_starts[fx: Effects](o: Objects[fx], d: Str, low: Int) -> List[Int] ! Str uses fx
```

[Source: `std/ui.xo:1292`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1292)

### note_from {#note_from}

```xo
fn note_from(froms: Mutex[Map[Str, Int]], scope: Str, from: Int)
```

[Source: `std/ui.xo:1305`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1305)

### obj_fetch {#obj_fetch}

```xo
fn obj_fetch[fx: Effects](o: Objects[fx], d: Str, scope: Str, ns: List[Int], after: Int) -> List[Batch] ! Str uses fx
```

[Source: `std/ui.xo:1314`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1314)

### obj_snap_decode {#obj_snap_decode}

```xo
fn obj_snap_decode(raw: Bytes) -> (Int, Batch) ! Str
```

[Source: `std/ui.xo:1327`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1327)

### dir_scope {#dir_scope}

```xo
fn dir_scope(f: Fs, dir: Str, scope: Str) -> Str ! Str uses fs
```

[Source: `std/ui.xo:1334`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1334)

### dir_name {#dir_name}

```xo
fn dir_name(after: Int) -> Str
```

[Source: `std/ui.xo:1341`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1341)

### dir_batches {#dir_batches}

```xo
fn dir_batches(f: Fs, d: Str) -> List[Int] ! Str uses fs.read
```

[Source: `std/ui.xo:1345`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1345)

### dir_top {#dir_top}

```xo
fn dir_top(f: Fs, d: Str) -> Int ! Str uses fs.read
```

[Source: `std/ui.xo:1358`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1358)

### dir_encode {#dir_encode}

```xo
fn dir_encode(b: Batch) -> Bytes
```

[Source: `std/ui.xo:1371`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1371)

### dir_decode {#dir_decode}

```xo
fn dir_decode(raw: Bytes) -> Batch ! Str
```

[Source: `std/ui.xo:1375`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1375)

### local_bus {#local_bus}

```xo
pub fn local_bus() -> Bus[sync]
```

A bus within this process: every Host given it hears the others.

[Source: `std/ui.xo:1400`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1400)

### local_bus_of {#local_bus_of}

```xo
fn local_bus_of(first: List[fn(Str, Int) uses sync]) -> Bus[sync]
```

[Source: `std/ui.xo:1406`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1406)

### pg_bus {#pg_bus}

```xo
pub fn pg_bus[fx: Effects](db: sql.Db[fx], tasks: task.Group, clock: Clock[clock], channel: Str = "xo_ui") -> Bus[(sync, net.dial, fx, clock)]
```

A bus over Postgres LISTEN/NOTIFY (decision 0686): publish tells this
instance's subscribers at once and queues a NOTIFY on `channel`
("version:scope") that a task sends, so the writer waits no round trip;
what queues while one query goes out is sent in the next, the newest
version per scope and up to 100 NOTIFYs a query. Open db with max_idle
at max_open (sql.open keeps 2 idle, as Go does): under load the pool
otherwise redials Postgres on most queries. The first subscribe starts a
task in tasks holding one connection that LISTENs and hands each notice
to the scope's subscribers. After every LISTEN (the first and each
reconnect, a second apart while the database is away) the subscribers
hear -1 and read the store, since notices sent meanwhile are lost.

[Source: `std/ui.xo:1431`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1431)

### pg_pending_put {#pg_pending_put}

```xo
fn pg_pending_put(var m: Map[Str, Int], scope: Str, v: Int)
```

[Source: `std/ui.xo:1495`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1495)

### pg_notify_batches {#pg_notify_batches}

```xo
fn pg_notify_batches(channel: Str, pending: Map[Str, Int]) -> List[(Str, List[sql.SqlValue])]
```

[Source: `std/ui.xo:1504`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1504)

### pg_listen {#pg_listen}

```xo
fn pg_listen[fx: Effects](db: sql.Db[fx], channel: Str, listening: Atomic[Int], deliver: fn(Str, Int) uses sync) -> () ! sql.SqlErr uses (sync, net.dial, fx)
```

[Source: `std/ui.xo:1526`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1526)

### replica {#replica}

```xo
pub fn replica[M, E, sx: Effects](app: App[M, E, sx], client: Str, model: M, ver: Int) -> Replica[M, E]
```

A replica for client starting from model at log version ver (the
state a server rendered page carries).

[Source: `std/ui.xo:1557`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1557)

### page {#page}

```xo
pub fn page[M: Json, E, sx: Effects](app: App[M, E, sx], model: M, ver: Int, title: Str = "", runtime_src: Str = "/_xo/ui.js", sync_url: Str = "/_xo/sync", css: Str = "", live_url: Str = "", wasm_url: Str = "", build: Str = "", seen: Str = "", query: Str = "", user: Str = "", uver: Int = 0, subset: Bool = false, base: Str = "") -> Str
```

A whole HTML document for model at log version ver: the rendered view
in `<div id="xo-ui">`, so the page reads before any script runs, and
the state as JSON in `<script type="application/json" id="xo-state">`
for the client runtime at runtime_src, which syncs with sync_url and,
when live_url is not "", listens there for new versions. css,
if any, goes in a `<style>` element in the head.

[Source: `std/ui.xo:1680`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1680)

### field {#field}

```xo
pub fn field(name: Str) -> Str
```

A placeholder for the value of the form field `name`, filled in by the
client runtime when the event fires: `on("submit",
Msg.Add(title: field("title")))` sends the form's `title` field. A
field the form lacks is "". Only Str fields of a Msg can hold one.

[Source: `std/ui.xo:1750`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1750)

### predict {#predict}

```xo
pub fn predict[M, E, sx: Effects](app: App[M, E, sx], input: ClientIn[M, E]) -> ClientOut
```

The view of the pending Msgs folded over the confirmed model, leaving
out those the App confirms (they wait for the server, as in a
Replica). The browser runs this, built for wasm, on every event.

[Source: `std/ui.xo:1808`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1808)

### client_main {#client_main}

```xo
pub fn client_main[M: Json, E: Json, sx: Effects](stdio: Stdio, app: App[M, E, sx]) -> () ! Str uses stdio
```

The main of an App's client program, built with `--targets=wasip1/wasm`
and given to `host(client: ...)`: reads a ClientIn as JSON on stdin and
writes the ClientOut as JSON on stdout.

[Source: `std/ui.xo:1843`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1843)

### serve_runtime {#serve_runtime}

```xo
pub fn serve_runtime(var r: http.Router, prefix: Str = "")
```

Serves the runtime at prefix/_xo/ui.js (a Host's mount does this for
its prefix): for server pages that load it without an App
(decision 0670). The stamped URL is runtime_url(prefix).

[Source: `std/ui.xo:1853`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1853)

### runtime_url {#runtime_url}

```xo
pub fn runtime_url(prefix: Str = "") -> Str
```

The stamped URL of the runtime served under prefix, for a server
page's script element (decision 0670).

[Source: `std/ui.xo:1871`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1871)

### plain {#plain}

```xo
pub fn plain(title: Str, body: Html, css: Str = "", prefix: Str = "") -> Str
```

A server page the runtime takes over (decision 0670): links, forms and
frames on it, and links to it from other such pages, work without a
full load. body is the page's content; css goes in a style element;
prefix is where the runtime is served (serve_runtime, or a Host's
mount).

[Source: `std/ui.xo:1880`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1880)

### runtime_stamp {#runtime_stamp}

```xo
fn runtime_stamp() -> Str
```

The runtime's stamp: a SHA-256 prefix of RUNTIME_JS.

[Source: `std/ui.xo:1898`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1898)

### cache_control {#cache_control}

```xo
fn cache_control(req: http.Request, v: Str) -> Str
```

Cache-Control for an asset whose current stamp is v: cached for good
when the request names that stamp (a new build has a new URL), else
revalidated, so an old or missing stamp never pins today's bytes.

[Source: `std/ui.xo:1905`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1905)

### accepts_gzip {#accepts_gzip}

```xo
fn accepts_gzip(v: Str) -> Bool
```

Whether an Accept-Encoding value accepts gzip (a `gzip` or `*` token
whose q is not 0).

[Source: `std/ui.xo:1911`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1911)

### commands {#commands}

```xo
pub fn commands[M, E, C, cx: Effects](tasks: task.Group, of: fn(M, E) -> List[C], run: fn(C) -> E? uses cx) -> Commands[M, E, cx]
```

Commands: of names the commands for a Msg from the model before it
(pure, like update; clients and predictions never call it) and run
performs one, answering the Msg to apply with its result (None: none).
A Msg the server refuses plans none.

[Source: `std/ui.xo:1970`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1970)

### host {#host}

```xo
pub fn host[M: Json, E: Json, cx: Effects, sx: Effects](app: App[M, E, sx], title: Str = "", css: Str = "", max_batch: Int = 256, client: Bytes = b"", auth: (fn(http.Request) -> Str? uses sync)? = None, allow: (fn(M, Str, E) -> Str?)? = None, redact: (fn(M, Str) -> M)? = None, signin_url: Str = "", keep: Int = 10000, scope_of: (fn(Str, Str) -> Str?)? = None, max_scopes: Int = 1000, commands: Commands[M, E, cx]? = None, subset: (fn(M, url.Values) -> M)? = None) -> Host[M, E, sync, sync, sync, cx, sx]
```

A host for app starting at app.init: one instance, its log in memory.
scope_of puts each page in a scope of its own (a room, a tenant, a
user), of which the instance keeps at most max_scopes.

[Source: `std/ui.xo:2108`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2108)

### host_with {#host_with}

```xo
pub fn host_with[M: Json, E: Json, fx: Effects, bx: Effects, lx: Effects, cx: Effects, sx: Effects](app: App[M, E, sx], store: Store[fx], bus: Bus[bx], scope: Str = "", title: Str = "", css: Str = "", max_batch: Int = 256, client: Bytes = b"", auth: (fn(http.Request) -> Str? uses sync)? = None, allow: (fn(M, Str, E) -> Str?)? = None, redact: (fn(M, Str) -> M)? = None, signin_url: Str = "", keep: Int = 10000, scope_of: (fn(Str, Str) -> Str?)? = None, max_scopes: Int = 1000, lease: Lease[lx]? = None, commands: Commands[M, E, cx]? = None, subset: (fn(M, url.Values) -> M)? = None) -> Host[M, E, fx, bx, lx, cx, sx] uses bx
```

A host whose scopes live in store, hearing other instances' appends on
bus (decision 0686): Hosts given one store and one bus act as one App
behind a load balancer. `scope` is the scope of every page without
scope_of. The Host performs what the store and bus perform (a memory
store: sync; a networked one: net).

[Source: `std/ui.xo:2121`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2121)

### waker {#waker}

```xo
fn waker[M: Json, E: Json, fx: Effects, sx: Effects](slots: Mutex[Map[Str, Slot[M, E, fx, sx]]], uslots: Mutex[Map[Str, Slot[Str, Str, fx, ()]]], subs: Mutex[Map[Int, Sub]]) -> fn(Str, Int) uses sync
```

[Source: `std/ui.xo:2132`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2132)

### host_core {#host_core}

```xo
fn host_core[M: Json, E: Json, fx: Effects, bx: Effects, lx: Effects, cx: Effects, sx: Effects](app: App[M, E, sx], st: Store[fx], b: Bus[bx], scope: Str, scope_of: (fn(Str, Str) -> Str?)?, max_scopes: Int, slots: Mutex[Map[Str, Slot[M, E, fx, sx]]], uslots: Mutex[Map[Str, Slot[Str, Str, fx, ()]]], subs: Mutex[Map[Int, Sub]], title: Str, css: Str, max_batch: Int, client: Bytes, auth: (fn(http.Request) -> Str? uses sync)?, allow: (fn(M, Str, E) -> Str?)?, redact: (fn(M, Str) -> M)?, signin_url: Str, keep: Int, subset: (fn(M, url.Values) -> M)?) -> Host[M, E, fx, bx, lx, cx, sx]
```

[Source: `std/ui.xo:2177`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2177)

### slot_in {#slot_in}

```xo
fn slot_in[M: Json, E: Json, fx: Effects, sx: Effects](slots: Mutex[Map[Str, Slot[M, E, fx, sx]]], app: App[M, E, sx], st: Store[fx], key: Str, mb: Int, cap: Int, t: Int, busy: Set[Str]) -> Slot[M, E, fx, sx]
```

[Source: `std/ui.xo:2231`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2231)

### lease_key {#lease_key}

```xo
fn lease_key(key: Str) -> Str
```

[Source: `std/ui.xo:2555`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2555)

### serve_live {#serve_live}

```xo
fn serve_live[M: Json, E: Json](h: Host[M, E], conn: websocket.WsConn, p: Str, key: Str, push: Str? = None, build: Str = "", q: Str = "")
```

[Source: `std/ui.xo:3064`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3064)

### game {#game}

```xo
pub fn game[S, I](init: fn(Str) -> S, step: fn(S, List[RoomEvent[I]]) -> S, view: fn(S, Str) -> Bytes) -> Game[S, I]
```

[Source: `std/ui.xo:3681`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3681)

### rooms {#rooms}

```xo
pub fn rooms[S: Json, I: Json, fx: Effects](g: Game[S, I], store: Store[fx], tasks: task.Group, clock: Clock[clock], hz: Int = 20, snapshot_ms: Int = 5000, idle_ms: Int = 10000, auth: (fn(http.Request) -> Str? uses sync)? = None, room_of: (fn(Str, Str) -> Str?)? = None) -> Rooms[S, I, fx]
```

Rooms of g whose snapshots go to store and whose tick tasks run in
tasks.

[Source: `std/ui.xo:3752`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3752)

### room_frame {#room_frame}

```xo
pub fn room_frame(last: Bytes, tick: Int, ack: Int, view: Bytes) -> Bytes
```

One frame a room sends a connection (decision 0695): a kind byte (0:
the whole view, 1: a delta from last), the tick and the newest input
seq of the connection's the state includes (uvarints), then the view
or the delta: the view's length, then runs of (bytes kept from last,
bytes that follow, those bytes), the rest kept from last. The smaller
of the two is sent.

[Source: `std/ui.xo:3920`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3920)

### room_view {#room_view}

```xo
pub fn room_view(last: Bytes, frame: Bytes) -> (Int, Int, Bytes)?
```

A room frame read against the view last read (room_frame): its tick,
ack and view; None when it is not a frame of that view.

[Source: `std/ui.xo:3972`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3972)

### serve_room {#serve_room}

```xo
fn serve_room[S: Json, I: Json, fx: Effects](r: Rooms[S, I, fx], conn: websocket.WsConn, key: Str, player: Str) uses (sync, fx, clock)
```

[Source: `std/ui.xo:4016`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L4016)
