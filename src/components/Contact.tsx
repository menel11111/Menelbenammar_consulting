import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle, AlertCircle, Calendar } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [webhookUrl] = useState('https://meneellll.app.n8n.cloud/webhook-test/contact-form');
  const [showCalendar, setShowCalendar] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!webhookUrl) {
      alert('Please configure your n8n webhook URL in the form settings below.');
      return;
    }
    
    setStatus('sending');
    
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          interest: formData.interest || 'General Inquiry',
          message: formData.message,
          timestamp: new Date().toISOString(),
        }),
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', interest: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Whether you need automation, AI-powered websites, or strategic consulting - let's talk ✨
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <a
            href="mailto:mbenammar124@gmail.com"
            className="flex items-center gap-4 p-6 bg-white rounded-3xl border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">Email</div>
              <div className="text-slate-900 font-medium text-sm">mbenammar124@gmail.com</div>
            </div>
          </a>
          
          <a
            href="tel:+971552144084"
            className="flex items-center gap-4 p-6 bg-white rounded-3xl border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">Call Me</div>
              <div className="text-slate-900 font-medium text-sm">+971 55 214 4084</div>
            </div>
          </a>
          
          <a
            href="https://wa.me/971552144084"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 bg-white rounded-3xl border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">WhatsApp</div>
              <div className="text-slate-900 font-medium text-sm">+971 55 214 4084</div>
            </div>
          </a>
          
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="flex items-center gap-4 p-6 bg-gradient-to-br from-pink-400 to-purple-400 rounded-3xl border-2 border-pink-400 hover:shadow-xl transition-all group text-white"
          >
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Calendar className="w-7 h-7 text-pink-500" />
            </div>
            <div className="text-left">
              <div className="text-sm text-pink-100 mb-1">Free Consultation</div>
              <div className="font-medium text-sm">Book 30 Minutes</div>
            </div>
          </button>
        </div>

        {/* Cal.com Booking Calendar */}
        {showCalendar && (
          <div className="mb-12 bg-white rounded-3xl p-8 shadow-2xl border-2 border-purple-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Book Your Free Consultation
              </h3>
              <button
                onClick={() => setShowCalendar(false)}
                className="text-slate-400 hover:text-slate-600 text-3xl leading-none"
                aria-label="Close calendar"
              >
                ×
              </button>
            </div>
            <div className="w-full">
              <iframe
                src="https://cal.com/manelbenammar/30min"
                width="100%"
                height="700"
                frameBorder="0"
                className="rounded-2xl"
                title="Book a consultation"
              />
            </div>
          </div>
        )}
        
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-pink-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                Name <span className="text-pink-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent"
                placeholder="Your name"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email <span className="text-pink-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent"
                placeholder="your.email@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="interest" className="block text-sm font-medium text-slate-700 mb-2">
                I'm interested in
              </label>
              <select
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent bg-white"
              >
                <option value="">Select an option...</option>
                <option value="Automation">Automation</option>
                <option value="AI Website">AI Website</option>
                <option value="Consulting">Consulting</option>
                <option value="Full Project">Full Project</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                Tell me about your project <span className="text-pink-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-transparent resize-none"
                placeholder="Share your project details, challenges, or goals..."
              />
            </div>
            
            {status === 'success' && (
              <div className="flex items-center gap-2 p-4 bg-green-50 text-green-700 rounded-2xl border-2 border-green-200">
                <CheckCircle className="w-5 h-5" />
                <span>Message sent successfully! I'll get back to you soon. 💌</span>
              </div>
            )}
            
            {status === 'error' && (
              <div className="flex items-center gap-2 p-4 bg-red-50 text-red-700 rounded-2xl border-2 border-red-200">
                <AlertCircle className="w-5 h-5" />
                <span>Failed to send message. Please try again or email me directly.</span>
              </div>
            )}
            
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-5 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg font-medium"
            >
              {status === 'sending' ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Let's Build Something Amazing
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}