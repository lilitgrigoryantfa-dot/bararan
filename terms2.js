/* Բառարանի տերմինները (մաս 2) */

const pcAt=(p,O)=>`(${fmt((p[0]-O[0])/U)}; ${fmt((O[1]-p[1])/U)})`;
const RT_PTS={A:[60,240],C:[320,240],B:[320,90]};
function rtFix(S){const n=perp(unit(sub(S.C,S.A)));let t=dot(sub(S.B,S.C),n);if(Math.abs(t)<20)t=t<0?-20:20;S.B=add(S.C,mul(n,t));}
function rtBase(P,d){const {A,B,C}=P;d.poly([A,B,C]);d.right(C,A,B,12);d.angle(A,C,B,34,'arc1');
  d.text(add(A,mul(unit(add(unit(sub(B,A)),unit(sub(C,A)))),50)),'α','lbl r');return ang(A,B,C)}

// վեկտորների փոխդասավորություն (a = AB, b = CD)
function VREL(pts,focus){return {pts,snap:true,nolabels:true,
  hint:'Շարժիր վեկտորների սկիզբներն ու ծայրերը և հետևիր աղյուսակին։',
  draw(P,d){const {A,B,C,D}=P,a=vc(A,B),b=vc(C,D),za=!a[0]&&!a[1],zb=!b[0]&&!b[1];
   const cr=a[0]*b[1]-a[1]*b[0],dt=a[0]*b[0]+a[1]*b[1],col=!za&&!zb&&Math.abs(cr)<1e-9;
   if(col){d.line(A,B,'dash');d.line(C,D,'dash')}
   d.arrow(A,B,COL.geo,3.4);d.arrow(C,D,COL.geo2,3.4);
   if(!za)d.vlabel(add(mid(A,B),mul(perp(unit(sub(B,A))),-18)),'a','lbl g');if(!zb)d.vlabel(add(mid(C,D),mul(perp(unit(sub(D,C))),-18)),'b','lbl p');
   const eq=a[0]===b[0]&&a[1]===b[1],op=a[0]===-b[0]&&a[1]===-b[1];
   const all={col:['Համագի՞ծ են',yes(col)],co:['Համուղղվա՞ծ են',yes(col&&dt>0)],anti:['Հակուղղվա՞ծ են',yes(col&&dt<0)],
     eq:['Հավասա՞ր են',yes(!za&&eq)],op:['Հակադի՞ր են',yes(!za&&op)],len:['|[[a]]| և |[[b]]|',fmt(len(a),2)+' և '+fmt(len(b),2)]};
   return [['[[a]]',vstr(a)],['[[b]]',vstr(b)],...focus.map(k=>all[k])]}}}

// 3D օգնականներ
const pyrData=(base,apex)=>{const n=base.length;const F=[[...Array(n).keys()]];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n]);return {Vs:[...base,apex],F}};
const avg3=Vs=>Vs.reduce((t,v)=>t.map((x,i)=>x+v[i]/Vs.length),[0,0,0]);
function prismOrPyr(t,n,h){if(t===0){const {Vs,F}=prismData(ngon(n,1.6,-h/2),[0,h,0]);return {Vs,F,bases:[F[0],F[1]],lat:[...Array(n)].map((_,i)=>[i,i+n])}}
  const {Vs,F}=pyrData(ngon(n,1.8,-h/2),[0,h/2,0]);return {Vs,F,bases:[F[0]],lat:[...Array(n)].map((_,i)=>[i,n])}}
const circum=(A,B,C)=>{const d=2*(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1]));if(Math.abs(d)<1e-6)return null;
  const a=A[0]**2+A[1]**2,b=B[0]**2+B[1]**2,c=C[0]**2+C[1]**2;
  return [(a*(B[1]-C[1])+b*(C[1]-A[1])+c*(A[1]-B[1]))/d,(a*(C[0]-B[0])+b*(A[0]-C[0])+c*(B[0]-A[0]))/d]};

// միավոր կիսաշրջանագիծ
const UO=[200,250],UR=150;
function unitFix(S){let t=Math.atan2(UO[1]-S.M[1],S.M[0]-UO[0]);if(t<0)t=S.M[0]>UO[0]?0:Math.PI;S.M=[UO[0]+UR*Math.cos(t),UO[1]-UR*Math.sin(t)];}
function unitBase(P,d){const M=P.M;d.arrow([28,UO[1]],[392,UO[1]],COL.muted,1.6);d.arrow([UO[0],292],[UO[0],60],COL.muted,1.6);
  d.s+=`<path class="base" d="M${UO[0]-UR} ${UO[1]}A${UR} ${UR} 0 0 1 ${UO[0]+UR} ${UO[1]}"/>`;
  [[UO[0]+UR,UO[1]+15,'1'],[UO[0]-UR,UO[1]+15,'−1'],[UO[0]-12,UO[1]-UR-10,'1'],[UO[0]-12,UO[1]+15,'O']].forEach(([x,y,t])=>d.text([x,y],t,'lbl sm'));
  d.text([380,UO[1]-14],'x','lbl sm');d.text([UO[0]+14,66],'y','lbl sm');
  const al=Math.atan2(UO[1]-M[1],M[0]-UO[0]);if(al>0.02&&al<Math.PI-0.02)d.angle(UO,[UO[0]+UR,UO[1]],M,30,'arc1');
  d.seg(UO,M,'base');return al}

