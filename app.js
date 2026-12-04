"use strict";(()=>{var _={quiz:{quizId:"university",version:"1.0.0",title:"你的气质最符合哪种中国大学氛围",theme:"campus-atelier",dimensions:["campus_rhythm","learning_curiosity","campus_community"],dimensionLabels:{campus_rhythm:"校园节奏",learning_curiosity:"求知方式",campus_community:"同行氛围"},questions:[{id:"q01",prompt:"走进一座陌生校园，你最先想做什么？",options:[{id:"q01_o1",label:"先串好路线，把想看的地方逐一走到",weights:{campus_rhythm:1,learning_curiosity:.5,campus_community:.5}},{id:"q01_o2",label:"看看开放讲座、实验空间或新鲜展览",weights:{campus_rhythm:.5,learning_curiosity:1,campus_community:.5}},{id:"q01_o3",label:"找一处安静角落读书，感受日常气息",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:0}},{id:"q01_o4",label:"约同行的人边走边交换发现",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}}]},{id:"q02",prompt:"一场校园活动结束后，哪种余韵最让你满足？",options:[{id:"q02_o1",label:"和伙伴一起完成一件有趣的小事",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:1}},{id:"q02_o2",label:"把当天见闻慢慢整理成自己的笔记",weights:{campus_rhythm:0,learning_curiosity:.5,campus_community:.5}},{id:"q02_o3",label:"先看行程和时间，再决定要不要续场",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}},{id:"q02_o4",label:"听见不同领域的新想法，想继续追问",weights:{campus_rhythm:.5,learning_curiosity:1,campus_community:.5}}]},{id:"q03",prompt:"如果能旁听一门课，你会怎么选？",options:[{id:"q03_o1",label:"选节奏清晰、实践机会丰富的课",weights:{campus_rhythm:.5,learning_curiosity:0,campus_community:.5}},{id:"q03_o2",label:"找同学组队讨论，边讲边学",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}},{id:"q03_o3",label:"选一门跨学科、能打开新问题的课",weights:{campus_rhythm:1,learning_curiosity:.5,campus_community:.5}},{id:"q03_o4",label:"找一门适合沉下心长期钻研的课",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:1}}]},{id:"q04",prompt:"校园里突然多出一个空闲下午，你会？",options:[{id:"q04_o1",label:"先散步感受一下，再顺着心情安排",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}},{id:"q04_o2",label:"列个轻松清单，把几件想做的事都试试",weights:{campus_rhythm:1,learning_curiosity:.5,campus_community:.5}},{id:"q04_o3",label:"邀朋友一起探索没去过的角落",weights:{campus_rhythm:.5,learning_curiosity:1,campus_community:.5}},{id:"q04_o4",label:"留给一项正在深挖的兴趣，不赶进度",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:0}}]},{id:"q05",prompt:"面对一个感兴趣的新主题，你通常？",options:[{id:"q05_o1",label:"马上找资料、课程和相关活动",weights:{campus_rhythm:.5,learning_curiosity:1,campus_community:.5}},{id:"q05_o2",label:"找同伴聊聊，看看彼此如何理解",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:1}},{id:"q05_o3",label:"先专注读一两本可靠的入门材料",weights:{campus_rhythm:0,learning_curiosity:.5,campus_community:.5}},{id:"q05_o4",label:"从一个小实验或作品开始边做边学",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}}]},{id:"q06",prompt:"你更向往哪种校园公共空间？",options:[{id:"q06_o1",label:"可以安静阅读、长久停留的书桌区",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:1}},{id:"q06_o2",label:"适合伙伴协作、一起完成项目的工坊",weights:{campus_rhythm:.5,learning_curiosity:0,campus_community:.5}},{id:"q06_o3",label:"动线清楚、去哪里都方便的共享空间",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}},{id:"q06_o4",label:"能遇见新议题、随手加入讨论的开放空间",weights:{campus_rhythm:1,learning_curiosity:.5,campus_community:.5}}]},{id:"q07",prompt:"一周学习安排里，什么让你觉得舒服？",options:[{id:"q07_o1",label:"常有同学交流和一起实践的时段",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:0}},{id:"q07_o2",label:"专题之间有变化，能不断遇到新问题",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}},{id:"q07_o3",label:"目标明确、节奏利落，做完很有推进感",weights:{campus_rhythm:1,learning_curiosity:.5,campus_community:.5}},{id:"q07_o4",label:"保留足够独处时间，慢慢读深一些",weights:{campus_rhythm:.5,learning_curiosity:1,campus_community:.5}}]},{id:"q08",prompt:"你想把校园里的一项传统带给朋友，会选？",options:[{id:"q08_o1",label:"做个清晰小攻略，让第一次来的人也轻松",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}},{id:"q08_o2",label:"一起参加活动，在现场认识新伙伴",weights:{campus_rhythm:.5,learning_curiosity:1,campus_community:.5}},{id:"q08_o3",label:"推荐一条自己的安静散步与阅读路线",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:1}},{id:"q08_o4",label:"分享一个值得追问的讲座或小发现",weights:{campus_rhythm:0,learning_curiosity:.5,campus_community:.5}}]},{id:"q09",prompt:"做小组课题时，你最自然的贡献是？",options:[{id:"q09_o1",label:"把研究问题拆开，带着大家快速起步",weights:{campus_rhythm:1,learning_curiosity:.5,campus_community:.5}},{id:"q09_o2",label:"持续查证资料，把论证做扎实",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:1}},{id:"q09_o3",label:"连接成员想法，让协作更顺畅",weights:{campus_rhythm:.5,learning_curiosity:0,campus_community:.5}},{id:"q09_o4",label:"提出新的角度，让题目多一层可能",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}}]},{id:"q10",prompt:"毕业多年后，你希望记得怎样的校园日常？",options:[{id:"q10_o1",label:"有知己同行、共同完成作品的片段",weights:{campus_rhythm:.5,learning_curiosity:1,campus_community:.5}},{id:"q10_o2",label:"安静深耕、越读越有所得的时光",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:0}},{id:"q10_o3",label:"在陌生领域里重新发现好奇的瞬间",weights:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.5}},{id:"q10_o4",label:"不断尝试、不断展开的充实日子",weights:{campus_rhythm:1,learning_curiosity:.5,campus_community:.5}}]}],outcomes:[{id:"campus_rhythm_high",label:"清华大学·快步探索派",prototype:{campus_rhythm:.85,learning_curiosity:.5,campus_community:.5},freeSummary:`趣味匹配标签：清华大学·快步探索派。你偏爱有方向感的行动：先出发、边体验边修正。校园对你来说像一张可逐步点亮的地图，适合把课程、活动和小项目串成自己的路线。

可以按“一场活动、一段路线、一次回顾”安排半日校园体验；每到一处记下下一个好奇点，结束时只留下最想继续追问的一项。

名称只作为娱乐联想，不代表清华大学的实际校园、师生或教学情况，也不构成学校评价、招生判断或官方合作；这段描述只对应你的答题倾向。`,posterTheme:"campus-coral"},{id:"campus_rhythm_low",label:"北京大学·慢读深耕派",prototype:{campus_rhythm:.35,learning_curiosity:.5,campus_community:.5},freeSummary:`趣味匹配标签：北京大学·慢读深耕派。你更享受留白与持续投入。比起赶场，你愿意在一门课、一段阅读或一个兴趣里多停留一会儿，让理解慢慢长出来。

给自己一段不赶时间的阅读，再挑一条校园小路慢慢走；把注意到的细节写成三条线索，不用当天完成全部计划。

名称只作为娱乐联想，不代表北京大学的实际校园、师生或教学情况，也不构成学校评价、招生判断或官方合作；这段描述只对应你的答题倾向。`,posterTheme:"campus-ink"},{id:"learning_curiosity_high",label:"浙江大学·跨界提问派",prototype:{campus_rhythm:.5,learning_curiosity:.85,campus_community:.5},freeSummary:`趣味匹配标签：浙江大学·跨界提问派。你容易被新问题点亮，也愿意把不同领域的线索放在一起。校园像一座灵感交换站，偶遇的讲座、展览或讨论都可能成为下一段探索的起点。

遇到跨领域的讲座或展览，记下一个意外的问题，再找一份不同领域的材料对照；让两个线索围绕同一问题相遇。

名称只作为娱乐联想，不代表浙江大学的实际校园、师生或教学情况，也不构成学校评价、招生判断或官方合作；这段描述只对应你的答题倾向。`,posterTheme:"campus-citrus"},{id:"learning_curiosity_low",label:"复旦大学·专注研究派",prototype:{campus_rhythm:.5,learning_curiosity:.35,campus_community:.5},freeSummary:`趣味匹配标签：复旦大学·专注研究派。你倾向先选择一个值得的问题，再耐心把它弄明白。资料、练习与反复验证能带给你稳定的成就感。

记得偶尔走出熟悉主题，和不同背景的人聊一聊，新的连接常从那里出现。

选一门课程或兴趣，连续两周记下理解变化和仍不确定的点；再找伙伴讨论一次，检验自己的解释是否站得住。

名称只作为娱乐联想，不代表复旦大学的实际校园、师生或教学情况，也不构成学校评价、招生判断或官方合作；这段描述只对应你的答题倾向。`,posterTheme:"campus-indigo"},{id:"campus_community_high",label:"中山大学·同行共创派",prototype:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.8},freeSummary:`趣味匹配标签：中山大学·同行共创派。你重视一起做事的过程：分享观察、分工试验、互相补位。校园生活在你心里不只是个人路线，也是一群人共同创造的空间。

给独处和合作都留一点位置，能让你的投入更持久。

筹备小组项目时，先请每个人说出最想贡献的部分，再把共同目标写下来；你可以负责连接想法并在中途回看进展。

名称只作为娱乐联想，不代表中山大学的实际校园、师生或教学情况，也不构成学校评价、招生判断或官方合作；这段描述只对应你的答题倾向。`,posterTheme:"campus-mint"},{id:"campus_community_low",label:"武汉大学·独立自修派",prototype:{campus_rhythm:.5,learning_curiosity:.5,campus_community:.3},freeSummary:`趣味匹配标签：武汉大学·独立自修派。你常能从独立思考中找到方向，喜欢按自己的节奏组织知识与日常。安静、自主的校园片段会成为可靠的能量来源。

当想法已经成形时，不妨找一位伙伴交流，让成果拥有更多回声。

参加小组任务前先独立读完材料、准备两条具体问题；讨论后整理结论，再分享一条自己新发现的线索。

名称只作为娱乐联想，不代表武汉大学的实际校园、师生或教学情况，也不构成学校评价、招生判断或官方合作；这段描述只对应你的答题倾向。`,posterTheme:"campus-violet"}]},description:"看看哪种校园气质与你共鸣",edition:"免费在线版",resultArt:{campus_rhythm_high:"./result-art/campus_rhythm_high.webp?v=66b676438a336644",campus_rhythm_low:"./result-art/campus_rhythm_low.webp?v=1e183a85adca50b4",learning_curiosity_high:"./result-art/learning_curiosity_high.webp?v=27ede5dd733f7005",learning_curiosity_low:"./result-art/learning_curiosity_low.webp?v=765a3193491fe668",campus_community_high:"./result-art/campus_community_high.webp?v=030b5c5821f83f5c",campus_community_low:"./result-art/campus_community_low.webp?v=92f8780788855084"},directoryUrl:"https://xkingham.github.io/personaverse-hub/"};function U(e,t){return e<t?-1:e>t?1:0}function M(e,t,o){return e.reduce((a,s)=>{let c=t[s]-o[s];return a+c*c},0)}function x(e,t){let o=new Set(e.questions.map(n=>n.id)),s=Object.keys(t).filter(n=>!o.has(n));if(s.length)throw new Error(`Unknown question id: ${s.join(", ")}`);let c=e.questions.filter(n=>!(n.id in t));if(c.length)throw new Error(`Missing answers: ${c.map(n=>n.id).join(", ")}`);let i=Object.fromEntries(e.dimensions.map(n=>[n,0])),r={...i},d={...i};for(let n of e.questions){let p=new Set(n.options.map(l=>l.id)),y=n.options.find(l=>l.id===t[n.id]);if(!y||!p.has(t[n.id]))throw new Error(`Invalid option for question ${n.id}`);for(let l of e.dimensions){let g=n.options.map(h=>h.weights[l]);i[l]+=y.weights[l],r[l]+=Math.min(...g),d[l]+=Math.max(...g)}}return Object.fromEntries(e.dimensions.map(n=>{let p=d[n]-r[n];return[n,p===0?.5:Math.min(1,Math.max(0,(i[n]-r[n])/p))]}))}function k(e,t){if(!t.length)throw new Error("At least one outcome is required");let o=Object.keys(e);return t.map(a=>({outcome:a,distance:M(o,e,a.prototype)})).sort((a,s)=>a.distance-s.distance||U(a.outcome.id,s.outcome.id))[0].outcome}var v=e=>Math.round(e*100);function H(e,t){let o=Object.keys(e);return{overall:v(1-Math.sqrt(M(o,e,t)/o.length)),dimensions:o.map(a=>({id:a,answer:v(e[a]),reference:v(t[a]),similarity:v(1-Math.abs(e[a]-t[a]))}))}}function E(e){return e.trim().split(/\r?\n\s*\n/).map(t=>t.trim()).filter(Boolean)}var R={coral:"#edb09c",apricot:"#efc5a1",indigo:"#b6c3e5",ink:"#a6b3be",mint:"#bdd9c5",citrus:"#eed693",violet:"#d4c3e5",mist:"#cbd8dc",ocean:"#a7ccdb",rose:"#e6b8c2"};function q(e){return R[e.split("-").pop()??""]??R.coral}async function z(e,t,o,a=1){if(o)try{await o.decode()}catch{throw new Error("插画加载失败，请刷新页面后再生成海报。")}let s=document.createElement("canvas"),c=1080,i=1350;s.width=Math.round(c*a),s.height=Math.round(i*a);let r=s.getContext("2d");if(!r)throw new Error("此浏览器无法生成海报。");if(r.scale(s.width/c,s.height/i),r.fillStyle="#f5f1e8",r.fillRect(0,0,c,i),r.fillStyle="#202b3b",r.font="600 34px sans-serif",r.fillText("personaverse",88,112),r.font="30px sans-serif",r.fillText(e,88,212,904),r.fillStyle=q(t.posterTheme),o){let l=Math.max(904/o.naturalWidth,525/o.naturalHeight),g=904/l,h=525/l;r.drawImage(o,(o.naturalWidth-g)/2,(o.naturalHeight-h)/2,g,h,88,260,904,525),r.fillRect(88,785,904,16)}else r.beginPath(),r.arc(540,547,237,0,Math.PI*2),r.fill(),r.strokeStyle="#586473",r.lineWidth=3,r.beginPath(),r.ellipse(540,547,309,155,-.42,0,Math.PI*2),r.stroke(),r.fillStyle="#202b3b",r.textAlign="center",r.font="600 116px serif",r.fillText(Array.from(t.label)[0],540,583);r.fillStyle="#202b3b",r.textAlign="center",r.font="600 65px sans-serif",r.fillText(t.label,540,890,904),r.textAlign="left",r.font="32px sans-serif";let d=[],n="";for(let p of E(t.freeSummary)[0]??"")n&&r.measureText(n+p).width>895&&(d.push(n),n=""),n+=p;n&&d.push(n);for(let[p,y]of d.slice(0,5).entries()){let l=p===4&&d.length>5;r.fillText(l?y.slice(0,-1)+"…":y,88,991+p*50)}return r.font="24px sans-serif",r.fillText("仅供娱乐 · 每个人都有很多面",88,1262),s}async function P(e,t,o){let a=await z(e,t,o);return new Promise((s,c)=>{a.toBlob(i=>i?s(i):c(new Error("海报导出失败。")),"image/png")})}var C=`
  <section class="poster-preview" id="poster-preview" aria-labelledby="poster-title" hidden>
    <h2 id="poster-title" tabindex="-1">分享海报</h2>
    <p data-poster-status role="status"></p>
    <img data-poster-image alt="测评结果分享海报" width="1080" height="1350" hidden>
    <div class="poster-actions" data-poster-actions hidden>
      <a class="demo-primary" data-poster-download>下载 PNG</a>
      <button type="button" class="demo-secondary" data-poster-share hidden>分享图片</button>
      <a class="demo-secondary" data-poster-open target="_blank" rel="noopener noreferrer">打开原图</a>
    </div>
  </section>
`;function O(e,t,o,a,s){let c=e.querySelector("[data-poster]"),i=e.querySelector("#poster-preview"),r=i.querySelector("#poster-title"),d=i.querySelector("[data-poster-status]"),n=i.querySelector("[data-poster-image]"),p=i.querySelector("[data-poster-actions]"),y=i.querySelector("[data-poster-download]"),l=i.querySelector("[data-poster-open]"),g=i.querySelector("[data-poster-share]"),h;return c.addEventListener("click",async()=>{if(i.hidden=!1,c.setAttribute("aria-expanded","true"),r.focus(),!h){c.disabled=!0,d.textContent="正在生成海报…";try{let b=await P(o,a,s);if(!i.isConnected)return;if(h=URL.createObjectURL(b),n.src=h,n.hidden=!1,y.href=h,y.download=`personaverse-${t}.png`,l.href=h,p.hidden=!1,d.textContent="可下载 PNG，或长按图片保存。",typeof navigator.canShare=="function"&&typeof navigator.share=="function"){let L=[new File([b],y.download,{type:"image/png"})];navigator.canShare({files:L})&&(g.hidden=!1,g.addEventListener("click",async()=>{try{await navigator.share({files:L})}catch(T){T instanceof DOMException&&T.name==="AbortError"||(d.textContent="暂时无法分享，请下载 PNG 或长按图片保存。")}}))}}catch(b){d.textContent=h?"可下载 PNG，或长按图片保存。":b instanceof Error?b.message:"海报生成失败，请再试一次。"}finally{c.disabled=!1}}}),()=>{h&&URL.revokeObjectURL(h)}}var{quiz:f,description:W,edition:w,resultArt:A,directoryUrl:j}=_,u=(()=>{let e=document.querySelector("#app");if(!e)throw new Error("Demo root element is missing");return e})(),m=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),I=j?`<a class="demo-directory" href="${m(j)}">全部测评 <span aria-hidden="true">↗</span></a>`:"";function S(){let e=q(f.outcomes[0].posterTheme);u.innerHTML=`
    <header class="demo-header">
      <a class="demo-brand" href="./index.html" aria-label="测评首页"><span class="demo-mark" aria-hidden="true">P</span> PersonaVerse</a>
      <div class="demo-header-actions">${I}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-shell quiz-welcome">
      <div class="welcome-copy">
        <p class="welcome-details">${f.questions.length} 道单选题 · 约 2 分钟</p>
        <h1>${m(f.title)}</h1>
        <p class="welcome-description">${m(W)}。</p>
        <button type="button" class="demo-primary welcome-start" data-quiz="${m(f.quizId)}">开始测评 <span aria-hidden="true">→</span></button>
        <p class="welcome-details">无需注册 · 免费查看基础结果</p>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="welcome-ring"></div>
        <div class="welcome-core" style="background-color:${e}"></div>
      </div>
    </main>
    <footer class="demo-footer">结果仅供娱乐和自我观察。</footer>`,u.querySelector("[data-quiz]").addEventListener("click",()=>$(f))}function $(e,t=0,o={}){let a=e.questions[t];u.innerHTML=`
    <header class="demo-header"><button type="button" class="demo-back" data-home>← 返回测评首页</button><span class="demo-brand">personaverse</span><span class="demo-badge">${w}</span></header>
    <main class="demo-question"><div class="demo-step">${m(e.title)} <span>问题 ${t+1} / ${e.questions.length}</span></div><div class="demo-progress"><span style="width:${Math.round((t+1)/e.questions.length*100)}%"></span></div><div class="demo-eyebrow">QUESTION ${String(t+1).padStart(2,"0")}</div><h1>${m(a.prompt)}</h1><div class="demo-options">${a.options.map((s,c)=>`<button type="button" class="demo-option ${o[a.id]===s.id?"chosen":""}" data-option="${m(s.id)}" aria-pressed="${o[a.id]===s.id}"><span>${String.fromCharCode(65+c)}</span>${m(s.label)}</button>`).join("")}</div><p class="demo-error" role="alert" aria-live="polite"></p><div class="demo-controls"><button type="button" class="demo-secondary" data-prev ${t===0?"disabled":""}>← 上一题</button><button type="button" class="demo-primary" data-next>${t===e.questions.length-1?"查看我的结果":"下一题"} →</button></div><p class="demo-hint">没有标准答案。选那个最像此刻的你就好。</p></main><footer class="demo-footer">${w} · 答案只在当前页面内使用</footer>`,u.querySelectorAll("[data-option]").forEach(s=>s.addEventListener("click",()=>{o[a.id]=s.dataset.option,u.querySelectorAll("[data-option]").forEach(c=>{c.classList.remove("chosen"),c.setAttribute("aria-pressed","false")}),s.classList.add("chosen"),s.setAttribute("aria-pressed","true"),u.querySelector(".demo-error").textContent=""})),u.querySelector("[data-prev]")?.addEventListener("click",()=>{t>0&&$(e,t-1,o)}),u.querySelector("[data-next]")?.addEventListener("click",()=>{if(!o[a.id]){u.querySelector(".demo-error").textContent="先选一个答案，再继续吧。";return}if(t<e.questions.length-1){$(e,t+1,o);return}let s=x(e,o),c=k(s,e.outcomes);B(e,c,s)}),u.querySelector("[data-home]")?.addEventListener("click",S)}function V(e,t,o){return`<section class="match-details" aria-labelledby="match-title">
    <h2 id="match-title">各维度对照</h2>
    <p class="match-note">分数以 100 为满分。${o?"人物原型参考分由本站根据公开事迹设定。":"原型参考分由本站设定。"}</p>
    <table class="match-table" aria-label="作答与匹配原型的各维度分数">
      <thead><tr><th scope="col">维度</th><th scope="col">你的分数</th><th scope="col">原型分数</th><th scope="col">相似度</th></tr></thead>
      <tbody>${t.dimensions.map(({id:a,answer:s,reference:c,similarity:i})=>`<tr>
        <th scope="row">${m(e.dimensionLabels?.[a]??a)}${e.dimensionDescriptions?.[a]?`<small>${m(e.dimensionDescriptions[a])}</small>`:""}</th>
        <td>${s}</td><td>${c}</td><td>${i}%</td>
      </tr>`).join("")}</tbody>
    </table>
    <details class="match-method"><summary>相似度怎么算</summary>
      <p>维度相似度是满分减去该维度的绝对分差。整体相似度是满分减去所有维度分差的均方根，各维度等权。先计算再四舍五入，整体值以百分比显示。</p>
    </details>
  </section>`}function B(e,t,o){let a=q(t.posterTheme),s=Object.hasOwn(A,t.id)?A[t.id]:void 0,c=H(o,t.prototype),i=t.evidence;u.innerHTML=`
    <header class="demo-header">
      <button type="button" class="demo-back" data-home>← 返回测评首页</button>
      <div class="demo-header-actions">${I}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-result" style="--result-tone:${a}">
      <div class="demo-result-row">
        <div class="demo-result-heading">
          <p class="demo-result-kicker">${m(e.title)} · 测评结果</p>
          <h1 tabindex="-1">${m(t.label)}</h1>
          <p class="match-overview"><strong data-overall-match>${c.overall}%</strong><span>整体相似度</span></p>
        </div>
        ${s?`<figure class="demo-result-art" aria-hidden="true">
          <img data-result-art src="${m(s)}" width="768" height="512" alt="">
        </figure>`:""}
        <div class="demo-result-copy">
          <div class="demo-summary">${E(t.freeSummary).map(n=>`<p>${m(n)}</p>`).join("")}</div>
          ${i?`<p class="match-evidence">${m(i.note)} <a href="${m(i.url)}" target="_blank" rel="noopener noreferrer">${m(i.label)} ↗</a></p>`:""}
          <p class="demo-caveat">结果仅供娱乐和自我观察。</p>
          <button type="button" class="demo-primary" data-poster aria-controls="poster-preview" aria-expanded="false">保存或分享海报 ↓</button>
        </div>
      </div>
      ${C}
      ${V(e,c,!!i)}
      
    </main>
    <footer class="demo-footer">${w} · 不会上传你的答案 <span>© 2026 PersonaVerse</span></footer>`;let r=u.querySelector("[data-result-art]"),d=O(u,e.quizId,e.title,t,r);window.scrollTo(0,0),u.querySelector(".demo-result h1")?.focus({preventScroll:!0}),u.querySelector("[data-home]")?.addEventListener("click",()=>{d(),S()})}S();})();
