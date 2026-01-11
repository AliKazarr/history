import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedEmpire: null,
  list: [
    {
      id: 1,
      name: "Roma İmparatorluğu",
      era: "MÖ 27 - MS 476",
      color: "#8B0000",
      description:
        "Avrupa hukukunun, mimarisinin ve yönetim anlayışının temellerini atan bu imparatorluğun Akdeniz’i saran gücünü ve kalıcı etkisini keşfedin.",
      heroImage:
        "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1996",
    },
    {
      id: 2,
      name: "Osmanlı İmparatorluğu",
      era: "1299 - 1922",
      color: "#1A472A",
      description:
        "Üç kıtaya yayılan bu büyük devletin hoşgörü anlayışını, askeri gücünü ve yüzyıllar süren hakimiyetini keşfedin.",
      heroImage:
        "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1996",
    },
    {
      id: 3,
      name: "Pers (Ahameniş) İmparatorluğu",
      era: "MÖ 550 - MÖ 330",
      color: "#C19A6B",
      description:
        "Tarihin ilk süper gücü sayılan bu imparatorluğun gelişmiş yönetim sistemini ve kültürel mirasını keşfedin.",
    },
    {
      id: 4,
      name: "Makedonya (Büyük İskender) İmparatorluğu",
      era: "MÖ 336 - MÖ 323",
      color: "#4B0082",
      description:
        "Doğudan batıya uzanan fetihlerle dünyayı değiştiren bu kısa ömürlü ama etkili imparatorluğu keşfedin.",
    },
    {
      id: 5,
      name: "Moğol İmparatorluğu",
      era: "1206 - 1368",
      color: "#A9A9A9",
      description:
        "Atlı ordularıyla tarihin en geniş kara imparatorluğunu kuran bu gücün askeri dehasını keşfedin.",
    },
    {
      id: 6,
      name: "Britanya İmparatorluğu",
      era: "1583 - 1997",
      color: "#00247D",
      description:
        "‘Üzerinde güneş batmayan imparatorluk’ olarak bilinen bu küresel gücün sömürge mirasını keşfedin.",
    },
    {
      id: 7,
      name: "Bizans İmparatorluğu",
      era: "330 - 1453",
      color: "#800020",
      description:
        "Roma mirasını Orta Çağ’a taşıyan bu imparatorluğun dini, sanatsal ve siyasi etkilerini keşfedin.",
    },
    {
      id: 8,
      name: "Emevi Halifeliği",
      era: "661 - 750",
      color: "#006400",
      description:
        "İslam’ı üç kıtaya yayan bu hanedanın hızlı fetihlerini ve idari yapısını keşfedin.",
    },
    {
      id: 9,
      name: "Abbasi Halifeliği",
      era: "750 - 1258",
      color: "#000000",
      description:
        "Bilim, felsefe ve kültürde altın çağ yaşatan bu büyük medeniyetin entelektüel mirasını keşfedin.",
    },
    {
      id: 10,
      name: "Kutsal Roma Cermen İmparatorluğu",
      era: "962 - 1806",
      color: "#DAA520",
      description:
        "Orta Çağ Avrupa’sının siyasi yapısını şekillendiren bu karmaşık imparatorluğu keşfedin.",
    },
    {
      id: 11,
      name: "Han Hanedanı",
      era: "MÖ 206 - MS 220",
      color: "#B22222",
      description:
        "Çin uygarlığının temellerini atan bu hanedanın devlet sistemi ve kültürel etkisini keşfedin.",
    },
    {
      id: 12,
      name: "Çin Tang Hanedanı",
      era: "618 - 907",
      color: "#FF4500",
      description:
        "Sanat, edebiyat ve ticarette zirveye ulaşan bu hanedanın Çin tarihindeki altın çağını keşfedin.",
    },
    {
      id: 13,
      name: "Selçuklu İmparatorluğu",
      era: "1037 - 1194",
      color: "#4682B4",
      description:
        "Türk-İslam dünyasının siyasi ve kültürel temellerini atan bu büyük gücü keşfedin.",
    },
    {
      id: 14,
      name: "Timur İmparatorluğu",
      era: "1370 - 1507",
      color: "#2F4F4F",
      description:
        "Askeri gücü ve sanat hamiliğiyle öne çıkan bu Orta Asya imparatorluğunu keşfedin.",
    },
    {
      id: 15,
      name: "Babür İmparatorluğu",
      era: "1526 - 1857",
      color: "#8B4513",
      description:
        "Hint alt kıtasında mimari ve kültürel izler bırakan bu güçlü hanedanı keşfedin.",
    },
    {
      id: 16,
      name: "Fransız Sömürge İmparatorluğu",
      era: "1534 - 1980",
      color: "#0055A4",
      description:
        "Afrika’dan Asya’ya uzanan bu imparatorluğun küresel etkilerini keşfedin.",
    },
    {
      id: 17,
      name: "İnka İmparatorluğu",
      era: "1438 - 1533",
      color: "#DA70D6",
      description:
        "Amerika kıtasının en gelişmiş medeniyetlerinden biri olan bu imparatorluğu keşfedin.",
    },
  ],
  emperors: [
    {
      id: 1,
      empireId: 1,
      name: "Julius Caesar",
      title: "Roma Diktatörü",
      bio: "Roma Cumhuriyeti’nin imparatorluğa dönüşmesinde en kritik rolü oynayan askeri ve siyasi lider.",
      color: "#8B0000",
      symbol: "SPQR",
      coordinates: [41.8902, 12.4922],
    },
    {
      id: 2,
      empireId: 2,
      name: "Fatih Sultan Mehmed",
      title: "Osmanlı Padişahı",
      bio: "İstanbul’u fethederek Orta Çağ’ı kapatıp Yeni Çağ’ı başlatan entelektüel ve askeri deha.",
      color: "#1A472A",
      symbol: "☪",
      coordinates: [41.0082, 28.9784],
    },
    {
      id: 3,
      empireId: 3,
      name: "Büyük Kiros",
      title: "Pers Şahı",
      bio: "Ahameniş İmparatorluğu’nu kurarak tarihin ilk çok uluslu imparatorluğunu inşa etti.",
      color: "#C19A6B",
      symbol: "𐎧",
      coordinates: [29.935, 52.891],
    },
    {
      id: 4,
      empireId: 4,
      name: "Büyük İskender",
      title: "Makedonya Kralı",
      bio: "Kısa ömründe Avrupa’dan Hindistan’a uzanan eşi benzeri görülmemiş fetihler gerçekleştirdi.",
      color: "#4B0082",
      symbol: "⚔️",
      coordinates: [40.6401, 22.9444],
    },
    {
      id: 5,
      empireId: 5,
      name: "Cengiz Han",
      title: "Moğol Kağanı",
      bio: "Disiplinli ordularıyla tarihin en geniş kara imparatorluğunu kurdu.",
      color: "#A9A9A9",
      symbol: "🐎",
      coordinates: [47.9212, 106.9186],
    },
    {
      id: 6,
      empireId: 6,
      name: "Kraliçe Victoria",
      title: "Britanya Kraliçesi",
      bio: "Britanya İmparatorluğu’nun küresel gücünün zirveye ulaştığı döneme adını verdi.",
      color: "#00247D",
      symbol: "👑",
      coordinates: [51.5074, -0.1278],
    },
    {
      id: 7,
      empireId: 7,
      name: "I. Konstantin",
      title: "Bizans İmparatoru",
      bio: "Konstantinopolis’i kurarak Roma mirasını Doğu’ya taşıdı.",
      color: "#800020",
      symbol: "✝️",
      coordinates: [41.0082, 28.9784],
    },
    {
      id: 8,
      empireId: 8,
      name: "Muaviye bin Ebu Süfyan",
      title: "Emevi Halifesi",
      bio: "Emevi Hanedanı’nı kurarak İslam dünyasında hanedan dönemini başlattı.",
      color: "#006400",
      symbol: "☪",
      coordinates: [33.5147, 36.2777],
    },
    {
      id: 9,
      empireId: 9,
      name: "Harun Reşid",
      title: "Abbasi Halifesi",
      bio: "Abbasi Halifeliği’nin bilim, sanat ve kültürde altın çağını yaşattı.",
      color: "#000000",
      symbol: "📚",
      coordinates: [33.3152, 44.3661],
    },
    {
      id: 10,
      empireId: 10,
      name: "Otto I",
      title: "Kutsal Roma Cermen İmparatoru",
      bio: "Kutsal Roma Cermen İmparatorluğu’nu kurarak Orta Çağ Avrupa’sını şekillendirdi.",
      color: "#DAA520",
      symbol: "🛡️",
      coordinates: [50.1109, 8.6821],
    },
    {
      id: 11,
      empireId: 11,
      name: "Han Wudi",
      title: "Han İmparatoru",
      bio: "Han Hanedanı’nı askeri ve kültürel açıdan Çin’in en güçlü dönemine taşıdı.",
      color: "#B22222",
      symbol: "🐉",
      coordinates: [34.3416, 108.9398],
    },
    {
      id: 12,
      empireId: 12,
      name: "Tang Taizong",
      title: "Tang İmparatoru",
      bio: "Tang Hanedanı’nın siyasi istikrar ve kültürel yükselişini sağladı.",
      color: "#FF4500",
      symbol: "🏯",
      coordinates: [34.3416, 108.9398],
    },
    {
      id: 13,
      empireId: 13,
      name: "Tuğrul Bey",
      title: "Büyük Selçuklu Sultanı",
      bio: "Selçuklu Devleti’ni kurarak Türk-İslam dünyasının liderliğini üstlendi.",
      color: "#4682B4",
      symbol: "☀️",
      coordinates: [35.6892, 51.389],
    },
    {
      id: 14,
      empireId: 14,
      name: "Timur",
      title: "Timur İmparatoru",
      bio: "Orta Asya’dan Anadolu’ya uzanan seferleriyle büyük bir askeri güç kurdu.",
      color: "#2F4F4F",
      symbol: "🔥",
      coordinates: [39.6542, 66.9597],
    },
    {
      id: 15,
      empireId: 15,
      name: "Babür Şah",
      title: "Babür İmparatoru",
      bio: "Babür İmparatorluğu’nu kurarak Hindistan’da Türk-Moğol egemenliğini başlattı.",
      color: "#8B4513",
      symbol: "🕌",
      coordinates: [28.6139, 77.209],
    },
    {
      id: 16,
      empireId: 17,
      name: "Pachacuti",
      title: "İnka İmparatoru",
      bio: "İnka Devleti’ni bölgesel bir krallıktan büyük bir imparatorluğa dönüştürdü.",
      color: "#DA70D6",
      symbol: "🌄",
      coordinates: [-13.5319, -71.9675],
    },
  ],
};

export const empireSlice = createSlice({
  name: "empires",
  initialState,
  reducers: {
    selectEmpire: (state, action) => {
      state.selectedEmpire = action.payload;
    },
  },
});

export const { selectEmpire } = empireSlice.actions;
export default empireSlice.reducer;
