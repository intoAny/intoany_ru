import React, { useEffect } from 'react';
import { ArrowRight, Code, Zap, Users, Shield, Globe, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import bannerImg from "../assets/banner3.jpg";

const Home = () => {
  // Set page meta tags for SEO
  useEffect(() => {
    document.title = "IntoAny | Инструменты веб-разработки и решения для фриланса";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "IntoAny предоставляет мощные инструменты веб-разработки, решения для фрилансеров и возможности совместной работы в команде. Повысьте производительность благодаря автоматизации на базе искусственного интеллекта и безопасной инфраструктуре.");
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'инструменты веб-разработки, платформа для фриланса, инструменты повышения производительности, совместная работа в команде, веб-решения, автоматизация искусственного интеллекта');
    }
    
    // Canonical tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.intoany.ru';
    
    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', 'IntoAny - Решения для веб-разработки и фриланса');
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', 'Преобразуйте свой рабочий процесс с помощью мощных инструментов веб-разработки и фриланса "IntoAny"');
    
    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) ogType.setAttribute('content', 'website');
    
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      const newOgUrl = document.createElement('meta');
      newOgUrl.setAttribute('property', 'og:url');
      newOgUrl.setAttribute('content', 'https://www.intoany.ru');
      document.head.appendChild(newOgUrl);
    } else {
      ogUrl.setAttribute('content', 'https://www.intoany.ru');
    }
    
    // Add Schema.org structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'IntoAny',
      description: 'Профессиональная платформа для инструментов веб-разработки и фриланс-решений',
      url: 'https://www.intoany.ru',
      applicationCategory: 'ProductivityApplication',
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        price: '0',
        availability: 'https://schema.org/InStock'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        ratingCount: '1000'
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
  const [featuresRef, featuresVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  const features = [
    {
      icon: <Code />,
      title: "Инструменты веб-разработки",
      description: "Полный набор инструментов для современной веб-разработки и фриланс-проектов.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Zap />,
      title: "Повышение производительности труда",
      description: "Оптимизируйте свой рабочий процесс с помощью наших мощных решений, повышающих эффективность.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Users />,
      title: "Командное сотрудничество",
      description: "Раскройте весь потенциал вашей команды с помощью инструментов и функций для совместной работы.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Shield />,
      title: "Безопасные решения",
      description: "Безопасность корпоративного уровня для удовлетворения всех ваших потребностей в разработке и фрилансе.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Globe />,
      title: "Глобальный охват",
      description: "Инструменты и решения, разработанные для международных фрилансеров и команд.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Sparkles />,
      title: "Функции, основанные на искусственном интеллекте",
      description: "Интеллектуальная автоматизация и интеллектуальные инструменты для ускорения ваших проектов.",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      {/* Hero Section */}
      <header 
        ref={heroRef}
        id="main-content"
        className={`relative overflow-hidden bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-gray-900 dark:to-purple-900/20 py-20 ${
          heroVisible ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        role="banner"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className={`text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 ${
                heroVisible ? 'animate-fade-in-left' : 'opacity-0'
              }`}>
                Максимизируйте свой <span className="text-purple-600 dark:text-purple-400">эффективность</span> IntoAny
              </h1>
              <p className={`text-xl text-gray-600 dark:text-gray-300 mb-8 ${
                heroVisible ? 'animate-fade-in-left animate-delay-100' : 'opacity-0'
              }`}>
                Благодаря мощным функциям, предназначенным для повышения эффективности и оптимизации рабочих процессов,
                IntoAny является ключом к полному раскрытию потенциала вашей команды.
              </p>
              <div className={`flex flex-wrap gap-4 ${
                heroVisible ? 'animate-fade-in-left animate-delay-200' : 'opacity-0'
              }`}>
                {/* Buttons removed per request - kept container to preserve layout spacing */}
              </div>
            </div>
            <div className={`relative ${
              heroVisible ? 'animate-fade-in-right' : 'opacity-0'
            }`}>
              <div className="relative h-48 sm:h-64 md:h-80 lg:h-96 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl shadow-2xl overflow-hidden">
                {/* Add your image here */}
                <img 
                  src={bannerImg} 
                  alt="Visual Development Platform" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                  <h3 className="text-2xl font-bold mb-2">Платформа визуальной разработки</h3>
                  <p className="opacity-90">Платформа визуальной разработки Легко перетаскивается и развертывается</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section 
        ref={featuresRef}
        className="py-20 bg-gray-50 dark:bg-gray-800"
        aria-label="Features"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${
              featuresVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}>
              Мощные возможности для современных команд
            </h2>
            <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${
              featuresVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
            }`}>
              Все, что вам нужно для успеха во фрилансе и разработке программного обеспечения
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <article 
                key={index} 
                className={`glow-card bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/50 ${
                  featuresVisible ? `animate-slide-in animate-delay-${(index % 6) * 100 + 200}` : 'opacity-0'
                }`}
                itemScope
                itemType="https://schema.org/Feature"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} text-white mb-6`}>
                  {React.cloneElement(feature.icon, { size: 28 })}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4" itemProp="name">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6" itemProp="description">
                  {feature.description}
                </p>
                <div className="mt-6" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={ctaRef}
        className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600"
        role="region"
        aria-label="Call to action"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-4xl font-bold text-white mb-6 ${
            ctaVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            Готовы изменить свой рабочий процесс?
          </h2>
          <p className={`text-xl text-purple-100 mb-8 max-w-2xl mx-auto ${
            ctaVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
          }`}>
            Присоединяйтесь к тысячам фрилансеров и команд, которые доверяют IntoAny в своих разработках.
          </p>
          {/* CTA button removed per request; placeholder kept for spacing */}
          <div className={`h-0 ${
            ctaVisible ? 'opacity-0' : 'opacity-0'
          }`} />
        </div>
      </section>
    </>
  );
};

export default Home;