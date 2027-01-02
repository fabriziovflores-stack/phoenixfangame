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
T1=dict(punto='Testimonio 1',testimonio='El registro del avión',quien='bluff',musica='moderato',
 entre=L('2988:sorpresa,musica=null 2990:risa 2992:habla,prueba=rifle 2997:nervios 2999:mesa,sfx=deskslam 3001:normal 3003 3005:derecha'.replace('2999:mesa,sfx=deskslam','2999:firme'),sala=True,voz=R),
 declaraciones=[dec(2983,'normal',presionar=L('3009-3027 3009:marca=maletaJuez 3011:normal 3013:pregunta 3015:normal 3017:pregunta 3019:nervios 3021:comprension 3023* 3025:comprension 3027:habla',**S)),
  dec(2984,'seriedad',presionar=L('3033-3055 3035:dos_dedos 3039:normal 3043:normal 3047* 3049:risa 3051:nervios 3053:seriedad 3055:recuperacion',sala=True,voz=R)),
  dec(2985,'dos_dedos',presionar=L('3061-3075 3063:normal 3067:seriedad,sfx=badum,velocidad=normal 3073:soberbia 3075:nervios',**S)),
  dec(2986,'testimonio',presionar=L('3081-3097 3083:normal 3087:risa 3089* 3091:seriedad 3093:normal 3097:burlona',**S),contra=['diario','copia'],
   contraLineas=L('''
3147:firme 3149*sfx=objetos 3151:normal 3153:normal 3155:confianza 3157:pregunta 3159:firme,sfx=revelacion 3161:documento
@si=rutaA 3169:documento 3171:normal 3175:nervios 3177:habla 3179:normal 3181:pensativo 3183:dibujando 3185:firme 3187:lectura 3189:preocupacion 3191:firme
@si=rutaB 3197:firme 3199*sfx=murmullo 3201:nervios 3203:confianza 3205:nervios
{si:"rutaB", quien:"fiscal", gesto:"acusacion", burbuja:"un-momento", musica:"suspenso", texto:"Has dicho que es de Stone."}
@si=rutaB 3211:firme 3213:soberbia 3215:nervios 3217:habla 3219:pensativo 3221:habla 3223*sfx=paginas 3225:nervios 3227:documento 3229:sorpresa,sfx=shock 3231:~ 3233:nervios 3235:argumento 3237:soberbia 3239:nervios
3243:soberbia,musica=null,sfx=badum,destello=true,velocidad=normal 3247:grito,sfx=shock 3249:sorpresa 3251:nervios 3253:seriedad 3255:habla 3257:grito 3259* 3261:seriedad 3263:advertencia 3265* 3267:preocupacion 3269* 3271:seriedad 3273:habla 3275:seriedad 3277* 3279:advertencia
A El secretario entrega a la defensa una copia de la página nueve con la foto del diario.
3283:normal 3285:habla
@si=rutaB 3289:habla 3291:acusacion 3293:nervios 3295:soberbia 3297:pensativo
@si=rutaA 3303:ironia 3305:normal 3307:risa 3309:nervios 3311:pensativo
3317:preocupacion,musica=suspenso 3319:nervios 3321* 3323:ironia 3325:~ 3327:firme 3329:nervios 3331:derecha,musica=null 3333:normal 3335:habla 3337:risa
''',sala=True))],
 responde={'fosforo':L('3103-3109 3105:normal 3111*',**S),'carta':L('3117-3127 3117:comprension 3119:~ 3121* 3123:nervios 3125:comprension 3127:pensativo',**S),
  'diario':L('3133-3137 3133:normal 3137:guino',**S)})

T2=dict(punto='Testimonio 2',testimonio='El diario',quien='bluff',musica='allegro',cierraCon=['arriba','vecino'],declaraciones=[
 dec(3341,'normal',presionar=L('3349-3365 3349:nervios 3351:sorprendida 3353:nervios 3355:ironia 3357:firme 3359:dos_dedos 3363:normal 3365:comprension,revela=arriba',**S)),
 dec(3342,'pensativo'.replace('pensativo','normal'),hasta='arriba',presionar=L('3373-3383 3375:risa 3377:nervios 3379:comprension 3381:confianza 3383:guino',**S)),
 dict(texto='Estaba en el compartimiento superior del asiento D3.',gesto='normal',oculta='arriba',presionar=L('3389-3403 3391:risa 3393:pensativo 3395:sorprendida 3397:grito 3399:normal 3401:pregunta 3403:seriedad',**S)),
 dec(3343,'seriedad',presionar=L('3409-3425 3411:normal 3415:seriedad 3417:advertencia 3419:nervios 3421:preocupacion 3423* 3425:preocupacion',**S)),
 dec(3344,'dos_dedos',presionar=L('3431-3443 3433:normal 3437:nervios 3441:nervios 3443:seriedad 3445* 3447:seriedad',**S)),
 dec(3345,'normal',presionar=L('3453-3469 3455:normal 3459:normal 3463:nervios 3465* 3467:nervios,revela=vecino 3469:pensativo',**S),contra='plano',antes=['arriba','vecino'],prematura=L('3473:pensativo',**S),contraLineas=[])])
