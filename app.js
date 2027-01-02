document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initMobileMenu();
  initHeroSlider();
  initStatsCounters();
  initActivitiesModals();
  initGalleryLightbox();
  initBlogSection();
  initTestimonialsSlider();
  initFaqAccordion();
  initBookingForm();
  initWhatsAppWidget();
  initBackToTop();
});

/* ==========================================
   1. NAVBAR SCROLL EFFECT
   ========================================== */
function initNavbar() {
  const header = document.getElementById("main-header");
  const navLinks = document.querySelectorAll(".nav-link-item");
  const logoText = document.getElementById("nav-logo-text");

  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.remove("nav-transparent", "text-white");
      header.classList.add("nav-glass", "text-desert-stone");

      navLinks.forEach(link => {
        link.classList.remove("text-white", "hover:text-desert-gold");
        link.classList.add("text-desert-stone", "hover:text-desert-terracotta");
      });
      if (logoText) {
        logoText.classList.remove("text-white");
        logoText.classList.add("text-desert-stone");
      }
    } else {
      header.classList.remove("nav-glass", "text-desert-stone");
      header.classList.add("nav-transparent", "text-white");

      navLinks.forEach(link => {
        link.classList.remove("text-desert-stone", "hover:text-desert-terracotta");
        link.classList.add("text-white", "hover:text-desert-gold");
      });
      if (logoText) {
        logoText.classList.remove("text-desert-stone");
        logoText.classList.add("text-white");
      }
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================
   2. MOBILE NAV DRAWER
   ========================================== */
function initMobileMenu() {
  const openBtn = document.getElementById("mobile-menu-open-btn");
  const closeBtn = document.getElementById("mobile-menu-close-btn");
  const drawer = document.getElementById("mobile-menu-drawer");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  if (!drawer) return;

  const openDrawer = () => {
    drawer.classList.remove("translate-x-full", "pointer-events-none");
    drawer.classList.add("pointer-events-auto");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    drawer.classList.add("translate-x-full", "pointer-events-none");
    drawer.classList.remove("pointer-events-auto");
    document.body.style.overflow = "";
  };

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener("click", () => {
      closeDrawer();
    });
  });
}

/* ==========================================
   3. HERO SLIDER (SWIPER)
   ========================================== */
function initHeroSlider() {
  if (typeof Swiper !== "undefined" && document.querySelector(".swiper-hero")) {
    new Swiper(".swiper-hero", {
      loop: true,
      effect: "fade",
      speed: 1200,
      autoplay: {
        delay: 5500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".hero-swiper-pagination",
        clickable: true,
      },
    });
  }
}

/* ==========================================
   4. STATS COUNTER ANIMATION
   ========================================== */
function initStatsCounters() {
  const counters = document.querySelectorAll(".counter-number");
  if (!counters.length) return;

  const countUp = (element) => {
    const target = parseInt(element.getAttribute("data-target"), 10);
    const duration = 1800;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const currentVal = Math.floor(progress * target);
      element.textContent = currentVal.toLocaleString();

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.textContent = target.toLocaleString();
      }
    };

    window.requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(counter => observer.observe(counter));
}

/* ==========================================
   5. ACTIVITIES QUICK VIEW MODALS & DATA
   ========================================== */
const activitiesData = {
  camel: {
    title: "Balade à dos de dromadaire (Coucher & Lever de soleil)",
    image: "images/trek-caravan-dunes.jpg",
    badge: "Le Plus Authentique",
    duration: "1h30 - 2 Heures",
    price: "Sur Demande",
    highlights: ["Chèche nomade traditionnel offert", "Ascension de la grande crête pour le coucher du soleil", "Cérémonie du thé au sommet des dunes", "Guide chamelier saharien professionnel"],
    desc: "Embarquez pour un voyage saharien emblématique au rythme apaisant des dromadaires à travers les vagues dorées d'Erg Chegaga. Ressentez ce que vivaient les caravanes nomades depuis des millénaires lorsque le soleil couchant transforme le sable doré en un océan pourpre flamboyant."
  },
  safari4x4: {
    title: "Safari 4x4 Hors-Piste & Dunes Géantes",
    image: "images/tour-lake-iriqui.jpg",
    badge: "Adrénaline & Grands Espaces",
    duration: "Demi-journée ou Journée complète",
    price: "Sur Demande",
    highlights: ["Traversée des mythiques pistes du Paris-Dakar", "Traversée sauvage de l'ancien lac asséché d'Iriki", "Visite des gisements de fossiles millénaires", "Chauffeurs-guides experts du désert"],
    desc: "Domptez l'immensité sauvage entre M'hamid, le lac Iriki et les dunes d'Erg Chegaga à bord de nos véhicules 4x4 tout-terrain. Traversez les plateaux d'acacias, les fonds marins préhistoriques fossilisés et des crêtes de dunes spectaculaires à couper le souffle."
  },
  quad: {
    title: "Expédition Quad & Buggy dans les Dunes",
    image: "images/activity-quad-rider.jpg",
    badge: "Aventure & Sensations",
    duration: "1 à 3 Heures",
    price: "Sur Demande",
    highlights: ["Quads Yamaha & Polaris haut de gamme", "Équipement de sécurité complet fourni", "Parcours guidé à travers les crêtes sablonneuses", "Arrêts photos & vidéos panoramiques"],
    desc: "Faites monter l'adrénaline aux commandes de votre quad à travers les étendues infinies du Sahara. Des pistes rapides aux grandes pentes de sable fin, cette aventure dynamique est adaptée aussi bien aux débutants qu'aux pilotes chevronnés."
  },
  sandboarding: {
    title: "Sandboarding sur Dunes Géantes (300m)",
    image: "images/sandboarding-dunes.jpg",
    badge: "Plaisir & Glisse Pure",
    duration: "Illimité durant le séjour",
    price: "Inclus avec le Bivouac / Sur Demande",
    highlights: ["Planches spécialement fartées pour le sable", "Adapté à tous les âges et niveaux", "Panoramas exceptionnels au sommet", "Photos et vidéos d'action mémorables"],
    desc: "Prenez votre planche de sandboard et glissez sur les plus hautes dunes naturelles du Maroc. Debout comme sur un snowboard ou assis, Erg Chegaga offre des descentes jusqu'à 300 mètres de hauteur pour des sensations inoubliables."
  },
  stargazing: {
    title: "Astronomie & Voie Lactée sous les Étoiles",
    image: "images/stargazing-night.jpg",
    badge: "Nuit Magique",
    duration: "Toutes les nuits claires",
    price: "Inclus avec le Bivouac",
    highlights: ["Zéro pollution lumineuse (Ciel Bortle 1)", "Voie Lactée visible à l'œil nu", "Guidage et lecture des constellations au laser", "Contes au coin du feu sous les étoiles"],
    desc: "Erg Chegaga est l'un des rares sanctuaires au monde sans aucune pollution lumineuse (Bortle 1). Allongé sur des tapis berbères, admirez des millions d'étoiles scintillantes, des pluies d'étoiles filantes et le spectacle grandiose de la Voie Lactée."
  },
  nomadmusic: {
    title: "Soirée Feu de Camp & Musique Nomade Live",
    image: "images/trek-campfire-night.jpg",
    badge: "Âme Culturelle Saharienne",
    duration: "Chaque Soirée",
    price: "Inclus avec le Bivouac",
    highlights: ["Rythmes traditionnels Gnawa et sahariens", "Cercle de percussions berbères interactif", "Contes et poésies orales nomades", "Thé à la menthe frais et fruits secs"],
    desc: "Rassemblez-vous autour des braises du feu de camp après un dîner sous les tentes caïdales. Les musiciens nomades partagent leurs mélodies ancestrales et vous invitent à danser, jouer des tambours et célébrer la vie sous le dôme étoilé du désert."
  }
};

function initActivitiesModals() {
  const quickViewBtns = document.querySelectorAll(".activity-quick-view-btn");
  const modal = document.getElementById("activity-details-modal");
  const closeBtn = document.getElementById("close-activity-modal-btn");
  const closeCrossBtn = document.getElementById("close-activity-modal-cross");

  if (!modal) return;

  const modalImg = document.getElementById("modal-act-image");
  const modalTitle = document.getElementById("modal-act-title");
  const modalBadge = document.getElementById("modal-act-badge");
  const modalDuration = document.getElementById("modal-act-duration");
  const modalPrice = document.getElementById("modal-act-price");
  const modalDesc = document.getElementById("modal-act-desc");
  const modalHighlights = document.getElementById("modal-act-highlights");
  const modalWaBtn = document.getElementById("modal-act-whatsapp-btn");

  quickViewBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const actId = btn.getAttribute("data-act-id");
      const data = activitiesData[actId];

      if (data) {
        if (modalImg) modalImg.src = data.image;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalBadge) modalBadge.textContent = data.badge;
        if (modalDuration) modalDuration.textContent = data.duration;
        if (modalPrice) modalPrice.textContent = data.price;
        if (modalDesc) modalDesc.textContent = data.desc;

        if (modalHighlights) {
          modalHighlights.innerHTML = data.highlights
            .map(h => `<li class="flex items-center gap-2"><i class="fas fa-check-circle text-desert-terracotta text-sm"></i> <span>${h}</span></li>`)
            .join("");
        }

        if (modalWaBtn) {
          const waMsg = encodeURIComponent(`Bonjour ! Je souhaite obtenir un devis et réserver l'activité : ${data.title} à Erg Chegaga.`);
          modalWaBtn.href = `https://wa.me/212615396800?text=${waMsg}`;
        }

        modal.classList.remove("hidden");
        modal.classList.add("flex");
        document.body.style.overflow = "hidden";
      }
    });
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (closeCrossBtn) closeCrossBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* ==========================================
   6. GALLERY CATEGORY FILTER & LIGHTBOX
   ========================================== */
function initGalleryLightbox() {
  const filterBtns = document.querySelectorAll(".gallery-filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("gallery-lightbox");

  if (!lightbox) return;

  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxIndex = document.getElementById("lightbox-index");
  const closeBtn = document.getElementById("close-lightbox-btn");
  const prevBtn = document.getElementById("prev-lightbox-btn");
  const nextBtn = document.getElementById("next-lightbox-btn");

  let visibleList = Array.from(galleryItems);
  let currentIndex = 0;

  // Filter tabs
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("bg-desert-terracotta", "text-white");
        b.classList.add("bg-white", "text-desert-stone", "hover:bg-desert-sand/50");
      });
      btn.classList.add("bg-desert-terracotta", "text-white");
      btn.classList.remove("bg-white", "text-desert-stone", "hover:bg-desert-sand/50");

      const filter = btn.getAttribute("data-filter");

      galleryItems.forEach(item => {
        const cat = item.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });

      visibleList = Array.from(galleryItems).filter(item => item.style.display !== "none");
    });
  });

  // Open Lightbox
  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      visibleList = Array.from(galleryItems).filter(i => i.style.display !== "none");
      currentIndex = visibleList.indexOf(item);
      updateLightbox();
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.style.overflow = "hidden";
    });
  });

  function updateLightbox() {
    if (currentIndex < 0 || currentIndex >= visibleList.length) return;
    const item = visibleList[currentIndex];
    const img = item.querySelector("img");
    const caption = item.getAttribute("data-caption") || img.getAttribute("alt") || "Erg Chegaga Sahara";

    lightboxImg.src = img.src;
    lightboxCaption.textContent = caption;
    lightboxIndex.textContent = `${currentIndex + 1} / ${visibleList.length}`;
  }

  function nextImage() {
    if (visibleList.length === 0) return;
    currentIndex = (currentIndex + 1) % visibleList.length;
    updateLightbox();
  }

  function prevImage() {
    if (visibleList.length === 0) return;
    currentIndex = (currentIndex - 1 + visibleList.length) % visibleList.length;
    updateLightbox();
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.style.overflow = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (nextBtn) nextBtn.addEventListener("click", nextImage);
  if (prevBtn) prevBtn.addEventListener("click", prevImage);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("hidden")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    }
  });
}

/* ==========================================
   7. BLOG ARTICLES & SEARCH
   ========================================== */
