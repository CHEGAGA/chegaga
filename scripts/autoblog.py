import os
import re
import json
import random
import time
from datetime import datetime, timezone
import requests

# 1. Paths & Configuration
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS_FILE = os.path.join(BASE_DIR, "topics.txt")
USED_TOPICS_FILE = os.path.join(BASE_DIR, "used_topics.txt")
USED_IMAGES_FILE = os.path.join(BASE_DIR, "used_images.json")
APP_JS_FILE = os.path.join(BASE_DIR, "app.js")
BLOG_HTML_FILE = os.path.join(BASE_DIR, "blog.html")
SITEMAP_FILE = os.path.join(BASE_DIR, "sitemap.xml")
LLMS_FULL_FILE = os.path.join(BASE_DIR, "llms-full.txt")

GH_TOKEN = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN", "")
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "").strip()
POLLINATIONS_API_KEY = os.environ.get("POLLINATIONS_API_KEY", "").strip()
EVENT_NAME = os.environ.get("GITHUB_EVENT_NAME", "manual")

# Enforce strictly 1 post per day on scheduled runs
today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
if EVENT_NAME == "schedule" and os.path.exists(USED_TOPICS_FILE):
    with open(USED_TOPICS_FILE, "r", encoding="utf-8") as f:
        used_lines = f.read()
    if f"{today_str} |" in used_lines:
        print(f"Daily post already published for {today_str}. Skipping scheduled run.")
        exit(0)

# 2. Rich Categorized Image Library (Diverse, High-Quality Chegaga Images)
IMAGE_CATEGORIES = {
    "camel": [
        "images/trek-caravan-dunes.jpg",
        "images/hero-caravan-sunset.jpg",
        "images/activity-camel.jpg",
        "images/hero-caravan.jpg",
        "images/hero-caravan-dunes.jpg",
        "garoly/activity-camel.jpg",
        "garoly/photo_caravan_dunes.jpg"
    ],
    "camp": [
        "images/camp-luxury.jpg",
        "images/camp-panoramic.jpg",
        "images/camp-tents.jpg",
        "images/camp-breakfast.jpg",
        "images/hero-camp-feast.jpg",
        "images/slider-milkyway-camp.jpg",
        "images/trek-tent-night.jpg",
        "images/WhatsApp Image 2026-08-12 at 21.23.04.jpeg"
    ],
    "quad": [
        "images/activity-quad-rider.jpg",
        "images/activity-quad.jpg",
        "garoly/activity-quad.jpg"
    ],
    "safari": [
        "images/activity-4x4.jpg",
        "images/tour-lake-iriqui.jpg",
        "images/tour-foum-zguid.jpg",
        "images/tour-jbel-bani.jpg"
    ],
    "stars": [
        "images/stargazing-night.jpg",
        "images/hero-milkyway.jpg",
        "images/hero-stars.jpg",
        "images/slider-milkyway-night.jpg",
        "images/camp-night.jpg"
    ],
    "sandboard": [
        "images/sandboarding-dunes.jpg",
        "images/activity-sandboard.jpg",
        "garoly/activity-sandboard.jpg"
    ],
    "culture": [
        "images/blog-tea.jpg",
        "garoly/photo_5902144165997383483_y.jpg",
        "garoly/photo_5902144165997383494_y.jpg",
        "garoly/photo_5902144165997383487_x.jpg",
        "images/activity-campfire.jpg",
        "images/trek-campfire-night.jpg",
        "garoly/activity-campfire.jpg"
    ],
    "marrakech": [
        "images/tour-ait-ben-haddou.jpg",
        "images/tour-ait-ben-haddou-clean.jpg",
        "images/tour-ouarzazate.jpg",
        "images/kasbah-om-hanch.jpg"
    ],
    "general": [
        "images/hero-dunes.jpg",
        "images/gallery-dunes.jpg",
        "images/about-chegaga.jpg",
        "images/blog-sunrise.jpg",
        "images/slider-desert-jump.jpg",
        "garoly/photo_5902144165997383478_y.jpg"
    ]
}

