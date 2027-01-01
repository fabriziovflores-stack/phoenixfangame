from lib import *
# ---------- I. Vuelo ----------
VUELO=L('''
{toma:{img:"negro", motor:"avion", ms:1400}}
{letrero:["21 de mayo","A bordo del A82","De Ruxia a La Capital"]}
{toma:{sfx:[["lapiz",200]], ms:1900}}
@alias=x 15-19
{toma:{sfx:[["lapiz",0]], ms:1500}}
@alias=x 23-25
{toma:{sfx:[["lapiz",200]], ms:1700}}
@alias=x 29-31
{toma:{sfx:"clic", ms:1300}}
{letrero:["22 de mayo","De madrugada"]}
{toma:{img:V+"vuelo_a82.webp", entra:1200, sfx:[["trueno",900]], ms:2600}}
39-41
{toma:{sfx:[["turbulencia",0],["tazas",350]], temblor:[1,1100], ms:1700}}
45
{toma:{img:"negro", sale:900, sfx:[["botas",900]], ms:3000}}
@alias=~f 49
@alias=x 51
@alias=~f 53
@alias=x 55
@alias=~f 57
@alias=x 59
{toma:{sfx:[["clic",0],["pasos",500]], ms:2300}}
@alias=~f 63
@alias=x 65
{toma:{sfx:[["pasos",0],["puerta",1700]], ms:3200}}
{toma:{sfx:"apagon", motor:null, ms:2400}}
71-73
{toma:{ms:1200}}
@alias=x 77
{toma:{sfx:[["fosforo",200],["puerta",1700],["pasador",2700]], ms:3900}}
@alias=x 81
{toma:{sfx:"pasador", ms:1500}}
@alias=x 85
{toma:{sfx:[["disparo",0],["objetos",900],["clic",1900]], destello:18, temblor:[2,500], ms:4600}}
{toma:{sfx:"golpe", temblor:[0,300], ms:700}}
{nombre:"¿??", fem:true, velocidad:"rapido", texto:"¡CABO!"}
{toma:{motor:"avion", sfx:[["clic",0],["clic",1500]], ms:2200}}
93
{toma:{img:V+"paginas_arrancadas.webp", entra:900, sfx:"paginas", ms:1500}}
97-99 101:sfx=shock
{toma:{img:"negro", sale:700, sfx:[["paginas",700],["puerta",1500]], ms:2200}}
{toma:{img:V+"la_senal_de_stone.webp", entra:120, ms:900}}
{toma:{img:"negro", ms:400}}
107-109
{toma:{sfx:[["pasosprisa",0],["puerta",1700]], ms:3000}}
{toma:{sfx:[["pasoslejos",600]], ms:3000}}
{nombre:"", sfx:"grito", destello:false, tiembla:false, velocidad:"rapido", texto:"¡AAAAAAAAAAAAAH!"}
{toma:{motor:null, ms:1800}}
{letrero:["Caso 2","LA MUERTE BLANCA"]}
''',voz=('Reaper',))
# ---------- II. Despacho ----------
OF=L('''
{punto:"El despacho", letrero:["22 de mayo","08:40","Despacho de Magnum y Co."]}
{escena:{fondo:OFICINA}}
123*musica=investigacion
125 127:~ 129 131* 133 135:~ 137-139 141:~ 143
{aparece:"remi", gesto:"sorprendida", sfx:"puerta", ms:300}
147:sorprendida,sfx=choque 149 151:entusiasmada 153 155:entusiasmada 157 159:entusiasmada 161 163:normal,prueba=credencial,callada=true 165 167:burlona 169 171:burlona 173-175 177:enfadada 179 181:normal 183 185:impaciente 187 189:decepcionada 191* 193 195:normal 197 201:orgullosa 203 205:burlona 207 209:burlona 211
''')
inv=lambda **k:k
OFI=dict(fondo='OFICINA',quien='remi',gesto='normal',musica='investigacion',
 examinar=[
  ('escritorio','area:[67.5,49,23.5,15]',L('293-305 295:decepcionada 299:entusiasmada 303:burlona'),),
  ('taza','area:[54.8,49,12.5,13]',L('309-339 313*sfx=objetos 315:pensativa 323* 325:normal 329:burlona 333:decepcionada 335* 339:orgullosa'),L('371* 373 375-381 383*sfx=tazas 385:tension 387 389:tension')),
  ('ajedrez','area:[73,35,15,14]',L('343-365 343:entusiasmada 347:pensativa 351:burlona 355:burlona 359:pensativa 363:normal 367*sfx=golpe')),
  ('expedientes','areas:[[10,44,25,14],[55.3,28,44.7,24]]',L('277-289 277:sorprendida 281:pensativa 289:reojo'))],
 hablar=[('o_remi','Remi Colt',None,L('215-247 217:decepcionada 219:decepcionada 223:orgullosa 227:inspirada 231:pensativa 235:orgullosa 239:pensativa 243:normal')),
  ('o_aero','El aeropuerto',None,L('251-273 253:normal 257:burlona 261:entusiasmada 263:senalando,sfx=golpe 267:inspirada 271:orgullosa'))],
 ir=[('Aeropuerto','o_aero',L('''
A @no=escritorio Cross deja una nota sobre el escritorio.
A Antes de echar la llave vuelve y escribe un título en otra hoja.'''))])
AER=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"Aeropuerto", letrero:["22 de mayo","09:25","Aeropuerto Internacional de La Capital"]}
{escena:{fondo:AEROPUERTO}}
395-407 397:burlona 401:decepcionada 407:pensativa 409* 411:decepcionada 413
''')
PIZ=('pizarra','area:[75.5,37,23,14]',L('417-437 417:decepcionada 421:normal 425:entusiasmada 429:pensativa 431:pensativa 433* 435:pensativa 439*'))
MAQ=('maquina','area:[24.5,44,9.5,28]',L('443-455 443:entusiasmada,sfx=objetos 447:burlona 451:normal 455:orgullosa 457* 459'))
PER=('periodistas','areas:[[69,57,18.5,19],[88,60,12,26]]',L('463-471 463:susurrando 467:burlona 471:decepcionada 473*sfx=foto 475'))
V=('Policía',)
AERI=dict(fondo='AEROPUERTO',quien='remi',gesto='normal',musica=None,examinar=[PIZ,MAQ,PER,('puerta','area:[36.3,38,35.5,32.5]',L('''
481-519 481:sfx=golpe 483:sorprendida 489:impaciente 493:susurrando 517:decepcionada
''',voz=V),'fin')])
AER2=L('''
{aparece:"desconocido", sale:true, gesto:"seriedad", ms:2000, musica:"bluff"}
@alias=desconocido 523 525* 527:dos_dedos 529:guino 531:sorprendida 533 535:guino 537 539:normal 541 543:saludo
545 547:enfadada 549:sorpresa 551:incredula 553:tension 555:risa 557:entusiasmada 559:normal 561 563:normal 565-567 569:risa 571 573:normal 575 577:seriedad 579:seriedad
''')
AERB=dict(fondo='AEROPUERTO',quien='bluff',gesto='normal',musica='bluff',examinar=[PIZ,MAQ,PER],hablar=[
 ('b_bluff','El inspector Bluff',None,L('583-617 585:seriedad 587*quien=x 589:guino 591:normal 593:risa 595:reojo 597* 599:guino 603:normal 607:normal 609:entusiasmada 611:nervios 615:seriedad'.replace('587*quien=x','587*'))),
 ('b_fiscal','El fiscal de este caso','b_bluff',L('''
