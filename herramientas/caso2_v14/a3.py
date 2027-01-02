from lib import *
LOB=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"23 de mayo", letrero:["23 de mayo","09:42","Tribunales de Justicia"]}
{escena:{fondo:ACUSADOS}}
2596:musica=lobby 2598
{aparece:"remi", gesto:"entusiasmada", ms:400}
2600:entusiasmada 2602 2604:orgullosa 2606 2608* 2610 2612:normal 2614
{aparece:"reaper", sale:true, gesto:"firme"}
2618:saludo 2620:normal 2622:firme 2624-2626 2628:firme 2630-2632 2634:firme 2636 2638:nervioso 2640:nervioso 2642* 2644-2650 2648:firme 2652:cabizbajo 2654 2656:nervioso 2658 2660:firme 2662-2664 2666:cabizbajo 2668
A @si=rutaA Cross abre la copia por el título.
A @si=rutaB Cross deja la mano sobre el bolsillo, sin sacar nada.
2672:nervioso 2674 2676:firme 2678 2680:cabizbajo
2682*sfx=clac 2684:impaciente 2686:nervioso 2688:normal 2690*sfx=lapiz 2692:entusiasmada 2694:entusiasmo 2696* 2698:normal 2700:firme 2702:entusiasmada 2704:nervioso 2706*sfx=puerta 2708:suplica 2710 2712:cabizbajo 2714:firme
{aparece:"remi", sale:true, gesto:"normal", sfx:"puerta"}
2718:normal 2720 2722:burlona 2724
''')
S=dict(sala=True)
R=('Reaper','Secretario','Hertz','Bertha')
APE=L('''
{escena:{sonido:"murmullo", espera:2600, corte:true}, musica:null}
2730:mazo,punto=El_juicio,lugar=tribunal,sfx=mazo,musica=juicio 2732:comprension 2734:confianza 2736:orgullosa 2738:pensativo 2740:susurrando 2742:pregunta 2744:confianza 2746:derecha
{vacia:"fiscalia", ms:1800}
2750:preocupacion 2752:derecha
2754:normal 2756:pensativo 2758:orden
@alias=rival 2764:acusacion,burbuja=protesto 2766:sorpresa 2768* 2770:ironia 2772:sorpresa 2774:habla 2776:pregunta 2778:habla 2780* 2782:comprension 2784:habla 2786* 2788:comprension
2790:habla 2792:susurrando 2794:normal 2796:normal 2798* 2800:habla 2802:normal 2804:pensativo 2806:habla 2808:soberbia 2810:firme 2812:ironia 2814* 2816:enfadada 2818:nervios 2820:habla 2822:normal 2824:habla 2826* 2828:dibujando
2830:acusacion,velocidad=rapido,sfx=golpe 2832* 2834:habla 2836:habla 2838:orden 2840:argumento,musica=juicio
@puesto=x 2842*
'''.replace('@puesto=x 2842*','').replace('2758:orden','2758:orden'),sala=True,voz=('Secretario',))+L('''
{escena:{quien:"reaper", gesto:"firme", sentado:true, espera:200, queda:400}}
2842* 2844:habla 2846* 2848:habla 2850* 2852:saludo 2854* 2856:lectura,prueba=autopsia 2861:habla 2863:argumento 2865:incredulidad 2867:soberbia,prueba=planobodega 2872:soberbia 2874* 2876:nervioso,sentado=true 2878:nervios 2880:habla,prueba=foto
2887:protesto,burbuja=protesto 2889:sorpresa 2891:ironia 2893:nervios 2895:argumento 2897:pregunta 2899:soberbia,sfx=badum,velocidad=normal 2901:nervios 2903:ironia 2905* 2907:ironia 2909:normal 2911:risa 2913:pensativo 2915:habla,musica=null 2917-2921 2917:habla 2919:habla 2921:habla 2923:sorpresa 2925:habla 2927:comprension 2929:habla 2931:pregunta 2933* 2935:habla 2937 2939:habla 2941:suplica 2943:habla 2945* 2947:pensativo 2949:susurrando 2951:normal 2953:dibujando 2955:habla,musica=juicio
{escena:{quien:"bluff", gesto:"saludo", espera:500, queda:900}}
2959:saludo 2961:comprension 2963:dos_dedos 2965:habla 2967:nervios 2969* 2971:habla 2973:normal 2975:acusacion 2977* 2979:burlona
''',sala=True,voz=('Secretario',))
def dec(n,g,**k): return dict(texto=limpia(re.sub(r'^> \d+\\?\. ','',M[n]).strip()),gesto=g,**k)
def elige(*O):      # una elección en medio de una presión
    return [Raw('{opciones:[\n'+',\n'.join('              {texto:"%s", lineas:[\n%s]}'%(t,blk(l,16)) for t,l in O)+']}')]
T1=dict(punto='Testimonio 1',testimonio='El registro del avión',quien='bluff',musica='moderato',
 entre=L('2988:sorpresa,musica=null 2990:risa 2992:habla,prueba=rifle 2997:nervios 2999:mesa,sfx=deskslam 3001:normal 3003 3005:derecha'.replace('2999:mesa,sfx=deskslam','2999:firme'),sala=True,voz=R),
 declaraciones=[dec(2983,'normal',presionar=L('3009-3027 3009:marca=maletaJuez 3011:normal 3013:pregunta 3015:normal 3017:pregunta 3019:nervios 3021:comprension 3023* 3025:comprension 3027:habla',**S)),
  dec(2984,'seriedad',presionar=L('3033-3055 3035:dos_dedos 3039:normal 3043:normal 3047* 3049:risa 3051:nervios 3053:seriedad 3055:recuperacion',sala=True,voz=R)),
  dec(2985,'dos_dedos',presionar=L('3061-3069 3063:normal 3067:seriedad,sfx=badum,velocidad=normal',**S)+elige(
    ('Seguir preguntando por los guantes',L('3073-3077 3075:soberbia 3077:nervios',**S)),
    ('Dejar los guantes en paz',L('3081-3087 3081:firme 3083:pregunta 3085:habla 3087:soberbia',**S)))),
  dec(2986,'testimonio',presionar=L('3093-3109 3095:normal 3099:risa 3101* 3103:seriedad 3105:normal 3109:burlona',**S),contra=['diario','copia'],
   contraLineas=L('''
