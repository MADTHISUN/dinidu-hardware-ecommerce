import { useState } from 'react';
import { toast } from 'react-toastify';
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock,
  FaPaperPlane, FaUser, FaHeadset, FaCommentDots,
  FaFacebook, FaInstagram, FaWhatsapp, FaYoutube,
  FaCheckCircle, FaTools, FaChevronDown
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const CONTACT_INFO = [
  { icon: <FaPhoneAlt />,    label: 'Call Us',    value: '0771068145',              sub: 'Mon – Sat, 8am – 6pm',      color: '#06D6A0', grad: 'linear-gradient(135deg,#06D6A0,#0ea472)', href: 'tel:+940771068145' },
  { icon: <FaEnvelope />,    label: 'Email Us',   value: 'diniduhardware30@gmail.com', sub: 'Reply within 24 hours',  color: '#ff6b35', grad: 'linear-gradient(135deg,#ff6b35,#f59e0b)', href: 'mailto:diniduhardware30@gmail.com' },
  { icon: <FaWhatsapp />,    label: 'WhatsApp',   value: '0771068145',              sub: 'Chat with us instantly',     color: '#25D366', grad: 'linear-gradient(135deg,#25D366,#128C7E)', href: 'https://wa.me/940771068145' },
  { icon: <FaMapMarkerAlt />,label: 'Visit Us',   value: 'No. 45, Main Street',     sub: 'Colombo 03, Sri Lanka',      color: '#6366f1', grad: 'linear-gradient(135deg,#6366f1,#8b5cf6)', href: 'https://maps.google.com' },
];

