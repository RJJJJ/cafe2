<template>
  <main class="page">
    <!-- Top nav -->
    <header class="nav">
      <div class="brand">Macau Café</div>

      <nav class="navLinks">
        <a href="#about">關於</a>
        <a href="#highlights">特色</a>
        <a href="#menu">招牌</a>
        <a href="#gallery">空間</a>
        <a href="#seasonal">當月</a>
        <a href="#visit">到店</a>
      </nav>

      <button class="burger" @click="openMenu" aria-label="Open menu">
        <span></span><span></span>
      </button>

      <div v-if="menuOpen" class="menuOverlay" @click="closeMenu"></div>

      <aside v-if="menuOpen" class="menuSheet" role="dialog" aria-modal="true">
        <div class="menuTop">
          <div class="menuBrand">Macau Café</div>
          <button class="menuClose" @click="closeMenu" aria-label="Close menu">✕</button>
        </div>

        <div class="menuLinks">
          <button @click="goTo('#about')">關於我們</button>
          <button @click="goTo('#highlights')">本店特色</button>
          <button @click="goTo('#menu')">招牌品項</button>
          <button @click="goTo('#gallery')">空間照片</button>
          <button @click="goTo('#seasonal')">當月推薦</button>
          <button @click="goTo('#visit')">到店資訊</button>
        </div>

        <div class="menuActions">
          <a class="btnPrimary" href="#menu" @click="closeMenu">查看菜單</a>
          <a class="btnGhostDark" href="#visit" @click="closeMenu">前往店舖</a>
        </div>
      </aside>
    </header>

    <!-- Hero -->
    <section class="hero" id="top">
      <div class="heroOverlay"></div>

      <div class="heroInner">
        <p class="eyebrow">Mobile-first template</p>

        <h1 class="heroTitle">
          一間讓人想坐久一點的
          <span class="heroTitleBreak">咖啡店</span>
        </h1>

        <p class="heroSub">
          乾淨留白、溫暖木質、資訊清楚。手機滑一圈就找到想要的。
        </p>

        <div class="heroActions">
          <a class="btnPrimary" href="#menu">查看菜單</a>
          <a class="btnGhost" href="#visit">前往店舖</a>
        </div>

        <div class="heroHint">
          <span class="dot"></span>
          向下滑看招牌與到店資訊
        </div>
      </div>
    </section>

    <!-- About -->
    <section class="section" id="about">
      <div class="container">
        <p class="kicker">About</p>
        <h2 class="sectionTitle">關於我們</h2>
        <p class="sectionText">
          我們相信一間好的咖啡店，不只是提供一杯飲品，而是提供一段舒服的停留。
          從咖啡豆的選擇，到店內光線、音樂與甜點搭配，希望每次到訪都自然、放鬆，而且值得。
        </p>
      </div>
    </section>

    <!-- Highlights -->
    <section class="section" id="highlights">
      <div class="container">
        <div class="sectionHead">
          <div>
            <p class="kicker">Highlights</p>
            <h2 class="sectionTitle">本店特色</h2>
            <p class="sectionText">三個重點，讓人一眼明白為什麼值得來。</p>
          </div>
        </div>

        <div class="hiGrid">
          <div class="hiItem">
            <div class="hiNo">01</div>
            <div class="hiTitle">手作咖啡</div>
            <div class="hiDesc">精品豆款每日輪替，提供 espresso、手沖與季節特調。</div>
          </div>

          <div class="hiItem">
            <div class="hiNo">02</div>
            <div class="hiTitle">自家甜點</div>
            <div class="hiDesc">甜度乾淨不膩口，供應巴斯克、布丁與限定甜品。</div>
          </div>

          <div class="hiItem">
            <div class="hiNo">03</div>
            <div class="hiTitle">舒適空間</div>
            <div class="hiDesc">木質調與自然採光，適合朋友相聚，也適合自己放空。</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Menu -->
    <section class="section" id="menu">
      <div class="container">
        <div class="sectionHead">
          <div>
            <p class="kicker">Signature</p>
            <h2 class="sectionTitle">招牌品項</h2>
            <p class="sectionText">手機可左右滑；iPad 以上會自動排成整齊網格。</p>
          </div>
          <a class="miniLink" href="#visit">想預留座位 →</a>
        </div>
      </div>

      <div class="menuStrip">
        <div class="container">
          <div class="menuRow">
            <article class="menuCard">
              <div class="menuImg">
                <img
                  src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1600&q=80"
                  alt="拿鐵"
                />
              </div>
              <div class="menuBody">
                <div class="menuTopline">
                  <h3 class="menuName">拿鐵 Latte</h3>
                  <span class="menuPrice">MOP 38</span>
                </div>
                <p class="menuDesc">柔和奶香與厚實咖啡底，日常最順口。</p>
              </div>
            </article>

            <article class="menuCard">
              <div class="menuImg">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1600&q=80"
                  alt="手沖單品"
                />
              </div>
              <div class="menuBody">
                <div class="menuTopline">
                  <h3 class="menuName">手沖單品 V60</h3>
                  <span class="menuPrice">MOP 45+</span>
                </div>
                <p class="menuDesc">明亮花香、乾淨尾韻，依豆款每日調整。</p>
              </div>
            </article>

            <article class="menuCard">
              <div class="menuImg">
                <img
                  src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1600&q=80"
                  alt="海鹽焦糖布丁"
                />
              </div>
              <div class="menuBody">
                <div class="menuTopline">
                  <h3 class="menuName">海鹽焦糖布丁</h3>
                  <span class="menuPrice">MOP 32</span>
                </div>
                <p class="menuDesc">淡鹽提味、焦糖香氣乾淨，口感細緻。</p>
              </div>
            </article>

            <article class="menuCard">
              <div class="menuImg">
                <img
                  src="https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1600&q=80"
                  alt="牛角包配果醬"
                />
              </div>
              <div class="menuBody">
                <div class="menuTopline">
                  <h3 class="menuName">牛角包配果醬</h3>
                  <span class="menuPrice">MOP 28</span>
                </div>
                <p class="menuDesc">外酥內柔，搭配果醬與奶油更平衡。</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery -->
    <section class="section" id="gallery">
      <div class="container">
        <div class="sectionHead">
          <div>
            <p class="kicker">Space</p>
            <h2 class="sectionTitle">留一點時間，給自己慢下來</h2>
            <p class="sectionText">
              陽光、音樂、木質氣味與咖啡香，是很多客人喜歡回來的理由。
            </p>
          </div>
        </div>

        <div class="galGrid">
          <div class="galBig">
            <img
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80"
              alt="咖啡店室內"
            />
          </div>
          <div class="galSmall">
            <img
              src="https://images.unsplash.com/photo-1523978591478-c753949ff840?auto=format&fit=crop&w=1600&q=80"
              alt="吧枱"
            />
          </div>
          <div class="galSmall">
            <img
              src="https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1600&q=80"
              alt="甜點展示"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Seasonal -->
    <section class="section" id="seasonal">
      <div class="container">
        <div class="seasonalWrap">
          <div class="seasonalCopy">
            <p class="kicker">Seasonal</p>
            <h2 class="sectionTitle">當月推薦：桂花燕麥拿鐵</h2>
            <p class="sectionText">
              淡淡桂花香與燕麥奶的堅果感融合，清爽、耐喝、不甜膩。
            </p>
            <div class="seasonalActions">
              <a class="btnPrimary" href="#menu">查看本月菜單</a>
              <a class="btnGhostDark" href="#visit">想先問位</a>
            </div>
          </div>

          <div class="seasonalMedia">
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1600&q=80"
              alt="當月推薦飲品"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Visit -->
    <section class="section" id="visit">
      <div class="container">
        <div class="visitGrid">
          <div>
            <p class="kicker">Visit</p>
            <h2 class="sectionTitle">到店資訊</h2>

            <div class="visitInfo">
              <div class="visitRow">
                <div class="visitLabel">地址</div>
                <div class="visitValue">澳門 ××區 ××街 ××號</div>
              </div>

              <div class="visitRow">
                <div class="visitLabel">營業時間</div>
                <div class="visitValue">
                  Mon–Fri 10:00–19:00<br />
                  Sat–Sun 10:00–20:00
                </div>
              </div>

              <div class="visitRow">
                <div class="visitLabel">電話</div>
                <div class="visitValue">+853 0000 0000</div>
              </div>
            </div>

            <div class="visitActions">
              <a
                class="btnPrimary visitBtn"
                href="https://wa.me/85300000000"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp 查位 / 訂座
              </a>
              <a
                class="btnGhostDark visitBtn"
                href="https://maps.google.com/"
                target="_blank"
                rel="noreferrer"
              >
                開啟 Google 地圖導航
              </a>
            </div>

            <p class="visitNote">建議把 WhatsApp 當作主 CTA（澳門最常用），地圖作為次 CTA。</p>
          </div>

          <div class="visitCard">
            <div class="visitCardTitle">快速聯絡</div>
            <div class="visitCardText">
              想問今日甜點、想預留座位、或找路？點一下就可以直接對話或導航。
            </div>

            <div class="visitMini">
              <div class="visitMiniItem">
                <div class="visitMiniLabel">回覆時間</div>
                <div class="visitMiniValue">通常 10–15 分鐘內</div>
              </div>
              <div class="visitMiniItem">
                <div class="visitMiniLabel">建議訊息</div>
                <div class="visitMiniValue">「兩位，今天 16:00 有位嗎？」</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Social -->
    <section class="section" id="social">
      <div class="container">
        <div class="socialBar">
          <div>
            <p class="kicker">Social</p>
            <h2 class="sectionTitle">Instagram / WhatsApp</h2>
            <p class="sectionText">想看更多照片與今日甜點？可以直接私訊我們。</p>
          </div>

          <div class="socialActions">
            <a class="btnGhostDark" href="https://instagram.com/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a class="btnPrimary" href="https://wa.me/85300000000" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footerInner">
        <div>© Macau Café Template</div>
        <div class="muted">Template A · Warm Minimal</div>
      </div>
    </footer>
  </main>
