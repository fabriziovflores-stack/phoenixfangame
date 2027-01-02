from lib import *
C=('Capitán',)
# ---------- III. Cabina ----------
CAB=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"Cabina del A82", escena:{fondo:CABINA}}
1169:entusiasmada,musica=investigacion 1171
@alias=x 1173
@alias=audifonos 1175* 1177 1179:alza 1181 1183:entusiasmo 1185:incredula 1187:entusiasmo 1189 1191:alza 1193-1197 1195* 1199:inspirada 1201:cabizbajo
1203 1205:nervioso 1207 1209:suplica 1211 1213:nervioso 1215:cabizbajo 1217:presumido 1219:normal 1221:presumido
''')
CABI=dict(fondo='CABINA',quien='hertz',gesto='firme',musica='investigacion',hablar=[
 ('h_reaper','Weasley Reaper',None,L('1225-1247 1227:presumido 1231:entusiasmo 1233:sorprendida 1235:entusiasmo 1237:firme 1241:firme,sfx=clic 1245:entusiasmo 1247:presumido')),
 ('h_vuelo','Lo que pasó en el vuelo',None,L('''
1251-1279 1253:firme 1257:nervioso 1259:sospecha 1261:nervioso 1263:nervioso 1265:normal 1267:nervioso 1271:suplica,sfx=golpe 1277:nervioso 1279* 1281:presumido 1283:atenta 1285:nervioso
1287-1311 1289:firme 1291:cabizbajo 1295:entusiasmo 1297:nervioso 1301:nervioso 1303* 1305:suplica 1309:firme 1311:cabizbajo,musica=null,sfx=badum,velocidad=normal
1315:preocupada,espera=1200 1317:nervioso 1319 1321:suplica,musica=investigacion 1323-1325
'''.replace('1315:preocupada','1315:tension'))),
 ('h_codigo','El código secreto','h_vuelo',L('1331-1365 1331:firme 1335:firme 1339:alza 1341:entusiasmada,sfx=golpe 1345:alza 1347:complice 1349:nervioso 1353:firme 1357:presumido 1359:entusiasmo 1361:inspirada 1365:firme,prueba=libreta 1370')),
 ('h_favor','Un favor','h_codigo',L('1376-1404 1376:suplica 1378:orgullosa 1380:suplica 1382:normal 1384:cabizbajo 1386*sfx=lapiz 1388:dibujando 1390:nervioso 1392:firme 1394:normal 1396:entusiasmo 1398* 1400:firme 1402 1404:presumido,prueba=pilas 1409')),
 ('h_adios','Despedirse',['h_reaper','h_vuelo','h_codigo','h_favor'],L('1459-1469 1459:firme 1463:presumido 1467:firme 1469:cabizbajo 1471*'),'fin')],
 presentar=[('credencial',None,L('1413*sfx=clac 1415:alza 1417 1419:firme 1421 1423:entusiasmo 1425 1427*sfx=clac 1429')),
  ('tarjeta',None,L('1433:entusiasmo 1435:firme 1437:entusiasmo')),('nota',None,L('1441:presumido'))],
 nada=L('1445-1453 1445:firme 1449:firme 1453:presumido'))
CAB2=L('''
{seva:true}
{aparece:"remi", gesto:"normal"}
''')
EXA=dict(punto='Examinar la cabina',fondo='CABINA',quien='remi',gesto='normal',musica='investigacion',examinar=[
 ('diario1','area:[24,0,16,20]',L('''
1477-1483 1477:entusiasmada 1481:pensativa 1485:impaciente 1487 1489:entusiasmada,sfx=revelacion 1491 1493:entusiasmada 1495 1497:decepcionada 1499-1503 1505:normal 1507 1509:pensativa 1511:senalando 1513 1515:pensativa 1517 1519:normal 1521 1523:burlona 1525:prueba=diario 1527:impaciente
'''.replace('1477-1483','1477-1485'))+[Raw('''{opciones:[
      {texto:"Girar la primera hoja y levantar el doblez", lineas:[
        {marca:"rutaA"},
'''+blk(L('1534:sfx=paginas 1536:incredula 1538 1540:normal 1542'),8)+''']},
      {texto:"Cerrar el diario", lineas:[
        {marca:"rutaB"},
'''+blk(L('1550 1552:inspirada 1554 1556:entusiasmada'),8)+''']}]}''')],L('1509:pensativa 1513 1515:pensativa 1517 1519:normal')),
 ('hervidor','area:[86,70,13,10]',L('1564-1576 1564:sorprendida 1568:incredula 1572:sospecha'.replace('1568:incredula','1568:normal').replace('1572:sospecha','1572:pensativa'))),
 ('servicio','areas:[[60,22,8.5,38],[68.5,25,4,16]]',L('1580*sfx=puerta 1582:entusiasmada 1584 1586:orgullosa 1588*sfx=timbre 1590-1606 1600:pensativa 1608*sfx=clac 1610:burlona,prueba=plano',voz=C)),
 ('asientos','area:[7,38,43,44]',L('1617-1629 1617:entusiasmada 1621:normal 1623:normal 1627:pensativa 1629:prueba=carta 1634*sfx=golpe')),
 ('estuche1','area:[4,82,46,18]',L('''
