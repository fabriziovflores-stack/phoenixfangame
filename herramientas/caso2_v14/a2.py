from lib import *
C=('Capitán',)
# ---------- III. Cabina ----------
CAB=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"Cabina del A82", escena:{fondo:CABINA}}
1177:entusiasmada,musica=investigacion 1179
@alias=x 1181
@alias=audifonos 1183* 1185 1187:alza 1189 1191:entusiasmo 1193:incredula 1195:entusiasmo 1197 1199:alza 1201-1205 1203* 1207:inspirada 1209:cabizbajo
1211 1213:nervioso 1215 1217:suplica 1219 1221:nervioso 1223:cabizbajo 1225:presumido 1227:normal 1229:presumido
''')
CABI=dict(fondo='CABINA',quien='hertz',gesto='firme',musica='investigacion',hablar=[
 ('h_reaper','Weasley Reaper',None,L('1233-1255 1235:presumido 1239:entusiasmo 1241:sorprendida 1243:entusiasmo 1245:firme 1249:firme,sfx=clic 1253:entusiasmo 1255:presumido')),
 ('h_vuelo','Lo que pasó en el vuelo',None,L('''
1259-1287 1261:firme 1265:nervioso 1267:sospecha 1269:nervioso 1271:nervioso 1273:normal 1275:nervioso 1279:suplica,sfx=golpe 1285:nervioso 1287* 1289:presumido 1291:atenta 1293:nervioso
1295-1319 1297:firme 1299:cabizbajo 1303:entusiasmo 1305:nervioso 1309:nervioso 1311* 1313:suplica 1317:firme 1319:cabizbajo,musica=null,sfx=badum,velocidad=normal
1323:preocupada,espera=1200 1325:nervioso 1327 1329:suplica,musica=investigacion 1331-1333
'''.replace('1323:preocupada','1323:tension'))),
 ('h_codigo','El código secreto','h_vuelo',L('1339-1373 1339:firme 1343:firme 1347:alza 1349:entusiasmada,sfx=golpe 1353:alza 1355:complice 1357:nervioso 1361:firme 1365:presumido 1367:entusiasmo 1369:inspirada 1373:firme,prueba=libreta 1378')),
 ('h_favor','Un favor','h_codigo',L('1384-1412 1384:suplica 1386:orgullosa 1388:suplica 1390:normal 1392:cabizbajo 1394*sfx=lapiz 1396:dibujando 1398:nervioso 1400:firme 1402:normal 1404:entusiasmo 1406* 1408:firme 1410 1412:presumido,prueba=pilas 1417')),
 ('h_adios','Despedirse',['h_reaper','h_vuelo','h_codigo','h_favor'],L('1467-1477 1467:firme 1471:presumido 1475:firme 1477:cabizbajo 1479*'),'fin')],
 presentar=[('credencial',None,L('1421*sfx=clac 1423:alza 1425 1427:firme 1429 1431:entusiasmo 1433 1435*sfx=clac 1437')),
  ('tarjeta',None,L('1441:entusiasmo 1443:firme 1445:entusiasmo')),('nota',None,L('1449:presumido'))],
 nada=L('1453-1461 1453:firme 1457:firme 1461:presumido'))
CAB2=L('''
{seva:true}
{aparece:"remi", gesto:"normal"}
''')
EXA=dict(punto='Examinar la cabina',fondo='CABINA',quien='remi',gesto='normal',musica='investigacion',examinar=[
 ('diario1','area:[24,0,16,20]',L('''
