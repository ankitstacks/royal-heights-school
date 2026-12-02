
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Eye,
  Heart,
  Target,
  Sparkles,
  Quote,
  GraduationCap,
} from "lucide-react";
import "./About.css";

const FOUNDER_NAME = "RAJENDRA SINGH";

const FOUNDER_PHOTO =
  "https://res.cloudinary.com/trcybfpw/image/upload/v1796188443/file_00000000f2c88208a0d0548e0b47083f_1.png";

const values = [
  {
    icon: Eye,
    title: "Our Vision",
    text: "To nurture confident, curious and responsible learners who are prepared to contribute positively to society.",
  },
  {
    icon: Target,
    title: "Our Mission",
    text: "To provide meaningful learning experiences that develop knowledge, creativity, discipline and independent thinking.",
  },
  {
    icon: Heart,
    title: "Our Values",
    text: "Respect, honesty, kindness, responsibility and a lifelong commitment to learning guide our school community.",
  },
];

export default function VisionMission() {
  return (
    <div className="about-inner-page">
      {/* Navigation */}
      <header className="about-inner-nav">
        <a href="/#home" className="about-inner-brand">
          <img src="/images/logo.jpeg" alt="Royal Heights logo" />

          <span>
            <strong>ROYAL HEIGHTS</strong>
            <small>HIGHER SECONDARY SCHOOL</small>
          </span>
        </a>

        <a href="/#home" className="about-back-link">
          <ArrowLeft size={16} />
          Back to Home
        </a>
      </header>

      {/* Hero */}
      <section className="about-inner-hero">
        <motion.div
          className="about-inner-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="about-inner-eyebrow">
            <Sparkles size={15} />
            OUR SCHOOL · OUR PURPOSE
          </span>

          <h1>Vision &amp; Mission</h1>

          <p>
            Building a learning environment where every student is encouraged
            to discover, grow and create a brighter future.
          </p>

          <a href="#our-values" className="about-inner-button">
            Discover Our Values
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </section>

      <main className="about-inner-content">

        {/* Founder Section */}
        <section
          className="founder-section"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(280px, 0.85fr) minmax(0, 1.15fr)",
            gap: "42px",
            alignItems: "center",
            padding: "65px 0",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              position: "relative",
              minHeight: "480px",
              overflow: "hidden",
              borderRadius: "20px",
              background: "#4b1922",
              boxShadow: "0 20px 50px rgba(55, 20, 25, 0.15)",
            }}
          >
            <img
              src={FOUNDER_PHOTO}
              alt={`${FOUNDER_NAME}, Founder of Royal Heights Higher Secondary School`}
              loading="lazy"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 25%",
              }}
            />

            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(43,12,20,0.96) 0%, rgba(43,12,20,0.35) 42%, transparent 75%)",
              }}
            />

            <div
              style={{
                position: "absolute",
                top: "25px",
                left: "25px",
                width: "62px",
                height: "62px",
                display: "grid",
                placeItems: "center",
                color: "#f3c879",
                background: "rgba(65,20,29,0.8)",
                border: "1px solid rgba(243,200,121,0.45)",
                borderRadius: "18px",
                backdropFilter: "blur(8px)",
              }}
            >
              <GraduationCap size={30} />
            </div>

            <div
              style={{
                position: "absolute",
                left: "28px",
                right: "25px",
                bottom: "28px",
                color: "#fff",
              }}
            >
              <span
                style={{
                  display: "block",
                  color: "#f3c879",
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "12px",
                }}
              >
                THE FOUNDATION OF OUR JOURNEY
              </span>

              <h2
                style={{
                  color: "#fff",
                  fontSize: "clamp(28px, 3vw, 38px)",
                  lineHeight: 1.2,
                  margin: "0 0 10px",
                }}
              >
                {FOUNDER_NAME}
              </h2>

              <p
                style={{
                  color: "#f3c879",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  fontSize: "14px",
                  margin: 0,
                }}
              >
                FOUNDER
              </p>

              <div
                style={{
                  width: "55px",
                  height: "3px",
                  background: "#f3c879",
                  marginTop: "18px",
                  borderRadius: "5px",
                }}
              />
            </div>
          </motion.div>

          <motion.article
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="about-inner-kicker">
              THE VISION BEHIND ROYAL HEIGHTS
            </span>

            <h2
              style={{
                fontSize: "clamp(30px, 3vw, 42px)",
                lineHeight: 1.2,
                margin: "15px 0 22px",
              }}
            >
              A Foundation Built on Education and Values.
            </h2>

            <p>
              Every great institution begins with a vision. At Royal Heights
              Higher Secondary School, our journey is inspired by the belief
              that education can open doors to knowledge, confidence and
              opportunity.
            </p>

            <p>
              Our aim is to create a learning environment where students are
              encouraged to think independently, develop strong character and
              discover their abilities. We believe that meaningful education
              goes beyond textbooks and prepares children for life.
            </p>

            <p>
              With a commitment to learning, discipline and values, we
              continue to work towards a brighter future for every student
              and the wider school community.
            </p>

            <div
              style={{
                borderTop: "1px solid #eadccf",
                marginTop: "25px",
                paddingTop: "20px",
              }}
            >
              <span style={{ color: "#967e70", fontSize: "14px" }}>
                With a vision for tomorrow,
              </span>

              <strong
                style={{
                  display: "block",
                  color: "#7d2635",
                  fontFamily: "Georgia, serif",
                  fontSize: "25px",
                  marginTop: "7px",
                }}
              >
                {FOUNDER_NAME}
              </strong>

              <small style={{ color: "#967e70" }}>
                Founder, Royal Heights Higher Secondary School
              </small>
            </div>
          </motion.article>
        </section>

        {/* Vision Mission Intro */}
        <div className="about-inner-intro">
          <span className="about-inner-kicker">
            THE ROYAL HEIGHTS APPROACH
          </span>

          <h2>Education beyond the classroom.</h2>

          <p>
            At Royal Heights Higher Secondary School, we believe that education
            is about more than academic achievement. It is also about developing
            confidence, character, curiosity and the ability to work with others.
          </p>
        </div>

        {/* Vision, Mission and Values */}
        <div className="about-inner-cards" id="our-values">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="about-inner-card"
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <span className="about-inner-icon">
                  <Icon size={25} />
                </span>

                <span className="about-inner-number">
                  0{index + 1}
                </span>

                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            );
          })}
        </div>

        {/* Quote */}
        <section className="about-inner-quote">
          <Compass size={30} />

          <p>
            Every learner has potential. Our purpose is to encourage that
            potential through knowledge, guidance and meaningful experiences.
          </p>

          <span>
            ROYAL HEIGHTS HIGHER SECONDARY SCHOOL · ZIRAPUR
          </span>
        </section>

        {/* Bottom Navigation */}
        <div className="about-inner-bottom">
          <div>
            <span className="about-inner-kicker">EXPLORE MORE</span>
            <h2>Get to know our school.</h2>
          </div>

          <div className="about-inner-bottom-links">
            <a href="/about/director-message">
              Director's Message <ArrowRight size={16} />
            </a>

            <a href="/about/principal-message">
              Principal's Message <ArrowRight size={16} />
            </a>

            <a href="/about/leadership">
              Leadership Team <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="about-inner-footer">
        <strong>ROYAL HEIGHTS</strong>

        <span>
          Higher Secondary School · Zirapur, Madhya Pradesh
        </span>

        <a href="/#contact">
          Contact the School <ArrowRight size={15} />
        </a>
      </footer>

      {/* Responsive founder layout */}
      <style>{`
        @media (max-width: 760px) {
          .founder-section {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            padding: 40px 0 !important;
          }

          .founder-section > div:first-child {
            min-height: 420px !important;
          }
        }
      `}</style>
    </div>
  );
}
