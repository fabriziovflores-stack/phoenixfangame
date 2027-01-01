from lib import *
LOB=L('''
{musica:null, toma:{img:"negro", sale:900, ms:300}}
{punto:"23 de mayo", letrero:["23 de mayo","09:42","Tribunales de Justicia"]}
{escena:{fondo:ACUSADOS}}
2604:musica=lobby 2606
{aparece:"remi", gesto:"entusiasmada", ms:400}
2608:entusiasmada 2610 2612:burlona 2614 2616:orgullosa 2618 2620* 2622 2624:normal 2626
{aparece:"reaper", sale:true, gesto:"firme"}
2630:saludo 2632:normal 2634:firme 2636-2638 2640:firme 2642-2644 2646:firme 2648 2650:nervioso 2652:nervioso 2654* 2656-2662 2660:firme 2664:cabizbajo 2666 2668:nervioso 2670 2672:firme 2674-2676 2678:cabizbajo 2680
A @si=rutaA Cross abre la copia por el título.
A @si=rutaB Cross deja la mano sobre el bolsillo, sin sacar nada.
2684:nervioso 2686 2688:firme 2690 2692:cabizbajo
2694*sfx=clac 2696:impaciente 2698:nervioso 2700:normal 2702*sfx=lapiz 2704:entusiasmada 2706:entusiasmo 2708* 2710:normal 2712:firme 2714:entusiasmada 2716:nervioso 2718*sfx=puerta 2720:suplica 2722 2724:cabizbajo 2726:firme
{aparece:"remi", sale:true, gesto:"normal", sfx:"puerta"}
2730:normal 2732 2734:burlona 2736 2738* 2740:satisfecha 2742 2744*sfx=puerta
'''.replace('2740:satisfecha','2740:normal'))
S=dict(sala=True)
R=('Reaper','Secretario','Hertz','Bertha')
APE=L('''
{escena:{sonido:"murmullo", espera:2600, corte:true}, musica:null}
2750:mazo,punto=El_juicio,lugar=tribunal,sfx=mazo,musica=juicio 2752:comprension 2754:confianza 2756:orgullosa 2758:pensativo 2760:susurrando 2762:pregunta 2764:confianza 2766:derecha
{vacia:"fiscalia", ms:1800}
2770:preocupacion 2772:derecha
2774:normal 2776:pensativo 2778:orden
@alias=rival 2784:acusacion,burbuja=protesto 2786:sorpresa 2788* 2790:ironia 2792:sorpresa 2794:habla 2796:pregunta 2798:habla 2800* 2802:comprension 2804:habla 2806* 2808:comprension
2810:habla 2812:susurrando 2814:normal 2816:normal 2818* 2820:habla 2822:normal 2824:pensativo 2826:habla 2828:soberbia 2830:firme 2832:ironia 2834* 2836:enfadada 2838:nervios 2840:habla 2842:normal 2844:habla 2846* 2848:dibujando
2850:acusacion,velocidad=rapido,sfx=golpe 2852* 2854:habla 2856:habla 2858:orden 2860:argumento,musica=juicio
@puesto=x 2862*
'''.replace('@puesto=x 2862*','').replace('2778:orden','2778:orden'),sala=True,voz=('Secretario',))+L('''
{escena:{quien:"reaper", gesto:"firme", espera:200, queda:400}}
2862* 2864:habla 2866* 2868:habla 2870* 2872:saludo 2874* 2876:lectura,prueba=autopsia 2881:habla 2883:argumento 2885:incredulidad 2887:soberbia,prueba=planobodega 2892:soberbia 2894* 2896:nervioso 2898:nervios 2900:habla,prueba=foto
2907:protesto,burbuja=protesto 2909:sorpresa 2911:ironia 2913:nervios 2915:argumento 2917:pregunta 2919:soberbia,sfx=badum,velocidad=normal 2921:nervios 2923:ironia 2925* 2927:ironia 2929:normal 2931:risa 2933:pensativo 2935:habla,musica=null 2937-2941 2937:habla 2939:habla 2941:habla 2943:sorpresa 2945:habla 2947:comprension 2949:habla 2951:pregunta 2953* 2955:habla 2957 2959:habla 2961:suplica 2963:habla 2965* 2967:pensativo 2969:susurrando 2971:normal 2973:dibujando 2975:habla,musica=juicio
{escena:{quien:"bluff", gesto:"saludo", espera:500, queda:900}}
2979:saludo 2981:comprension 2983:dos_dedos 2985:habla 2987:nervios 2989* 2991:habla 2993:normal 2995:acusacion 2997* 2999:burlona
''',sala=True,voz=('Secretario',))
def dec(n,g,**k): return dict(texto=limpia(re.sub(r'^> \d+\\?\. ','',M[n]).strip()),gesto=g,**k)
T1=dict(punto='Testimonio 1',testimonio='El registro del avión',quien='bluff',musica='moderato',
 entre=L('3008:sorpresa,musica=null 3010:risa 3012:habla,prueba=rifle 3017:nervios 3019:mesa,sfx=deskslam 3021:normal 3023 3025:derecha'.replace('3019:mesa,sfx=deskslam','3019:firme'),sala=True,voz=R),
 declaraciones=[dec(3003,'normal',presionar=L('3029-3047 3031:normal 3033:pregunta 3035:normal 3037:pregunta 3039:nervios 3041:comprension 3043* 3045:comprension 3047:habla',**S)),
  dec(3004,'seriedad',presionar=L('3053-3075 3055:dos_dedos 3059:normal 3063:normal 3067* 3069:risa 3071:nervios 3073:seriedad 3075:recuperacion',sala=True,voz=R)),
  dec(3005,'dos_dedos',presionar=L('3081-3095 3083:normal 3087:seriedad,sfx=badum,velocidad=normal 3093:soberbia 3095:nervios',**S)),
  dec(3006,'testimonio',presionar=L('3101-3117 3103:normal 3107:risa 3109* 3111:seriedad 3113:normal 3117:burlona',**S),contra=['diario','copia'],
   contraLineas=L('''
3171:firme 3173*sfx=objetos 3175:normal 3177:normal 3179:confianza 3181:pregunta 3183:firme,sfx=revelacion 3185:documento
@si=rutaA 3193:documento 3195:normal 3199:nervios 3201:habla 3203:normal 3205:pensativo 3207:dibujando 3209:firme 3211:lectura 3213:preocupacion 3215:firme
@si=rutaB 3221:firme 3223*sfx=murmullo 3225:nervios 3227:confianza 3229:nervios
{si:"rutaB", quien:"fiscal", gesto:"acusacion", burbuja:"un-momento", musica:"suspenso", texto:"Has dicho que es de Stone."}
@si=rutaB 3235:firme 3237:soberbia 3239:nervios 3241:habla 3243:pensativo 3245:habla 3247*sfx=paginas 3249:nervios 3251:documento 3253:sorpresa,sfx=shock 3255:~ 3257:nervios 3259:argumento 3261:soberbia 3263:nervios
3267:soberbia,musica=null,sfx=badum,destello=true,velocidad=normal 3271:grito,sfx=shock 3273:sorpresa 3275:nervios 3277:seriedad 3279:habla 3281:grito 3283* 3285:seriedad 3287:advertencia 3289* 3291:preocupacion 3293* 3295:seriedad 3297:habla 3299:seriedad 3301* 3303:advertencia
A El secretario entrega a la defensa una copia de la página nueve con la foto del diario.
3307:normal 3309:habla
@si=rutaB 3313:habla 3315:acusacion 3317:nervios 3319:soberbia 3321:pensativo
@si=rutaA 3327:ironia 3329:normal 3331:risa 3333:nervios 3335:pensativo
3341:preocupacion,musica=suspenso 3343:nervios 3345* 3347:ironia 3349:~ 3351:firme 3353:nervios 3355:derecha,musica=null 3357:normal 3359:habla 3361:risa
''',sala=True))],
 responde={'fosforo':L('3123-3129 3125:normal 3131*',**S),'carta':L('3137-3147 3137:comprension 3139:~ 3141* 3143:nervios 3145:comprension 3147:pensativo',**S),
  'diario':L('3153-3157 3153:normal 3157:guino 3159* 3161:saludo',**S)})

