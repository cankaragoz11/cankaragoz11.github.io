<p align="center">
  <a href="https://cankaragoz11.github.io"><img src="docs/demo.gif" width="100%" alt="Piko the handheld console catches the Pota cartridge, plugs it in, and the project card opens"></a>
</p>

<h1 align="center">Cafu's Room</h1>

<p align="center">
  My portfolio as a little game. Every project is a cartridge in a cartoon treehouse, and Piko, a handheld console with a face, plugs it in and shows you what it does.
</p>

<p align="center">
  <a href="https://cankaragoz11.github.io"><img src="https://img.shields.io/badge/%E2%96%B6%20Play-cankaragoz11.github.io-a9b3f5?style=for-the-badge&labelColor=2b1a10" alt="Play at cankaragoz11.github.io"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/license/cankaragoz11/cankaragoz11.github.io?style=flat-square" alt="MIT license">
  <img src="https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-no%20framework-e34f26?style=flat-square" alt="HTML, CSS and JavaScript, no framework">
  <img src="https://img.shields.io/badge/build%20step-none-2b1a10?style=flat-square" alt="No build step">
  <img src="https://img.shields.io/badge/languages-EN%20%C2%B7%20TR-a9b3f5?style=flat-square" alt="English and Turkish">
</p>

<p align="center"><a href="#-türkçe">🇹🇷 Türkçe aşağıda</a></p>

---

## How to play

1. **Pick** a cartridge: point at it, or use <kbd>←</kbd> <kbd>→</kbd>. Piko looks at it and tells you what it is.
2. **Plug it in** with a click or <kbd>Enter</kbd>. The cartridge flies into Piko's slot, his screen boots, and the project card opens with a screenshot, a description, the hardest problem behind it and links to the live site, the download and the code.
3. **Flip** to the next project with <kbd>‹</kbd> <kbd>›</kbd> or the arrow keys, and **eject** with <kbd>Esc</kbd>.

On a phone, the cartridges sit on a shelf you can swipe; tap one to plug it in. Want to skip the game? **List** in the top bar shows every project on one page.

## What's in the room

| | |
|---|---|
| 🎮 **16 cartridges** | Each project has its own icon, and the starred ones are my favourites: Trim, Köprü, Kadraj and Pota. |
| 🕹️ **The arcade works** | Click the cabinet to play *Cartridge Rain*: catch the falling projects, dodge the bugs, beat your best score. |
| 🌙 **Day and night** | The room opens bright. Click the hanging lamp to switch to night, and the round window to change the weather. |
| 🤖 **Piko** | Blinks, waves hello, follows the cartridge you point at, reacts when you poke him and suggests a project if you go quiet. There is a crown for playing every cartridge. |
| 🎄 **New Year** | From December 15 to January 6 the room gets a tree, coloured lights and presents, and Piko wears a hat. |
| 🔊 **Sound** | Every blip, click and boot jingle is synthesized live with the Web Audio API. There are no audio files, and the mute button remembers your choice. |
| ⭐ **Progress** | The dialog box counts how many cartridges you have played. |
| 🌍 **Two languages** | English by default, Turkish with one click in the top bar. |
| ♿ **Accessible** | Full keyboard play, labelled controls and a spoken dialog for screen readers. The animations are skipped if your system asks for reduced motion, or if you turn on **Reduce motion** in the about sheet (click *Cafu*). |

## Screenshots

| Project card | Night | Arcade | Phone |
|---|---|---|---|
| <img src="docs/screenshots/card.jpg" alt="Pota's project card open next to Piko"> | <img src="docs/screenshots/night.jpg" alt="The room at night with the lamps on"> | <img src="docs/screenshots/arcade.jpg" alt="Piko catching cartridges in the arcade game"> | <img src="docs/screenshots/phone.jpg" width="220" alt="The room on a phone, with the cartridge shelf above the dialog box"> |

## How it's made

- **One HTML file, no framework, no build step.** `portfolyo.html` holds the page, the styles and the script. `index.html` is the same page wrapped with the `<head>` tags GitHub Pages needs (title, social preview, favicon, data for search engines). The same script writes `sitemap.xml`.
- **Piko** is an inline SVG drawn by hand in code, so his face, screen and cartridge slot can change while you play.
- **The room** is a single illustration generated with AI (Higgsfield, Nano Banana) and then sharpened. The project screenshots are taken from the live sites.

