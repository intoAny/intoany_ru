import React, { useEffect } from 'react';
import { Shield, Cookie, Database, Users, Globe, Lock } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const PrivacyPolicy = () => {
  // Set page meta tags for SEO
  useEffect(() => {
    document.title = "Политика конфиденциальности | IntoAny - Защита ваших данных";
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Подробная политика конфиденциальности для IntoAny.ru. Узнайте, как мы собираем, используем и защищаем ваши персональные данные в соответствии с GDP и нормативными актами по защите данных.');
    }
    
    // Meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'политика конфиденциальности, защита данных, GDPR, политика использования файлов cookie, персональные данные, безопасность данных');
    }
    
    // Canonical tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.intoany.ru/privacy-policy';
    
    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', 'политика конфиденциальности | IntoAny');
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', 'Узнайте, как IntoAny защищает вашу конфиденциальность и персональные данные');
    
    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) ogType.setAttribute('content', 'website');
    
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      const newOgUrl = document.createElement('meta');
      newOgUrl.setAttribute('property', 'og:url');
      newOgUrl.setAttribute('content', 'https://www.intoany.ru/privacy-policy');
      document.head.appendChild(newOgUrl);
    } else {
      ogUrl.setAttribute('content', 'https://www.intoany.ru/privacy-policy');
    }
    
    // Add Schema.org structured data (JSON-LD)
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy - IntoAny',
      description: 'Всеобъемлющая политика конфиденциальности для IntoAny.ru',
      url: 'https://www.intoany.ru/privacy-policy',
      isPartOf: {
        '@type': 'WebSite',
        name: 'IntoAny',
        url: 'https://www.intoany.ru'
      },
      author: {
        '@type': 'Organization',
        name: 'IntoAny',
        url: 'https://www.intoany.ru',
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'intoany@vk.com',
          contactType: 'Customer Service'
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
  const [disclaimerRef, disclaimerVisible] = useScrollAnimation();
  const [cookieRef, cookieVisible] = useScrollAnimation();
  const [dataUsageRef, dataUsageVisible] = useScrollAnimation();
  const [dataTransferRef, dataTransferVisible] = useScrollAnimation();
  const [retentionRef, retentionVisible] = useScrollAnimation();
  const [contactRef, contactVisible] = useScrollAnimation();
  const sections = [
    {
      icon: <Cookie />,
      title: "Cookie Policy",
      items: [
        {
          type: "Сессионные файлы cookie",
          admin: "Нами",
          purpose: "Эти файлы cookie необходимы для предоставления Вам услуг, доступных на Веб-сайте, и для того, чтобы Вы могли использовать некоторые из его функций. Они помогают аутентифицировать пользователей и предотвращают мошенническое использование учетных записей пользователей. Без этих файлов cookie запрошенные Вами услуги не могут быть предоставлены, и мы используем эти файлы cookie только для предоставления Вам этих услуг."
        },
        {
          type: "Постоянные файлы cookie",
          admin: "Нами",
          purpose: "Эти файлы cookie определяют, согласны ли пользователи с использованием файлов cookie на Веб-сайте."
        },
        {
          type: "Функциональные файлы cookie",
          admin: "Нами",
          purpose: "Эти файлы cookie позволяют нам запоминать выбор, который Вы делаете при использовании Веб-сайта, например, ваши данные для входа в систему или языковые предпочтения. Цель этих файлов cookie - предоставить Вам более персонализированный опыт и избежать необходимости повторно вводить свои настройки при каждом использовании Веб-сайта."
        }
      ]
    },
    // ... rest of the sections data
  ];

  return (
    <>
      {/* Skip to main content link for accessibility and SEO */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only"
        title="Skip to main content"
      >
        Skip to main content
      </a>

      {/* Header Section with SEO */}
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
            <Shield className="text-white" size={32} />
          </div>
          <h1 className={`text-5xl md:text-6xl font-bold text-white mb-6 ${
            heroVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
          }`}>
            политика конфиденциальности
          </h1>
          <p className={`text-xl text-purple-100 max-w-3xl mx-auto ${
            heroVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'
          }`}>
            Для нас важна ваша конфиденциальность. Узнайте, как мы собираем, используем и защищаем ваши данные.
          </p>
        </div>
      </header>

      {/* Main Content with Semantic HTML */}
      <main 
        id="main-content"
        className="py-20 min-h-screen bg-gray-50 dark:bg-gray-900" 
        role="main"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Disclaimer - Aside Section */}
            <aside 
              ref={disclaimerRef}
              className={`bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 p-6 rounded-r-xl mb-12 ${
                disclaimerVisible ? 'animate-fade-in-left' : 'opacity-0'
              }`}
              role="note"
            >
              <div className="flex items-start space-x-4">
                <Globe className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-2">
                    Для получения дополнительной информации
                  </h3>
                  <p className="text-blue-800 dark:text-blue-200">
                    Для получения дополнительной информации об используемых нами файлах cookie и вашем выборе в отношении файлов cookie, пожалуйста, ознакомьтесь с нашей Политикой использования файлов cookie или разделом "Файлы cookie" нашей Политики конфиденциальности.
                  </p>
                </div>
              </div>
            </aside>

            {/* Cookie Policy Article */}
            <article 
              ref={cookieRef}
              className="mb-16"
            >
              <div className={`flex items-center space-x-4 mb-8 ${
                cookieVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                  <Cookie className="text-purple-600 dark:text-purple-400" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Политика использования файлов cookie
                </h2>
              </div>

              <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 ${
                cookieVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
              }`}>
                <div className="space-y-8">
                  {sections[0].items.map((item, index) => (
                    <div key={index} className="border-l-4 border-purple-500 dark:border-purple-400 pl-6 py-4">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {item.type}
                      </h3>
                      <div className="space-y-3">
                        <p className="text-gray-700 dark:text-gray-300">
                          <strong className="text-gray-900 dark:text-white">Администрируется:</strong>{' '}
                          {item.admin}
                        </p>
                        <p className="text-gray-700 dark:text-gray-300">
                          <strong className="text-gray-900 dark:text-white">Назначение:</strong>{' '}
                          {item.purpose}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Data Usage Article */}
            <article 
              ref={dataUsageRef}
              className="mb-16"
            >
              <div className={`flex items-center space-x-4 mb-8 ${
                dataUsageVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                  <Database className="text-purple-600 dark:text-purple-400" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Использование Ваших персональных данных
                </h2>
              </div>

              <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 ${
                dataUsageVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
              }`}>
                <ul className="space-y-4">
                  {[
                    "Для предоставления и поддержки нашего Сервиса, в том числе для мониторинга использования нашего Сервиса.",
                    "Для управления Вашей учетной записью: для управления Вашей регистрацией в качестве пользователя Сервиса.",
                    "Для выполнения контракта: разработка, соблюдение и осуществление договора купли-продажи продуктов, предметов или услуг.",
                    "Чтобы связаться с Вами: Связаться с Вами по электронной почте, телефонным звонкам, SMS или другим эквивалентным формам электронного общения.",
                    "Предоставлять Вам новости, специальные предложения и общую информацию о других предлагаемых нами товарах, услугах и мероприятиях.",
                    "Для управления Вашими запросами: для участия в Ваших запросах к нам и управления ими.",
                    "Для передачи бизнеса: Мы можем использовать Ваши персональные данные для оценки или проведения слияния, отчуждения, реструктуризации, реорганизации, роспуска или другой продажи или передачи некоторых или всех наших активов.",
                    "Для других целей: Мы можем использовать Вашу информацию для других целей, таких как анализ данных, выявление тенденций использования, определение эффективности наших рекламных кампаний."
                  ].map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Data Transfer Article */}
            <article 
              ref={dataTransferRef}
              className="mb-16"
            >
              <div className={`flex items-center space-x-4 mb-8 ${
                dataTransferVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                  <Users className="text-purple-600 dark:text-purple-400" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Передача Ваших персональных данных
                </h2>
              </div>

              <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 ${
                dataTransferVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
              }`}>
                <ul className="space-y-4">
                  {[
                    "С поставщиками услуг: Мы можем передавать Ваши персональные данные Поставщикам услуг для мониторинга и анализа использования нашего сервиса.",
                    "Для передачи бизнеса: Мы можем делиться или передавать Ваши персональные данные в связи с любым слиянием, продажей активов Компании.",
                    "С аффилированными лицами: Мы можем передавать Ваши персональные данные нашим аффилированным лицам.",
                    "С деловыми партнерами: Мы можем передавать Ваши персональные данные нашим деловым партнерам, чтобы предлагать Вам определенные продукты, услуги или рекламные акции.",
                    "С другими пользователями: Если наш Сервис предоставляет общедоступные разделы, когда Вы делитесь личными данными или иным образом взаимодействуете в общедоступных разделах с другими пользователями.",
                    "С Вашего согласия: Мы можем раскрывать Ваши персональные данные для любых других целей с Вашего согласия."
                  ].map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Data Retention Article */}
            <article 
              ref={retentionRef}
              className="mb-16"
            >
              <div className={`flex items-center space-x-4 mb-8 ${
                retentionVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                  <Lock className="text-purple-600 dark:text-purple-400" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Сохранение Ваших персональных данных
                </h2>
              </div>
              <div className={`bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-lg ${
                retentionVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
              }`}>
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                  Мы сохраняем Ваши персональные данные только до тех пор, пока это необходимо для целей, изложенных в настоящей Политике конфиденциальности. Мы будем сохранять и использовать Ваши персональные данные в объеме, необходимом для выполнения наших юридических обязательств, разрешения споров и обеспечения соблюдения наших юридических соглашений и политик.
                </p>
              </div>
            </article>

            {/* Contact Info - Address Section */}
            <address 
              ref={contactRef}
              className={`bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 text-white text-center ${
                contactVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              role="contentinfo"
            >
              <h3 className={`text-2xl font-bold mb-4 ${
                contactVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}>
                Есть вопросы О Нашей Политике Конфиденциальности?
              </h3>
              <p className={`text-purple-100 mb-6 ${
                contactVisible ? 'animate-fade-in-up animate-delay-100' : 'opacity-0'
              }`}>
                Если у вас есть какие-либо вопросы по поводу данной политики конфиденциальности, пожалуйста, свяжитесь с нами:
              </p>
              <div className={`flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 ${
                contactVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'
              }`}>
                <a 
                  href="mailto:intoany@vk.com" 
                  className="bg-purple-400 text-white hover:bg-white px-6 py-3 rounded-3xl font-medium transition-colors duration-300"
                >
                  intoany@vk.com
                </a>
                <a 
                  href="mailto:intoany@mail.ru" 
                  className="bg-purple-400 text-white hover:bg-white  px-6 py-3 rounded-3xl font-medium transition-colors duration-300"
                >
                  intoany@mail.ru
                </a>
              </div>
            </address>
          </div>
        </div>
      </main>
    </>
  );
};

export default PrivacyPolicy; // Make sure this line is at the very end