def load_used_images():
    if os.path.exists(USED_IMAGES_FILE):
        try:
            with open(USED_IMAGES_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []
    return []

def save_used_images(used):
    with open(USED_IMAGES_FILE, "w", encoding="utf-8") as f:
        json.dump(used, f, indent=2, ensure_ascii=False)

def select_best_image(topic):
    """Selects the most thematic image while preventing repetition."""
    topic_lower = topic.lower()
    cat = "general"
    
    if any(k in topic_lower for k in ["dromadaire", "méharée", "meharee", "chameau", "caravane"]):
        cat = "camel"
    elif any(k in topic_lower for k in ["bivouac", "camp", "tente", "lune de miel", "dormir", "nuit"]):
        cat = "camp"
    elif any(k in topic_lower for k in ["quad", "buggy", "sensations"]):
        cat = "quad"
    elif any(k in topic_lower for k in ["4x4", "safari", "paris-dakar", "iriki", "piste", "foum zguid"]):
        cat = "safari"
    elif any(k in topic_lower for k in ["étoile", "etoile", "voie lactée", "ciel", "astronomie", "bortle"]):
        cat = "stars"
    elif any(k in topic_lower for k in ["sandboard", "surf", "glisse"]):
        cat = "sandboard"
    elif any(k in topic_lower for k in ["thé", "pain", "taguella", "nomade", "feu", "musique", "hospitalité", "chèche"]):
        cat = "culture"
    elif any(k in topic_lower for k in ["marrakech", "ouarzazate", "kasbah", "ait ben haddou", "tichka"]):
        cat = "marrakech"
        
    candidates = IMAGE_CATEGORIES.get(cat, IMAGE_CATEGORIES["general"])
    used_images = load_used_images()
    
    # Pick candidate used least recently or not at all
    available = [img for img in candidates if img not in used_images[-10:]]
    if not available:
        available = candidates
        
    chosen = random.choice(available)
    used_images.append(chosen)
    # Keep last 30 used images in history
    save_used_images(used_images[-30:])
    return chosen

def slugify(text):
    text = text.lower()
    text = text.replace("œ", "oe").replace("æ", "ae")
    text = re.sub(r"[àáâãäå]", "a", text)
    text = re.sub(r"[èéêë]", "e", text)
    text = re.sub(r"[ìíîï]", "i", text)
    text = re.sub(r"[òóôõö]", "o", text)
    text = re.sub(r"[ùúûü]", "u", text)
    text = re.sub(r"[ç]", "c", text)
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")[:60]

# 3. Read Next Topic
if not os.path.exists(TOPICS_FILE):
    print("Error: topics.txt not found.")
    exit(1)

with open(TOPICS_FILE, "r", encoding="utf-8") as f:
    raw_topics = [line.strip() for line in f if line.strip() and not line.strip().startswith("#")]

if not raw_topics:
    print("No remaining topics in topics.txt! All topics have been published.")
    exit(0)

selected_topic = raw_topics[0]
print(f"\n==========================================")
print(f"Next SEO Topic: {selected_topic}")
print(f"Language: Français (Erg Chegaga Sahara Tours)")
print(f"==========================================\n")

# 4. Prompt Engineering for Deep-Dive French SEO
system_prompt = (
    "Tu es le guide nomade expert et rédacteur SEO principal pour 'Erg Chegaga Desert Tours' (https://ergchegaga.com), "
    "la référence locale du tourisme authentique dans le grand erg du Sud marocain (M'hamid El Ghizlane, Zagora, Foum Zguid, Lac Iriki).\n\n"
    "Consignes de rédaction indispensables :\n"
    "1. Rédige un article de blog complet, captivant et très approfondi de 950 à 1 200 mots STRICTEMENT EN FRANÇAIS.\n"
    "2. CONCENTRE-TOI UNIQUEMENT SUR ERG CHEGAGA : chaque section, chaque sous-titre et chaque conseil doit parler exclusivement du désert d'Erg Chegaga (ses dunes de 300 m, ses bivouacs, ses activités et ses pistes). Ne parle pas d'autres déserts ou destinations concurrentes (ne mentionne pas Merzouga).\n"
    "3. Le ton doit être immersif, chaleureux, expert et authentique (l'âme nomade, le silence majestueux, le thé au coin du feu, les 300 m de dunes).\n"
    "4. NE MENTIONNE AUCUN PRIX FIXE en euros ou dirhams. Précise que les tarifs sont personnalisés et 'Sur Demande' en contactant l'équipe directement sur WhatsApp.\n"
    "5. Structure SEO + AEO + GEO obligatoire :\n"
    "   - Commence par un encadré 'Réponse Rapide' (40 à 55 mots) dans un <div class=\"p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl\"><strong>En Bref :</strong> ...</div>.\n"
    "   - 4 à 5 sous-titres bien formulés avec <h4>1. ...</h4>, <h4>2. ...</h4>, etc.\n"
    "   - Inclus naturellement des liens internes HTML vers <a href=\"tours.html\" class=\"text-desert-terracotta underline font-semibold\">nos circuits 4x4</a>, <a href=\"camp.html\" class=\"text-desert-terracotta underline font-semibold\">notre bivouac de luxe</a>, et <a href=\"activities.html\" class=\"text-desert-terracotta underline font-semibold\">nos activités sahariennes</a>.\n"
    "   - Des paragraphes riches avec <p class=\"mb-4\">, des listes à puces <ul class=\"list-disc pl-5 mb-4 space-y-2 text-desert-stone/85\"> et <strong> pour les termes clés.\n"
    "   - Termine par une section <h4>Questions Fréquentes (FAQ)</h4> contenant 3 questions/réponses précises.\n"
    "6. Retourne UNIQUEMENT un objet JSON valide sans balises markdown markdown/json, avec cette structure exacte :\n"
    "{\n"
    "  \"title\": \"Titre percutant et accrocheur\",\n"
    "  \"tag\": \"Catégorie (ex: Bivouac de Luxe, Aventure 4x4, Guide Nomade, Astronomie, Histoire du Sahara)\",\n"
    "  \"snippet\": \"Une description de 2 phrases (150-160 caractères) optimisée pour Google Meta Description\",\n"
    "  \"content\": \"Le contenu HTML de l'article formaté avec <p>, <h4>, <ul>, <li>, <strong>\"\n"
    "}"
)

user_prompt = f"Rédige l'article complet et détaillé sur le sujet : '{selected_topic}'."

# 5. Multi-Provider AI Inference Pipeline (100% Free)
def parse_ai_json(raw_text):
    cleaned = re.sub(r"^```json\s*", "", raw_text.strip())
    cleaned = re.sub(r"^```\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned).strip()
    for strict_mode in (True, False):
        try:
            data = json.loads(cleaned, strict=strict_mode)
            if isinstance(data, dict) and data.get("content"):
                return data
        except Exception:
            pass
    # Regex fallback if LLM left unescaped quotes or newlines inside content
    m_title = re.search(r'"title"\s*:\s*"([^"\n]+)"', cleaned)
    m_tag = re.search(r'"tag"\s*:\s*"([^"\n]+)"', cleaned)
    m_snippet = re.search(r'"snippet"\s*:\s*"([^"\n]+)"', cleaned)
    m_content = re.search(r'"content"\s*:\s*"(.*)"\s*\}?\s*$', cleaned, re.S)
    if m_content:
        return {
            "title": m_title.group(1) if m_title else selected_topic,
            "tag": m_tag.group(1) if m_tag else "Guide du Désert",
            "snippet": m_snippet.group(1) if m_snippet else "",
            "content": m_content.group(1).replace('\\"', '"').replace('\\n', '\n')
        }
    return None

article_data = None

# Attempt 1: Google Gemini Free Tier with automatic active-model discovery
if GEMINI_API_KEY and not article_data:
    gemini_models = ["gemini-flash-latest", "gemini-flash-lite-latest", "gemini-3-flash-preview"]
    try:
        m_res = requests.get(
            f"https://generativelanguage.googleapis.com/v1beta/models?key={GEMINI_API_KEY}",
            timeout=15
        )
        if m_res.status_code == 200:
            discovered = [
                m["name"].replace("models/", "")
                for m in m_res.json().get("models", [])
                if "generateContent" in m.get("supportedGenerationMethods", [])
                and "flash" in m["name"].lower()
                and "tts" not in m["name"].lower()
                and "image" not in m["name"].lower()
            ]
            if discovered:
                # Prefer *-latest aliases first, then newest discovered flash models
                prioritized = [m for m in discovered if "latest" in m] + [m for m in discovered if "latest" not in m]
                gemini_models = prioritized[:5]
    except Exception as e:
        print(f"Gemini model discovery note: {e}")

    for g_model in gemini_models:
        print(f"Attempting Google Gemini ({g_model})...")
        try:
            g_res = requests.post(
                f"https://generativelanguage.googleapis.com/v1beta/models/{g_model}:generateContent?key={GEMINI_API_KEY}",
                headers={"Content-Type": "application/json"},
                json={
                    "contents": [{"parts": [{"text": f"{system_prompt}\n\n{user_prompt}"}]}],
                    "generationConfig": {"temperature": 0.7, "responseMimeType": "application/json"}
                },
                timeout=90
            )
            if g_res.status_code == 200:
                raw_txt = g_res.json()["candidates"][0]["content"]["parts"][0]["text"]
                article_data = parse_ai_json(raw_txt)
                if article_data:
                    print(f"Google Gemini ({g_model}) generation successful!")
                    break
            else:
                print(f"Gemini ({g_model}) status: {g_res.status_code} - {g_res.text[:150]}")
        except Exception as e:
            print(f"Gemini ({g_model}) error: {e}")

# Attempt 2: Groq Free Tier with automatic active-model discovery
if GROQ_API_KEY and not article_data:
    groq_models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"]
    try:
        gm_res = requests.get(
            "https://api.groq.com/openai/v1/models",
            headers={"Authorization": f"Bearer {GROQ_API_KEY}"},
            timeout=15
        )
        if gm_res.status_code == 200:
            g_disc = [
                m["id"] for m in gm_res.json().get("data", [])
                if "llama" in m["id"].lower() and "guard" not in m["id"].lower() and "whisper" not in m["id"].lower()
            ]
            if g_disc:
                groq_models = sorted(g_disc, reverse=True)[:4]
    except Exception as e:
        print(f"Groq model discovery note: {e}")

    for groq_model in groq_models:
        print(f"Attempting Groq ({groq_model})...")
        try:
            gr_res = requests.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"},
                json={
                    "model": groq_model,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt}
                    ],
                    "temperature": 0.7,
                    "response_format": {"type": "json_object"}
                },
                timeout=90
            )
            if gr_res.status_code == 200:
                article_data = parse_ai_json(gr_res.json()["choices"][0]["message"]["content"])
                if article_data:
                    print(f"Groq ({groq_model}) generation successful!")
                    break
            else:
                print(f"Groq ({groq_model}) status: {gr_res.status_code} - {gr_res.text[:150]}")
        except Exception as e:
            print(f"Groq ({groq_model}) error: {e}")

