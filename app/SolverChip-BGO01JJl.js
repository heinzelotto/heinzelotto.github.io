import{z as C,u as m,a as E,en as F,eo as O,q as x,ep as T,eq as N,er as b,es as D,et as R,eu as y,ev as _,ew as j,ex as z,ey as B,ez as P,eA as q,aM as w,eB as I,eC as M,eD as U,eE as W,ek as G}from"./styles-BfcTm7Fs.js";const H=w.en;function J({id:a,vocab:g}){var d,h,p,v;const e=C(n=>n.index.get(a)),k=m(n=>n.analysis.statements),t=m(n=>n.analysis.byId.get(a)),$=E(n=>n.overrides[a]),o=F(a),r=O(a);if(o!==null)return x.jsx("span",{className:"chip chip--solved chip--silent",title:o,children:"—"});if(!e||e.solved===null)return null;const i=(t==null?void 0:t.kind)==="evidence"&&t.strength?T($,e.authored,t.strength.value,((d=t.strength.opposed)==null?void 0:d.value)??null,N(t.children)):null,c=(t==null?void 0:t.kind)==="evidence"&&i?b(D(t.trailingComment,i.strength,i.opposed)):(t==null?void 0:t.kind)==="statement"&&t.marginal?R(y(t.marginal.value,((h=t.marginal.opposed)==null?void 0:h.value)??null)):null,l=e.spectator===!0,s=e.kind==="statement"&&e.authored===null&&!l?_(k).get(a)??null:null,A=s===null?null:Math.abs(j(s,e.solved)),S=l?z:e.kind==="statement"?"marginal":"in-force rate",u=((p=e.set)==null?void 0:p.shape)==="pair"?B(e.set):e.authored!==null?e.authored.toFixed(2):null,L=P(e,s),f=`${q(g??H,u,e.solved.toFixed(2),l)}
implied ${S} ${e.solved.toFixed(3)}`+(e.authored!==null?`
authored ${u}, ${e.set?I(e.solved,e.set):`tension ${((v=e.delta)==null?void 0:v.toFixed(3))??"—"}`}`:s!==null?`
authors’ check ${M(s)}, badge ${A.toFixed(3)}`+(s.lo===s.hi?"":" (zero inside the check interval)"):`
this reasoning link authors no number`)+(l?`
${U}`:"")+(c!==null?`
${c}`:"")+(r!==null?`
${r}`:"")+`
${W}`;return x.jsx("span",{className:"chip chip--solved"+(l?" chip--spectator":""),style:{color:G(L,"var(--text-dim-bench)")},title:f,children:e.solved.toFixed(2)})}export{J as default};
