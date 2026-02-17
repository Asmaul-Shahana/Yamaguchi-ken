import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import {
  FaMapMarkerAlt,
  FaUtensils,
  FaLandmark,
  FaCalendarAlt,
  FaInfoCircle,
} from "react-icons/fa";

// Fix for Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const tokyo = { lat: 35.6895, lon: 139.6917, label: "とうきょう（東京）" };
const shinYamaguchi = {
  lat: 34.09306,
  lon: 131.39716,
  label: "しんやまぐち（新山口）",
};
const railDistanceKm = 1027; // JR / Wikipedia

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatTimeFromHours(hours) {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}時間 ${m}分`;
}

export default function App() {
  const straightKm = haversineKm(
    tokyo.lat,
    tokyo.lon,
    shinYamaguchi.lat,
    shinYamaguchi.lon,
  );
  const fastestTime = railDistanceKm / 250; // Nozomi-ish
  const typicalTime = railDistanceKm / 200;

  const famousPlaces = [
    {
      img: "/background.webp",
      title: "やまぐちけん（山口県）",
      desc: "",
    },
    {
      img: "/1.jpg",
      title: "きんたいきょう（錦帯橋）",
      desc: "きんたいきょう は、いわくに で いちばん ゆうめいな ばし です。なんびゃくねん も まえ から、たくさん の ひと に すばらしい と おもわれて います。",
    },
    {
      img: "/33.jpg",
      title: "もとのすみ じんじゃ（元乃隅神社）",
      desc: "もとのすみ じんじゃ は、やまぐちけん の きた に あります。にほんかい の ちかく に ある じんじゃ です。",
    },
    {
      img: "/3.jpg",
      title: "あきよしだい・あきよしどう（秋吉台・秋芳洞）",
      desc: "あきよしだい は、にほん で いちばん カルスト が おおい だいち です。あきよしどう は、とても おおきくて ながい どうくつ です。",
    },
    {
      img: "/4.jpeg",
      title: "いわくにじょう（岩国城）",
      desc: "いわくにじょう は、1608ねん に つくられました。えどじだい の はじめ に できました。",
    },
    {
      img: "/5.jpg",
      title: "るりこうじ（瑠璃光寺）",
      desc: "るりこうじ は、おてら です。ごじゅうの とう が あり、にほん の たいせつな たから です。",
    },
  ];

  const famousFood = [
    {
      img: "/iwakuni sushi.jpg",
      title: "いわくにずし",
      desc: "いわくにずし は、おしずし です。ケーキ みたい に みえる ずし です。なんまい も かさねて つくります。",
    },
    {
      img: "/Kawara soba.jpg",
      title: "かわらそば（瓦そば）",
      desc: "かわらそば は、ちゃそば です。あつい かわら の うえ に のせて たべます。",
    },
    {
      img: "/puffer.webp",
      title: "ふぐ（河豚）",
      desc: "しものせき し は、ふぐ りょうり で ゆうめい な まち です。やまぐちけん に あります。",
    },
    {
      img: "/Musashi.jpg",
      title: "むさし",
      desc: "しょくじどころ むさし は、ゆうめい な ソフトクリーム の みせ です。100 いじょう の あじ が あります。",
    },
  ];

  const festivals = [
    {
      img: "/kintaikyo.jpg",
      title: "きんたいきょうまつり（岩国）",
      date: "4がつ29にち",
      desc: "やまぐちけん いわくに で ひらかれます。えどじだい の だいみょう ぎょうれつ を みる こと が できます。",
    },
    {
      img: "/gion.jpg",
      title: "やまぐち ぎおんまつり",
      date: "7がつ20〜27にち",
      desc: "600ねん いじょう の れきし が ある まつり です。",
    },
    {
      img: "/shimonseki.jfif",
      title: "しものせき かいきょう まつり",
      date: "5がつ2〜4にち",
      desc: "かんもん かいきょう で あった れきし の できごと を もと に した まつり です。",
    },
  ];

  const uniqueProducts = [
    {
      img: "/hagiware.jfif",
      title: "はぎやき（萩焼）",
    },
    {
      img: "/ouchi.jpg",
      title: "おおうちぬり（大内塗）",
    },
    {
      img: "/akamasuzuri.jpg",
      title: "あかますずり（赤間硯）",
    },
  ];

  /* simple carousel component */
  const Carousel = ({ items = [] }) => {
    const [index, setIndex] = useState(0);

    if (!items.length) return null;
    const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
    const next = () => setIndex((i) => (i + 1) % items.length);

    return (
      <div className="carousel">
        <div className="carousel-window carousel-split">
          <div className="carousel-left">
            <img
              src={items[index].img}
              alt={items[index].title}
              className="carousel-image"
            />
          </div>
          <div className="carousel-right">
            <div className="carousel-title">{items[index].title}</div>
            <div className="carousel-desc">{items[index].desc}</div>
          </div>
        </div>

        <div className="carousel-controls">
          <button className="carousel-btn" onClick={prev} aria-label="まえ">
            ‹
          </button>
          <div className="dots">
            {items.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`スライド ${i + 1}`}
              />
            ))}
          </div>
          <button className="carousel-btn" onClick={next} aria-label="つぎ">
            ›
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="page-root">
      <nav className="site-nav">
        <div className="nav-inner">
          <div className="logo">やまぐちけん</div>
          <div className="nav-links">
            <a href="#places">ばしょ</a>
            <a href="#food">たべもの</a>
            <a href="#festivals">まつり</a>
            <a href="#products">せいひん</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-inner">
          <div className="title-block">
            <h1>やまぐちけん（山口県）</h1>
            <p className="subtitle">
              ほんしゅう の さいはし — うみと ぶんか、しぜん の まち
            </p>

            <div className="stats">
              <div className="stat-card">
                <FaMapMarkerAlt className="stat-icon" />
                <div>
                  <div className="stat-label">
                    とうきょう から の ちょっけい きょり
                  </div>
                  <div className="stat-value">{straightKm.toFixed(0)} km</div>
                </div>
              </div>

              <div className="stat-card">
                <FaCalendarAlt className="stat-icon" />
                <div>
                  <div className="stat-label">
                    とうきょう → しんやまぐち てつどう きょり
                  </div>
                  <div className="stat-value">{railDistanceKm} キロ</div>
                </div>
              </div>

              <div className="stat-card highlight">
                <FaInfoCircle className="stat-icon" />
                <div>
                  <div className="stat-label">
                    しんかんせん の よさん じかん
                  </div>
                  <div className="stat-value">
                    さいはや {formatTimeFromHours(fastestTime)} — ふつう だと{" "}
                    {formatTimeFromHours(typicalTime)}
                  </div>
                </div>
              </div>
            </div>

            <a
              className="cta"
              href="https://ja.wikipedia.org/wiki/%E5%B1%B1%E5%8F%A3%E7%9C%8C"
              target="_blank"
              rel="noreferrer"
            >
              ウィキペディアで もっとみる
            </a>
          </div>

          <div className="map-block">
            <div className="static-map">
              <img
                src="/Japan_Yamaguchi_large.jpg"
                alt="やまぐちけん の ちず"
                className="yamaguchi-map-image"
              />
              <div className="map-legend">やまぐちけん の いち</div>
            </div>

            <div className="interactive-map">
              <MapContainer
                className="map"
                center={[shinYamaguchi.lat, shinYamaguchi.lon]}
                zoom={7}
                scrollWheelZoom={false}
              >
                <TileLayer
                  attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker position={[shinYamaguchi.lat, shinYamaguchi.lon]}>
                  <Popup>しんやまぐち（新山口） — やまぐち への げーとう</Popup>
                </Marker>

                <Marker position={[tokyo.lat, tokyo.lon]}>
                  <Popup>とうきょう（東京）</Popup>
                </Marker>

                <Polyline
                  positions={[
                    [tokyo.lat, tokyo.lon],
                    [shinYamaguchi.lat, shinYamaguchi.lon],
                  ]}
                  pathOptions={{ color: "#ff7aa2" }}
                />
              </MapContainer>

              <div className="map-legend">しんかんせん ルート（めやす）</div>
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        <section id="places" className="section places-section">
          <h2>ゆうめいな ばしょ</h2>
          <Carousel items={famousPlaces} />
        </section>

        <section id="food" className="section food-section">
          <h2>ゆうめいな たべもの</h2>
          <div className="food-grid">
            {famousFood.map((f) => (
              <div className="food-card split-card" key={f.title}>
                <div className="card-photo">
                  <img src={f.img} alt={f.title} />
                </div>
                <div className="card-body">
                  <strong>{f.title}</strong>
                  <div className="muted">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="festivals" className="section festival-section">
          <h2>まつり・ぶんか</h2>
          <div className="festival-grid">
            {festivals.map((ev) => (
              <div className="festival-card split-card" key={ev.title}>
                <div className="card-photo">
                  <img src={ev.img} alt={ev.title} />
                </div>
                <div className="card-body">
                  <strong>{ev.title}</strong>
                  <div className="muted">{ev.date}</div>
                  <div className="muted small">{ev.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="products" className="section products-section">
          <h2>とくべつな せいひん</h2>
          <div className="products-grid">
            {uniqueProducts.map((product) => (
              <div className="product-card split-card" key={product.title}>
                <div className="card-photo">
                  <img src={product.img} alt={product.title} />
                </div>
                <div className="card-body">
                  <strong>{product.title}</strong>
                  <div className="muted">{product.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
