const services = [
  {
    title: "香氛洁净浴",
    text: "温和清洁皮毛，去除异味与浮毛，洗后蓬松柔顺。",
    icon: (
      <>
        <path d="M4 14c3-5 7-8 12-8 2.5 0 4 1.5 4 3.8 0 5.1-5.2 8.2-11.3 8.2H4z" />
        <path d="M7 14h.01" />
        <path d="M12 10h.01" />
      </>
    ),
  },
  {
    title: "局部精修",
    text: "脚底毛、眼周、臀部、腹底等位置细修，清爽又卫生。",
    icon: (
      <>
        <path d="M5 12h14" />
        <path d="M7 7h10" />
        <path d="M9 17h6" />
        <path d="M12 3v18" />
      </>
    ),
  },
  {
    title: "皮毛护理",
    text: "针对干燥、打结、换毛季，提供滋养护理与梳理建议。",
    icon: (
      <>
        <path d="M12 3c4 4 6 7.3 6 10a6 6 0 0 1-12 0c0-2.7 2-6 6-10z" />
        <path d="M9.5 14.5c.7 1 1.5 1.5 2.5 1.5" />
      </>
    ),
  },
  {
    title: "耳甲指护理",
    text: "清洁耳道外侧、修剪指甲、护理脚垫，日常更舒适。",
    icon: (
      <>
        <path d="M6 20V8a4 4 0 0 1 8 0v12" />
        <path d="M14 12h4a3 3 0 0 1 0 6h-4" />
        <path d="M8 8h4" />
      </>
    ),
  },
];

const scenes = [
  {
    image: "/assets/interior-reception.png",
    alt: "宠物洗护店接待区和等候区",
    title: "接待等候区",
    text: "进店登记、洗前沟通和主人等候的第一站。",
  },
  {
    image: "/assets/interior-wash.png",
    alt: "宠物洗护店专业清洁洗浴区",
    title: "专业洗护区",
    text: "独立浴台、分区用品和防滑地面，洗护更有秩序。",
  },
  {
    image: "/assets/interior-grooming.png",
    alt: "宠物洗护店美容修剪工作区",
    title: "美容修剪区",
    text: "造型修剪、局部精修和细节复核都在这里完成。",
  },
  {
    image: "/assets/interior-drying.png",
    alt: "宠物洗护店烘干和护理休息区",
    title: "烘干护理区",
    text: "洗后吹干、安静休整和护理观察的舒适空间。",
  },
];