<details>
<summary><b>For developers</b></summary>

```sh
git clone https://github.com/cankaragoz11/cankaragoz11.github.io
cd cankaragoz11.github.io
sh index-olustur.sh          # rebuild index.html after editing portfolyo.html
python -m http.server 8000   # then open http://localhost:8000

npm ci && npx playwright install chromium
npm test                     # opens every project on a desktop and a phone screen
```

To add a project, add an entry to the `PROJECTS` array in `portfolyo.html` (name, kind, colour, position in the room, English and Turkish text with the hard part, links), a 24×24 icon path to `ICON`, and put a 1000×625 screenshot in `gorseller/`.

</details>

## License

The code is [MIT](LICENSE). The room illustration was made for this site.

---

## 🇹🇷 Türkçe

**Cafu'nun Odası**, portfolyomun küçük bir oyun hâli. Her proje, çizgi film tarzı bir ağaç evde duran bir kartuş. Yüzü olan bir el konsolu olan Piko kartuşu takıyor ve projenin ne yaptığını gösteriyor.

**[cankaragoz11.github.io adresinden oyna →](https://cankaragoz11.github.io)**

### Nasıl oynanır

1. Bir kartuş **seç**: üzerine gel ya da <kbd>←</kbd> <kbd>→</kbd> tuşlarını kullan. Piko kartuşa bakıp ne olduğunu söyler.
2. Tıklayarak ya da <kbd>Enter</kbd> ile **tak**. Kartuş Piko'nun yuvasına uçar, ekranı açılır ve proje kartı gelir: ekran görüntüsü, açıklama, projenin en zor kısmı, canlı site, indirme ve kod linkleri.
3. <kbd>‹</kbd> <kbd>›</kbd> ya da ok tuşlarıyla sonraki projeye **geç**, <kbd>Esc</kbd> ile **çıkar**.

Telefonda kartuşlar kaydırılabilir bir rafta durur; birine dokunman yeterli. Oyunla uğraşmak istemezsen üst çubuktaki **Liste** bütün projeleri tek sayfada gösterir.

### Odada neler var

- 🎮 **16 kartuş:** Her projenin kendi ikonu var. Yıldızlı olanlar favorilerim: Trim, Köprü, Kadraj ve Pota.
- 🕹️ **Atari çalışıyor:** Makineye tıkla, *Kartuş Yağmuru* oyna: düşen projeleri yakala, böceklerden kaç, rekorunu geç.
- 🌙 **Gece ve gündüz:** Oda aydınlık açılır. Asılı lambaya tıklayınca gece olur, bir daha tıklayınca gündüze döner, yuvarlak pencereye tıklayınca hava değişir.
- 🤖 **Piko:** Göz kırpar, el sallar, gösterdiğin kartuşa bakar, dürtünce tepki verir, bir süre bir şey yapmazsan sana proje önerir. Bütün kartuşları oynayana taç var.
- 🎄 **Yılbaşı:** 15 Aralık – 6 Ocak arasında odaya çam ağacı, renkli ışıklar ve hediyeler gelir, Piko şapka takar.
- 🔊 **Ses:** Bütün sesler Web Audio API ile anında üretilir, hiç ses dosyası yok. Sesi kapatma tercihin hatırlanır.
- ⭐ **İlerleme:** Konuşma kutusu kaç kartuş oynadığını sayar.
- 🌍 **İki dil:** İngilizce açılır, üst çubuktan Türkçeye geçilir.
- ♿ **Erişilebilir:** Tamamen klavyeyle oynanır, ekran okuyucular için etiketler ve sesli okunan konuşma kutusu var. Cihazında azaltılmış hareket ayarı açıksa ya da hakkında penceresindeki (*Cafu* yazısına tıkla) **Animasyonları azalt** düğmesini açarsan animasyonlar atlanır.

### Nasıl yapıldı

Tek bir HTML dosyası; framework ve derleme adımı yok. Piko kodla çizilmiş bir SVG, oda görseli yapay zekâ ile (Higgsfield, Nano Banana) üretildi. Proje ekran görüntüleri canlı sitelerden alındı. Kod [MIT](LICENSE) lisanslı.
