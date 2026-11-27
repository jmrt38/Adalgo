import { fullName, filtrerParAge, trierParNom, grouperParVille, statistiques, prixTotal, plusCher } from "./05-objets.js"

// Les fonctions retournent des objets et des tableaux d'objets.
// Utilise .toBe() pour une string, .toEqual() pour un objet ou un tableau.
// Plus d'indications sur les cas — choisis toi-même ce qui est pertinent à tester.

describe("fullName", () => {
  it("Retourne le nom complet", () => {
    expect(fullName({ prenom: "Ada", nom: "Lovelace" })).toEqual("Ada Lovelace")
  })
  it("Retourne un message d'erreur si l'objet est vide", () => {
    expect(fullName({})).toEqual("l'objet est vide")
  })
})

describe("filtrerParAge", () => {
  const personnes = [
    { prenom: "Julien", age: 28 },
    { prenom: "Thomas", age: 15 },
    { prenom: "Marie", age: 32 },
    { prenom: "Antoine", age: 18 }
  ];

  it("retourne uniquement les personnes ayant l'âge minimum ou plus", () => {
    expect(filtrerParAge(personnes, 18)).toEqual([
      { prenom: "Julien", age: 28 },
      { prenom: "Marie", age: 32 },
      { prenom: "Antoine", age: 18 }
    ]);
  });

  it("retourne un tableau vide si aucune personne ne correspond", () => {
    expect(filtrerParAge(personnes, 40)).toEqual([]);
  });

  it("retourne un tableau vide si le tableau de personnes est vide", () => {
    expect(filtrerParAge([], 18)).toEqual([]);
  });
});

describe("trierParNom", () => {
  const personnes = [
    { prenom: "Julien", nom: "Maret" },
    { prenom: "Thomas", nom: "Dupont" },
    { prenom: "Marie", nom: "Bernard" },
    { prenom: "Antoine", nom: "Martin" }
  ];

  it("trie les personnes par ordre alphabétique de leur nom", () => {
  expect(trierParNom([...personnes])).toEqual([
    { prenom: "Marie", nom: "Bernard" },
    { prenom: "Thomas", nom: "Dupont" },
    { prenom: "Julien", nom: "Maret" },
    { prenom: "Antoine", nom: "Martin" }
  ]);
});

  it("retourne un tableau vide si le tableau de personnes est vide", () => {
    expect(trierParNom([])).toEqual([]);
  });

  it("retourne un tableau contenant une seule personne sans modification", () => {
    expect(trierParNom([{ prenom: "Julien", nom: "Maret" }])).toEqual([
      { prenom: "Julien", nom: "Maret" }
    ]);
  });
});

// [FACULTATIF]
describe("grouperParVille", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("statistiques", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("prixTotal", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("plusCher", () => {
  it.todo("à compléter")
})