DOC=dict(casos=[('libreta',True,L('3481:~ 3483:normal 3485:~ 3487:advertencia 3489:~ 3491:nervios',**S)),
 ('tarjeta',False,L('3499:documento 3501:normal 3503:confianza 3505:nervios 3507:sospecha 3509:nervios 3511* 3513* 3515:ironia'.replace('3507:sospecha','3507:normal'),**S)),
 ('nota',False,L('3527:documento 3525:risa 3529:dos_dedos 3531:confianza 3533:normal 3535:firme 3537:normal 3539:firme 3541:sorpresa 3543:nervios 3545:derrota'.replace('3527:documento 3525:risa','3525:risa 3527:firme'),**S))])
# El fiscal devuelve el mismo documento que recibió del jugador.
for documento, vuelve, pasos in DOC['casos']:
    if not vuelve:
        pasos.extend(L(f'3553:habla 3555*objeto={documento} 3557:argumento 3559:firme 3561*objeto={documento} 3563:soberbia 3565:pensativo',**S))
PAS=[('Avtomat Raskolnikov',True,L('3571:protesto 3573:habla 3575:nervios 3577:pensativo 3579:preocupacion 3581:habla 3583:nervios 3585:ironia 3587*',**S)),
 ('Bertha Cannon',True,L('3593:pregunta 3595:~ 3597:preocupacion 3599:nervios',**S)),
 ('Gean Hertz',False,L('''
3607:protesto,burbuja=protesto,enPose=true,espera=400,musica=null 3609:normal 3611:firme,musica=persecucion 3613:risa 3615:nervios 3617:grito,sfx=shock 3619:firme 3621:nervios 3623:~ 3625:mazo,sfx=mazo 3627:pensativo 3629:habla,musica=null 3631:nervios 3633:habla 3635:pensativo 3637:entusiasmada 3639:confianza 3641:soberbia 3643:normal 3645:argumento 3647:grito 3649:ironia 3651* 3653:nervios 3655:~ 3657:nervios 3659:~
''',**S))]
PRE3=L('''
{escena:{quien:"hertz", gesto:"firme", espera:500, queda:700}}
3665:firme,musica=juicio 3667:habla 3669:firme 3671:derecha 3673:firme 3675:pregunta 3677:firme 3679:pregunta 3681:firme 3683:advertencia,sfx=golpe 3685:entusiasmo 3687:pensativo
''',**S)
PARTE=L('A @no=parte @prueba=parte El secretario entrega a la defensa el parte de cabina.')[0]
T3=dict(punto='Testimonio 3',testimonio='Cuatro minutos',quien='hertz',musica='moderato',declaraciones=[
 dec(3689,'firme',presionar=L('3697:presumido 3699:advertencia 3701:nervioso 3703* 3705:comprension',**S),contra='plano',antes=['rearme'],prematura=L('3814:pensativo',**S),contraLineas=L('''
3820:firme 3822:nervioso 3824:firme 3826:nervioso 3828:normal 3830:suplica 3832:confianza 3834:entusiasmo,sfx=badum,velocidad=rapido 3836:incredulidad 3838:entusiasmo 3840:normal 3842:firme 3844:pensativa 3846:nervioso 3848:normal 3850* 3852:cabizbajo
''',**S)),
 dec(3690,'cabizbajo',presionar=L('''
3711:normal 3713:firme 3715:habla 3717:presumido 3719*sfx=objetos 3721:firme,musica=null 3723*sfx=clac 3725:comprension 3727:entusiasmo 3729* 3731:nervioso 3733:habla 3735:alza
P 11000
3739:presumido,musica=moderato
''',**S)),
 dec(3691,'presumido',hasta='rearme',presionar=L('3745:normal 3747:presumido 3749:incredulidad 3751:entusiasmo 3753:nervios 3755:entusiasmo 3757* 3759:nervioso 3761:habla 3763:suplica,revela=rearme',**S)+[PARTE]),
 dict(texto='Activé el rearme automático en la cocina. Tarda cuatro minutos.',gesto='nervioso',oculta='rearme',presionar=L('3755:entusiasmo 3757* 3759:nervioso 3761:habla 3763:suplica',**S)+[PARTE]),
 dec(3692,'firme',presionar=L('3771:normal 3773:entusiasmo 3775*sfx=golpe,tiembla=1 3777:nervioso 3779:advertencia 3781:firme 3783:firme 3785:nervioso 3787:suplica',**S)+[PARTE]),
 dec(3693,'firme',presionar=L('3793:normal 3795:firme 3797* 3799:cabizbajo 3801:normal 3803:firme',**S),
  responde={'diario':L('3858:pensativo 3860:firme 3862:normal 3864:presumido 3866:nervios',**S)})])
