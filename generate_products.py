import json
import os
import re

pdf_data = {
    "Soaps and Detergent": [
        "Acid Slurry", "Caustic Soda Flakes", "Caustic Lye", "Soda Ash", 
        "Sodium Tri Poly Phosphate (STPP)", "Alpha Olefin Sulfonate (A.O.S.)", 
        "Sodium Lauryl Ether Sulphates (S.L.E.S.)", "Refined Glycerine (Industrial Grade)", 
        "Cocamidopropyl Betaine (CAPB)", "Coconut Diethanolamide (CDEA)"
    ],
    "Textile Industry": [
        "Acrylic Acid", "Borax", "Boric Acid", "Citric Acid", 
        "Emulsifier (9.5/4.5/1.5 MOL)", "Phosphoric Acid", 
        "Sodium Formate", "Sodium Gluconate", "Stearic Acid"
    ],
    "Food Industry": [
        "Acetic Acid", "Citric Acid", "Sodium Benzoate", "Sorbitol", 
        "Sodium Monofluorophosphate"
    ],
    "Oil Field": [
        "Di Ethanol Amine", "Mono Ethanol Amine", "Butyl Glycol", 
        "Mono Ethylene Glycol", "Di Ethylene Glycol", "Propylene Glycol"
    ],
    "Plastic Industry": [
        "Iso Propyl Alcohol", "Titanium Dioxide", "Zinc Oxide", "Pigments"
    ],
    "Pharma Industry": [
        "Dimethyl Sulfoxide (DMSO)", "Refined Glycerine (IP/USP Grade)", "Propylene Glycol", 
        "Iso Propyl Alcohol", "Chloroform", "Iodine", "Di Methyl Formamide (DMF)", 
        "Tetrahydrofuran (THF)", "Paraformaldehyde 96%", "Benzyl Alcohol", 
        "Benzyl Chloride", "Poly Ethylene Glycol (PEG)", "Acetone", 
        "Tri Ethyl Ortho Formate"
    ],
    "Other Items": [
        "Calcium Carbonate", "Caustic Soda Potash", "Citric Acid Monohydrate", 
        "Citric Acid Anhydrous", "Di Butyl Phthalate", "Di Ethylene Triamine", 
        "Hydrazine Hydride", "Sodium Thiosulphate", "Sodium Nitrate", 
        "Sodium Nitrite", "Sodium Bichromate", "Sodium Hydrosulphide", 
        "Sodium Hypo Chloride", "Sulphur Black", "Turkey Red Oil", "TCCA 90%", 
        "Tri Sodium Phosphate", "Dicalcium Phosphate", "Oxalic Acid", 
        "Bleaching Powder", "Formic Acid", "Ferric Chloride", "Copper Sulphate", 
        "Sodium Acetate", "Sodium Bi Carbonate", "Sodium Meta Bisulphite", 
        "Sodium Sulphate", "Sodium Sulphite", "Caustic Soda Prills", 
        "Hydrated Lime", "Dolomite Powder", "Megawhite 2B / Tinopol", 
        "Hydrogen Peroxide", "Formaldehyde", "Ammonium Chloride", "HCL", 
        "Ammonia Alum Lumps", "Potassium Permanganate", "Eco-Acid", "D.C.D.A.", 
        "Calcium Chloride", "Magnesium Chloride", "Magnesium Sulphate", 
        "Sodium Chloride", "China Clay"
    ]
}

def slugify(text):
    text = text.lower()
    text = re.sub(r'[^a-z0-9]+', '-', text)
    return text.strip('-')

