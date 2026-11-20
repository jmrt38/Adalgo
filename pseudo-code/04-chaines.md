
# Chapitre 4 - Les chaines

## Exercice 1

VARIABLES

chaine : CHAINE

DEBUT

LIRE chaine
RETOURNER chaine APRES
L'AVOIR COUPER ET RANGER DANS UN TABLEAU,
ENSUITE, INVERSER LE TABLEAU
ENFIN, ASSEMBLER LES ELEMENT EN UNE SEULE CHAINE

FIN


## Exercice 2

VARIABLES

chaine : CHAINE

DEBUT

LIRE chaine

    SI chaine === chaine APRES
    L'AVOIR COUPER ET RANGER DANS UN TABLEAU,
    ENSUITE, INVERSER LE TABLEAU
    ENFIN, ASSEMBLER LES ELEMENT EN UNE SEULE CHAINE ALORS
    RETOURNER VRAI
    SINON
    RETOURNER FAUX
    FIN SI

FIN

## Exercice 3

VARIABLES

chaine : CHAINE
compteur : ENTIER
voyelles : CHAINE
tab : CHAINE []

DEBUT
Compteur ← 0
voyelles ← "aeiouy"
LIRE chaine
TAB ← chaine.toLowerCase().split("")

    POUR CHAQUE lettre de tab
        SI lettre EST INCLUSE DANS voyelles ALORS
        compteur++
        FIN SI
    FIN POUR

    RETOURNER compteur