TERMS.push(
/* ================= Եռանկյունաչափություն ================= */
{id:'kosinus',name:'Կոսինուս',topic:'trig',ru:'косинус',en:'cosine',
 def:'Ուղղանկյուն եռանկյան սուր անկյան կոսինուս է կոչվում այդ անկյանը կից էջի հարաբերությունը ներքնաձիգին։',
 prop:'Սուր անկյան կոսինուսը կախված է միայն անկյան մեծությունից։ cos α = sin(90° − α), sin²α + cos²α = 1։',
 hint:'Փոխիր եռանկյան չափերը՝ պահելով α-ն․ AC ։ AB հարաբերությունը չի փոխվի։',
 pts:RT_PTS, fix:rtFix,
 draw(P,d){const {A,B,C}=P,al=rtBase(P,d);d.seg(A,C,'geo');d.seg(A,B,'geo2');
  return [['α',fmt(al)+'°'],['AC (կից էջ)',L(A,C)],['AB (ներքնաձիգ)',L(A,B)],['AC ։ AB',fmt(dist(A,C)/dist(A,B),3)],['cos α',fmt(Math.cos(al*Math.PI/180),3)]]}},

{id:'kotangens',name:'Կոտանգենս',topic:'trig',ru:'котангенс',en:'cotangent',
 def:'Ուղղանկյուն եռանկյան սուր անկյան կոտանգենս է կոչվում այդ անկյանը կից էջի հարաբերությունը դիմացի էջին։',
 prop:'ctg α = cos α ։ sin α = 1 ։ tg α։ Սուր անկյան կոտանգենսը կախված է միայն անկյան մեծությունից։',
 hint:'Փոխիր եռանկյունը և համեմատիր AC ։ BC հարաբերությունը ctg α-ի հետ։',
 pts:RT_PTS, fix:rtFix,
 draw(P,d){const {A,B,C}=P,al=rtBase(P,d);d.seg(A,C,'geo');d.seg(B,C,'geo2');
  return [['α',fmt(al)+'°'],['AC (կից էջ)',L(A,C)],['BC (դիմացի էջ)',L(B,C)],['AC ։ BC',fmt(dist(A,C)/dist(B,C),3)],['ctg α',fmt(1/Math.tan(al*Math.PI/180),3)]]}},

{id:'ankyan-sinus',name:'Անկյան սինուս',topic:'trig',ru:'синус угла',en:'sine of an angle',
 def:'0°-ից 180° α անկյան սինուս է կոչվում միավոր կիսաշրջանագծի այն M կետի օրդինատը, որի համար OM շառավիղը Ox առանցքի դրական ուղղության հետ կազմում է α անկյուն։',
 prop:'0 ≤ sin α ≤ 1 և sin(180° − α) = sin α։ Սուր անկյան համար այս սահմանումը համընկնում է ուղղանկյուն եռանկյան միջոցով տրվածի հետ։',
 hint:'Շարժիր M կետը կիսաշրջանագծով․ նրա օրդինատը sin α-ն է։',
 pts:{M:[UO[0]+UR*Math.cos(1),UO[1]-UR*Math.sin(1)]}, fix:unitFix, center:()=>UO,
 draw(P,d){const al=unitBase(P,d),M=P.M,F=[M[0],UO[1]];d.seg(F,M,'geo');d.seg(UO,F,'dash');d.dot(F,'cdot',3);
  return [['α',fmt(al*180/Math.PI)+'°'],['M',`(${fmt(Math.cos(al),3)}; ${fmt(Math.sin(al),3)})`],['sin α (M-ի օրդինատը)',fmt(Math.sin(al),3)]]}},

{id:'ankyan-kosinus',name:'Անկյան կոսինուս',topic:'trig',ru:'косинус угла',en:'cosine of an angle',
 def:'0°-ից 180° α անկյան կոսինուս է կոչվում միավոր կիսաշրջանագծի այն M կետի աբսցիսը, որի համար OM շառավիղը Ox առանցքի դրական ուղղության հետ կազմում է α անկյուն։',
 prop:'−1 ≤ cos α ≤ 1 և cos(180° − α) = −cos α։ Բութ անկյան կոսինուսը բացասական է։',
 hint:'Շարժիր M կետը․ երբ α-ն դառնում է բութ, cos α-ն դառնում է բացասական։',
 pts:{M:[UO[0]+UR*Math.cos(1),UO[1]-UR*Math.sin(1)]}, fix:unitFix, center:()=>UO,
 draw(P,d){const al=unitBase(P,d),M=P.M,F=[M[0],UO[1]];d.seg(M,F,'dash');d.seg(UO,F,'geo');d.dot(F,'cdot',3);
  return [['α',fmt(al*180/Math.PI)+'°'],['M',`(${fmt(Math.cos(al),3)}; ${fmt(Math.sin(al),3)})`],['cos α (M-ի աբսցիսը)',fmt(Math.cos(al),3)]]}},

/* ================= Կոորդինատներ ================= */
{id:'koordinatayin-hamakarg',name:'Կոորդինատների ուղղանկյուն համակարգ',topic:'coord',ru:'прямоугольная система координат',en:'rectangular coordinate system',
 def:'Կոորդինատների ուղղանկյուն համակարգ է կոչվում O կետում հատվող երկու փոխուղղահայաց կոորդինատային ուղիղների զույգը։ Ox-ը աբսցիսների առանցքն է, Oy-ը՝ օրդինատների առանցքը, O-ն՝ կոորդինատների սկզբնակետը։',
 prop:'Հարթության յուրաքանչյուր կետի համապատասխանում է թվերի միակ զույգ՝ նրա կոորդինատները (x; y)։ Առանցքները հարթությունը բաժանում են չորս քառորդի։',
 hint:'Շարժիր M կետը տարբեր քառորդներով։',
 pts:{M:[280,80]}, snap:true,
 draw(P,d){const O=[200,160],M=P.M;d.axes(O);[[300,60,'I'],[100,60,'II'],[100,262,'III'],[300,262,'IV']].forEach(([x,y,t])=>d.text([x,y],t,'lbl p'));
  d.seg([M[0],O[1]],M,'dash');d.seg([O[0],M[1]],M,'dash');
  const x=(M[0]-O[0])/U,y=(O[1]-M[1])/U,q=!x||!y?'առանցքի վրա':x>0&&y>0?'I':x<0&&y>0?'II':x<0?'III':'IV';
  return [['M',pcAt(M,O)],['Քառորդ',q]]}},

{id:'keti-abscis',name:'Կետի աբսցիս',topic:'coord',ru:'абсцисса точки',en:'abscissa of a point',
 def:'Կետի աբսցիս է կոչվում նրա առաջին կոորդինատը՝ այդ կետից Ox առանցքին տարված ուղղահայացի հիմքի կոորդինատը Ox առանցքի վրա։',
 prop:'Oy առանցքի բոլոր կետերի աբսցիսը 0 է։ Oy առանցքից աջ գտնվող կետերի աբսցիսը դրական է, ձախ գտնվողներինը՝ բացասական։',
 hint:'Շարժիր M կետը և հետևիր նրա աբսցիսին։',
 pts:{M:[240,120]}, snap:true,
 draw(P,d){const M=P.M,F=[M[0],O2[1]];d.axes(O2);d.seg(M,F,'dash');d.seg(O2,F,'geo');d.dot(F,'gdot',5);
  d.text(add(F,[0,O2[1]>M[1]?-14:14]),'x = '+fmt((M[0]-O2[0])/U),'lbl g');
  return [['M',pc(M)],['Աբսցիս՝ x',fmt((M[0]-O2[0])/U)]]}},

{id:'keti-ordinat',name:'Կետի օրդինատ',topic:'coord',ru:'ордината точки',en:'ordinate of a point',
 def:'Կետի օրդինատ է կոչվում նրա երկրորդ կոորդինատը՝ այդ կետից Oy առանցքին տարված ուղղահայացի հիմքի կոորդինատը Oy առանցքի վրա։',
 prop:'Ox առանցքի բոլոր կետերի օրդինատը 0 է։ Ox առանցքից վերև գտնվող կետերի օրդինատը դրական է, ներքև գտնվողներինը՝ բացասական։',
 hint:'Շարժիր M կետը և հետևիր նրա օրդինատին։',
 pts:{M:[240,120]}, snap:true,
 draw(P,d){const M=P.M,F=[O2[0],M[1]];d.axes(O2);d.seg(M,F,'dash');d.seg(O2,F,'geo');d.dot(F,'gdot',5);
  d.text(add(F,[M[0]>O2[0]?-34:34,0]),'y = '+fmt((O2[1]-M[1])/U),'lbl g');
  return [['M',pc(M)],['Օրդինատ՝ y',fmt((O2[1]-M[1])/U)]]}},

{id:'mijnaketi-koordinatner',name:'Հատվածի միջնակետի կոորդինատներ',topic:'coord',ru:'координаты середины отрезка',en:'midpoint coordinates',
 def:'Հատվածի միջնակետի յուրաքանչյուր կոորդինատ հավասար է հատվածի ծայրակետերի համապատասխան կոորդինատների կիսագումարին։',
 prop:'Եթե A(x₁; y₁) և B(x₂; y₂), ապա AB հատվածի M միջնակետն ունի M((x₁ + x₂)/2; (y₁ + y₂)/2) կոորդինատները։',
 hint:'Շարժիր A և B կետերը․ M-ը միշտ մեջտեղում է։',
 pts:{A:[120,200],B:[320,80]}, snap:true,
 draw(P,d){const {A,B}=P,M=mid(A,B);d.axes(O2);d.seg(A,B,'base');d.tick(A,M);d.tick(M,B);
  [A,B].forEach(p=>d.seg([p[0],O2[1]],p,'dash'));d.seg([M[0],O2[1]],M,'geo');d.dot(M,'gdot',5);d.label(M,'M',add(M,perp(unit(sub(B,A)))));
  return [['A',pc(A)],['B',pc(B)],['M',pc(M)]]}},

/* ================= Նմանություն ================= */
...(()=>{const base={pts:{A:[30,250],B:[80,130],C:[170,250]},params:[{k:'k',label:'Նմանության գործակից՝ k',min:.5,max:1.5,step:.05,val:1.25}],
  hint:'Փոխիր ABC եռանկյունը և k գործակիցը։'};
  const fig=(P,d,p)=>{const {A,B,C}=P,k=p.k,A1=[205,270],T=X=>add(A1,mul(sub(X,A),k)),B1=T(B),C1=T(C);
   d.poly([A,B,C]);d.poly([A1,B1,C1],'fill2');d.angle(A,B,C,22,'arc1');d.angle(A1,B1,C1,22,'arc1');d.angle(B,C,A,18,'arc2');d.angle(B1,C1,A1,18,'arc2');
   const g=ctrOf(A1,B1,C1);[[A1,'A₁'],[B1,'B₁'],[C1,'C₁']].forEach(([q,t])=>d.label(q,t,g));return {A1,B1,C1}};
  return [
  {...base,id:'nman-erankyunner',name:'Նման եռանկյուններ',topic:'sim',ru:'подобные треугольники',en:'similar triangles',
   def:'Երկու եռանկյուններ կոչվում են նման, եթե նրանց անկյունները համապատասխանաբար հավասար են, և մի եռանկյան կողմերը համեմատական են մյուս եռանկյան համապատասխան կողմերին։',
   prop:'Եռանկյունների նմանության հայտանիշներ՝ ըստ երկու անկյան, ըստ երկու կողմի և դրանցով կազմված անկյան, ըստ երեք կողմի։',
   draw(P,d,p){const {A,B,C}=P,{A1,B1,C1}=fig(P,d,p);
    return [['∠A = ∠A₁',fmt(ang(A,B,C))+'° = '+fmt(ang(A1,B1,C1))+'°'],['∠B = ∠B₁',fmt(ang(B,A,C))+'° = '+fmt(ang(B1,A1,C1))+'°'],['A₁B₁ ։ AB',fmt(dist(A1,B1)/dist(A,B),2)],['B₁C₁ ։ BC',fmt(dist(B1,C1)/dist(B,C),2)],['A₁C₁ ։ AC',fmt(dist(A1,C1)/dist(A,C),2)]]}},
  {...base,id:'nmanutyan-gorcakic',name:'Նմանության գործակից',topic:'sim',ru:'коэффициент подобия',en:'similarity ratio',
   def:'Նման եռանկյունների համապատասխան կողմերի հարաբերությանը հավասար k թիվը կոչվում է նմանության գործակից։',
   prop:'Նման եռանկյունների պարագծերի հարաբերությունը հավասար է k-ի, իսկ մակերեսների հարաբերությունը՝ k²-ու։',
   draw(P,d,p){const {A,B,C}=P,{A1,B1,C1}=fig(P,d,p),per=(a,b,c)=>dist(a,b)+dist(b,c)+dist(c,a),ar=(a,b,c)=>Math.abs(cross(sub(b,a),sub(c,a)))/2;
    return [['k = A₁B₁ ։ AB',fmt(dist(A1,B1)/dist(A,B),2)],['P₁ ։ P',fmt(per(A1,B1,C1)/per(A,B,C),2)],['S₁ ։ S',fmt(ar(A1,B1,C1)/ar(A,B,C),3)],['k²',fmt(p.k**2,3)]]}}]})(),

{id:'hamematakan-hatvacner',name:'Համեմատական հատվածներ',topic:'sim',ru:'пропорциональные отрезки',en:'proportional segments',
 def:'AB և CD հատվածները կոչվում են համեմատական A₁B₁ և C₁D₁ հատվածներին, եթե AB ։ A₁B₁ = CD ։ C₁D₁։',
 prop:'Անկյան կողմերը հատող զուգահեռ ուղիղներն անկյան կողմերի վրա անջատում են համեմատական հատվածներ (Թալեսի ընդհանրացված թեորեմ)։',
 hint:'Շարժիր կետերը․ զուգահեռ ուղիղների դեպքում հարաբերությունները միշտ հավասար են։',
 pts:{Q:[330,40],A:[150,250],B:[300,250],'A₁':[125,165]},
 fix(S){const O=[40,250];['A','B'].forEach(k=>S[k]=[Math.max(70,S[k][0]),O[1]]);const u=unit(sub(S.Q,O));S['A₁']=add(O,mul(u,Math.max(25,dot(sub(S['A₁'],O),u))));},
 draw(P,d){const O=[40,250],{Q,A,B}=P,A1=P['A₁'],u=unit(sub(Q,O)),w=sub(A1,A),cw=cross(u,w),t=Math.abs(cw)<1e-9?0:cross(sub(B,O),w)/cw,B1=add(O,mul(u,t));
  d.ray(O,[400,250]);d.ray(O,Q);d.line(A,A1,'geo2');if(t>0)d.line(B,B1,'geo2');
  d.seg(O,A,'geo');d.seg(O,A1,'geo');d.dot(O,'cdot');d.label(O,'O',[60,200]);if(t>0){d.dot(B1,'cdot');d.label(B1,'B₁',add(B1,[30,20]))}
  const r=(a,b)=>t>0?fmt(a/b,3):'—';
  return [['OA ։ OA₁',r(dist(O,A),dist(O,A1))],['AB ։ A₁B₁',r(dist(A,B),dist(A1,B1))],['OB ։ OB₁',r(dist(O,B),dist(O,B1))]]}},

{id:'hamematakan-mijin',name:'Համեմատական միջին',topic:'sim',ru:'среднее пропорциональное',en:'geometric mean',
 def:'a և b հատվածների համեմատական միջին է կոչվում այն x հատվածը, որի համար a ։ x = x ։ b, այսինքն՝ x = √(a·b)։',
 prop:'Ուղղանկյուն եռանկյան ուղիղ անկյան գագաթից տարված բարձրությունը ներքնաձիգի այն հատվածների համեմատական միջինն է, որոնց բաժանում է ներքնաձիգը՝ CH = √(AH·HB)։',
 hint:'Շարժիր C կետը կիսաշրջանագծով։',
 pts:{C:[150,98]}, center:()=>[200,230],
 fix(S){const O=[200,230];let th=Math.atan2(S.C[1]-O[1],S.C[0]-O[0]);if(th>-0.1)th=S.C[0]>O[0]?-0.1:-Math.PI+0.1;th=Math.max(-Math.PI+0.1,Math.min(-0.1,th));S.C=[O[0]+140*Math.cos(th),O[1]+140*Math.sin(th)];},
 draw(P,d){const A=[60,230],B=[340,230],C=P.C,H=foot(C,A,B);d.s+=`<path class="dash" d="M60 230A140 140 0 0 1 340 230"/>`;
  d.poly([A,C,B]);d.seg(C,H,'geo');d.seg(A,H,'geo2');d.seg(H,B,'geo2');d.right(H,C,B,10);d.right(C,A,B,10);d.dot(H,'cdot');
  d.label(A,'A',[200,200]);d.label(B,'B',[200,200]);d.label(H,'H',C);
  const ah=dist(A,H)/U,hb=dist(H,B)/U;return [['AH',fmt(ah,2)],['HB',fmt(hb,2)],['CH',L(C,H)],['√(AH·HB)',fmt(Math.sqrt(ah*hb),2)]]}},

/* ================= Համաչափություն ================= */
{id:'hamachap-keter',name:'Համաչափ կետեր',topic:'sym',ru:'симметричные точки',en:'symmetric points',
 def:'A և A₁ կետերը կոչվում են համաչափ O կետի նկատմամբ, եթե O-ն AA₁ հատվածի միջնակետն է։ A և A₂ կետերը կոչվում են համաչափ a ուղղի նկատմամբ, եթե a ուղիղը AA₂ հատվածի միջնուղղահայացն է։',
 prop:'O կետը համաչափ է ինքն իրեն O-ի նկատմամբ, իսկ a ուղղի յուրաքանչյուր կետ համաչափ է ինքն իրեն a-ի նկատմամբ։',
 hint:'Շարժիր A կետը, O կենտրոնը և a ուղղի P, Q կետերը։',
 pts:{A:[140,110],O:[210,160],P:[40,250],Q:[360,210]},
 draw(S,d){const {A,O,P,Q}=S,A1=sub(mul(O,2),A),F=foot(A,P,Q),A2=sub(mul(F,2),A);
  d.line(P,Q,'base');d.text(add(Q,[10,-14]),'a','lbl');d.seg(A,A1,'dash');d.seg(A,A2,'dash');d.tick(A,O);d.tick(O,A1);d.tick(A,F,2);d.tick(F,A2,2);
  if(dist(A,F)>2)d.right(F,A,P,9);d.dot(A1,'gdot',6);d.dot(A2,'gdot',6);d.label(A1,'A₁',O,'lbl g');d.label(A2,'A₂',F,'lbl p');
  return [['OA = OA₁',L(O,A)+' = '+L(O,A1)],['A-ից a հեռավորություն',L(A,F)],['A₂-ից a հեռավորություն',L(A2,F)]]}},

{id:'kentronakan-hamachaputyun',name:'O կետի նկատմամբ համաչափ պատկեր',sort:'Օ կետի',topic:'sym',ru:'фигура, симметричная относительно точки O',en:'figure symmetric about point O',
 def:'F₁ պատկերը կոչվում է F պատկերին O կետի նկատմամբ համաչափ, եթե այն կազմված է F պատկերի բոլոր կետերին O կետի նկատմամբ համաչափ կետերից (կենտրոնային համաչափություն)։',
 prop:'Կենտրոնային համաչափությունը պահպանում է կետերի միջև հեռավորությունները, ուստի O կետի նկատմամբ համաչափ պատկերները հավասար են։',
 hint:'Շարժիր եռանկյան գագաթները և O կենտրոնը։',
 pts:{A:[60,80],B:[160,50],C:[130,150],O:[200,160]},
 draw(S,d){const {A,B,C,O}=S,T=X=>sub(mul(O,2),X),A1=T(A),B1=T(B),C1=T(C);
  [A,B,C].forEach(X=>d.seg(X,T(X),'dash'));d.poly([A,B,C]);d.poly([A1,B1,C1],'fill2');
  const g=ctrOf(A1,B1,C1);[[A1,'A₁'],[B1,'B₁'],[C1,'C₁']].forEach(([q,t])=>d.label(q,t,g,'lbl p'));
  return [['OA = OA₁',L(O,A)+' = '+L(O,A1)],['AB = A₁B₁',L(A,B)+' = '+L(A1,B1)],['BC = B₁C₁',L(B,C)+' = '+L(B1,C1)]]}},

/* ================= Բազմանկյուններ ================= */
{id:'bazmankyun',name:'Բազմանկյուն',topic:'poly',ru:'многоугольник',en:'polygon',
 def:'Բազմանկյուն է կոչվում ինքն իրեն չհատող փակ բեկյալով սահմանափակված պատկերը։ Բեկյալի օղակները բազմանկյան կողմերն են, իսկ նրանց ծայրակետերը՝ գագաթները։',
 prop:'n-անկյան անկյունագծերի թիվը հավասար է n(n − 3)/2-ի։ Վեցանկյունն ունի 9 անկյունագիծ։',
 hint:'Շարժիր գագաթները․ կետագծերը բազմանկյան անկյունագծերն են։',
 pts:{A:[110,50],B:[280,55],C:[360,150],D:[290,260],E:[110,255],F:[40,150]},
 draw(P,d){const ps=Object.values(P),n=ps.length;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!(i===0&&j===n-1))d.seg(ps[i],ps[j],'dash');d.poly(ps);
  let per=0;for(let i=0;i<n;i++)per+=dist(ps[i],ps[(i+1)%n]);
  return [['Գագաթներ՝ n',n],['Անկյունագծեր՝ n(n − 3)/2',n*(n-3)/2],['Պարագիծ',fmt(per/U,2)]]}},