3173:firme 3175*sfx=objetos 3177:normal 3179:normal 3181:confianza 3183:pregunta 3185:firme,sfx=revelacion 3187:documento
@si=rutaA 3195:documento 3197:normal 3201:nervios 3203:habla 3205:normal 3207:pensativo 3209:dibujando 3211:firme 3213:lectura 3215:preocupacion 3217:firme
@si=rutaB 3223:firme 3225*sfx=murmullo 3227:nervios 3229:confianza 3231:nervios
{si:"rutaB", quien:"fiscal", gesto:"acusacion", burbuja:"un-momento", musica:"suspenso", texto:"Has dicho que es de Stone."}
@si=rutaB 3237:firme 3239:soberbia 3241:nervios 3243:habla 3245:pensativo 3247:habla 3249*sfx=paginas 3251:nervios 3253:documento 3255:sorpresa,sfx=shock 3257:~ 3259:nervios 3261:argumento 3263:soberbia 3265:nervios
3269:soberbia,musica=null,sfx=badum,destello=true,velocidad=normal 3273:grito,sfx=shock 3275:sorpresa 3277:nervios 3279:seriedad 3281:habla 3283:grito 3285* 3287:seriedad 3289:advertencia 3291* 3293:preocupacion 3295* 3297:seriedad 3299:habla 3301:seriedad 3303* 3305:advertencia
A El secretario entrega a la defensa una copia de la página nueve con la foto del diario.
3309:normal 3311:habla
@si=rutaB 3315:habla 3317:acusacion 3319:nervios 3321:soberbia 3323:pensativo
@si=rutaA 3329:ironia 3331:normal 3333:risa 3335:nervios 3337:pensativo
3343:preocupacion,musica=suspenso 3345:nervios 3347* 3349:ironia 3351:~ 3353:firme 3355:nervios 3357:derecha,musica=null 3359:normal 3361:habla 3363:risa
''',sala=True))],
 pista=L('3115-3123 3115:pensativa 3117:susurrando 3119:normal 3121:normal 3123:complice',**S),
 responde={'fosforo':L('3129-3135 3131:normal 3137*',**S),'carta':L('3143-3153 3143:comprension 3145:~ 3147* 3149:nervios 3151:comprension 3153:pensativo',**S),
  'diario':L('3159-3163 3159:normal 3163:guino',**S)})

T2=dict(punto='Testimonio 2',testimonio='El diario',quien='bluff',musica='allegro',cierraCon=['arriba','vecino'],declaraciones=[
 dec(3367,'normal',presionar=L('3375-3391 3375:nervios 3377:sorprendida 3379:nervios 3381:ironia 3383:firme 3385:dos_dedos 3389:normal 3391:comprension,revela=arriba',**S)),
 dec(3368,'pensativo'.replace('pensativo','normal'),hasta='arriba',presionar=L('3399-3409 3401:risa 3403:nervios 3405:comprension 3407:confianza 3409:guino',**S)),
 dict(texto='Estaba en el compartimiento superior del asiento D3.',gesto='normal',oculta='arriba',presionar=L('3415-3429 3417:risa 3419:pensativo 3421:sorprendida 3423:grito 3425:normal 3427:pregunta 3429:seriedad',**S),
  responde={'plano':L('3523:pensativo',**S),'diario':L('3529:pensativo',**S)}),
 dec(3369,'seriedad',presionar=L('3435-3451 3437:normal 3441:seriedad 3443:advertencia 3445:nervios 3447:preocupacion 3449* 3451:preocupacion',**S)),
 dec(3370,'dos_dedos',presionar=L('3457-3469 3459:normal 3463:nervios 3467:nervios 3469:seriedad 3471* 3473:seriedad',**S)+elige(
    ('Preguntar por qué solo a Reaper',L('3477-3485 3477:firme 3479:seriedad 3481:recuperacion 3483:normal 3485:normal',**S)),
    ('Dejarlo ahí',L('3489-3497 3489:normal 3491:normal 3493:confianza 3495:guino 3497:negacion',**S)))),
 dec(3371,'normal',presionar=L('3503-3519 3505:normal 3509:normal 3513:nervios 3515* 3517:nervios,revela=vecino 3519:pensativo',**S),contra='plano',antes=['arriba','vecino'],prematura=L('3523:pensativo',**S),contraLineas=[],
  responde={'diario':L('3529-3531 3529:pensativo 3531:pensativo',**S)})],
 pista=L('3537-3547 3537:pensativa 3539:normal 3541:normal 3543:burlona 3545:normal 3547:entusiasmada',**S))
DOC=dict(casos=[('libreta',True,L('3555:~ 3557:normal 3559:~ 3561:advertencia 3563:~ 3565:nervios',**S)),
 ('tarjeta',False,L('3573:documento 3575:normal 3577:confianza 3579:nervios 3581:sospecha 3583:nervios 3585* 3587* 3589:ironia'.replace('3581:sospecha','3581:normal'),**S)),
 ('nota',False,L('3601:documento 3599:risa 3603:dos_dedos 3605:confianza 3607:normal 3609:firme 3611:normal 3613:firme 3615:sorpresa 3617:nervios 3619:derrota'.replace('3601:documento 3599:risa','3599:risa 3601:firme'),**S))])
# El fiscal devuelve el mismo documento que recibió del jugador.
for documento, vuelve, pasos in DOC['casos']:
    if not vuelve:
        pasos.extend(L(f'3627:habla 3629*objeto={documento} 3631:argumento 3633:firme 3635*objeto={documento} 3637:soberbia 3639:pensativo',**S))
PAS=[('Avtomat Raskolnikov',True,L('3645:protesto 3647:habla 3649:nervios 3651:pensativo 3653:preocupacion 3655:habla 3657:nervios 3659:ironia 3661*',**S)),
 ('Bertha Cannon',True,L('3667:pregunta 3669:~ 3671:preocupacion 3673:nervios',**S)),
 ('Gean Hertz',False,L('''
