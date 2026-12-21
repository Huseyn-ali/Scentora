# Scentora – Premium Fragrance & Lifestyle Store

**Tagline:** *Find Your Signature.*

Scentora is a static multi-page luxury fragrance website built using **HTML5**, **CSS3**, and **Vanilla JavaScript** with no frameworks or backend server required. Developed as an **ICT Semester Project** by **Group 04 (EE 25 B)**, **IST Islamabad**.

## Group Members (Group 04 — EE 25 B)
- **Hussain Ali Ahmad** — *Founder (Group Leader)* — `260401084`
- **Muzamil Nawaz** — *Co-Founder* — `260401037`
- **Fahad Mursleen Joya** — *Co-Founder* — `260401083`

## Live Site URL
- `https://<your-github-username>.github.io/<your-repo-name>/` *(Update after enabling GitHub Pages)*

## Website Pages
1. **Home (`index.html`)** – Editorial perfume hero showcase, brand introduction, featured fragrances with Add to Cart, best-selling collection, and four fragrance categories (`Woody`, `Floral`, `Fresh`, `Oriental`).
2. **Collections (`collections.html`)** – 8 luxury perfumes with distinct English names, unique scent notes, Add to Cart buttons, category filtering, live search, and a structured HTML product table.
3. **Fragrance Finder (`finder.html`)** – Interactive quiz using deterministic scoring across family, occasion, and projection to return **one** tailored fragrance recommendation with an Add to Cart option.
4. **Our Story (`story.html`)** – Brand heritage, three-pillar fragrance philosophy, IST Islamabad location, editorial photography, and four olfactory family cards.
5. **Cart (`contact.html`)** – Functional `localStorage`-backed shopping cart supporting item display, quantity adjustments, removal, live total calculation, empty-cart state, and a client-side demonstration checkout.

## Folder Structure
```text
Scentora/
├── index.html
├── collections.html
├── finder.html
├── story.html
├── contact.html         # Shopping Cart & Demonstration Checkout page
├── css/
│   └── style.css
├── js/
│   ├── main.js          # Shared 8-perfume English catalog, localStorage Cart API, nav, reveals, fallback
│   ├── collections.js   # Renders perfume cards with Add to Cart & filters cards + HTML table
│   ├── finder.js        # Deterministic scoring engine returning 1 tailored recommendation + Add to Cart
│   └── contact.js       # Cart UI rendering, quantity/removal controls, and demonstration checkout
├── images/              # Licensed perfume photographs (JPG) + original SVG fallback
└── README.md
```

## Running Locally
Open `index.html` directly in any modern browser, or start a local static server:

```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Image Credits

| File | Source Image Title | Creator | License | Source URL |
| :--- | :--- | :--- | :--- | :--- |
| `images/hero-signature-perfume.jpg` | 'Pleasure is the flower that passes; remembrance, the lasting perfume.' | ginnerobot | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | https://www.flickr.com/photos/78011127@N00/4321639567 |
| `images/perfume-bois-dambre.jpg` | Perfume. Free public domain CC0 | Unknown (Rawpixel) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | https://www.rawpixel.com/image/6033978/perfume-free-public-domain-cc0-photo |
| `images/perfume-velours-de-rose.jpg` | Perfume gift white | Unknown (Rawpixel) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | https://www.rawpixel.com/image/5934342/photo-image-fashion-gift-white |
| `images/perfume-citrus-neroli-blanc.jpg` | A clear glass bottle partially filled with liquid, featuring a black cap | houseofcleooo | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | https://wordpress.org/photos/photo/5756876787/ |
| `images/perfume-oud-imperial.jpg` | Perfume bottles | Unknown (Rawpixel) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | https://www.rawpixel.com/image/6027555/perfume-bottles-free-public-domain-cc0-photo |
| `images/perfume-cedre-fumee.jpg` | A sleek, modern perfume bottle stands upright on a soft, quilted white surface | Carlos Moreno | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | https://wordpress.org/photos/photo/7936ae1623/ |
| `images/perfume-jasmin-dor.jpg` | Perfume bottles white flower | Unknown (Rawpixel) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | https://www.rawpixel.com/image/6033727/photo-image-flower-public-domain-plant |
| `images/perfume-brise-marine.jpg` | Perfume bottle | eivindtjohei | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | https://www.flickr.com/photos/24693892@N02/3160186124 |
| `images/perfume-saffron-ebene.jpg` | Perfume Bottles | Vetiver Aromatics | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | https://www.flickr.com/photos/64483003@N02/6782333397 |
| `images/story-atelier-perfumery.jpg` | Perfume Bottles | Vetiver Aromatics | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | https://www.flickr.com/photos/64483003@N02/6782330983 |

*Images were cropped, resized and colour-extended for layout. Adaptations of CC BY-SA images are shared under the same CC BY-SA 2.0 license.*