623 625:dos_dedos 627* 629:testimonio 631 633:normal 635 637:complice 639:nervios 641:normal 643:nervios 645:dibujando 647:guino 649:entusiasmada 651:seriedad 653 655:dibujando 657:normal 659-661 663:pensativa 665:seriedad 667:incredula 669:entusiasmada 671:normal 673 675:saludo 677 679:seriedad 681 683:seriedad,musica=null,sfx=badum,velocidad=normal 685 687-689 687:seriedad 689:seriedad 691-693 695:normal 697:normal 699:preocupada 701:seriedad 703 705:guino 707:decepcionada 709:derrota 711-713 715:seriedad
''',voz=V),'fin')])
# ---------- Detención ----------
DET=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"Centro de detención", letrero:["22 de mayo","10:08","Centro de detención"]}
{escena:{fondo:DETENCION}}
719:tension 721 723:sorprendida 725 729:normal 731 733:entusiasmada 735 737:entusiasmada 739 741:inspirada 745:~ 747 749:pensativa 751:~ 753 755:burlona 757:~ 759:normal 761 763:incredula
@alias=recluso 767:saludo,sfx=golpe 769*
771:incredula 773:sorprendida
@alias=recluso 775:nervioso
777 779:firme 781:susurrando 783-785 787:nervioso 789 791:firme 793 795:nervioso 797* 801:firme 803
''')
MAN='muestra=TARJ'
DETI=dict(fondo='DETENCION',quien='reaper',gesto='firme',musica='detencion',hablar=[
 ('r_reaper','Weasley Reaper',None,L('807:entusiasmada 809:nervioso 811:tension 813:cabizbajo 815:entusiasmada 817*muestra=TARJ 819:muestra=TARJ 821:muestra=TARJ 823:entusiasmada,muestra=TARJ 825:muestra=TARJ 827:burlona 829:presumido 831 833:nervioso 835:firme 837:normal 839:nervioso 841:suplica 843:entusiasmada 845 847:entusiasmo 849')),
 ('r_avion','El avión','r_reaper',L('''
855-869 857:firme 859:firme 863:nervioso 865:pensativa 867:cabizbajo 871:cabizbajo 873:cabizbajo 875:tension 877 879:firme 881*sfx=golpe 883-889 885:nervioso 889:firme 891-899 895:cabizbajo 899:nervioso 901-913 905:firme 907:cabizbajo 911:suplica 915:nervioso
919:espera=1200 921:firme 923:cabizbajo 925 927:cabizbajo 929:preocupada 931 933:nervioso 935 937:firme,velocidad=pausado 939 941 943:nervioso 945 947:cabizbajo 949 951:firme 953 955:cabizbajo 957:cabizbajo
961:espera=1200 963 965:nervioso 967-975 971:suplica 977* 979*sfx=lapiz 981:sorprendida 983:firme,prueba=nota 988:entusiasmada 990*sfx=lapiz 992:sorprendida 994:nervioso,prueba=tarjeta
'''))],
 presentar=[('credencial',None,L('1001-1023 1001:entusiasmo 1009:firme 1011:burlona 1013:entusiasmo 1019* 1021:alza 1023:nervioso'))],
 ir=[('Aeropuerto','r_avion',L('1027-1033 1027:firme 1031:firme 1033:susurrando 1035*'))])