{id:'havasarasrun-sexan',name:'Հավասարասրուն սեղան',topic:'poly',ru:'равнобедренная трапеция',en:'isosceles trapezoid',
 def:'Սեղանը կոչվում է հավասարասրուն, եթե նրա սրունքները հավասար են։',
 prop:'Հավասարասրուն սեղանի հիմքին առընթեր անկյունները հավասար են, և նրա անկյունագծերը հավասար են։',
 hint:'Շարժիր A, B, D կետերը․ C-ն միշտ համաչափ է B-ին։',
 pts:{A:[50,240],B:[120,80],D:[350,240]}, center:S=>ctrOf(S.A,S.B,S.D),
 draw(P,d){const {A,B,D}=P,m=mid(A,D),u=unit(sub(D,A));let s=dot(sub(B,m),u);const Bp=s>-12?add(m,add(mul(u,-12),mul(perp(u),dot(sub(B,m),perp(u))))):B;s=dot(sub(Bp,m),u);
  const C=sub(Bp,mul(u,2*s));d.line(m,add(m,perp(u)),'dash');d.poly([A,Bp,C,D]);d.seg(A,Bp,'geo2');d.seg(C,D,'geo2');d.tick(A,Bp);d.tick(C,D);
  d.angle(A,D,Bp,26,'arc1');d.angle(D,C,A,26,'arc1');d.dot(C,'cdot');d.label(C,'C',ctrOf(A,Bp,C,D));
  return [['AB = CD',L(A,Bp)+' = '+L(C,D)],['∠A = ∠D',fmt(ang(A,D,Bp))+'° = '+fmt(ang(D,C,A))+'°'],['AC = BD',L(A,C)+' = '+L(Bp,D)]]}},