POS3=L('''
3872:firme 3874:nervioso 3876:soberbia 3878:presumido
{escena:{quien:"juez", gesto:"preocupacion", espera:900, queda:300}}
A En la mesa del juez hay una segunda taza.
3882:entusiasmo,sfx=golpe 3884:firme 3886:firme 3888*sfx=objetos 3890:firme 3892*sfx=murmullo 3894:firme 3896:firme 3898:grito 3900:suplica 3902:nervios 3904:cabizbajo,musica=null,sfx=badum,velocidad=normal
3908:firme 3910:pensativo 3912:alza 3914:firme 3916:firme 3918:habla 3920:nervioso 3922:habla 3924:nervioso 3926:cabizbajo 3928* 3930:habla 3932*sfx=cronometro
{escena:{quien:"bertha", gesto:"cuenta", espera:500, queda:600}}
{reacciones:[["juez","mazo"]], sfx:"mazo", musica:"juicio", ms:1300}
3938:cuenta,sfx=cronometro 3940:incredulidad 3942:firme 3944*
''',**S)
T4=dict(punto='Testimonio 4',testimonio='La última orden',quien='bertha',musica='allegro',declaraciones=[
 dec(3946,'firme',presionar=L('3953-3961 3955:acusacion 3957:pregunta 3959* 3961:sorpresa',**S)),
 dec(3947,'acusacion',presionar=L('3967:firme 3969:acusacion 3971* 3973:sorpresa',**S)+L('@si=vioLana 3977:firme 3979:acusacion 3981:pregunta 3983:frustracion',**S),contra='gastadas',contraLineas=L('''
4029:firme 4031:sorpresa,sfx=shock 4033:confianza 4035:sorpresa 4037:frustracion 4039* 4041:frustracion,musica=null 4043:pregunta 4045:frustracion
''',**S)),
 dec(3948,'firme',presionar=L('3989-3999 3989:firme 3993:firme 3997:cuenta 3999:pensativo',**S)),
 dec(3949,'acusacion',presionar=L('4005-4023 4007:acusacion 4011:firme 4015:firme 4019:firme 4021:advertencia 4023:firme',**S))],
 responde={'carta':L('4051-4065 4053:sorpresa 4055* 4057:frustracion 4059:~ 4063:nervios 4065:pensativo',**S)})
POS4=L('''
4073:frustracion 4075:frustracion 4077:normal 4079:firme 4081:firme 4083:acusacion,sfx=badum,velocidad=normal
{toma:{img:V+"la_senal_de_stone.webp", sfx:"revelacion", ms:2400}}
A Levanta la palma, rígida. Esta vez la mano termina el gesto, empujando el aire hacia atrás.
{toma:{img:"negro", sale:300, ms:200}}
4087:cabizbajo,lugar=tribunal 4089:frustracion 4091:comprension 4093:habla 4095:reposo
A @muestra=PERFILES Dos siluetas de perfil. Bertha lleva el pelo recogido altísimo. La cabeza de Stone apenas le llega a la nariz.
4099:susurrando 4101:pensativo 4103:tension 4105* 4107:nervios
{quien:"justo", gesto:"pensativo", texto:"(¿Aceptamos que fue una confusión fácil?)"}
''',**S)
ELI=[('Sí. Pedir que termine el interrogatorio',False,L('4113:normal 4115* 4117:comprension 4119:nervioso 4121* 4123:nervios 4125:firme 4127* 4129:firme,velocidad=pausado 4131:pregunta 4133:firme 4135:advertencia 4137:firme 4139*',**S)),
 ('No. Mostrar las fichas de Stone y Cannon',False,L('''
{quien:"justo", gesto:"protesto", burbuja:"protesto", musica:null, enPose:true, espera:700, texto:"..."}
4147:sorprendida 4149:firme 4151*'''.replace('{quien:"justo", gesto:"protesto", burbuja:"protesto", musica:null, enPose:true, espera:700, texto:"..."}\n','')
,**S))]
ELI[1][2][0]=Raw(str(ELI[1][2][0]).replace('{quien:"remi"','{burbuja:"protesto", voz:"justo", musica:null, quien:"remi"'))
FIN=L('''
4155:firme,muestra=PERFILES 4157:pregunta,muestra=PERFILES 4159:firme 4161:cuenta,sfx=golpe 4163:confianza 4165* 4169:habla,espera=900 4171:normal 4173:habla 4175:firme 4177* 4179:susurrando 4181:normal 4183:nervios
{punto:"La lámina", escena:{quien:"hertz", gesto:"nervioso", espera:500, queda:500}}
4189:firme,muestra=LAM 4191:suplica,muestra=LAM 4193*muestra=LAM 4195:cabizbajo,muestra=LAM 4197:pensativa 4199:nervioso
4201:firme 4203:firme,muestra=LAM 4205:cuenta,sfx=golpe 4207:firme 4209*muestra=LAM2,sfx=objetos 4211:firme,muestra=LAM2 4213:firme,muestra=LAM2,velocidad=pausado,musica=null
4215* 4217:sorpresa 4219:nervioso 4221:frustracion 4223* 4225:orden,musica=null 4227:habla 4229:suplica,sfx=shock,velocidad=rapido 4231* 4233:suplica 4235:nervios 4237:cabizbajo
{musica:null, toma:{img:"negro", motor:null, sale:1400, ms:1200}}
{toma:{sfx:"cronometro", ms:2200}}
{letrero:["Continuará..."]}
''',**S)
