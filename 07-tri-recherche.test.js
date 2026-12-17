import { rechercheLineaire, rechercheDict, triBulles, rechercheNative, triNatif, myIncludes, myIndexOf, myStartsWith } from "./07-tri-recherche.js"

// Fichier de test vide — tu écris tout.
// Pour chaque fonction, pense à tester :
// - le cas normal
// - la valeur absente / tableau vide
// - les cas limites (premier élément, dernier élément, un seul élément)

describe("rechercheLineaire", () => {
  it("recherche la valeur presente dans un tableau", () => {
    const tableau = [5, 3, 8, 4, 2];
    expect(rechercheLineaire(tableau, 2)).toBe(4)
  });

  it("recherche la valeur absente du tableau", () => {
    const tableau = [5, 3, 8, 4, 2];
    expect(rechercheLineaire(tableau, 7)).toBe(-1)
  });
})

describe("rechercheDict", () => {
  it("recherche la valeur presente dans un tableau", () => {
    const tableau = [1, 2, 3, 4, 5];
    expect(rechercheDict(tableau, 2)).toBe(1)
  });

  it("recherche la valeur presente dans un tableau", () => {
    const tableau = [1, 2, 3, 4, 5];
    expect(rechercheDict(tableau, 7)).toBe(-1)
  });
})

describe("triBulles", () => {
  it("Retourne un nouveau tableau trié", () => {
    const tableau = [5, 3, 8, 4, 2];
    expect(triBulles(tableau)).toEqual([2, 3, 4, 5, 8])
  });
})

describe("rechercheNative", () => {
  it.todo("à compléter")
})

describe("triNatif", () => {
  it.todo("à compléter")
})

describe("myIncludes", () => {
  it.todo("à compléter")
})

describe("myIndexOf", () => {
  it.todo("à compléter")
})

describe("myStartsWith", () => {
  it.todo("à compléter")
})