3681:protesto,burbuja=protesto,enPose=true,espera=400,musica=null 3683:normal 3685:firme,musica=persecucion 3687:risa 3689:nervios 3691:grito,sfx=shock 3693:firme 3695:nervios 3697:~ 3699:mazo,sfx=mazo 3701:pensativo 3703:habla,musica=null 3705:nervios 3707:habla 3709:pensativo 3711:entusiasmada 3713:confianza 3715:soberbia 3717:normal 3719:argumento 3721:grito 3723:ironia 3725* 3727:nervios 3729:~ 3731:nervios 3733:~
''',**S))]
PRE3=L('''
{escena:{quien:"hertz", gesto:"firme", espera:500, queda:700}}
3739:firme,musica=juicio 3741:habla 3743:firme 3745:derecha 3747:firme 3749:pregunta 3751:firme 3753:pregunta 3755:firme 3757:advertencia,sfx=golpe 3759:entusiasmo 3761:pensativo
''',**S)
PARTE=L('A @no=parte @prueba=parte El secretario entrega a la defensa el parte de cabina.')[0]
DOS_FILAS=L('''
3946:firme 3948:nervioso 3950:firme 3952:nervioso 3954:normal 3956:suplica 3958:confianza 3960:entusiasmo,sfx=badum,velocidad=rapido 3962:incredulidad 3964:entusiasmo 3966:normal 3968:firme 3970:pensativa 3972:nervioso 3974:normal 3976* 3978:cabizbajo
''',**S)
T3=dict(punto='Testimonio 3',testimonio='Cuatro minutos',quien='hertz',musica='moderato',declaraciones=[
 dec(3763,'firme',presionar=L('3771:presumido 3773:advertencia 3775:nervioso 3777* 3779:comprension',**S),contra='plano',antes=['rearme'],prematura=L('3914:pensativo',**S),contraLineas='DOS_FILAS'),
 dec(3764,'cabizbajo',presionar=L('''