# Attempt 3: Pollinations Gen API (uses POLLINATIONS_API_KEY if set, or anonymous where allowed)
gen_models = [
    "openai/gpt-5.4-nano",
    "mistralai/mistral-large-4",
    "deepseek/deepseek-v4.1-flash-1017"
]
poll_headers = {"Content-Type": "application/json"}
if POLLINATIONS_API_KEY:
    poll_headers["Authorization"] = f"Bearer {POLLINATIONS_API_KEY}"

for model in gen_models:
    if article_data:
        break
    print(f"Attempting Pollinations Gen API ({model})...")
    try:
        poll_res = requests.post(
            "https://gen.pollinations.ai/v1/chat/completions",
            headers=poll_headers,
            json={
                "model": model,
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                "temperature": 0.7
            },
            timeout=120
        )
        if poll_res.status_code == 200:
            content_str = poll_res.json()["choices"][0]["message"]["content"]
            article_data = parse_ai_json(content_str)
            if article_data:
                print(f"Pollinations Gen API ({model}) generation successful!")
                break
            else:
                print(f"Pollinations Gen API ({model}) JSON parse returned None")
        else:
            print(f"Pollinations Gen API ({model}) status: {poll_res.status_code} - {poll_res.text[:150]}")
    except Exception as e:
        print(f"Pollinations Gen API ({model}) error: {e}")
    time.sleep(2)

