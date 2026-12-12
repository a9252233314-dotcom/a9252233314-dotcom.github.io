// The kinds of material inside the MeterYard collection, for its page and the configurator.
// Thickness is not in the supplier's papers: put it in "mm" and it appears next to the kind.
"use strict";
{
  const LEATHERS = [
    { id: "leather-k66", name: "K66", base: "PVC", look: "fine", mm: "" },
    { id: "leather-368", name: "368", base: "PU", look: "fine", mm: "" },
    { id: "leather-tianya", name: "TIANYA", base: "PU", look: "pebbled", mm: "" },
    { id: "leather-rongyue", name: "RONGYUE", base: "PU", look: "nubuck", mm: "" },
  ];
  const WORDS = {
    ru: { all: "Все", fabric: "Ткань", fabricTitle: "Мебельная ткань", fabricSpec: "100 % полиэстер · ширина 145 см · 430 г/м²",
          leather: "Кожа", leatherTitle: "Искусственная кожа", thickness: n => `толщина ${n} мм`,
          fine: "мелкое зерно", pebbled: "крупное зерно", nubuck: "матовая, под нубук" },
    en: { all: "All", fabric: "Fabric", fabricTitle: "Upholstery fabric", fabricSpec: "100% polyester · width 145 cm · 430 g/m²",
          leather: "Leather", leatherTitle: "Faux leather", thickness: n => `${n} mm thick`,
          fine: "fine grain", pebbled: "pebbled grain", nubuck: "matte, nubuck look" },
    hy: { all: "Բոլորը", fabric: "Գործվածք", fabricTitle: "Կահույքի գործվածք", fabricSpec: "100% պոլիէսթեր · լայնություն 145 սմ · 430 գ/մ²",
          leather: "Կաշի", leatherTitle: "Արհեստական կաշի", thickness: n => `հաստություն ${n} մմ`,
          fine: "մանր հատիկ", pebbled: "խոշոր հատիկ", nubuck: "փայլատ, նուբուկի նման" },
  };
  window.meterKinds = lang => {
    const word = WORDS[lang] || WORDS.ru;
    return {
      all: word.all,
      list: [
        { id: "meteryard", short: word.fabric, title: word.fabricTitle, spec: word.fabricSpec },
        ...LEATHERS.map(leather => ({
          id: leather.id,
          short: `${word.leather} ${leather.name}`,
          title: `${word.leatherTitle} ${leather.name}`,
          spec: [leather.base, leather.mm && word.thickness(leather.mm), word[leather.look]].filter(Boolean).join(" · "),
        })),
      ],
    };
  };
}
