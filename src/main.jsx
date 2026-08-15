import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const contact = {
  phone: '040 500 0072',
  phoneLink: 'tel:+358405000072',
  email: 'veikko.kokkonen@saunalahti.fi',
  address: 'Lehtiniementie 28 c/o Kokkonen, 21600 Parainen',
  map: 'https://www.fonecta.fi/kartat/60.317451,22.35342?address=Lehtiniementie%2028%20c/o%20Kokkonen%2021600%20PARAINEN&edsacid=ofs-finder-profile-location'
};

function Mark() {
  return <span className="mark" aria-hidden="true"><i></i><i></i><i></i></span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });

  const onSubmit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    setSubmitted(true);
  };
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  return <>
    <a className="skip" href="#main">Siirry sisältöön</a>
    <header className="site-header">
      <a href="#alku" className="brand" aria-label="Konsultointi Kokkonen, etusivu"><Mark /><span>Konsultointi<br /><strong>Kokkonen</strong></span></a>
      <button className="menu-button" aria-label="Avaa valikko" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span></button>
      <nav className={menuOpen ? 'open' : ''} aria-label="Päävalikko">
        <a onClick={() => setMenuOpen(false)} href="#palvelut">Palvelut</a>
        <a onClick={() => setMenuOpen(false)} href="#meista">Meistä</a>
        <a onClick={() => setMenuOpen(false)} href="#yhteystiedot">Yhteystiedot</a>
      </nav>
      <a className="header-cta" href="#yhteystiedot">Ota yhteyttä <span>↗</span></a>
    </header>

    <main id="main">
      <section className="hero" id="alku">
        <div className="hero-copy reveal">
          <p className="eyebrow">Tilitoimisto · Parainen</p>
          <h1>Selkeämpää talouden hallintaa.</h1>
          <p className="hero-lead">Konsultointi Kokkonen tarjoaa tilitoimiston palveluita. <span>[Yrityksen lyhyt esittely ja palvelulupaus tähän.]</span></p>
          <div className="actions">
            <a className="button primary" href="#yhteystiedot">Keskustellaan tarpeestasi <span>→</span></a>
            <a className="text-link" href={`mailto:${contact.email}`}>Lähetä sähköpostia <span>↗</span></a>
          </div>
        </div>
        <div className="hero-image reveal">
          <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1500&q=85" alt="Talouden suunnittelua työpöydän ääressä" />
          <div className="hero-note"><span className="mini-dot"></span><p>[Yrityksen palvelulupaus<br />tähän]</p></div>
        </div>
        <div className="hero-side">KONSULTOINTI KOKKONEN · TILITOIMISTO</div>
      </section>

      <section className="intro wrap" aria-label="Konsultointi Kokkonen lyhyesti">
        <p className="intro-kicker">Talouden kumppani</p>
        <p className="intro-text">Kun yrityksen talous on järjestyksessä, arjelle jää enemmän tilaa. <span>[Lisätietoa yrityksen tavasta palvella ja toiminta-alueesta tähän.]</span></p>
        <a className="arrow-link" href="#meista">Tutustu meihin <b>→</b></a>
      </section>

      <section id="palvelut" className="services wrap">
        <div className="section-heading"><p className="eyebrow">Palvelut</p><h2>Tilitoimiston palvelut.</h2></div>
        <div className="service-grid">
          {[
            ['01', '[Palvelun nimi]', '[Palvelun kuvaus tähän.]'],
            ['02', '[Palvelun nimi]', '[Palvelun kuvaus tähän.]'],
            ['03', '[Palvelun nimi]', '[Palvelun kuvaus tähän.]'],
            ['04', '[Palvelun nimi]', '[Palvelun kuvaus tähän.]']
          ].map(([number, title, description]) => <article className="service-card" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p><a href="#yhteystiedot" aria-label={`Kysy lisää palvelusta: ${title}`}>→</a></article>)}
        </div>
      </section>

      <section className="principles">
        <div className="wrap principle-layout">
          <div><p className="eyebrow">Yhteistyön lähtökohdat</p><h2>Asiat, joista hyvä yhteistyö rakentuu.</h2></div>
          <div className="principle-list">
            <article><span>01</span><div><h3>Selkeä kokonaisuus</h3><p>[Kuvaus selkeästä asioinnista ja raportoinnista tähän.]</p></div></article>
            <article><span>02</span><div><h3>Tarpeiden kuuntelu</h3><p>[Kuvaus asiakkaan tilanteen huomioimisesta tähän.]</p></div></article>
            <article><span>03</span><div><h3>Sujuva yhteydenpito</h3><p>[Kuvaus yhteydenpidon tavoista ja käytännöistä tähän.]</p></div></article>
          </div>
        </div>
      </section>

      <section id="meista" className="about wrap">
        <div className="person-placeholder"><div className="portrait-icon">◌</div><p>Paikka yrittäjän kuvalle</p><span>Korvaa aidolla henkilökuvalla</span></div>
        <div className="about-copy"><p className="eyebrow">Meistä</p><h2>Konsultointi<br />Kokkonen.</h2><p>[Yrityksen ja yrittäjän esittely tähän. Kerro omin sanoin, millaista apua Konsultointi Kokkonen tarjoaa ja mikä tekee työskentelytavasta omannäköisen.]</p><div className="signature"><strong>[Yrittäjän nimi]</strong><span>[Titteli]</span></div></div>
      </section>

      <section className="process wrap">
        <div className="section-heading"><p className="eyebrow">Näin päästään alkuun</p><h2>Yksi askel kerrallaan.</h2></div>
        <ol><li><span>01</span><h3>Ota yhteyttä</h3><p>Jätä viesti tai soita.</p></li><li><span>02</span><h3>Kartoitetaan tarve</h3><p>[Kuvaus aloituskeskustelusta tähän.]</p></li><li><span>03</span><h3>Sovitaan jatkosta</h3><p>[Kuvaus palvelun aloituksesta tähän.]</p></li></ol>
      </section>

      <section id="yhteystiedot" className="contact-section">
        <div className="wrap contact-layout">
          <div className="contact-copy"><p className="eyebrow">Yhteystiedot</p><h2>Aloitetaan keskustelu.</h2><p>Ota yhteyttä puhelimitse, sähköpostitse tai alla olevalla lomakkeella.</p><div className="contact-details"><a href={contact.phoneLink}>{contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.map} target="_blank" rel="noreferrer">{contact.address} <span>↗</span></a></div></div>
          <form onSubmit={onSubmit} aria-label="Yhteydenottolomake">
            <div className="form-row"><label>Nimi <b>*</b><input required name="name" autoComplete="name" value={form.name} onChange={change} /></label><label>Sähköposti <b>*</b><input required type="email" name="email" autoComplete="email" value={form.email} onChange={change} /></label></div>
            <div className="form-row"><label>Puhelinnumero<input type="tel" name="phone" autoComplete="tel" inputMode="tel" value={form.phone} onChange={change} /></label><label>Yritys<input name="company" autoComplete="organization" value={form.company} onChange={change} /></label></div>
            <label>Viesti <b>*</b><textarea required name="message" rows="4" value={form.message} onChange={change}></textarea></label>
            {submitted && <p className="form-status" role="status">Kiitos! Tämä on mallilomake, joten viestiä ei lähetetty.</p>}
            <button className="button primary" type="submit" disabled={submitted}>{submitted ? 'Yhteydenotto vastaanotettu' : <>Lähetä yhteydenotto <span>→</span></>}</button>
          </form>
        </div>
      </section>
    </main>
    <footer><div className="wrap footer-top"><a href="#alku" className="brand"><Mark /><span>Konsultointi<br /><strong>Kokkonen</strong></span></a><div><p>Tilitoimisto</p><a href={contact.phoneLink}>{contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a></div><a className="footer-address" href={contact.map} target="_blank" rel="noreferrer">{contact.address} ↗</a></div><div className="disclaimer">Tämä on itsenäisesti laadittu verkkosivuluonnos, eikä se ole yrityksen virallinen verkkosivusto.</div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