if not article_data or not article_data.get("content"):
    print("Error: Failed to generate article from all free AI providers.")
    exit(1)

# 6. Assemble Final Article
article_title = article_data.get("title", selected_topic).strip()
article_tag = article_data.get("tag", "Guide du Désert").strip()
article_snippet = article_data.get("snippet", "").strip()
article_content = article_data.get("content", "").strip()
article_slug = slugify(article_title)
article_image = select_best_image(selected_topic)

# Format Date: "Nov 2026"
months_fr = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"]
now = datetime.now(timezone.utc)
article_date = f"{months_fr[now.month - 1]} {now.year}"

# Append Call To Action Block at the end of article content
cta_block = f"""
      <div class="mt-8 p-6 bg-desert-sand/30 rounded-2xl border border-desert-sand/70 space-y-3">
        <h5 class="font-heading font-extrabold text-lg text-desert-stone">Envie de Vivre l'Expérience d'Erg Chegaga ?</h5>
        <p class="text-xs sm:text-sm text-desert-stone/80">Nos guides nomades locaux organisent votre aventure sur-mesure au départ de M'hamid, Zagora, Ouarzazate ou Marrakech. Bivouac de luxe, méharée et traversée 4x4.</p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="tours.html" class="px-5 py-2.5 bg-desert-terracotta hover:bg-desert-ochre text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors">
            Voir Nos Circuits 4x4
          </a>
          <a href="camp.html" class="px-5 py-2.5 bg-desert-stone hover:bg-desert-terracotta text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors">
            Découvrir le Bivouac
          </a>
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'{article_title}'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>
"""

final_content = article_content + cta_block

# 7. Inject into app.js
if not os.path.exists(APP_JS_FILE):
    print("Error: app.js not found.")
    exit(1)

