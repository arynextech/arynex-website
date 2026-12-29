import crmErpImg from '../assets/services/crm-erp.jpg'
import customSoftwareImg from '../assets/services/custom-software.jpg'
import websiteDevImg from '../assets/services/website-dev.jpg'
import mobileDesktopImg from '../assets/services/mobile-desktop.jpg'
import digitalMarketingImg from '../assets/services/digital-marketing.jpg'
import digitalTransformationImg from '../assets/services/digital-transformation.jpg'
import aiAutomationImg from '../assets/services/ai-automation.jpg'
import cloudTechnicalImg from '../assets/services/cloud-technical.jpg'
import softwareProductsImg from '../assets/services/software-products.jpg'

export const serviceGroups = [
  'All',
  'Software & Products',
  'Cloud & AI',
  'Digital & Growth',
  'Design',
]

export const servicesData = [
  {
    id: 'crm-erp-development',
    number: '01',
    group: 'Software & Products',
    image: crmErpImg,
    title: 'CRM & ERP Development',
    shortDescription:
      'Integrated business management systems including CRM, ERP, HRM, inventory, and billing software tailored to your workflows.',
    fullDescription:
      'We develop centralized CRM, ERP, and business management platforms that streamline operations, track inventory, manage teams, and simplify accounting and billing in one reliable system.',
    iconName: 'Building2',
    deliverables: [
      'CRM Software',
      'ERP Software',
      'HRM Software',
      'Inventory Management',
      'Accounting & Billing Software',
      'Business Management Systems',
    ],
  },
  {
    id: 'custom-software-development',
    number: '02',
    group: 'Software & Products',
    image: customSoftwareImg,
    title: 'Custom Software Development',
    shortDescription:
      'Tailored business and industry-specific software engineered around your exact operational requirements and long-term growth.',
    fullDescription:
      'Off-the-shelf tools rarely fit every business workflow. We build custom software solutions for schools, hospitals, restaurants, retail stores, and specialized industries.',
    iconName: 'Code2',
    deliverables: [
      'Custom Business Software',
      'School Management Software',
      'Hospital Management Software',
      'Restaurant Management Software',
      'Retail Management Software',
      'Industry-Specific Software',
    ],
  },
  {
    id: 'website-development',
    number: '03',
    group: 'Software & Products',
    image: websiteDevImg,
    title: 'Website Development',
    shortDescription:
      'Modern business websites, corporate sites, e-commerce platforms, web apps, admin dashboards, and SaaS solutions.',
    fullDescription:
      'We build fast, responsive, and user-friendly websites and web applications — from professional business and corporate websites to full-featured SaaS platforms and admin dashboards.',
    iconName: 'Globe',
    deliverables: [
      'Business Websites',
      'Corporate Websites',
      'E-commerce Websites',
      'Web Applications',
      'Admin Dashboards',
      'SaaS Platforms',
    ],
  },
  {
    id: 'mobile-desktop-application-development',
    number: '04',
    group: 'Software & Products',
    image: mobileDesktopImg,
    title: 'Mobile & Desktop Application Development',
    shortDescription:
      'Android, Mac, desktop, and cross-platform applications built for reliability, usability, and smooth performance.',
    fullDescription:
      'We design and develop Android mobile apps, Mac applications, desktop software, and cross-platform solutions tailored to your business and customer needs.',
    iconName: 'Smartphone',
    deliverables: [
      'Android App Development',
      'Mac App Development',
      'Desktop Software',
      'Cross-Platform Applications',
    ],
  },
  {
    id: 'digital-marketing-promotion',
    number: '05',
    group: 'Digital & Growth',
    image: digitalMarketingImg,
    title: 'Digital Marketing & Promotion',
    shortDescription:
      'SEO, social media marketing, Google Ads, content marketing, and online brand promotion to grow your digital reach.',
    fullDescription:
      'We help businesses strengthen their online visibility and reach the right audience through search engine optimization, targeted advertising, social media management, and content marketing.',
    iconName: 'Megaphone',
    deliverables: [
      'SEO',
      'Social Media Marketing',
      'Google Ads',
      'Social Media Management',
      'Content Marketing',
      'Online Brand Promotion',
    ],
  },
  {
    id: 'business-digital-transformation',
    number: '06',
    group: 'Digital & Growth',
    image: digitalTransformationImg,
    title: 'Business Digital Transformation',
    shortDescription:
      'Helping traditional offline businesses move online with digital identity, online stores, ordering systems, and automation.',
    fullDescription:
      'We partner with offline and growing businesses to transition smoothly into the digital world—setting up online stores, ordering workflows, digital identities, and automated daily operations.',
    iconName: 'Workflow',
    deliverables: [
      'Offline to Online Business Transformation',
      'Online Store Setup',
      'Digital Business Identity',
      'Online Ordering Systems',
      'Business Automation',
      'Digital Operations Setup',
    ],
  },
  {
    id: 'ai-automation',
    number: '07',
    group: 'Cloud & AI',
    image: aiAutomationImg,
    title: 'AI & Automation',
    shortDescription:
      'AI-powered applications, chatbots, workflow automation, and smart business solutions that reduce manual effort.',
    fullDescription:
      'We integrate practical AI and automation into your business processes—from intelligent chatbots and workflow automation to smart software solutions that save time and improve efficiency.',
    iconName: 'Bot',
    deliverables: [
      'AI-Powered Applications',
      'AI Chatbots',
      'Workflow Automation',
      'Business Process Automation',
      'Smart Business Solutions',
    ],
  },
  {
    id: 'cloud-technical-solutions',
    number: '08',
    group: 'Cloud & AI',
    image: cloudTechnicalImg,
    title: 'Cloud & Technical Solutions',
    shortDescription:
      'Cloud deployment, server configuration, backend & REST API development, database management, and ongoing maintenance.',
    fullDescription:
      'We provide the technical foundation behind reliable software products, covering cloud deployment, hosting and server configuration, backend architecture, REST APIs, databases, and software maintenance.',
    iconName: 'Cloud',
    deliverables: [
      'Cloud Deployment',
      'Hosting & Server Configuration',
      'Backend Development',
      'REST API Development',
      'Database Management',
      'Software Maintenance',
    ],
  },
  {
    id: 'ui-ux-graphic-design',
    number: '09',
    group: 'Design',
    image: null,
    title: 'UI/UX & Graphic Design',
    shortDescription:
      'Clean UI/UX design, website and app interfaces, logo design, brand identity, and engaging social media creatives.',
    fullDescription:
      'We craft intuitive interfaces and memorable visual identities that make your software and brand stand out—spanning product UI/UX, logos, brand guidelines, and digital creatives.',
    iconName: 'Palette',
    deliverables: [
      'UI/UX Design',
      'Website & App Interface Design',
      'Logo Design',
      'Brand Identity',
      'Social Media Creatives',
    ],
  },
  {
    id: 'software-products',
    number: '10',
    group: 'Software & Products',
    image: softwareProductsImg,
    title: 'Software Products',
    shortDescription:
      'ARYNEX’s own SaaS products, ready-made business software, and subscription-based customizable solutions.',
    fullDescription:
      'Alongside custom development, ARYNEX Technologies builds its own ready-made and subscription-based software products designed to simplify everyday business operations.',
    iconName: 'Package',
    deliverables: [
      'Own SaaS Products',
      'Ready-Made Business Software',
      'Subscription-Based Software',
      'Industry-Specific Products',
      'Customizable Software Solutions',
    ],
  },
]