3785:normal 3787:firme 3789:habla 3791:presumido 3793*sfx=objetos 3795:firme,musica=null 3797*sfx=clac 3799:comprension 3801:entusiasmo 3803* 3805:nervioso 3807:habla 3809:alza
P 11000
3813:presumido,musica=moderato
''',**S)),
 dec(3765,'presumido',hasta='rearme',presionar=L('3819:normal 3821:presumido 3823:incredulidad 3825:entusiasmo 3827:nervios 3829:entusiasmo 3831* 3833:nervioso 3835:habla 3837:suplica,revela=rearme,marca=sabeCocina',**S)+[PARTE]),
 dict(texto='Activé el rearme automático en la cocina. Tarda cuatro minutos.',gesto='nervioso',oculta='rearme',presionar=L('3829:entusiasmo 3831* 3833:nervioso 3835:habla 3837:suplica',**S)+[PARTE],contra='plano',contraLineas='DOS_FILAS'),
 dec(3766,'firme',presionar=L('3845:normal 3847:entusiasmo 3849*sfx=golpe,tiembla=1 3851:nervioso 3853:advertencia 3855:firme 3857:firme 3859:nervioso 3861:suplica',**S)+elige(
    ('Insistir con los pies mojados',L('3865-3875 3865:firme 3867:firme 3869:firme 3871:firme 3873:ironia 3875:pensativo',**S)),
    ('Dejar que traiga el trapo',L('3879-3887 3879:comprension 3881:firme 3883:presumido 3885:preocupacion 3887:reposo',**S)))+[PARTE]),
 dec(3767,'firme',presionar=L('3893:normal 3895:firme 3897* 3899:cabizbajo 3901:normal 3903:firme',**S),
  responde={'diario':L('3984:pensativo 3986:firme 3988:normal 3990:presumido 3992:nervios',**S)})],
 pista=L('''
@no=sabeCocina 3920-3926 3920:decepcionada 3922:normal 3924:impaciente 3926:pensativa
@si=sabeCocina 3930-3938 3930:dibujando 3932:normal 3934:pensativa 3936:normal 3938:dibujando
''',**S))
POS3=L('''
3998:firme 4000:nervioso 4002:soberbia 4004:presumido
{escena:{quien:"juez", gesto:"preocupacion", espera:900, queda:300}}
A En la mesa del juez hay una segunda taza.
4008:entusiasmo,sfx=golpe 4010:firme 4012:firme 4014*sfx=objetos 4016:firme 4018*sfx=murmullo 4020:firme 4022:firme 4024:grito 4026:suplica 4028:nervios 4030:cabizbajo,musica=null,sfx=badum,velocidad=normal
4034:firme 4036:pensativo 4038:alza 4040:firme 4042:firme 4044:habla 4046:nervioso 4048:habla 4050:nervioso 4052:cabizbajo 4054* 4056:habla 4058*sfx=cronometro
{escena:{quien:"bertha", gesto:"cuenta", espera:500, queda:600}}
{reacciones:[["juez","mazo"]], sfx:"mazo", musica:"juicio", ms:1300}
4064:cuenta,sfx=cronometro 4066:incredulidad 4068:firme 4070*
''',**S)
T4=dict(punto='Testimonio 4',testimonio='La última orden',quien='bertha',musica='allegro',declaraciones=[
 dec(4072,'firme',presionar=L('4079-4087 4081:acusacion 4083:pregunta 4085* 4087:sorpresa',**S)),
 dec(4073,'acusacion',presionar=L('4093:firme 4095:acusacion 4097* 4099:sorpresa',**S)+elige(
    ('¿Por si se iba la qué?',L('4103-4115 4103:firme 4105:acusacion 4107:pregunta 4109:acusacion 4111:reposo 4113:sorpresa 4115:acusacion',**S)),
    ('Pasar a otra cosa',L('4119-4123 4119:normal 4121:acusacion 4123:pensativo',**S)))+L('@si=vioLana 4127:firme 4129:acusacion 4131:normal 4133:frustracion',**S),contra='gastadas',contraLineas=L('''
