import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaRobot, FaTimes, FaPaperPlane, FaTools,
  FaShoppingCart, FaTruck, FaQuestionCircle,
  FaPhoneAlt, FaEnvelope, FaChevronDown
} from 'react-icons/fa';

const BOT_NAME = 'Dinidu Assistant';

const QUICK_REPLIES = [
  { label: '🛒 Browse Products', action: 'products' },
  { label: '🚚 Shipping Info', action: 'shipping' },
  { label: '↩️ Returns Policy', action: 'returns' },
  { label: '💳 Payment Methods', action: 'payment' },
  { label: '📞 Contact Us', action: 'contact' },
];

const BOT_RESPONSES = {
  greeting: {
    text: `Hi there! 👋 I'm the **Dinidu Hardware Assistant**. I can help you with products, orders, shipping, and more. What can I do for you today?`,
    quickReplies: QUICK_REPLIES,
  },
  products: {
    text: `🔧 We carry a huge range of hardware tools and equipment including:\n\n• **Power Tools** – drills, grinders, saws\n• **Hand Tools** – spanners, hammers, screwdrivers\n• **Electrical** – wiring, switches, fittings\n• **Plumbing** – pipes, fittings, valves\n• **Safety Gear** – helmets, gloves, goggles\n• **Fasteners** – bolts, nuts, anchors\n\nBrowse our full catalog!`,
    action: { label: '🛒 View All Products', path: '/products' },
    quickReplies: [
      { label: '⬅️ Back', action: 'greeting' },
      { label: '🔍 Search Products', action: 'search' },
    ],
  },
  shipping: {
    text: `🚚 **Shipping Information:**\n\n• **Free Delivery** on orders over Rs. 5,000\n• Standard delivery: **Rs. 350**\n• Delivery time: **2–5 business days**\n• We deliver to **all districts** in Sri Lanka\n• Colombo orders may arrive **same day**\n\nTrack your order from your Order History page.`,
    quickReplies: [
      { label: '⬅️ Back', action: 'greeting' },
      { label: '📦 My Orders', action: 'orders' },
    ],
  },
  returns: {
    text: `↩️ **Returns & Refunds Policy:**\n\n• Returns accepted within **30 days** of purchase\n• Item must be **unused and in original packaging**\n• **Defective items** will be replaced or refunded\n• Contact us first before returning\n• Refunds processed within **5–7 business days**\n\nFor returns, call us or send an email.`,
    quickReplies: [
      { label: '⬅️ Back', action: 'greeting' },
      { label: '📞 Contact Us', action: 'contact' },
    ],
  },
  payment: {
    text: `💳 **Payment Methods We Accept:**\n\n✅ **Cash on Delivery** – Pay when you receive\n✅ **Bank Transfer** – Transfer before delivery\n🔜 **Credit/Debit Card** – Coming soon\n🔜 **Mobile Payment** – eZ Cash, mCash soon\n\nAll transactions are 100% secure.`,
    quickReplies: [
      { label: '⬅️ Back', action: 'greeting' },
      { label: '🛒 Shop Now', action: 'products' },
    ],
  },
  contact: {
    text: `📞 **Get in Touch:**\n\n📱 **Phone:** +94 77 123 4567\n📧 **Email:** support@diniduhardware.lk\n🕐 **Hours:** Mon–Sat, 8am–6pm\n📍 **Location:** Colombo, Sri Lanka\n\nWe're happy to help you find the right tool!`,
    quickReplies: [
      { label: '⬅️ Back', action: 'greeting' },
      { label: '🛒 Browse Products', action: 'products' },
    ],
  },
  orders: {
    text: `📦 You can view all your past orders and track delivery status from **My Orders** page.`,
    action: { label: '📦 My Orders', path: '/orders' },
    quickReplies: [
      { label: '⬅️ Back', action: 'greeting' },
    ],
  },
  search: {
    text: `🔍 Use the **search bar at the top** of the page to find any product by name or brand. You can also filter by category and price range on the Products page.`,
    action: { label: '🔍 Search Products', path: '/products' },
    quickReplies: [
      { label: '⬅️ Back', action: 'greeting' },
    ],
  },
};

