import BookingForm from "./BookingForm";

export default function Home() {
  return (
    <>
      <header>
        <nav className="page nav">
          <a className="brand" href="#top" aria-label="泡泡爪爪首页">
            <span className="logo">泡</span>
            <span>泡泡爪爪</span>
          </a>
          <div className="nav-links">
            <a href="#environment">店内环境</a>
            <a href="#services">洗护服务</a>
            <a href="#pricing">套餐价格</a>
            <a href="#location">到店地址</a>
            <a href="#booking">在线预约</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="page hero" id="environment">
          <div>
            <div className="eyebrow">高端宠物洗护 · 安心托付</div>
            <h1>让毛孩子洗得舒服，也被温柔对待。</h1>
            <p>
              泡泡爪爪是一家专注犬猫洗护、精修造型和皮毛护理的高端宠物洗护店。
              店内按区域分流，使用低敏宠物洗护产品，工具一宠一消毒，让每一次到店都干净、安心、可追踪。
            </p>
            <div className="hero-actions">
              <a className="button" href="#booking">
                立即预约
              </a>
              <a className="button secondary" href="#location">
                查看地址
              </a>
            </div>
            <div className="stats">
              <div className="stat">
                <strong>4.9</strong>
                <span>顾客平均评分</span>
              </div>
              <div className="stat">
                <strong>3000+</strong>
                <span>洗护服务经验</span>
              </div>
              <div className="stat">
                <strong>1宠1消</strong>
                <span>独立工具清洁</span>
              </div>
            </div>
          </div>

          <div className="carousel" aria-label="店内环境轮播图">
            <div className="carousel-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="carousel-track">
              <figure className="slide">
                <img src="/assets/shop-reception.png" alt="高端宠物洗护店接待区和等候区" />
                <figcaption className="slide-caption">
                  <strong>接待等候区</strong>
                  <span>温暖木质、玻璃分区与开放货架，进店第一眼就干净明亮。</span>
                </figcaption>
              </figure>
              <figure className="slide">
                <img src="/assets/shop-bathing.png" alt="高端宠物洗护店洗澡区" />
                <figcaption className="slide-caption">
                  <strong>独立洗护区</strong>
                  <span>防滑地面、分区浴缸和专业吹干设备，减少交叉接触。</span>
                </figcaption>
              </figure>
              <figure className="slide">
                <img src="/assets/shop-grooming.png" alt="高端宠物洗护店造型护理区" />
                <figcaption className="slide-caption">
                  <strong>造型护理区</strong>
                  <span>专业美容台、工具收纳和柔和照明，适合精修与皮毛护理。</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="page" id="services">
          <div className="section-title">
            <h2>从日常清洁到精致造型，都照顾到。</h2>
            <p>适合日常洗护、换季护理、打结处理、异味清洁和参加聚会前的精致变身。</p>
          </div>
          <div className="cards">
            <article className="card">
              <div className="icon">洗</div>
              <h3>基础香氛洗护</h3>
              <p>温水冲洗、低敏沐浴、耳眼清洁、吹干梳毛，适合日常保持干净清爽。</p>
            </article>
            <article className="card">
              <div className="icon">剪</div>
              <h3>精修造型</h3>
              <p>根据宠物品种、毛量和主人喜好设计造型，圆头、泰迪装、自然修都可以。</p>
            </article>
            <article className="card">
              <div className="icon">护</div>
              <h3>皮毛护理</h3>
              <p>针对干燥、掉毛、打结和敏感皮肤，提供滋养护理和耐心开结服务。</p>
            </article>
          </div>
        </section>

        <section className="page">
          <div className="feature">
            <div className="section-title">
              <h2>不做流水线洗护，每只宠物都有自己的节奏。</h2>
              <p>
                服务前先了解宠物性格、年龄、皮肤状态和既往洗护体验。洗护过程中通过轻柔动作、
                短暂休息和主人沟通来降低压力。
              </p>
            </div>
            <div className="feature-list">
              <div className="feature-item">
                <strong>过程透明</strong>
                <p>到店可沟通洗护重点，也可接收洗护过程照片和完成照。</p>
              </div>
              <div className="feature-item">
                <strong>安全卫生</strong>
                <p>浴缸、梳具、剪刀和操作台按宠物分区清洁消毒。</p>
              </div>
              <div className="feature-item">
                <strong>温和产品</strong>
                <p>选用宠物专用低敏洗护，不使用刺激性香精。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="page" id="pricing">
          <div className="section-title">
            <h2>热门套餐</h2>
            <p>价格会根据体型、毛量、打结程度略有调整，预约时可先初步估价。</p>
          </div>
          <div className="cards">
            <article className="card">
              <h3>小型犬洗护</h3>
              <div className="price">
                <strong>¥88</strong>
                <span>起</span>
              </div>
              <ul>
                <li>香氛沐浴与吹干</li>
                <li>耳眼与脚底清洁</li>
                <li>基础梳毛护理</li>
              </ul>
            </article>
            <article className="card">
              <h3>猫咪舒缓洗护</h3>
              <div className="price">
                <strong>¥128</strong>
                <span>起</span>
              </div>
              <ul>
                <li>低压力安抚流程</li>
                <li>猫咪专用洗护产品</li>
                <li>掉毛与浮毛清理</li>
              </ul>
            </article>
            <article className="card">
              <h3>全身精修造型</h3>
              <div className="price">
                <strong>¥168</strong>
                <span>起</span>
              </div>
              <ul>
                <li>基础洗护全流程</li>
                <li>全身修剪与脸型设计</li>
                <li>造型完成照片</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="page" id="location">
          <div className="section-title">
            <h2>门店地址与局部地图</h2>
            <p>靠近萌宠街主入口，步行到店方便，适合提前预约后直接到店交接。</p>
          </div>
          <div className="location-grid">
            <div className="address-card">
              <div className="info-row">
                <span>门店地址</span>
                <strong>上海市浦东新区萌宠街 88 号 1 层 102 室</strong>
              </div>
              <div className="info-row">
                <span>营业时间</span>
                <strong>周一至周日 10:00 - 20:00</strong>
              </div>
              <div className="info-row">
                <span>联系电话</span>
                <strong>138-0000-8888</strong>
              </div>
              <div className="info-row">
                <span>到店提示</span>
                <strong>建议提前 10 分钟到店，携带宠物疫苗记录或基础健康信息。</strong>
              </div>
              <div className="map-actions">
                <a
                  className="button"
                  href="https://uri.amap.com/search?keyword=%E4%B8%8A%E6%B5%B7%E5%B8%82%E6%B5%A6%E4%B8%9C%E6%96%B0%E5%8C%BA%E8%90%8C%E5%AE%A0%E8%A1%9788%E5%8F%B7102%E5%AE%A4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  高德地图导航
                </a>
                <a
                  className="button secondary"
                  href="https://map.baidu.com/search/%E4%B8%8A%E6%B5%B7%E5%B8%82%E6%B5%A6%E4%B8%9C%E6%96%B0%E5%8C%BA%E8%90%8C%E5%AE%A0%E8%A1%9788%E5%8F%B7102%E5%AE%A4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  百度地图导航
                </a>
              </div>
              <a className="button secondary" href="tel:13800008888">
                电话预约
              </a>
            </div>
            <div className="map-panel" aria-label="泡泡爪爪门店导航地图">
              <a
                className="map-link"
                href="https://uri.amap.com/search?keyword=%E4%B8%8A%E6%B5%B7%E5%B8%82%E6%B5%A6%E4%B8%9C%E6%96%B0%E5%8C%BA%E8%90%8C%E5%AE%A0%E8%A1%9788%E5%8F%B7102%E5%AE%A4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="打开高德地图查看泡泡爪爪门店位置"
              >
                <img
                  className="map-image"
                  src="/assets/shop-map.png"
                  alt="泡泡爪爪门店立体导航地图，标注萌宠街入口、停车场、社区公园、步行路线和泡泡爪爪 102 室"
                />
                <span className="nav-layer" aria-hidden="true">
                  <svg className="nav-route" viewBox="0 0 1600 900" focusable="false">
                    <path
                      className="route-shadow"
                      d="M250 168 C365 236 492 302 636 322 C724 334 774 310 822 264 C875 214 942 216 989 270 C1040 330 997 405 915 432 C816 466 710 438 622 498 C534 558 519 666 588 752"
                    />
                    <path
                      className="route-main"
                      d="M250 168 C365 236 492 302 636 322 C724 334 774 310 822 264 C875 214 942 216 989 270 C1040 330 997 405 915 432 C816 466 710 438 622 498 C534 558 519 666 588 752"
                    />
                    <path
                      className="route-dots"
                      d="M250 168 C365 236 492 302 636 322 C724 334 774 310 822 264 C875 214 942 216 989 270 C1040 330 997 405 915 432 C816 466 710 438 622 498 C534 558 519 666 588 752"
                    />
                  </svg>
                  <span className="map-badge start">萌宠街入口</span>
                  <span className="map-badge time">
                    步行约 3 分钟
                    <small>沿蓝色路线到店</small>
                  </span>
                  <span className="map-pulse start" />
                  <span className="map-pulse shop" />
                  <span className="map-pulse parking" />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="page" id="reviews">
          <div className="section-title">
            <h2>铲屎官们怎么说</h2>
            <p>温柔、干净、沟通及时，是我们最常收到的三个关键词。</p>
          </div>
          <div className="reviews">
            <article className="review">
              <div className="stars">★★★★★</div>
              <p>我家狗狗以前特别害怕洗澡，这次回来状态很放松，毛也吹得很蓬松，香味不刺鼻。</p>
              <h3>奶茶妈妈</h3>
            </article>
            <article className="review">
              <div className="stars">★★★★★</div>
              <p>猫咪毛结处理得很细心，没有硬扯。店员还提醒我日常梳毛方式，感觉很靠谱。</p>
              <h3>橘子爸爸</h3>
            </article>
          </div>
        </section>

        <section className="page" id="booking">
          <div className="booking">
            <div className="section-title">
              <h2>在线预约洗护</h2>
              <p>
                填写预约信息后，我们会按预约时间、宠物体型和服务项目确认档期。
                如宠物有皮肤敏感、怀孕、老年病史或容易紧张，请在备注中说明。
              </p>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="page">© 2026 泡泡爪爪高端宠物洗护店 · 用耐心洗干净每一只小可爱</footer>
    </>
  );
}