const blogArticles = [
  {
    id: "le-pain-de-sable-nomade-taguella-a-erg-chegaga-secret-culina",
    title: "Le Pain de Sable Nomade (Taguella) à Erg Chegaga : Secret Culinaire du Bivouac",
    tag: "Gastronomie Nomade",
    date: "Jan 2027",
    image: "images/WhatsApp Image 2026-08-12 at 21.23.04.jpeg",
    snippet: "Découvrez le secret de la Taguella, le pain de sable traditionnel préparé par les nomades d'Erg Chegaga. Une expérience culinaire authentique au cœur du Sahara.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> La Taguella est le pain emblématique des nomades d'Erg Chegaga. Cuit sous le sable et les braises au pied des dunes de 300 mètres, ce mets ancestral symbolise l'hospitalité saharienne. Une dégustation authentique que nous proposons exclusivement lors de nos immersions nocturnes dans le Sud marocain.</div><p class="mb-4">Au cœur de l'immensité sauvage d'<strong>Erg Chegaga</strong>, là où les pistes s'effacent pour laisser place aux vagues de sable infinies, subsiste une tradition culinaire qui défie le temps : la <strong>Taguella</strong>. Bien plus qu'une simple nourriture, ce pain de sable est le pilier de la survie et de la convivialité des nomades. Pour les voyageurs qui s'aventurent avec nous au-delà de M'hamid El Ghizlane, la préparation de la Taguella est souvent le moment le plus mystique de la soirée, marquant la fin d'une journée d'exploration intense sur les crêtes des plus hautes dunes du Maroc.</p><p class="mb-4">Imaginez-vous assis sur un tapis berbère, le regard perdu dans un ciel étoilé d'une pureté absolue, tandis que le crépitement du feu de bois d'acacia accompagne les gestes précis de votre guide. C'est ici, dans le silence majestueux du désert, que le secret du pain de sable vous est révélé. Ce rituel, transmis de génération en génération, est au centre de <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a>, offrant une connexion directe avec l'âme du Sahara.</p><h4>1. L'Origine et la Symbolique de la Taguella à Erg Chegaga</h4><p class="mb-4">Dans l'environnement exigeant d'<strong>Erg Chegaga</strong>, chaque ressource est précieuse. La Taguella (ou Taguella en langue berbère) est née de la nécessité : comment cuire un pain nourrissant sans four conventionnel ? Les nomades ont trouvé la réponse dans les éléments naturels qui les entourent : le sable brûlant et le bois sec ramassé le long de l'Oued Drâa. Ce pain est le symbole du partage ; il ne se mange jamais seul, mais se rompt à la main, en cercle, autour du plat commun.</p><p class="mb-4">À Erg Chegaga, la Taguella est considérée comme le « plat de l'homme libre ». Elle incarne la résilience des tribus locales face à l'immensité. Lors de votre séjour dans <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a>, assister à sa confection est une leçon d'humilité et de savoir-faire. C’est un retour aux sources où l’on comprend que le luxe réside dans l’authenticité du geste et la qualité des ingrédients simples : de la semoule de blé, de l'eau, et une pincée de sel.</p><h4>2. Le Rituel de Préparation : Entre Terre et Feu</h4><p class="mb-4">La confection de la Taguella est un spectacle fascinant qui demande une maîtrise parfaite des températures. Tout commence par le ramassage du bois de tamaris ou d'acacia. Une fois le feu bien établi, le sable situé en dessous accumule une chaleur intense. Voici les étapes cruciales de ce processus artisanal :</p><ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85"><li><strong>Le Pétrissage :</strong> La pâte est travaillée vigoureusement à la main jusqu'à obtenir une galette épaisse et homogène. Aucun levain n'est utilisé, ce qui donne au pain sa densité caractéristique.</li><li><strong>La Préparation du Foyer :</strong> On écarte les braises pour mettre à nu le sable brûlant. Une légère dépression est creusée pour accueillir la galette.</li><li><strong>L'Enfouissement :</strong> La pâte est déposée directement sur le sable chaud, puis recouverte d'une fine couche de sable et enfin des braises ardentes. C'est ici que la magie opère : la chaleur rayonnante cuit le pain de manière uniforme.</li><li><strong>Le Nettoyage :</strong> Après environ 30 à 45 minutes, le pain est déterré. Un son creux lorsqu'on tape dessus indique une cuisson parfaite. Le pain est alors vigoureusement brossé et rincé à l'eau claire pour éliminer toute trace de sable.</li></ul><p class="mb-4">Ce processus, que vous pouvez observer et même pratiquer lors de <a href="activities.html" class="text-desert-terracotta underline font-semibold">nos activités sahariennes</a>, est un moment de méditation active. On ne presse pas le désert ; on attend que le feu et le sable fassent leur œuvre.</p><h4>3. Une Dégustation Immersive au Pied des Dunes de 300 Mètres</h4><p class="mb-4">Une fois prête, la Taguella est découpée en petits morceaux et mélangée à une sauce riche composée de tomates, d'oignons, de lentilles ou de viande de dromadaire, le tout généreusement arrosé d'huile d'olive ou de beurre fondu. À <strong>Erg Chegaga</strong>, nous servons ce plat traditionnel sous la tente caïdale ou à la belle étoile, selon vos envies.</p><p class="mb-4">La texture est unique : une croûte ferme protégeant un cœur tendre et chaud. Le goût fumé apporté par les braises de bois d'acacia donne au pain une dimension aromatique que vous ne retrouverez nulle part ailleurs. C'est le réconfort ultime après une journée de trekking sur les crêtes ou de navigation en 4x4 entre le Lac Iriki et les grandes dunes. Pour vivre cette expérience, nos tarifs sont établis <strong>Sur Demande</strong> afin de s'adapter à la taille de votre groupe et à la durée de votre immersion. Contactez-nous directement via WhatsApp pour personnaliser votre aventure culinaire.</p><h4>4. Pourquoi la Taguella est-elle Inséparable d'Erg Chegaga ?</h4><p class="mb-4">Contrairement à d'autres régions plus touristiques, <strong>Erg Chegaga</strong> a préservé son caractère sauvage. Ici, la Taguella n'est pas un folklore pour touristes, c'est le repas quotidien des chameliers qui accompagnent nos caravanes. En goûtant à ce pain, vous goûtez à l'histoire des pistes caravanières qui reliaient autrefois Tombouctou à Zagora.</p><p class="mb-4">Nos guides, tous originaires de la région de M'hamid, sont les gardiens de ce secret. Ils vous expliqueront comment la Taguella peut se conserver plusieurs jours dans la besace d'un nomade, constituant une réserve d'énergie indispensable pour traverser les plateaux arides du Sud marocain. C'est cette expertise et ce lien charnel avec la terre que nous souhaitons partager avec vous lors de chaque expédition.</p><h4>Questions Fréquentes (FAQ)</h4><p class="mb-4"><strong>Y a-t-il vraiment du sable dans le pain ?</strong><br>Non ! Bien que cuit sous le sable, la technique de nettoyage est extrêmement rigoureuse. Le pain est brossé puis lavé rapidement à l'eau, ce qui rend la croûte parfaitement propre et croustillante sans aucun grain de sable sous la dent.</p><p class="mb-4"><strong>Peut-on apprendre à fabriquer la Taguella lors des tours ?</strong><br>Absolument. Nos guides adorent transmettre leur savoir. Vous pourrez participer au pétrissage de la pâte et apprendre à gérer le foyer sous le sable lors de nos bivouacs sauvages ou dans notre campement principal.</p><p class="mb-4"><strong>Ce plat est-il adapté aux régimes végétariens ?</strong><br>Oui, la Taguella elle-même est végétalienne (eau, farine, sel). Elle est traditionnellement accompagnée d'une sauce aux légumes et légumineuses, ce qui en fait un plat complet et délicieux pour tous les régimes alimentaires.</p><p class="mb-4">Pour organiser votre voyage sur mesure et découvrir les secrets de la gastronomie saharienne à Erg Chegaga, n'hésitez pas à solliciter notre équipe. Les prix de nos circuits et séjours sont disponibles <strong>Sur Demande</strong> via WhatsApp pour vous garantir la meilleure prestation locale.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Le Pain de Sable Nomade (Taguella) à Erg Chegaga : Secret Culinaire du Bivouac'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "safari-4x4-hors-piste-a-erg-chegaga-aventure-et-adrenaline-s",
    title: "Safari 4x4 Hors-Piste à Erg Chegaga : Aventure et Adrénaline sur les Pistes",
    tag: "Aventure 4x4",
    date: "Jan 2027",
    image: "images/tour-jbel-bani.jpg",
    snippet: "Vivez l'adrénaline d'un safari 4x4 hors-piste vers les géantes dunes d'Erg Chegaga. Explorez le vrai Sahara marocain, le Lac Iriki et nos bivouacs.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> Le safari 4x4 hors-piste à Erg Chegaga offre une aventure saharienne authentique à travers des paysages lunaires, l'ancien lac Iriki et des dunes culminant à 300 mètres. Préparez-vous à vivre l'adrénaline des pistes sablonneuses avec nos experts locaux, loin du tourisme de masse.</div>

<p class="mb-4">Quitter les sentiers battus pour s'enfoncer dans l'immensité minérale du grand sud marocain est une expérience qui marque à jamais les voyageurs en quête d'authentique. Lorsque l'on évoque le Sahara sauvage, le regard se tourne immanquablement vers l'erg le plus vaste et le plus spectaculaire du royaume : Erg Chegaga. Contrairement aux zones plus urbanisées, ici, le désert conserve son âme brute, ses pistes caillouteuses, ses regs infinis et ses cordons dunaires majestueux qui se dressent comme des vagues de sable figées dans le temps. Embarquer pour une expédition à bord de <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a>, c'est accepter de lâcher prise et de s'abandonner au rythme envoûtant des nomades.</p>

<p class="mb-4">Chez Erg Chegaga Desert Tours, nous considérons que chaque voyageur est unique. C'est pourquoi nous concevons des périples sur-mesure, où l'adrénaline du pilotage sur le sable se marie harmonieusement avec la contemplation silencieuse. L'aventure commence généralement aux portes de M'hamid El Ghizlane, dernier avant-poste de la civilisation, avant que la piste ne prenne le relais et que le réseau mobile ne s'efface pour laisser place au chant du vent sur les dunes.</p>

<h4>1. L'appel du hors-piste : franchir le reg et dompter l'erg</h4>
<p class="mb-4">Le véritable safari 4x4 commence là où le goudron s'arrête. Le paysage se transforme rapidement en un immense damier de pierres sombres, appelé le reg, avant de céder la place aux premières langues de sable doré. Nos chauffeurs locaux, des nomades nés dans ces immensités, possèdent une lecture du terrain inégalée. Ils négocient les passages délicats avec une aisance déconcertante, faisant vrombir le moteur sur les crêtes sablonneuses.</p>
<p class="mb-4">Au cours de cette traversée, vous découvrirez :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li><strong>Des sensations fortes maîtrisées :</strong> Le franchissement des cordons dunaires procure une poussée d'adrénaline mémorable, entre glissades contrôlées et accélérations dans le sable mouvant.</li>
  <li><strong>Un désert géologiquement diversifié :</strong> Vous passerez des dunes de sable fin aux plateaux désertiques balayés par les vents et parsemés de rares acacias tortueux.</li>
  <li><strong>La rencontre avec les paysages primordiaux :</strong> L'absence totale de pollution visuelle permet de saisir la véritable dimension de la terre saharienne.</li>
</ul>

<h4>2. La traversée mystique du Lac Iriki</h4>
<p class="mb-4">L'un des temps forts incontournables de notre safari 4x4 hors-piste est la traversée de l'ancien lit du Lac Iriki. Ce lac asséché, vaste étendue de glaise craquelée et blanche, offre un décor totalement surréaliste qui rappelle les grands lacs salés américains. C'est ici que se déroulaient autrefois les étapes mythiques du rallye Paris-Dakar.</p>
<p class="mb-4">Rouler à pleine vitesse sur cette immense surface plane, c'est éprouver un sentiment de liberté absolue, encerclé par des montagnes lointaines aux teintes pourpres. En vous arrêtant au milieu de cette étendue minérale, le silence absolu qui vous enveloppe est d'une pureté rare. C'est également un spot privilégié pour observer des mirages fascinants lorsque la chaleur fait danser l'horizon.</p>

<h4>3. Confort et authenticité : notre bivouac au cœur des dunes</h4>
<p class="mb-4">Après une journée intense marquée par l'exploration et les secousses exaltantes des pistes, le spectacle grandiose d'Erg Chegaga vous attend. Ses dunes monumentales, culminant à près de 300 mètres de hauteur, s'embrasent sous les rayons flamboyants du soleil couchant, passant de l'ocre doré au rougeoyant le plus profond. C'est le moment idéal pour chausser vos pas dans le sable et grimper au sommet pour un panorama à 360 degrés.</p>
<p class="mb-4">Pour prolonger la magie de cette journée d'aventure, nous vous invitons à découvrir <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a>. Alliant le raffinement d'un hébergement nomade traditionnel et le confort moderne, nos tentes spacieuses vous accueillent pour une nuit de repos incomparable. Autour d'un feu de camp crépitant, nos cuisiniers vous prépareront un dîner traditionnel composé d'un tajine fumant et de pain de sable cuit sous les braises, le tout rythmé par les chants envoûtants des tambours gnaouas sous un ciel constellé d'étoiles filantes.</p>

<h4>4. Immersion culturelle et <a href="activities.html" class="text-desert-terracotta underline font-semibold">activités sahariennes</a></h4>
<p class="mb-4">Un safari 4x4 à Erg Chegaga ne se résume pas à de la vitesse et des paysages spectaculaires ; c'est aussi une porte ouverte sur la culture nomade séculaire. Nos guides se font un plaisir de partager leurs traditions, leur mode de vie résilient et leurs secrets pour survivre dans cet environnement aride.</p>
<p class="mb-4">Pour compléter votre séjour, plusieurs activités s'offrent à vous :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li><strong>Randonnée à dos de dromagérer :</strong> Pour vivre la lenteur apaisante des caravanes d'autrefois au cœur des vallées de sable.</li>
  <li><strong>Sandboard sur les pentes géantes :</strong> Dévalez les 300 mètres de dunes d'Erg Chegaga debout sur une planche pour un maximum de sensations.</li>
  <li><strong>Observation astronomique :</strong> Profitez de l'absence totale de pollution lumineuse pour contempler la Voie lactée avec une clarté exceptionnelle.</li>
</ul>

<p class="mb-4">En choisissant Erg Chegaga Desert Tours pour votre prochaine expédition, vous optez pour une expertise locale inégalée et un respect profond de l'écosystème saharien. Nos tarifs sont personnalisés et <strong>Sur Demande</strong> : contactez dès maintenant notre équipe directement sur WhatsApp pour façonner ensemble le voyage de vos rêves au cœur du grand erg marocain.</p>

<h4>Questions Fréquentes (FAQ)</h4>
<p class="mb-4"><strong>1. Faut-il avoir une condition physique particulière pour faire un safari 4x4 à Erg Chegaga ?</strong><br>Non, le safari est accessible à tous. Les véhicules 4x4 sont robustes et confortables. Toutefois, les pistes étant accidentées, les personnes ayant des problèmes de dos sévères doivent nous en informer à l'avance pour adapter la conduite.</p>
<p class="mb-4"><strong>2. Combien de temps dure le trajet en 4x4 depuis M'hamid El Ghizlane jusqu'aux dunes d'Erg Chegaga ?</strong><br>Il faut compter environ 2 heures de piste à travers le reg et les paysages désertiques pour parcourir les 60 kilomètres qui séparent M'hamid des géantes dunes de Chegaga, avec des arrêts photos réguliers.</p>
<p class="mb-4"><strong>3. Comment réserver mon safari 4x4 et connaître les tarifs ?</strong><br>Nos programmes sont entièrement sur-mesure pour s'adapter à vos envies et à la durée de votre séjour. Les prix sont donc <strong>Sur Demande</strong>. Il vous suffit de nous contacter directement via WhatsApp pour obtenir une proposition personnalisée rapidement.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Safari 4x4 Hors-Piste à Erg Chegaga : Aventure et Adrénaline sur les Pistes'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "sandboarding-a-erg-chegaga-conseils-pour-surfer-sur-les-gran",
    title: "Sandboarding à Erg Chegaga : Conseils pour Surfer sur les Grandes Pentes de Sable",
    tag: "Aventure 4x4",
    date: "Déc 2026",
    image: "images/sandboarding-dunes.jpg",
    snippet: "Vivez l'expérience ultime du sandboarding à Erg Chegaga. Conseils d'experts, techniques de glisse et sensations fortes sur des dunes de 300 mètres.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> Le sandboarding à Erg Chegaga offre une aventure inoubliable sur les plus hautes dunes du Maroc. Culminant à 300 mètres de hauteur, ce géant de sable séduit les amateurs de glisse en quête d'émotions. Préparez votre session avec nos conseils de nomades et <a href="activities.html" class="text-desert-terracotta underline font-semibold">nos activités sahariennes</a> inoubliables.</div>
<p class="mb-4">Au cœur du Grand Erg du Sud marocain, loin de l'agitation moderne, le désert d'Erg Chegaga se dresse comme un sanctuaire de paix et de démesure. Ses vagues de sable doré s'étendent à perte de vue, sculptées par le vent du Sahara. Parmi les nombreuses aventures que réserve ce territoire sauvage, le sandboarding occupe une place de choix pour les voyageurs en quête d'adrénaline et de communion avec la nature. Glisser sur ces pentes vertigineuses, dont certaines atteignent près de 300 mètres de hauteur, procure un sentiment de liberté absolue. Pour vivre cette expérience mémorable dans les meilleures conditions, une bonne préparation s'impose.</p>
<p class="mb-4">Pratiquer le surf sur sable demande un certain respect pour l'environnement saharien et une maîtrise des techniques de base. Que vous soyez débutant ou rider aguerri, chaque dune d'Erg Chegaga offre un terrain de jeu unique et infini. En choisissant de partir à l'aventure avec <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a>, vous accédez aux spots les plus secrets et préservés du désert, loin des sentiers battus traditionnels.</p>

<h4>1. Choisir le bon équipement et préparer sa planche</h4>
<p class="mb-4">Le choix du matériel est primordial pour réussir sa descente sur le sable du désert. Contrairement à la neige, le sable offre une résistance spécifique qui nécessite des planches adaptées. Les snowboards classiques ou les planches de sandboard spécifiques dotées d'une semelle cirée permettent une glisse optimale.</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li><strong>La semelle de la planche :</strong> Utilisez de la cire spéciale ou de la cire pour le sable chaud afin de réduire les frottements.</li>
  <li><strong>Les fixations :</strong> Assurez-vous qu'elles soient bien ajustées à vos chaussures pour éviter les entorses lors des chutes dans le sable mou.</li>
  <li><strong>Le port du casque et des lunettes :</strong> Indispensable pour se protéger du vent, du soleil et des projections de sable pendant la descente.</li>
</ul>
<p class="mb-4">Lorsque vous séjournez dans notre campement, profitez de <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a> pour entretenir votre matériel et vous reposer entre deux sessions de glisse endiablées.</p>

<h4>2. Apprivoiser les géants de sable : dompter les 300 mètres de dunes</h4>
<p class="mb-4">Erg Chegaga est célèbre pour la hauteur monumentale de ses cordons dunaires. Affronter une pente de 300 mètres demande autant d'effort physique que de courage. La première étape consiste à grimper la dune à pied, un exercice d'endurance où chaque pas dans le sable chaud sollicite les muscles profonds. C'est aussi l'occasion de contempler les nuances changeantes du paysage saharien, qui virent au terracotta flamboyant à l'approche du crépuscule.</p>
<p class="mb-4">Une fois au sommet, prenez le temps d'observer la pente et de choisir votre trajectoire. Le silence majestueux du désert cède alors la place à l'excitation de la descente. Gardez votre centre de gravité bas, fléchissez les genoux et laissez-vous porter par la gravité le long de cette immense mer de sable.</p>

<h4>3. Le timing idéal : la magie du lever et du coucher du soleil</h4>
<p class="mb-4">Dans le Sahara, la gestion de la température est cruciale pour apprécier pleinement les activités extérieures. Le sandboarding se pratique idéalement à deux moments précis de la journée :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li><strong>Tôt le matin :</strong> Le sable est encore frais, l'air est vivifiant et la lumière dorée de l'aube sublime les paysages de l'erg.</li>
  <li><strong>En fin d'après-midi :</strong> Juste avant le coucher du soleil, la chaleur diminue et les ombres s'allongent, créant un décor féerique pour vos descentes en haut des dunes.</li>
</ul>
<p class="mb-4">Évitez absolument les heures les plus chaudes de la journée, entre midi et seize heures, où la réverbération du soleil sur le sable s'avère particulièrement intense.</p>

<h4>4. Conseils de sécurité et respect de l'environnement nomade</h4>
<p class="mb-4">Le désert d'Erg Chegaga est un écosystème fragile et préservé. Le pratiquer, c'est aussi apprendre à le respecter. Veillez à toujours emporter vos déchets, à respecter la quiétude de la faune locale et à écouter les précieux conseils de nos guides nomades qui connaissent chaque recoin de ces pistes sablonneuses.</p>
<p class="mb-4">Pensez à vous hydrater régulièrement, car l'effort conjugué à la chaleur sèche du désert provoque une déshydratation rapide. Protégez votre peau avec de la crème solaire et portez des vêtements amples et légers en coton ou en lin.</p>

<h4>Questions Fréquentes (FAQ)</h4>
<p class="mb-4"><strong>Faut-il avoir de l'expérience pour faire du sandboarding à Erg Chegaga ?</strong><br>Non, il n'est pas nécessaire d'être un expert en snowboard. Les pentes douces permettent aux débutants de s'initier facilement, tandis que les riders confirmés peuvent s'élancer depuis les sommets des plus hautes dunes.</p>
<p class="mb-4"><strong>Le matériel de sandboarding est-il fourni lors des excursions ?</strong><br>Oui, les planches et le matériel de glisse adaptés sont mis à votre disposition lors de nos excursions et séjours au bivouac dans le désert d'Erg Chegaga.</p>
<p class="mb-4"><strong>Comment réserver une excursion incluant du sandboarding ?</strong><br>Nos tarifs et programmes sont entièrement personnalisés selon vos envies. Contactez notre équipe directement sur WhatsApp pour planifier votre aventure sur mesure et obtenir un devis Sur Demande.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Sandboarding à Erg Chegaga : Conseils pour Surfer sur les Grandes Pentes de Sable'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "observer-la-voie-lactee-a-erg-chegaga-le-sanctuaire-celeste-",
    title: "Observer la Voie Lactée à Erg Chegaga : Le Sanctuaire Céleste Bortle 1",
    tag: "Astronomie & Aventure",
    date: "Déc 2026",
    image: "images/hero-milkyway.jpg",
    snippet: "Vivez l'expérience ultime de l'astronomie à Erg Chegaga. Un ciel Bortle 1 pur, sans pollution lumineuse, pour observer la Voie Lactée sur des dunes de 300m.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> Erg Chegaga est l'un des rares lieux sur Terre classé Bortle 1, offrant une obscurité totale. Loin de toute pollution lumineuse, ce sanctuaire saharien permet d'observer la Voie Lactée avec une clarté spectaculaire, niché entre les plus hautes dunes du Maroc et le silence absolu du désert.</div><p class="mb-4">Au cœur du Sud marocain, là où les pistes s'effacent pour laisser place à l'immensité, se trouve un trésor que peu de voyageurs ont la chance de contempler dans sa forme la plus pure : le ciel nocturne d'<strong>Erg Chegaga</strong>. Bien plus qu'une simple étendue de sable, ce désert majestueux situé loin de l'agitation de M'hamid El Ghizlane et de Foum Zguid est devenu la destination ultime pour les passionnés d'astronomie et les âmes en quête de reconnexion avec l'univers.</p><p class="mb-4">À Erg Chegaga, l'obscurité n'est pas une simple absence de lumière ; c'est une présence vibrante, un manteau de velours noir qui révèle des millions d'étoiles invisibles partout ailleurs. En tant que guides locaux, nous vous invitons à découvrir pourquoi ce site est considéré comme l'un des meilleurs points d'observation astronomique au monde, où la Voie Lactée semble si proche qu'on pourrait presque la toucher du sommet de nos dunes géantes.</p><h4>1. L'Éclat d'un Ciel Bortle 1 : L'Obscurité Absolue</h4><p class="mb-4">L'échelle de Bortle mesure la luminosité du ciel nocturne d'un lieu donné, allant de 9 (centre-ville pollué) à 1 (ciel parfaitement noir). <strong>Erg Chegaga</strong> est fier d'arborer cette distinction rare de classe 1. Ici, aucune ville à des centaines de kilomètres à la ronde ne vient altérer la pureté de l'horizon. Cette absence totale de pollution lumineuse artificielle permet à l'œil humain de s'adapter pleinement, révélant des détails célestes époustouflants.</p><ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85"><li><strong>Visibilité de la Voie Lactée :</strong> Elle n'est pas seulement visible, elle est structurée. Vous pouvez distinguer les nuages de poussière cosmique et les bras spiraux de notre galaxie avec une précision chirurgicale.</li><li><strong>Lumière Zodiacale :</strong> Avant l'aube ou après le crépuscule, vous pourrez observer cette lueur pyramidale rare, causée par la réflexion de la lumière solaire sur les poussières interplanétaires.</li><li><strong>Airglow (Lumière du Ciel) :</strong> Parfois, une très légère lueur naturelle colore l'horizon, un phénomène visible uniquement dans les zones les plus isolées du globe comme notre cher erg.</li></ul><p class="mb-4">En choisissant <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a>, vous vous enfoncez profondément dans ce sanctuaire pour vivre une expérience que les astronomes qualifient souvent de mystique.</p><h4>2. Une Immersion Sensorielle au Sommet des Dunes de 300 Mètres</h4><p class="mb-4">Imaginez-vous gravir les crêtes de sable fin alors que le soleil décline sur le <strong>Lac Iriki</strong>. À Erg Chegaga, certaines dunes atteignent une altitude impressionnante de 300 mètres. S'installer à leur sommet pour attendre la nuit est un rituel que nous chérissons. À mesure que le bleu azur vire au violet profond, puis au noir d'encre, le spectacle commence.</p><p class="mb-4">Le silence du désert amplifie la majesté du ciel. Il n'y a pas de bruit de moteur, pas de bourdonnement électrique, juste le souffle du vent sur le sable. Cette isolation acoustique et visuelle transforme l'observation des étoiles en une méditation profonde. Depuis <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a>, stratégiquement positionné au pied des grandes dunes, vous profitez d'un confort total tout en restant en contact direct avec cette nature sauvage.</p><h4>3. Astrophotographie et Observation : Un Spectacle Grandeur Nature</h4><p class="mb-4">Pour les photographes, Erg Chegaga est un terrain de jeu sans limite. La stabilité de l'atmosphère saharienne et la sécheresse de l'air garantissent une transparence optimale, évitant le scintillement excessif des étoiles qui brouille souvent les clichés. Que vous soyez un professionnel équipé de montures équatoriales ou un amateur avec un simple trépied, les résultats sont systématiquement prodigieux.</p><p class="mb-4">Parmi <a href="activities.html" class="text-desert-terracotta underline font-semibold">nos activités sahariennes</a>, nous proposons des soirées thématiques où le temps s'arrête. On y apprend à identifier :</p><ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85"><li><strong>Les Constellations Classiques :</strong> Orion, la Grande Ourse et Cassiopée brillent avec une intensité déconcertante.</li><li><strong>Les Planètes :</strong> Jupiter et ses lunes, ou les anneaux de Saturne, sont observables avec une clarté exceptionnelle via de simples jumelles ou nos instruments.</li><li><strong>Les Étoiles Filantes :</strong> En raison de la noirceur du ciel, même les météores les plus discrets laissent des traînées persistantes derrière eux.</li></ul><h4>4. L'Héritage des Nomades : Lire le Ciel comme une Carte</h4><p class="mb-4">Pour nous, les nomades d'Erg Chegaga, les étoiles ne sont pas seulement de jolis points lumineux ; elles sont notre GPS ancestral. Depuis des générations, nos ancêtres ont traversé ces océans de sable en se guidant uniquement sur la position de la Polaire ou des Pléiades. Partager un thé au feu de bois avec nos guides, c'est aussi écouter les légendes sahariennes liées aux astres.</p><p class="mb-4">Chaque étoile porte un nom, chaque constellation raconte une histoire de survie, d'amour ou de voyage. Cette dimension culturelle ajoute une profondeur unique à votre séjour. Vous ne regardez pas seulement le ciel ; vous apprenez à le lire comme un livre ouvert sur l'histoire de l'humanité et du Sahara.</p><h4>5. Préparer votre Expédition Céleste à Erg Chegaga</h4><p class="mb-4">Pour profiter au mieux de ce sanctuaire Bortle 1, la planification est essentielle. La période de la <strong>Nouvelle Lune</strong> est idéale pour l'observation de la Voie Lactée, car l'absence de luminosité lunaire permet aux objets du ciel profond de se révéler totalement. Cependant, observer la pleine lune se lever sur les dunes de 300 mètres est une expérience tout aussi magique, bien que différente.</p><p class="mb-4">Nous recommandons de prévoir au moins deux ou trois nuits sur place pour s'imprégner du rythme du désert et maximiser les chances d'avoir un ciel parfaitement dégagé (ce qui est le cas 90% de l'année). Concernant l'organisation de votre voyage, sachez que nos tarifs ne sont pas fixes. Chaque expédition est unique, adaptée à vos envies de confort et d'aventure.</p><p class="mb-4"><strong>Tarifs et Réservations :</strong> Tous nos séjours sont conçus sur mesure. Pour obtenir un devis personnalisé pour votre aventure astronomique à Erg Chegaga, nos tarifs sont disponibles <strong>'Sur Demande'</strong>. Contactez notre équipe d'experts locaux directement via WhatsApp pour commencer à tracer votre route sous les étoiles.</p><h4>Questions Fréquentes (FAQ)</h4><p class="mb-4"><strong>Quelle est la meilleure période pour voir la Voie Lactée à Erg Chegaga ?</strong><br>Bien que le ciel soit pur toute l'année, la période s'étendant d'avril à octobre est idéale pour observer le centre galactique (la partie la plus dense et lumineuse de la Voie Lactée) dans les meilleures conditions.</p><p class="mb-4"><strong>Faut-il un équipement spécial pour observer les étoiles ?</strong><br>À Erg Chegaga, le spectacle est saisissant à l'œil nu grâce à la qualité Bortle 1. Cependant, nous recommandons d'apporter des jumelles ou votre matériel photographique si vous souhaitez immortaliser le ciel profond.</p><p class="mb-4"><strong>Comment réserver une nuit d'astronomie dans le désert ?</strong><br>Il vous suffit de nous contacter via le bouton WhatsApp de notre site. Nous créerons pour vous un itinéraire incluant le transfert en 4x4, l'hébergement en bivouac et l'accompagnement par nos guides experts du ciel saharien.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Observer la Voie Lactée à Erg Chegaga : Le Sanctuaire Céleste Bortle 1'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "les-dunes-de-300-metres-d-erg-chegaga-les-plus-hautes-mervei",
    title: "Les Dunes de 300 Mètres d'Erg Chegaga : Les Plus Hautes Merveilles de Sable du Maroc",
    tag: "Aventure 4x4",
    date: "Déc 2026",
    image: "garoly/photo_5902144165997383478_y.jpg",
    snippet: "Partez à la découverte des dunes géantes d'Erg Chegaga au Maroc. Vivez l'immensité du désert, le silence du Sahara et une nuit en bivouac authentique.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> Culminant à plus de 300 mètres de hauteur sur 40 kilomètres de long, l'erg Chegaga offre l'expérience saharienne la plus sauvage et préservée du Maroc. Accessible uniquement en 4x4 depuis M'hamid El Ghizlane, ce grand désert de dunes dorées promet une immersion nomade hors du temps.</div>

<p class="mb-4">Bienvenue dans le véritable cœur battant du Grand Sud marocain. Lorsque l'on évoque le Sahara dans sa dimension la plus brute, la plus poétique et la plus authentique, une image s'impose immédiatement : celle des vagues dorées d'<strong>Erg Chegaga</strong> s'étendant à perte de vue. Contrairement aux zones plus urbanisées, cet océan de sable isolé préserve jalousement son secret. Ici, les dunes s'élancent vers le ciel pour atteindre des hauteurs vertigineuses frôlant les 300 mètres. En tant que guides nomades, nous vous invitons à lever l'ancre et à quitter les sentiers battus pour comprendre pourquoi ces sommets de sable fascinent les voyageurs du monde entier depuis des générations.</p>

<p class="mb-4">Pour appréhender toute la beauté de cette merveille géologique, nos voyageurs optent généralement pour <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a> conçus sur mesure. La traversée des paysages arides, de la hamada pierreuse et du lit asséché du Drâa offre un prélude spectaculaire avant d'atteindre le royaume du silence. L'ascension de ces géants de sable au coucher du soleil est une véritable communion avec la nature, où le temps semble suspendu.</p>

<h4>1. La Géographie Majestueuse des Dunes d'Erg Chegaga</h4>
<p class="mb-4">L'erg Chegaga n'est pas un simple amas de sable ; c'est un massif dunaire monumental d'environ 40 kilomètres de long sur 15 kilomètres de large. Cerné par l'oued Drâa et les montagnes lointaines de l'Atlas, il forme un écosystème à la fois minéral et vivant. Les vents dominants sculptent inlassablement les crêtes, créant des courbes d'une pureté absolue qui changent de couleur à chaque heure de la journée.</p>
<p class="mb-4">Les caractéristiques uniques de ce relief comprennent :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li><strong>Des sommets culminant à 300 mètres :</strong> Offrant un point de vue panoramique inégalé sur l'immensité du Sahara marocain.</li>
  <li><strong>Un isolement géographique total :</strong> Situé à environ 60 kilomètres de la route goudronnée la plus proche, garantissant une paix absolue.</li>
  <li><strong>Une palette chromatique changeante :</strong> Du ocre lumineux le matin au pourpre flamboyant au crépuscule.</li>
  <li><strong>Une faune et une flore discrètes :</strong> Des tamaris résistants, des traces de fennecs et de geckos au petit matin.</li>
</ul>

<h4>2. L'Immersion Nomade : Vivre au Rythme du Grand Erg</h4>
<p class="mb-4">Le véritable luxe à Erg Chegaga réside dans la simplicité et la profondeur de l'expérience humaine. Vivre le désert avec les nomades locaux, c'est apprendre à écouter le silence. Le soir venu, autour d'un feu de camp crépitant, le thé à la menthe rituel se partage au son des chants traditionnels rythmés par les percussions en terre cuite. La voûte céleste, totalement exempte de pollution lumineuse, se dévoile alors dans toute sa splendeur, transformant chaque nuit en un planétarium naturel infini.</p>
<p class="mb-4">Pour prolonger cette magie sans renoncer au confort, <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a> marie harmonieusement l'art de vivre bédouine et des prestations haut de gamme. Sous des tentes spacieuses, décorées avec soin dans les traditions locales, le repos est absolu après une journée d'exploration.</p>

<h4>3. Aventures et Sensations au Cœur des Dunes Géantes</h4>
<p class="mb-4">Dompter ces montagnes de sable de 300 mètres invite naturellement à l'action et à la contemplation active. Que vous soyez amateur de sensations fortes ou en quête de méditation, le désert s'adapte à vos envies. Nos guides passionnés vous accompagnent pour explorer les moindres recoins de cette mer de sable à travers <a href="activities.html" class="text-desert-terracotta underline font-semibold">nos activités sahariennes</a>.</p>
<p class="mb-4">Parmi les expériences phares à ne pas manquer lors de votre séjour :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li><strong>L'ascension des plus hautes dunes :</strong> Grimpez au sommet des crêtes de 300 mètres pour assister à un lever ou un coucher de soleil époustouflant.</li>
  <li><strong>La randonnée à dos de dromaque :</strong> Avancez au rythme paisible des caravanes d'autrefois à travers les vallées de sable.</li>
  <li><strong>Le sandboard :</strong> Glissez sur les pentes vertigineuses des dunes pour faire le plein d'adrénaline.</li>
  <li><strong>Les balades en quad ou buggy :</strong> Pour les passionnés de pilotage désireux de sillonner les pistes sablonneuses.</li>
</ul>

<h4>4. Comment Préparer Votre Voyage vers Erg Chegaga ?</h4>
<p class="mb-4">Rejoindre les dunes de 300 mètres d'Erg Chegaga demande une certaine préparation logistique, car les derniers kilomètres s'effectuent obligatoirement hors-piste à travers le reg rocailleux et le lac Iriki asséché. C'est pourquoi un voyage s'organise avec des experts locaux basés directement à M'hamid El Ghizlane ou Zagora, connaissant chaque dune et chaque piste par cœur.</p>
<p class="mb-4">Aucun tarif standard ne peut refléter la richesse d'une telle expédition sur mesure. Chaque voyage est unique, façonné selon vos envies, la durée de votre séjour et le type d'hébergement souhaité. Pour obtenir une proposition personnalisée et discuter directement de votre projet de voyage, contactez notre équipe nomade dès aujourd'hui sur WhatsApp.</p>

<h4>Questions Fréquentes (FAQ)</h4>
<p class="mb-4"><strong>Quelle est la hauteur exacte des dunes d'Erg Chegaga ?</strong><br>Les plus hautes dunes de l'erg Chegaga culminent à environ 300 mètres de hauteur, ce qui en fait les plus hautes et les plus impressionnantes du sud du Maroc.</p>
<p class="mb-4"><strong>Comment accède-t-on aux dunes d'Erg Chegaga ?</strong><br>L'accès se fait exclusivement en véhicule 4x4 tout-terrain depuis le village de M'hamid El Ghizlane ou depuis Foum Zguid en traversant le lac Iriki, accompagnés par des chauffeurs expérimentés.</p>
<p class="mb-4"><strong>Quels sont les tarifs pour un séjour à Erg Chegaga ?</strong><br>Nos tarifs sont entièrement personnalisés selon vos attentes, la durée de votre circuit et vos choix d'hébergement. Contactez-nous directement sur WhatsApp pour recevoir votre devis Sur Demande.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Les Dunes de 300 Mètres d'Erg Chegaga : Les Plus Hautes Merveilles de Sable du Maroc'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "pourquoi-choisir-erg-chegaga-plutot-que-merzouga-le-guide-de",
    title: "Pourquoi Choisir Erg Chegaga Plutôt que Merzouga : Le Guide de l'Expérience Désert Authentique",
    tag: "Guide Nomade",
    date: "Déc 2026",
    image: "images/blog-sunrise.jpg",
    snippet: "Découvrez pourquoi Erg Chegaga surpasse Merzouga pour une aventure saharienne authentique et sauvage au Maroc. Oubliez la foule et vivez la vraie magie nomade.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> Si Merzouga séduit par sa facilité d'accès goudronné, Erg Chegaga demeure le sanctuaire indompté du Sahara marocain. Niché à soixante kilomètres de toute civilisation au-delà de M'hamid El Ghizlane, ce cordon dunaire magistral de 300 mètres de hauteur offre un silence absolu, une immersion nomade pure et une totale déconnexion du béton.</div><p class="mb-4">Pour quiconque rêve du grand désert, une interrogation fondamentale surgit au moment d'organiser son périple dans le Sud marocain : faut-il poser son sac à dos à <strong>Merzouga (Erg Chebbi)</strong> ou s'aventurer vers les dunes mystiques d'<strong>Erg Chegaga</strong> ? Autrefois simple étape caravanière sur la route légendaire de Tombouctou, le Sahara est aujourd'hui abordé sous deux visages profondément antinomiques. D'un côté, une station touristique accessible par route nationale où les hôtels touchent les premières crêtes d'or ; de l'autre, une mer de sable préservée, immense et secrète, qui ne se dévoile qu'aux voyageurs prêts à traverser le reg aride et les plateaux minéraux.</p><p class="mb-4">En tant qu'enfants de cette terre saharienne, guidant depuis des générations les caravanes à travers les méandres de la vallée du Drâa et les étendues salées du Lac Iriki, nous observons chaque jour la métamorphose de notre désert. Choisir son erg n'est pas un simple détail logistique : c'est la décision cardinale qui transformera votre séjour en une escapade touristique banale ou en une odyssée spirituelle inoubliable au contact des éléments primitifs.</p><h4>1. Erg Chegaga vs Merzouga : Préservation Sauvage Contre Tourisme de Masse</h4><p class="mb-4">L'Erg Chebbi, communément désigné sous le nom de Merzouga, a longtemps été la vitrine du désert marocain. Toutefois, cette notoriété a un prix lourdement visible. Aujourd'hui, l'asphalte borde directement le pied des dunes. Depuis le sommet de Chebbi, le voyageur n'embrasse pas l'infini sauvage, mais contemple souvent des rangées d'auberges en dur, des pylônes de télécommunication 4G, la circulation automobile et une constellation de campements mitoyens qui s'illuminent le soir venu sous une pollution lumineuse grandissante.</p><p class="mb-4">À l'opposé, <strong>Erg Chegaga</strong> est une forteresse naturelle inviolée. Étendu sur plus de 40 kilomètres de long et 15 kilomètres de large, ce massif dunaire d'une ampleur colossale est le plus vaste et le plus haut du royaume, hissant ses cathédrales de sable blond jusqu'à <strong>300 mètres d'altitude</strong>. Aucun ruban de goudron ne profane cette terre sainte. Pour atteindre nos campements, il est impératif d'emprunter des pistes ancestrales franchissables uniquement avec <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a> pilotés par des chauffeurs nomades aguerris.</p><ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85"><li><strong>Zéro béton et zéro pylône :</strong> À Chegaga, le champ visuel est purifié de tout artifice moderne, restituant la grandeur brute du désert tel que le vivaient les caravaniers du XVIe siècle.</li><li><strong>Un sanctuaire d'intimité :</strong> Les bivouacs y sont espacés de plusieurs kilomètres, garantissant que votre seul vis-à-vis soit la courbure majestueuse des dunes dorées.</li><li><strong>La sensation du bout du monde :</strong> Les 60 kilomètres de piste désertique depuis M'hamid El Ghizlane ou Foum Zguid constituent un sas de décompression psychologique indispensable pour apprivoiser l'immensité.</li></ul><h4>2. L'Aventure de la Traversée : L'Esprit d'Expédition Retrouvé</h4><p class="mb-4">L'expérience saharienne ne débute pas au pied de votre tente ; elle commence dès le premier tour de roue sur la piste. Se rendre à Merzouga consiste généralement à rouler en voiture citadine sur une route droite jusqu'au parking d'une auberge. À Chegaga, le trajet fait partie intégrante du voyage et initie le voyageur à la géographie fascinante des confins sahariens.</p><p class="mb-4">En quittant la dernière palmeraie de <strong>M'hamid El Ghizlane</strong>, la piste serpente à travers des paysages d'une diversité saisissante. Le sable cède la place aux regs noirs sculptés par les millénaires, aux forêts fantomatiques d'acacias et de tamaris, avant de déboucher sur l'immensité spectaculaire du <strong>Lac Iriki</strong>. Cet ancien lac asséché, plateau de terre craquelée s'étirant jusqu'à la chaîne du Djebel Bani, offre des mirages féeriques dignes des plus grands récits d'explorateurs. Traverser ce territoire requiert un savoir-faire nomade ancestral : lire les ondulations du fech-fech, dégonfler les pneumatiques à la juste pression et écouter le murmure du vent d'est.</p><h4>3. Silence Absolu, Nuit Étoilée et Hospitalité Nomade Véritable</h4><p class="mb-4">Qu'est-ce que le luxe véritable dans notre époque hyperconnectée et frénétique ? Ce n'est ni le marbre ostentatoire ni le vacarme des animations standardisées. Le luxe absolu du Sahara réside dans son <em>silence assourdissant</em>, cette quiétude primordiale capable de régénérer l'âme et d'apaiser l'esprit. À Erg Chegaga, lorsque le moteur du 4x4 s'éteint, le silence retombe comme un drap de velours, interrompu seulement par le chant discret du vent façonnant les crêtes dunaire.</p><p class="mb-4">Cette sérénité sublime s'accompagne d'une immersion culturelle non fardée. Nos guides et cuisiniers sont pour la plupart issus des tribus nomades de la région (Nouaji, Aarib). Le soir, réunis autour du feu de camp crépitant d'acacia sec, la préparation du pain de sable traditionnel (la <em>Taguella</em>) cuit sous la braise et les chants sahariens au rythme des tambourins transcendent la simple prestation hôtelière. Vous pourrez vivre cette parenthèse magique en séjournant dans <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a>, qui allie le confort feutré d'une literie royale et de douches privatives à l'esprit d'un campement nomade écoresponsable respectant l'écosystème fragile des dunes.</p><p class="mb-4">La nuit tombée, Chegaga révèle son joyau le plus éclatant : une voûte céleste d'une pureté scientifique exceptionnelle. Classée parmi les zones d'obscurité les plus préservées d'Afrique du Nord, l'absence totale de halos urbains permet d'observer la Voie Lactée à l'œil nu avec une netteté bouleversante, constellée de nébuleuses et d'étoiles filantes ininterrompues.</p><h4>4. Les Activités Sahariennes : De la Méditation à la Grande Exploration</h4><p class="mb-4">Loin de l'agitation des quads touristiques pétaradants qui dénaturent les versants de Merzouga, Chegaga privilégie les activités respectueuses de l'espace naturel. C'est l'écrin parfait pour pratiquer le sandboard sur des pentes vertigineuses sans croiser âme qui vive, ou pour entamer une randonnée chamelière au pas lent des dromadaires tandis que l'ombre des bêtes s'étire à l'infini au soleil couchant.</p><p class="mb-4">Ceux qui souhaitent approfondir leur connexion avec le grand Sud pourront découvrir <a href="activities.html" class="text-desert-terracotta underline font-semibold">nos activités sahariennes</a> personnalisées, qu'il s'agisse de retraites de yoga sur les crêtes de sable, d'ateliers d'astronomie nomade ou d'expéditions paléontologiques à la recherche de fossiles marins millénaires vers les contreforts du Bani.</p><h4>5. Une Expérience Écoresponsable et Sur-Mesure</h4><p class="mb-4">Parce que chaque voyageur porte en lui des attentes singulières — qu'il s'agisse d'une lune de miel intimiste, d'une expédition photographique à l'heure dorée ou d'une traversée familiale enrichissante —, nous concevons chacune de nos aventures comme une œuvre unique. Nous ne pratiquons aucune tarification rigide ou standardisée : nos formules sont entièrement <strong>Sur Demande</strong>, ajustées à la durée souhaitée, à votre point de départ (Marrakech, Ouarzazate, Zagora ou Agadir) et à vos envies spécifiques.</p><p class="mb-4">Pour esquisser votre itinéraire personnalisé et obtenir une proposition détaillée sans engagement, notre équipe nomade est à votre entière disposition directement via <strong>WhatsApp</strong>. Un simple message suffit pour amorcer votre voyage vers le cœur vibrant du désert marocain.</p><h4>Questions Fréquentes (FAQ)</h4><p class="mb-4"><strong>Quelle est la meilleure période pour explorer Erg Chegaga ?</strong><br>La saison idéale s'étend d'octobre à début mai. Durant cette période, les journées sont agréablement tempérées et ensoleillées (22°C à 28°C), tandis que les nuits sont fraîches et vivifiantes, parfaites pour dormir sous un ciel étoilé limpide. L'été (juillet et août) est déconseillé en raison des chaleurs intenses.</p><p class="mb-4"><strong>Combien de temps faut-il prévoir pour se rendre à Erg Chegaga ?</strong><br>Depuis Marrakech, nous recommandons un périple d'au moins 3 jours et 2 nuits (ou idéalement 4 jours) pour apprécier le trajet à travers le col du Tizi n'Tichka, la vallée du Drâa et les pistes désertiques sans précipitation. Depuis Zagora ou Ouarzazate, un séjour de 2 jours et 1 nuit est parfaitement envisageable.</p><p class="mb-4"><strong>Erg Chegaga est-il adapté aux familles avec enfants ?</strong><br>Absolument. Les enfants sont naturellement émerveillés par la navigation en 4x4, les balades à dos de dromadaire, les descentes en luge de sable et la recherche d'empreintes d'animaux du désert au petit matin. Nos camps privés offrent tout le confort et la sécurité indispensables pour accueillir petits et grands en toute quiétude.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Pourquoi Choisir Erg Chegaga Plutôt que Merzouga : Le Guide de l'Expérience Désert Authentique'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "de-marrakech-a-erg-chegaga-le-guide-ultime-de-l-itineraire-e",
    title: "De Marrakech à Erg Chegaga : Le Guide Ultime de l'Itinéraire en 4x4",
    tag: "Aventure 4x4",
    date: "Déc 2026",
    image: "images/tour-foum-zguid.jpg",
    snippet: "Partez de Marrakech pour traverser l'Atlas et rejoindre l'immensité sauvage d'Erg Chegaga en 4x4. Le guide ultime pour un voyage authentique au Maroc.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> L'itinéraire de Marrakech à Erg Chegaga en 4x4 est une épopée inoubliable de plusieurs jours. Vous franchirez les sommets du Haut Atlas, la vallée du Drâa et ses palmeraies, avant d'atteindre les plus hautes dunes sauvages du Sahara marocain, loin du tourisme de masse.</div>
<p class="mb-4">Rêvez-vous d'abandonner le tumulte de la ville rouge pour vous enfoncer dans le silence majestueux du grand désert marocain ? Le voyage de Marrakech vers l'erg de Chegaga est bien plus qu'un simple transfert : c'est une transition progressive vers un autre monde, une lente métamorphose des paysages qui passe par la roche, la verdure des oasis et enfin l'océan de sable doré.</p>
<p class="mb-4">Chez <strong>Erg Chegaga Desert Tours</strong>, basé aux portes du désert à M'hamid El Ghizlane, nous concevons chaque voyage comme une immersion respectueuse et poétique. Contrairement à des destinations plus urbanisées comme Merzouga, Chegaga conserve cette âme nomade intacte, sans pylônes électriques ni complexes hôteliers en béton. Ici, seules les étoiles et les dunes de 300 mètres de haut dessinent l'horizon.</p>

<h4>1. Le franchissement du Haut Atlas et le col de Tizi n'Tichka</h4>
<p class="mb-4">Votre aventure commence dès les premiers kilomètres à bord de <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a> taillés pour la piste et le confort. La route s'élève rapidement à travers le spectaculaire col de Tizi n'Tichka, culminant à plus de 2 260 mètres d'altitude. Les panoramas sur les montagnes de l'Atlas se succèdent, révélant des villages berbères agrippés aux falaises et des cultures en terrasses sculptées par les générations passées.</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li>Arrêt photo panoramique au sommet du Tizi n'Tichka.</li>
  <li>Découverte de la célèbre kasbah de Telouet, ancienne résidence du Pacha Glaoui.</li>
  <li>Immersion historique dans la mythique kasbah d'Aït Ben Haddou, classée à l'UNESCO.</li>
</ul>
<p class="mb-4">Après avoir traversé Ouarzazate, la porte du grand sud, la route descend vers la fascinante vallée du Drâa, le plus long fleuve du Maroc, bordé par des millions de palmiers dattiers et d'antiques ksours en pisé.</p>

<h4>2. De Zagora à M'hamid El Ghizlane : Le dernier avant-poste</h4>
<p class="mb-4">En poursuivant vers le sud, vous longez la magnifique palmeraie de Zagora avant d'atteindre M'hamid El Ghizlane, le véritable point de départ des pistes sahariennes. C'est ici que la route goudronnée s'arrête net, laissant place à l'immensité minérale du reg et aux premières langues de sable.</p>
<p class="mb-4">C'est le moment idéal pour s'imprégner de l'hospitalité nomade autour d'un thé à la menthe brûlant. Nos chauffeurs-guides locaux, enfants du désert, connaissent chaque méandre de cette piste légendaire. Ils vous guideront avec une expertise incomparable à travers les paysages lunaires, les lits de rivières asséchés et les immenses plateaux d'acacias tortueux.</p>

<h4>3. La traversée du Lac Iriki et l'arrivée à Erg Chegaga</h4>
<p class="mb-4">L'une des étapes les plus saisissantes de cet itinéraire en 4x4 est la traversée de l'ancien lac asséché d'Iriki, un parc national aux paysages de steppes et de mirages spectaculaires. Sur cette immense étendue plane, vous ressentirez toute la puissance de la liberté saharienne avant de voir surgir à l'horizon les immenses cordons dunaire d'Erg Chegaga.</p>
<p class="mb-4">Culminant à près de 300 mètres de hauteur sur une trentaine de kilomètres, ces dunes massives offrent un spectacle saisissant au coucher du soleil. Vous rejoindrez <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a>, parfaitement intégré dans l'environnement naturel, où le raffinement des tentes traditionnelles s'associe au confort moderne.</p>

<h4>4. Vivre l'expérience nomade et les activités sahariennes</h4>
<p class="mb-4">Une fois installé au cœur du désert, le temps semble suspendu. Profitez de <a href="activities.html" class="text-desert-terracotta underline font-semibold">nos activités sahariennes</a> pour vivre le Sahara à votre rythme :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
  <li><strong>Randonnée chamelière :</strong> Marchez au pas lent des dromadaires sur les crêtes dorées.</li>
  <li><strong>Sandboard :</strong> Glissez le long des pentes vertigineuses des plus hautes dunes.</li>
  <li><strong>Soirée autour du feu :</strong> Écoutez les chants traditionnels gnaouas et berbères sous une voûte céleste d'une pureté absolue, loin de toute pollution lumineuse.</li>
</ul>
<p class="mb-4">Chez Erg Chegaga Desert Tours, nous refusons les tarifs standardisés impersonnels. Chaque voyage est unique et conçu sur-mesure selon vos envies, la composition de votre groupe et la durée de votre séjour. Pour connaître nos disponibilités et obtenir une proposition personnalisée, contactez notre équipe directement sur WhatsApp.</p>

<h4>Questions Fréquentes (FAQ)</h4>
<p class="mb-4"><strong>Q : Combien de jours faut-il prévoir pour l'itinéraire de Marrakech à Erg Chegaga ?</strong><br>R : Nous recommandons un minimum de 3 jours et 2 nuits pour savourer pleinement le trajet à travers l'Atlas, la vallée du Drâa et profiter d'une nuit magique au cœur des grandes dunes de Chegaga sans précipitation.</p>
<p class="mb-4"><strong>Q : Le 4x4 est-il indispensable pour aller à Erg Chegaga ?</strong><br>R : Absolument. Les 60 derniers kilomètres reliant M'hamid El Ghizlane aux dunes de Chegaga se font uniquement par des pistes sablonneuses et caillouteuses. Un véhicule classique ne peut pas s'y aventurer.</p>
<p class="mb-4"><strong>Q : Comment réserver mon voyage et connaître les tarifs ?</strong><br>R : Nos prestations sont entièrement sur-mesure. Il n'y a pas de prix fixe : contactez-nous directement via notre bouton WhatsApp pour discuter de votre projet et recevoir un devis personnalisé selon vos attentes.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'De Marrakech à Erg Chegaga : Le Guide Ultime de l'Itinéraire en 4x4'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "meharee-a-dos-de-dromadaire-a-erg-chegaga-coucher-de-soleil-",
    title: "Méharée à Dos de Dromadaire à Erg Chegaga : Coucher de Soleil et Magie Saharienne",
    tag: "Guide Nomade",
    date: "Déc 2026",
    image: "images/trek-caravan-dunes.jpg",
    snippet: "Vivez une méharée inoubliable à dos de dromadaire au cœur des dunes sauvages d'Erg Chegaga. Admirez un coucher de soleil magique loin des foules touristiques.",
    content: `
<div class="p-4 mb-6 bg-desert-sand/40 border-l-4 border-desert-terracotta rounded-r-xl"><strong>En Bref :</strong> La méharée chamelière au coucher du soleil à Erg Chegaga offre une immersion absolue dans le Sahara sauvage. Rythmée par le pas lent du dromadaire au milieu de dunes de 300 mètres de hauteur, cette aventure nomade sans électricité ni béton réinvente la contemplation, loin du tumulte des zones ultra-commercialisées.</div><p class="mb-4">Au seuil des grandes vagues dorées du Sahara marocain, lorsque la chaleur du jour s'atténue doucement, une cadence immémoriale s'empare des pistes oubliées. La <strong>méharée à dos de dromadaire</strong> n'est pas une simple balade touristique : elle incarne l'essence même du voyage saharien, un retour aux sources guidé par le rythme hypnotique du « vaisseau du désert ». À <strong>Erg Chegaga</strong>, ce massif dunaire d'une majesté brute qui s'étend sur plus de quarante kilomètres, chevaucher cet animal noble au soleil couchant relève d'une communion mystique avec les éléments.</p><p class="mb-4">Contrairement aux sites saturés par le tourisme de masse, Chegaga conserve farouchement son âme indomptée. Ici, aucun ruban d'asphalte ne fend le désert, aucun hôtel en dur ne défigure les lignes d'horizon et aucun pylône de télécommunication ne vient briser la pureté céleste. Le territoire se mérite après une traversée engagée en véhicule tout-terrain depuis M'hamid El Ghizlane ou Foum Zguid, le long des pistes de l'ancien Paris-Dakar. L'accès exclusif par <a href="tours.html" class="text-desert-terracotta underline font-semibold">nos circuits 4x4</a> préserve ce sanctuaire du silence, offrant aux voyageurs une déconnexion intégrale que vous ne trouverez nulle part ailleurs au Maroc.</p><h4>1. Le Rythme Ancestral du Vaisseau du Désert : L'Authentique Méharée</h4><p class="mb-4">S'installer sur le bât traditionnel revêtu de tapis berbères en laine tissée réveille immédiatement l'imaginaire des grandes caravanes transsahariennes. Dès que l'animal s'élève avec souplesse sur ses longues pattes, votre regard change d'échelle. Perché à plus de deux mètres de hauteur, vous dominez les crêtes de sable fin et l'ondulation infinie des dunes ocres. La marche du dromadaire est une méditation en mouvement : son balancement régulier impose une décélération salutaire, synchronisant votre souffle avec les respirations millénaires du grand désert.</p><p class="mb-4">Nos chameliers locaux, nés dans ces immensités et dépositaires d'une sagesse transmise de génération en génération, avancent d'un pas sûr. Vêtus de leur gandoura fluide et coiffés du traditionnel chèche indigo ou safran, ils guident les caravanes sans jamais bousculer la nature. Chaque pas sur la crête d'une dune vierge efface la notion moderne du temps. Durant cette randonnée silencieuse, vous apprenez à lire les micro-reliefs formés par le vent, les traces fugaces d'un fennec ou d'un scarabée des sables, et la subtile métamorphose des ombres qui s'allongent inexorablement vers l'est.</p><h4>2. Coucher de Soleil sur les Dunes Géantes : Chegaga face à Merzouga</h4><p class="mb-4">Pour qui cherche l'authenticité brute, la comparaison entre Erg Chegaga et Erg Chebbi (Merzouga) s'impose comme une évidence sans appel. À Merzouga, l'accès goudronné direct a favorisé une urbanisation accélérée, bordant les dunes d'auberges, de quads vrombissants et d'une pollution lumineuse grandissante. À l'opposé, <strong>Erg Chegaga est un territoire 100% sauvage</strong>, sauvage et préservé, où le silence est si limpide qu'on y perçoit le frémissement des grains de silice glissant sous la brise.</p><ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85"><li><strong>Isolement géographique :</strong> Séparé de toute agglomération par une barrière naturelle de soixante kilomètres de reg et de sable, Chegaga garantit une solitude intime, même en haute saison.</li><li><strong>Hauteur vertigineuse :</strong> Les plus hautes dunes atteignent près de 300 mètres, surpassant les massifs voisins et offrant un panorama à 360 degrés sur le Parc National d'Iriki et la chaîne du djebel Bani.</li><li><strong>Ciel crépusculaire immaculé :</strong> Dès que l'astre solaire plonge à l'horizon, les teintes virent de l'or étincelant au pourpre, puis au violet velouté, dans une absence totale de lumière artificielle.</li></ul><p class="mb-4">Gravir le sommet d'une dune maîtresse au crépuscule, tandis que les dromadaires s'agenouillent paisiblement au pied du versant sous la surveillance bienveillante de leur guide, demeure un souvenir ineffaçable. Le spectacle du soleil s'éteignant derrière les crêtes embrasées invite à un recueillement rare, une halte bienvenue au cœur de l'agitation du monde moderne.</p><h4>3. Dans les Pas des Chameliers Nomades : Savoirs et Légendes du Sud</h4><p class="mb-4">Au-delà de la splendeur paysagère, la méharée est avant tout une rencontre humaine chaleureuse. Nos guides chameliers appartiennent aux tribus sahariennes des Nouaji, des Aarib ou des Draoua. Pour eux, le désert n'est ni un vide hostile ni un décor de carte postale, mais un foyer nourricier respecté depuis des siècles. Durant la marche ou lors d'une halte bienfaisante sous un acacia solitaire, ils partagent volontiers l'art d'orienter sa trajectoire grâce aux étoiles, la façon d'attacher solidement un chèche pour se protéger du vent, ou encore la préparation du thé rituel aux trois décoctions.</p><p class="mb-4">Cette expérience fait partie intégrante de <a href="activities.html" class="text-desert-terracotta underline font-semibold">nos activités sahariennes</a>, conçues pour valoriser le patrimoine culturel local sans artifice. Les dromadaires sont traités avec le plus grand respect, nourris et abreuvés conformément aux préceptes nomades ancestraux. En partageant un verre d'ambre bouillante parfumée à la menthe ou à l'absinthe sauvage (chih), vous écoutez les récits d'anciennes traversées du désert où la caravane mettait quarante jours pour atteindre Tombouctou. Cette transmission vivante confère à votre soirée une profondeur émotionnelle incomparable.</p><h4>4. De la Selle Nomade au Confort du Bivouac sous les Étoiles</h4><p class="mb-4">Lorsque les dernières lueurs pourpres cèdent la place à la nuit noire, la constellation du Scorpion et la Voie Lactée s'illuminent avec une netteté sidérante. La fin de votre méharée vous ramène en douceur vers <a href="camp.html" class="text-desert-terracotta underline font-semibold">notre bivouac de luxe</a>, discrètement blotti entre les replis des dunes pour une intégration paysagère parfaite. L'aventure saharienne prend alors les atours d'un confort raffiné, conjuguant le charme d'une tente royale en toile épaisse et l'hospitalité légendaire du Sud.</p><p class="mb-4">Après avoir ôté vos chaussures pour marcher pieds nus sur le sable tiédi par le couchant, un dîner généreux vous attend autour du feu crépitant : tajines mijotés aux épices de Zagora, pain cuit sous le sable selon la méthode traditionnelle de la « tafarnout », et mélodies douces des tambours sahraouis qui accompagnent les chants de l'âme nomade. Chaque expédition étant conçue sur-mesure pour satisfaire vos aspirations de calme, d'émerveillement ou de déconnexion totale, toutes nos formules d'itinérance et de séjour sont établies <strong>Sur Demande</strong>. N'hésitez pas à nous joindre en direct sur WhatsApp pour concevoir votre périple personnalisé avec nos experts locaux.</p><h4>Questions Fréquentes (FAQ)</h4><p class="mb-4"><strong>Quelle tenue privilégier pour une méharée au coucher du soleil ?</strong><br>Optez pour des pantalons longs et amples en coton ou lin afin d'éviter les frottements sur le bât, une chemise légère à manches longues, des lunettes de soleil enveloppantes et un chèche traditionnel que nos guides vous apprendront à enrouler. Prévoyez une polaire ou une veste chaude pour la tombée de la nuit, car la température baisse très rapidement dans le désert dès le coucher du soleil.</p><p class="mb-4"><strong>La balade à dos de dromadaire est-elle adaptée aux enfants et aux débutants ?</strong><br>Absolument. Nos dromadaires sont dociles, habitués au contact humain et avancent à une allure lente et sécurisante. Les enfants peuvent monter seuls dès 6 ou 7 ans selon leur aisance, ou partager la monture d'un adulte ou d'un chamelier. De plus, il est toujours possible de descendre marcher quelques instants à côté de la caravane sur le sable si vous souhaitez alterner.</p><p class="mb-4"><strong>Comment réserver notre excursion à Erg Chegaga et quel est le tarif ?</strong><br>Chaque voyage dans le grand erg est une création exclusive, élaborée en tenant compte de la taille de votre groupe, de votre point de départ (Marrakech, Ouarzazate, Zagora ou M'hamid) et de vos souhaits de confort en bivouac. Nous ne proposons aucun tarif standardisé : nos devis sont intégralement personnalisés et <strong>Sur Demande</strong>. Contactez directement notre équipe par WhatsApp pour obtenir un itinéraire sur-mesure et une réponse immédiate de nos conseillers sahariens.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Méharée à Dos de Dromadaire à Erg Chegaga : Coucher de Soleil et Magie Saharienne'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "traversee-du-lac-iriki-en-4x4-sur-les-traces-du-mythique-par",
    title: "Traversée du Lac Iriki en 4x4 : Sur les Traces du Mythique Paris‑Dakar",
    tag: "Aventure 4x4",
    date: "Nov 2026",
    image: "images/activity-4x4.jpg",
    snippet: "Explorez le Lac Iriki, cœur battant du Sahara, à travers une traversée 4x4 palpitante, où légende et désert se rencontrent pour une expérience authentiquement nomade.",
    content: `
<p class="mb-4">Le <strong>Lac Iriki</strong> s'étend comme un miroir d’azur au cœur du grand erg du Sud marocain, entouré de dunes à perte de vue. En traversant ce joyau d’eau salée en 4x4, vous vous glissez dans l’esprit du légendaire Paris‑Dakar, où chaque kilomètre est une promesse d’aventure et de découverte.</p>
<h4>1. Le désert, un terrain de jeu sans compromis</h4>
<p class="mb-4">Contrairement aux zones commerciales comme Merzouga, l’erg Chegaga reste intact, 100 % sauvage, sans pylônes ni béton. Seul le 4x4 vous permet d’atteindre le Lac Iriki, garantissant une expérience pure et sans distorsion.</p>
<h4>2. Le parcours, un ballet de sable et d’eau</h4>
<p class="mb-4">La traversée commence sur le sentier de dunes, où le vent façonne des formes mouvantes. Vous traverserez ensuite l’étendue salée du lac, où la lumière se reflète sur les eaux, créant un spectacle naturel inoubliable.</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
<li><strong>Distance :</strong> 60 km de dunes, 20 km de traversée lacustre.</li>
<li><strong>Temps :</strong> 4 h de conduite, 2 h d’exploration.</li>
<li><strong>Équipement :</strong> Jeep 4x4 robuste, eau, fournitures, casque.</li>
<li><strong>Points forts :</strong> vue panoramique du lac, ciels étoilés, silence majestueux.</li>
</ul>
<h4>3. Le cadre, un retour à l’âme nomade</h4>
<p class="mb-4">Au cœur du désert, vous pourrez s’échapper du tumulte urbain. Le soir, un feu de camp vous invite à savourer du thé à la menthe, à écouter les histoires des guides locaux et à contempler la nuit étoilée.</p>
<h4>4. L’équipe, votre guide vers l’inconnu</h4>
<p class="mb-4">Nos guides experts vous accompagnent, partageant leurs connaissances du terrain, des sentiers et de la faune. Chaque parcours est personnalisé, adapté à votre niveau et à vos envies.</p>
<h4>5. Réservez votre aventure personnalisée</h4>
<p class="mb-4">Les tarifs sont personnalisés et disponibles sur demande. Contactez notre équipe via WhatsApp pour planifier votre traversée du Lac Iriki et vivre une expérience unique au cœur du Sahara.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Traversée du Lac Iriki en 4x4 : Sur les Traces du Mythique Paris‑Dakar'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "bivouac-de-luxe-a-erg-chegaga-confort-moderne-au-c-ur-des-du",
    title: "Bivouac de Luxe à Erg Chegaga : Confort Moderne au Cœur des Dunes Sauvages",
    tag: "Bivouac de Luxe",
    date: "Nov 2026",
    image: "images/camp-breakfast.jpg",
    snippet: "Plongez dans le désert de M'hamid El Ghizlane avec un bivouac haut de gamme au cœur d’Erg Chegaga. Expérience unique, 100% sauvage, sans pylônes ni béton.",
    content: `
<p class="mb-4">Le <strong>désert</strong> s’étend à perte de vue, mais au cœur de ses 300 mètres de dunes, un <strong>bivouac de luxe</strong> vous attend. Entre <strong>silence majestueux</strong> et <strong>thé au coin du feu</strong>, Erg Chegaga offre une immersion authentique, loin des sentiers commercialisés de Merzouga.</p>
<h4>1. Pourquoi Erg Chegaga, le joyau sauvage du Sahara</h4>
<p class="mb-4">Contrairement aux zones aménagées, Erg Chegaga est resté 100 % naturel. Aucun pylône, aucun béton, aucun éclairage artificiel ne perturbe le paysage. Accessible uniquement en 4x4, il garantit une expérience de découverte sans compromis, un véritable retour à l’âme nomade.</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
<li>Des dunes sculptées par le vent, sans trace de modernité.</li>
<li>Une vue imprenable sur l’horizon, idéale pour l’observation des étoiles.</li>
<li>Un environnement préservé, propice aux rencontres culturelles avec les Touaregs.</li>
</ul>
<h4>2. Confort moderne sans compromis sur l’authenticité</h4>
<p class="mb-4">Votre hébergement se compose de tentes de safari ultra‑confortables : tissu respirant, plancher en bois naturel et chaises ergonomiques. Chaque tente est équipée :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
<li>Un lit king‑size, linge de maison doux.</li>
<li>Une cuisine équipée avec eau chaude et cafetière.</li>
<li>Un espace lounge avec hamacs et chaises longues.</li>
<li>Des éclairages LED doux, sans perturber la nuit étoilée.</li>
</ul>
<h4>3. Une expérience sensorielle à chaque instant</h4>
<p class="mb-4">Le soir, le <strong>feu de camp</strong> devient le cœur battant du bivouac. Les parfumés <strong>thés à la menthe</strong> et les histoires racontées par les guides locaux créent une atmosphère chaleureuse. Le matin, le <strong>lever du soleil</strong> sur les dunes offre des couleurs que seul le désert peut offrir.</p>
<h4>4. Activités uniques dans le désert</h4>
<p class="mb-4">Au-delà du bivouac, plusieurs activités enrichissent votre séjour :</p>
<ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
<li>Des balades à dos de chameau au crépuscule.</li>
<li>Des sessions de <strong>photographie de nuit</strong> pour capturer les étoiles.</li>
<li>Des ateliers de <strong>tissage</strong> et de <strong>couture</strong> avec des artisans locaux.</li>
<li>Des cours de <strong>astronomie</strong> guidés par des experts.</li>
</ul>
<h4>5. Réservation personnalisée et contact</h4>
<p class="mb-4">Les tarifs varient selon la durée, le type de tente et les activités choisies. <strong>Sur demande</strong>, l’équipe de Erg Chegaga prépare un devis sur mesure. Vous pouvez les joindre directement via WhatsApp pour obtenir plus d’informations et réserver votre aventure.</p>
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
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20article%20'Bivouac de Luxe à Erg Chegaga : Confort Moderne au Cœur des Dunes Sauvages'%20et%20je%20souhaite%20obtenir%20un%20devis." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>

    `
  },
  {
    id: "guide-complet-erg-chegaga",
    title: "Erg Chegaga : Guide complet pour explorer le grand erg du Sud Marocain",
    tag: "Guide Complet",
    date: "Oct 2026",
    image: "images/guide-complet-erg-chegaga.jpg",
    snippet: "Accès en 4x4, nuit en bivouac de luxe, méharée, meilleure saison et conseils nomades : tout ce qu'il faut savoir pour vivre l'aventure ultime au cœur des plus hautes dunes du Sahara marocain.",
    content: `
      <p class="mb-4">Perdu au cœur du Sahara marocain, bien au-delà des routes goudronnées et de l'agitation moderne, <strong>l'Erg Chegaga</strong> (ou Chigaga) s'impose comme le joyau le plus vaste, le plus sauvage et le plus spectaculaire du Maroc. S'étendant sur plus de 40 kilomètres avec des crêtes dorées culminant à près de 300 mètres de hauteur, ce géant de sable offre une immersion nomade d'une pureté incomparable.</p>
      
      <h4 class="text-xl font-bold text-desert-stone mb-2 mt-6">1. Qu'est-ce que l'Erg Chegaga ? Une Immensité Intacte</h4>
      <p class="mb-4">Situé dans la province de Zagora, dans la région Drâa-Tafilalet, l'Erg Chegaga borde les frontières naturelles du Grand Sud et le célèbre <strong>Parc National d'Iriqui</strong>. Contrairement à d'autres zones désertiques accessibles en bord de route, Chegaga est un sanctuaire naturel préservé : pour l'atteindre, il faut traverser 60 kilomètres de désert sauvage hors-piste. Ici, pas de constructions en béton, pas de pylônes électriques, seulement l'océan de sable doré et le silence majestueux du Sahara.</p>

      <h4 class="text-xl font-bold text-desert-stone mb-2 mt-6">2. Comment se rendre à Erg Chegaga ? Pistes & Logistique 4x4</h4>
      <p class="mb-4">L'accès à Erg Chegaga exige obligatoirement un <strong>véhicule tout-terrain 4x4 robuste</strong> et un chauffeur-guide natif du désert connaissant les subtilités du terrain (bancs de fesh-fesh, passages rocailleux du reg et crêtes dunaires). Une voiture de tourisme classique ne peut pas s'y aventurer.</p>
      <ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
        <li><strong>Depuis M'Hamid El Ghizlane :</strong> C'est la porte d'entrée la plus proche. Après la fin du goudron, comptez environ 2h30 à 3 heures d'aventure 4x4 le long de l'Oued Drâa asséché et des plateaux d'acacias.</li>
        <li><strong>Depuis Zagora ou Ouarzazate :</strong> Des départs quotidiens permettent de traverser la sublime vallée du Drâa et ses kasbahs historiques avant de plonger dans le hors-piste.</li>
        <li><strong>Depuis Marrakech :</strong> Un circuit de 3 à 4 jours permet de franchir le Haut-Atlas via le col du Tizi n'Tichka, de visiter la célèbre Kasbah d'Aït Ben Haddou, puis de rejoindre les dunes de Chegaga via Zagora ou Foum Zguid et le lit asséché du Lac Iriki.</li>
      </ul>

      <h4 class="text-xl font-bold text-desert-stone mb-2 mt-6">3. L'Hébergement : Magie du Bivouac de Luxe au Pied des Dunes</h4>
      <p class="mb-4">Dormir à Erg Chegaga ne signifie pas renoncer au confort. Notre <strong>Bivouac de Luxe</strong> combine l'authenticité de l'hospitalité nomade et le raffinement moderne :</p>
      <ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
        <li><strong>Tentes caïdales royales :</strong> Lits king-size douillets, tapis berbères en laine tissée à la main et mobilier artisanal en fer forgé et bois noble.</li>
        <li><strong>Sanitaires privatifs complets :</strong> Vraie salle de bain attenante dans chaque tente, avec douche chaude à pression, lavabo traditionnel et toilettes écologiques.</li>
        <li><strong>Énergie solaire 100% propre :</strong> Éclairage chaleureux et prises électriques pour recharger vos téléphones et appareils photo.</li>
        <li><strong>Dîner gastronomique sous les étoiles :</strong> Tajines savoureux cuisinés avec des produits frais du terroir, soupe harira, couscous royal et le fameux pain du sable (Taguella) cuit sous les braises.</li>
      </ul>

      <h4 class="text-xl font-bold text-desert-stone mb-2 mt-6">4. Les Activités Incontournables au Désert</h4>
      <p class="mb-4">Une expédition à Erg Chegaga est une invitation à l'émerveillement et à l'aventure :</p>
      <ul class="list-disc pl-5 mb-4 space-y-2 text-desert-stone/85">
        <li><strong>La Méharée en dromadaire :</strong> Gravir les crêtes au rythme lent et apaisant de la caravane pour admirer le coucher de soleil transformant le sable en or liquide.</li>
        <li><strong>Le Sandboarding :</strong> Chausser une planche adaptée pour dévaler des pentes de plus de 200 mètres de haut. Une sensation de glisse unique et sans danger !</li>
        <li><strong>Quad & Buggy dans les dunes :</strong> Pour les amateurs d'adrénaline, des raids encadrés permettent de sillonner les grands espaces à pleine puissance.</li>
        <li><strong>Observation astronomique :</strong> Avec zéro pollution lumineuse (ciel Bortle 1), la Voie Lactée apparaît avec une netteté foudroyante.</li>
        <li><strong>Veillée musicale au feu de camp :</strong> Partager le thé à la menthe avec nos guides au son des tambours sahariens et des chants traditionnels nomades.</li>
      </ul>

      <h4 class="text-xl font-bold text-desert-stone mb-2 mt-6">5. Quelle est la Meilleure Période pour Visiter ?</h4>
      <p class="mb-4">La saison idéale s'étend d'<strong>octobre à mai</strong>. Durant ces mois, les journées sont agréablement chaudes et ensoleillées (22°C à 28°C), idéales pour les excursions. Les nuits d'hiver (décembre à février) sont fraîches à froides, d'où l'importance de nos tentes équipées de couettes épaisses en duvet.</p>

      <div class="mt-8 p-6 bg-desert-sand/30 rounded-2xl border border-desert-sand/70 space-y-3">
        <h5 class="font-heading font-extrabold text-lg text-desert-stone">Prêt à Explorer le Grand Erg Chegaga ?</h5>
        <p class="text-xs sm:text-sm text-desert-stone/80">Nos guides nomades locaux organisent votre circuit privé sur mesure avec prise en charge directe, 4x4 tout confort et hébergement en camp de luxe.</p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="tours.html" class="px-5 py-2.5 bg-desert-terracotta hover:bg-desert-ochre text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors">
            Voir Nos Circuits 4x4
          </a>
          <a href="camp.html" class="px-5 py-2.5 bg-desert-stone hover:bg-desert-terracotta text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors">
            Découvrir le Bivouac de Luxe
          </a>
          <a href="https://wa.me/212615396800?text=Bonjour%20!%20J'ai%20lu%20votre%20Guide%20Complet%20Erg%20Chegaga%20et%20je%20souhaite%20r%C3%A9server." target="_blank" class="px-5 py-2.5 bg-desert-whatsapp hover:bg-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5">
            <i class="fab fa-whatsapp"></i> Réserver sur WhatsApp
          </a>
        </div>
      </div>
    `
  },
  {
    id: "chegaga-vs-chebbi",
    title: "Erg Chegaga vs Erg Chebbi : Pourquoi Chegaga est le Véritable Désert Marocain",
    tag: "Guide du Désert",
    date: "Sep 2026",
    image: "images/hero-dunes.jpg",
    snippet: "Découvrez pourquoi les voyageurs en quête d'authenticité évitent Merzouga pour s'aventurer 60 km au cœur des immenses dunes sauvages d'Erg Chegaga.",
    content: `
      <p class="mb-4">Lors de la planification d'un voyage dans le Sahara marocain, deux destinations majeures s'offrent aux voyageurs : <strong>l'Erg Chebbi</strong> (près de Merzouga) et <strong>l'Erg Chegaga</strong> (au-delà de M'hamid El Ghizlane).</p>
      <h4 class="text-xl font-bold text-desert-stone mb-2">1. Authenticité et Immensité Sauvage</h4>
      <p class="mb-4">L'Erg Chebbi est aujourd'hui accessible par route goudronnée jusqu'au pied des dunes, avec des hôtels et complexes touristiques alignés en lisière. L'Erg Chegaga, en revanche, nécessite une véritable expédition 4x4 hors-piste de 2 à 3 heures à travers le désert de pierres (reg) et les lits de rivières asséchées avant d'atteindre l'océan de sable. C'est un désert resté totalement pur, silencieux et préservé du tourisme de masse.</p>
      <h4 class="text-xl font-bold text-desert-stone mb-2">2. Hauteur des Dunes et Échelle Majestueuse</h4>
      <p class="mb-4">Erg Chegaga est le plus vaste erg du Maroc, s'étendant sur plus de 40 kilomètres avec des crêtes s'élevant jusqu'à 300 mètres de hauteur. L'immensité y est totale : vous pouvez vous tenir sur une crête et contempler un horizon à 360 degrés sans le moindre bâtiment, poteau électrique ou bruit artificiel.</p>
      <h4 class="text-xl font-bold text-desert-stone mb-2">3. Le Verdict</h4>
      <p>Si vous recherchez un accès facile par la route, Merzouga est commode. Mais si vous rêvez d'un silence nomade absolu, d'horizons infinis et d'une aventure inoubliable, Erg Chegaga est sans commune mesure.</p>
    `
  },
  {
    id: "packing-guide",
    title: "La Valise Idéale pour Erg Chegaga : Que Faut-il Emporter ?",
    tag: "Conseils Voyage",
    date: "Août 2026",
    image: "images/slider-milkyway-night.jpg",
    snippet: "Du chèche traditionnel aux vêtements chauds pour les fraîches nuits sahariennes, voici la liste complète pour votre séjour dans le désert.",
    content: `
      <p class="mb-4">Le Sahara connaît d'importantes amplitudes thermiques. Les journées sont chaudes et ensoleillées, tandis que les températures chutent rapidement dès le coucher du soleil sur les dunes.</p>
      <h4 class="text-xl font-bold text-desert-stone mb-2">Vêtements Indispensables</h4>
      <ul class="list-disc pl-5 mb-4 space-y-1">
        <li><strong>Chèche nomade traditionnel :</strong> Indispensable pour protéger le visage et les cheveux du vent de sable et du soleil. Nos chameliers vous apprendront à le nouer comme un vrai nomade !</li>
        <li><strong>Tenues légères et superposables :</strong> Coton ou lin respirant pour la journée, plus une polaire chaude ou une veste coupe-vent pour la nuit.</li>
        <li><strong>Chaussures fermées & sandales :</strong> Baskets confortables pour les trajets en 4x4 et balades ; sandales faciles à retirer pour marcher pieds nus sur le sable doux.</li>
        <li><strong>Lunettes de soleil & crème solaire :</strong> La réverbération du sable est forte, un indice de protection élevé est primordial.</li>
      </ul>
      <h4 class="text-xl font-bold text-desert-stone mb-2">Matériel & Électronique</h4>
      <ul class="list-disc pl-5 mb-4 space-y-1">
        <li><strong>Batterie externe (Powerbank) :</strong> Bien que nos tentes disposent d'énergie solaire, une batterie portable vous assure de ne jamais manquer de batterie lors de vos randonnées dans les dunes.</li>
        <li><strong>Protection hermétique pour appareil photo :</strong> Gardez vos téléphones et objectifs à l'abri des grains fins de sable.</li>
      </ul>
    `
  },
  {
    id: "lake-iriki-story",
    title: "Le Lac Iriki : Le Mystérieux Lac Salé Asséché du Sahara",
    tag: "Histoire & Nature",
    date: "Juil 2026",
    image: "images/tour-lake-iriqui.jpg",
    snippet: "Autrefois peuplé de gazelles et d'oiseaux migrateurs, découvrez ce joyau géologique et piste mythique du Paris-Dakar.",
    content: `
      <p class="mb-4">Entre la vallée du Draa et les contreforts de l'Anti-Atlas s'étend le <strong>Lac Iriki</strong>, désormais cœur du Parc National d'Iriqui. Couvrant plus de 120 000 hectares, cette vaste cuvette était autrefois un lac permanent alimenté par les crues de l'Oued Draa.</p>
      <h4 class="text-xl font-bold text-desert-stone mb-2">Des Pistes du Paris-Dakar aux Mirages</h4>
      <p class="mb-4">Aujourd'hui asséché, le lac Iriki est une immense étendue d'argile craquelée et de sel créant de fascinants mirages thermiques où l'horizon scintille comme une mer d'eau bleue. C'était l'un des passages les plus mythiques du Rallye Paris-Dakar où les bolides fonçaient à pleine vitesse.</p>
      <h4 class="text-xl font-bold text-desert-stone mb-2">Champs de Fossiles Marins</h4>
      <p>Aux abords nord du lac asséché, on trouve d'innombrables fossiles marins vieux de plusieurs centaines de millions d'années incrustés dans la roche — preuve que le désert du Sahara était jadis un vaste océan préhistorique !</p>
    `
  }
];