1485-1491 1485:entusiasmada 1489:pensativa 1493:impaciente 1495 1497:entusiasmada,sfx=revelacion 1499 1501:entusiasmada 1503 1505:decepcionada 1507-1511 1513:normal 1515 1517:pensativa 1519:senalando 1521 1523:pensativa 1525 1527:normal 1529 1531:burlona 1533:prueba=diario 1535:impaciente
'''.replace('1485-1491','1485-1493'))+[Raw('''{opciones:[
      {texto:"Girar la primera hoja y levantar el doblez", lineas:[
        {marca:"rutaA"},
'''+blk(L('1542:sfx=paginas 1544:incredula 1546 1548:normal 1550'),8)+''']},
      {texto:"Cerrar el diario", lineas:[
        {marca:"rutaB"},
'''+blk(L('1558 1560:inspirada 1562 1564:entusiasmada'),8)+''']}]}''')],L('1517:pensativa 1521 1523:pensativa 1525 1527:normal')),
 ('hervidor','area:[86,70,13,10]',L('1572-1584 1572:sorprendida 1576:incredula 1580:sospecha'.replace('1576:incredula','1576:normal').replace('1580:sospecha','1580:pensativa'))),
 ('servicio','areas:[[60,22,8.5,38],[68.5,25,4,16]]',L('1588*sfx=puerta 1590:entusiasmada 1592 1594:orgullosa 1596*sfx=timbre 1598-1614 1608:pensativa 1616*sfx=clac 1618:burlona,prueba=plano',voz=C)),
 ('asientos','area:[7,38,43,44]',L('1625-1637 1625:entusiasmada 1629:normal 1631:normal 1635:pensativa 1637:prueba=carta 1642*sfx=golpe')),
 ('estuche1','area:[4,82,46,18]',L('''
1646 1648:decepcionada 1650* 1652 1654:normal 1656 1658:normal 1660*sfx=lapiz,prueba=estuche 1665*
1667:sorprendida 1669 1671:decepcionada 1673 1675:decepcionada 1677 1679:normal 1681 1683:orgullosa 1685 1687:normal 1689* 1691:enfadada 1693 1695:senalando 1697 1699:pensativa 1701 1703* 1705
{toma:{img:"negro", sale:500, sfx:"pasosprisa", ms:1500}}
{escena:{fondo:CABINA}}
A Cross regresa sin aliento.
1709:normal 1711 1713:orgullosa 1715* 1717
{toma:{img:"negro", sale:500, sfx:"pasosprisa", ms:1500}}
{escena:{fondo:CABINA}}
A Segundo intento. Ocho segundos desde el banco de la bodega.
1721:burlona 1723 1725:burlona 1727* 1729:prueba=apunte
''').__class__(L('''
1646 1648:decepcionada 1650* 1652 1654:normal 1656 1658:normal 1660*sfx=lapiz,prueba=estuche 1665*
1667:sorprendida 1669 1671:decepcionada 1673 1675:decepcionada 1677 1679:normal 1681 1683:orgullosa 1685 1687:normal 1689* 1691:enfadada 1693 1695:senalando 1697 1699:pensativa 1701 1703* 1705
A Un agente les despeja el paso hasta el banco de la bodega. Cross deja la chaqueta en el D3.
{toma:{img:"negro", sale:500, sfx:"pasosprisa", ms:1500}}
{escena:{fondo:CABINA}}
A Cross regresa sin aliento.
1709:normal 1711 1713:orgullosa 1715* 1717
{toma:{img:"negro", sale:500, sfx:"pasosprisa", ms:1500}}
{escena:{fondo:CABINA}}
A Segundo intento. Ocho segundos desde el banco de la bodega.
1721:burlona 1723 1725:burlona 1727*sfx=pasosprisa 1729:prueba=apunte
''')),None,'asientos'),
 ('fondo1','areas:[[50.2,39,5,24],[68.8,42,7,22]]',L('1736:normal 1738 1740:pensativa 1742 1744*')),
 ('bolsillo','area:[81,76,5,16]',L('1748:entusiasmada 1750 1752:normal 1754 1756:normal 1758 1760:normal 1762*marca=bolsa 1764'),None,'estuche1'),
 ('gancho','area:[72.6,25,4.5,18]',L('1770:pensativa 1772 1774:burlona 1776*'))],
 ir=[('Bodega',['diario1','servicio','estuche1'],[])])
BOD=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"Bodega", letrero:["22 de mayo","Avión A82","Bodega"]}
{escena:{fondo:BODEGA}}
{aparece:"remi", gesto:"preocupada"}
1784:preocupada 1786 1788:tension 1790 1792:tension 1794 1796:tension
''')
CAR=('cartel','area:[73.5,15,6,15]',L('1800* 1802 1804:pensativa 1806* 1808:pensativa'))
BODI=dict(fondo='BODEGA',quien='remi',gesto='normal',musica='investigacion',todo=['sangre','cajas','tel2'],examinar=[CAR,
 ('sangre','area:[39,53,43,30]',L('1812 1814:tension 1816 1818:pensativa 1820 1822:senalando 1824* 1826:pensativa,prueba=fosforo')),
 ('cajas','areas:[[2,62,38,38],[0,38,37,28]]',L('1833:tension 1835 1837:burlona 1839-1841 1843:senalando 1845 1847:sospecha 1849-1851 1851:prueba=equipaje'.replace('1847:sospecha','1847:normal'))),
 ('tel2','area:[79.5,13,5,21]',L('1858-1872 1860:pensativa 1862*'.replace(' 1862*','')+' 1870:entusiasmada,sfx=golpe 1874*sfx=clac 1876:sorprendida 1878:prueba=telefono',voz=C))])