1638 1640:decepcionada 1642* 1644 1646:normal 1648 1650:normal 1652*sfx=lapiz,prueba=estuche 1657*
1659:sorprendida 1661 1663:decepcionada 1665 1667:decepcionada 1669 1671:normal 1673 1675:orgullosa 1677 1679:normal 1681* 1683:enfadada 1685 1687:senalando 1689 1691:pensativa 1693 1695* 1697
A Un agente les despeja el paso hasta el umbral de la bodega. Cross deja la chaqueta en el D3.
{toma:{img:"negro", sale:500, sfx:"pasosprisa", ms:1500}}
{escena:{fondo:CABINA}}
A Cross regresa sin aliento.
1701:normal 1703 1705:orgullosa 1707* 1709
{toma:{img:"negro", sale:500, sfx:"pasosprisa", ms:1500}}
{escena:{fondo:CABINA}}
A Segundo intento. Ocho segundos desde el umbral de la bodega.
1713:burlona 1715 1717:burlona 1719*sfx=pasosprisa 1721:prueba=apunte
'''),None,'asientos'),
 ('fondo1','areas:[[50.2,39,5,24],[68.8,42,7,22]]',L('1728:normal 1730 1732:pensativa 1734 1736*')),
 ('bolsillo','area:[81,76,5,16]',L('1740:entusiasmada 1742 1744:normal 1746 1748:normal 1750 1752:normal 1754*marca=bolsa 1756'),None,'estuche1'),
 ('gancho','area:[72.6,25,4.5,18]',L('1762:pensativa 1764 1766:burlona 1768*marca=vioLana'))],
 ir=[('Bodega',['diario1','servicio','estuche1'],[])])
BOD=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"Bodega", letrero:["22 de mayo","Avión A82","Bodega"]}
{escena:{fondo:BODEGA}}
{aparece:"remi", gesto:"preocupada"}
1776:preocupada 1778 1780:tension 1782 1784:tension 1786 1788:tension
''')
CAR=('cartel','area:[73.5,15,6,15]',L('1792* 1794 1796:pensativa 1798* 1800:pensativa'))
BODI=dict(fondo='BODEGA',quien='remi',gesto='normal',musica='investigacion',todo=['sangre','cajas','tel2'],examinar=[CAR,
 ('sangre','area:[39,53,43,30]',L('1804 1806:tension 1808 1810:pensativa 1812 1814:senalando 1816* 1818:pensativa,prueba=fosforo')),
 ('cajas','areas:[[2,62,38,38],[0,38,37,28]]',L('1825:tension 1827 1829:burlona 1831-1833 1835:senalando 1837 1839:sospecha 1841-1843 1843:prueba=equipaje'.replace('1839:sospecha','1839:normal'))),
 ('tel2','area:[79.5,13,5,21]',L('1850-1864 1852:pensativa 1854*'.replace(' 1854*','')+' 1862:entusiasmada,sfx=golpe 1866*sfx=clac 1868:sorprendida 1870:prueba=telefono',voz=C))])