T2=dict(punto='Testimonio 2',testimonio='El diario',quien='bluff',musica='allegro',cierraCon=['arriba','vecino'],declaraciones=[
 dec(3365,'normal',presionar=L('3373-3389 3373:nervios 3375:sorprendida 3377:nervios 3379:ironia 3381:firme 3383:dos_dedos 3387:normal 3389:comprension,revela=arriba',**S)),
 dec(3366,'pensativo'.replace('pensativo','normal'),hasta='arriba',presionar=L('3397-3407 3399:risa 3401:nervios 3403:comprension 3405:confianza 3407:guino',**S)),
 dict(texto='Estaba en el compartimiento superior del asiento D3.',gesto='normal',oculta='arriba',presionar=L('3413-3427 3415:risa 3417:pensativo 3419:sorprendida 3421:grito 3423:normal 3425:pregunta 3427:seriedad',**S)),
 dec(3367,'seriedad',presionar=L('3433-3449 3435:normal 3439:seriedad 3441:advertencia 3443:nervios 3445:preocupacion 3447* 3449:preocupacion',**S)),
 dec(3368,'dos_dedos',presionar=L('3455-3467 3457:normal 3461:nervios 3465:nervios 3467:seriedad 3469* 3471:seriedad',**S)),
 dec(3369,'normal',presionar=L('3477-3493 3479:normal 3483:normal 3487:nervios 3489* 3491:nervios,revela=vecino 3493:pensativo',**S),contra='plano',antes=['arriba','vecino'],contraLineas=[])])