BER=L('''
{punto:"La Gran Bertha", nombre:"¿??", fem:true, musica:null, sfx:"badum", velocidad:"normal", texto:"¡ALTO AHÍ!"}
@alias=instructora 1891:contrarreloj,sfx=cronometro 1893 1895:cuenta 1899:sorprendida,sfx=cronometro 1901 1903:acusacion 1905 1907:firme,musica=investigacion,sfx=golpe
1909 1911:sorpresa 1913:risa 1915:acusacion 1917:normal 1919:firme,sfx=golpe 1921*
''')
CEJ=('ceja','area:[42,6,17,26]',L('1925:normal 1927:sorpresa 1929:normal 1931* 1933:senalando 1935:frustracion 1937 1939:acusacion,sfx=golpe 1941:burlona'))
BERI=dict(fondo='BODEGA',quien='bertha',gesto='firme',musica='investigacion',examinar=[CEJ,CAR],hablar=[
 ('g_bertha','La Gran Bertha',None,L('1945-1983 1947:firme 1951:acusacion,sfx=golpe 1955:firme 1957:firme 1959:sorpresa 1961:frustracion 1965:cuenta,sfx=cronometro 1967:pensativa 1969:firme 1971:normal 1973:firme 1975:normal 1977* 1979:firme 1981:normal 1983:frustracion')),
 ('g_reaper','Weasley Reaper',None,L('''
1987 1989* 1991:firme 1993 1995:firme 1997* 1999:firme 2001 2003:frustracion 2005:~ 2007:acusacion 2009 2011:acusacion 2013 2015:firme 2017:firme 2019 2021:frustracion 2023 2025:frustracion,sfx=clic 2027* 2029:firme
2031-2033 2033:acusacion 2035:firme 2037:entusiasmada 2039:firme 2041:normal 2043:sorpresa 2045:acusacion 2047 2049:frustracion 2051:firme,sfx=paginas 2053 2055:acusacion 2057:pensativa 2059:firme 2061:entusiasmada 2063:firme 2065:normal 2067:acusacion 2069:sorpresa 2071:sorpresa 2073 2075:frustracion 2077 2079:acusacion 2081:normal 2083:contrarreloj
''')),
 ('g_coartada','Su coartada','g_reaper',L('2089-2107 2091:firme 2095:acusacion 2097:normal 2099:sorpresa 2101:normal 2103:sorpresa 2107:contrarreloj,sfx=cronometro')),
 ('g_adios','Despedirse',['g_bertha','g_reaper','g_coartada','carpeta'],L('''
2222:cuenta,sfx=cronometro 2224*sfx=objetos 2226:sorpresa
{aparece:"comandante", sale:true, gesto:"serenidad"}
2230:serenidad 2232:firme 2234 2236:sorpresa 2238:firme 2240 2242:firme,sfx=golpe
{aparece:"comandante", sale:true, gesto:"serenidad"}
2244*sfx=objetos 2246
'''),'fin')],
 presentar=[('pilas','g_reaper',(L('2113:sorpresa 2115 2117:sorpresa 2119 2121:acusacion 2123:susurrando'),L('''
2129:contrarreloj 2131*sfx=clic 2133:sorpresa 2135 2137:firme 2139:sorpresa 2141* 2143:acusacion 2145 2147:firme,saca=pilas,prueba=[gastadas;carpeta] 2154
'''))),
  ('carta',None,L('2158:firme 2160:sorpresa 2162:sorpresa 2164:frustracion 2166:frustracion 2168 2170:acusacion,sfx=golpe 2172:normal 2174:acusacion')),
  ('tarjeta',None,L('2178:acusacion 2180:firme')),
  ('libreta',None,L('2184:firme 2186:normal 2188:firme 2190:sorprendida 2192:firme 2194 2196:firme')),
  ('diario',None,L('2200-2208 2204:firme 2208:acusacion'))],
 nada=L('2212:acusacion 2214:sorpresa 2216:sorpresa'))
