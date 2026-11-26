# Design System — Le Phoenix

> Source : https://lephoenix-entreprendre.github.io/phoenix/ — Charte graphique v1.0 (2025)
> Structure : CCPOM · Pôle entrepreneurial d'Amnéville (57), Moselle
> Tagline : **« Là où l'entrepreneuriat prend son envol »**

Ce document est la référence pour toute production (pages HTML, maquettes, documents, supports).
Toute nouvelle interface doit partir des tokens et composants ci-dessous.

---

## 1. Identité & ton

- **Marque** : Le Phoenix — pépinière / pôle entrepreneurial (coworking, bureaux, réseau, accompagnement).
- **Public** : porteurs de projet et entrepreneurs locaux.
- **Langue** : français.
- **Ton** : chaleureux, professionnel, encourageant, orienté action (« Faites grandir votre projet ici. », « Nous rejoindre », « Candidater à la pépinière »).

---

## 2. Tokens CSS (`:root`)

À copier tel quel en tête de chaque feuille de style :

```css
:root{
  /* Couleur principale (Braise) */
  --br:#D94F1E;      /* principale · CTA */
  --brl:#F2733F;     /* principale claire (labels sur fond sombre) */
  --brd:#A83A12;     /* principale foncée (texte de badge) */
  --br-ink:#fff;     /* texte posé sur --br */
  --logo:#D94F1E;    /* couleur du pictogramme */

  /* Couleur secondaire (Or) */
  --or:#E6980C;      /* accent · mise en valeur */
  --or-text:#B8770A; /* or lisible en texte / contours */

  /* Neutres */
  --ch:#1A1714;      /* Charbon — fond sombre, textes */
  --chm:#2C2825;     /* Charbon moyen */
  --ar:#72685F;      /* Ardoise — corps de texte secondaire */
  --sa:#F5EFE6;      /* Sable — fond clair, surfaces */
  --sad:#EDE5D8;     /* Sable foncé — bordures, séparateurs */
  --wh:#FDFAF7;      /* Blanc cassé — fond de page */

  /* Typographies */
  --ft:'Poppins',sans-serif;            /* titres */
  --fb:'Plus Jakarta Sans',sans-serif;  /* texte */
}
```

### Import des polices

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap" rel="stylesheet">
```

---

## 3. Couleurs

### Palette principale

| Nom | Hex | Token | Rôle |
|---|---|---|---|
| **Braise** | `#D94F1E` | `--br` | Couleur principale · CTA — **doit toujours dominer** |
| **Or** | `#E6980C` | `--or` | Accent · mise en valeur |
| **Charbon** | `#1A1714` | `--ch` | Fond sombre · textes |
| **Ardoise** | `#72685F` | `--ar` | Neutre · corps de texte |
| **Sable** | `#F5EFE6` | `--sa` | Fond clair · surfaces |
| Blanc | `#FDFAF7` | `--wh` | Fond de page |
| Sable foncé | `#EDE5D8` | `--sad` | Bordures, séparateurs |

### Déclinaisons

- **Braise** : `#FAD9CC` · `#F2A882` · `#F2733F` · **`#D94F1E`** · `#A83A12` · `#70240A`
- **Or** : `#FDF3D5` · `#F5C842` · **`#E6980C`** · `#B8770A` · `#7A4F07`

### Couleurs utilitaires (badges & règles do/don't)

| Usage | Fond | Bordure | Texte |
|---|---|---|---|
| Badge Braise | `#F2E4DC` | — | `--brd` |
| Badge Or | `#FAF0D5` | — | `#9A6806` |
| Succès / « À faire » | `#F0FAF4` | `#A8D5B5` | `#1A7A3F` |
| Erreur / « À éviter » | `#FDF2F2` | `#F0BABA` | `#C0392B` |

### Règles d'usage

- Braise est **réservée aux éléments interactifs, CTA et accents principaux**.
- **Une seule couleur thème pour l'action principale** de chaque page.
- Ne pas multiplier les couleurs vives : les fonds Sable ou Charbon font ressortir Braise et Or.

### Palettes alternatives (thèmes)

La charte prévoit des variantes qui ne remplacent **que** les tokens `--br, --brl, --brd, --or, --or-text, --br-ink, --logo` (les neutres restent identiques). **Par défaut : `braise`.**

