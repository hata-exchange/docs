(globalThis.webpackChunkdocusaurus_docs||=[]).push([[6473],{78312(e,o,t){"use strict";t.d(o,{A:()=>u});var n=t(96540),i=t(42253),a=t(28774),r=t(98362),s=t.n(r),d=t(74070),c=t.n(d);const p=t(16065).Ay.button`
  background-color: #F7A60F;
  color: #0B0B0E;
  padding: 4px 12px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: #FAB83C;
  }
`;var l=t(74848);const u={...i.A,Link:a.default,Tabs:s(),TabItem:c(),Button:p,APIEndpoint:function({method:e,url:o}){const[t,i]=(0,n.useState)(!1);return(0,l.jsxs)("span",{className:`api-endpoint api-endpoint--${e.toLowerCase()}`,children:[(0,l.jsx)("span",{className:"api-endpoint__method",children:e}),(0,l.jsx)("code",{className:"api-endpoint__url",children:o}),(0,l.jsx)("button",{className:"api-endpoint__copy"+(t?" api-endpoint__copy--copied":""),onClick:()=>{if(navigator.clipboard)navigator.clipboard.writeText(o).then(()=>{i(!0),setTimeout(()=>i(!1),2e3)});else{const e=document.createElement("textarea");e.value=o,document.body.appendChild(e),e.select(),document.execCommand("copy"),document.body.removeChild(e),i(!0),setTimeout(()=>i(!1),2e3)}},title:"Copy path to clipboard","aria-label":"Copy path to clipboard",children:t?(0,l.jsx)("span",{children:"\u2713 Copied"}):(0,l.jsxs)("span",{children:[(0,l.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{verticalAlign:"middle",marginRight:"3px"},children:[(0,l.jsx)("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2",ry:"2"}),(0,l.jsx)("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),"Copy"]})})]})}}},50477(){},42634(){},28202(){}}]);