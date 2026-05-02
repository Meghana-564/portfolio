import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <SectionHeading title="Get In Touch" subtitle="Let's connect" />

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto mt-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass p-8 rounded-3xl h-full flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500"></div>
              
              <h3 className="text-3xl font-bold font-sora mb-6 text-foreground">
                Let's talk about your next project.
              </h3>
              <p className="text-foreground/70 mb-10">
                I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm text-foreground/50 font-medium mb-1">Email</h4>
                    <a href="mailto:karpurapumeghana@gmail.com" className="text-foreground hover:text-primary transition-colors text-lg font-medium break-all">
                      karpurapumeghana@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm text-foreground/50 font-medium mb-1">Location</h4>
                    <p className="text-foreground text-lg font-medium">
                      Andhra Pradesh, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <FaPhoneAlt size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm text-foreground/50 font-medium mb-1">Phone</h4>
                    <p className="text-foreground text-lg font-medium">
                      +91 9063033548
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass p-8 md:p-10 rounded-3xl space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-foreground/70 font-medium ml-1">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b-2 border-gray-400/30 px-2 py-3 text-foreground focus:outline-none focus:border-primary transition-all rounded-none"
                    placeholder="Meghana Karpurapu"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-foreground/70 font-medium ml-1">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b-2 border-gray-400/30 px-2 py-3 text-foreground focus:outline-none focus:border-primary transition-all rounded-none"
                    placeholder="karpurapumeghana@gmail.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm text-foreground/70 font-medium ml-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-transparent border-b-2 border-gray-400/30 px-2 py-3 text-foreground focus:outline-none focus:border-primary transition-all rounded-none resize-none"
                  placeholder="Hello I'd like to talk about..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-bold font-sora flex items-center justify-center gap-2 transition-all duration-300 ${
                  isSubmitted 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                    : 'bg-gradient-to-r from-primary to-secondary text-background hover:shadow-[0_0_20px_rgba(0,242,254,0.3)] hover:scale-[1.02]'
                }`}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-background/30 border-t-background rounded-full animate-spin"></div>
                ) : isSubmitted ? (
                  'Message Sent Successfully!'
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
