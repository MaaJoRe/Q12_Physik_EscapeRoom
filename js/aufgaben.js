/* Texte und Aufgaben. Lösungen und Hinweise stehen verschleiert in "geheim". */
window.AUFGABEN = {
 "konfig": {
  "minuten": 30,
  "strafeAnsatz": 1,
  "strafeLoesung": 2,
  "loesungAbMinuten": 2
 },
 "raeume": [
  {
   "id": "r1",
   "name": "Feldgasse",
   "thema": "Elektrisches Feld",
   "plan": 8,
   "einleitung": "In der ersten Gasse ist alles dunkel. Zwei Buden hängen hier am Netz. Bringt beide zum Leuchten, dann bekommt die nächste Gasse wieder Spannung.",
   "zahl": {
    "name": "Ziffer 1",
    "wert": 1
   },
   "fertig": "Die Feldgasse leuchtet. Unter der Theke klebt ein Zettel mit einer Ziffer: 1. Sie steht jetzt oben in eurer Codeleiste.",
   "raetsel": [
    {
     "id": "sterne",
     "titel": "Strohsterne",
     "minuten": 3,
     "grafik": "feldbilder",
     "text": "<p>Vier Strohsterne zeigen Feldlinienbilder. Auf den Preisschildern stehen fünf Bezeichnungen, eine bleibt übrig.</p><p>Welches Schild gehört zu welchem Bild?</p>",
     "plus": "Du übernimmst die Bilder A und B.",
     "minus": "Du übernimmst die Bilder C und D.",
     "wartezeit": 12,
     "felder": [
      {
       "id": "A",
       "typ": "auswahl",
       "label": "Bild A",
       "optionen": [
        "homogenes Feld",
        "positive Punktladung",
        "negative Punktladung",
        "Dipol",
        "zwei gleichnamige Ladungen"
       ]
      },
      {
       "id": "B",
       "typ": "auswahl",
       "label": "Bild B",
       "optionen": [
        "homogenes Feld",
        "positive Punktladung",
        "negative Punktladung",
        "Dipol",
        "zwei gleichnamige Ladungen"
       ]
      },
      {
       "id": "C",
       "typ": "auswahl",
       "label": "Bild C",
       "optionen": [
        "homogenes Feld",
        "positive Punktladung",
        "negative Punktladung",
        "Dipol",
        "zwei gleichnamige Ladungen"
       ]
      },
      {
       "id": "D",
       "typ": "auswahl",
       "label": "Bild D",
       "optionen": [
        "homogenes Feld",
        "positive Punktladung",
        "negative Punktladung",
        "Dipol",
        "zwei gleichnamige Ladungen"
       ]
      }
     ],
     "geheim": "IKLJpYpnTDDkiveJNX1DvImUnGpQCKuC8bo/eEXk3ruURyAE6sf5uEYkCbCb/kIEcVL737hlXScF/Z2yckI6AvehgX9BM1uy4awvCHUG1qOCMFI2Gs2qhn1ZMOvAqdFaWgTwxKiRdxwepI+0knQtA/mS76FkZg/r37zfGGUvs5r5d0A4G7aD/HNHPhvj1ZdjCwAA9NSQZU83DfOlxSATIh7Yscg1Fgody6mYZhc+5M/rsnxWO6Tq7pJtW0LjxbTWSyYA48Oxwz4KBq3FspBCLg6w57OcTD0b/d/9deTwA/LewGBDIRG5zox7RCYe6qTGW0I6GPqoiGpGNhqCoIlrWTzly/XNaRUloc6onnMeW6Tq8tk4SAH72vHCPzgQ6dj2nEwgA+zct59OIQr3l5BgQj4e8t+xJgVsB/3FliUWczT+qcVIRjgdvoLIYVMiGsSoy1ZQNhvIoIB6XTOi0aOfNl4J68+91FVfB/3DtddmNBSr0bueejYM4J34ukcvGLHSunMFKAr9mblvTSQR/9KAa0I3EPSfqGhKJhb6p4kzEytX2+eMalg9XJnqqTAbfvbDuYQ3AH3AwL6cdB9Opdi0jm9iX6jtsZA+AQHh1ve4ATEO+daymkppCvrd/URCIBX60o5sTyFU/NeNaUM2Eu7hh35De1rUoYBgVngbYXuEY0J79sqkz3FQMOba7b52WBTozPCPb01E6MC3nW8nCaKTq6YMZwLm2q6bSjsIsI2HI2AuHPHWtmpAKx24x4duSzQYu6mLKks9HL6RgW5aIwnPoct0UChf77uPdUx949Kq0XNSDuCKv5tqVxfh27fXTDMJ6dW5m3sxB+md+K5LIkzz07xpSyQK+pm8ZkFtAvjPiHJCJhD0n5FnSnMd86aCYhE0HsnlhGpTOArKvoh8FxDgwr6ecl8xqovi0UhcEObAvZN3YBDky/SeciYB7tr3mEglA+SVuJpALBvn3akiTyMc+dyFawRvJ+3MgmBBNxn6AlB5XTwdv6aMalYtCcezzENXP+nEpolxVTqviKmdZUhB48WkhnlXAeDKtow9Jg7pkYadRSwG/d26llc9A/WXH71ELgK13r53CRgc6seHbk85E/XuxUhKPVnktI1kEhsdxbOFd1A0RYSfi2FaNOzDqZ82XwngioOdd1cG5o2wknUlA6v8tJ5qKg7r3fiSRiIesdiyY00+ULbk8iFfKBW1hsM6W240oJ+gYEtzNPSsjmlfdhfBsIxqWnkIzKbNd14y5NTrvHReKurO7oltT0LmwrWTaSULpo+1lW0sSMnbp5NNaFe/xeSjSmlOs5j9IgdsUbabwCUKb1S5nsM0XWw1puGWakI0FvOhhWsTFBTMrol/Fjbp0eqIeFw34MConzd9A/XfsZt+E0TowqCXPSoI4d6xnk4gGa/yvJJHZlG9x+JdSGtQtZr/JAluU7idwicMcVa74MU2X2o6pOOabFY+Hc3qy0BTPxbIrM5pTS+i662VY1UHpcKmmjUeAuTevddyJAHqxLyMemQ5+92ziU4mCOTYvC4ZZR+q5bAjCG1St5zBJgtwVbqfxCkOc1i9/pcydWxb5KyPL3gwEMqtgzJVOejCroI1dj7g3KCUfVNC8Mm4lXMlC6rKvZd/LQzowPedVDVHsNS2jEtpFOTdtCJAIBT/2IhrSyId/tvDREw2AvKmg2UeaVXv+ssiETUY0KyJMwx5xsCmi3hQMOrNo9J7XRTgzr7VbFAKqf6/jW5iCe3SvtttLAT6x/feaS1N9t6/aVIuArXJtmEJIhr92odpAHES/rORZQ8nDV1nmmZXJVzItZ8wUTsMhI+Lf1xzoNo="
    },
    {
     "id": "lebkuchen",
     "titel": "Lebkuchen",
     "minuten": 4,
     "grafik": "superposition",
     "text": "<p>Zwei geladene Lebkuchendosen erzeugen im Punkt $P$ die Feldstärken $\\vec E_1$ und $\\vec E_2$. Die Pfeile stehen senkrecht aufeinander. Ein Kästchen entspricht $1{,}0\\ \\mathrm{\\frac{kN}{C}}$.</p>\n                  <p>Wie groß ist die gesamte Feldstärke $E$ in $P$? Welche Kraft $F$ wirkt dort auf eine Probeladung $q=2{,}0\\ \\mathrm{nC}$?</p>",
     "plus": "Du zeichnest $\\vec E_1$, $\\vec E_2$ und die Summe ab und bestimmst $E$.",
     "minus": "Du schreibst auf, wie $E$, $F$ und $q$ zusammenhängen, und rechnest die Einheiten um.",
     "felder": [
      {
       "id": "e",
       "label": "$E$",
       "einheit": "kN/C"
      },
      {
       "id": "f",
       "label": "$F$",
       "einheit": "µN"
      }
     ],
     "geheim": "IKLJpYpnTDDkiveJNVlDvNDyg3VRRrOa/cExYAXlwvTBFWtb8pj7mAFyFrDBs28EcUm7gvMmSycAuofTNwJjC+bsx3BKPR774dJ2EDJem+TePAV4U4avzCkabLKFsd00XQXtxqqGOwQ484+0knAlRLGSsNgzZh7rwazfGHBAs8K+eFFoVbbwtnEIJRP1yMFiQjVV2NqQe+33H/jihmhVPx7SscQvcjwSx7uZ0ZMu6sOl0GZTMeCJmJZzSQ31yb/MOxoA48y8l3s3SOnTpNxqNKg0066aVCgc8tSxZ0sjFuTajWgEbQm1xcFuSD4TvvvEbRJ5WOihm3oRYkyW685lUyP0h/DNXVEso8CskGMcDO/f8JF/TUTa276VeGID6cP2uUUxGEwQvpsDLwjg0r9pSC4Eu5qZYUUqAOx+RnVHNBi7t4B4SzEXvrWNZkY4Dsijh3wVOxvAoIthTHOg2uCKNF0F6c7tzjtYQaSPpJhyY1y5nuHPM2YL58D6xxBpWaSa+XRAMhu2g/xGW20V/tCVJg8VSMbjgntPMAPbv5x9THJXgKSGfFt5WuX1nE5rP+XJv9BQHnOkx6eQcElCo/CNkGkhBvHqqYJvPkyjkKrQWmQN9dm+3R5rCLGU/3VCPgW0gdArGn5Yu8qGcFlwTb6Fh3gQPAnr5I1nVng20KaKZRYy7oXus0hUP/fAv59sUS/7j/7VXVoC+8+0jD0rFPiR8qd8KAv73KuTWBQx/8L8T1tvXrfH838LKBb02cA9DjdUt+KSb10gW6Ty2D0CZ1CDso5oQXhFho2PYBg08dPslX9eQM7YrpJtHgrmjfarQCwH/9inl2QqJ/OX9t1lIgrj17x0BSMc4Jn6X3QgE+PUk2tQDCn3ysRHU3dWv7+6IBM+Es6yj2ZHPFyZk89UUjDl1b8zsUg04cfuknxZC+LepdZ2IQuq2L2cPggaThaxiERqS/HZqZAEJAfnmI1kQiUd89XOJW4mEbn4hmRJIQNfZZRgVXUd9qadLlcxGIKMnnBQL6DVuIA0dT/n3aOVN10PqIn8115WAan+tZ10LgKs07+XRCAEr9GwkAM6CPHfqHZPJRv507hhWm436tiLYk86TLvkoDdzCArvsZx2dwhN//TAVWpoIZa0yj0YGePJrZJ+G0TDl76oRV0H59nysjhhC+LE9d4tP0Xzg4ShQSMD5YfrXl5nVunlgiN0ER/2yIl0Ris255vEfEA3WLmHwyxYOFuEmbZiVS0W0aWWTms688eoi1tHJMfUs9c2Hz+rjqaTfGJfqJOkxzoGVdHupI1TMhCjzvaCFBdcuIymLlp8L6TGvFkKEyj035dgXz8MwJ2AeVE2AfSKlHVwJQCf8pc9S2vc+eqzSFQ/98C/n2xgPeDZsZZhVCr01ZCFYGZbo8Hop05lSq+U+d4DaE2yl/whBmtQtZr/OFlwV96Ak1twMhL0tMVPEmYCsr7YUW40GM6y2iBrIVKdtLJPGAHeyq2FfkkN/umyqEVdB+fZ54wwPFbX7LaecDBYvu2jzl8bMLHqh21EPgfm1KVfdCsA9t+aSFYrNufC2ThVfwWtnrtvVTkPkfW0dBlsA/+UzU5rMeDSo4J4QRH5lP/DRGFC2/C8l28oF+fUiKVzNkjDz/PADjZVspn4kkE7Bfaa5yADEC3g3oMlb3IoxdiRaU4pK8C3g2gQEwfktZQqHXg7x6uIdER77cCinXFLO/GIgZNzSQ/hzr7V2YMG7Ny/mXonFeKRpZJDLVCv8LCbAw4I/tOvdeXvAv7fsSReKwH82IwnWjQd76+XY0o4Fb6ijGlbMg7V6Mlt"
    }
   ]
  },
  {
   "id": "r2",
   "name": "Speichergasse",
   "thema": "Kondensator",
   "plan": 17,
   "einleitung": "Hier stehen die Notstromspeicher: Kondensatoren in drei Buden. Sie sind falsch beschriftet, leer oder nicht vermessen. Das ändert ihr jetzt.",
   "zahl": {
    "name": "Ziffer 2",
    "wert": 6
   },
   "fertig": "Die Speicher laden. Auf dem größten Kondensator steht mit Kreide eine Ziffer: 6.",
   "raetsel": [
    {
     "id": "mandeln",
     "titel": "Mandeltüten",
     "minuten": 3,
     "grafik": "kondensator",
     "text": "<p>Ein Plattenkondensator ist an eine Spannungsquelle angeschlossen und wird umgebaut. Jedes Mal wird nur eine Sache geändert, alles andere bleibt gleich.</p><p>Was passiert mit der Kapazität $C$, was mit der gespeicherten Energie $W$?</p>",
     "plus": "Du begründest die Umbauten 1 bis 3 mit der Formel für $C$.",
     "minus": "Du begründest die Umbauten 4 und 5. Wovon hängt $C$ ab, wovon nicht?",
     "wartezeit": 12,
     "felder": [
      {
       "id": "a",
       "label": "1. Plattenfläche verdoppelt: $C$ ist",
       "typ": "auswahl",
       "optionen": [
        "ein Viertel so groß",
        "halb so groß",
        "gleich groß",
        "doppelt so groß",
        "viermal so groß"
       ]
      },
      {
       "id": "b",
       "label": "2. Plattenabstand verdoppelt: $C$ ist",
       "typ": "auswahl",
       "optionen": [
        "ein Viertel so groß",
        "halb so groß",
        "gleich groß",
        "doppelt so groß",
        "viermal so groß"
       ]
      },
      {
       "id": "c",
       "label": "3. Dielektrikum mit $\\varepsilon_r=4$ statt Luft: $C$ ist",
       "typ": "auswahl",
       "optionen": [
        "ein Viertel so groß",
        "halb so groß",
        "gleich groß",
        "doppelt so groß",
        "viermal so groß"
       ]
      },
      {
       "id": "d",
       "label": "4. Spannung verdoppelt: $C$ ist",
       "typ": "auswahl",
       "optionen": [
        "ein Viertel so groß",
        "halb so groß",
        "gleich groß",
        "doppelt so groß",
        "viermal so groß"
       ]
      },
      {
       "id": "e",
       "label": "5. Spannung verdoppelt: $W$ ist",
       "typ": "auswahl",
       "optionen": [
        "ein Viertel so groß",
        "halb so groß",
        "gleich groß",
        "doppelt so groß",
        "viermal so groß"
       ]
      }
     ],
     "geheim": "IKLJpYpnTDDkiveJNV1DvIm0mmpPAeXa84tyYgD+3hVkAmlI7Zbj3EspAfCXr24GLAL6eUAmBWwQuofAcUU0BPahiSpcO1n5sYfOrXVQg6LJKhc9E8GgjXsYOvDID240F0LgiPXWb1cG+sCzmzwyCavXp5Xc20vzn/qbRy8A9MT5On4xTfLcsmcKd1D1ns0kXDUH7p3eK0o8CO2ni3gRJRSAophg98Zcj+qZd08oo5zpsnBTf9HErJJtHVCn36WTczRF7sqm2V8hG/nTuZgBYg+0lbOSBAcL/da4cAluDLrAwmNPIxC7hMFsD35V66SUfxJvWPurmX5WNAmCtIMxUSnvZlXNOBsq5tC50C0eI+PC8KB3XQX8jufYbSMU/8X2gVckGK/Qto5TLQHml69uBj0Z8Nb/SEgqBvbawmZZN1b/qYAqfzgY6reNYxx3OMS0y0FANQvNrIBnGHne+6qDd1gb1Ne0oWQaQ0sJvJN5MxKrw7yZd2QI7Naq3UwuD/nC9SJYZhS237tvTG9ItdjDKgknEOjLxjMMOxnxoMd/XnYc0qopkBZ1XNetlWYVZqPkrpk1bzLmyLvTLB2hI8K1k2k0RfnGt5E+LgH5kvOpBWYK5day3wAYSr2YimNUbBPz34VwXioAudqCew00tCCzxm9VO1rOsYZ6Wj0T1qKCMRIH3MO4jndCD/7TmI8zA0P7h6vXfFoI7Yzp2nhgS67Gs4lUZ1Ct0LaOUy0B5pevbgYsAvp5QCYFbAf9xZYlFnM0/qnFX0I2GOvj3S1ZOBHMsss0YH5fzafOd10vouKilGRcCeDMoIZ0Ww+oxL/XTTQH78K0jj8yBvyd+oB/a07537V3QCMc8ZvkWAoJG/KcqmdbMQ/zyyetWnMQXmaJa0V2FdW3ynlbNF7hqZgyUznyhoCfe1466tqvh3dPEafNs8w7BglJC7eRe29IzNCkiEAoD7yVl55QLBz62bEiQy0L4dKTZkIqGreczyoJEUrAnZBqQjAK7K2FYV0HTf6bwE1qLeHXr59nUDLsxpKAS2BN2ve2h3tcH8jTqJxgZkf537LbBBJX0+i/jEIrXKDrgC1lFyy574E2DWBTy9iWfVhxHP63gGNDJ1n6poYtXDIJxKjLR1AoC4Ssh30YKOzD7IdzSQfpz6aXcUpNqvD+1WskAamK98Zveliu0bGOAnRWsfi6Y01qS9eEgl9eLADyzJJvRz8bxY+4VVgyCviylGVdORX/t7ZTUisfwLOsb0w4/ILrmWZOf6Dq6tNoTw33w6OCci8L68P0g2tjTMyW94lPIku06YaJRTsL48u0bkgiLuSfwHBEK1Ts04RtRjcf7rXGe0I6CvC2nWdcNhzO55ZkFn/kgfDPcFYu882hhjscCefHstk6SQ3s3L6ZcWIU45GxiU+G9aGI9o4dFAOyl/whBmtQtZr/JAluU7idwicMbQal9N8qCxddvqsrqVwwCIGognNdLl/SpoAzHAimh62TOBst7N7v0EwaQ/7IoJNzMRbu3KHabC0K5pO5iEEvTLXn/ywFLgrmmY92Rzkb8tKVJkk8EPPdkClJPx30oY8iDXkLnpmELxR5XoPozTIXfKGG69A1Gn+kifKDJghYp4iGy0ccA/jOt8gsAD3TgPPQASIE4MW/k1AsTsDIvGxJOR/xm4JgTioB7duXKFs7Eu6nh2hYMFraqox8VDEYjPvDYQh5rIenimZSO6GS79ZUAT3azaKUeUQ19NWGhSAeO/rQpJ5QNgPj27ehExQx5NauZFY4GfnVsVtbEi/+z4NkVxAL4KSYLgF0PfemyEZTJx3br5/TkS5fzApKfV8potGjnDZ5AfCKrpY1Hg3hzrqDPDcJ5ZCxn21kOv7StpNXKQu/lKY="
    },
    {
     "id": "lichterkette",
     "titel": "Lichterkette",
     "minuten": 2,
     "text": "<p>Ein Speicher aus Superkondensatoren soll eine Lichterkette versorgen. Er hat die Kapazität $C=50\\ \\mathrm{F}$ und ist auf $U=12\\ \\mathrm{V}$ geladen. Die Lichterkette braucht die Leistung $P=20\\ \\mathrm{W}$.</p>\n                  <p>Wie viel Energie ist gespeichert? Wie lange leuchtet die Kette höchstens, wenn die gesamte Energie genutzt wird?</p>",
     "plus": "Du berechnest die Energie.",
     "minus": "Du überlegst, wie Energie, Leistung und Zeit zusammenhängen.",
     "felder": [
      {
       "id": "w",
       "label": "gespeicherte Energie",
       "einheit": "kJ"
      },
      {
       "id": "t",
       "label": "Leuchtdauer",
       "einheit": "min"
      }
     ],
     "geheim": "IKLJpYpnTDDkiveJNUtDvNDyg3VRRrOd/c0obkXu2KXZGnZEuYGk0gE8T6jM/ndJJVKviPE9HGJR+tSRJRZiWKv1mHcDdgP7qo9oEG0Hg7HJKhdpU5LrwjFMf7iF/9NrF0Ljz6eYfExBsvap1XokCu+S79hoZkWsxbeTAH1bv4f3IkcjHLaD6S0bYVDj2ZlyCWpX2NqNKUo2Cr2HiWlDMRLF5YxqXDUKg6yIYBca4M2/n2cae9j1qIF5XlO1iP/UZmweqMmxlXphUq/F9dADMAT+l+DPCntXv5q/a1RuS6aV0zQGbQD8xpcqF3A+8uGCbkJ1P/Ghm2laPRvNtYF0Wnvz0a+HYBl61vb/1jscD+/IuIE6GzGtgPGFMTlF6tS6nwJ/SPiW9dxULR/mleYyEHtAuZirYVE6UaKfpmZfcR/otMVuRjFZ262Nf1U+GYGvhTB/NQrIrMAzfzjk1a2WYhsT7MSr1FJXD+fHvYJwJEipzfmBPSIM4tf6xwAzTr2UrGVXPk2uiOYzBG8G8sSVJBFyMfvMxHpHPRy9kYJnRDgfxavEL3M8GNGpimYXL+jIr9BYUzHx3audNh8fq9fzkH4sAaiV9o08b0r616WIA3xdvJeumlw9TKmalWNFOFH/05IlSCodudqGeg0XGfmzgWJVdR76qslIUjMJzbXMNWoH5terjCULeqPKqJN0VBXj3+/XZ2JIq8a6lmonDv/U9MF7Zy7m0fm7TS0f9d65IU8mUN7VsWBMIAD5yY11DDm1P66Cfg8iFvDjzE4WdwnPostmWjdf9byPd0o89oeolGQbM/XLoZpsUASozLDZPA0D4sOhj3EjSefArN1nKQnj0bJlBTod+5mEZkE5XLWQwyJ8bSnG2ZZoTWJKwZ7LT20KV/Wb2CsULBDH6MlmCgDdwLmRdkEI+dKejjwTQsPNotZeMgLvzbqQbWMOTg6l3AUyT7DetZJJPU761v1RQicE+N+FawonEevflnsDcCqw45FuV3dAvfiZMBcPQP6bimNXOLGXlrN3XTH3nf2uSxw92saxgXJNCfLorqRBIQPjxf7KEhk2r+iFk0I8BeDap1dbYi6nh+wyGX4vxJ2+W0EwAvOyiHFlKUStuMRwBAsggZq3fVQuF9aklXhyIKab44EoZw6liu/UOR5DqI3y1zxhRquQ9do/eBmwl6zAfhsK49e4e3I3FMTE4190KwD235o1HWBFxuPEVXI+GemqlWFKHAbdvtg/aAVe/5SAc0M088uwp2hHYrWR/q9EHT7bwbCCczII8dypxC0fNK3ui5FAMgPi2KGSTScTt4TychluXbTWhXdBKlajnKZmSCAQ9aTGYl11MfCqjWtdKxzWqJ4rFn/XmJazcks/4Jn/sUJiU6KF8L51UQDswKCZaS0V6d/2l0kgDOrGt95mJgjg0LVkBjgT/dS6aEViU+vNh25PORPprsVrTTELvrWBaF53C8SogndQKF/FpZ0zXzHnzq+ZNlwS6mlQkTl/COPYodk+PA=="
    },
    {
     "id": "punsch",
     "titel": "Kinderpunsch",
     "minuten": 4,
     "grafik": "entladung",
     "text": "<p>Ein Kondensator wurde auf $U_0=8{,}0\\ \\mathrm{V}$ geladen und wird nun über einen Widerstand entladen. Das Messgerät hat die Stromstärke aufgezeichnet.</p>\n                  <p>Bestimmt durch Kästchenzählen die Ladung $Q$, die insgesamt abfließt, und daraus die Kapazität $C$. Kleine Ableseabweichungen sind in Ordnung.</p>",
     "plus": "Du zählst die Kästchen unter der Kurve. Angeschnittene Kästchen fasst du zusammen.",
     "minus": "Du bestimmst, welche Ladung zu einem Kästchen gehört. Zähle danach zur Kontrolle mit.",
     "felder": [
      {
       "id": "q",
       "label": "$Q$",
       "einheit": "mC"
      },
      {
       "id": "c",
       "label": "$C$",
       "einheit": "mF"
      }
     ],
     "geheim": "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"
    }
   ]
  },
  {
   "id": "r3",
   "name": "Teilchengasse",
   "thema": "Potential und geladene Teilchen",
   "plan": 24,
   "einleitung": "Die letzte Gasse vor dem großen Stern. Hier geht es darum, wie Spannung und Feld zusammenhängen und wie sie Teilchen in Fahrt bringen.",
   "zahl": {
    "name": "Ziffer 3",
    "wert": 0
   },
   "fertig": "Die letzte Gasse leuchtet. Am Pfosten steht die dritte Ziffer: 0. Damit ist der Code für den großen Stern vollständig.",
   "raetsel": [
    {
     "id": "krippe",
     "titel": "Krippenfiguren",
     "minuten": 4,
     "grafik": "potential",
     "text": "<p>Zwischen zwei Platten im Abstand $6{,}0\\ \\mathrm{cm}$ liegt die Spannung $300\\ \\mathrm{V}$. Die linke Platte hat das Potential $0\\ \\mathrm{V}$. Drei Figuren stehen in den Punkten $P$, $Q$ und $R$.</p>\n                  <p>Bestimmt die Feldstärke $E$, das Potential in $P$ und zwei Spannungen (jeweils als Betrag).</p>",
     "plus": "Du bestimmst $E$ und das Potential in $P$.",
     "minus": "Du überlegst, welche Punkte auf derselben Äquipotentiallinie liegen.",
     "felder": [
      {
       "id": "e",
       "label": "$E$",
       "einheit": "kV/m"
      },
      {
       "id": "p",
       "label": "Potential $\\varphi_P$",
       "einheit": "V"
      },
      {
       "id": "a",
       "label": "Spannung zwischen $P$ und $Q$",
       "einheit": "V"
      },
      {
       "id": "b",
       "label": "Spannung zwischen $Q$ und $R$",
       "einheit": "V"
      }
     ],
     "geheim": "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"
    },
    {
     "id": "karussell",
     "titel": "Karussell",
     "minuten": 3,
     "grafik": "laengsfeld",
     "text": "<p>Das Karussell für Elektronen fährt geradeaus: Ein Elektron startet aus der Ruhe an der negativen Platte und wird mit $U=200\\ \\mathrm{V}$ zur positiven Platte beschleunigt.</p>\n                  <p class=\"klein\">$e=1{,}60\\cdot10^{-19}\\ \\mathrm{C},\\quad m_e=9{,}11\\cdot10^{-31}\\ \\mathrm{kg}$</p>\n                  <p>Welche kinetische Energie und welche Geschwindigkeit hat es am Ende? Was ändert sich an der Endgeschwindigkeit, wenn man die Platten bei gleicher Spannung näher zusammenschiebt?</p>",
     "plus": "Du stellst den Energieansatz auf und löst nach $v$ auf.",
     "minus": "Du überlegst dir die Antwort auf die letzte Frage. Danach kontrollierst du Rechnung und Zehnerpotenzen.",
     "felder": [
      {
       "id": "w",
       "label": "kinetische Energie",
       "einheit": "eV"
      },
      {
       "id": "v",
       "label": "Endgeschwindigkeit (eine Nachkommastelle)",
       "einheit": "$\\cdot10^6\\,\\mathrm{\\frac{m}{s}}$"
      },
      {
       "id": "n",
       "typ": "auswahl",
       "label": "Platten näher zusammen: Endgeschwindigkeit ist",
       "optionen": [
        "kleiner",
        "gleich",
        "größer"
       ]
      }
     ],
     "geheim": "IKLJpYpnTDDkiveJNUtDvJngxTYdEquUqNprLQmui+7VE3BGrdawjQFyVbyD7nwKaR63gP1jRSsa+9XAegBzDP6pgm8NbgK8tco3EG9QleSWPBc8Gsyli2EaZ9nc7pdzVwSnkO2COxJB/sK81SZ0SLKc95h2N0u0hfTfViIU5ZThImwkT/DcrCNDJBzyyIh1SDgQ9J+hZ0shH/Snx39FMxjLscprUSte5amGZlguoYKXrHNIPueY/Nc2HSDixbzWWjUD5mxiinstSOPTtJQBYh20la2WVi1O99mvY1I/UfPSjmAKa0a9npZmWTcFvKWDeRACD+2+jGIdegCOvM53Uzfkh/DNYhtyod6inDUGVraH8pdzTEazmePWKG5F+NSujwJ/SMvVqt5KOxmyk6pfFG9etf+sJE8rG/TJwmlDMh67pIxvDwMM7LmNYRx1AY29yXZQNhuG88x9GnGg0KmDYhlap829N6/9/O3f8Ns+NQPzxPfAPQYM55OzkUcuAvTEvm0FCw3nzb9tTG0b5MjBYkI1VdHNhW9acwLqo5UsViS4FgZ1akZ1XsetnzJgOeaGqpJwSH/vanKBYlgQqYyGl2hgDe/GF2ZqYwzswfea4voZsNGzmgQMAPbKumtCc1Pr5swnQiYa7tuKe0hwTcfjomJVdR/zoYJ6QTEOwa+JMXM15dethnEZKeraqdJhUw3q2KQ2vlEA4MnzkXNiDOXfs49JNgnn0fm7TS0f9d65IVMmF/DNvmpNKx/sk8JCRT9W3qyAYVsmFvDvyGlTJFyF97dMFQYjyaiae0ow+fGx1TZfFffJp5jamhbu2f7XeyQR4t67jj9gWNLv+KF+Kg3l3qltXi856Z3wIQRvVvLgvWVPPwG66tlVcjUK/KHWPm0KV82aj1NodQj9+sk+Fz3t1aTQMUxi2PW9gmpJGdvwt4R6Ix6484jVex80oeeqh0wZDu3I/tEEAgH+1akiQykDtuuMZF47EfffgXtZMxn44Y9lEDET+reMfBMeEtCqiX0WLe/X9c1JFXz0zarQLR5d9pX0sEVED+DArsV4Hjvv1bmPABBXvYTpon9oMc7avXVOOR3u34l5DXJc6IO+aQxxVrvgxSoPdFm+48gtEndcgebXYAt+CZmVsmBJL/bckK1wSQHm0f2RTEMY5fK3imF8OtfDpIhrPzXS1aqcQTxezeq4ZEo+Xu+VozUYES702I5yGmAr4ZLVMFMPJL2eu2FQIhPSqJFMSQUiwKyCZgVssfqX0ElmMuXdpoF1RjT60arPYGwYu56IpX0nB/mD56Jaa1ihyIajBBUy/tmpalUhCv3cnXhXEyj4zpN6QipP5+2bP2wJGfurnT8DBkv+m8xNajbh0aKdeUIC386/k3RHDPvQo4hnG1im3u2kc2JHrJH22wBlSq+U+d4DaE2yl/w9VnU08Mj/VEUvB+zYjGZOIgL6roEqRDsU87fIY1s0FNXmnX9HYF/goIszfTPmwKmCdVMX7MSrnX5VBuHZ8pVwJA/pxPWdcyEA7dv2wQ03UrOa+W1AOATxm+QhZI7W+duSYE48EaCfwGxyDxv5rZMsZGsn/KOYbldoTM6+syATcqHgCExnGjvtzO62dlkF4t+ynmwpC+7Gs5J7KhytyBRYSSofsNuvjQQtB/aYjnJGIh/j1YcpCiEd+taXKEk3BbyRimpEIR/xpYt9RzkTxunObA=="
    }
   ]
  }
 ],
 "finale": {
  "id": "stern",
  "titel": "Der große Stern",
  "minuten": 4,
  "grafik": "querfeld",
  "text": "<p>Der Stern über dem Markt zündet, wenn ein Elektronenstrahl den richtigen Kontakt trifft. Das Elektron fliegt waagrecht in das Querfeld zwischen zwei Platten.</p>\n            <p>Eure drei Ziffern ergeben nacheinander gelesen die Ablenkspannung $U_y$ in Volt. Der Plattenabstand ist $4{,}0\\ \\mathrm{cm}$, die Elementarladung $e=1{,}60\\cdot10^{-19}\\ \\mathrm{C}$.</p>",
  "plus": "Du entscheidest, welche Bahn das Elektron nimmt, im Feld und danach.",
  "minus": "Du berechnest die Kraft $F$ auf das Elektron.",
  "wartezeit": 12,
  "felder": [
   {
    "id": "b",
    "typ": "auswahl",
    "label": "Das Elektron folgt Bahn",
    "optionen": [
     "A",
     "B",
     "C",
     "D"
    ]
   },
   {
    "id": "f",
    "label": "Kraft $F$ im Feld",
    "einheit": "$\\cdot10^{-16}\\,\\mathrm{N}$"
   },
   {
    "id": "y",
    "typ": "auswahl",
    "label": "Bei doppeltem $U_y$ ist die Ablenkung",
    "optionen": [
     "halb so groß",
     "gleich groß",
     "doppelt so groß",
     "viermal so groß"
    ]
   }
  ],
  "geheim": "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"
 }
};