DOC=dict(casos=[('libreta',True,L('3503:~ 3505:normal 3507:~ 3509:advertencia 3511:~ 3513:nervios',**S)),
 ('tarjeta',False,L('3521:documento 3523:normal 3525:confianza 3527:nervios 3529:sospecha 3531:nervios 3533* 3535* 3537:ironia'.replace('3529:sospecha','3529:normal'),**S)),
 ('nota',False,L('3549:documento 3547:risa 3551:dos_dedos 3553:confianza 3555:normal 3557:firme 3559:normal 3561:firme 3563:sorpresa 3565:nervios 3567:derrota'.replace('3549:documento 3547:risa','3547:risa 3549:firme'),**S))])
SEG=L('3575:habla 3577* 3579:argumento 3581:firme 3583* 3585:soberbia 3587:pensativo',**S)
PAS=[('Avtomat Raskolnikov',True,L('3593:protesto 3595:habla 3597:nervios 3599:pensativo 3601:preocupacion 3603:habla 3605:nervios 3607:ironia 3609*',**S)),
 ('Bertha Cannon',True,L('3615:pregunta 3617:~ 3619:preocupacion 3621:nervios',**S)),
 ('Gean Hertz',False,L('''
3629:protesto,burbuja=protesto,enPose=true,espera=400,musica=null 3631:normal 3633:firme,musica=persecucion 3635:risa 3637:nervios 3639:grito,sfx=shock 3641:firme 3643:nervios 3645:~ 3647:mazo,sfx=mazo 3649:pensativo 3651:habla,musica=null 3653:nervios 3655:habla 3657:pensativo 3659:entusiasmada 3661:confianza 3663:soberbia 3665:normal 3667:argumento 3669:grito 3671:ironia 3673* 3675:nervios 3677:~ 3679:nervios 3681:~
''',**S))]
PRE3=L('''
{escena:{quien:"hertz", gesto:"firme", espera:500, queda:700}}
3687:firme,musica=juicio 3689:habla 3691:firme 3693:derecha 3695:firme 3697:pregunta 3699:firme 3701:pregunta 3703:firme 3705:advertencia,sfx=golpe 3707:entusiasmo 3709:pensativo
''',**S)
PARTE=Raw('{no:"parte", nombre:"", clase:"acotacion", prueba:"parte", texto:"El secretario entrega a la defensa el parte de cabina."}')
T3=dict(punto='Testimonio 3',testimonio='Cuatro minutos',quien='hertz',musica='moderato',declaraciones=[
 dec(3711,'firme',presionar=L('3719:presumido 3721:advertencia 3723:nervioso 3725* 3727:comprension',**S),contra='plano',antes=['rearme'],contraLineas=L('''
3840:firme 3842:nervioso 3844:firme 3846:nervioso 3848:normal 3850:suplica 3852:confianza 3854:entusiasmo,sfx=badum,velocidad=rapido 3856:incredulidad 3858:entusiasmo 3860:normal 3862:firme 3864:pensativa 3866:nervioso 3868:normal 3870* 3872:cabizbajo
''',**S)),
 dec(3712,'cabizbajo',presionar=L('''
3733:normal 3735:firme 3737:habla 3739:presumido 3741*sfx=objetos 3743:firme,musica=null 3745*sfx=clac 3747:comprension 3749:entusiasmo 3751* 3753:nervioso 3755:habla 3757:alza
P 11000
3761:presumido,musica=moderato
''',**S)),
 dec(3713,'presumido',hasta='rearme',presionar=L('3767:normal 3769:presumido 3771:incredulidad 3773:entusiasmo 3775:nervios 3777:entusiasmo 3779* 3781:nervioso 3783:habla 3785:suplica,revela=rearme',**S)+[PARTE]),
 dict(texto='Activé el rearme automático en la cocina. Tarda cuatro minutos.',gesto='nervioso',oculta='rearme',presionar=L('3777:entusiasmo 3779* 3781:nervioso 3783:habla 3785:suplica',**S)+[PARTE]),
 dec(3714,'firme',presionar=L('3793:normal 3795:entusiasmo 3797*sfx=golpe,tiembla=1 3799:nervioso 3801:advertencia 3803:firme 3805:firme 3807:nervioso 3809:suplica',**S)+[PARTE]),
 dec(3715,'firme',presionar=L('3815:normal 3817:firme 3819* 3821:cabizbajo 3823:normal 3825:firme',**S),
  responde={'diario':L('3878:pensativo 3880:firme 3882:normal 3884:presumido 3886:nervios',**S)})])