NOR=L('''
2250:serenidad,punto=La_comandante 2252 2254:normal 2256 2258 2260:burlona 2262*sfx=objetos 2264 2266-2270 2272* 2274:burlona 2276 2278 2280:entusiasmada 2282 2284 2288:musica=null 2290-2292 2294 2296 2298:susurrando 2300 2302*musica=investigacion 2304-2308 2310:normal 2312 2314:burla
''')
NORI=dict(fondo='BODEGA',quien='comandante',gesto='serenidad',musica='investigacion',examinar=[CAR],hablar=[
 ('n_reaper','Weasley Reaper',None,L('''
2318-2354 2340:sorpresa 2346:pensativa 2352:serenidad 2356* 2358-2380 2368:serenidad 2372:serenidad 2382:tension 2384-2388 2388:sorpresa
@si=rutaA 2392-2402 2398:normal
@si=rutaB 2408-2416 2410:tension 2412:sorpresa
''')),
 ('n_stone','Abel Stone',None,L('2422-2448 2426:normal 2430:normal 2434:sorpresa 2446:entusiasmada')),
 ('n_adios','Despedirse',['n_reaper','n_stone'],L('''
2546-2552 2550:serenidad
{seva:true}
2556:inspirada 2558 2560:normal 2562:pensativa 2564:normal 2566 2568* 2570:pensativa 2572 2574:pensativa,musica=null 2576 2578:decepcionada 2580
{toma:{img:"negro", sale:700, ms:300}}
{escena:{fondo:AEROPUERTO}}
A @si=rutaA En la salida, Bluff espera con una bolsa abierta. Cross entrega el diario y firma el recibo.
{si:"rutaA", saca:"diario"}
{si:"rutaA", nombre:"", clase:"acotacion", prueba:"copia", texto:"A cambio, conserva una copia certificada."}
A @si=rutaB En la salida, Bluff espera con una bolsa abierta. Cross se abrocha el bolsillo y sigue de largo.
2584:saludo 2588:normal
@si=bolsa 2592:guino 2594:incredula 2596:risa
'''.replace('2594:incredula','2594:normal')),'fin')],
 presentar=[('tarjeta',None,L('2452 2454:normal 2456 2458:entusiasmada 2460')),('carta',None,L('2464* 2466-2470')),
  ('gastadas',None,L('2474 2476:normal 2478-2484 2484:sorpresa')),('carpeta',None,L('2488:entusiasmada 2490')),
  ('fosforo',None,L('2494 2496:normal 2498-2502 2502:burla 2504* 2506:sorpresa 2508-2510')),
  ('credencial',None,L('2514-2518 2520* 2522-2524 2526* 2528 2530:entusiasmada 2532 2534* 2536 2538:entusiasmada 2540:sfx=clac'))])
