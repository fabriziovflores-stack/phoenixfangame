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
{toma:{sfx:[["fosforo",200],["puerta",1700],["pasador",3250]], ms:4300}}
@alias=x 81
{toma:{ms:1500}}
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
MAQ=('maquina','area:[24.5,44,9.5,28]',L('443-455 443:entusiasmada,sfx=objetos,marca=usoMaquina 447:burlona 451:normal 455:orgullosa'))
PER=('periodistas','areas:[[69,57,18.5,19],[88,60,12,26]]',L('459-467 459:susurrando 463:burlona 467:decepcionada'))
V=('Policía',)
AERI=dict(fondo='AEROPUERTO',quien='remi',gesto='normal',musica=None,examinar=[PIZ,MAQ,PER,('puerta','area:[36.3,38,35.5,32.5]',L('''
473-511 473:sfx=golpe 475:sorprendida 481:impaciente 485:susurrando 509:decepcionada
''',voz=V),'fin')])
AER2=L('''
{aparece:"desconocido", sale:true, gesto:"seriedad", ms:2000, musica:"bluff"}
@alias=desconocido 515 517* 519:dos_dedos 521:guino 523:sorprendida 525 527:guino 529 531:normal 533 535:saludo
537 539:enfadada 541:sorpresa 543:incredula 545:tension 547:risa 549:entusiasmada 551:normal 553 555:normal 557-559 561:risa 563 565:normal 567 569:seriedad 571:seriedad
''')
AERB=dict(fondo='AEROPUERTO',quien='bluff',gesto='normal',musica='bluff',examinar=[PIZ,MAQ,PER],hablar=[
 ('b_bluff','El inspector Bluff',None,L('575-609 577:seriedad 579*quien=x 581:guino 583:normal 585:risa 587:reojo 589* 591:guino 595:normal 599:normal 601:entusiasmada 603:nervios 607:seriedad'.replace('579*quien=x','579*'))),
 ('b_fiscal','El fiscal de este caso','b_bluff',L('''
615 617:dos_dedos 619* 621:testimonio 623 625:normal 627 629:complice 631:nervios 633:normal 635:nervios 637:dibujando 639:guino 641:entusiasmada 643:seriedad 645 647:dibujando 649:normal 651-653 655:pensativa 657:seriedad 659:incredula 661:entusiasmada 663:normal 665 667:saludo 669 671:seriedad 673 675:seriedad,musica=null,sfx=badum,velocidad=normal 677 679-681 679:seriedad 681:seriedad 683-685 687:normal 689:normal 691:preocupada 693:seriedad 695 697:guino 699:decepcionada 701:derrota 703-705 707:seriedad
''',voz=V),'fin')])
# ---------- Detención ----------
DET=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"Centro de detención", letrero:["22 de mayo","10:08","Centro de detención"]}
{escena:{fondo:DETENCION}}
711:tension 713 715:sorprendida 717 721:normal 723 725:entusiasmada 727 729:entusiasmada 731 733:inspirada 737:~ 739 741:pensativa 743:~ 745 747:burlona 749:~ 751:normal 753 755:incredula
@alias=recluso 759:saludo,sfx=golpe 761*
763:incredula 765:sorprendida
@alias=recluso 767:nervioso
769 771:firme 773:susurrando 775-777 779:nervioso 781 783:firme 785 787:nervioso 789* 793:firme 795
''')
MAN='muestra=TARJ'
DETI=dict(fondo='DETENCION',quien='reaper',gesto='firme',musica='detencion',hablar=[
 ('r_reaper','Weasley Reaper',None,L('799:entusiasmada 801:nervioso 803:tension 805:cabizbajo 807:entusiasmada 809*muestra=TARJ 811:muestra=TARJ 813:muestra=TARJ 815:entusiasmada,muestra=TARJ 817:muestra=TARJ 819:burlona 821:presumido 823 825:nervioso 827:firme 829:normal 831:nervioso 833:suplica 835:entusiasmada 837 839:entusiasmo 841')),
 ('r_avion','El avión','r_reaper',L('''
847-861 849:firme 851:firme 855:nervioso 857:pensativa 859:cabizbajo 863:cabizbajo 865:cabizbajo 867:tension 869 871:firme 873*sfx=golpe 875-881 877:nervioso 881:firme 883-891 887:cabizbajo 891:nervioso 893-905 897:firme 899:cabizbajo 903:suplica 907:nervioso
911:espera=1200 913:firme 915:cabizbajo 917 919:cabizbajo 921:preocupada 923 925:nervioso 927 929:firme,velocidad=pausado 931 933 935:nervioso 937 939:cabizbajo 941 943:firme 945 947:cabizbajo 949:cabizbajo
953:espera=1200 955 957:nervioso 959-967 963:suplica 969* 971*sfx=lapiz 973:sorprendida 975:firme,prueba=nota 980:entusiasmada 982*sfx=lapiz 984:sorprendida 986:nervioso,prueba=tarjeta
'''))],
 presentar=[('credencial',None,L('993-1015 993:entusiasmo 1001:firme 1003:burlona 1005:entusiasmo 1011* 1013:alza 1015:nervioso'))],
 ir=[('Aeropuerto','r_avion',L('1019-1025 1019:firme 1023:firme 1025:susurrando 1027*'))])
# ---------- De vuelta ----------
VU=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"De vuelta con Bluff", letrero:["22 de mayo","11:30","De vuelta en el aeropuerto"]}
{escena:{fondo:AEROPUERTO}}
1033:normal,musica=bluff 1035:derrota 1037
''',voz=V)
VUI=dict(fondo='AEROPUERTO',quien='bluff',gesto='normal',musica='bluff',examinar=[PIZ,MAQ,PER],presentar=[
 ('tarjeta',None,L('1041-1051 1041:risa 1043:enfadada 1047:enfadada 1049:guino')),
 ('credencial',None,L('1057-1067 1057:pensativo 1061:normal 1065:seriedad')),
 ('nota',None,L('''
1073 1075:pensativo 1077:sospecha 1079:seriedad 1081 1083:normal 1085 1087:risa 1089* 1091:guino 1093:normal 1095:normal 1097:dos_dedos 1099 1101:seriedad 1103:seriedad 1105:normal 1107 1109:recuperacion 1111*
1113:dibujando 1115* 1117-1139 1125:enfadada 1129:normal 1133:sorprendida
''',voz=V),'fin')])
VU2=dict(fondo='AEROPUERTO',quien='remi',gesto='normal',musica='bluff',examinar=[PIZ,MAQ,PER],hablar=[
 ('b_pierdo','¿Y si pierdo? (a Bluff)',None,L('1143 1145:normal 1147 1149:seriedad 1151 1153:seriedad 1155* 1157:normal 1159 1161:recuperacion 1163*'))],ir=[('A82 · Cabina de pasajeros',None,[])])
