-- Create blog_posts table for main blog functionality
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  read_time TEXT DEFAULT '5 min',
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT
);

-- Create featured_blog_posts table for cross-promotion
CREATE TABLE IF NOT EXISTS featured_blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  image_url TEXT,
  read_time TEXT DEFAULT '5 min',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies for blog_posts
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "blog_posts_select_policy" ON blog_posts
  FOR SELECT USING (true);

-- Allow authenticated users to insert, update, delete
CREATE POLICY "blog_posts_insert_policy" ON blog_posts
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "blog_posts_update_policy" ON blog_posts
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "blog_posts_delete_policy" ON blog_posts
  FOR DELETE USING (auth.role() = 'authenticated');

-- Add RLS policies for featured_blog_posts
ALTER TABLE featured_blog_posts ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "featured_blog_posts_select_policy" ON featured_blog_posts
  FOR SELECT USING (true);

-- Allow authenticated users to insert, update, delete
CREATE POLICY "featured_blog_posts_insert_policy" ON featured_blog_posts
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "featured_blog_posts_update_policy" ON featured_blog_posts
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "featured_blog_posts_delete_policy" ON featured_blog_posts
  FOR DELETE USING (auth.role() = 'authenticated');

-- Add sample blog posts
INSERT INTO blog_posts (title, slug, content, excerpt, read_time, image_url, seo_title, seo_description, seo_keywords) VALUES
('Kuidas valida õiget kotti oma brändile', 'kuidas-valida-oiget-kotti-oma-brandile', '## Kuidas valida õiget kotti oma brändile

Vali õige kott oma brändile võib olla keeruline otsus. Siin on mõned olulised tegurid, mida arvestada:

### 1. Materjal
- **Paber** - ökoloogiline ja odav
- **Rattan** - looduslik ja stiilne
- **Kangas** - vastupidav ja prinditav

### 2. Suurus
Vali suurus vastavalt kasutusele:
- Väiksed kotid (A4) - dokumentide jaoks
- Keskmised kotid (A3) - tavakasutuseks
- Suured kotid - suurte tellimuste jaoks

### 3. Disain
- Lihtne ja selge logo
- Brändi värvid
- Kontaktandmed

**Kokkuvõte:** Õige kott võimendab teie brändi mainet ja pakub klientidele professionaalset kogemust.', 'Praktilised nõuanded sobiva koti valimiseks, mis esindab teie brändi parimatel võimalikult.', '5 min', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop', 'Kuidas valida õiget kotti oma brändile - Leatex', 'Praktilised nõuanded sobiva koti valimiseks, mis esindab teie brändi parimatel võimalikult.', 'kotid, bränd, disain, trükkimine, pakendid'),

('Ökoloogilised pakendilahendused', 'okoloogilised-pakendilahendused', '## Ökoloogilised pakendilahendused

Keskkonnasõbralikud pakendid on tänapäeval olulised nii keskkonna kui ka brändi maine seisukohalt.

### Miks valida ökoloogilisi pakendeid?

1. **Keskkonna kaitse** - vähem plasti ja saasteid
2. **Brändi maine** - klientidele meeldib keskkonnasõbralikkus
3. **Seaduslikud nõuded** - tulevased regulatsioonid

### Meie ökoloogilised lahendused:

- **Taaskasutatavad materjalid**
- **Biodegradeeruvad pakendid**
- **Minimaalne pakendimaterjal**

**Järeldus:** Keskkonnasõbralikud pakendid on investeering tulevikku.', 'Miks on oluline valida keskkonnasõbralikke pakendeid ja kuidas see mõjutab teie brändi mainet.', '3 min', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop', 'Ökoloogilised pakendilahendused - Leatex', 'Miks on oluline valida keskkonnasõbralikke pakendeid ja kuidas see mõjutab teie brändi mainet.', 'ökoloogia, pakendid, keskkonnasõbralik, taaskasutus'),

('Trükikvaliteedi saladused', 'trukikvaliteedi-saladused', '## Trükikvaliteedi saladused

Kvaliteetne trükkimine on kunst, mis nõuab tähelepanu detailidele ja õigeid materjale.

### Kvaliteedi võtmetegurid:

#### 1. Materjalide valik
- Kvaliteetne paber
- Õiged värvid
- Vastupidav lak

#### 2. Trükitehnika
- Digitaaltrükk - kiire ja paindlik
- Offset trükk - suurte koguste jaoks
- UV trükk - eriefektide jaoks

#### 3. Kvaliteedikontroll
- Värvide kontroll
- Teravuse kontroll
- Materjali kontroll

**Tulemus:** Professionaalne välimus, mis jääb meelde.', 'Millised on parimad praktikad kvaliteetse logo ja disaini trükkimiseks kottidele.', '4 min', 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&auto=format&fit=crop', 'Trükikvaliteedi saladused - Leatex', 'Millised on parimad praktikad kvaliteetse logo ja disaini trükkimiseks kottidele.', 'trükkimine, kvaliteet, disain, logo');

-- Add sample featured blog posts
INSERT INTO featured_blog_posts (title, excerpt, image_url, read_time) VALUES
('Kuidas valida õiget kotti oma brändile', 'Praktilised nõuanded sobiva koti valimiseks, mis esindab teie brändi parimatel võimalikult.', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop', '5 min'),
('Ökoloogilised pakendilahendused', 'Miks on oluline valida keskkonnasõbralikke pakendeid ja kuidas see mõjutab teie brändi mainet.', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop', '3 min'),
('Trükikvaliteedi saladused', 'Millised on parimad praktikad kvaliteetse logo ja disaini trükkimiseks kottidele.', 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&auto=format&fit=crop', '4 min');
