import React from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, Instagram, MapPin, Clock, Phone, MessageCircle, Sparkles, Gem, Heart } from 'lucide-react';
import './style.css';

const waNumber = '918000000000'; // Replace with Harshdeep Jewellers' verified WhatsApp number
const collections = [
  { name: 'Bridal Jewellery', note: 'For the moments that become memories', img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85', tag: '01' },
  { name: 'Gold Classics', note: 'Timeless pieces for every occasion', img: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85', tag: '02' },
  { name: 'Diamond Edit', note: 'A little brilliance, every day', img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85', tag: '03' },
  { name: 'Everyday Elegance', note: 'Subtle details. Lasting beauty.', img: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85', tag: '04' }
];
const reveal = { hidden: { opacity:  0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22,.61,.36,1] } } };
function App(){
 const enquire = (item='your jewellery collection') => window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(`Hello Harshdeep Jewellers, I would like to enquire about ${item}. Please share more details.`)}`, '_blank');
 return <div>
  <div className="topline">A touch of tradition. A lifetime of elegance.</div>
  <header className="nav"><a className="brand" href="#home"><span className="brandmark"><Gem size={21}/></span><span>HARSHDEEP<small>JEWELLERS</small></span></a><nav><a href="#collections">Collections</a><a href="#story">Our Story</a><a href="#visit">Visit Us</a></nav><button className="navcta" onClick={()=>enquire()}>Enquire <ArrowUpRight size={16}/></button><button className="mobilemenu" aria-label="Menu"><Menu/></button></header>
  <main>
   <section className="hero" id="home"><div className="heroimage"/><div className="hero-shade"/><motion.div className="hero-content" initial="hidden" animate="show" variants={reveal}><div className="eyebrow"><span/> THE ART OF FINE JEWELLERY</div><h1>Made to be<br/><i>cherished.</i></h1><p>Discover jewellery that celebrates your story — from everyday grace to once-in-a-lifetime moments.</p><div className="hero-actions"><a className="goldbtn" href="#collections">Explore Collections <ArrowUpRight size={17}/></a><a className="textlink" href="#story">Discover our story</a></div></motion.div><div className="hero-bottom"><span>TIMELESS BEAUTY · SINCE GENERATIONS</span><span>01 — 04</span></div></section>
   <section className="intro" id="story"><motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="intro-label"> <span>01 / THE HARSHDEEP TOUCH</span><Sparkles size={18}/></motion.div><motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} className="intro-copy"><h2>Jewellery is more than an ornament.<br/><i>It is a feeling.</i></h2><p>At Harshdeep Jewellers, every piece is an expression of beauty, celebration and personal style. Explore a thoughtfully presented collection and find something that feels truly yours.</p></motion.div></section>
   <section className="collections" id="collections"><div className="sectionhead"><div><span className="kicker">02 / FIND YOUR FOREVER</span><h2>Explore our <i>collections</i></h2></div><p>Pieces for every chapter,<br/>crafted to stay with you.</p></div><div className="collection-grid">{collections.map((c,i)=><motion.article className="collection-card" key={c.name} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.65,delay:i*.1}}><button onClick={()=>enquire(c.name)} className="imagebutton" aria-label={`Enquire about ${c.name}`}><img src={c.img} alt={`${c.name} jewellery inspiration`}/><span className="roundarrow"><ArrowUpRight/></span></button><div className="cardmeta"><span>{c.tag} / COLLECTION</span><span>✦</span></div><h3>{c.name}</h3><p>{c.note}</p></motion.article>)}</div><p className="disclaimer">Collection images are visual references for this website demo. Actual designs and availability should be confirmed with the store.</p></section>
   <section className="quote"><div className="quoteornament">✳</div><p>“The most beautiful things are<br/><i>the ones that mean something.”</i></p><span>THE HARSHDEEP EXPERIENCE</span></section>
   <section className="visit" id="visit"><div className="visit-image"/><div className="visit-copy"><span className="kicker">03 / WE WOULD LOVE TO SEE YOU</span><h2>Your next<br/><i>treasure awaits.</i></h2><p>Have a design in mind or looking for something special? Connect with us and our team will be happy to help.</p><div className="details"><div><MapPin/><span><b>Find our store</b><small>Store address to be added</small></span></div><div><Clock/><span><b>Store timings</b><small>Timings to be confirmed</small></span></div><div><Phone/><span><b>Call / WhatsApp</b><small>Contact number to be added</small></span></div></div><button className="goldbtn" onClick={()=>enquire('a store visit or jewellery enquiry')}>Connect on WhatsApp <MessageCircle size={17}/></button></div></section>
  </main><footer><a className="brand footbrand" href="#home"><span className="brandmark"><Gem size={20}/></span><span>HARSHDEEP<small>JEWELLERS</small></span></a><p>Timeless elegance. Personal stories.</p><div className="social"><a href="#visit" aria-label="Instagram link placeholder"><Instagram/></a><a href="#home" aria-label="Back to top"><Heart/></a></div><small className="copyright">© {new Date().getFullYear()} Harshdeep Jewellers. Website concept demo.</small></footer>
 </div>
}

createRoot(document.getElementById('root')).render(<App/>);
