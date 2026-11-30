/* Բառարանի տերմինները։ Նոր տերմին ավելացնելու համար ավելացրու օբյեկտ այս ցուցակում,
   իսկ ձայնագրությունը դիր audio/<id>.mp3 անունով։ */

/* ---------- ընդհանուր գծագրեր ---------- */
const yes=b=>b?'Այո':'Ոչ';
const area=(a,b)=>fmt(a*b/U/U,2);
const ctrOf=(...ps)=>mul(ps.reduce((s,p)=>add(s,p),[0,0]),1/ps.length);

// սեղան ABCD, AD ∥ BC
const TRAP_PTS={A:[50,240],B:[110,80],C:[270,80],D:[360,240]};
function trapFix(S){const u=unit(sub(S.D,S.A));let t=dot(sub(S.C,S.B),u);if(t<30)t=30;S.C=add(S.B,mul(u,t));}
const trapCtr=S=>ctrOf(S.A,S.B,S.C,S.D);

// զուգահեռագիծ ABCD (C = B + D − A)
const PAR_PTS={A:[70,230],B:[140,70],D:[300,230]};
const parC=S=>add(S.B,sub(S.D,S.A));

// ուղղանկյուն ABCD
const RECT_PTS={A:[70,230],B:[70,80],C:[320,80]};
function rectFix(S){const n=perp(unit(sub(S.B,S.A)));let t=dot(sub(S.C,S.B),n);if(Math.abs(t)<30)t=t<0?-30:30;S.C=add(S.B,mul(n,t));}
const rectD=S=>add(S.A,sub(S.C,S.B));

// շրջանի վրա գտնվող կետեր
const circFix=(...ks)=>S=>ks.forEach(k=>S[k]=onCircle(C0,R0)(S[k]));
const arcSpan=(A,B)=>{const a=deg(sub(A,C0)),b=deg(sub(B,C0));return [a,(b-a+360)%360]};

// կոորդինատային հարթություն
const O2=[80,240];
const pc=p=>`(${fmt((p[0]-O2[0])/U)}; ${fmt((O2[1]-p[1])/U)})`;

// 3D
const ngon=(n,r,y)=>[...Array(n)].map((_,i)=>{const a=2*Math.PI*i/n-Math.PI/2;return [r*Math.cos(a),y,r*Math.sin(a)]});