</template>

<script>
export default {
  name: "App",
  data() {
    return { menuOpen: false };
  },
  methods: {
    openMenu() {
      this.menuOpen = true;
      document.body.style.overflow = "hidden";
    },
    closeMenu() {
      this.menuOpen = false;
      document.body.style.overflow = "";
    },
    goTo(id) {
      this.closeMenu();
      const el = document.querySelector(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    },
  },
};
</script>

<style>
:root {
  --paper: #f7f3ee;
  --coffee: #4b362f;
  --coal: #2e2a28;
  --wood: #a67c52;
  --sand: #e8ded1;
}

* { box-sizing: border-box; }
html, body { height: 100%; }
body {
  margin: 0;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans",
    "Helvetica Neue", Arial;
  background: var(--paper);
  color: var(--coal);
}

.page { min-height: 100vh; }
.container {
  width: min(100%, 1040px);
  margin: 0 auto;
  padding: 0 16px;
}
.muted { color: rgba(46, 42, 40, 0.55); }

/* Nav: centered + max width */
.nav{
  position: fixed;
  top: 10px;
  z-index: 30;

  left: 50%;
  right: auto;
  transform: translateX(-50%);
  width: min(1040px, calc(100% - 24px));

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 10px 12px;
  border-radius: 18px;

  background: rgba(20, 18, 17, 0.20);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.16);
  color: rgba(255,255,255,0.92);
}

