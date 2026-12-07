import { tousLesPrenoms, totalPoints, aMaitriseCompetence, projetsEnRetard, resumePromo } from "./06-imbriques.js"

// À ce stade tu sais écrire des tests complets.
// Écris tes propres describe et it pour chaque fonction.
// Pense aux cas limites : tableau vide, aucun résultat, un seul élément.

describe("tousLesPrenoms", () => {
  it("retourne tous les prénoms aplatis pour plusieurs personnes", () => {
    const personnes = [
      { prenoms: ["Alice", "Marie"] },
      { prenoms: ["Lucas"] },
      { prenoms: ["Chloé", "Léa", "Zoé"] },
    ];

    expect(tousLesPrenoms(personnes)).toEqual([
      "Alice",
      "Marie",
      "Lucas",
      "Chloé",
      "Léa",
      "Zoé",
    ]);
  });

  it("gère les personnes sans propriété prenoms, avec prenoms null ou un tableau vide", () => {
    const personnes = [
      {},
      { prenoms: null },
      { prenoms: [] },
      { prenoms: ["Paul"] },
    ];

    expect(tousLesPrenoms(personnes)).toEqual(["Paul"]);
  });

  it("retourne un tableau vide si la liste de personnes est vide", () => {
    expect(tousLesPrenoms([])).toEqual([]);
  });
});

describe("totalPoints", () => {
  it("calcule le total des notes pour chaque étudiante", () => {
    const etudiantes = [
      { nom: "Camille", notes: [12, 15, 13] },
      { nom: "Inès", notes: [18, 9, 14] },
    ];

    expect(totalPoints(etudiantes)).toEqual([
      { nom: "Camille", total: 40 },
      { nom: "Inès", total: 41 },
    ]);
  });

  it("retourne un total de 0 si le tableau de notes est vide", () => {
    const etudiantes = [{ nom: "Léa", notes: [] }];

    expect(totalPoints(etudiantes)).toEqual([{ nom: "Léa", total: 0 }]);
  });

  it("gère les notes décimales et négatives", () => {
    const etudiantes = [{ nom: "Sofia", notes: [10.5, -2, 4.5] }];

    expect(totalPoints(etudiantes)).toEqual([{ nom: "Sofia", total: 13 }]);
  });

  it("retourne un tableau vide si la liste d'étudiantes est vide", () => {
    expect(totalPoints([])).toEqual([]);
  });
});

describe("aMaitriseCompetence", () => {
  it("retourne les noms des étudiantes qui maîtrisent la compétence demandée", () => {
    const etudiantes = [
      { nom: "Camille", competences: ["JS", "SQL"] },
      { nom: "Inès", competences: ["Python", "SQL"] },
      { nom: "Léa", competences: ["HTML", "CSS"] },
    ];

    expect(aMaitriseCompetence(etudiantes, "SQL")).toEqual(["Camille", "Inès"]);
  });

  it("retourne un tableau vide si aucune étudiante ne maîtrise la compétence", () => {
    const etudiantes = [
      { nom: "Camille", competences: ["JS"] },
      { nom: "Inès", competences: ["Python"] },
    ];

    expect(aMaitriseCompetence(etudiantes, "Docker")).toEqual([]);
  });

  it("respecte la casse et les correspondances exactes", () => {
    const etudiantes = [
      { nom: "Camille", competences: ["JavaScript"] },
      { nom: "Inès", competences: ["javascript"] },
    ];

    expect(aMaitriseCompetence(etudiantes, "JavaScript")).toEqual(["Camille"]);
  });

  it("retourne un tableau vide si la liste d'étudiantes est vide", () => {
    expect(aMaitriseCompetence([], "JS")).toEqual([]);
  });
});

describe("projetsEnRetard", () => {
  it.todo("à compléter")
})

describe("resumePromo", () => {
  it.todo("à compléter")
})
