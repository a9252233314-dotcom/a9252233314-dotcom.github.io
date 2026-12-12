// The kinds of material inside the MeterYard collection, for its page and the configurator.
// Thickness is not in the supplier's papers: put it in "mm" and it appears next to the kind.
"use strict";
{
  const LEATHERS = [
    { id: "leather-k66", name: "K66", base: "PVC", look: "fine", mm: "" },
    { id: "leather-368", name: "368", base: "PU", look: "fine", mm: "" },
    { id: "leather-tianya", name: "TY", base: "PU", look: "pebbled", mm: "" },
    { id: "leather-rongyue", name: "RY", base: "PU", look: "nubuck", mm: "" },
  ];
  const WORDS = {
    ru: { all: "Все", fabricSpec: "Мебельная ткань · 100 % полиэстер · ширина 145 см · 430 г/м²",
          leather: "Искусственная кожа", thickness: n => `толщина ${n} мм`,
          fine: "мелкое зерно", pebbled: "крупное зерно", nubuck: "матовая, под нубук" },
    en: { all: "All", fabricSpec: "Upholstery fabric · 100% polyester · width 145 cm · 430 g/m²",
          leather: "Faux leather", thickness: n => `${n} mm thick`,
          fine: "fine grain", pebbled: "pebbled grain", nubuck: "matte, nubuck look" },
    hy: { all: "Բոլորը", fabricSpec: "Կահույքի գործվածք · 100% պոլիէսթեր · լայնություն 145 սմ · 430 գ/մ²",
          leather: "Արհեստական կաշի", thickness: n => `հաստություն ${n} մմ`,
          fine: "մանր հատիկ", pebbled: "խոշոր հատիկ", nubuck: "փայլատ, նուբուկի նման" },
  };
  // links made while the codes carried the supplier's names still open the same shade
  const address = new URL(location.href);
  for (const key of ["color", "set"]) {
    const value = address.searchParams.get(key);
    if (/(TIANYA|RONGYUE)-\d/.test(value || "")) {
      address.searchParams.set(key, value.replace(/TIANYA-(?=\d)/g, "TY-").replace(/RONGYUE-(?=\d)/g, "RY-"));
      history.replaceState(history.state, "", address);
    }
  }
  window.meterKinds = lang => {
    const word = WORDS[lang] || WORDS.ru;
    return {
      all: word.all,
      list: [
        { id: "meteryard", title: "MeterYard WD24107A", spec: word.fabricSpec },
        ...LEATHERS.map(leather => ({
          id: leather.id,
          title: `MeterYard ${leather.name}`,
          spec: [word.leather, leather.base, leather.mm && word.thickness(leather.mm), word[leather.look]].filter(Boolean).join(" · "),
        })),
      ].map(kind => ({ ...kind, short: kind.title })),
    };
  };
}