.brand{
  font-weight: 800;
  letter-spacing: 0.02em;
  font-size: 14px;
}

.navLinks{
  display: none;
  gap: 16px;
  flex-wrap: wrap;
}
.navLinks a{
  color: rgba(255,255,255,0.86);
  text-decoration: none;
  font-size: 14px;
}
.navLinks a:hover{ color: white; }

/* Burger */
.burger{
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  border: 0;
  background: transparent;
  padding: 10px;
  border-radius: 12px;
}
.burger span{
  display: block;
  width: 22px;
  height: 2px;
  background: rgba(255,255,255,0.9);
  border-radius: 2px;
}

/* Mobile menu */
.menuOverlay{
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  z-index: 40;
}

.menuSheet{
  position: fixed;
  right: 0;
  top: 0;
  height: 100svh;
  width: min(86vw, 360px);
  background: rgba(247,243,238,0.96);
  backdrop-filter: blur(10px);
  z-index: 50;
  box-shadow: -20px 0 60px rgba(0,0,0,0.25);
  display: flex;
  flex-direction: column;
  padding: 16px;
}

.menuTop{
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 2px 14px;
  border-bottom: 1px solid rgba(46,42,40,0.12);
}

.menuBrand{
  font-weight: 900;
  letter-spacing: 0.02em;
  color: var(--coal);
}

.menuClose{
  border: 1px solid rgba(46,42,40,0.15);
  background: rgba(255,255,255,0.6);
  width: 40px;
  height: 40px;
  border-radius: 14px;
  font-size: 16px;
  cursor: pointer;
}

.menuLinks{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 0;
}
.menuLinks button{
  text-align: left;
  border: 0;
  background: transparent;
  padding: 14px 10px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 800;
  color: var(--coal);
}
.menuLinks button:hover{
  background: rgba(46,42,40,0.06);
}

.menuActions{
  margin-top: auto;
  display: grid;
  gap: 10px;
  padding-top: 10px;
}

/* Buttons */
.btnPrimary, .btnGhost, .btnGhostDark{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 16px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.01em;
}

