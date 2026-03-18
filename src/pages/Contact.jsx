import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact = () => {
  // Set page meta tags for SEO
  useEffect(() => {
    document.title = "Свяжитесь с IntoAny | Свяжитесь с нашей командой";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Свяжитесь со службой поддержки IntoAny. Обращайтесь к нам за запросами, предложениями о партнерстве или технической помощью с нашей платформой для веб-разработки и фриланса.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'контакты, поддержка, войти в контакт, запросы, партнерство, обслуживание клиентов, контактная форма, поддержка по электронной почте, справочная служба');
    }
    
    // Canonical tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.intoany.ru/contact';
    
    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', 'Свяжитесь с IntoAny - Поддержка и возможности партнерства');
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', 'У вас есть вопросы? Обращайтесь к нашей команде в IntoAny. Мы всегда готовы помочь с вопросами поддержки и партнерства.');
    
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      const newOgUrl = document.createElement('meta');
      newOgUrl.setAttribute('property', 'og:url');
      newOgUrl.setAttribute('content', 'https://www.intoany.ru/contact');
      document.head.appendChild(newOgUrl);
    } else {
      ogUrl.setAttribute('content', 'https://www.intoany.ru/contact');
    }
    
    // Add Schema.org structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Contact IntoAny',
      url: 'https://www.intoany.ru/contact',
      organization: {
        '@type': 'Organization',
        name: 'IntoAny',
        url: 'https://www.intoany.ru',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+1-800-INTOANY',
          contactType: 'Customer Support',
          email: 'intoany@mail.ru'
        }
      }
    });
    document.head.appendChild(script);
    
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  // Animation refs
  const [heroRef, heroVisible] = useScrollAnimation();
  const [introRef, introVisible] = useScrollAnimation();
  const [cardsRef, cardsVisible] = useScrollAnimation();
  const [formRef, formVisible] = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Clear previous error
    setError('');
    
    // Send form data to Flask backend
    const apiUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
    
    fetch(`${apiUrl}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        if (data.success) {
          console.log('Form submitted successfully:', data);
          setSubmitted(true);
          setTimeout(() => setSubmitted(false), 3000);
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          setError(data.error || 'Form submission failed');
        }
      })
      .catch(error => {
        console.error('Error submitting form:', error);
        setError('Server error. Please try again later.');
      });
  };

  const contactPoints = [
    {
      icon: <Mail />,
      title: "Электронная почта",
      details: ["intoany@vk.com", "intoany@mail.ru"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <MessageSquare />,
      title: "Темы для обратной связи",
      details: ["Обратная связь с веб-сайтом", "Запросы к контенту", "Конструктивные предложения"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <MapPin />,
      title: "Location",
      details: ["Russia", "Базируется в Самаре /Удаленно"],
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Перейти к содержанию
      </a>
      {/* Hero Section */}
      <header 
        ref={heroRef}
        className={`py-20 bg-gradient-to-r from-purple-600 to-indigo-600 ${
          heroVisible ? 'animate-fade-in-down' : 'opacity-0'
        }`}
        role="banner"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`inline-flex p-4 bg-white/10 rounded-2xl mb-6 ${
            heroVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <MessageSquare className="text-white" size={32} />
          </div>
          <h1 className={`text-5xl md:text-6xl font-bold text-white mb-6 ${
            heroVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
          }`}>
            связаться с нами
          </h1>
          <p className={`text-xl text-purple-100 max-w-3xl mx-auto ${
            heroVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'
          }`}>
            Мы здесь, чтобы помочь. Поделитесь своими мыслями, задайте вопросы или просто поздоровайтесь!
          </p>
        </div>
      </header>

      {/* Content */}
      <main id="main-content" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Introduction */}
            <div 
              ref={introRef}
              className={`bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 md:p-12 mb-16 ${
                introVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
            >
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                  Добро пожаловать на www.intoany.ru
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                  Мы всегда рады вас видеть. Хотите ли вы поделиться отзывами, задать вопросы или просто поздороваться, мы всегда рядом и готовы выслушать. В www.intoany.ru наши мысли и предложения помогают нам расти, совершенствоваться и предоставлять лучший опыт.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center space-x-3">
                      <MessageSquare className="text-purple-600 dark:text-purple-400" />
                      <span>Мы поможем вам с:</span>
                    </h3>
                    <ul className="space-y-4">
                      {[
                        "Отзывы о веб-сайте: Если у вас есть какие-либо мысли, мнения или комментарии по поводу нашего веб-сайта, его дизайна или функциональности, мы будем рады их услышать.",
                        "Запросы по содержанию: У вас есть вопросы или сомнения по поводу нашего контента?",
                        "Исправления или обновления: Если вы обнаружите в наших публикациях какую-либо информацию, которая покажется вам неверной, устаревшей или отсутствующей, сообщите нам об этом.",
                        "Предложения по дизайну: У вас есть идеи о том, как мы можем улучшить внешний вид или удобство использования нашего веб-сайта?",
                        "Предложения по улучшению: Мы всегда ищем способы улучшить www.intoany.ru.",
                        "Технические вопросы: Если вы столкнетесь с какими-либо ошибками или неполадками при использовании нашего сайта, пожалуйста, сообщите нам о них."
                      ].map((item, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                      Наша философия
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6">
                      Мы будем рады всем вашим комментариям, предложениям и проблемам, поскольку они помогают нам сделать www.intoany.ru лучшей платформой для всех.
                    </p>
                    <div className="space-y-4">
                      <p className="text-gray-700 dark:text-gray-300">
                        <strong>Электронная почта:</strong>
                      </p>
                      <div className="space-y-2">
                        <a 
                          href="mailto:intoany@vk.com" 
                          className="block text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
                        >
                          📧 intoany@vk.com
                        </a>
                        <a 
                          href="mailto:intoany@mail.ru" 
                          className="block text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
                        >
                          📧 intoany@mail.ru
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-12 p-6 bg-gradient-to-r from-purple-600/10 to-indigo-600/10 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-2xl">
                  <p className="text-xl text-gray-700 dark:text-gray-300">
                    Мы с нетерпением ждем возможности помочь вам! Спасибо вам за то, что вы являетесь частью нашего сообщества и помогаете нам расти!
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Cards */}
            <section 
              ref={cardsRef}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
              aria-label="Contact methods"
            >
              {contactPoints.map((point, index) => (
                <article 
                  key={index} 
                  className={`bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg glow-card text-center ${
                    cardsVisible ? `animate-slide-in animate-delay-${(index % 3) * 100 + 100}` : 'opacity-0'
                  }`}
                  itemScope
                  itemType="https://schema.org/ContactPoint"
                >
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${point.color} text-white mb-6`}>
                    {React.cloneElement(point.icon, { size: 28 })}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6" itemProp="contactType">
                    {point.title}
                  </h3>
                  <div className="space-y-2">
                    {point.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 dark:text-gray-300" itemProp="name">
                        {detail}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </section>

            {/* Contact Form */}
            <section 
              ref={formRef}
              className={`bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 md:p-12 ${
                formVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              role="region"
              aria-label="Contact form"
              itemScope
              itemType="https://schema.org/WebPageElement"
            >
              <div className="max-w-2xl mx-auto">
                <h2 className={`text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center ${
                  formVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}>
                  Отправьте нам сообщение 
                </h2>
                <p className={`text-gray-600 dark:text-gray-300 mb-8 text-center ${
                  formVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
                }`}>
                  Обычно мы отвечаем в течение 24 часов
                </p>

                {submitted && (
                  <div className="mb-8 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl flex items-center space-x-3" role="status" aria-live="polite">
                    <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
                    <span className="text-green-800 dark:text-green-300 font-medium">
                      Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.
                    </span>
                  </div>
                )}

                {error && (
                  <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl flex items-center space-x-3" role="alert" aria-live="polite">
                    <span className="text-red-800 dark:text-red-300 font-medium">
                      {error}
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className={`space-y-6 ${
                  formVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'
                }`} noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        полное имя *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                        placeholder="Кристина нова"
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        адрес электронной почты *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                        placeholder="Кристинанова@mail.ru"
                        aria-required="true"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Предмет *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                      aria-required="true"
                    >
                      <option value="">Выберите тему</option>
                      <option value="feedback">Обратная связь с веб-сайтом</option>
                      <option value="content">Запрос содержимого</option>
                      <option value="design">Дизайнерское предложение</option>
                      <option value="other">Другой</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Сообщение *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Ваше сообщение здесь..."
                      aria-required="true"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                  >
                    <span>отправить сообщение</span>
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default Contact;