const TERMS=[
/* ================= Անկյուններ, եռանկյուն, շրջանագիծ (օրինակներ) ================= */
{id:'bisector',name:'Անկյան բիսեկտրիս',topic:'ang',ru:'биссектриса угла',en:'angle bisector',
 def:'Անկյան բիսեկտրիս է կոչվում անկյան գագաթից ելնող այն ճառագայթը, որն անկյունը կիսում է։',
 prop:'Բիսեկտրիսի ցանկացած կետ հավասարահեռ է անկյան կողմերից։',
 hint:'Տեղաշարժիր A, O, B կետերը․ OL-ը միշտ կիսում է անկյունը։',
 pts:{O:[70,235],A:[345,240],B:[250,50]},
 draw(P,d){const {O,A,B}=P;d.ray(O,A);d.ray(O,B);
  const u=unit(sub(A,O)),w=unit(sub(B,O));let b=add(u,w);if(len(b)<1e-6)b=[u[1],-u[0]];b=unit(b);
  const Lp=add(O,mul(b,190));d.angle(O,A,Lp,46,'arc1');d.angle(O,Lp,B,58,'arc2');d.ray(O,Lp,'geo');
  d.dot(Lp);d.label(Lp,'L',O);
  return [['∠AOB',fmt(ang(O,A,B))+'°'],['∠AOL',fmt(ang(O,A,Lp))+'°'],['∠LOB',fmt(ang(O,Lp,B))+'°']]}},

{id:'median',name:'Եռանկյան միջնագիծ',topic:'tri',ru:'медиана треугольника',en:'median of a triangle',
 def:'Եռանկյան միջնագիծ է կոչվում եռանկյան գագաթը հանդիպակաց կողմի միջնակետին միացնող հատվածը։',
 prop:'Եռանկյան երեք միջնագծերը հատվում են մեկ կետում, որը յուրաքանչյուր միջնագիծ, հաշված գագաթից, բաժանում է 2 ։ 1 հարաբերությամբ։',
 hint:'Փոխիր եռանկյան ձևը․ M-ը միշտ BC կողմի միջնակետն է։',
 pts:{A:[190,45],B:[55,255],C:[350,240]},
 draw(P,d){const {A,B,C}=P,M=mid(B,C);d.poly([A,B,C]);d.seg(A,M,'geo');d.tick(B,M,1);d.tick(M,C,1);
  d.dot(M);d.label(M,'M',A);return [['BM',L(B,M)],['MC',L(M,C)],['AM',L(A,M)]]}},

{id:'altitude',name:'Եռանկյան բարձրություն',topic:'tri',ru:'высота треугольника',en:'altitude of a triangle',
 def:'Եռանկյան բարձրություն է կոչվում եռանկյան գագաթից հանդիպակաց կողմը պարունակող ուղղին տարված ուղղահայացը։',
 prop:'Բութանկյուն եռանկյան մեջ սուր անկյունների գագաթներից տարված բարձրությունների հիմքերը գտնվում են հանդիպակաց կողմերի շարունակությունների վրա։',
 hint:'Տար A կետը BC-ից դուրս և տես, թե ուր է ընկնում H-ը։',
 pts:{A:[160,50],B:[70,240],C:[330,240]},
 draw(P,d){const {A,B,C}=P,H=foot(A,B,C),t=footT(A,B,C);d.line(B,C,'dash');d.poly([A,B,C]);d.seg(A,H,'geo');
  d.right(H,A,dist(B,H)>1?B:C);d.dot(H);d.label(H,'H',A);
  return [['AH',L(A,H)],['∠AHC','90°'],['H կետը',t>=0&&t<=1?'BC կողմի վրա':'BC-ի շարունակության վրա']]}},

{id:'mijin-gic',name:'Միջին գիծ',topic:'tri',ru:'средняя линия треугольника',en:'midsegment of a triangle',
 def:'Եռանկյան միջին գիծ է կոչվում նրա երկու կողմերի միջնակետերը միացնող հատվածը։',
 prop:'Եռանկյան միջին գիծը զուգահեռ է երրորդ կողմին և հավասար է նրա կեսին։',
 hint:'Փոխիր եռանկյունը․ MN-ը միշտ BC-ի կեսն է և զուգահեռ է նրան։',
 pts:{A:[200,40],B:[50,255],C:[355,250]},
 draw(P,d){const {A,B,C}=P,M=mid(A,B),N=mid(A,C);d.poly([A,B,C]);d.seg(B,C,'geo2');d.seg(M,N,'geo');
  d.tick(A,M,1);d.tick(M,B,1);d.tick(A,N,2);d.tick(N,C,2);d.dot(M);d.dot(N);
  const g=mid(mid(B,C),A);d.label(M,'M',g);d.label(N,'N',g);
  return [['MN',L(M,N)],['BC',L(B,C)],['MN ։ BC',fmt(dist(M,N)/(dist(B,C)||1),2)]]}},

{id:'tangent',name:'Շրջանագծի շոշափող',topic:'circ',ru:'касательная к окружности',en:'tangent to a circle',
 def:'Շրջանագծի շոշափող է կոչվում այն ուղիղը, որը շրջանագծի հետ ունի միայն մեկ ընդհանուր կետ։',
 prop:'Շոշափողն ուղղահայաց է շոշափման կետին տարված շառավղին։',
 hint:'Շարժիր T կետը շրջանագծով․ անկյունը միշտ ուղիղ է։',
 pts:{T:[200+R0*Math.cos(-0.7),150+R0*Math.sin(-0.7)]},
 fix:circFix('T'), center:()=>C0,
 draw(P,d){const {T}=P,O=C0,n=unit(sub(T,O)),tg=perp(n),Q=add(T,mul(tg,60));
  d.circle(O,R0);d.seg(O,T,'geo2');d.line(T,Q,'geo');d.right(T,O,Q);d.dot(O,'cdot');d.label(O,'O',T);
  return [['∠(OT, շոշափող)',fmt(ang(T,O,Q))+'°'],['OT = r',L(O,T)],['Ընդհանուր կետեր','1']]}},

{id:'inscribed',name:'Ներգծյալ անկյուն',topic:'circ',ru:'вписанный угол',en:'inscribed angle',
 def:'Ներգծյալ անկյուն է կոչվում այն անկյունը, որի գագաթը գտնվում է շրջանագծի վրա, իսկ կողմերը հատում են շրջանագիծը։',
 prop:'Ներգծյալ անկյունը չափվում է այն աղեղի կեսով, որի վրա հենված է։',
 hint:'Շարժիր C կետը․ եթե AB աղեղը չի փոխվում, ∠ACB-ն էլ չի փոխվում։',
 pts:(()=>{const p=a=>[200+R0*Math.cos(a),150+R0*Math.sin(a)];return {A:p(2.6),B:p(0.45),C:p(-1.7)}})(),
 fix:circFix('A','B','C'), center:()=>C0,
 draw(P,d){const {A,B,C}=P,O=C0;const a=deg(sub(A,O)),b=deg(sub(B,O)),c=deg(sub(C,O));
  let s=(b-a+360)%360,start=a;if((c-a+360)%360<s){start=b;s=360-s}
  d.circle(O,R0);d.arcC(O,R0,start,s,'arcbig');d.arcC(O,24,start,s,'arc2','wedge');
  d.seg(O,A,'dash');d.seg(O,B,'dash');d.angle(C,A,B,30,'arc1');d.seg(C,A,'geo');d.seg(C,B,'geo');
  d.dot(O,'cdot');d.label(O,'O',sub(mul(O,2),C));
  return [['∠ACB',fmt(ang(C,A,B))+'°'],['◡AB',fmt(s)+'°'],['◡AB ։ 2',fmt(s/2)+'°']]}},

/* ================= Բազմանկյուններ ================= */
{id:'urucik-bazmankyun',name:'Ուռուցիկ բազմանկյուն',topic:'poly',ru:'выпуклый многоугольник',en:'convex polygon',
 def:'Բազմանկյունը կոչվում է ուռուցիկ, եթե այն գտնվում է իր ցանկացած կողմը պարունակող ուղղի մի կողմում։',
 prop:'Ուռուցիկ n-անկյան անկյունների գումարը հավասար է (n − 2)·180°-ի։ Հնգանկյան համար՝ 540°։',
 hint:'Ներս քաշիր որևէ գագաթ․ կարմիր գիծը ցույց կտա, որ բազմանկյունն այլևս ուռուցիկ չէ։',
 pts:{A:[120,60],B:[290,55],C:[355,170],D:[245,265],E:[70,200]},
 draw(P,d){const ps=[P.A,P.B,P.C,P.D,P.E],n=ps.length;const bad=[];
  for(let i=0;i<n;i++){const a=ps[i],b=ps[(i+1)%n];let pos=0,neg=0;
   ps.forEach((q,j)=>{if(j===i||j===(i+1)%n)return;const c=cross(sub(b,a),sub(q,a));if(c>1e-6)pos++;else if(c<-1e-6)neg++;});
   if(pos&&neg)bad.push([a,b]);}
  bad.forEach(([a,b])=>d.line(a,b,'bad'));d.poly(ps);
  const conv=!bad.length;let sum=0;if(conv)for(let i=0;i<n;i++)sum+=ang(ps[i],ps[(i+n-1)%n],ps[(i+1)%n]);
  return [['Ուռուցի՞կ է',yes(conv)],['Անկյունների գումարը',conv?fmt(sum)+'°':'—'],['(n − 2)·180°','540°']]}},

{id:'zugaheragic',name:'Զուգահեռագիծ',topic:'poly',ru:'параллелограмм',en:'parallelogram',
 def:'Զուգահեռագիծ է կոչվում այն քառանկյունը, որի հանդիպակաց կողմերը զույգ առ զույգ զուգահեռ են։',
 prop:'Զուգահեռագծի հանդիպակաց կողմերը հավասար են, հանդիպակաց անկյունները հավասար են, իսկ անկյունագծերը հատման կետով կիսվում են։',
 hint:'Շարժիր A, B, D գագաթները․ C-ն կառուցվում է ինքնաբերաբար։',
 pts:PAR_PTS, center:S=>mid(S.B,S.D),
 draw(P,d){const {A,B,D}=P,C=parC(P),O=mid(A,C);d.poly([A,B,C,D]);d.seg(A,C,'geo');d.seg(B,D,'geo2');
  d.par(A,D,1);d.par(B,C,1);d.par(A,B,2);d.par(D,C,2);d.dot(O,'cdot',3.5);d.dot(C,'cdot');d.label(C,'C',O);d.label(O,'O',mid(A,B),'lbl sm',14);
  return [['AB = CD',L(A,B)+' = '+L(C,D)],['AD = BC',L(A,D)+' = '+L(B,C)],['∠A = ∠C',fmt(ang(A,B,D))+'° = '+fmt(ang(C,B,D))+'°'],['AO = OC',L(A,O)+' = '+L(O,C)],['BO = OD',L(B,O)+' = '+L(O,D)]]}},

{id:'zugaheragci-bardzrutyun',name:'Զուգահեռագծի բարձրություն',topic:'poly',ru:'высота параллелограмма',en:'height of a parallelogram',
 def:'Զուգահեռագծի բարձրություն է կոչվում նրա որևէ կողմի կետից հանդիպակաց կողմը պարունակող ուղղին տարված ուղղահայացը։',
 prop:'Զուգահեռագծի մակերեսը հավասար է նրա կողմի և այդ կողմին տարված բարձրության արտադրյալին՝ S = a·h։',
 hint:'Թեքիր զուգահեռագիծը․ BH բարձրությունը միշտ ուղղահայաց է AD-ին։',
 pts:PAR_PTS, center:S=>mid(S.B,S.D),
 draw(P,d){const {A,B,D}=P,C=parC(P),H=foot(B,A,D);d.line(A,D,'dash');d.poly([A,B,C,D]);d.seg(B,H,'geo');
  d.right(H,B,dist(H,D)>1?D:A);d.dot(H);d.label(H,'H',B);d.dot(C,'cdot');d.label(C,'C',mid(B,D));
  d.label(mid(A,D),'a',mid(B,C),'lbl p',14);d.label(mid(B,H),'h',add(mid(B,H),[ (dot(sub(D,A),[1,0])>0?1:-1)*10,0]),'lbl g',12);
  const a=dist(A,D)/U,h=dist(B,H)/U;
  return [['a = AD',fmt(a,2)],['h = BH',fmt(h,2)],['S = a·h',fmt(a*h,2)]]}},

{id:'uxxankyun',name:'Ուղղանկյուն',topic:'poly',ru:'прямоугольник',en:'rectangle',
 def:'Ուղղանկյուն է կոչվում այն զուգահեռագիծը, որի բոլոր անկյունները ուղիղ են։',
 prop:'Ուղղանկյան անկյունագծերը հավասար են։',
 hint:'Փոխիր ուղղանկյան չափերը և պտտիր այն․ AC և BD անկյունագծերը միշտ հավասար են։',
 pts:RECT_PTS, fix:rectFix, center:S=>mid(S.A,S.C),
 draw(P,d){const {A,B,C}=P,D=rectD(P),O=mid(A,C);d.poly([A,B,C,D]);d.seg(A,C,'geo');d.seg(B,D,'geo2');
  [[A,B,D],[B,C,A],[C,D,B],[D,A,C]].forEach(([v,p,q])=>d.right(v,p,q,11));d.dot(D,'cdot');d.label(D,'D',O);
  return [['∠A = ∠B = ∠C = ∠D','90°'],['AC',L(A,C)],['BD',L(B,D)]]}},

{id:'shexankyun',name:'Շեղանկյուն',topic:'poly',ru:'ромб',en:'rhombus',
 def:'Շեղանկյուն է կոչվում այն զուգահեռագիծը, որի բոլոր կողմերը հավասար են։',
 prop:'Շեղանկյան անկյունագծերը փոխուղղահայաց են և կիսում են նրա անկյունները։',
 hint:'Շարժիր A և B գագաթները․ կողմերը միշտ հավասար են, անկյունագծերը՝ ուղղահայաց։',
 pts:{A:[70,150],B:[200,70]}, center:()=>C0,
 fix(S){const O=C0,n=perp(unit(sub(S.A,O)));let t=dot(sub(S.B,O),n);if(Math.abs(t)<25)t=t<0?-25:25;S.B=add(O,mul(n,t));},
 draw(P,d){const O=C0,{A,B}=P,C=sub(mul(O,2),A),D=sub(mul(O,2),B);d.poly([A,B,C,D]);d.seg(A,C,'geo');d.seg(B,D,'geo2');
  d.right(O,A,B,11);d.tick(A,B);d.tick(B,C);d.tick(C,D);d.tick(D,A);d.angle(A,B,O,30,'arc1');d.angle(A,O,D,38,'arc1');
  d.dot(O,'cdot',3.5);d.dot(C,'cdot');d.dot(D,'cdot');d.label(C,'C',O);d.label(D,'D',O);
  return [['AB = BC = CD = DA',L(A,B)],['∠AOB',fmt(ang(O,A,B))+'°'],['∠BAO = ∠OAD',fmt(ang(A,B,O))+'° = '+fmt(ang(A,O,D))+'°']]}},

{id:'sexan',name:'Սեղան',topic:'poly',ru:'трапеция',en:'trapezoid',
 def:'Սեղան է կոչվում այն քառանկյունը, որի երկու կողմերը զուգահեռ են, իսկ մյուս երկուսը զուգահեռ չեն։',
 prop:'Սեղանի զուգահեռ կողմերը կոչվում են հիմքեր, իսկ մյուս երկու կողմերը՝ սրունքներ։ Սեղանի մակերեսը՝ S = (a + b)/2 · h։',
 hint:'Շարժիր գագաթները․ C-ն սահում է BC ∥ AD ուղղով։',
 pts:TRAP_PTS, fix:trapFix, center:trapCtr,
 draw(P,d){const {A,B,C,D}=P;d.poly([A,B,C,D]);d.seg(A,D,'geo');d.seg(B,C,'geo');d.par(A,D);d.par(B,C);
  const pr=Math.abs(cross(unit(sub(B,A)),unit(sub(C,D))))<0.01;
  return [['AD ∥ BC','Այո'],['AB ∥ CD',pr?'Այո — սա արդեն զուգահեռագիծ է':'Ոչ'],['AD',L(A,D)],['BC',L(B,C)]]}},

{id:'sexani-himqer',name:'Սեղանի հիմքեր',topic:'poly',ru:'основания трапеции',en:'bases of a trapezoid',
 def:'Սեղանի հիմքեր են կոչվում նրա զուգահեռ կողմերը։',
 prop:'Սեղանի հիմքերը զուգահեռ են, բայց հավասար չեն (հակառակ դեպքում քառանկյունը զուգահեռագիծ կլիներ)։',
 hint:'Փոխիր սեղանի ձևը․ AD և BC հիմքերը մնում են զուգահեռ։',
 pts:TRAP_PTS, fix:trapFix, center:trapCtr,
 draw(P,d){const {A,B,C,D}=P;d.poly([A,B,C,D]);d.seg(A,D,'geo');d.seg(B,C,'geo');d.par(A,D);d.par(B,C);
  d.label(mid(A,D),'հիմք',mid(B,C),'lbl g sm',16);d.label(mid(B,C),'հիմք',mid(A,D),'lbl g sm',16);
  return [['AD',L(A,D)],['BC',L(B,C)],['AD ∥ BC','Այո']]}},

{id:'sexani-srunqner',name:'Սեղանի սրունքներ',topic:'poly',ru:'боковые стороны трапеции',en:'legs of a trapezoid',
 def:'Սեղանի սրունքներ են կոչվում նրա ոչ զուգահեռ կողմերը։',
 prop:'Եթե սեղանի սրունքները հավասար են, սեղանը կոչվում է հավասարասրուն։ Հավասարասրուն սեղանի հիմքին առընթեր անկյունները հավասար են։',
 hint:'Փորձիր C-ն տեղադրել այնպես, որ AB-ն և CD-ն հավասար լինեն։',
 pts:TRAP_PTS, fix:trapFix, center:trapCtr,
 draw(P,d){const {A,B,C,D}=P;d.poly([A,B,C,D]);d.seg(A,B,'geo2');d.seg(C,D,'geo2');
  const ct=trapCtr(P);d.label(mid(A,B),'սրունք',ct,'lbl p sm',30);d.label(mid(C,D),'սրունք',ct,'lbl p sm',30);
  const eq=Math.abs(dist(A,B)-dist(C,D))/U<0.05;
  return [['AB',L(A,B)],['CD',L(C,D)],['Հավասարասրո՞ւն է',yes(eq)]]}},

{id:'sexani-bardzrutyun',name:'Սեղանի բարձրություն',topic:'poly',ru:'высота трапеции',en:'height of a trapezoid',
 def:'Սեղանի բարձրություն է կոչվում մի հիմքի որևէ կետից մյուս հիմքը պարունակող ուղղին տարված ուղղահայացը։',
 prop:'Սեղանի մակերեսը հավասար է հիմքերի կիսագումարի և բարձրության արտադրյալին՝ S = (a + b)/2 · h։',
 hint:'Շարժիր գագաթները․ BH-ը միշտ ուղղահայաց է հիմքերին։',
 pts:TRAP_PTS, fix:trapFix, center:trapCtr,
 draw(P,d){const {A,B,C,D}=P,H=foot(B,A,D);d.line(A,D,'dash');d.poly([A,B,C,D]);d.seg(B,H,'geo');
  d.right(H,B,dist(H,D)>1?D:A);d.dot(H);d.label(H,'H',B);
  const a=dist(A,D)/U,b=dist(B,C)/U,h=dist(B,H)/U;
  return [['h = BH',fmt(h,2)],['AD + BC',fmt(a+b,2)],['S = (AD + BC)/2 · h',fmt((a+b)/2*h,2)]]}},

{id:'sexani-mijin-gic',name:'Սեղանի միջին գիծ',topic:'poly',ru:'средняя линия трапеции',en:'midsegment of a trapezoid',
 def:'Սեղանի միջին գիծ է կոչվում նրա սրունքների միջնակետերը միացնող հատվածը։',
 prop:'Սեղանի միջին գիծը զուգահեռ է հիմքերին և հավասար է նրանց կիսագումարին։',
 hint:'Փոխիր սեղանը․ MN-ը միշտ հավասար է (AD + BC)/2-ի։',
 pts:TRAP_PTS, fix:trapFix, center:trapCtr,
 draw(P,d){const {A,B,C,D}=P,M=mid(A,B),N=mid(D,C);d.poly([A,B,C,D]);d.seg(M,N,'geo');
  d.tick(A,M,1);d.tick(M,B,1);d.tick(D,N,2);d.tick(N,C,2);d.dot(M);d.dot(N);const ct=trapCtr(P);d.label(M,'M',ct);d.label(N,'N',ct);
  return [['MN',L(M,N)],['(AD + BC) ։ 2',fmt((dist(A,D)+dist(B,C))/2/U,2)],['MN ∥ AD','Այո']]}},

{id:'uxxankyun-sexan',name:'Ուղղանկյուն սեղան',topic:'poly',ru:'прямоугольная трапеция',en:'right trapezoid',
 def:'Սեղանը կոչվում է ուղղանկյուն, եթե նրա սրունքներից մեկն ուղղահայաց է հիմքերին։',
 prop:'Ուղղանկյուն սեղանի՝ հիմքերին ուղղահայաց սրունքը նրա բարձրությունն է։ Այդ սրունքին առընթեր երկու անկյունները ուղիղ են։',
 hint:'Շարժիր A, C, D կետերը․ AB-ն միշտ ուղղահայաց է հիմքերին։',
 pts:{A:[70,240],C:[250,80],D:[350,240]}, nolabels:true,
 draw(P,d){const {A,C,D}=P,n=perp(unit(sub(D,A))),B=add(A,mul(n,dot(sub(C,A),n)));
  d.poly([A,B,C,D]);d.seg(A,B,'geo');d.right(A,B,D,12);d.right(B,A,C,12);d.dot(B,'cdot');
  const ct=ctrOf(A,B,C,D);[[A,'A'],[B,'B'],[C,'C'],[D,'D']].forEach(([p,t])=>d.label(p,t,ct));
  return [['AB = h',L(A,B)],['∠A = ∠B','90°'],['∠C + ∠D',fmt(ang(C,B,D)+ang(D,A,C))+'°']]}},

/* ================= Շրջան ================= */
{id:'shrjanayin-sektor',name:'Շրջանային սեկտոր',topic:'circ',ru:'круговой сектор',en:'circular sector',
 def:'Շրջանային սեկտոր է կոչվում շրջանի այն մասը, որը սահմանափակված է աղեղով և այդ աղեղի ծայրակետերը շրջանի կենտրոնին միացնող երկու շառավիղներով։',
 prop:'α աստիճանանոց աղեղով սեկտորի մակերեսը՝ S = πR²·α / 360°։',
 hint:'Շարժիր A և B կետերը շրջանագծով և հետևիր, թե ինչպես է փոխվում մակերեսը։',
 pts:{A:[200+R0*Math.cos(3.6),150+R0*Math.sin(3.6)],B:[200+R0*Math.cos(5.4),150+R0*Math.sin(5.4)]},
 fix:circFix('A','B'), center:()=>C0,
 draw(P,d){const {A,B}=P,O=C0,[a,s]=arcSpan(A,B);d.circle(O,R0);d.arcC(O,R0,a,s,'fill1','wedge');d.arcC(O,22,a,s,'arc1','wedge');
  d.dot(O,'cdot');d.text(add(O,mul([Math.cos((a+s/2)*Math.PI/180),Math.sin((a+s/2)*Math.PI/180)],-18)),'O');
  const R=R0/U;return [['α',fmt(s)+'°'],['R',fmt(R,2)],['S = πR²α/360°',fmt(Math.PI*R*R*s/360,2)]]}},

{id:'shrjanayin-segment',name:'Շրջանային սեգմենտ',topic:'circ',ru:'круговой сегмент',en:'circular segment',
 def:'Շրջանային սեգմենտ է կոչվում շրջանի այն մասը, որը սահմանափակված է աղեղով և այդ աղեղի ծայրակետերը միացնող լարով։',
 prop:'Եթե α < 180°, սեգմենտի մակերեսը հավասար է սեկտորի և AOB եռանկյան մակերեսների տարբերությանը։ Ընդհանուր բանաձևը՝ S = R²/2 · (πα/180° − sin α)։',
 hint:'Շարժիր A և B կետերը․ սեգմենտը սահմանափակված է աղեղով և AB լարով։',
 pts:{A:[200+R0*Math.cos(3.4),150+R0*Math.sin(3.4)],B:[200+R0*Math.cos(5.6),150+R0*Math.sin(5.6)]},
 fix:circFix('A','B'), center:()=>C0,
 draw(P,d){const {A,B}=P,O=C0,[a,s]=arcSpan(A,B);d.circle(O,R0);d.seg(O,A,'dash');d.seg(O,B,'dash');d.arcC(O,R0,a,s,'fill1','chord');d.seg(A,B,'geo');
  d.dot(O,'cdot');d.label(O,'O',mid(A,B),'lbl',16);
  const R=R0/U,ar=s*Math.PI/180;return [['◡AB = α',fmt(s)+'°'],['AB լար',L(A,B)],['S',fmt(R*R/2*(ar-Math.sin(ar)),2)]]}},

/* ================= Եռանկյունաչափություն ================= */
{id:'sinus',name:'Սինուս',topic:'trig',ru:'синус',en:'sine',
 def:'Ուղղանկյուն եռանկյան սուր անկյան սինուս է կոչվում այդ անկյան դիմացի էջի հարաբերությունը ներքնաձիգին։',
 prop:'Սուր անկյան սինուսը կախված է միայն անկյան մեծությունից, ոչ թե եռանկյան չափերից։ sin²α + cos²α = 1։',
 hint:'Մեծացրու եռանկյունը՝ չփոխելով α անկյունը․ BC ։ AB հարաբերությունը չի փոխվի։',
 pts:{A:[60,240],C:[320,240],B:[320,90]},
 fix(S){const n=perp(unit(sub(S.C,S.A)));let t=dot(sub(S.B,S.C),n);if(Math.abs(t)<20)t=t<0?-20:20;S.B=add(S.C,mul(n,t));},
 draw(P,d){const {A,B,C}=P;d.poly([A,B,C]);d.seg(B,C,'geo');d.seg(A,B,'geo2');d.right(C,A,B,12);d.angle(A,C,B,34,'arc1');
  d.text(add(A,mul(unit(add(unit(sub(B,A)),unit(sub(C,A)))),50)),'α','lbl r');
  const al=ang(A,B,C);return [['α',fmt(al)+'°'],['BC (դիմացի էջ)',L(B,C)],['AB (ներքնաձիգ)',L(A,B)],['BC ։ AB',fmt(dist(B,C)/dist(A,B),3)],['sin α',fmt(Math.sin(al*Math.PI/180),3)]]}},

/* ================= Վեկտորներ ================= */
{id:'vektor',name:'Ուղղորդված հատված կամ վեկտոր',topic:'vec',ru:'направленный отрезок, вектор',en:'directed segment, vector',
 def:'Վեկտոր կամ ուղղորդված հատված է կոչվում այն հատվածը, որի համար նշված է, թե նրա ծայրակետերից որն է սկիզբը, և որը՝ վերջը։',
 prop:'[[AB]] և [[BA]] վեկտորներն ունեն նույն երկարությունը, բայց հակադիր ուղղություններ։',
 hint:'Շարժիր A սկիզբը և B վերջը։',
 pts:{A:[80,200],B:[280,80]}, snap:true,
 draw(P,d){const {A,B}=P;d.arrow(A,B,COL.geo,3.4);d.vlabel(add(mid(A,B),mul(perp(unit(sub(B,A))),-18)),'AB','lbl g');
  return [['Սկիզբ','A'],['Վերջ','B'],['|[[AB]]|',L(A,B)]]}},

{id:'zroyakan-vektor',name:'Զրոյական վեկտոր',topic:'vec',ru:'нулевой вектор',en:'zero vector',
 def:'Վեկտորը, որի սկիզբը և վերջը համընկնում են, կոչվում է զրոյական վեկտոր և նշանակվում է [[0]]։',
 prop:'Զրոյական վեկտորի երկարությունը 0 է, իսկ ուղղությունը որոշված չէ։ Զրոյական վեկտորը համագիծ է ցանկացած վեկտորի։',
 hint:'Քաշիր B կետը և դիր A-ի վրա։',
 pts:{A:[120,160],B:[280,120]}, snap:true, nolabels:true,
 draw(P,d){const {A,B}=P,z=dist(A,B)<1;
  if(z){d.circle(A,15,'geo');d.vlabel(add(A,[0,-32]),'0','lbl g');d.text(add(A,[0,30]),'A = B')}
  else{d.arrow(A,B,COL.geo,3.4);d.label(A,'A',B);d.label(B,'B',A)}
  return [['|[[AB]]|',L(A,B)],['Զրոյակա՞ն է',yes(z)]]}},

{id:'vektori-erkarutyun',name:'Վեկտորի երկարություն',topic:'vec',ru:'длина вектора',en:'length of a vector',
 def:'Վեկտորի երկարություն կամ մոդուլ է կոչվում այն ներկայացնող ուղղորդված հատվածի երկարությունը։ Նշանակվում է |[[a]]|։',
 prop:'[[a]]{x; y} վեկտորի երկարությունը՝ |[[a]]| = √(x² + y²)։',
 hint:'Շարժիր վեկտորի ծայրերը․ երկարությունը հաշվվում է Պյութագորասի թեորեմով։',
 pts:{A:[80,240],B:[280,80]}, snap:true,
 draw(P,d){const {A,B}=P,K=[B[0],A[1]],v=vc(A,B);
  if(v[0]&&v[1]){d.seg(A,K,'dash');d.seg(K,B,'dash');d.right(K,A,B,10);
   d.text(add(mid(A,K),[0,A[1]<B[1]?-14:14]),'|x| = '+fmt(Math.abs(v[0])),'lbl sm');d.text(add(mid(K,B),[B[0]>A[0]?26:-26,0]),'|y| = '+fmt(Math.abs(v[1])),'lbl sm');}
  d.arrow(A,B,COL.geo,3.4);
  return [['[[a]]{x; y}',vstr(v)],['x² + y²',fmt(v[0]**2+v[1]**2)],['|[[a]]|',fmt(Math.hypot(v[0],v[1]),2)]]}},

{id:'vektori-koordinatner',name:'Վեկտորի կոորդինատներ',topic:'vec',ru:'координаты вектора',en:'coordinates of a vector',
 def:'Եթե [[a]] = x·[[i]] + y·[[j]], որտեղ [[i]]-ն և [[j]]-ն կոորդինատային վեկտորներն են, ապա x և y թվերը կոչվում են [[a]] վեկտորի կոորդինատներ։',
 prop:'Եթե A(x₁; y₁) և B(x₂; y₂), ապա [[AB]]{x₂ − x₁; y₂ − y₁}։',
 hint:'Շարժիր A և B կետերը և համեմատիր կետերի ու վեկտորի կոորդինատները։',
 pts:{A:[160,200],B:[320,80]}, snap:true,
 draw(P,d){const {A,B}=P;d.axes(O2);d.arrow(O2,add(O2,[U,0]),COL.geo2,3);d.arrow(O2,add(O2,[0,-U]),COL.geo2,3);
  d.vlabel(add(O2,[22,16]),'i','lbl p');d.vlabel(add(O2,[-14,-24]),'j','lbl p');
  d.seg([A[0],O2[1]],A,'dash');d.seg([B[0],O2[1]],B,'dash');d.arrow(A,B,COL.geo,3.4);
  return [['A',pc(A)],['B',pc(B)],['[[AB]]',vstr(vc(A,B))]]}},

{id:'vektorneri-gumar',name:'Վեկտորների գումար',topic:'vec',ru:'сумма векторов',en:'sum of vectors',
 def:'Եթե [[a]] = [[AB]] և [[b]] = [[BC]], ապա [[AC]] վեկտորը կոչվում է [[a]] և [[b]] վեկտորների գումար (եռանկյան կանոն)։',
 prop:'Զուգահեռագծի կանոն․ ընդհանուր սկզբից տարված [[a]] և [[b]] վեկտորների գումարը նրանց վրա կառուցված զուգահեռագծի անկյունագիծն է։ [[a]] + [[b]] = [[b]] + [[a]]։',
 hint:'Շարժիր A, B, C կետերը․ կետագծերը ցույց են տալիս զուգահեռագծի կանոնը։',
 pts:{A:[80,200],B:[200,240],C:[320,80]}, snap:true,
 draw(P,d){const {A,B,C}=P,D=add(A,sub(C,B));d.seg(A,D,'dash');d.seg(D,C,'dash');
  d.arrow(A,C,COL.geo,4);d.arrow(A,B,COL.geo2,3);d.arrow(B,C,COL.acc,3);
  d.vlabel(add(mid(A,B),mul(perp(unit(sub(B,A))),16)),'a','lbl p');d.vlabel(add(mid(B,C),mul(perp(unit(sub(C,B))),16)),'b','lbl r');
  d.vlabel(add(mid(A,C),mul(perp(unit(sub(C,A))),-22)),'a + b','lbl g');
  const a=vc(A,B),b=vc(B,C);return [['[[a]]',vstr(a)],['[[b]]',vstr(b)],['[[a]] + [[b]]',vstr([a[0]+b[0],a[1]+b[1]])]]}},

{id:'vektorneri-tarberutyun',name:'Վեկտորների տարբերություն',topic:'vec',ru:'разность векторов',en:'difference of vectors',
 def:'[[a]] և [[b]] վեկտորների տարբերություն է կոչվում այն վեկտորը, որի գումարը [[b]] վեկտորի հետ հավասար է [[a]] վեկտորին։',
 prop:'Եթե [[a]] = [[OA]] և [[b]] = [[OB]], ապա [[a]] − [[b]] = [[BA]]։ Նաև [[a]] − [[b]] = [[a]] + (−[[b]])։',
 hint:'Շարժիր A և B կետերը․ a − b վեկտորը միշտ B-ից A է։',
 pts:{A:[320,160],B:[200,80]}, snap:true,
 draw(P,d){const O=[120,240],{A,B}=P;d.arrow(O,A,COL.geo2,3);d.arrow(O,B,COL.acc,3);d.arrow(B,A,COL.geo,4);
  d.dot(O,'cdot');d.label(O,'O',mid(A,B));
  d.vlabel(add(mid(O,A),mul(perp(unit(sub(A,O))),-16)),'a','lbl p');d.vlabel(add(mid(O,B),mul(perp(unit(sub(B,O))),16)),'b','lbl r');
  d.vlabel(add(mid(B,A),mul(perp(unit(sub(A,B))),18)),'a − b','lbl g');
  const a=vc(O,A),b=vc(O,B);return [['[[a]]',vstr(a)],['[[b]]',vstr(b)],['[[a]] − [[b]]',vstr([a[0]-b[0],a[1]-b[1]])]]}},

{id:'vektori-ev-tvi-artadryal',name:'Վեկտորի և թվի արտադրյալ',topic:'vec',ru:'произведение вектора на число',en:'product of a vector and a number',
 def:'Ոչ զրոյական [[a]] վեկտորի և k թվի արտադրյալ է կոչվում այն վեկտորը, որի երկարությունը հավասար է |k|·|[[a]]|-ի, և որը համուղղված է [[a]]-ին, եթե k > 0, և հակուղղված է, եթե k < 0։',
 prop:'k·[[a]] և [[a]] վեկտորները համագիծ են։ Եթե k = 0, ապա k·[[a]] = [[0]]։',
 hint:'Փոխիր k թիվը սահիչով և շարժիր a վեկտորի ծայրը։',
 pts:{A:[280,120]}, snap:true, nolabels:true,
 params:[{k:'k',label:'k թիվը',min:-3,max:3,step:.5,val:2}],
 draw(P,d,p){const O=[200,160],{A}=P,k=p.k,B=add(O,mul(sub(A,O),k));d.arrow(O,B,COL.geo,9,.4);d.arrow(O,A,COL.ink,3);
  d.dot(O,'cdot');d.vlabel(add(A,mul(perp(unit(sub(A,O))),18)),'a');if(k)d.vlabel(add(B,mul(perp(unit(sub(B,O))),-20)),'k·a','lbl g');
  const la=dist(O,A)/U;return [['k',fmt(k)],['|[[a]]|',fmt(la,2)],['|k·[[a]]|',fmt(Math.abs(k)*la,2)],['Ուղղությունը',k>0?'համուղղված':k<0?'հակուղղված':'զրոյական վեկտոր']]}},

{id:'vektorakan-mecutyun',name:'Վեկտորական մեծություն',topic:'vec',ru:'векторная величина',en:'vector quantity',
 def:'Մեծությունը կոչվում է վեկտորական, եթե այն բնութագրվում է ոչ միայն թվային արժեքով, այլև ուղղությամբ (օրինակ՝ ուժը, արագությունը, տեղափոխությունը)։',
 prop:'Վեկտորական մեծությունը պատկերվում է վեկտորով, որի երկարությունը համապատասխանում է մեծության թվային արժեքին, իսկ ուղղությունը՝ մեծության ուղղությանը։',
 hint:'Փոխիր արագության վեկտորը․ փոխվում է և՛ թվային արժեքը, և՛ ուղղությունը։',
 pts:{P:[120,200],V:[280,120]}, snap:true, nolabels:true,
 draw(S,d){const {P,V}=S;d.arrow(P,V,COL.acc,3.6);d.circle(P,13,'cdot');d.text(add(P,[0,28]),'մարմին','lbl sm');
  d.vlabel(add(mid(P,V),mul(perp(unit(sub(V,P))),-18)),'v','lbl r');
  const v=vc(P,V),a=(Math.atan2(v[1],v[0])*180/Math.PI+360)%360;
  return [['Արագություն՝ |[[v]]|',fmt(Math.hypot(v[0],v[1]),2)+' մ/վ'],['Ուղղություն (Ox-ից)',dist(P,V)<1?'—':fmt(a)+'°'],['Զանգված (սկալյար)','2 կգ']]}},

{id:'skalyar-mecutyun',name:'Սկալյար մեծություն',topic:'vec',ru:'скалярная величина',en:'scalar quantity',
 def:'Մեծությունը կոչվում է սկալյար, եթե այն լիովին բնութագրվում է միայն իր թվային արժեքով (օրինակ՝ երկարությունը, մակերեսը, զանգվածը, ժամանակը, ջերմաստիճանը)։',
 prop:'Սկալյար մեծությունները գումարվում են որպես սովորական թվեր, իսկ վեկտորականները՝ վեկտորների գումարման կանոնով։',
 hint:'Պտտիր ուղղանկյունը․ նրա մակերեսը չի փոխվում, որովհետև մակերեսը ուղղություն չունի։',
 pts:RECT_PTS, fix:rectFix, center:S=>mid(S.A,S.C),
 draw(P,d){const {A,B,C}=P,D=rectD(P);d.poly([A,B,C,D],'fill1');d.dot(D,'cdot');d.label(D,'D',mid(A,C));
  const a=dist(B,C)/U,b=dist(A,B)/U;d.text(mid(A,C),'S = '+fmt(a*b,2),'lbl g');
  return [['Երկարություն',fmt(a,2)],['Լայնություն',fmt(b,2)],['Մակերես',fmt(a*b,2)],['Ուղղություն','չունի']]}},

{id:'skalyar-artadryal',name:'Սկալյար արտադրյալ',topic:'vec',ru:'скалярное произведение',en:'dot product',
 def:'Երկու վեկտորների սկալյար արտադրյալ է կոչվում այդ վեկտորների երկարությունների և նրանց կազմած անկյան կոսինուսի արտադրյալը՝ [[a]]·[[b]] = |[[a]]|·|[[b]]|·cos φ։',
 prop:'[[a]]{x₁; y₁} և [[b]]{x₂; y₂} վեկտորների համար [[a]]·[[b]] = x₁x₂ + y₁y₂։ Ոչ զրոյական վեկտորները ուղղահայաց են այն և միայն այն դեպքում, երբ [[a]]·[[b]] = 0։',
 hint:'Շարժիր վեկտորների ծայրերը․ երբ վեկտորներն ուղղահայաց են, արտադրյալը 0 է։',
 pts:{A:[320,80],B:[280,240]}, snap:true, nolabels:true,
 draw(P,d){const O=[200,160],{A,B}=P,a=vc(O,A),b=vc(O,B),s=a[0]*b[0]+a[1]*b[1];
  if(dist(O,A)>1&&dist(O,B)>1){if(Math.abs(s)<1e-9)d.right(O,A,B,12);else d.angle(O,A,B,26,'arc1');}
  d.arrow(O,A,COL.geo,3.4);d.arrow(O,B,COL.geo2,3.4);d.dot(O,'cdot');
  d.vlabel(add(A,mul(unit(sub(A,O)),18)),'a','lbl g');d.vlabel(add(B,mul(unit(sub(B,O)),18)),'b','lbl p');
  const phi=dist(O,A)>1&&dist(O,B)>1?ang(O,A,B):null;
  return [['[[a]]',vstr(a)],['[[b]]',vstr(b)],['φ',phi===null?'—':fmt(phi)+'°'],['x₁x₂ + y₁y₂',fmt(s,2)],['|[[a]]|·|[[b]]|·cos φ',phi===null?'0':fmt(Math.hypot(...a)*Math.hypot(...b)*Math.cos(phi*Math.PI/180),2)],['[[a]] ⟂ [[b]]',yes(phi!==null&&Math.abs(s)<1e-9)]]}},

{id:'vektornery-taracutyan-mej',name:'Վեկտորները տարածության մեջ',topic:'vec',kind:'3d',scale:34,ru:'векторы в пространстве',en:'vectors in space',
 def:'Տարածության մեջ նույնպես վեկտոր է կոչվում ուղղորդված հատվածը։ Տարածական ուղղանկյուն կոորդինատային համակարգում վեկտորն ունի երեք կոորդինատ՝ [[a]]{x; y; z}։',
 prop:'[[a]]{x; y; z} վեկտորի երկարությունը՝ |[[a]]| = √(x² + y² + z²)։',
 hint:'Փոխիր կոորդինատները սահիչներով և քաշիր գծագիրը՝ պտտելու համար։',
 params:[{k:'x',label:'x',min:-3,max:3,step:1,val:2},{k:'y',label:'y',min:-3,max:3,step:1,val:3},{k:'z',label:'z',min:-3,max:3,step:1,val:2}],
 draw(p,d){const M=(x,y,z)=>[y,z,x];const T=3.7;
  [['x',[1,0,0]],['y',[0,1,0]],['z',[0,0,1]]].forEach(([n,e])=>{d.seg3(M(...e.map(c=>-c*T)),M(0,0,0),'dash');d.arrow3(M(0,0,0),M(...e.map(c=>c*T)),COL.muted,1.6);
   d.text(add(d.P(M(...e.map(c=>c*(T+.35)))),[0,0]),n,'lbl sm');for(let i=-3;i<=3;i++)if(i)d.dot3(M(...e.map(c=>c*i)),'cdot',1.8);});
  const {x,y,z}=p,Pt=M(x,y,z),Q=M(x,y,0);
  d.seg3(Pt,Q,'dash');d.seg3(Q,M(x,0,0),'dash');d.seg3(Q,M(0,y,0),'dash');
  d.arrow3(M(0,0,0),Pt,COL.geo,3.6);d.dot3(Pt,'gdot',4);d.vlabel(add(d.P(Pt),[16,-6]),'a','lbl g');d.text(add(d.P(M(0,0,0)),[-12,12]),'O','lbl sm');
  return [['[[a]]',`{${fmt(x)}; ${fmt(y)}; ${fmt(z)}}`],['x² + y² + z²',fmt(x*x+y*y+z*z)],['|[[a]]|',fmt(Math.hypot(x,y,z),2)]]}},

/* ================= Մարմիններ ================= */
{id:'xoranard',name:'Խորանարդ',topic:'solid',kind:'3d',scale:38,ru:'куб',en:'cube',
 def:'Խորանարդ է կոչվում այն ուղղանկյունանիստը, որի բոլոր կողերը հավասար են։',
 prop:'Խորանարդի բոլոր վեց նիստերը հավասար քառակուսիներ են։ Խորանարդի անկյունագիծը՝ d = a√3։',
 params:[{k:'a',label:'Կողը՝ a',min:1,max:3.5,step:.5,val:2.5}],
 draw(p,d){const a=p.a,{Vs,F}=boxData(a,a,a);d.solid(Vs,F,['A','B','C','D','A₁','B₁','C₁','D₁']);d.seg3(Vs[0],Vs[6],'geo');
  return [['a',fmt(a,2)],['d = a√3 (AC₁)',fmt(a*Math.sqrt(3),2)],['S = 6a²',fmt(6*a*a,2)],['V = a³',fmt(a**3,2)]]}},

{id:'uxxankyunanist',name:'Ուղղանկյունանիստ',topic:'solid',kind:'3d',scale:36,ru:'прямоугольный параллелепипед',en:'rectangular cuboid',
 def:'Ուղղանկյունանիստ է կոչվում այն ուղիղ զուգահեռանիստը, որի հիմքը ուղղանկյուն է։',
 prop:'Ուղղանկյունանիստի բոլոր նիստերը ուղղանկյուններ են։ Նրա անկյունագծի քառակուսին հավասար է երեք չափումների քառակուսիների գումարին՝ d² = a² + b² + c²։',
 params:[{k:'a',label:'Երկարություն՝ a',min:1,max:4,step:.5,val:3.5},{k:'b',label:'Լայնություն՝ b',min:1,max:3,step:.5,val:2},{k:'c',label:'Բարձրություն՝ c',min:1,max:3.5,step:.5,val:2.5}],
 draw(p,d){const {a,b,c}=p,{Vs,F}=boxData(a,b,c);d.solid(Vs,F,['A','B','C','D','A₁','B₁','C₁','D₁']);d.seg3(Vs[0],Vs[6],'geo');
  return [['d (AC₁)',fmt(Math.sqrt(a*a+b*b+c*c),2)],['a² + b² + c²',fmt(a*a+b*b+c*c,2)],['V = a·b·c',fmt(a*b*c,2)]]}},

{id:'zugaheranist',name:'Զուգահեռանիստ',topic:'solid',kind:'3d',scale:42,ru:'параллелепипед',en:'parallelepiped',
 def:'Զուգահեռանիստ է կոչվում այն պրիզման, որի հիմքը զուգահեռագիծ է։',
 prop:'Զուգահեռանիստի բոլոր վեց նիստերը զուգահեռագծեր են, հանդիպակաց նիստերը զուգահեռ են և հավասար, իսկ չորս անկյունագծերը հատվում են մեկ կետում և այդ կետով կիսվում են։',
 params:[{k:'h',label:'Բարձրություն',min:1,max:3,step:.25,val:2.2},{k:'s',label:'Թեքություն',min:0,max:1.5,step:.25,val:.75}],
 draw(p,d){const {h,s}=p,b=[[-1.8,-h/2,-1],[1.2,-h/2,-1],[1.8,-h/2,1],[-1.2,-h/2,1]].map(v=>[v[0]-s/2,v[1],v[2]]);
  const {Vs,F}=prismData(b,[s,h,0]);d.solid(Vs,F,['A','B','C','D','A₁','B₁','C₁','D₁']);
  [[0,6],[1,7],[2,4],[3,5]].forEach(([i,j])=>d.seg3(Vs[i],Vs[j],'geo'));d.dot3(Vs.reduce((t,v)=>t.map((x,i)=>x+v[i]/8),[0,0,0]),'cdot',4);
  return [['Նիստեր','6 զուգահեռագիծ'],['Կողեր','12'],['Գագաթներ','8'],['Անկյունագծերը','հատվում և կիսվում են']]}},

{id:'prizma',name:'Պրիզմա',topic:'solid',kind:'3d',scale:40,ru:'призма',en:'prism',
 def:'Պրիզմա է կոչվում այն բազմանիստը, որի երկու նիստերը (հիմքերը) զուգահեռ հարթություններում գտնվող հավասար բազմանկյուններ են, իսկ մնացած նիստերը (կողմնային նիստերը)՝ զուգահեռագծեր։',
 prop:'Պրիզմայի կողմնային կողերը զուգահեռ են և հավասար։ n-անկյուն պրիզման ունի 2n գագաթ, 3n կող և n + 2 նիստ։',
 params:[{k:'n',label:'Հիմքի կողմերը՝ n',min:3,max:8,step:1,val:5},{k:'h',label:'Բարձրություն',min:1.5,max:3.5,step:.25,val:2.5},{k:'s',label:'Թեքություն',min:0,max:1.5,step:.25,val:.75}],
 draw(p,d){const {n,h,s}=p,b=ngon(n,1.6,-h/2).map(v=>[v[0]-s/2,v[1],v[2]]);const {Vs,F}=prismData(b,[s,h,0]);d.solid(Vs,F);
  return [['n',fmt(n)],['Գագաթներ՝ 2n',fmt(2*n)],['Կողեր՝ 3n',fmt(3*n)],['Նիստեր՝ n + 2',fmt(n+2)]]}},

{id:'uxix-prizma',name:'Ուղիղ պրիզմա',topic:'solid',kind:'3d',scale:40,ru:'прямая призма',en:'right prism',
 def:'Պրիզման կոչվում է ուղիղ, եթե նրա կողմնային կողերը ուղղահայաց են հիմքերին։',
 prop:'Ուղիղ պրիզմայի կողմնային նիստերը ուղղանկյուններ են, իսկ կողմնային մակերևույթի մակերեսը հավասար է հիմքի պարագծի և բարձրության արտադրյալին՝ S = P·h։',
 params:[{k:'n',label:'Հիմքի կողմերը՝ n',min:3,max:8,step:1,val:6},{k:'h',label:'Բարձրություն՝ h',min:1.5,max:3.5,step:.25,val:2.5}],
 draw(p,d){const {n,h}=p,r=1.6,{Vs,F}=prismData(ngon(n,r,-h/2),[0,h,0]);d.solid(Vs,F);d.seg3(Vs[0],Vs[n],'geo');
  const a=2*r*Math.sin(Math.PI/n);return [['Կողմնային նիստերը','ուղղանկյուններ'],['Հիմքի պարագիծ՝ P',fmt(n*a,2)],['h',fmt(h,2)],['S = P·h',fmt(n*a*h,2)]]}},

{id:'qaranist',name:'Քառանիստ',topic:'solid',kind:'3d',scale:46,ru:'тетраэдр',en:'tetrahedron',
 def:'Քառանիստ է կոչվում չորս եռանկյուն նիստերից կազմված բազմանիստը (եռանկյուն բուրգը)։',
 prop:'Քառանիստն ունի 4 գագաթ, 6 կող և 4 նիստ։ Նրա ցանկացած նիստ կարելի է համարել հիմք։',
 params:[{k:'h',label:'Գագաթի բարձրություն',min:1.5,max:4,step:.25,val:3}],
 draw(p,d){const h=p.h,Vs=[[-1.6,-h/2,-1],[1.7,-h/2,-.6],[0,-h/2,1.6],[.2,h/2,0]];
  const r=d.solid(Vs,[[0,1,2],[0,1,3],[1,2,3],[0,2,3]],['A','B','C','D']);
  return [['Գագաթներ',r.V],['Կողեր',r.E],['Նիստեր',r.F+' եռանկյուն']]}},

{id:'utanist',name:'Ութանիստ',topic:'solid',kind:'3d',scale:52,ru:'октаэдр',en:'octahedron',
 def:'Կանոնավոր ութանիստ է կոչվում այն բազմանիստը, որի ութ նիստերը կանոնավոր եռանկյուններ են, և յուրաքանչյուր գագաթում հատվում են չորս կող։',
 prop:'Ութանիստն ունի 6 գագաթ, 12 կող և 8 նիստ։ Էյլերի բանաձևը՝ Գ − Կ + Ն = 2։',
 draw(p,d){const s=2,Vs=[[s,0,0],[-s,0,0],[0,s,0],[0,-s,0],[0,0,s],[0,0,-s]];const r=d.solid(Vs,triFaces(Vs,s*Math.SQRT2));
  return [['Գագաթներ (Գ)',r.V],['Կողեր (Կ)',r.E],['Նիստեր (Ն)',r.F],['Գ − Կ + Ն',r.V-r.E+r.F]]}},

{id:'qsananist',name:'Քսանանիստ',topic:'solid',kind:'3d',scale:52,ru:'икосаэдр',en:'icosahedron',
 def:'Կանոնավոր քսանանիստ է կոչվում այն բազմանիստը, որի քսան նիստերը կանոնավոր եռանկյուններ են, և յուրաքանչյուր գագաթում հատվում են հինգ կող։',
 prop:'Քսանանիստն ունի 12 գագաթ, 30 կող և 20 նիստ։ Էյլերի բանաձևը՝ Գ − Կ + Ն = 2։',
 draw(p,d){const f=(1+Math.sqrt(5))/2,k=1.2,Vs=[];
  [-1,1].forEach(a=>[-1,1].forEach(b=>{Vs.push([0,a*k,b*f*k],[a*k,b*f*k,0],[b*f*k,0,a*k])}));
  const r=d.solid(Vs,triFaces(Vs,2*k));
  return [['Գագաթներ (Գ)',r.V],['Կողեր (Կ)',r.E],['Նիստեր (Ն)',r.F],['Գ − Կ + Ն',r.V-r.E+r.F]]}},

{id:'pttakan-makerevuyt',name:'Պտտական մակերևույթ',topic:'solid',kind:'3d',scale:44,ru:'поверхность вращения',en:'surface of revolution',
 def:'Պտտական մակերևույթ է կոչվում այն մակերևույթը, որն առաջանում է որևէ գծի (ծնիչի)՝ ուղղի (առանցքի) շուրջը պտտվելիս։',
 prop:'Գլանային, կոնային և գնդային մակերևույթները պտտական մակերևույթներ են։ Պտտական մակերևույթի հատույթը առանցքին ուղղահայաց հարթությամբ շրջանագիծ է։',
 hint:'Ընտրիր ծնիչը, փոխիր պտտման անկյունը և քաշիր գծագիրը՝ պտտելու համար։',
 params:[{k:'t',label:'Մակերևույթ',opts:['Գլանային','Կոնային','Գնդային'],val:0},{k:'phi',label:'Պտտման անկյուն',min:0,max:360,step:5,val:270}],
 draw(p,d){const pr=[t=>[1.4,-1.6+3.2*t],t=>[1.8*(1-t),-1.6+3.2*t],t=>{const a=-Math.PI/2+Math.PI*t;return [1.9*Math.cos(a),1.9*Math.sin(a)]}][p.t];
  const S=(t,th)=>{const [r,y]=pr(t);return [r*Math.cos(th),y,r*Math.sin(th)]},phi=p.phi*Math.PI/180,N=28;
  d.seg3([0,-2.5,0],[0,2.5,0],'dash');
  for(let th=0;th<=phi+1e-9;th+=Math.PI/9)d.pl3([...Array(N+1)].map((_,i)=>S(i/N,th)),'thin');
  const ts=p.t===2?[1/6,2/6,3/6,4/6,5/6]:[0,.25,.5,.75,1];
  ts.forEach(t=>{const m=Math.max(2,Math.ceil(p.phi/5));d.pl3([...Array(m+1)].map((_,i)=>S(t,phi*i/m)),'thin')});
  const g=[...Array(N+1)].map((_,i)=>S(i/N,phi));d.pl3(g,'geo');
  const [r1,y1]=pr(.5);d.text(add(d.P([r1*Math.cos(phi),y1,r1*Math.sin(phi)]),[18,0]),'ծնիչ','lbl g sm');
  d.text(add(d.P([0,2.5,0]),[0,-10]),'առանցք','lbl sm');
  return [['Մակերևույթը',['գլանային','կոնային','գնդային'][p.t]],['Ծնիչը',['առանցքին զուգահեռ հատված','առանցքը հատող հատված','կիսաշրջանագիծ'][p.t]],['Պտտման անկյուն',fmt(p.phi)+'°']]}},
];