.btnPrimary{
  background: var(--coffee);
  color: white;
  box-shadow: 0 10px 30px rgba(75,54,47,0.22);
}
.btnPrimary:hover{ background: var(--wood); }

.btnGhost{
  border: 1px solid rgba(255,255,255,0.35);
  background: rgba(255,255,255,0.10);
  color: white;
}
.btnGhost:hover{ background: rgba(255,255,255,0.16); }

/* Dark ghost for light backgrounds */
.btnGhostDark{
  border: 1px solid rgba(46,42,40,0.18);
  background: rgba(255,255,255,0.72);
  color: var(--coal);
}
.btnGhostDark:hover{
  background: rgba(255,255,255,0.92);
  border-color: rgba(46,42,40,0.26);
}

/* Hero */
.hero{
  position: relative;
  min-height: calc(100svh - 0px);
  display: grid;
  align-items: end;
  padding: 88px 16px 18px;
  background-image: url("https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1800&q=80");
  background-size: cover;
  background-position: center;
}
.heroOverlay{
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0,0,0,0.28) 0%,
    rgba(0,0,0,0.30) 35%,
    rgba(0,0,0,0.58) 100%
  );
}
.heroInner{
  position: relative;
  z-index: 1;
  width: min(560px, 100%);
  padding-bottom: 10px;
}
.eyebrow{
  margin: 0 0 10px;
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.72);
}
.heroTitle{
  margin: 0;
  font-size: 34px;
  line-height: 1.06;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: white;
  text-wrap: balance;
}
.heroTitleBreak{ display: inline-block; }
.heroSub{
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: rgba(255,255,255,0.86);
  max-width: 44ch;
}
.heroActions{
  margin-top: 16px;
  display: grid;
  gap: 10px;
}
.heroActions .btnPrimary,
.heroActions .btnGhost{ width: 100%; }
.heroHint{
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: rgba(255,255,255,0.70);
}
.dot{
  width: 6px;
  height: 6px;
  border-radius: 99px;
  background: rgba(255,255,255,0.70);
}

/* Sections */
.section{ padding: 44px 0; }

.sectionHead{
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.kicker{
  margin: 0 0 8px;
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(46, 42, 40, 0.55);
}

.sectionTitle{
  margin: 0;
  font-size: 22px;
  letter-spacing: 0.01em;
}

.sectionText{
  margin: 10px 0 0;
  font-size: 15px;
  line-height: 1.75;
  color: rgba(46, 42, 40, 0.72);
}

.miniLink{
  font-size: 13px;
  text-decoration: none;
  color: rgba(46, 42, 40, 0.75);
}
.miniLink:hover{ color: rgba(46, 42, 40, 0.95); }

/* Highlights */
.hiGrid{
  margin-top: 14px;
  display: grid;
  gap: 12px;
}
.hiItem{
  border-top: 1px solid rgba(46,42,40,0.12);
  padding-top: 14px;
}
.hiNo{
  font-size: 11px;
  letter-spacing: 0.22em;
  color: rgba(46,42,40,0.55);
}
.hiTitle{
  margin-top: 8px;
  font-weight: 900;
}
.hiDesc{
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(46,42,40,0.72);
}

/* Menu strip */
.menuStrip{ margin-top: 10px; padding: 10px 0 0; }
.menuRow{
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 82%;
  gap: 14px;

  overflow-x: auto;
  padding: 4px 2px 10px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}
.menuRow::-webkit-scrollbar{ height: 8px; }
.menuRow::-webkit-scrollbar-thumb{
  background: rgba(46,42,40,0.18);
  border-radius: 99px;
}
.menuCard{
  scroll-snap-align: start;
  display: grid;
  grid-template-rows: auto 1fr;
  border-radius: 22px;
  overflow: hidden;
  background: rgba(255,255,255,0.55);
  border: 1px solid rgba(46,42,40,0.10);
}
.menuImg{ aspect-ratio: 4 / 3; overflow: hidden; }
.menuImg img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.01);
}
.menuBody{ padding: 12px 12px 14px; }
.menuTopline{
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.menuName{
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 0.01em;
}
.menuPrice{
  font-size: 12px;
  color: rgba(46, 42, 40, 0.60);
  white-space: nowrap;
}
.menuDesc{
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(46, 42, 40, 0.70);
}

/* Gallery */
.galGrid{
  margin-top: 14px;
  display: grid;
  gap: 10px;
}
.galGrid img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 22px;
}
.galBig{ aspect-ratio: 16/10; }
.galSmall{ aspect-ratio: 16/11; }

