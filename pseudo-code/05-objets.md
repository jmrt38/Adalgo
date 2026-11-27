# Chapitre 05 - Objets

## Exercice 1

VARIABLES

personne : OBJET  
prenom : CHAINE  
nom : CHAINE  

DEBUT

LIRE personne

prenom ← personne.prenom  
nom ← personne.nom  

RETOURNER prenom + " " + nom

FIN


## Exercice 2

VARIABLES

personnes : OBJET []  
ageMin : ENTIER  
personne : OBJET  
bonAge : OBJET []  

DEBUT

bonAge ← []

LIRE personnes  
LIRE ageMin  

POUR CHAQUE personne de personnes

    SI personne.age >= ageMin ALORS
        AJOUTER personne À LA FIN DE bonAge
    FIN SI

FIN POUR

RETOURNER bonAge

FIN


## Exercice 3

VARIABLES

personnes : OBJET []  

DEBUT

LIRE personnes

TRIER personnes PAR ORDRE ALPHABÉTIQUE SELON personne.nom

RETOURNER personnes

FIN