| Thème | Principale (`--br` / `--brl` / `--brd`) | Secondaire (`--or` / `--or-text`) | `--br-ink` |
|---|---|---|---|
| `braise` (défaut) | Braise `#D94F1E` / `#F2733F` / `#A83A12` | Or `#E6980C` / `#B8770A` | `#fff` |
| `lagune` | Lagune `#0589A7` / `#3BB4CE` / `#045A6E` | Corail `#E2643A` / `#B3441F` | `#fff` |
| `ccpom` | Lagune `#0589A7` / `#3BB4CE` / `#045A6E` | Olive `#95B422` / `#6E8618` | `#fff` |
| `soleil` | Soleil `#F5C840` / `#F5C840` / `#6B4707` | Terracotta `#C4472B` / `#96331D` | `#1A1714` |
| `phoenix-actuelle` | Bronze `#C2922E` / `#D6AC54` / `#916D22` | Acajou `#803714` / `#56250D` | `#fff` |

---

## 4. Typographie

- **Titres / display : Poppins** — 400, 600, 700, 800. « Poppins en display bold pour capter l'attention. »
- **Texte : Plus Jakarta Sans** — 300, 400, 500, 600.
- Polices Google Fonts, licence OFL.
- **Interdit** : Arial, Helvetica ou polices système.

### Échelle

| Niveau | Police | Taille / graisse | Autres |
|---|---|---|---|
| Display (couverture) | Poppins | `clamp(64px,9vw,108px)` / 800 | letter-spacing `-.04em`, line-height 1 |
| H1 | Poppins | 48px / 800 | letter-spacing ≈ `-.03em` |
| Titre de section | Poppins | `clamp(28px,4vw,44px)` / 700 | letter-spacing `-.02em`, line-height 1.1 |
| H2 | Poppins | 32px / 700 | |
| H3 | Poppins | 22px / 600 | |
| Corps | Plus Jakarta Sans | 16px / 400 (page : 15px, line-height 1.6) | |
| Légende | Plus Jakarta Sans | 13px / 400 | |
| Label / sur-titre | Plus Jakarta Sans | 11px / 600 | `letter-spacing:.2em; text-transform:uppercase` |
| Tagline | Plus Jakarta Sans | 17px / 300 | letter-spacing `.04em`, couleur `--ar` |

Les grands titres ont un **letter-spacing négatif** (‑.01 à ‑.04em) ; les labels sont en **capitales espacées** (.1 à .2em).

---

## 5. Fondations