/* Seasonal */
.seasonalWrap{
  margin-top: 8px;
  display: grid;
  gap: 12px;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(46,42,40,0.10);
  background: rgba(255,255,255,0.55);
}
.seasonalCopy{ padding: 14px; }
.seasonalActions{
  margin-top: 14px;
  display: grid;
  gap: 10px;
}
.seasonalMedia{ aspect-ratio: 16/10; }
.seasonalMedia img{
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Visit */
.visitGrid{ display: grid; gap: 16px; }
.visitInfo{
  margin-top: 14px;
  border-top: 1px solid rgba(46,42,40,0.12);
  padding-top: 14px;
}
.visitRow{
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(46,42,40,0.08);
}
.visitLabel{
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(46,42,40,0.55);
}
.visitValue{
  font-size: 14px;
  line-height: 1.7;
  color: rgba(46,42,40,0.78);
}
.visitActions{ margin-top: 14px; display: grid; gap: 10px; }
.visitBtn{ width: 100%; }
.visitCard{
  border-radius: 22px;
  background: rgba(255,255,255,0.55);
  border: 1px solid rgba(46,42,40,0.10);
  padding: 14px;
}
.visitCardTitle{ font-weight: 900; letter-spacing: 0.01em; }
.visitCardText{
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.7;
  color: rgba(46,42,40,0.68);
}
.visitMini{ margin-top: 12px; display: grid; gap: 10px; }
.visitMiniItem{
  border-top: 1px solid rgba(46,42,40,0.10);
  padding-top: 10px;
}
.visitMiniLabel{
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(46,42,40,0.55);
}
.visitMiniValue{
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(46,42,40,0.75);
}
.visitNote{
  margin-top: 10px;
  font-size: 12px;
  line-height: 1.6;
  color: rgba(46,42,40,0.55);
}

/* Social */
.socialBar{
  border-radius: 22px;
  border: 1px solid rgba(46,42,40,0.10);
  background: rgba(255,255,255,0.55);
  padding: 14px;
  display: grid;
  gap: 12px;
}
.socialActions{
  display: grid;
  gap: 10px;
}

/* Footer */
.footer{ padding: 22px 0 28px; }
.footerInner{
  display: flex;
  gap: 10px;
  justify-content: space-between;
  font-size: 13px;
  color: rgba(46, 42, 40, 0.65);
}

/* iPad+ */
@media (min-width: 768px){
  .container{ padding: 0 24px; }

  .nav{ top: 14px; }

  .navLinks{ display: flex; }
  .burger{ display: none; }

  .hero{
    padding: 118px 24px 34px;
    min-height: 86svh;
  }
  .heroTitle{ font-size: 56px; line-height: 1.02; }
  .heroSub{ font-size: 16px; max-width: 54ch; }
  .heroActions{
    display: flex;
    gap: 12px;
    align-items: center;
  }
  .heroActions .btnPrimary,
  .heroActions .btnGhost{
    width: auto;
    padding: 12px 18px;
  }

  .section{ padding: 56px 0; }
  .sectionTitle{ font-size: 26px; }

  /* highlights 3 columns */
  .hiGrid{
    grid-template-columns: repeat(3, minmax(0,1fr));
    gap: 16px;
  }
  .hiItem{
    border-top: 0;
    border-left: 1px solid rgba(46,42,40,0.12);
    padding-left: 14px;
    padding-top: 0;
  }
  .hiItem:first-child{ border-left: 0; padding-left: 0; }

  /* menu grid */
  .menuRow{
    grid-auto-flow: row;
    grid-auto-columns: initial;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    overflow: visible;
    padding: 0;
    gap: 16px;
  }

  /* gallery layout */
  .galGrid{
    grid-template-columns: 1.4fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 12px;
  }
  .galBig{ grid-row: 1 / span 2; aspect-ratio: auto; }

  /* seasonal side-by-side */
  .seasonalWrap{
    grid-template-columns: 1fr 1fr;
    align-items: stretch;
  }
  .seasonalCopy{ padding: 18px; }
  .seasonalActions{
    display: flex;
    gap: 12px;
    align-items: center;
  }

  /* visit two columns */
  .visitGrid{
    grid-template-columns: 1.2fr 0.8fr;
    gap: 18px;
    align-items: start;
  }
  .visitCard{ padding: 16px; }

  /* social bar */
  .socialBar{
    grid-template-columns: 1fr auto;
    align-items: center;
    padding: 16px;
  }
  .socialActions{
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    align-items: center;
  }
}

@media (min-width: 1024px){
  .menuRow{ grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

/* Mobile: full screen menu */
@media (max-width: 420px){
  .menuSheet{
    width: 100vw;
    border-radius: 0;
  }
}
</style>