POS3=L('''
3892:firme 3894:nervioso 3896:soberbia 3898:presumido
{escena:{quien:"juez", gesto:"preocupacion", espera:900, queda:300}}
A En la mesa del juez hay una segunda taza.
3902:entusiasmo,sfx=golpe 3904:firme 3906:firme 3908*sfx=objetos 3910:firme 3912*sfx=murmullo 3914:firme 3916:firme 3918:grito 3920:suplica 3922:nervios 3924:cabizbajo,musica=null,sfx=badum,velocidad=normal
3928:firme 3930:pensativo 3932:alza 3934:firme 3936:firme 3938:habla 3940:nervioso 3942:habla 3944:nervioso 3946:cabizbajo 3948* 3950:habla 3952*sfx=cronometro
{escena:{quien:"bertha", gesto:"cuenta", espera:500, queda:600}}
{reacciones:[["juez","mazo"]], sfx:"mazo", musica:"juicio", ms:1300}
3958:cuenta,sfx=cronometro 3960:incredulidad 3962:firme 3964*
''',**S)
T4=dict(punto='Testimonio 4',testimonio='La última orden',quien='bertha',musica='allegro',declaraciones=[
 dec(3966,'firme',presionar=L('3973-3981 3975:acusacion 3977:pregunta 3979* 3981:sorpresa',**S)),
 dec(3967,'acusacion',presionar=L('3987:firme 3989:acusacion 3991* 3993:sorpresa',**S),contra='gastadas',contraLineas=L('''
4039:firme 4041:sorpresa,sfx=shock 4043:confianza 4045:sorpresa 4047:frustracion 4049* 4051:frustracion,musica=null 4053:pregunta 4055:frustracion
''',**S)),
 dec(3968,'firme',presionar=L('3999-4009 3999:firme 4003:firme 4007:cuenta 4009:pensativo',**S)),
 dec(3969,'acusacion',presionar=L('4015-4033 4017:acusacion 4021:firme 4025:firme 4029:firme 4031:advertencia 4033:firme',**S))],
 responde={'carta':L('4061-4075 4063:sorpresa 4065* 4067:frustracion 4069:~ 4073:nervios 4075:pensativo',**S)})