# Page addresses that were published with an old spelling. The names are corrected,
# but the slugs stay so existing links keep working.
SLUG_OVERRIDES = {
    ("Soaps and Detergent", "Refined Glycerine (Industrial Grade)"): "refined-glyceriene",
    ("Textile Industry", "Sodium Gluconate"): "sodium-glucomate",
    ("Oil Field", "Propylene Glycol"): "proplene-glycol",
    ("Pharma Industry", "Refined Glycerine (IP/USP Grade)"): "refined-glycerine",
    ("Pharma Industry", "Propylene Glycol"): "proplene-glycol",
    ("Pharma Industry", "Tetrahydrofuran (THF)"): "tetra-hydrofuren-thf",
    ("Pharma Industry", "Paraformaldehyde 96%"): "paraformaldehde-96",
    ("Other Items", "Sodium Bichromate"): "sodium-bicromate",
}

PRODUCTS_FILE = 'src/data/products.ts'

def load_existing():
    """Read the products already in products.ts, which is the source of truth.

    CAS numbers, formulas and other details are edited there by hand, so this
    script only adds missing products. If the file cannot be read as expected,
    it stops with an error instead of overwriting it.
    """
    if not os.path.exists(PRODUCTS_FILE):
        return {}
    with open(PRODUCTS_FILE, encoding='utf-8') as f:
        content = f.read()
    match = re.search(r'export const products: Product\[\] = (\[.*?\n\]);', content, re.S)
    if not match:
        raise SystemExit(f"Could not find the product list in {PRODUCTS_FILE}. Nothing was changed.")
    return {p["slug"]: p for p in json.loads(match.group(1))}

existing = load_existing()
products = []
categories = []
seen_slugs = set()

icon_map = {
    "Soaps and Detergent": "cleaning_services",
    "Textile Industry": "styler",
    "Food Industry": "restaurant",
    "Oil Field": "oil_barrel",
    "Plastic Industry": "category",
    "Pharma Industry": "medication",
    "Other Items": "science"
}

for cat_name, items in pdf_data.items():
    cat_slug = slugify(cat_name)
    categories.append({
        "slug": cat_slug,
        "name": cat_name,
        "icon": icon_map.get(cat_name, "science")
    })
    
    for item in items:
        p_slug = SLUG_OVERRIDES.get((cat_name, item), slugify(item))
        if p_slug in seen_slugs:
            continue
        seen_slugs.add(p_slug)

        if p_slug in existing:
            products.append(existing[p_slug])
            continue

        products.append({
            "slug": p_slug,
            "name": item,
            "casNumber": "TBA",
            "formula": "TBA",
            "category": cat_name,
            "categorySlug": cat_slug,
            "purity": "Standard",
            "grades": ["Industrial"],
            "status": "Available",
            "description": f"{item} is a premium chemical product supplied by Paras Chem India for the {cat_name}.",
            "specifications": [],
            "applications": [],
            "icon": icon_map.get(cat_name, "science")
        })

# Keep products that were added by hand in products.ts
products.extend(p for slug, p in existing.items() if slug not in seen_slugs)

ts_content = f'''export interface ProductSpecification {{
  property: string;
  value: string;
  unit: string;
}}

export interface ProductApplication {{
  icon: string;
  title: string;
  description: string;
  industrySlug?: string;
}}

export interface Product {{
  slug: string;
  name: string;
  casNumber: string;
  formula?: string;
  category: string;
  categorySlug: string;
  purity: string;
  grades: string[];
  form?: string;
  packaging?: string;
  origin?: string;
  status: "Available" | "Out of Stock";
  description: string;
  specifications: ProductSpecification[];
  applications: ProductApplication[];
  image?: string;
  icon: string;
}}

export const products: Product[] = {json.dumps(products, indent=2, ensure_ascii=False)};

export const categories = {json.dumps(categories, indent=2, ensure_ascii=False)};

export const industryFilters = [
  "Soaps and Detergent",
  "Textile Industry",
  "Food Industry",
  "Oil Field",
  "Plastic Industry",
  "Pharma Industry",
  "Other Items"
];
'''

with open(PRODUCTS_FILE, 'w', encoding='utf-8', newline='\n') as f:
    f.write(ts_content)

print(f"{PRODUCTS_FILE}: kept {len(existing)} products, added {len(products) - len(existing)}")