function initBlogSection() {
  const searchInput = document.getElementById("blog-search");
  const blogGrid = document.getElementById("blog-posts-grid");
  const modal = document.getElementById("blog-article-modal");
  const closeBtn = document.getElementById("close-blog-modal-btn");
  const modalTitle = document.getElementById("blog-modal-title");
  const modalTag = document.getElementById("blog-modal-tag");
  const modalDate = document.getElementById("blog-modal-date");
  const modalImg = document.getElementById("blog-modal-img");
  const modalBody = document.getElementById("blog-modal-body");

  // Render blog cards
  function renderBlog(items) {
    if (!blogGrid) return;
    blogGrid.innerHTML = items.map(art => `
      <article class="bg-white rounded-2xl overflow-hidden shadow-md hover-card flex flex-col border border-desert-sand/40">
        <div class="relative h-56 overflow-hidden">
          <img src="${art.image}" alt="${art.title}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105">
          <span class="absolute top-4 left-4 bg-desert-stone/80 backdrop-blur-md text-desert-gold text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">${art.tag}</span>
        </div>
        <div class="p-6 flex flex-col flex-1 justify-between">
          <div>
            <span class="text-xs text-desert-stone/50 font-medium mb-2 block"><i class="far fa-calendar-alt mr-1"></i> ${art.date}</span>
            <h3 class="text-xl font-bold text-desert-stone mb-3 leading-snug hover:text-desert-terracotta transition-colors cursor-pointer read-article-btn" data-art-id="${art.id}">${art.title}</h3>
            <p class="text-sm text-desert-stone/75 leading-relaxed mb-6">${art.snippet}</p>
          </div>
          <div>
            <button class="read-article-btn text-desert-terracotta hover:text-desert-ochre font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors" data-art-id="${art.id}">
              Lire l'Article Complet <i class="fas fa-arrow-right text-xs"></i>
            </button>
          </div>
        </div>
      </article>
    `).join("");

    attachReadEvents();
  }

  function attachReadEvents() {
    document.querySelectorAll(".read-article-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-art-id");
        const art = blogArticles.find(a => a.id === id);
        if (art && modal) {
          modalTitle.textContent = art.title;
          modalTag.textContent = art.tag;
          modalDate.textContent = art.date;
          modalImg.src = art.image;
          modalBody.innerHTML = art.content;

          modal.classList.remove("hidden");
          modal.classList.add("flex");
          document.body.style.overflow = "hidden";
        }
      });
    });
  }

  renderBlog(blogArticles);

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = blogArticles.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.tag.toLowerCase().includes(q) ||
        a.snippet.toLowerCase().includes(q)
      );
      renderBlog(filtered);
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        document.body.style.overflow = "";
      }
    });
  }
}