{id:'artagcyal-shrjanagic',name:'Բազմանկյանն արտագծած շրջանագիծ',topic:'circ',ru:'описанная окружность',en:'circumscribed circle',
 def:'Շրջանագիծը կոչվում է բազմանկյանն արտագծած, եթե բազմանկյան բոլոր գագաթները գտնվում են այդ շրջանագծի վրա։',
 prop:'Ցանկացած եռանկյան կարելի է արտագծել շրջանագիծ։ Նրա կենտրոնը եռանկյան կողմերի միջնուղղահայացների հատման կետն է։',
 hint:'Շարժիր եռանկյան գագաթները․ կետագծերը կողմերի միջնուղղահայացներն են։',
 pts:{A:[110,210],B:[180,90],C:[300,220]},
 draw(P,d){const {A,B,C}=P,O=circum(A,B,C);if(!O){d.poly([A,B,C]);return [['Կենտրոն','գագաթները մեկ ուղղի վրա են']]}
  [[A,B],[B,C],[C,A]].forEach(([p,q])=>{const m=mid(p,q);d.line(m,add(m,perp(sub(q,p))),'dash');d.right(m,q,add(m,perp(sub(q,p))),7)});
  d.circle(O,dist(O,A),'geo');d.poly([A,B,C]);d.seg(O,A,'geo2');d.dot(O,'cdot');d.label(O,'O',ctrOf(A,B,C).map((v,i)=>2*O[i]-v),'lbl',16);
  return [['OA',L(O,A)],['OB',L(O,B)],['OC',L(O,C)]]}},