BER=L('''
{punto:"La Gran Bertha", nombre:"¿??", fem:true, musica:null, sfx:"badum", velocidad:"normal", texto:"¡ALTO AHÍ!"}
@alias=instructora 1883:contrarreloj,sfx=cronometro 1885 1887:cuenta 1891:sorprendida,sfx=cronometro 1893 1895:acusacion 1897 1899:firme,musica=investigacion,sfx=golpe
1901 1903:sorpresa 1905:risa 1907:acusacion 1909:normal 1911:firme,sfx=golpe 1913*marca=barro
''')
CEJ=('ceja','area:[42,6,17,26]',L('1917:normal 1919:sorpresa 1921:normal 1923* 1925:senalando 1927:frustracion 1929 1931:acusacion,sfx=golpe,marca=limpiaCeja 1933:burlona'),L('1931:acusacion'))
BERI=dict(fondo='BODEGA',quien='bertha',gesto='firme',musica='investigacion',examinar=[CEJ,CAR],hablar=[
 ('g_bertha','La Gran Bertha',None,L('1937-1975 1939:firme 1943:acusacion,sfx=golpe 1947:firme 1949:firme 1951:sorpresa 1953:frustracion 1957:cuenta,sfx=cronometro 1959:pensativa 1961:firme 1963:normal 1965:firme 1967:normal 1969* 1971:firme 1973:normal 1975:frustracion')),
 ('g_reaper','Weasley Reaper',None,L('''
1979 1981* 1983:firme 1985 1987:firme 1989* 1991:firme 1993 1995:frustracion 1997:~ 1999:acusacion 2001 2003:acusacion 2005 2007:firme 2009:firme 2011 2013:frustracion 2015 2017:frustracion,sfx=clic 2019* 2021:firme
2023-2025 2025:acusacion 2027:firme 2029:entusiasmada 2031:firme 2033:normal 2035:sorpresa 2037:acusacion 2039 2041:frustracion 2043:firme,sfx=paginas 2045 2047:acusacion 2049:pensativa 2051:firme 2053:entusiasmada 2055:firme 2057:normal 2059:acusacion 2061:sorpresa 2063:sorpresa 2065 2067:frustracion 2069 2071:acusacion 2073:normal 2075:contrarreloj
''')),
 ('g_coartada','Su coartada','g_reaper',L('2081-2099 2083:firme 2087:acusacion 2089:normal 2091:sorpresa 2093:normal 2095:sorpresa 2099:contrarreloj,sfx=cronometro')),
 ('g_adios','Despedirse',['g_bertha','g_reaper','g_coartada','carpeta'],L('''
2214:cuenta,sfx=cronometro 2216*sfx=objetos 2218:sorpresa
{aparece:"comandante", sale:true, gesto:"serenidad"}
2222:serenidad 2224:firme 2226 2228:sorpresa 2230:firme 2232 2234:firme,sfx=golpe
{aparece:"comandante", sale:true, gesto:"serenidad"}
2236*sfx=objetos 2238
'''),'fin')],
 presentar=[('pilas','g_reaper',(L('2105:sorpresa 2107 2109:sorpresa 2111 2113:acusacion 2115:susurrando'),L('''
2121:contrarreloj 2123*sfx=clic 2125:sorpresa 2127 2129:firme 2131:sorpresa 2133* 2135:acusacion 2137 2139:firme,saca=pilas,prueba=[gastadas;carpeta] 2146
'''))),
  ('carta',None,L('2150:firme 2152:sorpresa 2154:sorpresa 2156:frustracion 2158:frustracion 2160 2162:acusacion,sfx=golpe 2164:normal 2166:acusacion')),
  ('tarjeta',None,L('2170:acusacion 2172:firme')),
  ('libreta',None,L('2176:firme 2178:normal 2180:firme 2182:sorprendida 2184:firme 2186 2188:firme')),
  ('diario',None,L('2192-2200 2196:firme 2200:acusacion'))],
 nada=L('2204:acusacion 2206:sorpresa 2208:sorpresa'))
NOR=L('''
2242:serenidad,punto=La_comandante 2244 2246:normal 2248 2250 2252:burlona 2254*sfx=objetos 2256 2258-2262 2264* 2266:burlona 2268 2270 2272:entusiasmada 2274 2276 2280:musica=null 2282-2284 2286 2288 2290:susurrando 2292 2294*musica=investigacion 2296-2300 2302:normal 2304 2306:burla
''')
NORI=dict(fondo='BODEGA',quien='comandante',gesto='serenidad',musica='investigacion',examinar=[CAR],hablar=[
 ('n_reaper','Weasley Reaper',None,L('''
2310-2346 2332:sorpresa 2338:pensativa 2344:serenidad 2348* 2350-2372 2360:serenidad 2364:serenidad 2374:tension 2376-2380 2380:sorpresa
@si=rutaA 2384-2394 2390:normal
@si=rutaB 2400-2408 2402:tension 2404:sorpresa
''')),
 ('n_stone','Abel Stone',None,L('2414-2440 2418:normal 2422:normal 2426:sorpresa 2438:entusiasmada')),
 ('n_adios','Despedirse',['n_reaper','n_stone'],L('''
2538-2544 2542:serenidad
{seva:true}
2548:inspirada 2550 2552:normal 2554:pensativa 2556:normal 2558 2560* 2562:pensativa 2564 2566:pensativa,musica=null 2568 2570:decepcionada 2572
{toma:{img:"negro", sale:700, ms:300}}
{escena:{fondo:AEROPUERTO}}
A @si=rutaA En la salida, Bluff espera con una bolsa abierta. Cross entrega el diario y firma el recibo.
{si:"rutaA", saca:"diario"}
A @si=rutaA @prueba=copia A cambio, conserva una copia certificada.
A @si=rutaB En la salida, Bluff espera con una bolsa abierta. Cross se abrocha el bolsillo y sigue de largo.
2576:saludo 2580:normal
@si=bolsa 2584:guino 2586:incredula 2588:risa
'''.replace('2586:incredula','2586:normal')),'fin')],
 presentar=[('tarjeta',None,L('2444 2446:normal 2448 2450:entusiasmada 2452')),('carta',None,L('2456* 2458-2462')),
  ('gastadas',None,L('2466 2468:normal 2470-2476 2476:sorpresa')),('carpeta',None,L('2480:entusiasmada 2482')),
  ('fosforo',None,L('2486 2488:normal 2490-2494 2494:burla 2496* 2498:sorpresa 2500-2502')),
  ('credencial',None,L('2506-2510 2512* 2514-2516 2518* 2520 2522:entusiasmada 2524 2526* 2528 2530:entusiasmada 2532:sfx=clac'))])
