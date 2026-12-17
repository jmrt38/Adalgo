## Exercice 1 — Recherche linéaire

VARIABLES

tableau : ENTIER []  
valeur : ENTIER  
i : ENTIER  

DEBUT

LIRE tableau  
LIRE valeur  

    POUR i DE 0 À tableau.length - 1

        SI tableau[i] = valeur ALORS
            RETOURNER i
        FIN SI

    FIN POUR

RETOURNER -1

FIN


## Exercice 2 — Recherche dichotomique

VARIABLES

tableau : ENTIER []  
valeur : ENTIER  
gauche : ENTIER  
droite : ENTIER  
milieu : ENTIER  

DEBUT

LIRE tableau  
LIRE valeur  

gauche ← 0  
droite ← tableau.length - 1  

    TANT QUE gauche <= droite

        milieu ← PARTIE ENTIÈRE DE ((gauche + droite) / 2)

        SI tableau[milieu] = valeur ALORS
            RETOURNER milieu
        FIN SI

        SI tableau[milieu] < valeur ALORS
            gauche ← milieu + 1
        SINON
            droite ← milieu - 1
        FIN SI

    FIN TANT QUE

RETOURNER -1

FIN


## Exercice 3 — Tri à bulles

VARIABLES

tableau : ENTIER []  
result : ENTIER []  
i : ENTIER  
j : ENTIER  
temp : ENTIER  

DEBUT

LIRE tableau  

result ← COPIE DE tableau

    POUR i DE 0 À result.length - 1

        POUR j DE 0 À result.length - i - 2

            SI result[j] > result[j + 1] ALORS

                temp ← result[j]
                result[j] ← result[j + 1]
                result[j + 1] ← temp

            FIN SI

        FIN POUR

    FIN POUR

RETOURNER result

FIN