/* ================= Վեկտորներ ================= */
{id:'hamagic-vektorner',name:'Համագիծ վեկտորներ',topic:'vec',ru:'коллинеарные векторы',en:'collinear vectors',
 def:'Ոչ զրոյական վեկտորները կոչվում են համագիծ, եթե նրանք գտնվում են մեկ ուղղի կամ զուգահեռ ուղիղների վրա։',
 prop:'Համագիծ վեկտորները կամ համուղղված են, կամ հակուղղված։ [[b]]-ն համագիծ է ոչ զրոյական [[a]]-ին այն և միայն այն դեպքում, երբ [[b]] = k·[[a]]։',
 ...VREL({A:[80,160],B:[200,80],C:[120,280],D:[360,120]},['col','co','anti'])},
{id:'hamuxxvac-vektorner',name:'Համուղղված վեկտորներ',topic:'vec',ru:'сонаправленные векторы',en:'codirectional vectors',
 def:'Երկու համագիծ վեկտորներ կոչվում են համուղղված, եթե նրանց ուղղությունները համընկնում են։ Նշանակում՝ [[a]] ↑↑ [[b]]։',
 prop:'Եթե [[b]] = k·[[a]] և k > 0, ապա [[a]]-ն և [[b]]-ն համուղղված են։ Երկու վեկտորներ, որոնք համուղղված են երրորդին, համուղղված են իրար։',
 ...VREL({A:[40,160],B:[160,80],C:[80,280],D:[320,120]},['col','co','len'])},
{id:'hakuxxvac-vektorner',name:'Հակուղղված վեկտորներ',topic:'vec',ru:'противоположно направленные векторы',en:'oppositely directed vectors',
 def:'Երկու համագիծ վեկտորներ կոչվում են հակուղղված, եթե նրանց ուղղությունները հակադիր են։ Նշանակում՝ [[a]] ↑↓ [[b]]։',
 prop:'Եթե [[b]] = k·[[a]] և k < 0, ապա [[a]]-ն և [[b]]-ն հակուղղված են։',
 ...VREL({A:[80,120],B:[200,40],C:[360,120],D:[120,280]},['col','anti','len'])},
{id:'havasar-vektorner',name:'Հավասար վեկտորներ',topic:'vec',ru:'равные векторы',en:'equal vectors',
 def:'Երկու վեկտորներ կոչվում են հավասար, եթե նրանք համուղղված են և ունեն հավասար երկարություններ։',
 prop:'Հավասար վեկտորներն ունեն հավասար կոորդինատներ։ Վեկտորը կարելի է տեղափոխել ցանկացած կետ՝ ստանալով նրան հավասար վեկտոր։',
 ...VREL({A:[40,200],B:[160,120],C:[200,240],D:[320,160]},['co','len','eq'])},
{id:'hakadir-vektorner',name:'Հակադիր վեկտորներ',topic:'vec',ru:'противоположные векторы',en:'opposite vectors',
 def:'Երկու ոչ զրոյական վեկտորներ կոչվում են հակադիր, եթե նրանք ունեն հավասար երկարություններ և հակուղղված են։ [[a]]-ին հակադիր վեկտորը նշանակվում է −[[a]]։',
 prop:'[[a]] + (−[[a]]) = [[0]]։ Հակադիր վեկտորների կոորդինատները հակադիր թվեր են։',
 ...VREL({A:[40,160],B:[160,80],C:[320,200],D:[200,280]},['anti','len','op'])},

{id:'hamahart-vektorner',name:'Համահարթ վեկտորներ',topic:'vec',kind:'3d',scale:42,ru:'компланарные векторы',en:'coplanar vectors',
 def:'Վեկտորները կոչվում են համահարթ, եթե դրանք մեկ կետից տեղադրելիս գտնվում են մեկ հարթության մեջ։',
 prop:'Եթե [[a]]-ն և [[b]]-ն համագիծ չեն, ապա [[c]]-ն նրանց հետ համահարթ է այն և միայն այն դեպքում, երբ [[c]] = x·[[a]] + y·[[b]]։ Ցանկացած երկու վեկտոր համահարթ է։',
 hint:'Սահիչով բարձրացրու կամ իջեցրու c վեկտորը և քաշիր գծագիրը՝ պտտելու համար։',
 params:[{k:'t',label:'c-ի շեղումը հարթությունից',min:-2,max:2,step:.25,val:1.25}],
 draw(p,d){const pl=[[-2.6,0,-2],[2.6,0,-2],[2.6,0,2],[-2.6,0,2]];d.poly(pl.map(v=>d.P(v)),'face');d.pl3([...pl,pl[0]],'thin');
  const O=[0,0,0],a=[2,0,-.9],b=[.5,0,1.8],c=[-1.7,p.t,.8];if(p.t)d.seg3(c,[c[0],0,c[2]],'dash');
  d.arrow3(O,a,COL.geo,3.2);d.arrow3(O,b,COL.geo2,3.2);d.arrow3(O,c,COL.acc,3.2);d.dot3(O,'cdot',3.5);
  [[a,'a','lbl g'],[b,'b','lbl p'],[c,'c','lbl r']].forEach(([v,t,cl])=>d.vlabel(add(d.P(v),mul(unit(sub(d.P(v),d.P(O))),18)),t,cl));
  return [['[[c]]-ի հեռավորությունը հարթությունից',fmt(Math.abs(p.t),2)],['[[a]], [[b]], [[c]] համահա՞րթ են',yes(!p.t)]]}},