const matchResponse = (input) => {
  const t = input.toLowerCase();
  if (t.match(/hi|hello|hey|hola|greet/)) return 'greeting';
  if (t.match(/product|tool|drill|hammer|saw|screw|equipment|catalog|shop|buy/)) return 'products';
  if (t.match(/ship|deliver|fast|time|how long|track/)) return 'shipping';
  if (t.match(/return|refund|exchange|defect|broken/)) return 'returns';
  if (t.match(/pay|cash|card|transfer|method|bank/)) return 'payment';
  if (t.match(/contact|phone|call|email|support|help|reach/)) return 'contact';
  if (t.match(/order|my order|history|purchase/)) return 'orders';
  if (t.match(/search|find|look/)) return 'search';
  return null;
};

const parseText = (text) =>
  text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
      p.startsWith('**') ? <strong key={j}>{p.slice(2, -2)}</strong> : p
    );
    return <span key={i}>{parts}<br /></span>;
  });

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', key: 'greeting' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const endRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open && !minimized) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, minimized]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { from: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const respKey = matchResponse(text);
      const botMsg = respKey
        ? { from: 'bot', key: respKey }
        : {
            from: 'bot',
            text: `🤔 I'm not sure about that. Here are some things I can help with:`,
            quickReplies: QUICK_REPLIES,
          };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 800);
  };

  const handleQuickReply = (action) => {
    const resp = BOT_RESPONSES[action];
    if (!resp) return;
    const userLabel = QUICK_REPLIES.find((q) => q.action === action)?.label ||
      action.charAt(0).toUpperCase() + action.slice(1);
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: userLabel },
    ]);
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: 'bot', key: action }]);
      setTyping(false);
    }, 600);
  };

  const handleNavAction = (path) => {
    navigate(path);
    setOpen(false);
  };

  const renderBotMessage = (msg) => {
    const resp = msg.key ? BOT_RESPONSES[msg.key] : null;
    const text = resp ? resp.text : msg.text;
    const qr = resp ? resp.quickReplies : msg.quickReplies;
    const action = resp?.action;
    return (
      <div className="chat-msg bot-msg">
        <div className="chat-bot-avatar"><FaRobot /></div>
        <div className="chat-bubble-wrapper">
          <div className="chat-bubble bot-bubble">{parseText(text)}</div>
          {action && (
            <button className="chat-action-btn" onClick={() => handleNavAction(action.path)}>
              {action.label}
            </button>
          )}
          {qr && (
            <div className="chat-quick-replies">
              {qr.map((q) => (
                <button key={q.action} className="chat-quick-reply" onClick={() => handleQuickReply(q.action)}>
                  {q.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        className={`chatbot-toggle ${open ? 'active' : ''}`}
        onClick={() => { setOpen(!open); setMinimized(false); }}
        title="Chat with us"
      >
        {open ? <FaTimes /> : <FaRobot />}
        {!open && <span className="chatbot-pulse" />}
      </button>

      {/* Chat Window */}
      {open && (
        <div className={`chatbot-window ${minimized ? 'minimized' : ''}`}>
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar"><FaRobot /></div>
              <div>
                <strong>{BOT_NAME}</strong>
                <span className="chatbot-online"><span className="online-dot" /> Online</span>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button onClick={() => setMinimized(!minimized)} className="chat-ctrl-btn">
                <FaChevronDown style={{ transform: minimized ? 'rotate(180deg)' : 'none' }} />
              </button>
              <button onClick={() => setOpen(false)} className="chat-ctrl-btn">
                <FaTimes />
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Messages */}
              <div className="chatbot-messages">
                {messages.map((msg, i) => (
                  <div key={i}>
                    {msg.from === 'bot'
                      ? renderBotMessage(msg)
                      : (
                        <div className="chat-msg user-msg">
                          <div className="chat-bubble user-bubble">{msg.text}</div>
                        </div>
                      )
                    }
                  </div>
                ))}
                {typing && (
                  <div className="chat-msg bot-msg">
                    <div className="chat-bot-avatar"><FaRobot /></div>
                    <div className="chat-bubble bot-bubble typing-indicator">
                      <span /><span /><span />
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* Input */}
              <div className="chatbot-input-area">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                  placeholder="Type a message..."
                  className="chatbot-input"
                />
                <button
                  onClick={() => sendMessage(input)}
                  className="chatbot-send-btn"
                  disabled={!input.trim()}
                >
                  <FaPaperPlane />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
