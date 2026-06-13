import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>Nana Bites</div>
        <div className={styles.navLinks}>
          <a href="#about" className={styles.navLink}>
            Tentang
          </a>
          <a href="#koleksi" className={styles.navLink}>
            Koleksi
          </a>
          <a href="#kontak" className={styles.navLink}>
            Kontak
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`${styles.hero} animate-fade-in`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Kenikmatan di Setiap Gigitan.</h1>
          <p className={styles.heroSubtitle}>
            Dibuat dengan penuh cinta, menggunakan bahan-bahan premium pilihan
            untuk menghasilkan tekstur sempurna dan rasa yang tak terlupakan.
          </p>
          <a href="#koleksi" className={styles.ctaButton}>
            Jelajahi Rasa
          </a>
        </div>
        <div className={styles.heroImageContainer}>
          <Image
            src="/images/cookie-1.jpg"
            alt="Premium Artisan Cookie"
            fill
            priority
            className={styles.heroImage}
          />
        </div>
      </section>

      {/* Quality / About Section */}
      <section id="about" className={styles.quality}>
        <h2 className={styles.qualityTitle}>Kenapa Memilih Kami?</h2>
        <p className={styles.qualityText}>
          Setiap keping cookie kami adalah hasil dari dedikasi terhadap
          kualitas. Kami percaya bahwa rasa terbaik berasal dari bahan yang
          jujur dan proses pembuatan yang penuh ketelitian.
        </p>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>🧈</span>
            <h3 className={styles.featureTitle}>Bahan Premium</h3>
            <p>
              Menggunakan mentega murni dan cokelat berkualitas tinggi untuk
              rasa yang kaya.
            </p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>👩‍🍳</span>
            <h3 className={styles.featureTitle}>Dibuat Segar</h3>
            <p>
              Dipanggang setiap hari dalam jumlah terbatas untuk memastikan
              kesegaran maksimal.
            </p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>✨</span>
            <h3 className={styles.featureTitle}>Tekstur Sempurna</h3>
            <p>
              Renyah di luar, lembut dan meleleh di dalam. Keseimbangan rasa
              yang ideal.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery / Collection Section */}
      <section id="koleksi" className={styles.gallery}>
        <div className={styles.galleryHeader}>
          <h2 className={styles.qualityTitle}>Koleksi Signature Kami</h2>
          <p className={styles.qualityText}>
            Varian favorit yang selalu memikat hati pelanggan setia kami.
          </p>
        </div>

        <div className={styles.galleryGrid}>
          <div className={styles.galleryItem}>
            <Image
              src="/images/cookie-1.jpg"
              alt="Classic Chocolate Chip Cookie"
              fill
              className={styles.galleryImage}
            />
            <div className={styles.galleryOverlay}>
              <h3 className={styles.galleryText}>Classic Chocolate Chip</h3>
            </div>
          </div>
          <div className={styles.galleryItem}>
            <Image
              src="/images/cookie-2.jpg"
              alt="Double Chocolate Delight"
              fill
              className={styles.galleryImage}
            />
            <div className={styles.galleryOverlay}>
              <h3 className={styles.galleryText}>Double Chocolate Delight</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section Template */}
      <section id="kontak" className={styles.contact}>
        <div className={styles.contactHeader}>
          <h2 className={styles.qualityTitle}>Hubungi Kami</h2>
          <p className={styles.qualityText}>
            Kami siap melayani Anda. Silakan hubungi kami melalui Instagram atau
            WhatsApp di bawah ini.
          </p>
        </div>

        <div className={styles.contactLinksContainer}>
          <a
            href="https://www.instagram.com/hnaxz"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLinkCard}
          >
            <span className={styles.contactIcon}>📸</span>
            <span className={styles.contactLabel}>Instagram</span>
            <span className={styles.contactUsername}>@hnaxz</span>
          </a>

          <a
            href="https://wa.me/6282322493182?text=Halo%20Nana%20Bites,%20saya%20ingin%20tanya%20tentang%20cookies"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.contactLinkCard} ${styles.whatsappCard}`}
          >
            <span className={styles.contactIcon}>💬</span>
            <span className={styles.contactLabel}>WhatsApp</span>
            <span className={styles.contactNumber}>+62 823 2249 3182</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>Nana Bites</div>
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
          &copy; {new Date().getFullYear()} Nana Bites. Dibuat dengan sepenuh
          hati.
        </div>
      </footer>
    </main>
  );
}