/* ================= Մարմիններ ================= */
{id:'bazmanist',name:'Բազմանիստ',topic:'solid',kind:'3d',scale:40,ru:'многогранник',en:'polyhedron',
 def:'Բազմանիստ է կոչվում այն մարմինը, որի մակերևույթը կազմված է վերջավոր թվով բազմանկյուններից՝ նիստերից։ Նիստերի կողմերը բազմանիստի կողերն են, իսկ կողերի ծայրակետերը՝ գագաթները։',
 prop:'Ուռուցիկ բազմանիստի համար ճիշտ է Էյլերի բանաձևը՝ Գ − Կ + Ն = 2, որտեղ Գ-ն գագաթների, Կ-ն՝ կողերի, Ն-ն՝ նիստերի թիվն է։',
 params:[{k:'t',label:'Բազմանիստ',opts:['Պրիզմա','Բուրգ','Ութանիստ','Հատած բուրգ'],val:0}],
 draw(p,d){let Vs,F;
  if(p.t===0)({Vs,F}=prismData(ngon(5,1.6,-1.3),[0,2.6,0]));else if(p.t===1)({Vs,F}=pyrData(ngon(4,1.9,-1.4),[0,1.6,0]));
  else if(p.t===2){Vs=[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2],[0,0,-2]];F=triFaces(Vs,2*Math.SQRT2)}
  else{const b=ngon(6,1.9,-1.1),t=ngon(6,.95,1.1);Vs=[...b,...t];F=[[0,1,2,3,4,5],[6,7,8,9,10,11]];for(let i=0;i<6;i++)F.push([i,(i+1)%6,(i+1)%6+6,i+6])}
  const r=d.solid(Vs,F);return [['Գագաթներ (Գ)',r.V],['Կողեր (Կ)',r.E],['Նիստեր (Ն)',r.F],['Գ − Կ + Ն',r.V-r.E+r.F]]}},

{id:'bazmanisti-makeres',name:'Բազմանիստի լրիվ մակերևույթի մակերես',topic:'solid',kind:'3d',scale:42,ru:'площадь полной поверхности многогранника',en:'total surface area of a polyhedron',
 def:'Բազմանիստի լրիվ մակերևույթի մակերես է կոչվում նրա բոլոր նիստերի մակերեսների գումարը։',
 prop:'Պրիզմայի լրիվ մակերևույթի մակերեսը՝ S = S(կողմ.) + 2S(հիմք), իսկ բուրգինը՝ S = S(կողմ.) + S(հիմք)։',
 hint:'Փոխիր կանոնավոր պրիզմայի չափերը և հետևիր մակերեսներին։',
 params:[{k:'n',label:'Հիմքի կողմերը՝ n',min:3,max:8,step:1,val:4},{k:'a',label:'Հիմքի կողը՝ a',min:1,max:2.5,step:.25,val:2},{k:'h',label:'Բարձրություն՝ h',min:1,max:3.5,step:.25,val:2.5}],
 draw(p,d){const {n,a,h}=p,r=a/(2*Math.sin(Math.PI/n)),{Vs,F}=prismData(ngon(n,r,-h/2),[0,h,0]);d.solid(Vs,F);
  d.poly(F[1].map(i=>d.P(Vs[i])),'fill2');
  const sb=n*a*a/(4*Math.tan(Math.PI/n)),sl=n*a*h;
  return [['S(հիմք)',fmt(sb,2)],['S(կողմ.) = P·h',fmt(sl,2)],['S(լրիվ) = S(կողմ.) + 2S(հիմք)',fmt(sl+2*sb,2)]]}},

{id:'marmni-caval',name:'Մարմնի ծավալ',topic:'solid',kind:'3d',scale:36,ru:'объём тела',en:'volume of a solid',
 def:'Մարմնի ծավալը դրական մեծություն է, որը ցույց է տալիս, թե միավոր խորանարդը (1 միավոր կողով խորանարդը) քանի անգամ է «տեղավորվում» մարմնում։',
 prop:'Հավասար մարմիններն ունեն հավասար ծավալներ։ Եթե մարմինը կազմված է մի քանի մարմիններից, նրա ծավալը հավասար է դրանց ծավալների գումարին։ Ուղղանկյունանիստի համար՝ V = a·b·c։',
 hint:'Փոխիր չափերը և հաշվիր միավոր խորանարդները։',
 params:[{k:'a',label:'Երկարություն՝ a',min:1,max:5,step:1,val:4},{k:'b',label:'Լայնություն՝ b',min:1,max:4,step:1,val:2},{k:'c',label:'Բարձրություն՝ c',min:1,max:4,step:1,val:3}],
 draw(p,d){const {a,b,c}=p,{Vs,F}=boxData(a,b,c);d.solid(Vs,F);const h=[a/2,c/2,b/2];
  for(let ax=0;ax<3;ax++)for(const s of [-1,1]){const n=[0,0,0];n[ax]=s;if(d.R(n)[2]<=0)continue;const [u,v]=[0,1,2].filter(k=>k!==ax);
   const pt=(uu,vv)=>{const q=[0,0,0];q[ax]=s*h[ax];q[u]=uu;q[v]=vv;return q};
   for(let i=1;i<2*h[u];i++)d.seg3(pt(-h[u]+i,-h[v]),pt(-h[u]+i,h[v]),'thin');for(let i=1;i<2*h[v];i++)d.seg3(pt(-h[u],-h[v]+i),pt(h[u],-h[v]+i),'thin');}
  return [['a · b · c',`${a} · ${b} · ${c}`],['V',a*b*c+' միավոր խորանարդ']]}},

{id:'koxmnayin-koxer',name:'Կողմնային կողեր',topic:'solid',kind:'3d',scale:42,ru:'боковые рёбра',en:'lateral edges',
 def:'Պրիզմայի (բուրգի) կողմնային կողեր են կոչվում այն կողերը, որոնք չեն պատկանում հիմքերին (հիմքին)։',
 prop:'Պրիզմայի կողմնային կողերը զուգահեռ են և հավասար, իսկ բուրգի կողմնային կողերն ունեն ընդհանուր ծայրակետ՝ բուրգի գագաթը։',
 params:[{k:'t',label:'Բազմանիստ',opts:['Պրիզմա','Բուրգ'],val:0},{k:'n',label:'Հիմքի կողմերը՝ n',min:3,max:8,step:1,val:5}],
 draw(p,d){const {Vs,F,lat}=prismOrPyr(p.t,p.n,2.8);d.solid(Vs,F);lat.forEach(([i,j])=>d.seg3(Vs[i],Vs[j],'geo'));
  return [['Կողմնային կողեր',p.n],[p.t?'Ընդհանուր կետը':'Կողմնային կողերը',p.t?'բուրգի գագաթը':'զուգահեռ են և հավասար']]}},

{id:'himq',name:'Հիմք',topic:'solid',kind:'3d',scale:42,ru:'основание',en:'base',
 def:'Պրիզմայի հիմքեր են կոչվում նրա այն երկու հավասար նիստերը, որոնք գտնվում են զուգահեռ հարթություններում։ Բուրգի հիմքը այն նիստն է, որը չի պարունակում բուրգի գագաթը։',
 prop:'Պրիզման ունի երկու հիմք, իսկ բուրգը՝ մեկ։ Բազմանիստն անվանվում է ըստ հիմքի՝ եռանկյուն, քառանկյուն, n-անկյուն պրիզմա կամ բուրգ։',
 params:[{k:'t',label:'Բազմանիստ',opts:['Պրիզմա','Բուրգ'],val:0},{k:'n',label:'Հիմքի կողմերը՝ n',min:3,max:8,step:1,val:4}],
 draw(p,d){const {Vs,F,bases}=prismOrPyr(p.t,p.n,2.8);d.solid(Vs,F);bases.forEach(f=>d.poly(f.map(i=>d.P(Vs[i])),'fill2'));
  return [['Հիմքերի թիվը',bases.length],['Հիմքը',p.n+'-անկյուն']]}},

