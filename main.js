// ==UserScript==
// @name         GLOBAL TRAFFIC (Fukuoka, Haneda)
// @namespace    http://tampermonkey.net/
// @version      2026-07-06-fixed
// @description  GeoFS Global Traffic - 福岡空港 + 羽田空港対応版
// @author       Chi_FUK77W
// @match        https://geo-fs.com/geofs.php*
// @match        https://*.geo-fs.com/geofs.php*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=geo-fs.com
// @grant        none
// ==/UserScript==

fetch('https://raw.githubusercontent.com/drew-crypto/GeoFS-Global-Traffic/refs/heads/main/Source%20code')
  .then(response => response.text())
  .then(code => {
    // 福岡空港（RJFF）＋羽田空港（RJTT）の機体のみ
    const customPlanes = `const planes = [
{
    name: "RJFF ANA 777-1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 33.59602, visualLon: 130.44855,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF ANA 777-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 33.59915, visualLon: 130.44641,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF JAL A350",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-38@main/models/Japan%20Airlines%20A350.glb",
    visualLat: 33.59857, visualLon: 130.44675,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF Jetstar 1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-34@main/models/Jetstar%20A320.glb",
    visualLat: 33.60021, visualLon: 130.44531,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF Jetstar 2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-34@main/models/Jetstar%20A320.glb",
    visualLat: 33.58823, visualLon: 130.45266,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF ANA A320-1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 33.60054, visualLon: 130.44508,
    alt: 0, visualAlt: 0,
    heading: 330, scale: 1
},
{
    name: "RJFF ANA A320-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 33.60091, visualLon: 130.44489,
    alt: 0, visualAlt: 0,
    heading: 330, scale: 1
},
{
    name: "RJFF ANA A320-3",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 33.59478, visualLon: 130.44904,
    alt: 0, visualAlt: 0,
    heading: 330, scale: 1
},
{
    name: "RJFF Jetstar 3",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-34@main/models/Jetstar%20A320.glb",
    visualLat: 33.60114, visualLon: 130.44450,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF Jetstar 4",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-34@main/models/Jetstar%20A320.glb",
    visualLat: 33.58892, visualLon: 130.45218,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF Jetstar 5",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-34@main/models/Jetstar%20A320.glb",
    visualLat: 33.58923, visualLon: 130.45199,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJFF THAI 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-12@main/models/Thai%20777.glb",
    visualLat: 33.58959, visualLon: 130.44221,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF AirAsia 1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-3@main/models/Air%20Asia%20A320.glb",
    visualLat: 33.58733, visualLon: 130.44400,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF Cathay Pacific A321",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-40@main/models/Cathay%20Pacific%20A321.glb",
    visualLat: 33.587591, visualLon: 130.44357,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF AirAsia 2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-3@main/models/Air%20Asia%20A320.glb",
    visualLat: 33.58369, visualLon: 130.44625,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF Korean Air 787",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-9@main/models/Korean%20Air%20787.glb",
    visualLat: 33.58486, visualLon: 130.44545,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF Eva Air 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/Eva%20Air%20777.glb",
    visualLat: 33.58560, visualLon: 130.44494,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF Jeju Air 737",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-40@main/models/Jeju%20B737.glb",
    visualLat: 33.58828, visualLon: 130.44307,
    alt: -2.4, visualAlt: -2.4,
    heading: 150, scale: 1
},
{
    name: "RJFF Vietjet 1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-40@main/models/Vietjet%20A321.glb",
    visualLat: 33.58876, visualLon: 130.44307,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF Vietjet 2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-40@main/models/Vietjet%20A321.glb",
    visualLat: 33.58804, visualLon: 130.44355,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJFF Asiana A330",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-25@main/models/Asiana%20A330.glb",
    visualLat: 33.58680, visualLon: 130.44412,
    alt: 0, visualAlt: 0,
    heading: 150, scale: 1
},
{
    name: "RJTT United 777-1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-25@main/models/United%20B777.glb",
    visualLat: 35.54459, visualLon: 139.77074,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ANA 777-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 35.54637, visualLon: 139.76947,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ANA 777-3",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 35.54279, visualLon: 139.77508,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT Lufthansa 747-1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-38@main/models/Lufthansa%20B747.glb",
    visualLat: 35.54313, visualLon: 139.77579,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT ANA A320-1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 35.54928, visualLon: 139.7925,
    alt: -1.4, visualAlt: -1.4,
    heading: 55, scale: 1
},
{
    name: "RJTT ANA A320-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 35.54985, visualLon: 139.7905,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ANA 777-5",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 35.55148, visualLon: 139.7893,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ANA 777-6",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 35.55201, visualLon: 139.7889,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ANA A320-3",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 35.55313, visualLon: 139.7881,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ANA 777-7",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 35.554811, visualLon: 139.788785,
    alt: -1.4, visualAlt: -1.4,
    heading: 240, scale: 1
},
{
    name: "RJTT Thai 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-12@main/models/Thai%20777.glb",
    visualLat: 35.54822, visualLon: 139.76678,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT Singapore A350-1",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/Singapore%20A350.glb",
    visualLat: 35.54252, visualLon: 139.77185,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT Cathay 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-18@main/models/Cathay%20Pacific%20777.glb",
    visualLat: 35.54790, visualLon: 139.76609,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT Lufthansa 747-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-38@main/models/Lufthansa%20B747.glb",
    visualLat: 35.54332, visualLon: 139.77155,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT Korean Air 787",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-9@main/models/Korean%20Air%20787.glb",
    visualLat: 35.54693, visualLon: 139.76908,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT China Southern A330",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-27@main/models/China%20Southern%20A330.glb",
    visualLat: 35.54518, visualLon: 139.77347,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJTT American 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-31@main/models/American%20777.glb",
    visualLat: 35.54761, visualLon: 139.76536,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT United 777-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-25@main/models/United%20B777.glb",
    visualLat: 35.54892, visualLon: 139.76837,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT United 777-3",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-25@main/models/United%20B777.glb",
    visualLat: 35.54928, visualLon: 139.76909,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT United 777-4",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-25@main/models/United%20B777.glb",
    visualLat: 35.54964, visualLon: 139.76976,
    alt: -1.4, visualAlt: -1.4,
    heading: 60, scale: 1
},
{
    name: "RJTT ANA A320-4",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 35.54552, visualLon: 139.77413,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ANA 777-8",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 35.54402, visualLon: 139.77112,
    alt: -1.4, visualAlt: -1.4,
    heading: 150, scale: 1
},
{
    name: "RJTT ITA Airways A330",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-18@main/models/ITA%20Airways%20A330.glb",
    visualLat: 35.54846, visualLon: 139.77081,
    alt: 0, visualAlt: 0,
    heading: 240, scale: 1
},
{
    name: "RJTT United 777-5",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-25@main/models/United%20B777.glb",
    visualLat: 35.55004, visualLon: 139.77048,
    alt: 0, visualAlt: 0,
    heading: 60, scale: 1
},
{
    name: "RJTT Eva Air 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/Eva%20Air%20777.glb",
    visualLat: 35.54749, visualLon: 139.76867,
    alt: 0, visualAlt: 0,
    heading: 150, scale: 1
},
{
    name: "RJTT China Eastern 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-28@main/models/China%20Eastern%20B777.glb",
    visualLat: 35.54673, visualLon: 139.77295,
    alt: 0, visualAlt: 0,
    heading: 150, scale: 1
},
{
    name: "RJTT Air China 787",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-36@main/models/Air%20China%20787.glb",
    visualLat: 35.54703, visualLon: 139.77232,
    alt: 0, visualAlt: 0,
    heading: 330, scale: 1
},
{
    name: "RJTT Air France 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-36@main/models/Air%20France%20777.glb",
    visualLat: 35.54659, visualLon: 139.77268,
    alt: 0, visualAlt: 0,
    heading: 330, scale: 1
},
{
    name: "RJTT JAL A350",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-38@main/models/Japan%20Airlines%20A350.glb",
    visualLat: 35.54179, visualLon: 139.78745,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJTT Cathay 777-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-18@main/models/Cathay%20Pacific%20777.glb",
    visualLat: 35.54066, visualLon: 139.78818,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJTT ANA A320-5",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-39@main/models/ANA%20A320.glb",
    visualLat: 35.53677, visualLon: 139.79097,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJTT Singapore A350-2",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/Singapore%20A350.glb",
    visualLat: 35.53569, visualLon: 139.79179,
    alt: -1.4, visualAlt: -1.4,
    heading: 330, scale: 1
},
{
    name: "RJTT Emirates 777",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-36@main/models/Emirates%20777.glb",
    visualLat: 35.55058, visualLon: 139.75528,
    alt: -1.4, visualAlt: -1.4,
    heading: 120, scale: 1
},
{
    name: "RJTT ANA 777-9",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-35@main/models/ANA%20777.glb",
    visualLat: 35.55246, visualLon: 139.75776,
    alt: -1.4, visualAlt: -1.4,
    heading: 215, scale: 1
},
{
    name: "RJTT Qantas A330",
    model: "https://cdn.jsdelivr.net/gh/drew-crypto/Geofs-3D-models-36@main/models/Qantas%20A330.glb",
    visualLat: 35.54881, visualLon: 139.77139,
    alt: 0, visualAlt: 0,
    heading: 240, scale: 1
}
];`;

    // 元のplanes配列を置き換え
    code = code.replace(/const planes = \[[\s\S]*?\];/, customPlanes);

    let script = document.createElement('script');
    script.textContent = code;
    document.head.appendChild(script);
    console.log('Global Traffic Mod (福岡空港 + 羽田空港) loaded!');
  })
  .catch(error => console.error('Failed to load the mod:', error));
