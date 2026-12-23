/* 줄바꿈 다듬기 (2026-12-23 대장 요청): 떨어지면 어색한 말(할 수 있습니다, 7월 3일, 3D 모델링 …)을 화면에서만 붙인다. 글 데이터는 그대로. */
const koGlue=(()=>{const N="\u00a0",J="\u2060",H="가-힣",R=[
 [new RegExp(`([${H}]) (수|줄)(는|도|가|밖에)? (있|없)`,"g"),(m,a,b,c,d)=>a+N+b+(c||"")+N+d],
 [new RegExp(`([${H}]지|[${H}]고) (않|못하|있)(?=[${H}])`,"g"),`$1${N}$2`],
 [new RegExp(`([${H}]) (때|것|적|뒤|중|만큼)(?=(는|은|이|가|을|를|도|에|에는|에도|까지|부터|만|입니다|이다)?([ .,·)]|$))`,"g"),`$1${N}$2`],
 [new RegExp(`(^|[ (])(안|못|한|두|세|네|더|잘|몇|각|이|그|약|총) (?=[${H}\\d])`,"g"),`$1$2${N}`],
 [/(\d년) (?=\d{1,2}월)/g,`$1${N}`],[/(\d월) (?=\d{1,2}일)/g,`$1${N}`],[/([가-힣]) (?=\d{1,3}(층|팀|호)(?![가-힣]))/g,`$1${N}`],
 [/(3D|라이노) (?=(모델링|프린|출력|보기)(?![가-힣]{3}))/g,`$1${N}`],[/(은) (?=9[25][50]?(?!\d))/g,`$1${N}`],
 [/ ([·→]) /g,`${N}$1 `],[/([^\s·])·(?=[^\s·])/g,`$1${J}·`],[/(\d)([–~])(?=\d)/g,`$1${J}$2${J}`],[/(["”’')\]%])(?=[가-힣])/g,`$1${J}`]],W=[/* 제목에서 갈라지던 말 */"절반 이상이","6개월 이상","시작해 볼","작품 완성","브랜드 창업 준비까지"];
 return s=>{if(!/[가-힣]/.test(s))return s;let t=s;for(const [a,b] of R)t=t.replace(a,b);for(const w of W)t=t.split(w).join(w.replace(/ /g,N));
  t=t.replace(/([^\s\u00a0]{1,9})[ ]([^\s\u00a0]{1,4})(\s*)$/,`$1${N}$2$3`);
  /* 붙인 말이 너무 길면 좁은 칸에서 넘치니 원래대로 */
  return t.split(/( |\n)/).map(c=>c.includes(N)&&c.replace(/\u2060/g,"").split("·").some(x=>x.length>17)?c.split(N).join(" "):c).join("")}})();
(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode())L.push(n);L.forEach(n=>{if(n.nodeValue.length<8||n.parentElement.closest("script,style,pre,code"))return;const t=koGlue(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t})})();