{id:'burg',name:'Բուրգ',topic:'solid',kind:'3d',scale:42,ru:'пирамида',en:'pyramid',
 def:'Բուրգ է կոչվում այն բազմանիստը, որի մի նիստը (հիմքը) բազմանկյուն է, իսկ մյուս նիստերը (կողմնային նիստերը)՝ ընդհանուր գագաթով եռանկյուններ։',
 prop:'n-անկյուն բուրգն ունի n + 1 գագաթ, 2n կող և n + 1 նիստ։ Բուրգի բարձրությունը գագաթից հիմքի հարթությանը տարված ուղղահայացն է։',
 params:[{k:'n',label:'Հիմքի կողմերը՝ n',min:3,max:8,step:1,val:4},{k:'h',label:'Բարձրություն՝ h',min:1.5,max:3.5,step:.25,val:3},{k:'s',label:'Գագաթի շեղում',min:0,max:1.5,step:.25,val:0}],
 draw(p,d){const {n,h,s}=p,{Vs,F}=pyrData(ngon(n,1.8,-h/2),[s,h/2,0]);d.solid(Vs,F);const H=[s,-h/2,0];d.seg3(Vs[n],H,'geo');d.dot3(H,'gdot',3.5);d.label3(Vs[n],'S');d.text(add(d.P(H),[12,10]),'H','lbl g');
  return [['Գագաթներ՝ n + 1',n+1],['Կողեր՝ 2n',2*n],['Նիստեր՝ n + 1',n+1],['SH = h',fmt(h,2)]]}},

{id:'hatac-burg',name:'Հատած բուրգ',topic:'solid',kind:'3d',scale:42,ru:'усечённая пирамида',en:'frustum of a pyramid',
 def:'Հատած բուրգ է կոչվում բուրգի այն մասը, որը գտնվում է հիմքի և հիմքին զուգահեռ հատող հարթության միջև։',
 prop:'Հատած բուրգի հիմքերը նման բազմանկյուններ են՝ գտնվող զուգահեռ հարթություններում, իսկ կողմնային նիստերը սեղաններ են։',
 params:[{k:'n',label:'Հիմքի կողմերը՝ n',min:3,max:8,step:1,val:4},{k:'k',label:'Վերին հիմքի չափը',min:.2,max:.8,step:.05,val:.5},{k:'h',label:'Բարձրություն',min:1,max:2.5,step:.25,val:1.75}],
 draw(p,d){const {n,k,h}=p,y0=-1.5,b=ngon(n,1.9,y0),t=ngon(n,1.9*k,y0+h),ap=[0,y0+h/(1-k),0];
  t.forEach(v=>d.seg3(v,ap,'hid'));const Vs=[...b,...t],F=[[...Array(n).keys()],[...Array(n).keys()].map(i=>i+n)];for(let i=0;i<n;i++)F.push([i,(i+1)%n,(i+1)%n+n,i+n]);d.solid(Vs,F);
  return [['Հիմքերը','նման '+n+'-անկյուններ'],['Նմանության գործակից',fmt(k,2)],['Կողմնային նիստերը',n+' սեղան']]}},

{id:'bazmahart-ankyun',name:'Բազմահարթ անկյուն',topic:'solid',kind:'3d',scale:46,ru:'многогранный угол',en:'polyhedral angle',
 def:'Բազմահարթ անկյուն է կոչվում մեկ կետից (գագաթից) ելնող և հաջորդաբար ընդհանուր կողեր ունեցող հարթ անկյուններից կազմված պատկերը։',
 prop:'Ուռուցիկ բազմահարթ անկյան բոլոր հարթ անկյունների գումարը փոքր է 360°-ից։',
 hint:'Բացիր անկյունը սահիչով և տես, թե ինչպես է գումարը մոտենում 360°-ին։',
 params:[{k:'n',label:'Նիստերի թիվը',min:3,max:6,step:1,val:4},{k:'r',label:'Բացվածք',min:.4,max:4,step:.1,val:1.8}],
 draw(p,d){const {n,r}=p,S=[0,1.7,0],ring=ngon(n,r,-1.5).map(v=>{const w=[v[0]-S[0],v[1]-S[1],v[2]-S[2]],k=3.6/Math.hypot(...w);return [S[0]+w[0]*k,S[1]+w[1]*k,S[2]+w[2]*k]});
  for(let i=0;i<n;i++)d.poly([S,ring[i],ring[(i+1)%n]].map(v=>d.P(v)),'face');ring.forEach(v=>d.seg3(S,v,'geo'));
  const pa=Math.acos((()=>{const a=ring[0].map((x,i)=>x-S[i]),b=ring[1].map((x,i)=>x-S[i]);return (a[0]*b[0]+a[1]*b[1]+a[2]*b[2])/Math.hypot(...a)/Math.hypot(...b)})())*180/Math.PI;
  d.label3(S,'S');return [['Հարթ անկյուններ',n],['Մեկ հարթ անկյուն',fmt(pa)+'°'],['Գումարը',fmt(n*pa)+'° < 360°']]}},

{id:'erknist-ankyun',name:'Երկնիստ անկյուն',topic:'solid',kind:'3d',scale:46,ru:'двугранный угол',en:'dihedral angle',
 def:'Երկնիստ անկյուն է կոչվում ընդհանուր եզր ունեցող երկու կիսահարթություններից կազմված պատկերը։ Կիսահարթությունները երկնիստ անկյան նիստերն են, իսկ ընդհանուր ուղիղը՝ նրա կողը։',
 prop:'Երկնիստ անկյունը չափվում է իր գծային անկյունով, որը կազմված է կողի որևէ կետից յուրաքանչյուր նիստում կողին ուղղահայաց տարված ճառագայթներով։',
 params:[{k:'phi',label:'Գծային անկյուն',min:15,max:180,step:5,val:70}],
 draw(p,d){const f=p.phi*Math.PI/180,face=t=>[[0,-1.7,0],[0,1.7,0],[2.6*Math.cos(t),1.7,2.6*Math.sin(t)],[2.6*Math.cos(t),-1.7,2.6*Math.sin(t)]];
  [0,f].forEach(t=>{const q=face(t);d.poly(q.map(v=>d.P(v)),'face');d.pl3([...q,q[0]],'edge')});d.seg3([0,-2.2,0],[0,2.2,0],'base');
  const r1=[1.8,0,0],r2=[1.8*Math.cos(f),0,1.8*Math.sin(f)];d.seg3([0,0,0],r1,'geo');d.seg3([0,0,0],r2,'geo');
  d.pl3([...Array(21)].map((_,i)=>[.6*Math.cos(f*i/20),0,.6*Math.sin(f*i/20)]),'geo2');d.dot3([0,0,0],'cdot',3.5);d.text(add(d.P([0,2.2,0]),[12,-4]),'կող','lbl sm');
  return [['Գծային անկյուն',fmt(p.phi)+'°'],['Ճառագայթները կողին','ուղղահայաց են']]}},