4191:firme 4193:sorpresa,sfx=shock 4195:confianza 4197:sorpresa 4199:frustracion 4201* 4203:frustracion,musica=null 4205:pregunta 4207:frustracion
''',**S)),
 dec(4074,'firme',presionar=L('4139-4149 4139:firme 4143:firme 4147:cuenta 4149:pensativo',**S)),
 dec(4075,'acusacion',presionar=L('4155-4173 4157:acusacion 4161:firme 4165:firme 4169:firme 4171:advertencia 4173:firme',**S))],
 pista=L('4179-4185 4179:pensativa 4181:normal 4183:entusiasmada 4185:inspirada',**S),
 responde={'carta':L('4213-4227 4215:sorpresa 4217* 4219:frustracion 4221:~ 4225:nervios 4227:pensativo',**S)})
POS4=L('''
4235:frustracion 4237:frustracion 4239:normal 4241:firme 4243:firme 4245:acusacion,sfx=badum,velocidad=normal
{toma:{img:V+"la_senal_de_stone.webp", sfx:"revelacion", ms:2400}}
A Levanta la palma, rígida. Esta vez la mano termina el gesto, empujando el aire hacia atrás.
{toma:{img:"negro", sale:300, ms:200}}
4249:cabizbajo,lugar=tribunal 4251:frustracion 4253:comprension 4255:habla 4257:reposo
A @muestra=PERFILES Dos siluetas de perfil. Bertha lleva el pelo recogido altísimo. La cabeza de Stone apenas le llega a la nariz.
4261:susurrando 4263:pensativo 4265:tension 4267* 4269:nervios
{quien:"justo", gesto:"pensativo", texto:"(¿Aceptamos que fue una confusión fácil?)"}
''',**S)
ELI=[('Sí. Pedir que termine el interrogatorio',False,L('4275:normal 4277* 4279:comprension 4281:nervioso 4283* 4285:nervios 4287:firme 4289* 4291:firme,velocidad=pausado 4293:pregunta 4295:firme 4297:advertencia 4299:firme 4301*',**S)),
 ('No. Mostrar las fichas de Stone y Cannon',False,L('''
{quien:"justo", gesto:"protesto", burbuja:"protesto", musica:null, enPose:true, espera:700, texto:"..."}
4309:sorprendida 4311:firme 4313*'''.replace('{quien:"justo", gesto:"protesto", burbuja:"protesto", musica:null, enPose:true, espera:700, texto:"..."}\n','')
,**S))]
ELI[1][2][0]=Raw(str(ELI[1][2][0]).replace('{quien:"remi"','{burbuja:"protesto", voz:"justo", musica:null, quien:"remi"'))
FIN=L('''
4317:firme,muestra=PERFILES 4319:pregunta,muestra=PERFILES 4321:firme 4323:cuenta,sfx=golpe 4325:confianza 4327* 4331:habla,espera=900 4333:normal 4335:habla 4337:firme 4339* 4341:susurrando 4343:normal 4345:nervios
{punto:"La lámina", escena:{quien:"hertz", gesto:"nervioso", espera:500, queda:500}}
4351:firme,muestra=LAM 4353:suplica,muestra=LAM 4355*muestra=LAM 4357:cabizbajo,muestra=LAM 4359:pensativa 4361:nervioso
4363:firme 4365:firme,muestra=LAM 4367:cuenta,sfx=golpe 4369:firme 4371*muestra=LAM2,sfx=objetos 4373:firme,muestra=LAM2 4375:firme,muestra=LAM2,velocidad=pausado,musica=null
4377* 4379:sorpresa 4381:nervioso 4383:frustracion 4385* 4387:orden,musica=null 4389:habla 4391:suplica,sfx=shock,velocidad=rapido 4393* 4395:suplica 4397:nervios 4399:cabizbajo
{musica:null, toma:{img:"negro", motor:null, sale:1400, ms:1200}}
{toma:{sfx:"cronometro", ms:2200}}
{letrero:["Continuará..."]}
''',**S)
