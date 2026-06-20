'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "af98e5d3b5f943ffddc9f638de4e5846",
"assets/AssetManifest.bin.json": "ea2e300272b380c7d187efe06d838317",
"assets/assets/images/brazil_player.svg": "a2f87ac10c8f482177472717fb56a765",
"assets/assets/images/seven_up_bottle.svg": "1695e45fa2429f01d8006832f7893125",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "63f69edab9a7b34cbce7b83c3c81d799",
"assets/NOTICES": "335f0055874415f46eb1c0221523218c",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/kids_core/assets/audio/music/defeat.wav": "f8267bc8562d08674df55fe6d659fa13",
"assets/packages/kids_core/assets/audio/music/game_bg_1.wav": "f8267bc8562d08674df55fe6d659fa13",
"assets/packages/kids_core/assets/audio/music/game_bg_2.wav": "f8267bc8562d08674df55fe6d659fa13",
"assets/packages/kids_core/assets/audio/music/game_bg_3.wav": "f8267bc8562d08674df55fe6d659fa13",
"assets/packages/kids_core/assets/audio/music/main_menu.wav": "f8267bc8562d08674df55fe6d659fa13",
"assets/packages/kids_core/assets/audio/music/victory.wav": "f8267bc8562d08674df55fe6d659fa13",
"assets/packages/kids_core/assets/audio/sfx/coin.wav": "5099fef2018a15d356f831cae8dc6846",
"assets/packages/kids_core/assets/audio/sfx/correct.wav": "483b452eb6a2970f2e216d77f830c284",
"assets/packages/kids_core/assets/audio/sfx/countdown.wav": "66d52508f7efa5b68a1547b8e8b3227b",
"assets/packages/kids_core/assets/audio/sfx/error.wav": "c473f5918d3666e9db786cea45a63d94",
"assets/packages/kids_core/assets/audio/sfx/flip.wav": "65d47a7ed0029cc261a0e429be1930f0",
"assets/packages/kids_core/assets/audio/sfx/game_over.wav": "795efbcb74be9e76ed1aa52488cc3f89",
"assets/packages/kids_core/assets/audio/sfx/hint.wav": "77661902ae413f597e5b99a4c08e7b7a",
"assets/packages/kids_core/assets/audio/sfx/level_up.wav": "77d565816e8aafe0acfab4f6ebe11deb",
"assets/packages/kids_core/assets/audio/sfx/pop.wav": "1ba6d22b2439fdd73a6e9edd71c18fc7",
"assets/packages/kids_core/assets/audio/sfx/sparkle.wav": "6bfce03ffd28a27d6aea2f99e75a925a",
"assets/packages/kids_core/assets/audio/sfx/success.wav": "1e086718f053ac684cfdfcbc8f674923",
"assets/packages/kids_core/assets/audio/sfx/tap.wav": "67aaea88803bfdfdfc542d72668b46be",
"assets/packages/kids_core/assets/audio/sfx/whoosh.wav": "5463e4c2620c9b988013042460641f9b",
"assets/packages/kids_core/assets/audio/sfx/wrong.wav": "f14154dd56f460846335e9e157d8efe1",
"assets/packages/kids_core/assets/images/achievement_badges.png": "bb14d2453391da7d7184aea6a862948b",
"assets/packages/kids_core/assets/images/game_background.png": "df29087bbc9ae91ba2abc764418a62ad",
"assets/packages/kids_core/assets/images/kidos_mascot.png": "6670e9a047b8dca248b8f5dfbb8ce9ae",
"assets/packages/kids_core/assets/images/kidos_zone_logo.png": "2e6a58b8827ed191d6dee600a060bc98",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "feb2f783bb860bba1b0f2f65badce063",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "44d7fe981775996d434af87560d7babd",
"/": "44d7fe981775996d434af87560d7babd",
"main.dart.js": "814f1d0cd042baedac0d8610dc942b59",
"manifest.json": "be34f4719a9bc28bd6026bf489403ae4",
"version.json": "1389baa122d44b1da7d72038921718ce"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
