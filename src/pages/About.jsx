import React, { useEffect } from 'react';
import { Target, Users, Globe, Award, Heart } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  // Set page meta tags for SEO
  useEffect(() => {
    document.title = "О IntoAny | Наша миссия и ценности";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Узнайте о миссии, ценностях и влиянии IntoAny. Мы стремимся предоставить фрилансерам и командам разработчиков передовые инструменты и решения для совместной работы.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'about us, mission, values, company, team, vision, goals, culture');
    }
    
    // Canonical tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.intoany.ru/about';
    
    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', 'О компании IntoAny - нашей миссии и ценностях');
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', 'Откройте для себя миссию IntoAny по революционизированию индустрии фриланса и веб-разработки');
    
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      const newOgUrl = document.createElement('meta');
      newOgUrl.setAttribute('property', 'og:url');
      newOgUrl.setAttribute('content', 'https://www.intoany.ru/about');
      document.head.appendChild(newOgUrl);
    } else {
      ogUrl.setAttribute('content', 'https://www.intoany.ru/about');
    }
    
    // Add Schema.org structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'IntoAny',
      url: 'https://www.intoany.ru',
      description: 'Профессиональная платформа для инструментов веб-разработки и фриланс-решений',
      founded: '2025',
      foundingLocation: 'Russia',
      memberOf: {
        '@type': 'Organization',
        name: 'Tech Community'
      },
      sameAs: [
        'https://www.facebook.com/intoany',
        'https://www.vk.com/intoany',
        'https://x.com/intoanyz'
      ]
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
  const [missionRef, missionVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();
  const [valuesRef, valuesVisible] = useScrollAnimation();
  const stats = [
    { label: "Активные пользователи", value: "", icon: <Users /> },
    { label: "Страны", value: "", icon: <Globe /> },
    { label: "Проекты", value: "", icon: <Award /> },
    { label: "Удовлетворение", value: "10/10", icon: <Heart /> }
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
        className={`py-20 bg-gradient-to-r from-purple-600 to-indigo-600 ${
          heroVisible ? 'animate-fade-in-down' : 'opacity-0'
        }`}
        role="banner"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className={`text-5xl md:text-6xl font-bold text-white mb-6 ${
            heroVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            О IntoAny
          </h1>
          <p className={`text-xl text-purple-100 max-w-3xl mx-auto ${
            heroVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
          }`}>
            Изменение способа работы фрилансеров и разработчиков с помощью инновационных веб-решений
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <article 
              ref={missionRef}
              className={`bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 md:p-12 mb-12 ${
                missionVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className={`p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl ${
                  missionVisible ? 'animate-fade-in-left' : 'opacity-0'
                }`}>
                  <Target className="text-purple-600 dark:text-purple-400" size={28} />
                </div>
                <h2 className={`text-3xl font-bold text-gray-900 dark:text-white ${
                  missionVisible ? 'animate-fade-in-left animate-delay-100' : 'opacity-0'
                }`}>Наша миссия</h2>
              </div>
              
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                  <strong>Добро пожаловать в любой</strong>
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Привет! Into Any - это профессиональная платформа, на которой мы предоставляем интересный и ценный контент, посвященный веб-решениям, фрилансу и веб-инструментам. Мы стремимся предоставлять высококачественную, надежную и содержательную информацию. Наша цель - превратить нашу страсть к веб-решениям, фрилансу и веб-инструментам в процветающий онлайн-ресурс.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Мы продолжим размещать на нашем веб-сайте такую ценную и информативную информацию для всех вас. Ваша любовь и поддержка очень много значат для нас.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Мы стремимся предоставить вам лучшие идеи и знания, связанные с веб-решениями, фрилансом и веб-инструментами.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Мы надеемся, что вся информация на Into окажется для вас полезной, поскольку мы с удовольствием делимся ею с вами.
                </p>
                <div className="bg-purple-50 dark:bg-gray-700/50 p-6 rounded-xl my-8">
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Посетите нас по адресу:</strong>{' '}
                    <a href="https://www.intoany.ru" className="text-purple-600 dark:text-purple-400 hover:underline">
                      www.intoany.ru
                    </a>
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 mt-2">
                    <strong>Для получения любых запросов или дополнительной информации, пожалуйста, не стесняйтесь обращаться к нам по электронной почте:</strong>{' '}
                    <a href="mailto:intoany@vk.com" className="text-purple-600 dark:text-purple-400 hover:underline">
                      intoany@vk.com
                    </a>{' '}
                    &{' '}
                    <a href="mailto:intoany@mail.ru" className="text-purple-600 dark:text-purple-400 hover:underline">
                      intoany@mail.ru
                    </a>
                  </p>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-center text-xl font-medium">
                  Спасибо за посещение.❤
                </p>
              </div>
            </article>

            {/* Stats */}
            <section 
              ref={statsRef}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
              role="region"
              aria-label="Company statistics"
              itemScope
              itemType="https://schema.org/AggregateStatistic"
            >
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg glow-card text-center ${
                    statsVisible ? `animate-fade-in-up animate-delay-${(index % 4) * 100 + 100}` : 'opacity-0'
                  }`}
                  itemProp="statistic"
                >
                  <div className="inline-flex p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg mb-4">
                    <div className="text-purple-600 dark:text-purple-400">
                      {React.cloneElement(stat.icon, { size: 24 })}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </section>

            {/* Values */}
            <section 
              ref={valuesRef}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              role="region"
              aria-label="Company values"
              itemScope
              itemType="https://schema.org/Thing"
            >
              <article className={`text-center p-6 ${
                valuesVisible ? 'animate-fade-in-left' : 'opacity-0'
              }`} itemProp="value">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Ориентированный на сообщество</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Создано разработчиками для разработчиков. Мы понимаем ваши потребности.
                </p>
              </article>
              <article className={`text-center p-6 ${
                valuesVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
              }`} itemProp="value">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Award className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Качество превыше всего</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Скоро появятся первоклассные инструменты и ресурсы для получения результатов профессионального уровня.
                </p>
              </article>
              <article className={`text-center p-6 ${
                valuesVisible ? 'animate-fade-in-right animate-delay-200' : 'opacity-0'
              }`} itemProp="value">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Globe className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Глобальный охват</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Скоро будет обновлено
                </p>
              </article>
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default About;