(()=>{'use strict';
const C={},sumar=(t,f)=>(C[t]=C[t]||[]).push(f);
const clas=(t,p,o,x,E=[])=>sumar(t,{n:x.length,hacer:(r,j)=>{const[c,i,e]=x[j];return{c,p,o,r:i,e:e||E[i]||''}}});
const elige=(t,x)=>sumar(t,{n:x.length,hacer:(r,j)=>{const[p,o,e='']=x[j],m=r.mezcla(o.map((_,k)=>k));return{p,o:m.map(k=>o[k]),r:m.indexOf(0),e}}});
const cuenta=(t,f,m=2)=>sumar(t,{n:0,m,hacer:f});
const mil=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,'.'),dec=(x,d=1)=>{const[a,b]=String(+(+x).toFixed(d)).split('.');return(a.length>3?mil(a):a)+(b?','+b:'')};
const junta=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a.at(-1);
const tabla=(cap,cab,fil)=>`<div class="tb nu"><table>${cap?`<caption>${cap}</caption>`:''}<thead><tr>${cab.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${fil.map(f=>`<tr>${f.map((c,j)=>j?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const LUG='Bahía Blanca,Punta Alta,Coronel Dorrego,Tres Arroyos,Pigüé,Saavedra,Monte Hermoso,Coronel Pringles,Villarino,Puan,Tornquist,Patagones'.split(',');
const azar=f=>({f,n:(a,b,p=1)=>a+p*Math.floor(f()*(Math.floor((b-a)/p+1e-9)+1)),de:v=>v[Math.floor(f()*v.length)],mezcla:v=>{v=[...v];for(let i=v.length;i>1;){const j=Math.floor(f()*i--);[v[i],v[j]]=[v[j],v[i]]}return v}});
const delTema=(r,t,k,f=[],y=[])=>{
  const F=C[t],sale=[],ya=new Set(),vis=new Set(),lleno=()=>sale.length>=k;
  const pon=c=>{if(ya.has(c)||lleno())return;ya.add(c);const[j,i]=c.split('.'),fija=F[j].n;let q,v,n=0;do{q=F[j].hacer(r,+i);v=[q.c,q.p,q.x].join('|')}while(!fija&&vis.has(v)&&++n<60);if(vis.has(v))return;vis.add(v);sale.push({t,k:fija?c:j+'.x',...q})};
  for(const c of r.mezcla(f.filter(c=>{const[a,b]=c.split('.');return F[a]&&(F[a].n?+b<F[a].n:1)})).slice(0,Math.ceil(k*.4)))pon(c);
  const cola=r.mezcla(F.map((_,j)=>j)).map(j=>F[j].n?r.mezcla(Array.from({length:F[j].n},(_,i)=>j+'.'+i)).filter(c=>!y.includes(c)):Array.from({length:F[j].m},(_,i)=>`${j}.x${i}`));
  while(!lleno()&&cola.some(q=>q.length))for(const q of cola){while(q.length&&ya.has(q[0]))q.shift();if(q.length)pon(q.shift())}
  for(const c of y){const[a,b]=c.split('.');if(F[a]&&F[a].n&&+b<F[a].n)pon(c)}
  return sale;
};
const ronda=(ts,n,fn=Math.random)=>{
  const r=azar(fn),T=r.mezcla(ts.filter(x=>C[x.t])),b=Math.floor(n/T.length),s=n%T.length;
  return r.mezcla(T.slice(0,n).flatMap((x,j)=>delTema(r,x.t,b+(j<s?1:0),x.f,x.y)));
};
clas('nucleo','¿Qué parte de la definición de epidemiología aparece?',['Distribución','Determinantes','Aplicación'],[
['«Los casos se juntaron en los barrios del sur».',0,'Dice dónde: el lugar es parte de la tríada.'],
['«La mayoría de quienes enfermaron tenía menos de 5 años».',0,'Dice a quiénes: la persona es parte de la tríada.'],
['«El aumento empezó en mayo y terminó en agosto».',0,'Dice cuándo: el tiempo es parte de la tríada.'],
['«Hubo 40 casos en varones y 12 en mujeres».',0,'Dice a quiénes les pasó. Todavía no explica por qué.'],
['«Se enferman porque toman agua de un pozo contaminado».',1],
['«Como duermen todos en la misma pieza, el virus pasa más fácil».',1],
['«Sin gas, calefaccionan con brasero, y el humo irrita los bronquios».',1],
['«Con estos datos se sumaron dos turnos de vacunación».',2],
['«Por el informe, el municipio clausuró el pozo».',2],
['«A partir del estudio se cambió el horario de la salita».',2]],
['Dice a quiénes, dónde o cuándo.','Explica por qué pasa.','Usa la información para decidir algo.']);
clas('nucleo','¿Qué parte de la tríada es?',['Persona','Lugar','Tiempo'],[
['«Entre el 3 y el 20 de julio»',2],['«Mujeres de 20 a 35 años»',0],['«En los barrios que están al lado del arroyo»',1],['«Trabajadores de la construcción»',0],['«En la zona rural de Tornquist»',1],['«Sobre todo en invierno»',2],['«Chicos que todavía no tenían la vacuna»',0],['«En Punta Alta y en Bahía Blanca»',1],['«Desde hace tres semanas»',2]],
['Dice a quiénes les pasa.','Dice dónde pasa.','Dice cuándo pasa.']);
clas('nucleo','¿Cómo se llama?',['Endemia','Brote','Epidemia','Pandemia'],[
['La enfermedad está siempre en esa provincia, con una cantidad parecida de casos todos los años.',0],
['En un jardín aparecen doce casos de diarrea en tres días.',1],
['Una gripe nueva pasa de un país a otro hasta llegar a casi todos los continentes.',3],
['En un invierno, toda la provincia tiene el triple de bronquiolitis de lo esperado.',2],
['En algunas zonas hay Chagas desde hace décadas, con casos todos los años.',0],
['Después de un casamiento, 20 de las personas invitadas tienen vómitos.',1],
['En 2020, el COVID-19 tuvo casos en todos los continentes.',3],
['En un año, los casos de dengue en el país son muchos más que los esperados.',2]],
['Está siempre, en una cantidad esperable.','Es un aumento repentino en un lugar chico.','Hay más casos de lo esperado en una población y un tiempo.','Es una epidemia que cruza países y continentes.']);
clas('nucleo','¿Quién se hace esta pregunta?',['La clínica','La epidemiología'],[
['¿Qué tiene esta persona?',0],['¿Por qué hay más asma en este barrio que en el de al lado?',1],['¿Cuántas personas de cada 100 se enfermaron?',1],['¿Qué tratamiento le conviene a Marta?',0],['¿En qué meses aumentan los casos?',1],['¿Qué muestran sus análisis?',0]],
['Mira a una persona.','Mira a una población.']);
elige('nucleo',[
['¿Qué hizo John Snow con el cólera en Londres?',['Marcó las muertes en un mapa y vio que se juntaban cerca de una bomba de agua','Miró el agua con un microscopio y encontró la bacteria que causaba la enfermedad','Separó a los enfermos en un hospital y demostró que se contagiaban por el aire'],'Koch describió la bacteria unos 30 años después. No hizo falta conocerla para prevenir.'],
['Un informe dice: «aumentó la tuberculosis en varones de 20 a 40 años de tres barrios, entre marzo y agosto». ¿Qué tiene completo?',['La tríada','Los determinantes','La aplicación'],'Dice quiénes, dónde y cuándo. No explica por qué ni qué se hizo.'],
['¿Puede haber una epidemia de algo que no se contagia?',['Sí, si hay más casos de lo esperado','No, siempre tiene que haber un microbio','Sí, pero solo si cruza a otro país'],'Puede ser de choques de tránsito o de obesidad.'],
['¿Qué diferencia hay entre distribución y determinantes?',['La distribución dice a quiénes, dónde y cuándo; los determinantes, por qué','La distribución dice por qué; los determinantes, a quiénes, dónde y cuándo','La distribución mira a una persona; los determinantes, a toda la población'],'La primera describe. Los segundos explican.'],
['¿A quién estudia la epidemiología?',['A una población','A cada paciente por separado','Solo a quienes están internados'],'Es un grupo definido, aunque los datos salgan de cada persona.'],
['¿Qué es una sindemia?',['Dos o más enfermedades que se potencian en malas condiciones sociales','Una misma enfermedad que aparece a la vez en países de varios continentes','Una enfermedad que está siempre, en una cantidad parecida cada año'],'No es solo que coincidan: juntas hacen más daño, y pesa cómo se vive.'],
['¿Cuál de estas respuestas muestra mejor la aplicación?',['Vacunar en las dos escuelas donde hubo más casos','Decir que hubo más casos en las escuelas que en los jardines','Explicar que los casos aumentan porque hace frío'],'La aplicación es una acción concreta: qué se hace, dónde y para quiénes.'],
['¿Para qué usa la epidemiología clínica los datos de un grupo de pacientes?',['Para decidir mejor con cada uno','Para no tener que revisar a cada uno','Para comparar un país con otro'],'Une las dos miradas: la del grupo y la de la persona.']]);
clas('determinantes','¿Es un determinante estructural o intermedio?',['Estructural','Intermedio'],[
['El ingreso de la familia',0],['El nivel de estudios',0],['La ocupación',0],['El género',0],['Pertenecer a un pueblo originario',0],['La clase social',0],
['Las políticas de un gobierno',0,'El contexto político y económico es parte de la estructura.'],
['Vivir en una casa con humedad',1],['No tener agua segura',1],
['Fumar',1,'Es una conducta. Lo estructural es lo que hace que se fume más en algunos grupos.'],
['Comer poca fruta y verdura',1,'Es una conducta.'],
['La salita queda lejos',1,'El sistema de salud es un determinante intermedio.'],
['El estrés de no llegar a fin de mes',1,'Lo que siente la persona es intermedio. El ingreso que no alcanza es estructural.']],
['Ordena a la sociedad y decide quién tiene más y quién menos.','Es el camino por el que esa desigualdad llega al cuerpo.']);
cuenta('determinantes',r=>{const c=r.n(2,4),p=r.n(c+1,c*4+1),x=p/c;return{c:`En una casa de ${c} cuartos viven ${p} personas.`,p:'¿Qué es?',o:['No hay hacinamiento','Hacinamiento','Hacinamiento crítico'],r:x>3?2:x>2?1:0,e:`Son ${dec(x)} personas por cuarto. Más de dos es hacinamiento, y más de tres, hacinamiento crítico.`}},2);
clas('determinantes','¿Por qué camino llega a la enfermedad?',['Los microbios pasan más fácil','El aire irrita los bronquios','La consulta llega tarde'],[
['Duermen seis en la misma pieza.',0],['La casa se calefacciona con brasero.',1],['La salita está a 40 cuadras y no hay colectivo.',2],['Cocinan con leña adentro.',1],['Los turnos se dan solo a las 5 de la mañana.',2],['Cuatro familias comparten un baño.',0],['Si falta al trabajo para ir al médico, no cobra.',2]],
['Mucha gente en poco lugar: por eso hay más contagios.','Hay humo adentro de la casa.','Es una barrera: se llega con un cuadro más grave.']);
elige('determinantes',[
['¿Por qué se los llama causas de las causas?',['Porque están detrás de las causas directas','Porque son la única causa de cada enfermedad','Porque pasan de los padres a los hijos'],'El humo irrita los bronquios, pero hay humo porque no hay gas ni dinero para otra calefacción.'],
['¿Qué es un factor de riesgo?',['Algo que aumenta la probabilidad de enfermar','Algo que asegura que la persona va a enfermar','El microbio que causa la enfermedad'],'Hay fumadores sin cáncer y personas con cáncer que no fumaron.'],
['En un barrio hay más bronquiolitis. ¿Qué respuesta suma más?',['Duermen cinco por cuarto, los virus pasan más fácil y enferman los más chicos','En el barrio hay hacinamiento, pobreza, desempleo, frío y falta de servicios','Las familias no se cuidan y no llevan a los chicos al médico cuando hace falta'],'La lista no alcanza: hay que decir qué provoca cada determinante y cómo llega a la enfermedad.'],
['¿Qué estudia la epidemiología crítica, de Breilh y Laurell?',['Cómo enferma la forma en que se trabaja y se reparte la riqueza','Cuánto pesa la pobreza en una lista de factores de riesgo sueltos','Qué errores cometen los médicos en los barrios más pobres'],'No mira a la pobreza como un dato suelto.'],
['En el modelo de capas de Dahlgren y Whitehead, ¿qué está más cerca de la persona?',['Los hábitos','La economía del país','El trabajo y la vivienda'],'Las capas van de lo más cercano a lo más general.'],
['¿Qué idea dejó de alcanzar cuando se estudió el infarto?',['Una sola causa para cada enfermedad','Muchas causas que se combinan','Una causa que solo aumenta la probabilidad'],'Había servido para las infecciones. Después se pensó en muchas causas, como una telaraña.'],
['«Mi abuelo fumó toda la vida y nunca tuvo nada». ¿Qué le falta a esa frase?',['Que el riesgo es una probabilidad: un caso no lo desmiente','Que fumar no tiene nada que ver con la salud de las personas','Que el abuelo seguro fumaba menos de lo que decía'],'Un factor de riesgo cambia la chance en el grupo. No dice qué le va a pasar a cada uno.']]);
clas('variables','¿Qué escala es?',['Nominal','Ordinal','Discreta','Continua'],[
['Grupo sanguíneo',0],['Barrio donde vive',0],['Obra social',0],['Causa de la consulta',0],
['Número de documento',0,'Es un nombre hecho con números: no tiene sentido promediarlo.'],
['Nivel de estudios: primario, secundario o universitario',1],['Dolor leve, moderado o fuerte',1],['Atención mala, regular o buena',1],
['Estadio de un tumor: I, II, III o IV',1,'Los números marcan un orden, no una cantidad.'],
['Cantidad de hijos',2],['Consultas en el último año',2],['Cigarrillos por día',2],['Personas que viven en la casa',2],['Cantidad de embarazos',2],
['Peso',3],['Altura',3],['Glucemia',3],['Temperatura del cuerpo',3],['Presión arterial',3],
['Tiempo de espera en la guardia',3,'El tiempo se mide, aunque después lo redondees en minutos.']],
['Son categorías sin orden.','Son categorías con orden.','Se cuenta con números enteros.','Se mide y admite decimales.']);
clas('variables','¿Qué gráfico va?',['Sectores','Barras agrupadas','Histograma'],[
['El peso de 200 recién nacidos',2],['La glucemia de 80 personas',2],['La edad exacta de 300 pacientes',2],
['Qué porcentaje de los donantes es de cada grupo sanguíneo',0],['La cobertura de 150 pacientes: pública, obra social o prepaga',0],
['Casos de tuberculosis por año, separados en varones y mujeres',1],['Quiénes fuman y quiénes no, en tres escuelas',1],['Consultas por asma en cada estación, de menores y de mayores de 15 años',1]],
['Son pocas categorías que suman un total.','Son dos variables a la vez: una barra para cada grupo y una leyenda.','La variable es continua: las barras van pegadas.']);
cuenta('variables',r=>{const n=r.de([40,50,80,120,200,250,400]),q=r.n(10,85,5),a=n*q/100;if(a%1)return{...cuentaEntera(r)};return{c:`De ${n} personas atendidas, ${a} tenían ${r.de(['fiebre','tos','dolor de cabeza','diarrea','la presión alta'])}.`,p:'¿Qué porcentaje es?',n:q,u:'%',e:`${a} dividido ${n}, por 100. Es la frecuencia relativa.`}},1);
const cuentaEntera=r=>{const q=r.n(10,80,10);return{c:`De 200 personas atendidas, ${2*q} tenían tos.`,p:'¿Qué porcentaje es?',n:q,u:'%',e:`${2*q} dividido 200, por 100. Es la frecuencia relativa.`}};
cuenta('variables',r=>{const N=r.de([50,100,200]),p=r.de([[20,30,40,10],[10,40,30,20],[30,20,20,30],[40,30,20,10],[20,20,50,10],[10,30,20,40]]),k=r.n(1,2),E=['Menos de 5 años','De 5 a 9 años','De 10 a 14 años','De 15 a 19 años'],s=p.slice(0,k+1).reduce((a,b)=>a+b,0);
  return{x:tabla('Consultas por asma (datos inventados)',['Edad','Personas'],E.map((e,j)=>[e,N*p[j]/100]).concat([['Total',N]])),p:`¿Qué porcentaje tenía menos de ${[10,15][k-1]} años?`,n:s,u:'%',e:`Es la frecuencia acumulada: ${p.slice(0,k+1).map(q=>N*q/100).join(' + ')} son ${N*s/100}, sobre ${N}.`}},1);
elige('variables',[
['¿Cómo van las barras de un histograma?',['Pegadas, porque la variable es continua','Separadas, porque son categorías distintas','De mayor a menor, como en un ranking'],'En un gráfico de barras hay espacio entre una y otra.'],
['Pasás la edad en años a «joven, adulto, mayor». ¿Qué pasa?',['Se pierde información y ya no se puede volver','Se gana información, porque hay más categorías','Nada: sigue siendo la misma variable'],'Se puede bajar de escala, pero no subir.'],
['¿Qué tiene que decir el título de un gráfico?',['Qué, quiénes, dónde y cuándo','El nombre de quien lo hizo y la fecha','La conclusión que se saca del gráfico'],'Por ejemplo: «Consultas por asma según la edad. Pigüé, 2026».'],
['¿Cuál es una definición operativa de «fuma»?',['Haber fumado en los últimos 30 días','Que a la persona le guste el cigarrillo','Que fumar hace mal a los pulmones'],'Dice cómo se mide. Así, dos personas distintas anotan lo mismo.'],
['¿Cómo se llama la tabla que cruza dos variables?',['De contingencia','De frecuencias acumuladas','De intervalos'],'Una va en las filas y la otra, en las columnas.'],
['El eje de cantidades arranca en 90. ¿Cuál es el problema?',['Exagera las diferencias: conviene arrancar en cero','Achica las diferencias: conviene arrancar en cien','No hay problema: así el gráfico queda más prolijo'],'Con el eje cortado, una diferencia chica parece enorme.'],
['¿Cuándo hace falta una leyenda?',['Cuando hay más de una serie, como varones y mujeres','Cuando las barras son más de cinco o están pegadas','Solo en los histogramas, para marcar los intervalos'],'Dice qué grupo es cada color.']]);
const CASO7=[['Siete personas esperaron en la guardia','minutos',5,60,5],['Siete chicos con bronquiolitis estuvieron internados','días',1,14,1],['Siete pacientes tienen','años',18,70,1],['En siete salitas atendieron','consultas en un día',10,60,2]];
const siete=r=>{const[c,u,a,z,p]=r.de(CASO7);let v;do{const s=new Set;while(s.size<6)s.add(r.n(a,z,p));v=[...s];v.push(r.de(v));v.sort((x,y)=>x-y)}while(v.reduce((x,y)=>x+y,0)%7);const m=r.mezcla(v);return{v,u,c:`${c}: ${junta(m)} ${u}.`,o:`Ordenados son ${junta(v)}.`}};
cuenta('resumen',r=>{const{v,u,c,o}=siete(r),k=r.n(0,2);return[
  {c,p:'¿Cuál es la mediana?',n:v[3],u,e:`${o} La del medio es la cuarta: la mitad tiene ese valor o menos.`},
  {c,p:'¿Cuál es la media?',n:v.reduce((a,b)=>a+b,0)/7,u,e:`La suma es ${v.reduce((a,b)=>a+b,0)}. Dividida por 7 da ${v.reduce((a,b)=>a+b,0)/7}.`},
  {c,p:'¿Cuál es la moda?',n:v.find((x,j)=>v[j+1]==x),u,e:'Es el valor que más se repite.'}][k]},3);
cuenta('resumen',r=>{const{v,u,c,o}=siete(r),k=r.n(0,3);return[
  {c,p:'¿Cuál es el primer cuartil, Q1?',n:v[1],u,e:`${o} La posición es (7 + 1) / 4 = 2, así que es el segundo.`},
  {c,p:'¿Cuál es el tercer cuartil, Q3?',n:v[5],u,e:`${o} La posición es 3 × (7 + 1) / 4 = 6, así que es el sexto.`},
  {c,p:'¿Cuánto es el rango?',n:v[6]-v[0],u,e:`El mayor menos el menor: ${v[6]} menos ${v[0]}.`},
  {c,p:'¿Cuánto es el rango intercuartílico?',n:v[5]-v[1],u,e:`${o} Es Q3 menos Q1: ${v[5]} menos ${v[1]}.`}][k]},2);
const INT=[['Glucemia (mg/dl)',['70 a 89','90 a 109','110 a 129','130 a 149']],['Edad (años)',['20 a 34','35 a 49','50 a 64','65 a 79']],['Espera (minutos)',['0 a 14','15 a 29','30 a 44','45 a 59']]];
cuenta('resumen',r=>{let v,a,N,k,q;const[h,I]=r.de(INT),Q=r.n(0,1);do{v=I.map(()=>r.n(4,18));a=v.map((_,j)=>v.slice(0,j+1).reduce((x,y)=>x+y,0));N=a[3];q=Q?(N+1)/4:(N+1)/2;k=a.findIndex(x=>x>=q)}while(N%2||(a[k-1]||0)>q-1||a[k]<q+1);
  return{x:tabla('Datos inventados',[h,'Personas','Acumuladas'],I.map((x,j)=>[x,v[j],a[j]])),p:`¿En qué intervalo está ${Q?'el primer cuartil':'la mediana'}?`,o:I,r:k,e:`La posición es (${N} + 1) / ${Q?4:2} = ${dec(q,2)}. ${k?`En la acumulada, ${a[k-1]} no alcanza y ${a[k]} sí.`:`En la acumulada, ${a[0]} ya alcanza.`}`}},2);
clas('resumen','¿Qué medida conviene?',['Media','Mediana','Moda'],[
['El ingreso en un barrio donde tres familias ganan muchísimo',1,'Los extremos arrastran a la media.'],
['La altura de 500 estudiantes, con forma de campana',0,'Los datos son parejos, sin extremos.'],
['El grupo sanguíneo de 90 donantes',2,'Es nominal: solo sirve la moda.'],
['El dolor: leve, moderado o fuerte',1,'Es ordinal: se puede ordenar, pero no promediar.'],
['Los días de internación: casi todos 3 o 4, y dos personas 60',1,'Dos valores extremos cambian mucho la media y casi nada la mediana.'],
['El barrio del que vienen las consultas',2,'Es nominal: solo se puede decir cuál se repite más.'],
['La temperatura de un grupo sano, con valores parejos',0,'Es continua y no tiene extremos.']]);
elige('resumen',[
['El Q3 de la edad es 62. ¿Qué quiere decir?',['El 75 % tiene 62 años o menos','El 62 % tiene más de 75 años','En promedio, el grupo tiene 62 años'],'El otro 25 % tiene 62 o más.'],
['La mediana de la espera es 15 minutos. ¿Cómo se dice?',['La mitad esperó 15 minutos o menos','Lo más frecuente fue esperar 15 minutos','En promedio esperaron 15 minutos'],'Lo más frecuente es la moda, y el promedio, la media.'],
['La moda de la espera es 10 minutos. ¿Cómo se dice?',['Lo más frecuente fue esperar 10 minutos','La mitad esperó 10 minutos o menos','En promedio, cada persona esperó 10 minutos'],'Es el valor que más se repite.'],
['En un grupo de esperas cortas aparece una persona que esperó 3 horas. ¿Qué cambia más?',['La media','La mediana','La moda'],'La media usa todos los valores, así que un extremo la arrastra.'],
['El rango intercuartílico va de 10 a 25 minutos. ¿Quiénes están ahí?',['La mitad del medio','Todas las personas del grupo','Las que más esperaron'],'Queda un cuarto por debajo y otro cuarto por encima.'],
['Dos grupos tienen la misma media, pero uno tiene un desvío estándar mucho más grande. ¿Qué quiere decir?',['Que sus datos están más separados entre sí','Que en ese grupo hay muchas más personas','Que en ese grupo la media está mal calculada'],'Desvío chico quiere decir datos parejos.'],
['La media va con el desvío estándar. ¿Con qué va la mediana?',['Con el rango intercuartílico','También con el desvío estándar','Con la moda'],'Los dos salen de ordenar los datos, así que no los mueve un valor extremo.']]);
const ENF=['asma','diabetes','hipertensión','celiaquía','artrosis','psoriasis'];
cuenta('tasas',r=>{const N=r.de([2000,4000,5000,8000,10000,20000,50000]),q=r.de([1,1.5,2,2.5,3,4,5,6,8,10]),e=r.de(ENF);return{c:`En una localidad viven ${mil(N)} personas y ${mil(N*q/100)} tienen ${e}.`,p:'¿Cuál es la prevalencia?',n:q,u:'%',e:`${mil(N*q/100)} dividido ${mil(N)}, por 100. Van todos los casos sobre toda la población.`}},1);
cuenta('tasas',r=>{let R,V,q;do{R=r.de([4000,5000,8000,9600,12000,19000]);V=r.de([200,400,500,1000]);q=r.de([5,7.5,10,12.5,15,20,25])}while(R*q%1000);const I=R*q/1000;return{c:`En una ciudad viven ${mil(R+V)} personas. Al empezar el año, ${mil(V)} ya tenían ${r.de(ENF)}. Durante el año aparecieron ${mil(I)} casos nuevos.`,p:'¿Cuál es la incidencia cada 1.000?',n:q,u:'cada 1.000',e:`Los ${mil(V)} que ya la tenían no están en riesgo: quedan ${mil(R)}. ${mil(I)} dividido ${mil(R)}, por 1.000.`}},1);
cuenta('tasas',r=>{let N,E,M,k;do{N=r.de([20000,40000,50000,80000,100000]);E=r.de([200,250,400,500,1000]);k=r.de([1,2,3,4,5,8,10]);M=E*k/100}while(M%1||(M/N*1e5)%5);const w=r.f()<.5,c=`En una ciudad de ${mil(N)} habitantes enfermaron ${mil(E)} personas y murieron ${M}.`;
  return w?{c,p:'¿Cuál es la letalidad?',n:k,u:'%',e:`Las muertes se dividen por los enfermos: ${M} dividido ${mil(E)}, por 100.`}:{c,p:'¿Cuál es la mortalidad por esa enfermedad, cada 10.000?',n:M/N*1e4,u:'cada 10.000',e:`Las muertes se dividen por toda la población: ${M} dividido ${mil(N)}, por 10.000.`}},2);
cuenta('tasas',r=>{let a,b,p,q;do{a=r.de([10000,20000,40000,50000]);b=r.de([2000,4000,5000,8000]);p=r.de([1,1.5,2,2.5]);q=r.f()<.2?p:r.de([3,4,5,6])}while(a*p<=b*q||b*q%100);const A=a*p/100,B=b*q/100,d=r.f()<.5,X=[[a,A,p],[b,B,q]];if(d)X.reverse();
  return{c:`En la ciudad A viven ${mil(X[0][0])} personas y ${mil(X[0][1])} tienen diabetes. En la B viven ${mil(X[1][0])} y la tienen ${mil(X[1][1])}.`,p:'¿Dónde es más frecuente la diabetes?',o:['En A','En B','Es igual'],r:p==q?2:d?0:1,e:`En A es el ${dec(X[0][2])} % y en B, el ${dec(X[1][2])} %. La cantidad sola engaña: depende de cuánta gente hay.`}},1);
clas('tasas','¿Qué medida es?',['Prevalencia','Incidencia','Mortalidad','Letalidad'],[
['De cada 100 personas con la enfermedad, mueren 5.',3],['De 60 personas internadas con esa infección, murieron 3.',3],
['Hoy, 8 de cada 100 adultos tienen diabetes.',0],['El 1 de marzo había 240 personas con tuberculosis en una ciudad de 100.000.',0],
['Este año aparecieron 12 casos nuevos cada 1.000 habitantes.',1],['De 500 chicos sanos, 40 tuvieron varicela durante el año.',1],
['Murieron por infarto 90 de cada 100.000 habitantes.',2],
['Murieron 8 menores de un año cada 1.000 nacidos vivos.',2,'Es la mortalidad infantil. Se divide por los nacidos vivos, no por los enfermos.']],
['Cuenta todos los casos, viejos y nuevos, sobre toda la población.','Cuenta solo los casos nuevos.','Las muertes se dividen por toda la población.','Las muertes se dividen por los enfermos.']);
clas('tasas','¿Es una razón, una proporción o una tasa?',['Razón','Proporción','Tasa'],[
['4 médicos cada 1.000 habitantes',0],['2 mujeres por cada varón en la sala',0],['El 30 % de las personas atendidas eran chicos',1],['La mitad de la clase está vacunada',1],['8 muertes de menores de un año cada 1.000 nacidos vivos, en 2023',2],['15 casos nuevos cada 1.000 personas en riesgo, en un año',2]],
['Divide dos cosas distintas.','Divide una parte por el total que la incluye.','Divide lo que pasó por la población en riesgo, en un tiempo.']);
elige('tasas',[
['Sale un tratamiento que evita la muerte, pero no cura. ¿Qué pasa con la prevalencia?',['Sube','Baja','No cambia'],'La gente vive más tiempo con la enfermedad. La incidencia no cambia.'],
['Una vacuna evita la mitad de los casos. ¿Qué medida baja primero?',['La incidencia','La letalidad','La razón'],'Aparecen menos casos nuevos.'],
['¿Por qué en la incidencia no se cuentan los que ya estaban enfermos?',['Porque no están en riesgo: ya la tienen','Porque son pocos y no cambian la cuenta','Porque ya se curaron y no se cuentan más'],'Se dividen los casos nuevos por los que podían enfermar.'],
['Una enfermedad tiene letalidad muy alta y mortalidad muy baja. ¿Cómo puede ser?',['Casi nadie la tiene, pero quien la tiene suele morir','Muchísimas personas la tienen, pero casi nadie muere por ella','No puede ser: si una es alta, la otra también'],'Pasa con la rabia.'],
['«Hubo 300 casos de dengue». ¿Qué falta para comparar con otra ciudad?',['Cuánta gente vive ahí y en qué período fue','Cuántos mosquitos había y en qué barrios','Cuántos médicos hay y en cuántos hospitales atienden'],'Sin el denominador y el tiempo, 300 pueden ser muchos o pocos.'],
['Una ciudad tiene más gente mayor que otra. ¿Con qué se comparan sus muertes?',['Con una tasa ajustada por edad','Con la tasa bruta de cada ciudad','Con la letalidad de cada enfermedad'],'La ajustada simula que las dos tienen las mismas edades.']]);
const EXP=[['tomar agua de un pozo','diarrea','Toman del pozo','No toman'],['dormir con el brasero prendido','una crisis de asma','Con brasero','Sin brasero'],['fumar','bronquitis','Fuman','No fuman'],['trabajar sin guantes','irritación en las manos','Sin guantes','Con guantes']];
const cruz=r=>{let E,N,p,q;do{E=r.de([50,100,200,400]);N=r.de([50,100,200,300,500]);[p,q]=r.de([[.3,.1],[.4,.1],[.2,.1],[.6,.2],[.5,.2],[.4,.2],[.2,.05],[.3,.2],[.5,.1],[.6,.3]])}while((E*p)%1||(N*q)%1);const x=r.de(EXP),a=Math.round(E*p),c=Math.round(N*q);
  return{x,E,N,p,q,a,c,h:tabla('Datos inventados',['',`Con ${x[1]}`,'Total'],[[x[2],a,E],[x[3],c,N]])}};
cuenta('riesgo',r=>{const{x,E,N,p,q,a,c,h}=cruz(r),k=r.n(0,2),i=`Enferman ${dec(100*p)} de cada 100 expuestos y ${dec(100*q)} de cada 100 no expuestos.`;return[
  {x:h,p:'¿Cuántas personas enferman de cada 100 expuestas?',n:100*p,u:'de cada 100',e:`${a} dividido ${E} da ${dec(p,2)}. Es la incidencia en expuestos.`},
  {x:h,p:'¿Cuánto da el riesgo relativo?',n:p/q,e:`${i} ${dec(p,2)} dividido ${dec(q,2)}.`},
  {x:h,p:`De cada 100 personas expuestas, ¿cuántas se enferman por la exposición?`,n:100*(p-q),u:'de cada 100',e:`${i} La resta es el riesgo atribuible.`}][k]},4);
cuenta('riesgo',r=>{const[a,b,c,d]=r.de([[60,30,20,40],[40,20,30,60],[50,20,25,40],[30,10,20,40],[80,40,20,30],[45,30,15,40],[60,20,40,40],[36,12,24,40]]),x=r.de(EXP);return{x:tabla('Casos y controles (datos inventados)',['',`Con ${x[1]}`,'Sanos'],[[x[2],a,b],[x[3],c,d]]),p:'¿Cuánto da el odds ratio?',n:a*d/(b*c),e:`Se multiplica en cruz: (${a} × ${d}) / (${b} × ${c}).`}},2);
clas('riesgo','¿Qué dice este riesgo relativo?',['Protege','No hay asociación','Aumenta el riesgo'],[
['Vacunados contra no vacunados: 0,2',0,'Tienen la quinta parte del riesgo.'],['Fumadores contra no fumadores: 4',2,'Tienen cuatro veces el riesgo.'],['Zurdos contra diestros: 1',1,'Los dos grupos enferman igual.'],['Con casco contra sin casco: 0,5',0,'Tienen la mitad del riesgo.'],['Agua de pozo contra agua de red: 3',2,'Tienen tres veces el riesgo.'],['Quienes caminan todos los días contra quienes no: 0,7',0,'Es menor que 1: tienen un 30 % menos de riesgo.'],['Quienes miran televisión contra quienes no: 1',1,'Los dos grupos enferman igual.'],['Quienes duermen con humo contra quienes no: 1,8',2,'Es mayor que 1: tienen casi el doble de riesgo.']]);
clas('riesgo','¿Qué se puede calcular con este estudio?',['Riesgo relativo','Odds ratio','Prevalencia'],[
['Se sigue diez años a personas que fuman y a personas que no.',0],['Se anota quién toma agua de pozo y se mira quién enferma en los seis meses siguientes.',0],
['Se busca a 80 personas con un cáncer raro y a 80 sanas, y se les pregunta en qué trabajaban.',1],['Se compara, mirando para atrás, a chicos con leucemia y a chicos sanos.',1],
['En una semana se le toma la presión a todo un barrio.',2],['Un día se encuesta a 1.000 personas para saber quién tiene asma.',2]],
['Es una cohorte: se ve cuántos enferman en cada grupo.','Es de casos y controles: se parte de los enfermos, así que no se conoce la incidencia.','Es un corte transversal: una foto de un momento.']);
elige('riesgo',[
['El riesgo relativo es 3. ¿Cómo se dice?',['Los expuestos tienen tres veces el riesgo de los no expuestos','De cada 100 expuestos, tres se enferman por la exposición','Tres de cada cuatro personas expuestas terminan con la enfermedad'],'Compara dos riesgos: cuántas veces es mayor uno que el otro.'],
['El riesgo atribuible es 0,20. ¿Cómo se dice?',['De cada 100 expuestos, 20 enferman por la exposición','Los expuestos tienen 20 veces el riesgo de los no expuestos','El 20 % de la población está expuesta al riesgo'],'Son los casos que se evitarían sin la exposición.'],
['Quienes toman café tienen más cáncer de pulmón. ¿Qué puede estar pasando?',['Muchos de los que toman café fuman: el tabaco confunde','El café daña los pulmones igual que el humo del tabaco','El cáncer de pulmón da más ganas de tomar café'],'Que dos cosas vayan juntas no prueba que una cause la otra.'],
['¿Qué medida dice cuántos casos se evitarían?',['El riesgo atribuible','El riesgo relativo','El odds ratio'],'Por eso sirve para planificar.'],
['¿Cuándo dan casi lo mismo el odds ratio y el riesgo relativo?',['Cuando la enfermedad es rara','Cuando la enfermedad es muy frecuente','Siempre'],'Si es frecuente, el odds ratio exagera.'],
['¿Qué ayuda a pensar que una cosa causa la otra?',['Que a más dosis haya más enfermedad','Que lo diga una encuesta a mucha gente','Que la exposición venga después de la enfermedad'],'También que la exposición sea anterior, que varios estudios den lo mismo y que haya una explicación biológica.']]);
clas('evidencia','¿Qué pata es?',['Evidencia','Experiencia del profesional','Valores y situación del paciente'],[
['Una revisión de 20 ensayos muestra que el remedio baja el riesgo de infarto.',0],['Una guía de práctica clínica recomienda empezar con dieta.',0],['Un ensayo al azar no encontró diferencia con el placebo.',0],
['El médico nota que el paciente ya se cayó dos veces este año.',1],['La kinesióloga trató a muchas personas con lo mismo y reconoce una señal de alarma.',1],
['Prefiere no tomar pastillas todos los días.',2],['Vive en el campo y no puede ir a controlarse cada semana.',2],['No puede pagar el remedio nuevo.',2]],
['Es lo que muestran los estudios.','Es lo que ve y sabe quien atiende.','Es lo que quiere y lo que puede la persona.']);
const PICO=[['En adultos con dolor de espalda, ¿el ejercicio, comparado con el reposo, hace que vuelvan antes a trabajar?','Adultos con dolor de espalda','El ejercicio','El reposo','Volver antes a trabajar'],['En personas mayores, ¿la vacuna antigripal, comparada con no vacunar, baja las internaciones?','Personas mayores','La vacuna antigripal','No vacunar','Menos internaciones'],['En chicos con asma, ¿un taller con la familia, comparado con un folleto, baja las visitas a la guardia?','Chicos con asma','Un taller con la familia','Un folleto','Menos visitas a la guardia']];
sumar('evidencia',{n:12,hacer:(r,j)=>{const q=PICO[Math.floor(j/4)],i=j%4;return{c:q[0],p:`«${q[i+1]}», ¿qué letra es?`,o:['P, paciente o problema','I, intervención','C, comparación','O, resultado'],r:i,e:['Es a quiénes se estudia.','Es lo que se quiere probar.','Es contra qué se compara.','Es lo que se espera que cambie.'][i]}}});
clas('evidencia','¿Qué estudio es?',['Ensayo al azar','Cohorte','Casos y controles','Corte transversal'],[
['Se sortea quién recibe el remedio y quién, el placebo.',0],['Dos grupos formados por sorteo prueban dos dietas.',0],
['Se sigue durante diez años a quienes fuman y a quienes no, para ver quién enferma.',1],['Se anota quiénes trabajan de noche y se los sigue cinco años, junto con quienes trabajan de día.',1],
['Se busca a quienes tienen una enfermedad rara, se los compara con sanos y se mira para atrás.',2],['Se compara a bebés con y sin una malformación, y se pregunta qué remedios tomó la madre en el embarazo.',2],
['Un sábado se encuesta a todo un barrio y se anota quién tiene asma.',3],['Se les mide la presión, una sola vez, a 500 personas.',3]],
['Se sortea quién recibe el tratamiento.','Se sigue en el tiempo a expuestos y no expuestos.','Se parte de los enfermos y se mira para atrás.','Es una foto de un momento.']);
elige('evidencia',[
['¿Qué quiere decir «no hay evidencia suficiente»?',['Que todavía no se sabe si funciona','Que ya se demostró que no funciona','Que se puede usar igual, por las dudas'],'Los estudios son pocos, chicos o están mal hechos.'],
['¿Qué es una revisión sistemática?',['Junta, con un método escrito, los buenos estudios sobre una pregunta','Resume, en pocas páginas, lo que opina un experto que leyó mucho del tema','Es el primer estudio que se hace sobre una pregunta nueva'],'Las de Cochrane son un ejemplo.'],
['¿Por qué se sortea quién recibe el tratamiento?',['Para que los dos grupos sean parecidos en todo lo demás','Para que el estudio termine antes y salga más barato','Para que todas las personas reciban el remedio alguna vez'],'Así, si hay diferencia, se puede atribuir al tratamiento.'],
['¿Por dónde conviene empezar a buscar?',['Por guías y revisiones sistemáticas','Por el primer resultado de Google','Por el video de un médico muy conocido'],'Ya están leídas y resumidas con un método.'],
['¿Cuál es el primer paso?',['Armar la pregunta','Aplicar el resultado','Leer con ojo crítico'],'El orden es preguntar, buscar, leer con ojo crítico y aplicar junto con la persona.'],
['El paciente no quiere el tratamiento con mejores resultados. ¿Qué se hace?',['Se le explica, se buscan alternativas y se respeta lo que decida','Se lo indica igual, porque es el que mostró mejores resultados en los estudios','Se le pide que firme y que busque a otro médico que lo atienda'],'Sus valores son una de las tres patas.'],
['Un médico receta lo que vio en un video y no le pregunta nada al paciente. ¿Qué patas faltan?',['La evidencia y los valores del paciente','La experiencia y los valores del paciente','Ninguna: el médico sabe lo que hace'],'No sabe si lo que vio es válido, y tampoco sabe qué quiere el paciente.']]);
clas('transporte','¿Cómo cruza la membrana?',['Difusión simple','Difusión facilitada','Transporte activo','En vesículas'],[
['El oxígeno que entra a una célula del músculo',0],['El dióxido de carbono que sale de la célula',0],['El cortisol, que es una hormona esteroide',0,'Se disuelve en grasas y pasa entre los fosfolípidos.'],
['La glucosa que pasa a la sangre por el GLUT2',1],['El potasio que sale por un canal, a favor de su gradiente',1],
['La glucosa que entra al músculo por un GLUT4 que ya está en la membrana',1],
['El sodio que saca la bomba de sodio y potasio',2,'Va en contra de su gradiente y gasta ATP. Es activo primario.'],['La glucosa que entra con el sodio por el SGLT1',2,'Aprovecha el gradiente de sodio que armó la bomba. Es activo secundario.'],['El calcio que una bomba saca de la célula',2],
['Una bacteria que se come un macrófago',3,'Es fagocitosis.'],['El colesterol LDL que entra con su receptor',3,'Es endocitosis por receptor.'],['La insulina que sale del páncreas',3,'Es exocitosis regulada.']],
['Pasa entre los fosfolípidos, a favor de su gradiente y sin proteína.','Va a favor de su gradiente, por un canal o una permeasa.','Va en contra de su gradiente y gasta energía.','Viaja envuelto en un pedazo de membrana.']);
clas('transporte','¿Qué le pasa al glóbulo rojo?',['Queda como estaba','Se hincha','Se arruga'],[
['Lo ponen en cloruro de sodio al 0,9 %.',0],['Lo ponen en agua destilada.',1,'Entra tanta agua que puede estallar: es la hemólisis.'],['Lo ponen en cloruro de sodio al 5 %.',2],['Lo ponen en cloruro de sodio al 0,1 %.',1],['Lo ponen en una solución hipertónica.',2],['Lo ponen en una solución isotónica.',0],['Lo ponen en una solución hipotónica.',1]],
['Es isotónica: entra y sale la misma cantidad de agua.','Afuera hay menos solutos que adentro, y el agua entra.','Afuera hay más solutos que adentro, y el agua sale.']);
clas('transporte','¿Dónde está más concentrado?',['Adentro de la célula','Afuera de la célula'],[
['El potasio',0],['El sodio',1],['El calcio',1],['El cloro',1],['El magnesio',0],['Los fosfatos',0]],
['Con el potasio están adentro el magnesio, los fosfatos y las proteínas.','Con el sodio están afuera el cloro y el calcio.']);
elige('transporte',[
['¿Qué mueve la bomba de sodio y potasio por cada ATP?',['Saca 3 sodios y mete 2 potasios','Saca 2 sodios y mete 3 potasios','Mete 3 sodios y saca 2 potasios'],'Así mantiene los gradientes y deja el interior un poco más negativo.'],
['El transporte activo secundario no rompe ATP. ¿Por qué igual gasta energía?',['Porque usa el gradiente de sodio que arma la bomba gastando ATP','Porque rompe ATP en otra parte de la misma proteína','Porque la sustancia pasa a favor de su gradiente, entre los fosfolípidos'],'Si la bomba para, el transporte secundario también.'],
['Hay mucha glucosa y los GLUT están todos ocupados. ¿Qué pasa si agregás más?',['La velocidad no aumenta','La velocidad se duplica','La glucosa pasa entre los fosfolípidos'],'Se saturaron: hay una cantidad limitada de lugares.'],
['¿Qué diferencia hay entre GLUT y SGLT?',['El GLUT va a favor del gradiente; el SGLT, en contra y junto con sodio','El GLUT gasta ATP para mover glucosa; el SGLT la deja pasar sin gastar nada','El GLUT lleva sodio hacia afuera; el SGLT, potasio hacia adentro'],'El primero es difusión facilitada. El segundo, activo secundario.'],
['¿Qué parte del fosfolípido mira hacia el agua?',['La cabeza','Las colas','Las dos'],'Las colas evitan el agua y quedan en el medio de la doble capa.'],
['La ouabaína frena la bomba de sodio y potasio. ¿Qué pasa con el SGLT1?',['Deja de absorber glucosa','Absorbe más glucosa que antes','No le pasa nada, porque no usa la bomba'],'El sodio se acumula adentro, se pierde el gradiente y no hay qué lo empuje.'],
['¿Qué es la ósmosis?',['El paso de agua hacia donde hay más solutos','El paso de solutos hacia donde hay más agua','El paso de agua en contra, gastando ATP'],'Pasa sobre todo por canales llamados acuaporinas.'],
['¿Por qué se dice que la membrana es un mosaico fluido?',['Porque los fosfolípidos y las proteínas se corren de costado','Porque los fosfolípidos saltan todo el tiempo de una capa a la otra','Porque está hecha sobre todo de agua, con algunas proteínas'],'Casi nunca saltan de una capa a la otra.']]);
clas('senales','¿Qué receptor usa?',['Asociado a un canal','Acoplado a proteína G','Con actividad de enzima','Adentro de la célula'],[
['La acetilcolina en el músculo',0],['La adrenalina',1],['El glucagón',1],['La insulina',2,'Es un receptor tirosina quinasa: él mismo agrega fosfatos.'],['Un factor de crecimiento',2],
['El cortisol',3],['Las hormonas tiroideas',3],['Una hormona esteroide, como el estrógeno',3]],
['El ligando abre el canal y pasan iones. Es el más rápido.','El receptor activa una proteína G, y ella a una enzima o a un canal.','El mismo receptor trabaja como enzima.','Atraviesa la membrana, y su receptor actúa sobre los genes.']);
const INS=['La insulina se une a su receptor','El receptor se autofosforila','Se activa IRS','Se activa PI3K','Se activa Akt','Las vesículas con GLUT4 se funden con la membrana','La glucosa entra por difusión facilitada'];
sumar('senales',{n:6,hacer:(r,j)=>{const o=r.mezcla([j+1,...r.mezcla(INS.map((_,i)=>i).filter(i=>i!=j+1&&i!=j)).slice(0,2)]);return{c:`${INS[j]}.`,p:'¿Qué viene justo después?',o:o.map(i=>INS[i]),r:o.indexOf(j+1),e:'El orden es receptor, autofosforilación, IRS, PI3K, Akt, GLUT4 en la membrana y entrada de glucosa.'}}});
clas('senales','¿Diabetes tipo 1 o tipo 2?',['Tipo 1','Tipo 2'],[
['El páncreas casi no fabrica insulina.',0],['Hay insulina, pero la célula responde poco.',1],['Falta el ligando y el receptor está bien.',0],['La falla está casi siempre en la cascada, adentro de la célula.',1],['Hay resistencia a la insulina.',1]],
['Falta insulina: hay receptor, pero no llega la orden.','La insulina está y la célula responde poco.']);
elige('senales',[
['¿Cómo entra la glucosa al músculo cuando hay insulina?',['Por el GLUT4, por difusión facilitada','Pegada a la insulina, que la lleva adentro','Con sodio, por transporte activo'],'La insulina da la orden desde afuera. No entra ni lleva la glucosa.'],
['¿Cómo llega el GLUT4 a la membrana?',['En vesículas que se funden con ella','Lo fabrica la insulina en ese momento','Viene por la sangre desde el páncreas'],'Es exocitosis regulada: pasa cuando llega la señal.'],
['¿Por qué la insulina necesita un receptor en la membrana?',['Porque es una proteína y no atraviesa la doble capa','Porque es un esteroide y se queda pegada en la doble capa','Porque es tan chica que se escaparía de la célula'],'El cortisol, en cambio, es un esteroide y entra.'],
['¿Qué quiere decir que la señal se amplifica?',['Que en cada paso una molécula activa a muchas','Que hace falta mucha hormona para cada célula','Que el receptor se agranda cuando llega la hormona'],'Con poca hormona alcanza para una respuesta grande.'],
['¿Qué célula toma glucosa sin esperar a la insulina?',['La del cerebro','La del músculo en reposo','La del tejido graso'],'El cerebro, el hígado y los glóbulos rojos usan otros GLUT.'],
['¿Qué es un segundo mensajero?',['Una molécula chica que reparte el mensaje adentro de la célula','La segunda hormona que llega desde la sangre cuando la primera no alcanza','El receptor que está del lado de afuera de la membrana'],'El AMP cíclico y el calcio son ejemplos.'],
['¿Quién suelta la insulina después de comer?',['Las células beta del páncreas','Las células del hígado que guardan glucosa','El músculo'],'Sale por exocitosis regulada cuando sube la glucosa en la sangre.'],
['¿Qué es el ligando?',['La molécula que trae el aviso','La proteína que recibe el aviso','El cambio que hace la célula'],'Puede ser una hormona, un neurotransmisor o un factor de crecimiento.']]);
const base=r=>r.de('ACGT'.split('')),ARN={A:'U',T:'A',C:'G',G:'C'},COM={A:'T',T:'A',C:'G',G:'C'};
cuenta('adn',r=>{let s;do s=Array.from({length:6},()=>base(r)).join('');while(new Set(s).size<4);const a=[...s].map(x=>ARN[x]).join(''),d=[...s].map(x=>COM[x]).join(''),w=r.f()<.6,ok=w?a:d,mal=w?[d,s.replace(/T/g,'U')]:[a,s],o=r.mezcla([ok,...mal]);
  return{c:`Una cadena de ADN dice ${s}.`,p:w?'¿Qué ARN sale al copiarla?':'¿Cómo es la otra cadena de ADN?',o,r:o.indexOf(ok),e:w?'A con U, T con A, C con G y G con C. En el ARN no hay T.':'A con T y C con G.'}},2);
cuenta('adn',r=>{const a=r.n(3,9),c=r.n(3,9);return{c:`Un pedazo de ADN tiene ${a} pares A con T y ${c} pares C con G.`,p:'¿Cuántos puentes de hidrógeno hay?',n:2*a+3*c,e:`A con T se une por dos y C con G, por tres: ${a} × 2 + ${c} × 3.`}},1);
cuenta('adn',r=>{const k=r.n(4,40),b=3*k;return{c:`La parte de un ARN mensajero que se traduce tiene ${b} bases, contando el codón de inicio y el de parada.`,p:'¿Cuántos aminoácidos tiene la proteína?',n:k-1,e:`${b} dividido 3 son ${k} codones. El de parada no pone aminoácido.`}},1);
clas('adn','¿Qué mutación es?',['Silenciosa','De sentido equivocado','Sin sentido','Con corrimiento del marco'],[
['Cambia una letra y sale el mismo aminoácido.',0],['Cambia una letra y sale otro aminoácido.',1],['Cambia una letra y aparece un codón de parada.',2],['Se borra una sola base en medio del gen.',3],['Se agregan dos bases en medio del gen.',3],
['En la anemia falciforme, la hemoglobina lleva valina donde iba ácido glutámico.',1],['La proteína queda mucho más corta, porque un codón pasó a decir «parar».',2],['El codón cambió, pero la proteína quedó igual.',0]],
['El código es degenerado: varios codones indican el mismo aminoácido.','Cambia un aminoácido por otro.','La proteína queda corta.','Si no son tres o un múltiplo de tres, cambian todos los codones que siguen.']);
clas('adn','¿Qué proceso es?',['Replicación','Transcripción','Traducción'],[
['Se copia todo el ADN.',0],['De un gen sale un ARN.',1],['El ribosoma lee el ARN y arma una proteína.',2],['La hace la ADN polimerasa.',0],['La hace la ARN polimerasa.',1],['Pasa en el citoplasma.',2],['Pasa una sola vez, en la fase S.',0],['El ARN de transferencia trae los aminoácidos.',2]],
['De un ADN salen dos iguales, antes de dividirse.','Se copia un gen a ARN, en el núcleo.','Del ARN mensajero sale la proteína.']);
clas('adn','¿ADN o ARN?',['ADN','ARN'],[
['Tiene timina.',0],['Tiene uracilo.',1],['Su azúcar es la ribosa.',1],['Guarda la información en la doble hélice.',0],['Lleva la copia del gen al ribosoma.',1],['Su azúcar es la desoxirribosa.',0]],
['Dos cadenas, con A, T, C y G.','Una cadena, con A, U, C y G.']);
elige('adn',[
['¿Qué quiere decir que el código es degenerado?',['Que varios codones indican el mismo aminoácido','Que un mismo codón indica varios aminoácidos','Que cada especie tiene su propio código, con cambios'],'Por eso algunas mutaciones no cambian la proteína.'],
['Una neurona y una célula del hígado tienen casi el mismo ADN. ¿Por qué son distintas?',['Porque usan genes distintos','Porque una perdió la mitad de sus genes','Porque tienen otro código genético'],'Lo deciden la cromatina, los factores de transcripción y lo que pasa con el ARN.'],
['¿Una mutación siempre enferma?',['No: la mayoría de las variantes no enferma','Sí: cualquier cambio en el ADN enferma','Solo si es silenciosa, porque no se la puede ver'],'Puede ser benigna, patogénica o de significado incierto.'],
['¿Por qué la replicación tiene menos errores que la transcripción?',['Porque la ADN polimerasa revisa lo que copió y además hay reparación','Porque la ADN polimerasa copia más despacio y muchas menos bases','Porque la ARN polimerasa cambia letras a propósito para hacer proteínas distintas'],'Un error en el ADN queda para todas las células que salgan de esa.'],
['¿Qué queda en el ARN mensajero maduro?',['Los exones','Los intrones','El promotor'],'Los intrones se sacan en el empalme.'],
['¿Cuándo se hereda una mutación?',['Cuando está en una célula de la línea germinal','Cuando está en una célula de la piel o del pulmón','Siempre: todas pasan a los hijos'],'Las de las otras células del cuerpo no pasan a los hijos.'],
['Se acetilan las histonas de un gen. ¿Qué suele pasar?',['Se abre la cromatina y el gen se lee más','Se cierra la cromatina y el gen se apaga','Cambia la secuencia del ADN en ese lugar'],'Es epigenética: cambia cuánto se lee, sin cambiar las letras.']]);
cuenta('herencia',r=>{const k=r.n(0,5);return[
  {c:'La fenilcetonuria es autosómica recesiva. El padre y la madre son portadores sanos.',p:'¿Qué probabilidad hay de que un hijo la tenga?',n:25,u:'%',e:'Aa por Aa da AA, Aa, Aa y aa: uno de cada cuatro es aa.'},
  {c:'La fibrosis quística es autosómica recesiva. El padre y la madre son portadores sanos.',p:'¿Qué probabilidad hay de que un hijo sea portador sano?',n:50,u:'%',e:'Aa por Aa da AA, Aa, Aa y aa: dos de cada cuatro son Aa.'},
  {c:'El Huntington es autosómico dominante. El padre lo tiene y es Aa. La madre no lo tiene.',p:'¿Qué probabilidad hay de que un hijo lo herede?',n:50,u:'%',e:'Aa por aa da la mitad Aa y la mitad aa.'},
  {c:'La hemofilia es recesiva ligada al X. La madre es portadora y el padre no la tiene.',p:'De los hijos varones, ¿qué porcentaje se espera que la tenga?',n:50,u:'%',e:'El varón recibe uno de los dos X de la madre, y uno de ellos está alterado.'},
  {c:'Un varón con hemofilia tiene hijos con una mujer que no es portadora.',p:'¿Qué porcentaje de los hijos varones la tendrá?',n:0,u:'%',e:'A los varones les da el cromosoma Y. El X lo reciben de la madre.'},
  {c:'Un varón con hemofilia tiene hijos con una mujer que no es portadora.',p:'¿Qué porcentaje de las hijas será portadora?',n:100,u:'%',e:'A todas las hijas les da su único X, que es el alterado.'}][k]},3);
clas('herencia','¿Qué patrón es?',['Autosómica recesiva','Autosómica dominante','Recesiva ligada al X','Dominante ligada al X'],[
['Padres sanos con una hija enferma. En la familia hay varones y mujeres enfermos por igual.',0],['Hay enfermos en todas las generaciones, varones y mujeres. Un padre se la pasó a su hijo varón.',1],['Solo hay varones enfermos, y todos son hijos de madres sanas.',2],['Un padre enfermo se la pasó a todas sus hijas y a ninguno de sus varones.',3],
['La hemofilia',2],['La fenilcetonuria',0],['El Huntington',1],['La distrofia de Duchenne',2],['La acondroplasia',1],['La fibrosis quística',0]],
['Los padres son portadores sanos y puede saltear generaciones.','Alcanza con una copia, y aparece en todas las generaciones.','Enferman casi solo varones, hijos de madres portadoras.','El padre les da su X a todas las hijas y a ningún varón.']);
clas('herencia','¿Qué palabra es?',['Homocigota','Heterocigota','Hemicigota'],[
['Aa',1],['AA',0],['aa',0],['Un varón, para un gen del cromosoma X',2],['Una persona portadora sana de una enfermedad recesiva',1],['Una persona con fenilcetonuria, que es recesiva',0,'Para que se note hacen falta las dos copias.']],
['Tiene dos alelos iguales.','Tiene dos alelos distintos.','Tiene una sola copia.']);
elige('herencia',[
['Una pareja de portadores tuvo un hijo con fibrosis quística. ¿Qué probabilidad tiene el próximo?',['25 %, igual que el primero','0 %, porque ya salió uno','75 %, porque de cuatro quedan tres'],'La cuenta empieza de cero en cada embarazo.'],
['¿Qué dato del árbol familiar descarta que sea ligada al X?',['Que un padre se la pase a un hijo varón','Que haya mujeres sanas en la familia','Que la enfermedad saltee una o dos generaciones'],'El padre le da el Y a sus hijos varones, nunca el X.'],
['¿Qué es el fenotipo?',['Lo que se ve o se mide','Los dos alelos que tenés','El lugar del gen en el cromosoma'],'El genotipo son los alelos, por ejemplo Aa.'],
['¿Cuándo no se cumple la distribución independiente?',['Cuando los genes están cerca en el mismo cromosoma','Cuando los genes están en cromosomas distintos','Cuando los padres son sanos y el hijo tiene la enfermedad'],'Son genes ligados y viajan juntos.'],
['Se cruzan dos heterocigotas, Aa por Aa. ¿Cómo salen los rasgos?',['3 dominantes por cada recesivo','1 dominante por cada recesivo','Todos muestran el rasgo dominante'],'AA y Aa muestran el dominante. Solo aa muestra el recesivo.'],
['En una familia sin antecedentes nace un varón con hemofilia. ¿Puede ser?',['Sí: en cerca de un tercio de los casos la mutación es nueva','No: tiene que haber al menos otro varón enfermo en la familia','Solo si el padre la tiene y no lo sabe'],'También puede venir de una madre portadora que no lo sabía.'],
['¿Cuántos cromosomas tiene una célula de la piel?',['46, en 23 pares','23, sin pares','44, en 22 pares'],'Son 22 pares de autosomas y un par sexual.']]);
clas('microbios','¿Qué es?',['Bacteria','Hongo','Virus'],[
['Tiene pared de peptidoglicano.',0],['Tiene ergosterol en la membrana.',1],['Tiene una cápside de proteína.',2],['Solo se multiplica dentro de una célula.',2],['Se multiplica por gemación.',1],['Puede tener plásmidos.',0],['Es una célula sin núcleo.',0],['Es una célula con núcleo y pared de quitina.',1],['Tiene ADN o ARN, nunca los dos.',2],
['El neumococo',0],['Candida',1],['El de la gripe',2],['Treponema pallidum, el de la sífilis',0],['El del dengue',2],['El de la tiña',1],['Escherichia coli',0],['El VIH',2]],
['Es una célula procariota, con pared de peptidoglicano.','Es una célula con núcleo, pared de quitina y ergosterol.','No es una célula: necesita otra para multiplicarse.']);
clas('microbios','¿Qué parte de la bacteria es?',['Cápsula','Fimbrias','Flagelos','Pili','Esporas'],[
['La ayuda a esconderse de los fagocitos.',0],['La pega a los tejidos.',1],['La mueve.',2],['Por ahí le pasa genes a otra bacteria.',3],['La hace aguantar calor, sequía y desinfectantes.',4]],
['La cápsula tapa los moldes que buscan los fagocitos.','Las fimbrias sirven para adherirse.','Los flagelos giran y la empujan.','Por los pili puede pasar la resistencia a un antibiótico.','Las esporas son una forma de resistencia: por eso cuesta tanto esterilizar.']);
clas('microbios','¿Qué clase de noxa es?',['Biológica','Física','Química','Psíquica','Social'],[
['El calor extremo',1],['El monóxido de carbono',2],['Un duelo',3],['El hacinamiento',4],['Una bacteria',0],['La radiación ultravioleta',1],['Un agroquímico',2],['Un parásito',0]],
['Es un ser vivo o un virus.','Es energía: calor, radiación, ruido, golpes.','Es una sustancia.','Afecta desde lo que la persona vive y siente.','Tiene que ver con cómo se vive en grupo.']);
elige('microbios',[
['¿Por qué un antibiótico no cura una gripe?',['Porque el virus no tiene pared ni ribosomas propios','Porque el virus es mucho más grande que una bacteria','Porque hay que tomarlo durante más días'],'Son los blancos que atacan los antibióticos.'],
['Una bacteria que vive en la piel sin molestar infecta a una persona con las defensas bajas. ¿Qué es?',['Un oportunista','Un patógeno primario','Un vector'],'El patógeno primario puede enfermar a una persona sana.'],
['¿Para qué sirve la microbiota normal?',['Ocupa el lugar y no deja que se instalen otros','Fabrica los anticuerpos que defienden la piel','Para nada: conviene eliminarla con jabones fuertes'],'Vive en la piel, la boca y el intestino.'],
['¿Cómo es la pared de una bacteria Gram positiva?',['Gruesa','Fina y con otra membrana por afuera','No tiene pared'],'Las negativas tienen la pared fina y otra membrana afuera.'],
['¿Por qué cuesta más atacar a un hongo que a una bacteria sin dañar a la persona?',['Porque sus células tienen núcleo, como las nuestras','Porque es tan chico que el remedio no lo encuentra','Porque no tiene pared ni membrana donde atacarlo'],'Hay menos diferencias para aprovechar. Una es el ergosterol.'],
['¿Qué forma tienen los cocos?',['Redonda','Alargada','De espiral'],'Los bacilos son alargados y las espiroquetas, en espiral.']]);
clas('cadena','¿Qué eslabón es?',['Agente','Reservorio','Puerta de salida','Transmisión','Puerta de entrada','Hospedador susceptible'],[
['El virus del dengue',0],['Treponema pallidum',0],['La vaca, que tiene la Escherichia coli en el intestino',1],['La persona con tuberculosis en los pulmones, donde vive la bacteria',1],
['La boca y la nariz de quien tose, por donde el virus deja el cuerpo',2],['La materia fecal con la que el microbio sale del cuerpo',2],
['El mosquito que lleva el virus de una persona a otra',3],['El agua contaminada que toma una familia',3],
['La herida por donde ingresa la bacteria',4],['La boca, cuando se traga el agua contaminada',4],
['Un chico sin la vacuna',5],['Una persona con las defensas bajas',5]],
['Es quién enferma.','Es dónde vive y se multiplica.','Es por dónde sale.','Es cómo viaja.','Es por dónde entra.','Es quién puede enfermarse.']);
clas('cadena','¿La transmisión es directa o indirecta?',['Directa','Indirecta'],[
['Relaciones sexuales sin preservativo',0],['De la embarazada al bebé, por la placenta',0],['Un beso',0],['La picadura de un mosquito',1,'Va por un vector, que es un ser vivo.'],['Agua contaminada',1,'Va por un vehículo, que no está vivo.'],['Una jeringa compartida',1,'La jeringa es un vehículo.'],['Una ensalada mal lavada',1,'El alimento es un vehículo.']],
['Pasa de uno a otro sin nada en el medio.','Usa un intermediario.']);
clas('cadena','¿Qué eslabón corta?',['Reservorio','Puerta de salida','Transmisión','Puerta de entrada','Hospedador susceptible'],[
['Encontrar y tratar a quienes tienen tuberculosis',0],['Taparse la boca al toser',1],['Cubrir una herida infectada',1],['Usar preservativo',2],['Tomar agua segura',2],['Sacar los recipientes con agua donde crece el mosquito',2],['Ponerse repelente',3],['Usar guantes para curar una herida ajena',3],['Vacunarse',4]],
['El microbio pierde el lugar donde vivía.','El microbio no sale.','El microbio no llega de uno a otro.','El microbio no entra.','La persona deja de ser susceptible.']);
elige('cadena',[
['En el dengue, ¿quién es el vector y quién el reservorio?',['El mosquito es el vector y la persona, el reservorio','La persona es el vector y el mosquito, el reservorio','El virus es el vector y el agua, el reservorio'],'El vector traslada el agente. En el reservorio vive y se multiplica.'],
['Una persona tiene el virus, se siente bien y puede contagiar. ¿Qué tiene?',['Infección','Enfermedad infecciosa','Nada'],'Hay enfermedad cuando además aparecen signos o síntomas.'],
['Una embarazada tiene sífilis. ¿Cuántas cadenas hay que armar?',['Dos: una para ella y otra para el bebé','Una sola, porque en los dos está el mismo microbio','Ninguna: la sífilis no pasa al bebé'],'La de ella es sexual y la del bebé, vertical.'],
['¿Cuál de estos es un vehículo?',['El agua','El mosquito','La vinchuca'],'El vehículo no está vivo. El vector sí.'],
['¿Qué es la virulencia?',['Cuánto daño puede hacer un microbio','Cuántas personas enfermas hay en un lugar','Qué tan rápido actúa un remedio'],'Depende de cómo se pega, de su cápsula, de sus toxinas y de si forma biofilm.'],
['Una persona internada hace diez días empieza con una neumonía. ¿Qué se piensa?',['Que puede ser una infección asociada al cuidado de la salud','Que seguro la traía de su casa cuando entró, aunque no se notaba','Que no puede ser una infección, porque está internada'],'Aparecen después de las 48 a 72 horas del ingreso.']]);
clas('control','¿Qué blanco ataca?',['La pared','La síntesis de proteínas','Los ácidos nucleicos','La membrana','Una vía metabólica'],[
['La penicilina',0],['La amoxicilina',0],['La vancomicina',0],['La azitromicina',1],['Las tetraciclinas',1],['La gentamicina',1],['La ciprofloxacina',2],['La rifampicina',2],['Las polimixinas',3],['El sulfametoxazol con trimetoprima',4]],
['La bacteria no la puede armar y estalla.','Traba el ribosoma.','No deja copiar el ADN o fabricar ARN.','La agujerea y la bacteria pierde contenido.','La bacteria no fabrica folato, que necesita para el ADN.']);
clas('control','¿Esteriliza, desinfecta o es antisepsia?',['Esteriliza','Desinfecta','Antisepsia'],[
['El autoclave con el instrumental de cirugía',0],['La radiación ionizante sobre jeringas nuevas',0],['Agua con cloro para limpiar el piso',1],['Alcohol al 70 % sobre una mesada',1],['Yodo en la piel antes de operar',2],['Alcohol en gel en las manos',2]],
['Destruye toda forma de vida, también las esporas.','Elimina casi todo lo que puede contagiar, pero las esporas quedan.','Es desinfectar sobre la piel.']);
clas('control','¿Mata o frena?',['Mata','Frena el crecimiento'],[['Un bactericida',0],['Un bacteriostático',1],['Un fungicida',0],['Un fungistático',1]],['«Cida» quiere decir que mata.','«Stático» quiere decir que frena, sin matar.']);
elige('control',[
['¿Por qué la penicilina casi no daña a nuestras células?',['Porque no tienen pared','Porque no llega a ellas','Porque son más grandes'],'Es toxicidad selectiva: ataca algo que tiene el microbio y nosotros no.'],
['¿Quién se vuelve resistente al antibiótico?',['La bacteria','La persona','El remedio'],'Por eso la resistencia de uno puede pasarle a otro.'],
['¿Qué hace el antibiótico cuando hay algunas bacterias resistentes?',['Mata a las sensibles y les deja el lugar a las resistentes','Ataca primero a las resistentes y después, de a poco, a las sensibles','Cambia a las sensibles y las vuelve resistentes'],'La resistencia ya estaba, por una mutación o por genes que le pasó otra.'],
['¿Cuál de estas ayuda a frenar la resistencia?',['Tomarlos solo con receta, con la dosis y los días indicados','Guardar lo que sobra y usarlo la próxima vez que duela la garganta','Tomarlos ante un resfrío, por las dudas'],'Tampoco se comparten.'],
['Un antibiótico sirve contra muchos grupos de bacterias. ¿Cómo es?',['De amplio espectro','De espectro estrecho','Bacteriostático'],'El espectro dice contra cuántas sirve. No dice si mata o frena.'],
['En un antibiograma, alrededor de un disco no crece nada. ¿Qué quiere decir?',['Que la bacteria es sensible a ese antibiótico','Que la bacteria es resistente a ese antibiótico','Que el antibiótico venció'],'Si crece hasta tocar el disco, es resistente.'],
['¿Cómo suele pasar la resistencia de una bacteria a otra?',['En un plásmido','Por la cápsula','En una espora'],'Los plásmidos son ADN extra, y pasan por los pili.']]);
clas('innata','¿Por qué aparece?',['Llega más sangre','Sale plasma al tejido','Se irritan las terminaciones nerviosas','Se mueve menos porque duele'],[
['La zona está caliente.',0,'Los vasos se dilatan, llega más sangre y está más caliente.'],['La zona está roja.',0,'Los vasos se dilatan y hay más sangre en la zona.'],['La zona está hinchada.',1,'El vaso se hace más permeable y deja pasar plasma: es el edema.'],['La zona duele.',2,'El edema las aprieta y los mediadores las irritan.'],['No puede usar bien el dedo.',3,'Es la pérdida de función: duele y está hinchado.']]);
clas('innata','¿Qué es?',['PAMP','DAMP','RRP'],[
['Un pedazo de la pared de una bacteria',0],['ADN que sale de una célula rota',1],['ATP que se escapa de un tejido golpeado',1],['El receptor tipo Toll del macrófago',2],['Un molde propio de los microbios',0],['La señal de daño del propio tejido',1],['Lo que tiene la célula para reconocer esos moldes',2]],
['Viene del microbio.','Viene del propio tejido dañado.','Es el receptor que reconoce las señales.']);
clas('innata','¿Qué célula es?',['Macrófago','Neutrófilo','Dendrítica','Mastocito','NK'],[
['Llega primero desde la sangre, come y muere.',1],['Suelta histamina.',3],['Lleva el antígeno al ganglio.',2],['Mata células infectadas o tumorales.',4],['Vive en el tejido, come microbios y avisa con citoquinas.',0],['Muerta, es buena parte del pus.',1],['Conecta la inmunidad innata con la adaptativa.',2]],
['Está en el tejido desde antes y da el aviso.','Es la primera en llegar desde la sangre.','Le muestra el antígeno a los linfocitos T.','Su histamina dilata los vasos y los hace más permeables.','No necesita reconocer un antígeno en particular.']);
elige('innata',[
['Te golpeaste, no hay herida y se hinchó. ¿Por qué se inflama sin bacterias?',['Porque el tejido roto libera DAMP','Porque siempre que hay hinchazón hay una infección','Porque faltan anticuerpos'],'Para que se inflame alcanza con el tejido dañado. No hace falta un microbio.'],
['¿De qué está hecho el pus?',['De neutrófilos vivos y muertos, microbios y tejido destruido','De anticuerpos y linfocitos que llegan desde los ganglios cercanos','De glóbulos rojos, grasa y agua que sale de la piel'],'Es lo que queda después de la pelea.'],
['¿Cuál de estas es una barrera?',['El ácido del estómago','La histamina','La IgG'],'También la piel, las mucosas, el moco, las lágrimas y la microbiota.'],
['¿Qué hace el complemento?',['Marca al microbio, atrae células y le hace agujeros','Fabrica anticuerpos a medida y los guarda para la próxima vez','Tapa la herida para que no entre nada'],'Son proteínas de la sangre que se activan en cadena.'],
['¿Por qué una infección en el pie puede dar fiebre?',['Porque las citoquinas llegan por la sangre al hipotálamo','Porque la sangre se calienta al pasar por el pie hinchado','Porque las bacterias son más calientes que el cuerpo'],'Actúan lejos de donde salieron: es una acción endocrina.'],
['¿Qué rasgo es de la inmunidad innata?',['Responde en minutos u horas','Guarda memoria','Reconoce a un microbio en particular'],'Actúa siempre igual y está desde que nacés.'],
['La proteína C reactiva está alta en la sangre. ¿Qué dice?',['Que hay inflamación','Qué bacteria es','Que la persona está vacunada'],'La fabrica el hígado. No dice la causa.']]);
clas('adaptativa','¿Qué anticuerpo es?',['IgM','IgG','IgA','IgE','IgD'],[
['Cruza la placenta.',1],['Es la primera en aparecer.',0],['Está en la leche, la saliva y las lágrimas.',2],['Participa en la alergia.',3],['Está en la membrana del linfocito B.',4],['Es la más abundante en la sangre.',1],['Marca una infección reciente.',0],['Tiene cinco Y unidas.',0],['Defiende contra parásitos y está unida a los mastocitos.',3],['Son dos Y unidas y protege las mucosas.',2],['Domina en la segunda respuesta.',1]],
['Es la primera respuesta: cinco Y unidas.','Es cerca del 80 % y la única que cruza la placenta.','Protege las entradas y al bebé que toma la teta.','Hay muy poca, y está unida a los mastocitos.','Ayuda al linfocito B a reconocer el antígeno.']);
clas('adaptativa','¿Qué inmunidad es?',['Activa natural','Activa artificial','Pasiva natural','Pasiva artificial'],[
['Una vacuna',1],['Pasar la varicela',0],['Los anticuerpos de la madre que cruzan la placenta',2],['Una dosis de gammaglobulina',3],['Los anticuerpos de la leche materna',2],['El suero contra el veneno de una víbora',3],['Tener hepatitis A y curarse',0]],
['La fabrica la persona, después de la enfermedad.','La fabrica la persona, después de una vacuna.','La recibe hecha, de la madre.','La recibe hecha, en una inyección.']);
clas('adaptativa','¿Es de la inmunidad innata o de la adaptativa?',['Innata','Adaptativa'],[
['Guarda memoria.',1],['Responde en minutos.',0],['Los linfocitos B',1],['Los neutrófilos',0],['Los anticuerpos',1],['Las barreras, como la piel',0],['La primera vez tarda cerca de una semana.',1],['Reconoce moldes que se repiten.',0]],
['Está desde el nacimiento y actúa siempre igual.','Reconoce a cada microbio en particular y lo recuerda.']);
clas('adaptativa','¿Qué linfocito es?',['B','T CD4','T CD8'],[
['Se convierte en plasmocito y fabrica anticuerpos.',0],['Ayuda a las demás células con citoquinas.',1],['Mata células infectadas.',2],['Puede reconocer el antígeno suelto.',0],['Mata células tumorales.',2]],
['Es el que termina fabricando anticuerpos.','Es el que coordina: ayuda a los otros.','Es el que mata: a las células infectadas y a las tumorales.']);
elige('adaptativa',[
['Un análisis da IgM contra un virus y nada de IgG. ¿Qué indica?',['Una infección reciente','Una infección de hace años','Que está vacunada desde hace mucho'],'La IgM es la primera en aparecer.'],
['¿Por qué la segunda respuesta es más rápida?',['Porque quedaron linfocitos de memoria','Porque el microbio llega más débil','Porque los anticuerpos ya no se gastan nunca'],'También es más fuerte. En eso se basan las vacunas.'],
['¿Dónde maduran los linfocitos T?',['En el timo','En la médula ósea','En el bazo'],'Los B maduran en la médula ósea.'],
['¿Qué parte del anticuerpo se une al antígeno?',['Las puntas, o Fab','La base, o Fc','Las cadenas livianas solas'],'La base define la clase y avisa a las células y al complemento.'],
['El anticuerpo marca al microbio para que los fagocitos lo coman. ¿Cómo se llama?',['Opsonizar','Neutralizar','Aglutinar'],'Neutralizar es taparlo para que no se pueda unir.'],
['¿Qué necesita un linfocito T para reconocer un antígeno?',['Que otra célula se lo muestre en una molécula MHC','Que el antígeno le llegue suelto, sin ninguna célula en el medio','Que haya un anticuerpo pegado al microbio'],'El linfocito B sí puede reconocerlo suelto.'],
['¿Por qué se repiten algunas vacunas?',['Porque cada dosis es un nuevo encuentro con el antígeno','Porque la primera dosis es de prueba y no protege nada','Porque la vacuna se gasta y hay que volver a llenar la sangre'],'Suben los anticuerpos y la memoria dura más.']]);
const GR=['0','A','B','AB'],puede=(d,x)=>[...d.replace('0','')].every(g=>x.includes(g));
cuenta('grupos',r=>{const d=r.n(0,3),x=r.n(0,3),s=puede(GR[d],GR[x]);return{c:`Una persona de grupo ${GR[d]} dona glóbulos rojos a una de grupo ${GR[x]}.`,p:'Mirando solo el ABO, ¿se puede?',o:['Sí','No'],r:s?0:1,e:s?(d?`Quien recibe no tiene anticuerpos contra ${junta([...GR[d]])}.`:'Los glóbulos rojos del grupo 0 no tienen antígeno A ni B.'):`Quien recibe tiene ${junta([...GR[d]].filter(g=>!GR[x].includes(g)).map(g=>'anti-'+g))}, que ataca esos glóbulos rojos.`}},3);
clas('grupos','¿Qué anticuerpos tiene en el suero?',['Anti-A','Anti-B','Anti-A y anti-B','Ninguno'],[
['Una persona de grupo A',1],['Una persona de grupo B',0],['Una persona de grupo AB',3],['Una persona de grupo 0',2]],
['Tiene anticuerpos contra el antígeno que le falta: el A.','Tiene anticuerpos contra el antígeno que le falta: el B.','No tiene ninguno de los dos antígenos, así que fabrica los dos anticuerpos.','Tiene los dos antígenos, así que no fabrica anticuerpos contra ellos.']);
const GEN=['00','AA','A0','BB','B0','AB'],fen=g=>g.replace(/0/g,'')==''?'0':[...new Set(g.replace(/0/g,''))].sort().join('');
cuenta('grupos',r=>{const a=r.de(GEN),b=r.de(GEN),h=new Set([...a].flatMap(x=>[...b].map(y=>fen([x,y].sort().join(''))))),q=r.de(GR),s=h.has(q),n=GR.filter(g=>h.has(g));
  return{c:`El padre tiene genotipo ${a} y la madre, ${b}.`,p:`¿Pueden tener un hijo de grupo ${q}?`,o:['Sí','No'],r:s?0:1,e:n.length>1?`Pueden salir hijos de grupo ${n.slice(0,-1).join(', ')} o ${n.at(-1)}.`:`Todos los hijos serán de grupo ${n[0]}.`}},3);
clas('grupos','¿Puede haber reacción por Rh?',['Sí','No'],[
['Una persona Rh negativa recibe sangre Rh positiva por segunda vez.',0,'La primera vez se sensibilizó y fabricó anti-D.'],
['Una persona Rh positiva recibe sangre Rh negativa.',1,'La sangre negativa no tiene antígeno D: no hay contra qué reaccionar.'],
['Una persona Rh negativa recibe sangre Rh positiva por primera vez y nunca estuvo embarazada.',1,'El anti-D no viene de nacimiento. Aparece después del contacto.'],
['Una mujer Rh negativa, ya sensibilizada, espera un bebé Rh positivo.',0,'Sus anti-D son IgG: cruzan la placenta y rompen los glóbulos rojos del bebé.'],
['Una mujer Rh positiva espera un bebé Rh negativo.',1,'Ella tiene el antígeno D, así que no fabrica anti-D.']]);
elige('grupos',[
['¿Qué quiere decir que A y B son codominantes?',['Que si están los dos, se ven los dos','Que si están los dos, se ve solo el A','Que los dos quedan tapados por el 0'],'Por eso existe el grupo AB.'],
['¿Por qué se usa el 0 negativo en una urgencia?',['Porque sus glóbulos rojos no tienen A, B ni D','Porque es el grupo que más gente tiene en el mundo','Porque su suero tiene todos los anticuerpos'],'Quien recibe no tiene contra qué reaccionar.'],
['En una transfusión de glóbulos rojos, ¿qué se mira?',['Los antígenos del que dona y los anticuerpos del que recibe','Los anticuerpos del que dona y los antígenos del que recibe','Solo el Rh de los dos'],'Los anticuerpos del que recibe atacan lo que no reconocen.'],
['¿Quién corre riesgo cuando la madre es Rh negativa y está sensibilizada?',['El bebé Rh positivo','La madre','Los dos por igual'],'En el primer embarazo casi no hay problema, porque la sangre se mezcla sobre todo en el parto.'],
['La sangre se agruma con anti-A y también con anti-B. ¿Qué grupo es?',['AB','0','A'],'Si se forman grumos, el antígeno está.'],
['La sangre no se agruma con anti-A ni con anti-B. ¿Qué grupo es?',['0','AB','B'],'No tiene ninguno de los dos antígenos.'],
['Los dos padres son de grupo 0. ¿De qué grupo son los hijos?',['Todos 0','A o B','Cualquiera'],'Solo pueden pasar el alelo 0.']]);
clas('parasitos','¿Qué mecanismo es?',['Expoliatriz','Tóxica','Inmunoalérgica','Obstructiva','Traumática'],[
['Baja de peso aunque come bien.',0],['Tiene anemia porque los gusanos le sacan sangre.',0],['Tiene picazón y los eosinófilos altos.',2],['Le salió urticaria.',2],['Un ovillo de gusanos le tapa el intestino.',3],['El parásito suelta sustancias que le dan náuseas.',1],['El gusano lastima la pared donde se agarra, y sangra.',4]],
['El parásito le saca nutrientes o sangre.','El parásito suelta sustancias que molestan.','Las defensas reaccionan contra el parásito.','El parásito ocupa el lugar y tapa.','El parásito lastima el tejido donde se agarra.']);
clas('parasitos','¿Qué grupo es?',['Protozoo','Helminto','Artrópodo'],[
['Trypanosoma cruzi, el del Chagas',0],['Taenia saginata',1],['El ácaro de la sarna',2],['El piojo',2],['Taenia solium',1],['Uno de una sola célula, que alterna entre trofozoíto y quiste',0]],
['Tiene una sola célula.','Es un gusano.','Tiene patas articuladas.']);
clas('parasitos','¿Definitivo o intermediario?',['Hospedador definitivo','Hospedador intermediario'],[
['La persona, en la Taenia saginata',0,'En su intestino está el gusano adulto.'],['La vaca, en la Taenia saginata',1,'Tiene las larvas en los músculos.'],['El cerdo, en la Taenia solium',1,'Tiene las larvas en los tejidos.'],['La persona con la Taenia solium adulta en el intestino',0,'Tiene al adulto, que es el que se reproduce.'],['El que tiene al parásito adulto',0],['El que tiene las formas en desarrollo, como las larvas',1]],
['Tiene al adulto, o es donde el parásito se reproduce de manera sexual.','Tiene las formas en desarrollo.']);
elige('parasitos',[
['¿Cómo se contagia la Taenia saginata?',['Comiendo carne vacuna cruda o poco cocida','Por la picadura de un insecto que vive en el campo','Por abrazar a alguien que la tiene'],'Las larvas están en el músculo de la vaca.'],
['Una persona traga huevos de Taenia solium. ¿Qué puede pasar?',['Las larvas se instalan en sus tejidos: es la cisticercosis','Nada: los huevos salen con la materia fecal, sin hacer ningún daño','Se contagia de Chagas'],'Puede afectar el cerebro.'],
['¿Por qué la Taenia es un cestode?',['Porque es plana y tiene segmentos','Porque es redonda y se mueve sola','Porque tiene tres pares de patas'],'Los segmentos se llaman proglótides. Los trematodes son planos y no tienen.'],
['Una mosca lleva parásitos en las patas y no les pasa nada adentro. ¿Qué es?',['Un vector mecánico','Un vector biológico','Un hospedador definitivo'],'En el vector biológico el parásito se transforma o se multiplica.'],
['La sarna pasa de una persona a otra sin otro animal. ¿Qué ciclo es?',['Directo','Indirecto'],'Alcanza con un solo hospedador.'],
['¿Qué es una zoonosis?',['Una infección que se pasa entre los animales y las personas','Una enfermedad que tienen solo los animales y nunca llega a la gente','Un parásito que vive por fuera, como el piojo'],'La Taenia, el Chagas y la rabia son ejemplos.'],
['¿Cuál corta el ciclo de la Taenia saginata?',['Cocinar bien la carne','Usar repelente','Hervir el agua'],'También controlar los frigoríficos y tratar las excretas.']]);
clas('chagas','¿Qué forma es?',['Tripomastigote','Amastigote','Epimastigote'],[
['Está en la sangre de la persona.',0],['Se multiplica dentro de las células de la persona.',1],['Se multiplica en el intestino de la vinchuca.',2],['Infecta y no se multiplica.',0],['Está en la materia fecal de la vinchuca y entra por la lastimadura.',0],['Es la que se busca en la sangre en la fase aguda.',0]],
['Es la forma que viaja e infecta.','Es la forma que está adentro de las células.','Es la forma del intestino de la vinchuca.']);
clas('chagas','¿Por esta vía se transmite el Chagas?',['Sí','No'],[
['La materia fecal de la vinchuca que entra al rascarse',0],['De la madre al bebé, en el embarazo o el parto',0,'En la Argentina es la vía más frecuente de casos nuevos.'],['Una transfusión sin controlar',0],['Un alimento contaminado con materia fecal de vinchuca',0],['La leche materna',1,'Se puede dar la teta. Si hay grietas que sangran, se consulta.'],['Compartir el mate',1],['Un abrazo o un beso',1],['La saliva de la vinchuca',1,'El parásito está en la materia fecal, no en la saliva.']],
['También por un trasplante o un accidente de laboratorio.','No hace falta aislar a nadie.']);
clas('chagas','¿Qué fase es?',['Aguda','Crónica sin daño','Crónica con daño'],[
['Tiene un ojo hinchado y se infectó hace dos semanas.',0,'Es el signo de Romaña.'],['Dio positivo hace años, se siente bien y el electrocardiograma es normal.',1],['Tiene arritmias y el corazón agrandado.',2],['Tiene el esófago dilatado y le cuesta tragar.',2],['Se ve el parásito al mirar la sangre.',0]],
['Dura de 4 a 8 semanas y el parásito se ve en la sangre.','Puede durar toda la vida. Se buscan anticuerpos.','Unas 3 de cada 10 personas llegan a tener daño.']);
elige('chagas',[
['¿Quién es quién?',['Trypanosoma cruzi es el agente y la vinchuca, el vector','Triatoma infestans es el agente y Trypanosoma cruzi, el vector','La vinchuca es el agente y el perro, el vector'],'Triatoma infestans es la vinchuca más común en la Argentina.'],
['En la fase crónica, ¿qué se busca en la sangre?',['Anticuerpos, con dos técnicas distintas','El parásito, mirando una gota con el microscopio','Bacterias, con un cultivo'],'Queda muy poco parásito y en cambio los anticuerpos se mantienen.'],
['Una vinchuca no tiene bandas claras en el borde. ¿Se la descarta?',['No: hay otras vinchucas que también transmiten','Sí: si no tiene bandas es otro insecto, que come plantas','Sí: sin las bandas claras no puede transmitir'],'Las bandas son de Triatoma infestans.'],
['Encontrás una vinchuca. ¿Qué hacés?',['La guardás en un frasco y la llevás a analizar','La tirás por la ventana y cerrás bien todas las puertas','La aplastás con el pie y limpiás con agua'],'Si se la aplasta se puede tocar la materia fecal, y no se la puede analizar.'],
['¿A quién se le hace el análisis siempre?',['A toda embarazada','Solo a quien vive en el campo','Solo a quien tiene síntomas'],'También a los bebés de madres con Chagas y a la sangre que se dona.'],
['¿Con qué se trata?',['Benznidazol o nifurtimox','Penicilina','Una vacuna'],'En un bebé tratado durante el primer año la curación llega al 90 % o más.'],
['¿Por qué se dice que el Chagas es un problema social?',['Porque se concentra donde hay viviendas precarias y faltan controles','Porque se contagia en las reuniones y en los lugares donde se junta gente','Porque no hay ningún remedio que sirva para tratarlo'],'Con medicamentos solos no alcanza.']]);
clas('farmacos','¿Qué fase es?',['Preclínica','Fase I','Fase II','Fase III','Fase IV'],[
['Le dan un remedio nuevo a 60 personas sanas.',1],['Lo prueban en células y en dos especies de animales.',0],['250 personas con asma lo toman para saber si sirve y con qué dosis.',2],['3.000 personas con asma, en 40 hospitales, lo comparan con el tratamiento habitual.',3],['El remedio ya se vende y se anotan los efectos raros.',4],['Quieren saber si es seguro, con voluntarios sin la enfermedad.',1],['Un efecto que aparece en 1 de cada 10.000 se detecta cuando lo usa mucha gente.',4]],
['Todavía no llegó a personas.','Son pocas personas sanas: se busca seguridad y dosis.','Son pocos pacientes: se mira si sirve y con qué dosis.','Son muchos pacientes: se confirma y se compara.','Ya está en venta: es la farmacovigilancia.']);
clas('farmacos','¿Qué etapa del recorrido es?',['Liberación','Absorción','Distribución','Metabolismo','Excreción'],[
['El comprimido se deshace en el estómago.',0],['La droga pasa del intestino a la sangre.',1],['Viaja por la sangre, en parte unida a la albúmina.',2],['El hígado la transforma.',3],['Sale con la orina.',4],['Una enzima del citocromo P450 la modifica.',3],['Se elimina con la bilis.',4]],
['El comprimido suelta la droga.','Pasa a la sangre, sobre todo en el intestino delgado.','Llega a los tejidos. Solo la parte libre actúa.','Casi siempre pasa en el hígado.','Sale sobre todo por el riñón.']);
cuenta('farmacos',r=>{const d=r.de([100,200,400,500]),b=r.n(20,90,10),x=d*b/100;return{c:`Una persona toma un comprimido de ${d} mg y a la sangre general llegan ${dec(x,0)} mg.`,p:'¿Cuál es la biodisponibilidad?',n:b,u:'%',e:`${dec(x,0)} dividido ${d}, por 100. Lo demás no se absorbió o se perdió en el hígado.`}},1);
cuenta('farmacos',r=>{const s=r.n(2,8),k=r.n(2,3),d=r.de([80,160,200,400]);return{c:`Hay ${d} mg de una droga en la sangre y su semivida es de ${s} horas.`,p:`¿Cuánto queda después de ${s*k} horas?`,n:d/2**k,u:'mg',e:`En ${s*k} horas pasan ${k} semividas: ${Array.from({length:k+1},(_,j)=>d/2**j).join(', ')}.`}},1);
elige('farmacos',[
['¿Por qué la misma dosis hace menos por boca que por la vena?',['Porque una parte no se absorbe y otra se pierde en el hígado','Porque por la vena se usa otra droga, que es siempre más concentrada','Porque la saliva y el estómago destruyen toda la droga'],'Es el primer paso hepático. Por la vena la biodisponibilidad es del 100 %.'],
['¿Qué vía evita el primer paso por el hígado?',['El comprimido debajo de la lengua','El comprimido que se traga entero','El jarabe'],'También el parche, el aerosol y la vena.'],
['Un remedio desplaza a otro de la albúmina. ¿Qué puede pasar?',['Queda más del segundo en forma libre y puede ser tóxico','Queda menos del segundo en forma libre y deja de actuar','Los dos salen enseguida por la orina y no hacen nada'],'Solo el fármaco libre actúa.'],
['¿Qué es el doble ciego?',['Que ni el paciente ni el médico saben quién recibe qué','Que el paciente no sabe que está adentro de un estudio','Que se prueban dos remedios a la vez en cada persona'],'El paciente siempre lo sabe: firmó el consentimiento informado.'],
['El margen terapéutico es angosto. ¿Qué quiere decir?',['Que la dosis que sirve está cerca de la que hace daño','Que el remedio se absorbe poco y hay que tomarlo muchas veces','Que el remedio sirve para muy pocas enfermedades'],'Hay que controlar más la dosis.'],
['¿Qué es un profármaco?',['Una droga que llega inactiva y el cuerpo activa','Una droga que todavía se está probando en animales','Un comprimido sin droga, que se usa para comparar'],'Casi siempre se activa en el hígado.'],
['¿Quién aprueba los medicamentos en la Argentina?',['La ANMAT','La OMS','Cada hospital'],'También los controla cuando ya están en venta.']]);
clas('homeostasis','¿Cómo se va el calor?',['Radiación','Evaporación','Convección','Conducción'],[
['El sudor se seca sobre la piel.',1],['Un ventilador mueve el aire.',2],['Apoyás la espalda en una pared fría.',3],['Estás sin abrigo en una pieza fresca, sin viento y sin tocar nada.',0],['El viento se lleva el aire tibio que te rodea.',2],['Caminás sin zapatos sobre baldosas frías.',3],['Afuera hay 42 °C y transpirás.',1,'Si afuera hace más calor que en el cuerpo, lo único que enfría es la evaporación.']],
['El calor se va sin tocar nada, como el de una estufa.','El sudor se lleva calor al pasar a vapor.','Lo arrastra el aire o el agua que se mueve.','Pasa por contacto con algo más frío.']);
clas('homeostasis','¿Qué cuadro es?',['Golpe de calor','Hipotermia','Fiebre'],[
['Corrió al mediodía en enero. Tiene 41 °C, la piel caliente y está confundido.',0],['Pasó la noche a la intemperie. Tiene 33 °C y tiembla.',1],['Tiene gripe, 38,5 °C y escalofríos.',2],['El hipotálamo subió su punto de ajuste.',2],['El cuerpo no logra perder calor y pasa de 40 °C.',0],['Tiene menos de 35 °C.',1]],
['El punto de ajuste sigue en 37 °C, pero el cuerpo no logra perder el calor. Es una urgencia.','La temperatura baja de 35 °C.','El hipotálamo sube el punto de ajuste a propósito.']);
clas('homeostasis','¿Qué parte del circuito es?',['Receptor','Centro','Efector'],[
['Las terminaciones de la piel que notan el frío',0],['El hipotálamo',1],['Los músculos que tiemblan',2],['Las glándulas que transpiran',2],['Los vasos de la piel que se cierran',2]],
['Avisa que algo cambió.','Compara y decide.','Actúa para corregir el cambio.']);
clas('homeostasis','¿Pasa con calor o con frío?',['Con calor','Con frío'],[
['Los vasos de la piel se dilatan.',0],['Los vasos de la piel se cierran.',1],['Se transpira.',0],['Los músculos tiemblan.',1]],
['Sirve para perder calor.','Sirve para guardar o fabricar calor.']);
elige('homeostasis',[
['¿Qué es la retroalimentación negativa?',['La respuesta va en contra del cambio','La respuesta aumenta todavía más el cambio','El cuerpo no responde al cambio'],'Así el valor vuelve a su rango.'],
['¿Por qué el alcohol no sirve para el frío?',['Porque dilata los vasos de la piel y se pierde más calor','Porque enfría el estómago y desde ahí baja la temperatura de todo el cuerpo','Porque cierra los vasos de la piel y la deja sin sangre'],'Se siente calor, pero la temperatura baja.'],
['¿Cómo mantiene un valor la homeostasis?',['Dentro de un rango','Siempre exactamente igual','Cada vez más alto'],'Es un equilibrio que se mueve.'],
['¿Quiénes regulan peor la temperatura?',['Los bebés y las personas mayores','Los adolescentes y quienes hacen deporte','Los adultos sanos'],'Por eso se los cuida más con el calor y con el frío.'],
['Hace 38 °C y hay muchísima humedad. ¿Por qué cuesta enfriarse?',['Porque el sudor no se evapora bien','Porque con humedad no se transpira','Porque la humedad calienta la sangre'],'Con tanto calor, la evaporación es lo único que enfría.'],
['¿Qué hace la leptina?',['Avisa que hay reservas y baja el apetito','Avisa que el estómago está vacío y da hambre','Sube la glucosa en la sangre'],'La fabrica el tejido graso. La que da hambre es la grelina.'],
['Una familia viaja al norte en enero con chicos. ¿Qué consejo es correcto?',['Darles agua seguido, sin esperar la sed','Salir a pasear a las 13, cuando no hay gente','Abrigarlos para que transpiren'],'También ropa clara, sombra y nunca dejarlos en un auto cerrado.']]);
clas('ciclo','¿Qué etapa es?',['G1','S','G2','M','G0'],[
['Se copia todo el ADN.',1],['La célula crece y decide si se va a dividir.',0],['Se revisa la copia antes de dividirse.',2],['Se reparten los cromosomas.',3],['La célula salió del ciclo.',4],['Una neurona adulta está acá.',4],['Cada cromosoma pasa a tener dos cromátides.',1]],
['Es la primera etapa: la célula crece y fabrica proteínas.','S viene de síntesis: se copia el ADN.','Es la última revisión antes de la división.','Es la mitosis, y al final la célula se parte en dos.','Las neuronas se quedan ahí. Las células del hígado pueden volver.']);
clas('ciclo','¿Es un freno o un acelerador?',['Freno','Acelerador'],[
['p53',0],['p21',0],['La ciclina unida a su Cdk',1],['Un oncogén',1,'Es un acelerador que quedó prendido.'],['Un supresor de tumores',0],['p27',0]],
['Para el ciclo o lo hace más lento.','Hace avanzar el ciclo.']);
clas('ciclo','¿Qué control revisa esto?',['Al final de G1','Al final de G2','En la mitosis'],[
['Si hay nutrientes y espacio para dividirse',0],['Si el ADN se copió entero y sin errores',1],['Si todos los cromosomas están enganchados al huso',2],['Si llegaron señales para crecer',0]],
['Es el punto de restricción: decide si vale la pena empezar.','Revisa la copia antes de dividirse.','Revisa antes de separar los cromosomas.']);
elige('ciclo',[
['¿Qué hace p53 si el ADN está dañado?',['Frena el ciclo para que se repare','Acelera la división para reemplazar a la célula','Copia el ADN otra vez'],'Si el daño es demasiado grande, manda a la célula a la apoptosis.'],
['¿Qué diferencia hay entre un oncogén y un supresor de tumores?',['El oncogén es un acelerador trabado; el supresor, un freno que se perdió','El oncogén es un freno que se perdió; el supresor, un acelerador trabado','Los dos son frenos: uno actúa en G1 y el otro, en la mitosis'],'En general, para perder el freno hacen falta las dos copias alteradas.'],
['¿Qué etapas forman la interfase?',['G1, S y G2','G2 y M','Solo S'],'Ocupa casi todo el tiempo.'],
['¿Qué es la apoptosis?',['La muerte programada de la célula','La división de una célula en dos iguales','La copia del ADN'],'Es una salida ordenada cuando el daño no se puede reparar.'],
['¿Por qué se cae el pelo con algunos remedios contra el cáncer?',['Porque también frenan a las células sanas que se dividen rápido','Porque le sacan al cuerpo las vitaminas que el pelo necesita para crecer','Porque dañan la piel desde afuera, como una quemadura'],'Pasa lo mismo con el intestino y la médula ósea.'],
['¿Qué sube y baja en cada vuelta del ciclo?',['La ciclina','La Cdk','La cantidad de cromosomas de la persona'],'La Cdk está siempre, pero sola no alcanza.'],
['Una célula no tiene p53 y su ADN está dañado. ¿Qué pasa?',['Se divide igual y pasa el error a las hijas','Se repara más rápido, porque nada la frena','Deja de dividirse para siempre y entra en G0'],'Falta el freno.']]);
clas('eta','¿Qué clave no se cumplió?',['Limpieza','Separar crudo y cocido','Cocinar bien','Temperaturas seguras','Agua y materias primas seguras'],[
['Cortó el pollo crudo y, con la misma tabla, el tomate.',1],['Salió del baño y se puso a amasar sin lavarse las manos.',0],['Sirvió la hamburguesa rosada en el medio.',2],['Dejó el arroz toda la noche afuera de la heladera.',3],['Usó leche sin pasteurizar.',4],['Guardó la carne cruda arriba de la ensalada, y goteó.',1],['La mayonesa estuvo cinco horas al sol.',3],['Lavó la lechuga con agua de un pozo sin analizar.',4]],
['Manos, mesadas y tablas limpias, antes de cocinar y después del baño.','Es contaminación cruzada: otro cuchillo, otra tabla y lo crudo abajo.','El centro tiene que llegar a 70 °C.','No más de 2 horas afuera, y la heladera a menos de 5 °C.','Agua potable, leche pasteurizada y alimentos en fecha.']);
clas('eta','¿Está en la zona de peligro?',['Sí','No'],[
['Una sopa a 40 °C',0],['Una ensalada a 25 °C',0],['Un guiso a 75 °C',1],['Un yogur a 4 °C',1],['Unas empanadas a 20 °C',0],['Un helado a 18 °C bajo cero',1,'Congelada, la bacteria no crece. Tampoco muere.']],
['Entre 5 y 60 °C las bacterias se multiplican rápido.','La zona de peligro va de 5 a 60 °C.']);
clas('eta','¿Qué clase de peligro es?',['Biológico','Químico','Físico'],[
['Salmonella',0],['Un resto de lavandina',1],['Una astilla de hueso',2],['Un agroquímico',1],['Un pedazo de vidrio',2],['Un parásito en la carne',0]],
['Es un ser vivo, un virus o su toxina.','Es una sustancia.','Es un objeto que puede lastimar.']);
elige('eta',[
['¿Qué germen causa el síndrome urémico hemolítico?',['Una Escherichia coli que fabrica la toxina Shiga','Una Salmonella que está en la cáscara de los huevos','Un virus que pasa por la tos, como el de la gripe'],'Está en el intestino de las vacas.'],
['¿Por qué un bife puede quedar jugoso y una hamburguesa no?',['Porque al picar la carne las bacterias de la superficie quedan adentro','Porque la hamburguesa tiene más grasa, y la grasa tarda más en calentarse','Porque el bife nunca tiene bacterias, ni siquiera por afuera'],'En el bife están afuera, y el calor las mata.'],
['¿Congelar mata las bacterias?',['No, las frena','Sí, todas','Solo a las de la carne'],'Cuando se descongela vuelven a crecer. Por eso se descongela en la heladera.'],
['¿A qué temperatura tiene que llegar el centro de la carne?',['70 °C','40 °C','100 °C'],'Así mueren casi todas las bacterias.'],
['¿Qué es la contaminación cruzada?',['Que los microbios de lo crudo pasen a lo que está listo para comer','Que dos personas se contagien entre ellas por comer del mismo plato','Que un alimento se ponga feo antes de la fecha de vencimiento'],'Pasa por un cuchillo, una tabla o las manos.'],
['Sobró arroz y quedó toda la noche afuera. ¿Alcanza con recalentarlo?',['No: algunas toxinas no se destruyen con el calor','Sí: al hervir mueren las bacterias y se van las toxinas','Sí, si se lo come enseguida'],'Pasó muchas horas en la zona de peligro.'],
['¿A quiénes afecta más el síndrome urémico hemolítico?',['A los chicos menores de 5 años','A los adultos','A los adolescentes'],'Puede dañar los glóbulos rojos y el riñón.']]);
clas('modelos','¿Qué modelo es?',['Paternalista','Informativo','Interpretativo','Deliberativo'],[
['«Ya decidí: se interna hoy. Es lo mejor para usted».',0],['«Estas son las tres opciones, con sus riesgos. Usted me dice cuál».',1],['«Cuénteme qué es lo que más le importa poder hacer dentro de un año».',2],['«Yo empezaría por los ejercicios, porque le evitan la operación. ¿Qué le parece? ¿Qué le preocupa?».',3],
['Llega inconsciente y la médica lo opera sin preguntar, porque hay riesgo de vida.',0],['Entrega un folleto con los anticonceptivos y pregunta cuál le receta.',1],['Pregunta qué valora, no recomienda nada y ayuda a que lo vea claro.',2],['Pregunta qué le importa, recomienda dejar de fumar y discute las razones.',3]],
['Decide el médico por la persona.','Da los datos y no opina.','Pregunta qué le importa y no recomienda.','Pregunta, recomienda y discute las razones.']);
clas('modelos','¿A qué modelo se le critica esto?',['Paternalista','Informativo','Interpretativo','Deliberativo'],[
['Deja sola a la persona, con los datos y sin un consejo.',1],['Deja afuera la opinión de alguien que puede decidir.',0],['El médico puede hacerle decir a la persona lo que piensa él.',2],['Lleva más tiempo, y el médico puede imponer sus propios valores.',3]],
['La decisión ya está tomada.','Informa, pero no acompaña.','Ayuda a aclarar valores, y ahí puede influir.','Discute las razones y además recomienda.']);
clas('modelos','El médico actúa como…',['Tutor','Técnico','Consejero','Guía'],[
['En el modelo paternalista',0],['En el informativo',1],['En el interpretativo',2],['En el deliberativo',3]],
['Elige lo que cree mejor.','Da los datos sin opinar.','Ayuda a aclarar qué valora la persona.','Conversa, recomienda y da razones.']);
elige('modelos',[
['¿Qué diferencia al deliberativo del interpretativo?',['El deliberativo además recomienda y explica por qué','El deliberativo decide por la persona cuando hay dudas','El interpretativo no le pregunta nada a la persona'],'Los dos preguntan qué le importa a la persona.'],
['¿Cuándo está bien el modelo paternalista?',['En una urgencia, si la persona no puede decidir','Siempre, porque el médico sabe más que el paciente','Nunca: la persona siempre tiene que decidir sola'],'Cuando se recupera hay que informarle.'],
['¿Cuál es el mejor modelo?',['Depende de la urgencia, de la persona y de la decisión','El informativo, siempre, porque es el que más respeta al paciente','El deliberativo, siempre, porque es el más moderno'],'Lo que hoy se busca es que las decisiones sean compartidas.'],
['¿Por qué el deliberativo no es paternalista si también recomienda?',['Porque discute las razones y la persona puede decir que no','Porque recomienda sin decir por qué y deja la decisión para después','Porque lo usa otro profesional, no el médico'],'En el paternalista la decisión ya está tomada.'],
['¿Quién toma la decisión en el modelo informativo?',['La persona, sola','El médico, solo','Los dos juntos'],'El médico da los datos y se corre.'],
['Para reconocer el modelo en un caso, ¿qué conviene mirar?',['Quién decide, si el médico opina y si preguntó qué le importa a la persona','Cuánto duró la consulta, qué estudios pidió y si la persona salió conforme','Qué especialidad tiene el médico y cuántos años hace que trabaja'],'Con esas tres respuestas alcanza.'],
['Un médico informa en el consultorio y decide solo en la guardia, en una urgencia. ¿Puede ser?',['Sí: un mismo médico puede pasar de un modelo a otro','No: si informa una vez, tiene que informar siempre y en todos los casos','No: cada médico tiene un solo modelo toda la vida'],'En el examen hay que decir también si estuvo bien en cada escena.'],
['¿Quiénes describieron estos cuatro modelos?',['Emanuel y Emanuel','Leavell y Clark','Dahlgren y Whitehead'],'Los ordenaron según quién decide y qué lugar tienen los valores.']]);
clas('prevencion','¿Qué nivel de prevención es?',['Primaria','Secundaria','Terciaria','Cuaternaria','Quinaria'],[
['Vacunar a un bebé',0],['Usar cinturón de seguridad',0],['No empezar a fumar',0],['Hacer un PAP a una mujer sin síntomas',1],['Una mamografía de control',1],['Buscar sangre oculta en materia fecal a los 50 años',1],['Controlar la glucemia de una persona con diabetes',2],['Rehabilitar la mano después de un ACV',2],['No pedir una tomografía que no cambia nada',3],['No dar un antibiótico para un resfrío',3],['Desmentir un rumor sobre una vacuna',4],['Explicar en la radio por qué un remedio «milagroso» no sirve',4],['Darle la antigripal a una persona con diabetes',0,'Se la vacuna contra algo que no tiene. Mirá siempre qué se previene.']],
['Todavía no hay enfermedad: se busca que no aparezca.','La persona no tiene síntomas: se busca encontrarla temprano.','La enfermedad ya está: se trata, se rehabilita y se evitan complicaciones.','Evita el daño de estudios o remedios de más.','Frena información falsa.']);
clas('prevencion','¿Qué resultado es?',['Falso positivo','Falso negativo'],[
['La mamografía dio mal y no había cáncer.',0],['El análisis dio bien, pero la persona tenía la enfermedad.',1],['Dio mal en una persona sana, y le hicieron una biopsia de más.',0],['Dio bien, y meses después aparecieron los síntomas de algo que ya estaba.',1]],
['Da mal en alguien sano: trae miedo y estudios de más.','Da bien en alguien enfermo: retrasa el diagnóstico.']);
clas('prevencion','En un choque de moto, ¿qué momento es?',['Antes','Durante','Después'],[
['El casco abrochado',1],['No tomar alcohol',0],['La ambulancia rápida',2],['Los frenos en buen estado',0],['Los primeros auxilios',2],['Una banquina sin postes',1],['Una calle bien iluminada',0]],
['Evita que el choque ocurra.','Hace que el golpe lastime menos.','Evita que lo que pasó termine peor.']);
clas('prevencion','¿Qué mira?',['La persona','El vehículo','El ambiente'],[
['No tomar alcohol',0],['Los frenos y las luces',1],['Las calles iluminadas',2],['Usar casco',0],['Un auto que no se incendie',1],['Un hospital cerca',2]],
['Depende de quien maneja o viaja.','Depende de la moto o del auto.','Depende de la calle y de los servicios.']);
elige('prevencion',[
['¿Por qué se dice «lesiones no intencionales» y no «accidentes»?',['Porque se pueden prevenir','Porque son más graves que un accidente','Porque alguien las hizo a propósito'],'«Accidente» hace pensar en mala suerte.'],
['¿Qué es un rastreo o tamizaje?',['Un estudio a personas sin síntomas para encontrar una enfermedad temprano','Un control después de una operación para ver si la persona se recuperó bien','Un estudio a una persona con dolor para saber qué enfermedad tiene'],'Es prevención secundaria.'],
['¿Cuándo no conviene hacer un rastreo?',['Cuando tratar antes no cambia el resultado','Cuando la enfermedad es grave y además muy frecuente','Cuando hay una etapa larga sin síntomas'],'Solo se viviría más tiempo sabiendo que se está enfermo.'],
['A Lucía, que está sana, le toman la presión. A su papá hipertenso, también. ¿Qué nivel es cada una?',['Primaria en ella y terciaria en él','Terciaria en ella y primaria en él','Primaria en los dos, porque es la misma'],'Cambia según a quién se le hace, y así se corrigió en 2025. El apunte la cuenta como secundaria cuando se busca hipertensión en alguien sin síntomas.'],
['Una persona sana pide «todos los análisis, por las dudas». ¿Qué prevención hace falta?',['Cuaternaria: explicarle que pueden dar falsos positivos','Terciaria: empezar un tratamiento antes de que aparezca algo','Secundaria: pedirlos todos, así se queda más tranquila'],'Un estudio sin motivo también puede dañar.'],
['¿Qué lesión es más común en un bebé de menos de un año?',['Caídas de la cama y asfixia','Golpes al practicar un deporte','Choques de moto y de auto'],'Barandas, dormir boca arriba y sin almohadas.'],
['¿Qué lesión es más común en mayores de 65 años?',['Las caídas','Las quemaduras','El ahogamiento'],'Ayuda sacar alfombras sueltas, poner luz y barandas en el baño.']]);
clas('vacunas','¿Atenuada o inactivada?',['Atenuada','Inactivada'],[
['Triple viral',0],['Varicela',0],['Fiebre amarilla',0],['BCG',0],['Rotavirus',0],['Hepatitis B',1],['Antitetánica',1],['Antigripal',1],['VPH',1],['Hepatitis A',1],['Tos convulsa',1]],
['Tiene el microbio vivo, debilitado.','Tiene el microbio muerto, una parte o su toxina modificada.']);
clas('vacunas','Está embarazada. ¿Se le puede dar?',['Sí','No'],[
['La antigripal',0],['La triple viral',1],['La triple bacteriana acelular, después de la semana 20',0],['La de la varicela',1],['La de hepatitis B',0]],
['No tiene microbios vivos.','Es de virus vivo: se evita en el embarazo.']);
clas('vacunas','¿Es motivo para postergar una vacuna?',['Sí','No'],[
['Un resfrío',1],['Estar tomando un antibiótico',1],['Haber sido prematuro',1],['Estar dando la teta',1],['Tener las defensas muy bajas, si la vacuna es de virus vivo',0,'Con defensas bajas se evitan las de microbios vivos. Las inactivadas se pueden dar.'],['Un embarazo, si es la triple viral',0,'Es de virus vivo.']],
['Hay riesgo con los microbios vivos.','Si se va sin la vacuna, es una oportunidad perdida.']);
clas('vacunas','¿Qué inmunidad da?',['Activa artificial','Pasiva artificial','Pasiva natural','Activa natural'],[
['La vacuna antitetánica',0],['Una dosis de gammaglobulina',1],['Los anticuerpos que cruzan la placenta',2],['Haber tenido sarampión',3],['Los anticuerpos que recibe el bebé cuando vacunan a la madre',2]],
['La fabrica la persona, después de una vacuna.','La recibe hecha: actúa enseguida y dura poco.','La recibe hecha, de la madre.','La fabrica la persona, después de la enfermedad.']);
elige('vacunas',[
['¿Por qué hay vacunas de varias dosis?',['Porque con cada una la respuesta es más rápida y más alta','Porque el cuerpo gasta la vacuna y hay que reponerla cada tanto','Porque la primera es de prueba, para ver si hay alergia'],'En la segunda hay más IgG, gracias a las células de memoria.'],
['¿Por qué conviene vacunar al hermano de un chico con las defensas bajas?',['Para que no lleve el microbio a la casa','Porque así el chico recibe sus anticuerpos','No conviene: puede contagiarlo con cualquier vacuna'],'Es la idea de la inmunidad de rebaño.'],
['¿La antigripal puede dar gripe?',['No: es inactivada','Sí, siempre un poco','Solo a los mayores'],'Puede coincidir con otro virus o dar un malestar corto.'],
['Hay varicela en un jardín y la maestra embarazada no la tuvo. ¿Qué se hace?',['Se la aleja del contacto y se consulta por gammaglobulina','Nada: la varicela es una enfermedad de chicos y no le va a pasar nada','Se la vacuna ese mismo día contra la varicela'],'La vacuna es de virus vivo, así que no se la puede dar.'],
['Una persona vacunada tuvo la enfermedad, pero leve. ¿Qué quiere decir?',['Que ninguna vacuna protege al 100 %, y suele ser más leve','Que fue la vacuna la que le contagió la enfermedad, aunque más leve','Que esa vacuna no sirve y conviene no dársela a nadie más'],'Por eso también importa cuánta gente se vacuna.'],
['¿Contra qué protege la triple viral?',['Sarampión, rubéola y paperas','Difteria, tétanos y tos convulsa','Gripe, varicela y polio'],'La segunda opción es la triple bacteriana.'],
['¿Qué vacuna se da antes del alta al recién nacido?',['La BCG','La triple viral','La antigripal'],'Y la de hepatitis B, en las primeras 12 horas.'],
['¿Cómo es el calendario nacional de vacunas?',['Gratuito y obligatorio','Gratuito y optativo','Pago y obligatorio'],'Lo dice la Ley 27.491.']]);
clas('economia','¿Qué barrera es?',['Económica','Organizativa','Geográfica','Sociocultural'],[
['Los turnos se dan solo a las 5 de la mañana.',1],['No le alcanza para el colectivo.',0],['El hospital está a 80 kilómetros por un camino de tierra.',2],['No volvió porque la trataron mal.',3],['Habla quechua y nadie la entiende.',3],['Le piden cinco papeles para abrir la ficha.',1],['Si va al médico, pierde el día de trabajo.',0],['No hay colectivo que llegue al barrio.',2],['A una adolescente le da vergüenza preguntar.',3]],
['Es por plata.','Es por cómo funciona el lugar.','Es por la distancia o los caminos.','Es por el idioma, la vergüenza o el trato.']);
clas('economia','¿De qué idea se habla?',['Eficiencia','Equidad','Costo de oportunidad'],[
['Vacunar en la escuela en vez de citar a cada familia',0],['Abrir la salita nueva en el barrio que está peor',1],['Compraron un tomógrafo y por eso no contrataron enfermeras',2],['Lograr lo más posible con lo que hay',0],['Que un bebé tenga la misma chance en cualquier provincia',1],['Lo que se deja de hacer al elegir otra cosa',2],['Cerrar el turno en el que casi no va nadie, para reforzar otro',0]],
['Busca lograr lo más posible con los recursos que hay.','Busca que nadie esté peor por algo injusto y evitable.','Es lo que se deja de hacer al elegir.']);
clas('economia','¿Es equidad horizontal o vertical?',['Horizontal','Vertical'],[
['Dos personas con la misma fractura reciben la misma atención.',0],['El barrio con más mortalidad infantil recibe más pediatras.',1],['Dar más a quien necesita más',1],['Tratar igual a quienes necesitan lo mismo',0]],
['Es tratar igual a quienes necesitan lo mismo.','Es dar más a quien necesita más.']);
clas('economia','¿Acceso potencial o efectivo?',['Potencial','Efectivo'],[
['Hay 12 pediatras cada 10.000 chicos.',0],['El 80 % de los chicos tiene todos sus controles.',1],['La salita existe y está abierta.',0],['La embarazada fue a sus cinco controles.',1],['El hospital compró un ecógrafo.',0]],
['El servicio existe. Todavía no dice si la gente lo usa.','La persona lo usa cuando lo necesita.']);
clas('economia','¿Qué parte del sistema es?',['Pública','Seguridad social','Privada'],[
['Se paga con impuestos y atiende a todos.',0],['Se paga con aportes del sueldo.',1],['Se paga con una cuota mensual que elige cada familia.',2],['PAMI, la de los jubilados',1],['La obra social de un sindicato',1],['Un hospital provincial',0],['Una prepaga',2]],
['La financian los impuestos.','La financian quien trabaja y quien emplea.','La paga cada persona, con una cuota o al atenderse.']);
elige('economia',[
['¿Desigualdad e inequidad son lo mismo?',['No: inequidad es una diferencia injusta y evitable','No: la desigualdad es siempre injusta y la inequidad, a veces','Sí: las dos palabras quieren decir lo mismo'],'Desigualdad es cualquier diferencia.'],
['Un municipio tiene más médicos y menos chicos con sus controles. ¿Qué conclusión es correcta?',['Tiene más acceso potencial, y alguna barrera frena el efectivo','La gente de ese municipio no se quiere atender, y eso no se puede cambiar','Tiene mejor acceso, porque lo que cuenta es cuántos médicos hay'],'Hay que decir qué acceso es mayor y qué barrera explica la diferencia.'],
['¿Por qué se dice que en salud decide la oferta?',['Porque el médico indica qué estudios y remedios hacen falta','Porque las farmacias hacen ofertas y la gente compra de más','Porque cada persona elige el precio que quiere pagar'],'La persona no sabe qué necesita.'],
['¿Cuál baja una barrera organizativa?',['Dar turnos por teléfono','Dar el boleto gratis','Poner una posta en el campo'],'El boleto baja la económica y la posta, la geográfica.'],
['El Estado provee, financia y regula. ¿Cuál es regular?',['Dictar las normas','Atender en un hospital','Pagar los sueldos'],'Atender es proveer. Pagar es financiar.'],
['Una ministra quiere más centros en barrios pobres. Un ministro quiere cerrar los que atienden poco. ¿Qué defiende cada uno?',['Ella, la equidad; él, la eficiencia','Ella, la eficiencia; él, la equidad','Los dos, la equidad'],'Se pueden juntar: abrir donde hay más necesidad y organizarlos para que rindan.'],
['¿Cuál es un ejemplo de equidad en el pago?',['Que cada uno aporte según lo que gana','Que todos paguen exactamente lo mismo','Que nadie pague impuestos'],'La equidad en el acceso es otra: a igual necesidad, igual uso.']]);
clas('sociologia','¿Qué rasgo es?',['Empírica','Teórica','Crítica'],[
['Cuenta los casos y los marca en un mapa.',0],['Pregunta por qué ese barrio no tiene cloacas y otro sí.',2],['Usa el concepto de desigualdad para explicar los datos.',1],['Entrevista a las familias.',0],['Muestra que algo que parece natural podría ser de otra manera.',2],['Relaciona los datos con la idea de condiciones de vida.',1]],
['Usa datos.','Usa conceptos para explicar los datos.','Desarma lo que parece natural.']);
clas('sociologia','¿Racionalización o medicalización?',['Racionalización','Medicalización'],[
['El parto pasó de la casa al hospital.',1],['La vida se organiza con cálculo, reglas y ciencia en lugar de la tradición.',0],['La tristeza después de una pérdida se trata con una pastilla.',1],['El trabajo se ordena por horarios y reglamentos.',0],['Envejecer pasa a ser algo que hay que tratar.',1],['Las decisiones se toman con estadísticas y no por costumbre.',0]],
['La vida se organiza con cálculo, reglas y ciencia.','Una parte de la vida pasa a ser asunto médico.']);
clas('sociologia','¿Cómo lo explica?',['Por la conducta','Por las condiciones'],[
['«Se enferman porque son sucios».',0],['«No tienen agua para lavarse las manos».',1],['«Come mal porque quiere».',0],['«En el barrio no hay dónde comprar verdura fresca».',1],['«Trabaja con fiebre porque, si falta, no cobra».',1],['«No se cuida».',0]],
['Mira solo lo que hace la persona. El riesgo es culpar a la víctima.','Mira cómo vive, y eso se puede cambiar.']);
clas('sociologia','¿De qué época es?',['Antes de la agricultura','Agricultura y ciudades','Industria, desde 1780','Hoy'],[
['Grupos chicos que se mueven, con hambre y heridas',0],['Mucha gente junta con animales, y epidemias de peste y viruela',1],['Fábricas y hacinamiento, con cólera y tuberculosis',2],['Vida más larga y menos movimiento, con diabetes y enfermedades del corazón',3]],
['Se vivía de la caza y la recolección.','Al vivir juntos y con animales aparecen las grandes epidemias.','Las ciudades crecieron rápido y sin agua segura.','Pesan más las enfermedades que duran años.']);
elige('sociologia',[
['¿Qué es desnaturalizar?',['Mostrar que algo podría ser de otra manera','Demostrar que algo pasa siempre, por naturaleza','Quejarse de cómo funciona la sociedad'],'Es el rasgo crítico de la sociología.'],
['En un barrio sin agua hay más diarrea. ¿Qué diría la sociología?',['Que tiene una historia y se puede explicar','Que es mala suerte y le puede tocar a cualquiera','Que es culpa de cada familia'],'Mira lo que hay de social en lo que parece personal.'],
['¿Cuál es el riesgo de explicar todo por la conducta?',['Culpar a la víctima','Olvidar que la persona también decide','Gastar de más'],'El riesgo de mirar solo las condiciones es el otro: olvidar que la persona también decide.'],
['¿Qué mostró la pandemia, mirada desde la sociología?',['Que el virus era el mismo y el riesgo no','Que todas las personas tenían el mismo riesgo','Que las condiciones de vida no importan'],'No se podía aislar quien vivía hacinado o trabajaba por día.'],
['¿La medicalización es siempre mala?',['No: el problema es tratar como enfermedad lo que no lo es','Sí: la medicina no tendría que meterse en la vida de la gente','No: cuantas más cosas atienda la medicina, mejor'],'Que el parto tenga atención médica salva vidas.'],
['¿Qué respuesta suma más sobre un barrio sin agua?',['Unir la falta de agua con cómo enferma y decir por qué es desigual','Describir cómo es el barrio, con sus calles, sus casas y su historia','Pedir que las familias se laven más las manos'],'Describir no alcanza: hay que explicar el camino hasta la enfermedad.'],
['¿Qué tienen en común la racionalización y la medicalización?',['Le dan a la medicina poder para decir qué es estar sano','Las dos dicen que enfermarse es cosa del destino de cada persona','Le sacan poder a la medicina y se lo dan a la religión'],'La ciencia ocupa un lugar que antes tenían la tradición y la religión.']]);
clas('costos','¿Qué tipo de costo es?',['Directo sanitario','Directo no sanitario','Indirecto','Intangible'],[
['La consulta con el traumatólogo',0],['Los calmantes',0],['La cirugía',0],['El remís hasta el hospital',1],['Las barandas que pusieron en el baño',1],['Las horas de cuidado de la hija',1,'En el apunte cuentan acá, aunque nadie las pague.'],['Los tres meses sin trabajar',2],['La jubilación antes de tiempo',2],['El dolor de todas las noches',3],['El miedo a otra caída',3]],
['Es lo que se usa para atender.','Es lo que hay que gastar alrededor de la atención.','Es lo que se deja de ganar o producir.','No tiene precio, pero hay que nombrarlo.']);
clas('costos','¿Con qué evaluación se hace?',['Minimización de costos','Costo efectividad','Costo utilidad','Costo beneficio'],[
['Comparar dos marcas del mismo remedio, que dan el mismo resultado',0],['Cuántos pesos cuesta cada infarto evitado',1],['Cuántos pesos cuesta cada año vivido con buena salud',2],['Cuánta plata vuelve por cada peso puesto',3],['Usa años de vida ajustados por calidad.',2],['Pasa todo a dinero, también el resultado.',3]],
['El resultado es el mismo: gana el más barato.','El resultado es una medida de salud.','El resultado son años de vida con calidad.','El resultado también se mide en dinero.']);
clas('costos','¿Desde qué perspectiva se mira?',['Social','Hospital','Familia','Quien emplea'],[
['Se cuentan todos los costos, los pague quien los pague.',0],['Se cuenta lo que se gasta en atender durante la internación.',1],['Se cuenta el remís, los pañales y lo que se dejó de ganar en la casa.',2],['Se cuentan los días que faltó y el reemplazo.',3]],
['Es la que más costos cuenta.','Solo le importa lo que gasta en atender.','Cuenta lo que paga y lo que deja de ganar.','Cuenta la ausencia y quién la cubre.']);
clas('costos','¿Se suma por prevalencia o por incidencia?',['Por prevalencia','Por incidencia'],[
['Lo que cuestan todos los casos que hay este año',0],['Lo que va a costar cada caso nuevo durante toda la vida',1],['Sirve para armar el presupuesto del año.',0],['Sirve para saber cuánto se ahorra al prevenir un caso.',1]],
['Es una foto del año, con casos viejos y nuevos.','Sigue a cada caso nuevo en el tiempo.']);
elige('costos',[
['Una hija cuida gratis a su mamá. ¿Es un costo?',['Sí, para la familia y para la sociedad','No, porque nadie le paga por hacerlo','Solo si deja de cuidarla y contrata a alguien'],'Que nadie lo pague no quiere decir que no cueste.'],
['¿Desde qué perspectiva se cuentan más costos?',['Desde la social','Desde la obra social','Desde el hospital'],'Cuenta todos, los pague quien los pague.'],
['La persona consigue un trabajo registrado y ahora tiene obra social. ¿Qué cambia?',['Quién paga','Los costos intangibles','El costo desaparece'],'El costo existe igual, y el dolor no cambia.'],
['¿Qué se hace con los costos intangibles?',['Se nombran, aunque no se puedan pasar a pesos','No se cuentan, porque no se pueden pasar a pesos','Se suman a los directos'],'Dolor, miedo y tristeza también son parte de la carga.'],
['Un carpintero sin obra social se fractura y no trabaja tres meses. ¿Qué costo es lo que no ganó?',['Indirecto','Directo sanitario','Intangible'],'Con un trabajo registrado tendría licencia paga, y pasaría a quien lo emplea o a la aseguradora.'],
['¿Cuál es la diferencia entre el remís y el sueldo perdido?',['El remís es un gasto; el sueldo, algo que se dejó de ganar','El remís es un costo sanitario; el sueldo, un costo intangible','Ninguna: los dos son costos indirectos'],'Uno es directo no sanitario y el otro, indirecto.']]);
clas('antropologia','¿De qué habla?',['Enfermedad (disease)','Padecer (illness)','Malestar social (sickness)'],[
['«Glucemia de 240», anota el médico.',0],['«Tengo miedo de quedar ciega como mi mamá».',1],['En la fábrica no la contratan porque tiene diabetes.',2],['La radiografía muestra una fractura.',0],['«Siento un nudo en el estómago desde que me quedé sin trabajo».',1],['La gente se cambia de asiento cuando sabe que tiene VIH.',2]],
['Es lo que ve el médico.','Es lo que vive y siente la persona.','Es lo que hace la sociedad con quien está enfermo.']);
clas('antropologia','¿Cómo mira al otro?',['Diferente','Diverso','Desigual'],[
['«Están atrasados. Ya van a aprender a hacerlo bien».',0],['«Cada cultura tiene su manera de curar, y vale en sus términos».',1],['«Los explotan en la quinta, y se organizan para reclamar».',2],['Pone la propia cultura arriba de las demás.',0],['Muestra la dominación, y también cómo resiste la gente.',2],['Es la mirada del relativismo cultural.',1],['Es la mirada del evolucionismo.',0]],
['Lo ve atrasado: es el evolucionismo.','Lo ve al lado, cada uno con su mundo.','Ve una relación de dominación y una resistencia.']);
clas('antropologia','¿Qué enfoque es?',['Funcionalista','Cognitivo','Interpretativo','Crítico'],[
['Conocer las costumbres para que el programa se acepte',0],['Comparar cómo clasifica las enfermedades cada grupo',1],['Entender qué significa parir para esas mujeres',2],['Preguntar por qué la partera no cobra ni decide',3],['Preguntar quién gana y quién pierde',3],['Escuchar el modelo explicativo de la partera y el del médico',2]],
['Le interesa que el programa funcione y se acepte.','Le interesa cómo nombran y ordenan las enfermedades.','Le interesa el significado para cada uno.','Le interesa quién tiene el poder.']);
clas('antropologia','¿Etnocentrismo o relativismo cultural?',['Etnocentrismo','Relativismo cultural'],[
['«Eso allá será así. Acá se hace bien».',0],['Preguntar qué significa para la familia antes de opinar',1],['Juzgar a los demás con la vara propia',0],['Tratar de entender a los demás desde su propia cultura',1]],
['Pone la propia cultura como medida de las otras.','Trata de entender a cada cultura desde adentro.']);
elige('antropologia',[
['Una madre le baja la fiebre al hijo con paños antes de ir a la guardia. ¿Qué es?',['Autoatención','Un error que hay que retar','Etnocentrismo'],'Es la forma de atención más usada.'],
['¿Autoatención y automedicarse son lo mismo?',['No: también es descansar, comer distinto o pedirle consejo a alguien','No: la autoatención la indica el médico y la persona la cumple en su casa','Sí: las dos quieren decir tomar remedios sin receta'],'Es todo lo que la gente hace por su cuenta, antes y además de consultar.'],
['La endoscopía sale normal y la persona dice que tiene el estómago cerrado de los nervios. ¿Qué hay?',['Padecer, sin una enfermedad que el médico pueda mostrar','Una enfermedad que el médico no le quiere decir, sin padecer','Nada: si el estudio salió bien, lo está inventando'],'El sufrimiento es real igual.'],
['¿Qué es el modelo explicativo?',['Lo que cada uno piensa que tiene, por qué le pasó y qué lo cura','El folleto del hospital con las causas y el tratamiento de una enfermedad','El dibujo que hace el médico para explicar una enfermedad'],'Lo tienen la persona y también el médico.'],
['Las familias dejan una ofrenda en la salita aunque se lo prohíban. ¿Cómo se lee?',['Como resistencia','Como ignorancia','Como un trámite'],'Sostienen su cultura frente a una institución que decide por ellas.'],
['¿Qué es una etnografía?',['Pasar tiempo en el lugar, observar, conversar y escribir','Juntar estudios de otros lugares y compararlos desde la oficina','Llamar por teléfono a mil personas y sacar porcentajes'],'Busca el punto de vista de la gente.'],
['En el otro «desigual», ¿qué falta si solo decís que hay pobreza?',['La relación de dominación y cómo resiste la gente','El nombre del barrio y cuántas personas viven ahí','Nada: con decir eso ya está completa la respuesta'],'Es el error más común en esa respuesta.']]);
clas('bioetica','¿Qué raíz de la bioética es?',['Catástrofe ecológica','Revolución biológica','Medicalización de la vida'],[
['La técnica puede arruinar el planeta.',0],['Se pueden cambiar los genes de un embrión.',1],['Un duelo se trata con pastillas desde la primera semana.',2],['¿Qué les debemos a quienes vienen después?',0],['El Proyecto Genoma Humano',1],['Cada malestar pide un remedio.',2]],
['Pregunta qué les debemos a quienes vienen después.','Pregunta si todo lo posible se debe hacer.','Pregunta qué es enfermedad y qué es vivir.']);
clas('bioetica','¿Qué figura es?',['Prometeo','Triptólemo','Pigmalión'],[
['Un marcapasos',0],['Una semilla modificada',1],['Cambiar los genes de un embrión',2],['Transforma las cosas.',0],['Transforma la naturaleza.',1],['Transforma al ser humano.',2],['Un respirador',0]],
['Robó el fuego: fabrica artefactos.','Enseñó a sembrar: cultiva y selecciona.','Se enamoró de su estatua: lo que se fabrica es a nosotros mismos.']);
clas('bioetica','¿Qué principio es?',['Beneficencia','No maleficencia','Autonomía','Justicia'],[
['Respetar que rechace una transfusión',2],['No operar, porque el riesgo es mayor que la ayuda',1],['Decidir a quién le toca la única cama que queda',3],['Ofrecerle el tratamiento que más la puede ayudar',0],['Pedir el consentimiento informado',2],['Repartir las vacunas empezando por quienes más riesgo tienen',3]],
['Pide hacer el bien.','Pide no dañar.','Pide respetar lo que la persona decide.','Pide repartir bien.']);
clas('bioetica','¿Qué modelo es?',['Orgánico','Multidimensional'],[
['«Le duele la espalda: tome este calmante».',0],['«¿Desde cuándo le duele? ¿Qué cambió en su vida?».',1],['Busca la lesión y la tapa.',0],['Pregunta qué siente, qué piensa y en qué momento de su vida está.',1]],
['Mira solo la lesión.','Mira lo físico, lo emocional, lo que piensa y con quién vive.']);
elige('bioetica',[
['Una mujer llora desde que murió su marido, hace un mes. Pide pastillas. ¿Qué conviene?',['Escucharla, explicarle que un duelo no es una enfermedad y volver a verla','Decirle que se distraiga, que ya se le va a pasar y que no hace falta que vuelva','Recetarle un antidepresivo ese mismo día, así no sigue sufriendo'],'Si aparece una depresión, se la trata.'],
['¿Qué es la sociedad terapéutica?',['Una en la que cada malestar pide un remedio','Una en la que nadie se enferma, gracias a la medicina','Una con muchos hospitales y muchos médicos'],'Es una consecuencia de la medicalización.'],
['Decir que se recetan demasiados remedios es la mitad de la respuesta. ¿Qué falta?',['Qué quiere decir ese síntoma en la vida de la persona','Cuánto cuestan esos remedios y quién los tiene que pagar','Qué nombre y qué dosis tiene cada remedio'],'Lo que suma puntos es lo simbólico, y escucharla.'],
['¿Quién hizo conocida la palabra bioética?',['Van Rensselaer Potter','Ezekiel y Linda Emanuel','John Snow'],'La pensó en 1970 como un puente entre las ciencias y los valores.'],
['Un adulto que entiende lo que pasa rechaza un tratamiento. ¿Qué se hace?',['Se respeta su decisión, aunque no nos guste','Se le pide permiso a un hijo o a la pareja para tratarlo','Se lo trata igual, porque es por su bien'],'Es un sujeto moral autónomo.'],
['¿Cuál es un ejemplo de medicalización?',['Un sedante para quien no duerme por las deudas','Insulina para quien tiene diabetes tipo 1 desde chico','Un yeso para quien se fracturó una pierna'],'Se trata como problema médico algo de la vida.']]);
clas('equipo','¿Qué parte de la organización es?',['Ápice estratégico','Línea media','Núcleo operativo','Tecnoestructura','Staff de apoyo'],[
['La Secretaría de Salud, que dirige todas las salitas',0],['La jefa de una salita, que une a la Secretaría con el equipo',1],['El enfermero que vacuna',2],['La psicóloga que atiende',2],['Quien da los turnos',2,'En la respuesta oficial de 2026 la contaron acá, porque su tarea es parte de la atención.'],['El comité que escribe los protocolos',3],['La auditoría, que controla cómo se trabaja',3],['Quienes limpian',4],['Quien arregla la heladera de las vacunas',4],['La oficina de compras',4]],
['Dirige y responde por todo.','Une a quien dirige con quienes atienden.','Hace el trabajo principal.','Fija cómo se trabaja: normas y controles.','Sostiene el lugar, sin atender.']);
clas('equipo','¿Multi, inter o transdisciplina?',['Multidisciplina','Interdisciplina','Transdisciplina'],[
['Tres informes sobre el mismo chico que nadie junta',0],['Una reunión de la que sale un solo plan',1],['Una forma de trabajar que ya no es de ninguna profesión',2],['Cada profesional atiende por su lado y no se cruzan.',0],['Deciden juntos los objetivos y se reparten las tareas.',1],['Se borran los límites entre las profesiones.',2]],
['Están juntas, pero cada una por su lado.','Construyen algo en común.','Se borran los límites.']);
clas('equipo','¿Qué forma de organizarse es?',['Simple','Burocracia maquinal','Burocracia profesional','Divisional','Adhocracia'],[
['Un kiosco donde la dueña mira y ordena',0],['Una fábrica con pasos fijos para cada tarea',1],['Un hospital, donde cada profesional decide en su consulta',2],['Una cadena de farmacias que le pide resultados a cada sede',3],['Un equipo que diseña algo nuevo y se va ajustando',4]],
['Se coordina con el jefe, que mira y ordena.','Se coordina con pasos fijos.','Se coordina porque todos se formaron parecido.','Se coordina con los resultados que se le piden a cada sede.','Se coordina ajustándose entre todos.']);
clas('equipo','¿Cómo es la comunicación?',['Lineal','De ida y vuelta'],[
['Dejó un papel pegado en la puerta.',0],['Llamó, y del otro lado le repitieron lo que había que hacer.',1],['Mandó un audio al grupo y no miró si lo escucharon.',0],['Lo contó en la reunión y preguntó si había dudas.',1]],
['Termina al mandar el mensaje: nadie sabe si llegó.','Alguien confirma que lo recibió y lo entendió.']);
elige('equipo',[
['¿Por qué un hospital es una burocracia profesional?',['Porque cada profesional decide según la persona que tiene adelante','Porque el jefe le dice a cada uno qué tiene que hacer, paso por paso','Porque tiene muchos papeles y para todo hay que hacer un trámite'],'Se coordinan porque se formaron parecido.'],
['Un jefe dice «encargate del informe» y se va. ¿Delegó bien?',['No: faltan la explicación, los medios y una fecha para revisarlo','Sí: ya pasó la tarea, y el resto corre por cuenta de quien la recibió','No: un jefe no tiene que delegar nunca, porque es el responsable'],'Quien delega sigue siendo responsable.'],
['¿Qué diferencia a un equipo de un grupo?',['Comparte un objetivo, se complementa y se coordina','Tiene más personas y todas trabajan en el mismo lugar','Tiene un jefe que decide todo'],'Un grupo son personas juntas.'],
['¿Qué es la complementariedad?',['Cada uno aporta lo que el otro no sabe hacer','Todos saben hacer lo mismo y se reparten el trabajo','Uno reemplaza al que falta'],'Y los dos lo reconocen.'],
['¿Quién describió las cinco partes de una organización?',['Mintzberg','Van Rensselaer Potter','Merhy'],'Alrededor de las cinco está la cultura.'],
['¿Qué es la cultura de una organización?',['Lo que todos dan por hecho sin decirlo','El reglamento escrito que firma cada uno al entrar','Los cursos y las fiestas que se hacen en el año'],'Por ejemplo: «acá siempre se atiende a todos».'],
['En una salita hay un conflicto. ¿Qué es lo más razonable?',['Es esperable: lo que hay que evitar es enterarse tarde','Hay que cambiar a alguien de lugar antes de que el resto se entere','Es la prueba de que esas personas no forman un equipo'],'Los conflictos aparecen en cualquier equipo.']]);
clas('familia','¿Qué tipo de familia es?',['Nuclear','Extensa','Ampliada'],[
['Una pareja con dos hijos',0],['Una mujer con su hija y su nieta',1,'Hay tres generaciones de la misma rama.'],['Un padre solo con su hijo',0,'Una sola persona con hijos también es nuclear.'],['Una pareja, un bebé de los dos y dos hijos que ella tuvo con otra pareja',0,'Es nuclear reconstituida.'],['Una pareja con sus hijos y una amiga que vive con ellos',2],['Una pareja, sus hijos y los padres de él',1],['Una pareja con su hija y un primo',2],['Dos hermanos que viven juntos, sin sus padres',0,'Solo hermanos también es nuclear.']],
['Es una pareja con o sin hijos, o una sola persona con hijos.','Hay varias generaciones de la misma rama.','Se suman otros parientes o amigos.']);
cuenta('familia',r=>{const n=r.de([2,3,4,5,6,7,8,9]);return{c:`En la casa viven ${n} personas.`,p:'¿De qué tamaño es la familia?',o:['Pequeña','Mediana','Grande'],r:n<4?0:n<7?1:2,e:'Pequeña son 2 o 3; mediana, de 4 a 6; grande, 7 o más.'}},1);
clas('familia','¿En qué etapa está?',['Formación','Extensión','Contracción','Disolución'],[
['Se casaron hace un año y no tienen hijos.',0],['Tienen un bebé de 2 meses, que es el primero.',1],['Tienen tres hijos en la escuela, que viven con ellos.',1],['La hija mayor se fue a vivir sola.',2],['Los hijos ya viven por su cuenta y la pareja quedó en la casa.',2],['Él murió y ella vive sola.',3]],
['Va desde que la pareja se une hasta el primer hijo.','Va hasta que uno de los hijos se va a vivir por su cuenta.','Va hasta que muere uno de los dos.','Va desde que muere uno de los dos hasta que muere el otro.']);
clas('familia','¿Qué crisis es?',['Normativa','Paranormativa'],[
['Nació el primer hijo.',0],['Lo despidieron del trabajo.',1],['La hija empieza la escuela.',0],['El padre se jubila.',0],['A la madre le encuentran un cáncer.',1],['La pareja se separa.',1],['El hijo mayor entra en la adolescencia.',0]],
['Es algo esperable de la etapa.','Es algo que no se esperaba.']);
elige('familia',[
['En el genograma, ¿cómo se muestra quiénes viven juntos?',['Con una línea alrededor','Con un color distinto para cada casa','No se muestra'],'Es uno de los dos olvidos más frecuentes.'],
['¿En qué orden van los hijos?',['De mayor a menor, desde la izquierda','De menor a mayor, desde la izquierda','Primero los varones y después las mujeres'],'El padre va a la izquierda de la madre.'],
['¿Cuántas frases tiene el FF-SIL y cuántas preguntas el APGAR familiar?',['14 y 5','5 y 14','10 y 10'],'Los dos sirven para saber cómo funciona la familia.'],
['¿Dónde va la edad en el genograma?',['Adentro del símbolo','Al lado del nombre del médico','No va'],'La enfermedad va afuera.'],
['Nació un bebé y ese mes despidieron al padre. ¿Qué crisis hay?',['Una normativa y una paranormativa','Dos paranormativas, porque fueron juntas','Dos normativas'],'Puede haber dos a la vez.'],
['¿Cuáles son las tres funciones de una familia?',['Afectiva, económica y educativa','Formación, extensión y contracción','Nuclear, extensa y ampliada'],'Las otras son etapas y tipos de familia.'],
['En el genograma, ¿con qué se dibuja a una mujer?',['Con un círculo','Con un cuadrado','Con un triángulo'],'El cuadrado es para el varón.']]);
clas('ampliada','¿Qué tecnología es?',['Dura','Semiblanda','Blanda'],[
['El tensiómetro',0],['Escuchar a la madre',2],['La guía de asma',1],['La insulina',0],['El calendario de vacunas',1],['Armar un vínculo de confianza',2],['Una radiografía',0],['Un protocolo impreso',1,'Vale por el saber que organiza, no por el papel.'],['Recibir a alguien por su nombre',2]],
['Son cosas: aparatos, remedios, edificios.','Es un saber organizado.','Es lo que pasa entre dos personas.']);
clas('ampliada','¿Qué momento del proyecto terapéutico singular es?',['Diagnóstico','Objetivos','Quién hace qué','Revisión'],[
['Ver riesgos, vínculos, deseos y recursos',0],['«En un mes, tomar el remedio todos los días»',1],['«Enfermería arma el horario y ella camina con una vecina»',2],['A los 30 días se juntan, miran cómo anduvo y corrigen.',3],['Averiguar que trabaja de noche y se saltea el remedio',0],['«En seis meses, caminar tres veces por semana»',1]],
['Se conoce a la persona, además de la enfermedad.','Son pocos y posibles, a corto y a largo plazo.','Cada tarea tiene un nombre.','Se mira juntos y puede cambiar todo lo anterior.']);
clas('ampliada','¿Qué base falta?',['Interdisciplina','Vínculo','Autonomía','Plan singular'],[
['A todas les dan la misma hoja con la misma dieta.',3],['Cada vez la atiende alguien distinto y no sabe a quién volver.',1],['Hace todo lo que le dicen, pero no puede decidir nada.',2],['La mira una sola profesión, aunque el problema tiene muchos lados.',0]],
['Hacen falta varias miradas sobre la misma persona.','Hace falta confianza y saber a quién volver.','Al final la persona tiene que poder decidir más que al principio.','Tiene que estar hecho para ella y no servirle igual a otra.']);
elige('ampliada',[
['¿Qué le suma la clínica ampliada a la enfermedad?',['La vida de la persona','Más estudios para cada persona','Una segunda opinión médica'],'La propuso en Brasil Gastão Wagner de Sousa Campos.'],
['Sale del hospital y nadie le avisa a la salita. ¿Qué se cortó?',['La línea de cuidado','La burocracia profesional','La tecnología dura'],'Es el camino por el sistema sin empezar de cero en cada puerta.'],
['¿Qué critica Merhy?',['Que los aparatos y los papeles ocupen toda la consulta','Que en los hospitales haya aparatos, remedios y edificios','Que se escuche demasiado a la persona y se tarde más'],'Las tres tecnologías hacen falta.'],
['¿Cómo se sabe si el proyecto terapéutico singular funcionó?',['Se miran los objetivos que acordaron y si la persona maneja mejor su vida','Se miran solamente los análisis: si dan bien, funcionó, aunque nada haya cambiado','Se le pregunta al médico si está conforme con lo que hizo la persona'],'Los análisis suman, pero no alcanzan.'],
['¿Cómo tienen que ser los objetivos?',['Pocos y acordados con la persona','Los mismos que fija la guía para todos','Muchos, para no olvidarse de nada'],'Sin su participación no es un proyecto singular.'],
['¿Dónde ocurre el cuidado?',['Donde se cruzan el saber técnico y el saber de la persona','En la receta, que la persona tiene que cumplir como se la dieron','En el hospital, donde están los aparatos y los especialistas'],'Si uno ocupa todo el lugar, el tratamiento se abandona.']]);
clas('genero','¿De qué se habla?',['Sexo asignado','Género','Identidad de género','Expresión','Orientación'],[
['Lo que anotaron cuando nació',0],['Que se espere que las mujeres cuiden a los demás',1],['Cómo se siente y se vive a sí misma',2],['Cómo se viste y cómo lleva el pelo',3],['Quién le atrae',4],['Que a un varón le enseñen a no llorar',1],['Lo anotaron como mujer y es varón',2],['«Es una nena», dijeron en el parto',0],['Le atraen las mujeres',4]],
['Es lo que se anota al nacer, según el cuerpo.','Es lo que cada sociedad espera de cada uno.','Es cómo se vive y se siente cada persona.','Es cómo se muestra.','Es quién le atrae. No depende de la identidad.']);
clas('genero','¿Qué desigualdad señala?',['División sexual del trabajo','Techo de cristal','Fronteras de cristal','Feminización','Interseccionalidad'],[
['A ellos les toca lo que se paga y a ellas, la casa y el cuidado.',0],['Hay muchas médicas y casi ninguna es jefa.',1],['Rechaza un trabajo en otra ciudad para no dejar a su familia.',2],['En medicina, más de 6 de cada 10 estudiantes son mujeres.',3],['Es mujer, pobre y migrante, y las tres cosas pesan juntas.',4]],
['Reparte quién trabaja afuera y quién cuida.','Es un límite que no está escrito y frena en los cargos altos.','Es tener que elegir entre la familia y un trabajo en otro lugar.','La profesión pasa a tener mayoría de mujeres.','El género se cruza con la clase, la edad o el origen.']);
clas('genero','¿Cierra o abre la consulta?',['La cierra','La abre'],[
['«¿Tenés novio?»',0,'Da por hecho a quién le atrae.'],['«¿Estás en pareja con alguien?»',1,'No da nada por hecho.'],['Llamar en voz alta con el nombre del DNI a una persona trans',0,'La ley pide usar el nombre que la persona elige.'],['Preguntar cómo quiere que la llamen',1,'Es el trato digno que pide la ley.'],['Ofrecerle el PAP a un varón trans que tiene cuello de útero',1,'El control depende del cuerpo, no del DNI.'],['Preguntarle por su cuerpo cuando vino por una gripe',0,'Hay que atender lo que trajo.']]);
clas('genero','¿Cis o trans?',['Cis','Trans'],[
['La anotaron como mujer y es mujer.',0],['Lo anotaron como mujer y es varón.',1],['La anotaron como varón y es mujer.',1],['Lo anotaron como varón y es varón.',0]],
['La identidad coincide con el sexo asignado.','La identidad no coincide con el sexo asignado.']);
elige('genero',[
['Elías es un varón trans y le atraen los varones. ¿Cuál es su orientación?',['Homosexual','Heterosexual','No se puede saber'],'Es un varón al que le atraen los varones.'],
['¿Qué pide la ley 26.743 para cambiar el DNI?',['La decisión de la persona, sin operación ni informe','Un informe psicológico y un año de tratamiento hormonal','Una operación y el permiso de un juez'],'Tampoco pide hormonas.'],
['La ficha solo acepta el nombre del DNI. ¿Qué se hace?',['Se anotan iniciales, apellido, fecha y número, y se agrega el nombre elegido','Se le pide que cambie el DNI y que vuelva cuando lo tenga, así no hay errores','Se la llama por el nombre del DNI, porque el sistema no deja poner otro'],'Y se la llama por el nombre que pidió.'],
['¿Por qué el género es un determinante de la salud?',['Porque lo que se espera de cada uno cambia los riesgos y cuándo consulta','Porque el DNI decide qué enfermedades puede tener cada persona en su vida','Porque está en los genes y por eso no se puede cambiar'],'También cambia cómo atienden a cada persona.'],
['«Los varones aguantan». ¿Qué provoca?',['Que consulten tarde','Que se enfermen menos','Que se cuiden más'],'También se accidentan más.'],
['Que alguien sea trans, ¿dice quién le atrae?',['No: son dos cosas distintas','Sí: va siempre junto con la identidad','Solo a veces'],'Mezclar identidad con orientación es el error más común.']]);
window.CORTOS={ronda,C};
})();
