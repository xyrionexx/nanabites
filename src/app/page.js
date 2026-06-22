'use client';

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  const [activeTab, setActiveTab] = useState("semua");
  const [listCategory, setListCategory] = useState("cookies");

  const menuItems = [
    {
      id: "classic-cookie",
      name: "Classic Chocolate Chip",
      category: "cookies",
      price: "Rp 28.000",
      badge: "Best Seller",
      description: "Kelezatan abadi dari adonan mentega premium yang dipadukan dengan lelehan cokelat murni berkualitas tinggi. Renyah di luar, lumer di dalam.",
      image: "/images/cookie-1.png",
      waLink: "https://wa.me/6282322493182?text=Halo%20Nana%20Bites,%20saya%20ingin%20memesan%20Classic%20Chocolate%20Chip%20Cookie"
    },
    {
      id: "cookie-sandwich",
      name: "Double Chocolate Sandwich",
      category: "cookies",
      price: "Rp 35.000",
      badge: "Signature",
      description: "Dua keping soft cookie cokelat pekat premium yang mengapit isian krim vanilla lembut. Perpaduan manis dan pahit kakao yang pas.",
      image: "/images/cookie-2.png",
      waLink: "https://wa.me/6282322493182?text=Halo%20Nana%20Bites,%20saya%20ingin%20memesan%20Double%20Chocolate%20Sandwich"
    },
    {
      id: "fudgy-brownie",
      name: "Fudgy Sea Salt Brownie",
      category: "brownies",
      price: "Rp 32.000",
      badge: "Premium",
      description: "Brownies cokelat hitam super fudgy dengan crinkle top berkilau, diperkaya taburan garam laut premium untuk keseimbangan rasa manis gurih yang mewah.",
      image: "/images/brownies.png",
      waLink: "https://wa.me/6282322493182?text=Halo%20Nana%20Bites,%20saya%20ingin%20memesan%20Fudgy%20Sea%20Salt%20Brownie"
    }
  ];

  const fullMenuItems = {
    cookies: [
      { name: "Classic Chocolate Chip", price: "Rp 28.000", desc: "Soft cookie klasik dengan lelehan cokelat murni premium." },
      { name: "Double Chocolate Sandwich", price: "Rp 35.000", desc: "Krim vanilla lembut diapit dua keping kukis cokelat pekat." },
      { name: "Red Velvet Cream Cheese", price: "Rp 30.000", desc: "Kukis beludru merah dengan isian keju krim premium gurih." },
      { name: "Matcha White Chocolate", price: "Rp 30.000", desc: "Kukis teh hijau Jepang dengan potongan cokelat putih manis." },
      { name: "Nutella Sea Salt Stuffed", price: "Rp 33.000", desc: "Kukis dengan isian Nutella melimpah dan taburan garam laut." }
    ],
    brownies: [
      { name: "Fudgy Sea Salt Brownie", price: "Rp 32.000", desc: "Brownies cokelat panggang dengan crinkle top dan taburan garam laut." },
      { name: "Lotus Biscoff Brownie", price: "Rp 35.000", desc: "Brownies cokelat dengan topping selai & biskuit Lotus Biscoff." },
      { name: "Almond Crusted Brownie", price: "Rp 34.000", desc: "Brownies bertekstur padat dengan taburan irisan kacang almond panggang." },
      { name: "Cheese Swirl Brownie", price: "Rp 36.000", desc: "Perpaduan adonan brownies cokelat pekat dan keju krim gurih." }
    ],
    beverages: [
      { name: "Fresh Creamy Milk", price: "Rp 15.000", desc: "Susu sapi segar dingin kualitas premium, pendamping terbaik makan kukis." },
      { name: "Matcha Latte", price: "Rp 22.000", desc: "Matcha khas Jepang yang diseduh dengan susu segar lembut." },
      { name: "Dark Cocoa Drink", price: "Rp 20.000", desc: "Minuman cokelat pekat murni hangat atau dingin." },
      { name: "Cold Brew Coffee", price: "Rp 24.000", desc: "Kopi seduh dingin untuk menyeimbangkan manisnya kukis Anda." }
    ],
    gifts: [
      { name: "Sweet Sharing Box (Isi 4)", price: "Rp 115.000", desc: "Kotak kado berisi 4 pilihan kukis premium favorit Anda." },
      { name: "Brownie Party Pack (Isi 12)", price: "Rp 130.000", desc: "Satu loyang sekat brownies isi 12 potong rasa campur." },
      { name: "Menua Bersamamu Hamper", price: "Rp 250.000", desc: "Hampers eksklusif berisi kukis, brownies, susu segar, dan kartu ucapan." }
    ]
  };

  const filteredMenu = activeTab === "semua" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <main className={styles.container}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>Nana Bites</div>
        <div className={styles.navLinks}>
          <a href="#about" className={styles.navLink}>Tentang</a>
          <a href="#koleksi" className={styles.navLink}>Koleksi</a>
          <a href="#menu-lengkap" className={styles.navLink}>Menu</a>
          <a href="#kontak" className={styles.navLink}>Kontak</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`${styles.hero} animate-fade-in`}>
        <div className={styles.heroContent}>
          <span className={styles.sloganBadge}>Slogan Baru</span>
          <h1 className={styles.heroTitle}>
            Menua
            <span className={styles.heroTitleHighlight}>Bersamamu</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Setiap gigitan adalah jembatan memori. Kami memanggang cookies dan brownies dengan bahan premium dan sepenuh hati, siap menemani cerita hidupmu hari ini hingga nanti.
          </p>
          <div className={styles.heroButtons}>
            <a href="#koleksi" className={styles.ctaButton}>
              Pesan Menu Baru
            </a>
            <a href="#about" className={styles.secondaryButton}>
              Kisah Kami
            </a>
          </div>
        </div>
        
        {/* Floating Overlapping Images */}
        <div className={styles.heroImageContainer}>
          <div className={styles.mainFrame}>
            <Image
              src="/images/cookie-1.png"
              alt="Premium Artisan Cookie"
              fill
              priority
              className={styles.heroImage}
            />
          </div>
          <div className={styles.overlapFrame}>
            <Image
              src="/images/cookie-2.png"
              alt="Double Chocolate Sandwich Cookie"
              fill
              priority
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className={styles.philosophy}>
        <div className={styles.philosophyBox}>
          <h3 className={styles.philosophyTitle}>Filosofi Rasa</h3>
          <p className={styles.philosophyQuote}>
            &ldquo;Seperti halnya rasa manis gurih yang menyatu dengan sempurna dalam adonan hangat kami, kami berharap untuk terus ada dalam setiap momen manis dan pahit kehidupanmu—menemani perjalanan rasa, tumbuh, dan menua bersamamu.&rdquo;
          </p>
          <div className={styles.philosophyAuthor}>Nana Bites</div>
        </div>
      </section>

      {/* Tentang Kami - Spatial Style (Photo 2 Reference) */}
      <section id="about" className={styles.aboutSpatial}>
        {/* Left Side: Interactive Glowing Java Island Map */}
        <div className={styles.mapContainer}>
          <svg className={styles.cookieMapSvg} viewBox="0 70 200 55">
            {/* Outline representing Java geographic contour */}
            <path
              className={styles.glowMapPath}
              d="M10,95 Q40,80 70,85 T130,80 T180,95 Q170,110 140,105 T85,110 T10,95 Z"
            />
            {/* Inner Grid */}
            <line x1="10" y1="95" x2="190" y2="95" stroke="rgba(209, 160, 119, 0.12)" strokeWidth="1" />
            <line x1="60" y1="70" x2="60" y2="125" stroke="rgba(209, 160, 119, 0.12)" strokeWidth="1" />
            <line x1="110" y1="70" x2="110" y2="125" stroke="rgba(209, 160, 119, 0.12)" strokeWidth="1" />
            <line x1="160" y1="70" x2="160" y2="125" stroke="rgba(209, 160, 119, 0.12)" strokeWidth="1" />
          </svg>
          <div className={styles.mapPin}>
            <div className={styles.pulseDot}></div>
            <span className={styles.pinLabel}>SOLO, JAWA TENGAH</span>
          </div>
        </div>

        {/* Right Side: Editorial Content & Team */}
        <div className={styles.aboutContent}>
          <h2 className={styles.aboutTitle}>
            Nana Bites berpusat di Solo, Jawa Tengah. Kami disatukan oleh komitmen yang sama: menyajikan cookies & brownies premium yang menemani setiap langkah dan cerita dalam perjalanan hidup Anda.
          </h2>
          <p className={styles.aboutDescription}>
            Kami percaya bahwa cita rasa terbaik berawal dari dedikasi penuh terhadap detail terkecil—mulai dari seleksi mentega impor berkualitas tinggi hingga teknik pemanggangan yang presisi demi mencapai tekstur yang renyah di luar dan lumer di dalam.
          </p>
          
          {/* Team Icons Grid Row */}
          <div className={styles.teamAvatars}>
            <div className={styles.avatarCircle} title="Classic Baker">🍪</div>
            <div className={styles.avatarCircle} title="Chocolate Chocolatier">🍫</div>
            <div className={styles.avatarCircle} title="Beverage Expert">🥛</div>
            <div className={styles.avatarCircle} title="Master Pastry Chef">👩‍🍳</div>
            <div className={styles.avatarCircle} title="Quality Controller">✨</div>
          </div>
          
          <p className={styles.teamFooter}>
            Di dapur Nana Bites, kami semua adalah kreator rasa yang berdedikasi tinggi untuk menghadirkan kebahagiaan manis di setiap meja dan momen spesial dalam hidup Anda.
          </p>
          
          <a href="#kontak" className={styles.aboutBtn}>
            Kunjungi Kami
          </a>
        </div>
      </section>

      {/* Gallery / Collection Section */}
      <section id="koleksi" className={styles.gallery}>
        <div className={styles.galleryHeader}>
          <h2 className={styles.sectionTitle}>Koleksi Premium Baru</h2>
          <p className={styles.sectionSubtitle}>
            Pilihan menu baru cookies dan brownies yang diracik khusus untuk memanjakan lidah Anda.
          </p>
        </div>

        {/* Tab Filter */}
        <div className={styles.menuTabs}>
          <button 
            onClick={() => setActiveTab("semua")} 
            className={`${styles.tabButton} ${activeTab === "semua" ? styles.activeTabButton : ""}`}
          >
            Semua
          </button>
          <button 
            onClick={() => setActiveTab("cookies")} 
            className={`${styles.tabButton} ${activeTab === "cookies" ? styles.activeTabButton : ""}`}
          >
            Cookies
          </button>
          <button 
            onClick={() => setActiveTab("brownies")} 
            className={`${styles.tabButton} ${activeTab === "brownies" ? styles.activeTabButton : ""}`}
          >
            Brownies
          </button>
        </div>

        {/* Menu Grid */}
        <div className={styles.menuGrid}>
          {filteredMenu.map(item => (
            <div key={item.id} className={styles.menuItem}>
              <div className={styles.menuImageWrapper}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={styles.menuImage}
                />
                <span className={styles.menuBadge}>{item.badge}</span>
              </div>
              <div className={styles.menuContent}>
                <div className={styles.menuHeaderLine}>
                  <h3 className={styles.menuName}>{item.name}</h3>
                  <span className={styles.menuPrice}>{item.price}</span>
                </div>
                <p className={styles.menuDescription}>{item.description}</p>
                <a 
                  href={item.waLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.orderBtn}
                >
                  Pesan Sekarang
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Lengkap - Le Gourmand Style (Photo 1 Reference) */}
      <section id="menu-lengkap" className={styles.menuListSection}>
        <div className={styles.menuListContainer}>
          <h2 className={styles.menuListTitle}>Daftar Menu Lengkap</h2>
          
          {/* Sub category tabs */}
          <div className={styles.menuListCategoryTabs}>
            <button 
              onClick={() => setListCategory("cookies")} 
              className={`${styles.menuListTab} ${listCategory === "cookies" ? styles.menuListTabActive : ""}`}
            >
              Signature Cookies
            </button>
            <button 
              onClick={() => setListCategory("brownies")} 
              className={`${styles.menuListTab} ${listCategory === "brownies" ? styles.menuListTabActive : ""}`}
            >
              Decadent Brownies
            </button>
            <button 
              onClick={() => setListCategory("beverages")} 
              className={`${styles.menuListTab} ${listCategory === "beverages" ? styles.menuListTabActive : ""}`}
            >
              Beverages & Milk
            </button>
            <button 
              onClick={() => setListCategory("gifts")} 
              className={`${styles.menuListTab} ${listCategory === "gifts" ? styles.menuListTabActive : ""}`}
            >
              Hamper & Gift Boxes
            </button>
          </div>

          {/* List items grid */}
          <div className={styles.menuListGrid}>
            {fullMenuItems[listCategory].map((item, idx) => (
              <div key={idx} className={styles.menuListRow}>
                <div className={styles.menuListHeader}>
                  <span className={styles.menuListLabel}>{item.name}</span>
                  <span className={styles.menuListDots}></span>
                  <span className={styles.menuListPrice}>{item.price}</span>
                </div>
                <span className={styles.menuListSubtext}>{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className={styles.contact}>
        <div className={styles.contactContainer}>
          {/* Left panel: Info */}
          <div className={styles.contactInfoPanel}>
            <span className={styles.sloganBadge}>Hubungi Kami</span>
            <h2 className={styles.contactMainTitle}>Mari Menghubungkan Rasa</h2>
            <p className={styles.contactInfoDesc}>
              Setiap cerita manis berhak mendapatkan wadah. Hubungi kami untuk pesanan khusus, hampers kustom, atau sekadar membagikan pengalaman manis Anda bersama Nana Bites.
            </p>
            <div className={styles.contactDetailsList}>
              <div className={styles.contactDetailItem}>
                <span className={styles.detailIcon}>📍</span>
                <div>
                  <h4>Alamat Dapur</h4>
                  <p>Solo, Jawa Tengah, Indonesia</p>
                </div>
              </div>
              <div className={styles.contactDetailItem}>
                <span className={styles.detailIcon}>✉️</span>
                <div>
                  <h4>Email</h4>
                  <p>hello@nanabites.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Cards */}
          <div className={styles.contactLinksPanel}>
            <a
              href="https://wa.me/6282322493182?text=Halo%20Nana%20Bites,%20saya%20ingin%20tanya%20tentang%20cookies"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.newContactCard} ${styles.newWhatsappCard}`}
            >
              <div className={styles.cardHeader}>
                <span className={styles.newContactIcon}>💬</span>
                <div>
                  <h3>WhatsApp</h3>
                  <p>Respon cepat untuk pemesanan</p>
                </div>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.newContactValue}>+62 823 2249 3182</span>
              </div>
              <span className={styles.cardCtaBtn}>Kirim Pesan</span>
            </a>

            <a
              href="https://www.instagram.com/hnaxz"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.newContactCard} ${styles.newInstagramCard}`}
            >
              <div className={styles.cardHeader}>
                <span className={styles.newContactIcon}>📸</span>
                <div>
                  <h3>Instagram</h3>
                  <p>Intip koleksi & cerita kami</p>
                </div>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.newContactValue}>@hnaxz</span>
              </div>
              <span className={styles.cardCtaBtn}>Ikuti Galeri</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>Nana Bites</div>
        <div className={styles.footerSlogan}>Menua Bersamamu.</div>
        <div className={styles.footerLinks}>
          <a
            href="https://www.instagram.com/hnaxz"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            Instagram
          </a>
          <a
            href="https://wa.me/6282322493182?text=Halo%20Nana%20Bites,%20saya%20ingin%20tanya%20tentang%20cookies"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            WhatsApp
          </a>
        </div>
        <div className={styles.copyright}>
          &copy; {new Date().getFullYear()} Nana Bites. Panggang dengan Kasih Sayang.
        </div>
      </footer>
    </main>
  );
}