const prices = [
  {
    tag: "日常推荐",
    title: "基础洁净套餐",
    text: "适合定期洗澡、轻度异味和日常清洁。",
    money: "¥68",
    items: ["温和沐浴与吹干", "基础梳毛去浮毛", "耳外清洁与指甲修剪"],
  },
  {
    tag: "人气之选",
    title: "蓬松焕新套餐",
    text: "适合换毛期、毛发塌扁和需要更精细整理的宠物。",
    money: "¥128",
    featured: true,
    items: ["深层清洁与护理浴", "全身梳通与局部精修", "脚垫、腹底、臀部清爽护理"],
  },
  {
    tag: "造型护理",
    title: "精致美容套餐",
    text: "适合贵宾、比熊、博美等需要造型修剪的宠物。",
    money: "¥198",
    items: ["洗护护理全流程", "造型修剪与面部整理", "店长复核细节"],
  },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="#top" aria-label="周玉桂宠物洗护首页">
          <span className="brand-mark">桂</span>
          <span>周玉桂宠物洗护</span>
        </a>
        <nav className="nav-links" aria-label="页面导航">
          <a href="#services">洗护项目</a>
          <a href="#gallery">店内环境</a>
          <a href="#pricing">护理套餐</a>
          <a href="#manager">店长介绍</a>
        </nav>
        <a className="nav-cta" href="#book">立即预约</a>
      </header>

      <main id="top">
        <section className="hero" aria-label="宠物洗护广告首屏">
          <img
            className="hero-image"
            src="/assets/pet-grooming-hero.png"
            alt="干净明亮的宠物洗护店里，狗狗和猫咪完成洗护后精神可爱"
          />
          <div className="hero-content">
            <p className="eyebrow">温柔洗护 · 精细美容 · 安心托付</p>
            <h1>让毛孩子清爽发光</h1>
            <p className="hero-copy">
              周玉桂宠物洗护为猫犬提供洁净、舒适、细致的洗护美容服务，从基础清洁到造型护理，一次把蓬松、香香和安心都安排好。
            </p>
            <div className="hero-actions">
              <a className="button" href="#book">预约今日洗护</a>
              <a className="button secondary" href="#pricing">查看套餐价格</a>
            </div>
          </div>
        </section>

        <div className="quick-strip" aria-label="服务亮点">
          <div className="quick-item">
            <strong>一宠一消毒</strong>
            <span>浴缸、毛巾、工具分区管理，减少交叉接触。</span>
          </div>
          <div className="quick-item">
            <strong>低压安抚洗护</strong>
            <span>按宠物性格调整节奏，怕水、怕吹也能慢慢适应。</span>
          </div>
          <div className="quick-item">
            <strong>到店先评估</strong>
            <span>皮毛状态、耳道、指甲和打结情况先看再洗。</span>
          </div>
        </div>

        <section id="services">
          <div className="section-head">
            <h2>不只是洗干净，更是把细节照顾到位</h2>
            <p>
              基础清洁、深层护理、局部美容和换季养护都能灵活搭配，适合日常养护、外出前整理和长期皮毛管理。
            </p>
          </div>
          <div className="services">
            {services.map((service) => (
              <article className="service" key={service.title}>
                <div className="service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{service.icon}</svg>
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="gallery" className="gallery-band">
          <div className="section-head">
            <h2>看得见的洁净与安心</h2>
            <p>
              从进店接待、专业洗护到修剪护理，每个区域都保持明亮、洁净、安静，让宠物和主人都更放心。
            </p>
          </div>
          <div className="gallery-grid">
            {scenes.map((scene) => (
              <article className="scene" key={scene.title}>
                <img src={scene.image} alt={scene.alt} />
                <div className="scene-body">
                  <h3>{scene.title}</h3>
                  <p>{scene.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="pricing-band">
          <div className="section-head">
            <h2>热门洗护套餐</h2>
            <p>
              价格可按体型、毛量、打结程度和宠物配合度微调，到店评估后透明确认。
            </p>
          </div>
          <div className="prices">
            {prices.map((price) => (
              <article className={price.featured ? "price featured" : "price"} key={price.title}>
                <span className="tag">{price.tag}</span>
                <h3>{price.title}</h3>
                <p>{price.text}</p>
                <div className="money">
                  {price.money}
                  <small> 起</small>
                </div>
                <ul>
                  {price.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="manager" className="manager">
          <div className="section-head">
            <h2>店长周玉桂，把每一次洗护当成一次托付</h2>
            <p>
              从进店安抚、洗前检查到吹干复核，店长周玉桂坚持用更细的流程照顾每只宠物的情绪和皮毛状态。
            </p>
          </div>
          <div className="manager-panel">
            <p>店长</p>
            <h2 className="manager-name">周玉桂</h2>
            <p>
              主理宠物洗护与美容服务，关注细节、重视卫生，也愿意把护理方法讲清楚，让主人带回家的不只是香香的宠物，还有更安心的日常养护建议。
            </p>
            <div className="contact-grid">
              <div className="contact-item">预约电话：138-0000-0000</div>
              <div className="contact-item">营业时间：09:30 - 20:30</div>
              <div className="contact-item">服务对象：猫咪 / 狗狗</div>
              <div className="contact-item">地址：河南省郑州市郑州大学附近 6 号楼 306</div>
            </div>
          </div>
        </section>

        <section id="book" className="cta">
          <h2>今天就给毛孩子安排一次清爽护理</h2>
          <p>
            新客到店可享洗护评估与护理建议。提前预约，减少等待，让宠物用更舒服的节奏完成洗护。
          </p>
          <a className="button" href="tel:13800000000">拨打电话预约</a>
        </section>
      </main>

      <footer>© 2026 周玉桂宠物洗护 · 洁净、温柔、专业的宠物洗护广告页</footer>
    </>
  );
}
