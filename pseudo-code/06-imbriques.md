# Chapitre 06 - Imbriques

## Exercice 1

DEBUT
LIRE personnes
tabPrenoms ← []

POUR CHAQUE personne DE personnes FAIRE
    POUR CHAQUE prenom DE (personne.prenoms OU []) FAIRE
        AJOUTER prenom A tabPrenoms
    FIN POUR
FIN POUR

RETOURNER tabPrenoms
FIN

## Exercice 2

DEBUT
LIRE etudiantes
resultats ← []

POUR CHAQUE etudiante DE etudiantes FAIRE
    total ← 0

    POUR CHAQUE note DE etudiante.notes FAIRE
        total ← total + note
    FIN POUR

    AJOUTER { nom: etudiante.nom, total: total } A resultats
FIN POUR

RETOURNER resultats
FIN

## Exercice 3

DEBUT
LIRE etudiantes, competence
etudianteQuiMaitrise ← []

POUR CHAQUE etudiante DE etudiantes FAIRE
    POUR CHAQUE competenceEtudiante DE etudiante.competences FAIRE
        SI competenceEtudiante == competence ALORS
            AJOUTER etudiante.nom A etudianteQuiMaitrise
        FIN SI
    FIN POUR
FIN POUR

RETOURNER etudianteQuiMaitrise
FIN