/* ================= Պտտական մարմիններ ================= */
{id:'glan',name:'Գլան',topic:'solid',kind:'3d',scale:44,ru:'цилиндр',en:'cylinder',
 def:'Գլան է կոչվում այն մարմինը, որն առաջանում է ուղղանկյան՝ իր կողմերից մեկի շուրջը պտտվելիս։',
 prop:'Գլանի հիմքերը հավասար շրջաններ են, որոնք գտնվում են զուգահեռ հարթություններում։ S(կողմ.) = 2πrh, V = πr²h։',
 params:[{k:'r',label:'Շառավիղ՝ r',min:.6,max:2,step:.1,val:1.4},{k:'h',label:'Բարձրություն՝ h',min:1,max:3.6,step:.2,val:2.8}],
 draw(p,d){const {r,h}=p;d.revolve(r,-h/2,r,h/2);d.seg3([0,-h/2,0],[0,h/2,0],'dash');d.seg3([0,h/2,0],[r,h/2,0],'geo');
  d.dot3([0,-h/2,0],'cdot',3);d.dot3([0,h/2,0],'cdot',3);d.text(add(d.P([0,h/2,0]),[-12,-8]),'O₁','lbl sm');d.text(add(d.P([0,-h/2,0]),[-12,10]),'O','lbl sm');
  return [['r',fmt(r,2)],['h',fmt(h,2)],['S(կողմ.) = 2πrh',fmt(2*Math.PI*r*h,2)],['V = πr²h',fmt(Math.PI*r*r*h,2)]]}},

{id:'glani-himq',name:'Գլանի հիմք',topic:'solid',kind:'3d',scale:44,ru:'основание цилиндра',en:'base of a cylinder',
 def:'Գլանի հիմքեր են կոչվում գլանը սահմանափակող այն երկու հավասար շրջանները, որոնք գտնվում են զուգահեռ հարթություններում։',
 prop:'Գլանի հիմքի մակերեսը՝ S = πr²։ Հիմքերի կենտրոնները միացնող OO₁ հատվածը գլանի առանցքն է։',
 params:[{k:'r',label:'Շառավիղ՝ r',min:.6,max:2,step:.1,val:1.4},{k:'h',label:'Բարձրություն՝ h',min:1,max:3.6,step:.2,val:2.6}],
 draw(p,d){const {r,h}=p;d.revolve(r,-h/2,r,h/2);[-h/2,h/2].forEach(y=>d.poly(d.ring(r,y).map(v=>d.P(v)),'fill2'));d.seg3([0,-h/2,0],[0,h/2,0],'dash');
  return [['Հիմքերի թիվը','2'],['r',fmt(r,2)],['S(հիմք) = πr²',fmt(Math.PI*r*r,2)]]}},

{id:'glani-arancqayin-hatuyt',name:'Գլանի առանցքային հատույթ',topic:'solid',kind:'3d',scale:44,ru:'осевое сечение цилиндра',en:'axial section of a cylinder',
 def:'Գլանի առանցքային հատույթ է կոչվում գլանի հատույթը նրա առանցքով անցնող հարթությամբ։',
 prop:'Գլանի առանցքային հատույթը ուղղանկյուն է, որի կողմերն են գլանի բարձրությունը և հիմքի տրամագիծը՝ h և 2r։',
 params:[{k:'r',label:'Շառավիղ՝ r',min:.6,max:2,step:.1,val:1.3},{k:'h',label:'Բարձրություն՝ h',min:1,max:3.6,step:.2,val:2.8},{k:'t',label:'Հարթության պտույտ',min:0,max:180,step:5,val:30}],
 draw(p,d){const {r,h}=p,t=p.t*Math.PI/180,c=Math.cos(t),s=Math.sin(t);d.revolve(r,-h/2,r,h/2);
  const q=[[r*c,-h/2,r*s],[r*c,h/2,r*s],[-r*c,h/2,-r*s],[-r*c,-h/2,-r*s]];d.poly(q.map(v=>d.P(v)),'fill1');d.seg3([0,-h/2,0],[0,h/2,0],'dash');
  return [['2r',fmt(2*r,2)],['h',fmt(h,2)],['S = 2r·h',fmt(2*r*h,2)]]}},

{id:'hatac-kon',name:'Հատած կոն',topic:'solid',kind:'3d',scale:44,ru:'усечённый конус',en:'frustum of a cone',
 def:'Հատած կոն է կոչվում կոնի այն մասը, որը գտնվում է հիմքի և հիմքին զուգահեռ հատող հարթության միջև։',
 prop:'Հատած կոնի հիմքերը շրջաններ են, իսկ առանցքային հատույթը՝ հավասարասրուն սեղան։ S(կողմ.) = π(R + r)l, որտեղ l-ը ծնիչն է։',
 params:[{k:'R',label:'Մեծ շառավիղ՝ R',min:1.2,max:2.2,step:.1,val:1.9},{k:'r',label:'Փոքր շառավիղ՝ r',min:.2,max:1.1,step:.1,val:.9},{k:'h',label:'Բարձրություն՝ h',min:1,max:2.6,step:.2,val:1.8}],
 draw(p,d){const {R,r,h}=p,y0=-1.4,ap=[0,y0+h*R/(R-r),0];const res=d.revolve(R,y0,r,y0+h);res.sil.forEach(i=>d.seg3(res.T[i],ap,'hid'));
  d.seg3([0,y0,0],[0,y0+h,0],'dash');const l=Math.hypot(h,R-r);
  return [['R; r',fmt(R,2)+'; '+fmt(r,2)],['Ծնիչ՝ l',fmt(l,2)],['S(կողմ.) = π(R + r)l',fmt(Math.PI*(R+r)*l,2)]]}},

{id:'gund',name:'Գունդ',topic:'solid',kind:'3d',scale:44,ru:'шар',en:'ball (sphere)',
 def:'Գունդ է կոչվում տարածության այն բոլոր կետերից կազմված մարմինը, որոնք տրված կետից (կենտրոնից) գտնվում են տրված հեռավորությունից (շառավղից) ոչ ավելի հեռավորության վրա։',
 prop:'Գնդի մակերևույթը կոչվում է գնդային մակերևույթ (սֆերա)։ Սֆերայի մակերեսը՝ S = 4πR², գնդի ծավալը՝ V = 4/3·πR³։',
 params:[{k:'R',label:'Շառավիղ՝ R',min:1,max:2.6,step:.1,val:2.2}],
 draw(p,d){const R=p.R;d.sphere(R);d.seg3([0,0,0],[R*.8,R*.6,0],'geo');d.dot3([0,0,0],'cdot',3.5);d.text(add(d.P([0,0,0]),[-12,10]),'O','lbl sm');d.text(add(d.P([R*.4,R*.3,0]),[-8,-12]),'R','lbl g');
  return [['R',fmt(R,2)],['S = 4πR²',fmt(4*Math.PI*R*R,2)],['V = 4/3·πR³',fmt(4/3*Math.PI*R**3,2)]]}},
);