with open(APP_JS_FILE, "r", encoding="utf-8") as f:
    app_js_text = f.read()

# Build the JS object representation
clean_title_js = article_title.replace('"', '\\"')
clean_tag_js = article_tag.replace('"', '\\"')
clean_snippet_js = article_snippet.replace('"', '\\"')
# Escape backticks in content
escaped_content = final_content.replace('`', '\\`').replace('${', '\\${')

article_js_snippet = f"""  {{
    id: "{article_slug}",
    title: "{clean_title_js}",
    tag: "{clean_tag_js}",
    date: "{article_date}",
    image: "{article_image}",
    snippet: "{clean_snippet_js}",
    content: `
{escaped_content}
    `
  }},
"""

# Insert immediately after `const blogArticles = [\n`
target_marker = "const blogArticles = ["
if target_marker in app_js_text:
    idx = app_js_text.find(target_marker) + len(target_marker)
    # Check if newline follows
    if app_js_text[idx:idx+1] == "\n":
        idx += 1
    new_app_js = app_js_text[:idx] + article_js_snippet + app_js_text[idx:]
    with open(APP_JS_FILE, "w", encoding="utf-8") as f:
        f.write(new_app_js)
    print(f"Successfully added '{article_title}' to app.js (ID: {article_slug})!")
else:
    print("Error: Could not find 'const blogArticles = [' in app.js")
    exit(1)

# 8. Update blog.html Schema & sitemap.xml
if os.path.exists(BLOG_HTML_FILE):
    try:
        today_iso = now.strftime("%Y-%m-%d")
        with open(BLOG_HTML_FILE, "r", encoding="utf-8") as f:
            blog_html_text = f.read()
        
        schema_marker = '"blogPost": ['
        if schema_marker in blog_html_text:
            schema_entry = f"""
          {{
            "@type": "BlogPosting",
            "headline": "{clean_title_js}",
            "description": "{clean_snippet_js}",
            "image": "https://ergchegaga.com/{article_image}",
            "datePublished": "{today_iso}",
            "author": {{
              "@type": "Organization",
              "name": "Erg Chegaga Desert Tours"
            }}
          }},"""
            idx = blog_html_text.find(schema_marker) + len(schema_marker)
            new_blog_html = blog_html_text[:idx] + schema_entry + blog_html_text[idx:]
            with open(BLOG_HTML_FILE, "w", encoding="utf-8") as f:
                f.write(new_blog_html)
            print("Updated blog.html Schema.org blogPost list!")
    except Exception as e:
        print(f"blog.html update note: {e}")

if os.path.exists(SITEMAP_FILE):
    try:
        today_iso = now.strftime("%Y-%m-%d")
        with open(SITEMAP_FILE, "r", encoding="utf-8") as f:
            sitemap_content = f.read()
        
        # Update blog.html lastmod
        sitemap_content = re.sub(
            r"(<loc>https://ergchegaga\.com/blog\.html</loc>\s*<lastmod>)[^<]+(</lastmod>)",
            rf"\g<1>{today_iso}\g<2>",
            sitemap_content
        )
        with open(SITEMAP_FILE, "w", encoding="utf-8") as f:
            f.write(sitemap_content)
        print("Updated sitemap.xml with today's date!")
    except Exception as e:
        print(f"Sitemap update warning: {e}")

# 9. Update llms-full.txt & Topics Queue
if os.path.exists(LLMS_FULL_FILE):
    try:
        with open(LLMS_FULL_FILE, "r", encoding="utf-8") as f:
            llms_txt = f.read()
        if "## Articles Récents du Blog" not in llms_txt:
            llms_txt += "\n\n---\n\n## Articles Récents du Blog\n"
        llms_txt += f"- **{article_title}** ({today_str}) : {article_snippet} ([Lire sur le blog](https://ergchegaga.com/blog.html))\n"
        with open(LLMS_FULL_FILE, "w", encoding="utf-8") as f:
            f.write(llms_txt)
        print("Updated llms-full.txt with new article!")
    except Exception as e:
        print(f"llms-full.txt update warning: {e}")

with open(TOPICS_FILE, "w", encoding="utf-8") as f:
    f.write("\n".join(raw_topics[1:]) + "\n")

with open(USED_TOPICS_FILE, "a", encoding="utf-8") as f:
    f.write(f"{today_str} | {selected_topic}\n")

print(f"\n==========================================")
print(f"Article Published Successfully!")
print(f"Title: {article_title}")
print(f"Slug: {article_slug}")
print(f"Category: {article_tag}")
print(f"Image: {article_image}")
print(f"Remaining Topics: {len(raw_topics) - 1}")
print(f"==========================================\n")
