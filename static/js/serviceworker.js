const assets = [
  "/",
  "index.html",
  "/explore",
  "/add.html",
  "/about.html",
  "/static/css/style.css",
  "/static/js/app.js",
  "/static/images/hero_divers.jpg",
  "/static/images/about_deep.jpg",
  "/static/images/about_diver.jpg",
  "/static/images/about_mammal.jpg",
  "/static/images/about_coral.jpg",
  "/static/images/angel_shark.png",
  "/static/images/asian_moon_jellyfish.jpg",    
  "/static/images/atlantic_sea_nettle.jpg",     
  "/static/images/bahamas_sawshark.png",        
  "/static/images/barrel_jellyfish.jpg",
  "/static/images/basking_shark.jpg",
  "/static/images/bigeye_thresher_shark.png",  
  "/static/images/blacknose_shark.jpg",
  "/static/images/blacktip_reef_shark.jpg",     
  "/static/images/blacktip_shark.jpg",
    "/static/images/blubber_jellyfish.jpg",
  "/static/images/blue_lion_mane_jellyfish.jpg",
  "/static/images/blue_shark.jpg",
  "/static/images/bluegrey_carpetshark.png",
  "/static/images/bluntnose_sixgill_shark.png",
  "/static/images/bramble_shark.png",
  "/static/images/broadnose_sevengill_shark.png",
  "/static/images/bronze_whaler_shark.jpg",
  "/static/images/brown_shyshark.jpg",
  "/static/images/brownbanded_moon_jellyfish.jpg",
  "/static/images/bull_shark.png",
  "/static/images/bumpy_jellyfish.jpg",
  "/static/images/cannonball_jellyfish.jpg",
  "/static/images/caribbean_reef_shark.png",
  "/static/images/comb_jellyfish.jpg",
  "/static/images/cookiecutter_shark.png",
  "/static/images/coral_icon.png",
  "/static/images/crocodile_shark.jpg",
  "/static/images/diver_searching.png",
  "/static/images/dusky_shark.png",
  "/static/images/epaulette_shark.png",
  "/static/images/flame_jellyfish.jpg",
  "/static/images/flower_hat_jellyfish.jpg",
  "/static/images/frilled_shark.jpg",
  "/static/images/galapagos_shark.jpg",
  "/static/images/giant_phantom_jellyfish.png",
  "/static/images/goblin_shark.jpg",
  "/static/images/great_hammerhead_shark.png",
  "/static/images/great_lanternshark.jpg",
    "/static/images/greenland_shark.jpg",
  "/static/images/grey_reef_shark.png",
  "/static/images/gulper_shark.jpg",
  "/static/images/horn_shark.png",
  "/static/images/indonesian_sea_nettle.jpg",
  "/static/images/japanese_sea_nettle.jpg",
  "/static/images/jellyfish_icon.png",
  "/static/images/kitefin_shark.png",
  "/static/images/lagoon_jellyfish.jpg",
  "/static/images/lemon_shark.jpg",
  "/static/images/leopard_shark.png",
  "/static/images/megamouth_shark.jpg",
  "/static/images/moon_jellyfish.jpg",
  "/static/images/nurse_shark.png",
  "/static/images/oceanic_whitetip_shark.png",
  "/static/images/pacific_sharpnose_shark.jpg",
  "/static/images/pacific_sleeper_shark.png",
  "/static/images/porbeagle_shark.png",
  "/static/images/pygmy_shark.jpg",
  "/static/images/pyjama_shark.jpg",
  "/static/images/salmon_shark.jpg",
  "/static/images/sand_tiger_shark.jpg",
  "/static/images/scalloped_hammerhead_shark.jpg",
  "/static/images/shark_icon.png",
  "/static/images/sharpnose_sevengill_shark.png",
  "/static/images/sharptooth_lemon_shark.png",
  "/static/images/shortfin_mako_shark.jpg",
  "/static/images/silky_shark.png",
    "/static/images/silvertip_shark.jpg",
  "/static/images/smooth_hammerhead_shark.png",
  "/static/images/smoothhound.png",
  "/static/images/spinner_shark.png",
  "/static/images/spiny_dogfish.jpg",
  "/static/images/spotted_wobbegong.png",
  "/static/images/tawny_nurse_shark.jpg",
  "/static/images/thresher_shark.jpg",
  "/static/images/tiger_shark.jpg",
  "/static/images/whale_shark.jpg",
  "/static/images/white_shark.jpg",
  "/static/images/whitespotted_bamboo_shark.png",
  "/static/images/zebra_shark.jpg",
  "/static/images/logo.png",
  "/static/images/favicon.png",
  "/static/icons/icon-128x128.png",
  "/static/icons/icon-192x192.png",
  "/static/icons/icon-384x384.png",
  "/static/icons/icon-512x512.png",
];

const CATALOGUE_ASSETS = "catalogue-assets-v5";

self.addEventListener("install", (installEvt) => {
  installEvt.waitUntil(
    caches.open(CATALOGUE_ASSETS).then(async (cache) => {
      for (const asset of assets) {
        try {
          await cache.add(asset);
        } catch (err) {
          console.error("FAILED TO CACHE:", asset);
        }
      }
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (evt) {
  evt.waitUntil(
    caches
      .keys()
      .then((keyList) => {
        return Promise.all(
          keyList.map((key) => {
            if (key !== CATALOGUE_ASSETS) {
              console.log("Removed old cache:", key);
              return caches.delete(key);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", function (evt) {
  evt.respondWith(
    fetch(evt.request).catch(() => {
      return caches.open(CATALOGUE_ASSETS).then((cache) => {
        return cache.match(evt.request);
      });
    })
  );
});