| Élément | Valeurs |
|---|---|
| Base | `body{font-family:var(--fb);background:var(--wh);color:var(--ch);font-size:15px;line-height:1.6}` |
| Rayons | 8px (boutons, champs) · 10–12px (swatches, encarts) · 14px (cartes) · 16px (blocs) · 20px (hero, cartes de service) · 100px (pills / badges) |
| Bordures | `1px solid var(--sad)` (cartes) · `1.5px solid` (boutons contour, champs, badges outline) |
| Ombres | Quasi aucune — design **plat**, profondeur par contraste de fonds |
| Espacements | Sections `padding:80px` · gaps de grilles 20 / 24 / 32 / 48px · cartes `padding:24–40px` |
| Grilles | 2 colonnes (`1fr 1fr`) ou 3 colonnes ; `auto-fit,minmax(160px,1fr)` pour les nuanciers |
| Transitions | `.18s ease` (boutons) · `.2s ease` |
| Hover | Bouton plein : `filter:brightness(.9)` · Lien : `opacity:.7` · Contour : se remplit |
| Breakpoint | `@media(max-width:720px)` → grilles en 1 colonne, sections `padding:48px 24px` |
| Décor | Cercles en `::before/::after` (bordure 56px en `--br` à 18 % d'opacité, ou disque `--or` à 5 %) dans les coins des blocs sombres |

---

## 6. Composants

### Boutons — 3 niveaux de hiérarchie

| Niveau | Rôle | Classe | Exemples |
|---|---|---|---|
| **Plein** | Agir — action principale | `.btn.bp` | « Nous rejoindre », « Voir les événements » |
| **Contour** | Choisir — option secondaire / réglage | `.btn.bs` | « En savoir plus », « Filtrer par thème » |
| **Souligné** | En savoir plus — lien | `.btn-lnk` | « Lire le règlement intérieur → » |

Règles : une seule couleur pour l'action principale par page ; le contour se remplit au survol ; **ne jamais intervertir Plein / Contour / Souligné d'une page à l'autre**.

```css
.btn{font-family:var(--fb);font-size:14px;font-weight:600;padding:12px 24px;border-radius:8px;border:none;cursor:pointer;letter-spacing:.02em;display:inline-flex;align-items:center;}
.bp{background:var(--br);color:var(--br-ink);transition:filter .18s ease;}
.bp:hover{filter:brightness(.9);}
.bs{background:transparent;color:var(--br);border:1.5px solid var(--br);transition:background .18s ease,color .18s ease;}
.bs:hover{background:var(--br);color:var(--br-ink);}
/* Variantes secondaires (Or) */
.bp-or{background:var(--or);color:var(--ch);transition:filter .18s ease;}
.bp-or:hover{filter:brightness(.9);}
.bs-or{background:transparent;color:var(--or-text);border:1.5px solid var(--or-text);transition:background .18s ease,color .18s ease;}
.bs-or:hover{background:var(--or-text);color:#fff;}
/* Neutres */
.bd{background:var(--ch);color:#fff;}
.bg{background:transparent;color:var(--ch);border:1.5px solid var(--sad);}
/* Lien souligné */
.btn-lnk{background:none;border:none;padding:0;font-family:var(--fb);font-size:14px;font-weight:600;color:var(--br);text-decoration:underline;text-underline-offset:4px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;transition:opacity .18s ease;}
.btn-lnk:hover{opacity:.7;}
.btn-lnk.sec{color:var(--or-text);}
```

```html
<button class="btn bp">Nous rejoindre</button>
<button class="btn bs">En savoir plus</button>
<a class="btn-lnk" href="#">Voir tous les événements →</a>
```

### Badges / tags (pills)

```css
.badge{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;padding:4px 12px;border-radius:100px;}
.bbr{background:#F2E4DC;color:var(--brd);}   /* Braise */
.bor{background:#FAF0D5;color:#9A6806;}      /* Or */
.bch{background:var(--ch);color:var(--sa);}  /* Charbon */
.bol{border:1.5px solid var(--ar);color:var(--ar);background:transparent;} /* Contour */
```

```html
<span class="badge bbr">Coworking</span>
<span class="badge bor">Nouveau</span>
<span class="badge bch">CCPOM</span>
<span class="badge bol">Partenaire</span>
```

### Carte de contenu (événement / article)

```css
.excard{background:var(--wh);border-radius:14px;padding:24px;border:1px solid var(--sad);}
.ect{font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--br);margin-bottom:10px;}
.ech{font-family:var(--ft);font-size:18px;font-weight:700;color:var(--ch);margin-bottom:8px;letter-spacing:-.01em;}
.ecb{font-size:13px;color:var(--ar);line-height:1.6;margin-bottom:16px;}
.ecl{font-size:13px;font-weight:600;color:var(--br);text-decoration:none;}
```

```html
<div class="excard">
  <p class="ect">Événement · 12 Nov 2025</p>
  <h4 class="ech">Matinée Réseau Entrepreneurs</h4>
  <p class="ecb">Description courte de l'événement.</p>
  <a class="ecl" href="#">Voir le programme →</a>
</div>
```

### Formulaire

```css
.il{display:block;font-size:12px;font-weight:600;color:var(--ch);margin-bottom:6px;letter-spacing:.05em;}
.inp{width:100%;padding:10px 14px;border:1.5px solid var(--sad);border-radius:8px;font-family:var(--fb);font-size:14px;color:var(--ch);background:var(--wh);margin-bottom:12px;}
.inp:focus-visible{border-color:var(--br);outline:2px solid var(--brl);outline-offset:1px;} /* ajout recommandé (accessibilité) */
```

```html
<label class="il" for="entreprise">Nom de l'entreprise</label>
<input class="inp" id="entreprise" type="text">
<label class="il" for="email">Email de contact</label>
<input class="inp" id="email" type="email">
<button class="btn bp">Envoyer ma candidature</button>
```

### Hero (bloc sombre)

```css
.ex-hero{background:var(--ch);border-radius:20px;padding:48px 40px;position:relative;overflow:hidden;}
.ex-hero::before{content:'';position:absolute;top:-80px;right:-80px;width:300px;height:300px;border-radius:50%;border:56px solid var(--br);opacity:.18;}
.hlbl{color:var(--brl);font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;margin-bottom:16px;}
.ex-hero h2{font-family:var(--ft);font-size:38px;font-weight:800;color:var(--wh);letter-spacing:-.03em;line-height:1.1;margin-bottom:16px;max-width:400px;}
.ex-hero .hbody{font-size:15px;font-weight:300;color:var(--ar);max-width:360px;margin-bottom:32px;}
```

```html
<div class="ex-hero">
  <p class="hlbl">Pépinière d'entreprises</p>
  <h2>Faites grandir votre projet ici.</h2>
  <p class="hbody">Texte d'accroche court.</p>
  <button class="btn bp">Candidater à la pépinière</button>
</div>
```

### Carte de service (avec icône)

```css
.exsvc{background:var(--sa);border-radius:20px;padding:36px 32px;}
.si{width:48px;height:48px;background:var(--br);border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:20px;}
.si svg{width:24px;height:24px;}
.exsvc h3{font-family:var(--ft);font-size:20px;font-weight:700;color:var(--ch);margin-bottom:10px;letter-spacing:-.01em;}
.exsvc p{font-size:14px;color:var(--ar);line-height:1.6;}
```

Icônes : style **trait** (type Feather/Lucide), `viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`, blanches dans un carré Braise arrondi.

### Bloc chiffre clé

```css
.exstat{background:var(--wh);border:1px solid var(--sad);border-radius:20px;padding:32px;display:flex;flex-direction:column;justify-content:space-between;}
.stn{font-family:var(--ft);font-size:56px;font-weight:800;color:var(--br);letter-spacing:-.04em;line-height:1;}
.stl{font-size:14px;color:var(--ar);margin-top:8px;}
.sta{width:40px;height:3px;background:var(--or);border-radius:2px;margin-top:20px;} /* filet Or */
```

```html
<div class="exstat"><div><p class="stn">12+</p><p class="stl">Résidents actifs</p></div><div class="sta"></div></div>
```

### En-tête de section

```css
section{padding:80px;border-bottom:1px solid var(--sad);}
.sec-lbl{font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--br);margin-bottom:8px;}
.sec-title{font-family:var(--ft);font-size:clamp(28px,4vw,44px);font-weight:700;letter-spacing:-.02em;color:var(--ch);margin-bottom:48px;line-height:1.1;}
```

```html
<p class="sec-lbl">01 — Nos espaces</p>
<h2 class="sec-title">Coworking & bureaux</h2>
```

### Encarts « À faire / À éviter »

```css
.rule-box{border-radius:16px;padding:32px;}
.rule-box.do{background:#F0FAF4;border:1.5px solid #A8D5B5;}
.rule-box.dont{background:#FDF2F2;border:1.5px solid #F0BABA;}
.rule-tag{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-bottom:20px;}
.rule-tag.do{color:#1A7A3F;} .rule-tag.dont{color:#C0392B;}
```

### Pied de page

```css
.doc-footer{background:var(--ch);padding:48px 80px;display:flex;justify-content:space-between;align-items:center;color:var(--ar);font-size:13px;}
.doc-footer strong{color:var(--wh);font-family:var(--ft);}
```

---

## 7. Logo

- Logotype **« Le Phoenix »** (Poppins 800, letter-spacing `-.03em`) + pictogramme **oiseau** à gauche (gap ≈ 18px), tagline dessous en Plus Jakarta Sans 300 / 12px / `--ar`.
- Versions : **fond sombre (usage principal)** — texte `#FDFAF7` ; fond clair — texte `#1A1714` ; fond Sable.
- Tailles : grand / moyen / petit (pictogramme de 168px à 20px de haut).
- **Zone de protection** : espace libre autour du logotype = hauteur du « p » de « phenix ». Rien ne doit y entrer.
- **Interdits** : étirer, recolorer, séparer le pictogramme du nom ; utiliser le texte sans l'oiseau ou l'oiseau sans le texte (sauf validation).

### Pictogramme (SVG)

```html
<svg style="height:72px;width:auto" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 93.82 110.75" aria-hidden="true"><path fill="var(--logo)" d="M82.33,49.56l-1.59-3.35c-1.12-2.36-1.78-4.82-1.85-7.32-.2-6.97,4.76-12.49,11.33-14.31.24-.07.58.05.76-.23l.56-.07,2.28.04c-1.97-4.21-6.66-5.25-11.11-3.93-.5-.82-1.09-1.46-1.95-1.91-3.95-2.06-7.69-.41-11.48,1.4-4.9,2.35-9.84,3.04-14.87.16,1.1,4.25,4.6,6.96,9.11,6.89-2.02,2.49-3.44,5.19-4.42,8.28l-1.58,4.97c-.59,1.67-1.6,2.93-3.19,4.11,7.83,4.86,12.51,9,17.61,16.25.17.25.42.67.56.95l2.56,5.31c1.72,4.5,2.51,9.3,2.31,14.13-2.58,13.76-5.05,20.23-23.09,25.6,3.12-1.49,6.06-3.4,8.69-5.77,6.69-6.03,10.48-14.63,9.93-23.73-.73-12.08-9.05-21.58-18.96-27.84l-13.1-8.27c-3.46-2.19-6.52-4.7-9.54-7.45l-3.01-3.32c-7.49-9.04-8.63-19.39-3.59-30.16-4.1,3.53-7.27,7.64-9.4,12.54-5.92,13.61-.97,28.82,10.62,37.23l6.12,4.44,4.7,3.44c1.52,1.11,3.46,3.06,4.85,4.5-.02.26-.26.28-.42.31-8.15-6.06-18.54-7.09-27.08-16.36-6.03-6.55-8.8-14.23-8.75-23.11C.4,34.82,1.86,47.67,10.44,57c3.73,4.06,8.24,6.91,13.33,9.01l10.33,3.76c3.74,1.36,7.26,2.92,10.3,5.49l-3.2-1.17c-6.81-2.48-16.49-.9-27.77-6.98-5.88-3.17-10.18-7.95-13.43-14,1.89,13.57,10.4,24.39,24.12,27.37,4.14.9,8.12,1.37,12.34,1.75,3.85.35,7.45,1.3,10.73,3.34,3.91,2.43,6.02,6.76,5.35,11.34-.9,6.12-6.03,9.92-11.55,12.19l-4.96,1.64c13.22-.33,38.8-2.84,47.79-12.69,2.9-3.33,5.38-6.97,6.65-10.97,3.45-9.27,2.8-17.75-1.66-26.65-1.93-3.86-4.25-7.34-6.48-10.88Z"/></svg>
```

### Carte de visite

85 × 55 mm. Recto : fond Charbon `#1A1714`, logotype en Braise `#D94F1E`. Verso : fond blanc `#FDFAF7`, nom en Poppins Bold, coordonnées en Plus Jakarta Sans.

---

## 8. À faire / À éviter (récap)

| ✅ À faire | ❌ À éviter |
|---|---|
| Braise comme couleur d'action, dominante | Multiplier les couleurs vives saturées |
| Poppins pour les titres, Plus Jakarta Sans pour le texte | Arial, Helvetica, polices système |
| Fonds Sable / Charbon pour faire ressortir les accents | Plusieurs couleurs pour l'action principale |
| Hiérarchie Plein → Contour → Souligné constante | Intervertir les niveaux de boutons |
| Logo complet (oiseau + nom) avec zone de protection | Étirer, recolorer ou dissocier le logo |

### Accessibilité (compléments recommandés, non présents dans la charte)

- Texte courant sur fond clair : `--ch` ; `--ar` réservé au texte secondaire (≥ 14px).
- Or en texte : toujours `--or-text` (#B8770A), jamais `--or` sur fond clair.
- Prévoir un état `:focus-visible` visible sur boutons, liens et champs.
- Attribut `alt` / `aria-label` sur logo et icônes porteuses de sens.