const HOURS = [
  { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM', open: true },
  { day: 'Saturday',        time: '9:00 AM – 4:00 PM', open: true },
  { day: 'Sunday',          time: 'Closed',             open: false },
  { day: 'Public Holidays', time: 'Closed',             open: false },
];

const SOCIALS = [
  { icon: <FaFacebook />,  label: 'Facebook',   href: 'https://facebook.com',      color: '#1877F2', bg: '#e8f0fe' },
  { icon: <FaInstagram />, label: 'Instagram',  href: 'https://instagram.com',     color: '#E1306C', bg: '#fce8ef' },
  { icon: <FaXTwitter />,  label: 'X / Twitter',href: 'https://twitter.com',       color: '#14171A', bg: '#f0f0f0' },
  { icon: <FaYoutube />,   label: 'YouTube',    href: 'https://youtube.com',       color: '#FF0000', bg: '#ffe8e8' },
  { icon: <FaWhatsapp />,  label: 'WhatsApp',   href: 'https://wa.me/940771068145', color: '#25D366', bg: '#e8f9ed' },
];

const FAQ = [
  { q: 'Do you offer free delivery?',   a: 'Yes! All orders over Rs. 5,000 qualify for free delivery island-wide across Sri Lanka.' },
  { q: 'What is your return policy?',   a: 'We accept returns within 30 days of purchase. Items must be unused and in original packaging.' },
  { q: 'Do you provide warranty?',      a: 'All branded tools come with manufacturer warranty. Please check individual product pages for details.' },
  { q: 'Can I place bulk orders?',      a: 'Absolutely! Contact us directly for bulk pricing, wholesale rates, and custom orders.' },
  { q: 'How can I track my order?',     a: 'Once your order ships, you\'ll receive an SMS and email with a tracking link.' },
];

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Please fill in all required fields.'); return; }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSending(false); setSent(true);
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.06)} }
        .cp-input:focus { outline:none; border-color:#ff6b35 !important; box-shadow:0 0 0 3px rgba(255,107,53,0.15) !important; }
        .cp-input::placeholder { color:#94a3b8; }
        .contact-card-item:hover { transform:translateY(-6px) !important; box-shadow:0 20px 40px rgba(0,0,0,0.12) !important; }
        .social-btn:hover { transform:translateX(4px); }
        .faq-btn:hover { background:#f1f5f9 !important; }
        .cp-submit:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 24px rgba(255,107,53,0.4) !important; }
        .cp-submit:disabled { opacity:0.7; cursor:not-allowed; }
        .stat-card:hover { transform:translateY(-4px); }
        @keyframes spin { to{transform:rotate(360deg)} }
      `}</style>

      {/* ── Hero ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        padding: '5rem 2rem 6rem', position: 'relative', overflow: 'hidden',
      }}>
        {/* Blobs */}
        <div style={{ position:'absolute', top:'-80px', right:'-80px', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle,rgba(255,107,53,0.25) 0%,transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:'-60px', left:'-40px', width:'320px', height:'320px', borderRadius:'50%', background:'radial-gradient(circle,rgba(99,102,241,0.2) 0%,transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'40%', left:'50%', width:'200px', height:'200px', borderRadius:'50%', background:'radial-gradient(circle,rgba(6,214,160,0.12) 0%,transparent 70%)', pointerEvents:'none' }} />

        {/* Shimmer top bar */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:'3px', background:'linear-gradient(90deg,#ff6b35,#f59e0b,#6366f1,#06D6A0,#ff6b35)', backgroundSize:'300% 100%', animation:'shimmer 4s linear infinite' }} />

        <div style={{ maxWidth:'900px', margin:'0 auto', textAlign:'center', position:'relative' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem', background:'rgba(255,107,53,0.12)', border:'1px solid rgba(255,107,53,0.3)', borderRadius:'999px', padding:'0.4rem 1.25rem', marginBottom:'1.5rem', color:'#ff6b35', fontSize:'0.8rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em' }}>
            <FaHeadset /> Customer Support
          </div>
          <h1 style={{ color:'#fff', fontSize:'clamp(2.2rem,5vw,3.75rem)', fontWeight:900, margin:'0 0 1rem', letterSpacing:'-0.02em', lineHeight:1.1 }}>
            We're Here to{' '}
            <span style={{ background:'linear-gradient(90deg,#ff6b35,#f59e0b)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
              Help You
            </span>
          </h1>
          <p style={{ color:'rgba(255,255,255,0.55)', fontSize:'1.1rem', maxWidth:'560px', margin:'0 auto 3rem', lineHeight:1.7 }}>
            Have a question, need expert advice, or want to track an order? Our friendly team is ready to assist you.
          </p>

          {/* Stats */}
          <div style={{ display:'flex', justifyContent:'center', gap:'1.5rem', flexWrap:'wrap' }}>
            {[['24h','Response Time','#ff6b35'],['25+','Years Experience','#f59e0b'],['5,000+','Happy Customers','#06D6A0'],['4.9★','Customer Rating','#6366f1']].map(([num, label, color]) => (
              <div key={label} className="stat-card" style={{ background:'rgba(255,255,255,0.07)', backdropFilter:'blur(10px)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:'16px', padding:'1.25rem 1.75rem', minWidth:'120px', transition:'all 0.2s', cursor:'default' }}>
                <div style={{ fontSize:'1.75rem', fontWeight:900, color, marginBottom:'0.25rem' }}>{num}</div>
                <div style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.8rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Cards ── */}
      <div style={{ maxWidth:'1200px', margin:'-2.5rem auto 0', padding:'0 1.5rem', position:'relative', zIndex:2 }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:'1.25rem' }}>
          {CONTACT_INFO.map((c, i) => (
            <a key={i} href={c.href} target="_blank" rel="noreferrer"
              className="contact-card-item"
              style={{ background:'#fff', borderRadius:'20px', padding:'1.75rem 1.5rem', textDecoration:'none', display:'flex', alignItems:'flex-start', gap:'1rem', boxShadow:'0 4px 20px rgba(0,0,0,0.08)', border:'1px solid #f1f5f9', transition:'all 0.25s', animation:`fadeUp 0.4s ease ${i*0.1}s both` }}>
              <div style={{ width:'52px', height:'52px', borderRadius:'14px', background:c.grad, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'1.25rem', flexShrink:0, boxShadow:`0 6px 16px ${c.color}40` }}>
                {c.icon}
              </div>
              <div>
                <div style={{ fontSize:'0.72rem', fontWeight:800, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:'0.25rem' }}>{c.label}</div>
                <div style={{ fontWeight:800, color:'#0f172a', fontSize:'0.95rem', marginBottom:'0.2rem', wordBreak:'break-all' }}>{c.value}</div>
                <div style={{ color:'#64748b', fontSize:'0.8rem' }}>{c.sub}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* ── Main Grid ── */}
      <div style={{ maxWidth:'1200px', margin:'3rem auto', padding:'0 1.5rem' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 380px', gap:'2rem', alignItems:'start' }}>

          {/* ── Form Card ── */}
          <div style={{ background:'#fff', borderRadius:'24px', boxShadow:'0 4px 24px rgba(0,0,0,0.07)', border:'1px solid #f1f5f9', overflow:'hidden' }}>
            {/* Card header */}
            <div style={{ background:'linear-gradient(135deg,#0f0c29,#302b63)', padding:'2rem 2rem 1.75rem', position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'140px', height:'140px', borderRadius:'50%', background:'rgba(255,107,53,0.15)' }} />
              <div style={{ display:'flex', alignItems:'center', gap:'1rem', position:'relative' }}>
                <div style={{ width:'48px', height:'48px', borderRadius:'14px', background:'linear-gradient(135deg,#ff6b35,#f59e0b)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', color:'#fff', boxShadow:'0 6px 16px rgba(255,107,53,0.4)' }}>
                  <FaCommentDots />
                </div>
                <div>
                  <h2 style={{ color:'#fff', margin:0, fontSize:'1.35rem', fontWeight:800 }}>Send Us a Message</h2>
                  <p style={{ color:'rgba(255,255,255,0.5)', margin:0, fontSize:'0.875rem' }}>We'll respond within 24 hours</p>
                </div>
              </div>
            </div>

            <div style={{ padding:'2rem' }}>
              {sent ? (
                <div style={{ textAlign:'center', padding:'3rem 1rem' }}>
                  <div style={{ width:'80px', height:'80px', borderRadius:'50%', background:'linear-gradient(135deg,#06D6A0,#0ea472)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', fontSize:'2.5rem', color:'#fff', animation:'pulse 1.5s ease infinite' }}>
                    <FaCheckCircle />
                  </div>
                  <h3 style={{ color:'#0f172a', fontSize:'1.5rem', fontWeight:800, margin:'0 0 0.5rem' }}>Message Sent!</h3>
                  <p style={{ color:'#64748b', marginBottom:'2rem' }}>Our team will contact you within 24 hours.</p>
                  <button onClick={() => setSent(false)} style={{ padding:'0.8rem 2rem', background:'linear-gradient(135deg,#ff6b35,#f59e0b)', border:'none', borderRadius:'12px', color:'#fff', fontWeight:700, cursor:'pointer', fontSize:'0.95rem' }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                    {[
                      { icon:<FaUser/>, label:'Full Name', name:'name', type:'text', placeholder:'John Fernando', req:true },
                      { icon:<FaEnvelope/>, label:'Email Address', name:'email', type:'email', placeholder:'john@example.com', req:true },
                    ].map(f => (
                      <div key={f.name}>
                        <label style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.82rem', fontWeight:700, color:'#374151', marginBottom:'0.4rem' }}>
                          <span style={{ color:'#ff6b35' }}>{f.icon}</span> {f.label} {f.req && <span style={{ color:'#ef4444' }}>*</span>}
                        </label>
                        <input className="cp-input" name={f.name} type={f.type} value={form[f.name]} onChange={handleChange}
                          placeholder={f.placeholder} required={f.req}
                          style={{ width:'100%', padding:'0.75rem 1rem', border:'1.5px solid #e2e8f0', borderRadius:'12px', fontSize:'0.9rem', color:'#0f172a', boxSizing:'border-box', transition:'all 0.2s', background:'#f8fafc' }}
                        />
                      </div>
                    ))}
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                    <div>
                      <label style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.82rem', fontWeight:700, color:'#374151', marginBottom:'0.4rem' }}>
                        <span style={{ color:'#ff6b35' }}><FaPhoneAlt /></span> Phone <span style={{ color:'#94a3b8', fontWeight:400 }}>(optional)</span>
                      </label>
                      <input className="cp-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+94 77 123 4567"
                        style={{ width:'100%', padding:'0.75rem 1rem', border:'1.5px solid #e2e8f0', borderRadius:'12px', fontSize:'0.9rem', color:'#0f172a', boxSizing:'border-box', transition:'all 0.2s', background:'#f8fafc' }}
                      />
                    </div>
                    <div>
                      <label style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.82rem', fontWeight:700, color:'#374151', marginBottom:'0.4rem' }}>
                        <span style={{ color:'#ff6b35' }}><FaHeadset /></span> Subject
                      </label>
                      <select className="cp-input" name="subject" value={form.subject} onChange={handleChange}
                        style={{ width:'100%', padding:'0.75rem 1rem', border:'1.5px solid #e2e8f0', borderRadius:'12px', fontSize:'0.9rem', color:'#0f172a', boxSizing:'border-box', transition:'all 0.2s', background:'#f8fafc', appearance:'none' }}>
                        <option value="">Select a topic</option>
                        <option>Order Inquiry</option><option>Product Question</option>
                        <option>Return / Refund</option><option>Bulk / Wholesale Order</option>
                        <option>Warranty Claim</option><option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.82rem', fontWeight:700, color:'#374151', marginBottom:'0.4rem' }}>
                      <span style={{ color:'#ff6b35' }}><FaCommentDots /></span> Message <span style={{ color:'#ef4444' }}>*</span>
                    </label>
                    <textarea className="cp-input" name="message" value={form.message} onChange={handleChange}
                      placeholder="Tell us how we can help you..." rows={5} required maxLength={1000}
                      style={{ width:'100%', padding:'0.75rem 1rem', border:'1.5px solid #e2e8f0', borderRadius:'12px', fontSize:'0.9rem', color:'#0f172a', boxSizing:'border-box', transition:'all 0.2s', background:'#f8fafc', resize:'vertical', fontFamily:'inherit' }}
                    />
                    <div style={{ textAlign:'right', fontSize:'0.75rem', color:'#94a3b8', marginTop:'0.25rem' }}>{form.message.length} / 1000</div>
                  </div>

                  <button type="submit" className="cp-submit" disabled={sending}
                    style={{ width:'100%', padding:'1rem', background:'linear-gradient(135deg,#ff6b35,#f59e0b)', border:'none', borderRadius:'14px', color:'#fff', fontSize:'1rem', fontWeight:800, cursor:'pointer', transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.6rem', boxShadow:'0 4px 15px rgba(255,107,53,0.3)', letterSpacing:'0.01em' }}>
                    {sending
                      ? <><span style={{ width:'18px', height:'18px', border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%', animation:'spin 0.7s linear infinite', display:'inline-block' }} /> Sending…</>
                      : <><FaPaperPlane /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>

            {/* Hours */}
            <div style={{ background:'#fff', borderRadius:'20px', overflow:'hidden', boxShadow:'0 4px 20px rgba(0,0,0,0.07)', border:'1px solid #f1f5f9' }}>
              <div style={{ background:'linear-gradient(135deg,#6366f1,#8b5cf6)', padding:'1.25rem 1.5rem', display:'flex', alignItems:'center', gap:'0.75rem' }}>
                <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'1rem' }}><FaClock /></div>
                <h3 style={{ color:'#fff', margin:0, fontSize:'1rem', fontWeight:800 }}>Business Hours</h3>
              </div>
              <div style={{ padding:'1rem 1.5rem' }}>
                {HOURS.map((h, i) => (
                  <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.65rem 0', borderBottom: i < HOURS.length-1 ? '1px solid #f1f5f9' : 'none' }}>
                    <span style={{ color:'#64748b', fontSize:'0.875rem', fontWeight:500 }}>{h.day}</span>
                    <span style={{ fontWeight:800, fontSize:'0.875rem', color: h.open ? '#0f172a' : '#ef4444', background: h.open ? '#f0fdf4' : '#fef2f2', padding:'0.2rem 0.6rem', borderRadius:'999px' }}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div style={{ background:'#fff', borderRadius:'20px', overflow:'hidden', boxShadow:'0 4px 20px rgba(0,0,0,0.07)', border:'1px solid #f1f5f9' }}>
              <div style={{ background:'linear-gradient(135deg,#ff6b35,#f59e0b)', padding:'1.25rem 1.5rem', display:'flex', alignItems:'center', gap:'0.75rem' }}>
                <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'1rem' }}><FaHeadset /></div>
                <h3 style={{ color:'#fff', margin:0, fontSize:'1rem', fontWeight:800 }}>Follow Us</h3>
              </div>
              <div style={{ padding:'0.75rem 1.25rem' }}>
                {SOCIALS.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="social-btn"
                    style={{ display:'flex', alignItems:'center', gap:'0.85rem', padding:'0.75rem 0.5rem', borderBottom: i < SOCIALS.length-1 ? '1px solid #f8fafc':'none', textDecoration:'none', transition:'all 0.2s', borderRadius:'8px' }}>
                    <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:s.bg, display:'flex', alignItems:'center', justifyContent:'center', color:s.color, fontSize:'1.05rem' }}>{s.icon}</div>
                    <span style={{ fontWeight:700, color:'#374151', fontSize:'0.9rem' }}>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Urgent CTA */}
            <div style={{ background:'linear-gradient(135deg,#0f0c29,#302b63)', borderRadius:'20px', padding:'1.75rem 1.5rem', textAlign:'center', boxShadow:'0 8px 24px rgba(15,12,41,0.25)' }}>
              <div style={{ width:'56px', height:'56px', borderRadius:'16px', background:'linear-gradient(135deg,#ff6b35,#f59e0b)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem', fontSize:'1.4rem', color:'#fff', boxShadow:'0 8px 20px rgba(255,107,53,0.4)' }}><FaTools /></div>
              <h3 style={{ color:'#fff', margin:'0 0 0.5rem', fontSize:'1.05rem', fontWeight:800 }}>Need Urgent Help?</h3>
              <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.85rem', margin:'0 0 1.25rem' }}>Call us directly for immediate assistance.</p>
              <a href="tel:+940771068145"
                style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem', padding:'0.85rem', background:'linear-gradient(135deg,#ff6b35,#f59e0b)', borderRadius:'12px', color:'#fff', fontWeight:800, textDecoration:'none', fontSize:'0.95rem', boxShadow:'0 4px 15px rgba(255,107,53,0.35)' }}>
                <FaPhoneAlt /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Map ── */}
      <div style={{ maxWidth:'1200px', margin:'0 auto 3rem', padding:'0 1.5rem' }}>
        <div style={{ background:'#fff', borderRadius:'24px', overflow:'hidden', boxShadow:'0 4px 24px rgba(0,0,0,0.07)', border:'1px solid #f1f5f9' }}>
          <div style={{ background:'linear-gradient(135deg,#06D6A0,#0ea472)', padding:'1.5rem 2rem', display:'flex', alignItems:'center', gap:'1rem' }}>
            <div style={{ width:'44px', height:'44px', borderRadius:'12px', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'1.25rem' }}><FaMapMarkerAlt /></div>
            <div>
              <h2 style={{ color:'#fff', margin:0, fontSize:'1.2rem', fontWeight:800 }}>Find Our Store</h2>
              <p style={{ color:'rgba(255,255,255,0.7)', margin:0, fontSize:'0.875rem' }}>No. 45, Main Street, Colombo 03, Sri Lanka</p>
            </div>
          </div>
          <iframe
            title="Dinidu Hardware Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.81395541174!2d79.82118865!3d6.9218374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1700000000000"
            width="100%" height="380"
            style={{ border:0, display:'block' }}
            allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* ── FAQ ── */}
      <div style={{ maxWidth:'800px', margin:'0 auto 4rem', padding:'0 1.5rem' }}>
        <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
          <div style={{ display:'inline-block', background:'linear-gradient(135deg,rgba(255,107,53,0.1),rgba(245,158,11,0.1))', border:'1px solid rgba(255,107,53,0.2)', borderRadius:'999px', padding:'0.35rem 1rem', color:'#ff6b35', fontSize:'0.8rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:'0.75rem' }}>FAQ</div>
          <h2 style={{ fontSize:'2rem', fontWeight:900, color:'#0f172a', margin:'0 0 0.5rem', letterSpacing:'-0.02em' }}>Frequently Asked Questions</h2>
          <p style={{ color:'#64748b', fontSize:'1rem', margin:0 }}>Quick answers to the most common questions</p>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
          {FAQ.map((item, i) => (
            <div key={i} style={{ background:'#fff', borderRadius:'16px', overflow:'hidden', border:`1.5px solid ${openFaq===i ? '#ff6b35' : '#f1f5f9'}`, boxShadow: openFaq===i ? '0 4px 20px rgba(255,107,53,0.12)' : '0 2px 8px rgba(0,0,0,0.04)', transition:'all 0.2s' }}>
              <button className="faq-btn" onClick={() => setOpenFaq(openFaq===i ? null : i)}
                style={{ width:'100%', padding:'1.1rem 1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', background:'transparent', border:'none', cursor:'pointer', textAlign:'left', transition:'background 0.15s', borderRadius:'16px' }}>
                <span style={{ fontWeight:700, color:'#0f172a', fontSize:'0.95rem' }}>{item.q}</span>
                <span style={{ width:'28px', height:'28px', borderRadius:'8px', background: openFaq===i ? 'linear-gradient(135deg,#ff6b35,#f59e0b)' : '#f1f5f9', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all 0.25s', color: openFaq===i ? '#fff' : '#64748b' }}>
                  <FaChevronDown style={{ transition:'transform 0.25s', transform: openFaq===i ? 'rotate(180deg)' : 'rotate(0deg)', fontSize:'0.75rem' }} />
                </span>
              </button>
              {openFaq===i && (
                <div style={{ padding:'0 1.5rem 1.25rem', color:'#64748b', fontSize:'0.9rem', lineHeight:1.7, borderTop:'1px solid #f1f5f9' }}>
                  <div style={{ paddingTop:'0.75rem' }}>{item.a}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