/* ==========================================
   8. TESTIMONIALS SLIDER
   ========================================== */
function initTestimonialsSlider() {
  if (typeof Swiper !== "undefined" && document.querySelector(".swiper-testimonials")) {
    new Swiper(".swiper-testimonials", {
      loop: true,
      spaceBetween: 30,
      slidesPerView: 1,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".testimonials-pagination",
        clickable: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        }
      }
    });
  }
}

/* ==========================================
   9. FAQ ACCORDION
   ========================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const trigger = item.querySelector(".faq-trigger");
    const content = item.querySelector(".faq-content");
    const icon = item.querySelector(".faq-icon");

    if (!trigger || !content) return;

    trigger.addEventListener("click", () => {
      const isOpen = !content.classList.contains("hidden");

      // Close all
      document.querySelectorAll(".faq-content").forEach(c => c.classList.add("hidden"));
      document.querySelectorAll(".faq-icon").forEach(i => i.classList.remove("rotate-180"));

      if (!isOpen) {
        content.classList.remove("hidden");
        if (icon) icon.classList.add("rotate-180");
      }
    });
  });
}

/* ==========================================
   10. BOOKING / CONTACT FORM (WHATSAPP TRIGGER)
   ========================================== */
function initBookingForm() {
  const form = document.getElementById("desert-booking-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("booking-name")?.value.trim() || "";
    const email = document.getElementById("booking-email")?.value.trim() || "";
    const phone = document.getElementById("booking-phone")?.value.trim() || "";
    const tour = document.getElementById("booking-tour")?.value || "Circuit Sur Mesure";
    const date = document.getElementById("booking-date")?.value || "Flexible";
    const guests = document.getElementById("booking-guests")?.value || "2";
    const notes = document.getElementById("booking-notes")?.value.trim() || "";

    const msg = `*Nouvelle Demande de Réservation - Erg Chegaga Desert Tours*\n\n` +
      `👤 *Nom complet :* ${name}\n` +
      `📧 *E-mail :* ${email}\n` +
      `📱 *Téléphone / WhatsApp :* ${phone}\n` +
      `🏜️ *Circuit choisi :* ${tour}\n` +
      `📅 *Date souhaitée :* ${date}\n` +
      `👥 *Nombre de personnes :* ${guests}\n` +
      (notes ? `📝 *Demandes particulières :* ${notes}\n\n` : `\n`) +
      `Merci de m'indiquer les disponibilités et le tarif. À bientôt !`;

    const waUrl = `https://wa.me/212615396800?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank");

    const feedback = document.getElementById("booking-feedback");
    if (feedback) {
      feedback.classList.remove("hidden");
      setTimeout(() => {
        feedback.classList.add("hidden");
        form.reset();
      }, 6000);
    }
  });
}

/* ==========================================
   11. WHATSAPP FLOATING WIDGET
   ========================================== */
function initWhatsAppWidget() {
  const toggleBtn = document.getElementById("wa-widget-toggle");
  const box = document.getElementById("wa-widget-box");
  const closeBtn = document.getElementById("wa-widget-close");

  if (!toggleBtn || !box) return;

  toggleBtn.addEventListener("click", () => {
    box.classList.toggle("hidden");
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      box.classList.add("hidden");
    });
  }
}

/* ==========================================
   12. BACK TO TOP BUTTON
   ========================================== */
function initBackToTop() {
  const btn = document.getElementById("back-to-top-btn");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.remove("opacity-0", "pointer-events-none");
      btn.classList.add("opacity-100", "pointer-events-auto");
    } else {
      btn.classList.add("opacity-0", "pointer-events-none");
      btn.classList.remove("opacity-100", "pointer-events-auto");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
