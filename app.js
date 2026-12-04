// app.js: ilanlar.json dosyasını okur, süzgeç uygular ve başvuracaklarım listesini yönetir.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const KAYIT_ANAHTARI = "webtek_basvuracaklarim_v1";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let basvuracaklarimIdleri = kayitlariOku();

function kayitlariOku() {
  try {
    const ham = localStorage.getItem(KAYIT_ANAHTARI);
    if (!ham) return [];
    const dizi = JSON.parse(ham);
    return Array.isArray(dizi) ? dizi.map(String) : [];
  } catch {
    return [];
  }
}

function kayitlariYaz() {
  try {
    localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(basvuracaklarimIdleri));
  } catch {
    // Depolama erişimi kısıtlıysa sessizce geç
  }
}

function basvuracaklarimaEkleCikar(ilanId) {
  const idStr = String(ilanId);
  if (basvuracaklarimIdleri.includes(idStr)) {
    basvuracaklarimIdleri = basvuracaklarimIdleri.filter((kayitId) => kayitId !== idStr);
  } else {
    basvuracaklarimIdleri.push(idStr);
  }
  kayitlariYaz();
  basvuracaklarimiCiz();
  ilanlariSuz();
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const ekleDugme = document.createElement("button");
  ekleDugme.type = "button";
  const eklendiMi = basvuracaklarimIdleri.includes(String(ilan.id));
  ekleDugme.textContent = eklendiMi ? "Başvuracaklarımdan çıkar" : "Başvuracaklarıma ekle";
  ekleDugme.setAttribute("aria-pressed", String(eklendiMi));
  ekleDugme.addEventListener("click", () => basvuracaklarimaEkleCikar(ilan.id));

  li.append(baslik, firma, bilgi, aciklama, ekleDugme);
  return li;
}

function basvuracaklarimiCiz() {
  const listeElemani = $("#basvuracaklarim");
  const durumElemani = $("#basvuracaklarim-durum");
  if (!listeElemani || !durumElemani) return;

  const secilenIlanlar = ilanlar.filter((ilan) =>
    basvuracaklarimIdleri.includes(String(ilan.id))
  );

  if (secilenIlanlar.length === 0) {
    listeElemani.replaceChildren();
    durumElemani.textContent = "Henüz ilan eklenmedi.";
    return;
  }

  durumElemani.textContent = `${secilenIlanlar.length} ilan seçildi`;

  const satirlar = secilenIlanlar.map((ilan) => {
    const li = document.createElement("li");
    li.className = "basvuracak-ogesi";

    const metin = document.createElement("span");
    metin.textContent = `${ilan.pozisyon} — ${ilan.firma} (${ilan.sehir})`;

    const kaldirDugme = document.createElement("button");
    kaldirDugme.type = "button";
    kaldirDugme.textContent = "Kaldır";
    kaldirDugme.addEventListener("click", () => basvuracaklarimaEkleCikar(ilan.id));

    li.append(metin, kaldirDugme);
    return li;
  });

  listeElemani.replaceChildren(...satirlar);
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function ilanlariSuz() {
  const secilenAlan = $("#alan")?.value ?? "";
  const aranan = ($("#arama")?.value ?? "").trim().toLocaleLowerCase("tr");

  const suzulmus = ilanlar.filter((ilan) => {
    const alanUygun = !secilenAlan || ilan.alan === secilenAlan;
    const metinUygun =
      !aranan ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);

    return alanUygun && metinUygun;
  });

  ciz(suzulmus);
}

$("#alan")?.addEventListener("change", ilanlariSuz);
$("#arama")?.addEventListener("input", ilanlariSuz);

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    ilanlar = await yanit.json();

    basvuracaklarimiCiz();
    ilanlariSuz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();