# ---------- De vuelta ----------
VU=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"De vuelta con Bluff", letrero:["22 de mayo","11:30","De vuelta en el aeropuerto"]}
{escena:{fondo:AEROPUERTO}}
1041:normal,musica=bluff 1043:derrota 1045
''',voz=V)
VUI=dict(fondo='AEROPUERTO',quien='bluff',gesto='normal',musica='bluff',examinar=[PIZ,MAQ,PER],presentar=[
 ('tarjeta',None,L('1049-1059 1049:risa 1051:enfadada 1055:enfadada 1057:guino')),
 ('credencial',None,L('1065-1075 1065:pensativo 1069:normal 1073:seriedad')),
 ('nota',None,L('''
1081 1083:pensativo 1085:sospecha 1087:seriedad 1089 1091:normal 1093 1095:risa 1097* 1099:guino 1101:normal 1103:normal 1105:dos_dedos 1107 1109:seriedad 1111:seriedad 1113:normal 1115 1117:recuperacion 1119*
1121:dibujando 1123* 1125-1147 1133:enfadada 1137:normal 1141:sorprendida
''',voz=V),'fin')])
VU2=dict(fondo='AEROPUERTO',quien='remi',gesto='normal',musica='bluff',examinar=[PIZ,MAQ,PER],hablar=[
 ('b_pierdo','¿Y si pierdo? (a Bluff)',None,L('1151 1153:normal 1155 1157:seriedad 1159 1161:seriedad 1163* 1165:normal 1167 1169:recuperacion 1171*'))],ir=[('A82 · Cabina de pasajeros',None,[])])
