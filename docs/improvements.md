# Návrhy na zlepšení

Stav k 12/2026, po přechodu na nový design (jantarové duny) a úklidu starého kódu z bento verze.

## Hotovo při úklidu

- Smazány komponenty bento verze (boční panel, dlaždice, glass vrstva, git log a Pi na okrajích, staré sekce) a soubory `tiles.css` a `layout.css`.
- Barevné tokeny jsou v `src/app/globals.css`, všechny styly komponent v `src/styles/v2.css`. Značková barva je jantar, včetně fokusu klávesnicí.
- Sitemap obsahuje i projekty označené na GitHubu tématem `portfolio`.

## Otevřené

1. **Složka `v2`.** Komponenty nového designu jsou v `src/components/v2` a třídy mají prefix `v2-`. Teď už je to jediný design, takže by se dalo přejmenovat na `src/components/site`. Je to čistě kosmetické a dotkne se skoro všech souborů, proto zatím ne.
2. **Zbytky `bn-*` a `bs-*`.** Kontaktní formulář a náčrt Raspberry Pi ještě používají staré prefixy (`src/components/classes.ts`). Při další úpravě formuláře je převést na `v2-*`.
3. **Lint vendorovaných komponent.** `BlurText.jsx` a `SplashCursor.tsx` z React Bits mají vypnutý lint. Při aktualizaci z React Bits je stačí přepsat novou verzí.
4. **Tučné výrazy v obsahu.** Zvýraznění jsou v textech zapsaná jako `**…**`. Interpunkce uvnitř tučného úseku se snadno přehlédne. Návrh: zvýrazněné výrazy bez interpunkce.

## Co nebylo prověřeno

- Plynulost vln a stopy kurzoru na slabších telefonech (měřeno jen na PC, i se 4× zpomaleným CPU).
- Čtečky obrazovky na nové navigaci.