POS4=L('''
4083:frustracion 4085:frustracion 4087:normal 4089:firme 4091:firme 4093:acusacion,sfx=badum,velocidad=normal
{toma:{img:V+"la_senal_de_stone.webp", sfx:"revelacion", ms:2400}}
A Levanta la palma, rígida. Esta vez la mano termina el gesto, empujando el aire hacia atrás.
{toma:{img:"negro", sale:300, ms:200}}
4097:cabizbajo,lugar=tribunal 4099:frustracion 4101:comprension 4103:habla 4105:reposo
A @muestra=PERFILES Dos siluetas de perfil. Bertha lleva el pelo recogido altísimo. La cabeza de Stone apenas le llega a la nariz.
4109:susurrando 4111:pensativo 4113:tension 4115* 4117:nervios
{quien:"justo", gesto:"pensativo", texto:"(¿Aceptamos que fue una confusión fácil?)"}
''',**S)
ELI=[('Sí. Pedir que termine el interrogatorio',False,L('4123:normal 4125* 4127:comprension 4129:nervioso 4131* 4133:nervios 4135:firme 4137* 4139:firme,velocidad=pausado 4141:pregunta 4143:firme 4145:advertencia 4147:firme 4149*',**S)),
 ('No. Mostrar las fichas de Stone y Cannon',False,L('''
{quien:"justo", gesto:"protesto", burbuja:"protesto", musica:null, enPose:true, espera:700, texto:"..."}
4157:sorprendida 4159:firme 4161*'''.replace('{quien:"justo", gesto:"protesto", burbuja:"protesto", musica:null, enPose:true, espera:700, texto:"..."}\n','')
,**S))]
ELI[1][2][0]=Raw(str(ELI[1][2][0]).replace('{quien:"remi"','{burbuja:"protesto", voz:"justo", musica:null, quien:"remi"'))
FIN=L('''
4165:firme,muestra=PERFILES 4167:pregunta,muestra=PERFILES 4169:firme 4171:cuenta,sfx=golpe 4173:confianza 4175* 4179:habla,espera=900 4181:normal 4183:habla 4185:firme 4187* 4189:susurrando 4191:normal 4193:nervios
{punto:"La lámina", escena:{quien:"hertz", gesto:"nervioso", espera:500, queda:500}}
4199:firme,muestra=LAM 4201:suplica,muestra=LAM 4203*muestra=LAM 4205:cabizbajo,muestra=LAM 4207:pensativa 4209:nervioso
4211:firme 4213:firme,muestra=LAM 4215:cuenta,sfx=golpe 4217:firme 4219*muestra=LAM2,sfx=objetos 4221:firme,muestra=LAM2 4223:firme,muestra=LAM2,velocidad=pausado,musica=null
4225* 4227:sorpresa 4229:nervioso 4231:frustracion 4233* 4235:orden,musica=null 4237:habla 4239:suplica,sfx=shock,velocidad=rapido 4241* 4243:suplica 4245:nervios 4247:cabizbajo
{musica:null, toma:{img:"negro", motor:null, sale:1400, ms:1200}}
{toma:{sfx:"cronometro", ms:2200}}
{letrero:["Continuará..."]}
''',**S)
