import { IconType } from 'react-icons';
import FacebookIcon from '@core/components/icons/facebook';
import {
  PiMapPinLight,
  PiClockLight,
  PiCurrencyCircleDollarLight,
  PiCalendarBlankLight,
  PiShoppingBagLight,
  PiBuildingsLight,
  PiFileTextLight,
  PiUserLight,
} from 'react-icons/pi';

import TwitterIcon from '@core/components/icons/twitter';

export const jobFeedBannerLogo =
  'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-banner.webp';

export const jobFeedLogo =
  'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/job-feed-logo.webp';

export type JobDescription = {
  descTitle: string;
  desc: string;
};

export type JobInfoProps = {
  title: string;
  value: string[];
  badge?: boolean;
  icon: IconType;
};

export type JobType = {
  route: string,
  type: string;
  companyName: string;
  logo: string;
  jobTitle: string;
  price: string;
  time: string;
  jobDescription: JobDescription[];
  skills: string[];
  rating: number;
  location: string;
  support: {
    email: string;
    desc: string;
  };
  breadcrumb: {
    name: string;
    value?: string;
  }[];
  info: JobInfoProps[];
};

export const jobFeedData = [
 {
  type: 'intake',
  companyName: 'Your Business Info',
  logo: 'https://canmoreacquisitions.com/wp-content/uploads/2025/07/Copy-of-Untitled-Design-2.webp', // can replace with relevant intake icon/logo
  jobTitle: 'Step 1: Provide Business Details',
  price: '', // optional for intake
  time: '5-10 min',
  breadcrumb: [
    {
      name: 'Estimated Time:',
      value: '5-10 min',
    },
    {
      name: 'Required',
    },
    {
      name: 'Step:',
      value: '1 of 6',
    },
  ],
  jobDescription: [
    {
      descTitle: 'What we need',
      desc: 'Please provide the legal business name, registration number, and contact information for your company.',
    },
    {
      descTitle: 'Why it matters',
      desc: 'This information will allow us to set up your corporate records properly and ensure compliance with Canadian tax law.',
    },
  ],
  skills: [
    'Business Name',
    'Registration Number',
    'Address',
    'Phone Number',
    'Email',
  ],
  rating: 5, // optional, can be used to indicate completion progress if needed
  location: 'Canada', // optional default location
  support: {
    email: 'support@canmore.com',
    desc: 'Need help filling out your business information? Contact our support team anytime for guidance.',
  },
  info: [
    {
      title: 'Business Name',
      value: ['Enter your official business name'],
      icon: PiBuildingsLight,
    },
    {
      title: 'Business Address',
      value: ['Enter your main office address'],
      icon: PiMapPinLight,
    },
    {
      title: 'Business Type',
      value: ['Corporation', 'LLC', 'Partnership', 'Sole Proprietor'],
      badge: true,
      icon: PiShoppingBagLight,
    },
    {
      title: 'Business Start Date',
      value: ['MM/DD/YYYY'],
      icon: PiCalendarBlankLight,
    },
    {
      title: 'Tax ID',
      value: ['Enter your business tax number'],
      icon: PiCurrencyCircleDollarLight,
    },
    {
      title: 'Industry',
      value: ['Select industry category'],
      icon: PiCurrencyCircleDollarLight,
    },
  ],
},

  {
    type: 'contract',
    companyName: 'GreenTech LLC',
    logo: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-2.webp',
    jobTitle: 'Senior Software Engineer',
    price: '$50 - $60',
    time: '1-3 Month',
    breadcrumb: [
      {
        name: 'Hourly:',
        value: '$50 - $60',
      },
      {
        name: 'Remote Friendly',
      },
      {
        name: 'Est Time:',
        value: '1-3 Month',
      },
    ],
    jobDescription: [
      {
        descTitle: 'Who were looking for',
        desc: 'Looking for an experienced UI/UX designer for an on going project? Your will work with an existing SCRUM team for this project. The SCRUM team is comprised of consultants in EU and Asia, working on a bespoke software development..',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
    ],
    skills: [
      'User Interface Design',
      'Figma',
      'Wire Framing',
      'User Experience',
      'StyleGuide',
      'Wire Framing',
      'User Experience',
      'Style Guide',
    ],
    rating: 4,
    location: 'New York, USA',
    support: {
      email: 'ops@dashboard.earth.',
      desc: 'Dashboard.earth is an Equal Opportunity Employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We take a holistic approach to hiring and review every application, even if you do not meet all the qualifications. If you are good at what you do and our mission speaks to you, please apply!',
    },
    info: [
      {
        title: 'Location',
        value: ['New York, USA'],
        icon: PiMapPinLight,
      },
      {
        title: 'Commitment',
        value: ['Full Time', 'Remote'],
        badge: true,
        icon: PiClockLight,
      },
      {
        title: 'Product Type',
        value: ['Management System'],
        icon: PiShoppingBagLight,
      },
      {
        title: 'Salary Range',
        value: ['$60K - $80K'],
        icon: PiCurrencyCircleDollarLight,
      },
      {
        title: 'Start Date',
        value: ['Dec 15, 2023'],
        icon: PiCalendarBlankLight,
      },
      {
        title: 'Industry',
        value: ['IT Department'],
        icon: PiBuildingsLight,
      },
    ],
  },
  {
    type: 'company',
    companyName: 'GreenTech LLC',
    logo: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-3.webp',
    jobTitle: 'Full Stack Web Developer',
    price: '$50 - $60',
    time: '1-3 Month',
    breadcrumb: [
      {
        name: 'Hourly:',
        value: '$50 - $60',
      },
      {
        name: 'Remote Friendly',
      },
      {
        name: 'Est Time:',
        value: '1-3 Month',
      },
    ],
    jobDescription: [
      {
        descTitle: 'Who were looking for',
        desc: 'Looking for an experienced UI/UX designer for an on going project? Your will work with an existing SCRUM team for this project. The SCRUM team is comprised of consultants in EU and Asia, working on a bespoke software development..',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
    ],
    skills: [
      'User Interface Design',
      'Figma',
      'Wire Framing',
      'User Experience',
      'Style Guide',
      'Wire Framing',
      'User Experience',
      'Style Guide',
    ],
    rating: 5,
    location: 'Africa',
    support: {
      email: 'ops@dashboard.earth.',
      desc: 'Dashboard.earth is an Equal Opportunity Employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We take a holistic approach to hiring and review every application, even if you do not meet all the qualifications. If you are good at what you do and our mission speaks to you, please apply!',
    },
    info: [
      {
        title: 'Location',
        value: ['New York, USA'],
        icon: PiMapPinLight,
      },
      {
        title: 'Commitment',
        value: ['Full Time', 'Remote'],
        badge: true,
        icon: PiClockLight,
      },
      {
        title: 'Product Type',
        value: ['Management System'],
        icon: PiShoppingBagLight,
      },
      {
        title: 'Salary Range',
        value: ['$60K - $80K'],
        icon: PiCurrencyCircleDollarLight,
      },
      {
        title: 'Start Date',
        value: ['Dec 15, 2023'],
        icon: PiCalendarBlankLight,
      },
      {
        title: 'Industry',
        value: ['IT Department'],
        icon: PiBuildingsLight,
      },
    ],
  },
  {
    type: 'company',
    companyName: 'GreenTech LLC',
    logo: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-4.webp',
    jobTitle: 'Mid-level Software Engineer',
    price: '$50 - $60',
    time: '1-3 Month',
    breadcrumb: [
      {
        name: 'Hourly:',
        value: '$50 - $60',
      },
      {
        name: 'Remote Friendly',
      },
      {
        name: 'Est Time:',
        value: '1-3 Month',
      },
    ],
    jobDescription: [
      {
        descTitle: 'Who were looking for',
        desc: 'Looking for an experienced UI/UX designer for an on going project? Your will work with an existing SCRUM team for this project. The SCRUM team is comprised of consultants in EU and Asia, working on a bespoke software development..',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If youre excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If youre excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
    ],
    skills: [
      'User Interface Design',
      'Figma',
      'Wire Framing',
      'User Experience',
      'Style Guide',
      'Wire Framing',
      'User Experience',
      'Style Guide',
    ],
    rating: 5,
    location: 'New York, USA',
    support: {
      email: 'ops@dashboard.earth.',
      desc: 'Dashboard.earth is an Equal Opportunity Employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We take a holistic approach to hiring and review every application, even if you do not meet all the qualifications. If you are good at what you do and our mission speaks to you, please apply!',
    },
    info: [
      {
        title: 'Location',
        value: ['New York, USA'],
        icon: PiMapPinLight,
      },
      {
        title: 'Commitment',
        value: ['Full Time', 'Remote'],
        badge: true,
        icon: PiClockLight,
      },
      {
        title: 'Product Type',
        value: ['Management System'],
        icon: PiShoppingBagLight,
      },
      {
        title: 'Salary Range',
        value: ['$60K - $80K'],
        icon: PiCurrencyCircleDollarLight,
      },
      {
        title: 'Start Date',
        value: ['Dec 15, 2023'],
        icon: PiCalendarBlankLight,
      },
      {
        title: 'Industry',
        value: ['IT Department'],
        icon: PiBuildingsLight,
      },
    ],
  },
  {
    type: 'company',
    companyName: 'GreenTech LLC',
    logo: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-1.webp',
    jobTitle: 'Senior UI/UX Designer',
    price: '$50-$60',
    time: '1-3 Month',
    breadcrumb: [
      {
        name: 'Hourly:',
        value: '$50-$60',
      },
      {
        name: 'Remote Friendly',
      },
      {
        name: 'Est Time:',
        value: '1-3 Month',
      },
    ],
    jobDescription: [
      {
        descTitle: 'Who were looking for',
        desc: 'Looking for an experienced UI/UX designer for an on going project? Your will work with an existing SCRUM team for this project. The SCRUM team is comprised of consultants in EU and Asia, working on a bespoke software development..',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
    ],
    skills: [
      'User Interface Design',
      'Figma',
      'Wire Framing',
      'User Experience',
      'Style Guide',
      'Wire Framing',
      'User Experience',
      'Style Guide',
    ],
    rating: 5,
    location: 'Canada, USA',
    support: {
      email: 'ops@dashboard.earth.',
      desc: 'Dashboard.earth is an Equal Opportunity Employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We take a holistic approach to hiring and review every application, even if you do not meet all the qualifications. If you are good at what you do and our mission speaks to you, please apply!',
    },
    info: [
      {
        title: 'Location',
        value: ['New York, USA'],
        icon: PiMapPinLight,
      },
      {
        title: 'Commitment',
        value: ['Full Time', 'Remote'],
        badge: true,
        icon: PiClockLight,
      },
      {
        title: 'Product Type',
        value: ['Management System'],
        icon: PiShoppingBagLight,
      },
      {
        title: 'Salary Range',
        value: ['$60K - $80K'],
        icon: PiCurrencyCircleDollarLight,
      },
      {
        title: 'Start Date',
        value: ['Dec 15, 2023'],
        icon: PiCalendarBlankLight,
      },
      {
        title: 'Industry',
        value: ['IT Department'],
        icon: PiBuildingsLight,
      },
    ],
  },
  {
    type: 'contract',
    companyName: 'GreenTech LLC',
    logo: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-2.webp',
    jobTitle: 'Senior Software Engineer',
    price: '$50 - $60',
    time: '1-3 Month',
    breadcrumb: [
      {
        name: 'Hourly:',
        value: '$25 - $35',
      },
      {
        name: 'Remote Friendly',
      },
      {
        name: 'Est Time:',
        value: '1-3 Month',
      },
    ],
    jobDescription: [
      {
        descTitle: 'Who were looking for',
        desc: 'Looking for an experienced UI/UX designer for an on going project? Your will work with an existing SCRUM team for this project. The SCRUM team is comprised of consultants in EU and Asia, working on a bespoke software development..',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
    ],
    skills: [
      'User Interface Design',
      'Figma',
      'Wire Framing',
      'User Experience',
      'Style Guide',
      'Wire Framing',
      'User Experience',
      'Style Guide',
    ],
    rating: 5,
    location: 'USA',
    support: {
      email: 'ops@dashboard.earth.',
      desc: 'Dashboard.earth is an Equal Opportunity Employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We take a holistic approach to hiring and review every application, even if you do not meet all the qualifications. If you are good at what you do and our mission speaks to you, please apply!',
    },
    info: [
      {
        title: 'Location',
        value: ['New York, USA'],
        icon: PiMapPinLight,
      },
      {
        title: 'Commitment',
        value: ['Full Time', 'Remote'],
        badge: true,
        icon: PiClockLight,
      },
      {
        title: 'Product Type',
        value: ['Management System'],
        icon: PiShoppingBagLight,
      },
      {
        title: 'Salary Range',
        value: ['$60K - $80K'],
        icon: PiCurrencyCircleDollarLight,
      },
      {
        title: 'Start Date',
        value: ['Dec 15, 2023'],
        icon: PiCalendarBlankLight,
      },
      {
        title: 'Industry',
        value: ['IT Department'],
        icon: PiBuildingsLight,
      },
    ],
  },
  {
    type: 'company',
    companyName: 'GreenTech LLC',
    logo: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-3.webp',
    jobTitle: 'Mid-level Full Stack Web Developer',
    price: '$20 - $30',
    time: '1-3 Month',
    breadcrumb: [
      {
        name: 'Hourly:',
        value: '$50 - $60',
      },
      {
        name: 'Remote Friendly',
      },
      {
        name: 'Est Time:',
        value: '1-3 Month',
      },
    ],
    jobDescription: [
      {
        descTitle: 'Who were looking for',
        desc: 'Looking for an experienced UI/UX designer for an on going project? Your will work with an existing SCRUM team for this project. The SCRUM team is comprised of consultants in EU and Asia, working on a bespoke software development..',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
    ],
    skills: [
      'User Interface Design',
      'Figma',
      'Wire Framing',
      'User Experience',
      'Style Guide',
      'Wire Framing',
      'User Experience',
      'Style Guide',
    ],
    rating: 4,
    location: 'Indonesia',
    support: {
      email: 'ops@dashboard.earth.',
      desc: 'Dashboard.earth is an Equal Opportunity Employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We take a holistic approach to hiring and review every application, even if you do not meet all the qualifications. If you are good at what you do and our mission speaks to you, please apply!',
    },
    info: [
      {
        title: 'Location',
        value: ['New York, USA'],
        icon: PiMapPinLight,
      },
      {
        title: 'Commitment',
        value: ['Full Time', 'Remote'],
        badge: true,
        icon: PiClockLight,
      },
      {
        title: 'Product Type',
        value: ['Management System'],
        icon: PiShoppingBagLight,
      },
      {
        title: 'Salary Range',
        value: ['$60K - $80K'],
        icon: PiCurrencyCircleDollarLight,
      },
      {
        title: 'Start Date',
        value: ['Dec 15, 2023'],
        icon: PiCalendarBlankLight,
      },
      {
        title: 'Industry',
        value: ['IT Department'],
        icon: PiBuildingsLight,
      },
    ],
  },
  {
    type: 'company',
    companyName: 'GreenTech LLC',
    logo: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/public/food/job-feed-4.webp',
    jobTitle: 'Senior Product Designer',
    price: '$30 - $35',
    time: '1-3 Month',
    breadcrumb: [
      {
        name: 'Hourly:',
        value: '$50 - $60',
      },
      {
        name: 'Remote Friendly',
      },
      {
        name: 'Est Time:',
        value: '1-3 Month',
      },
    ],
    jobDescription: [
      {
        descTitle: 'Who were looking for',
        desc: 'Looking for an experienced UI/UX designer for an on going project? Your will work with an existing SCRUM team for this project. The SCRUM team is comprised of consultants in EU and Asia, working on a bespoke software development..',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
      {
        descTitle: 'Dashboard Earth Benefits',
        desc: 'We are a small climate tech startup on a big mission to drive citizen engagement in climate change adaptation. If your excited by the challenge of how to turn recycling and using less plastic into a fun mobile app experience, read on. Were looking for a Lead Product Designer to join us at a really important juncture, as we build the first-ever marketplace for climate outcomes. What powers the marketplace is an engaging consumer app that connects residents to local climate actions. This is an exciting and unique opportunity to design an innovative app that drives peoples real-world actions and reduces their climate anxiety, at a tipping point in public awareness and engagement in climate action',
      },
    ],
    skills: [
      'User Interface Design',
      'Figma',
      'Wire Framing',
      'User Experience',
      'Style Guide',
      'Wire Framing',
      'User Experience',
      'Style Guide',
    ],
    rating: 4,
    location: 'USA',
    support: {
      email: 'ops@dashboard.earth.',
      desc: 'Dashboard.earth is an Equal Opportunity Employer. We celebrate diversity and are committed to creating an inclusive environment for all employees. We take a holistic approach to hiring and review every application, even if you do not meet all the qualifications. If you are good at what you do and our mission speaks to you, please apply!',
    },
    info: [
      {
        title: 'Location',
        value: ['New York, USA'],
        icon: PiMapPinLight,
      },
      {
        title: 'Commitment',
        value: ['Full Time', 'Remote'],
        badge: true,
        icon: PiClockLight,
      },
      {
        title: 'Product Type',
        value: ['Management System'],
        icon: PiShoppingBagLight,
      },
      {
        title: 'Salary Range',
        value: ['$60K - $80K'],
        icon: PiCurrencyCircleDollarLight,
      },
      {
        title: 'Start Date',
        value: ['Dec 15, 2023'],
        icon: PiCalendarBlankLight,
      },
      {
        title: 'Industry',
        value: ['IT Department'],
        icon: PiBuildingsLight,
      },
    ],
  },
];
export const intakeSteps = [
  {
    type: 'intake',
    route: '/personal',
    companyName: 'Personal Information',
    logo: 'https://img.icons8.com/?size=100&id=42369&format=png&color=000000',
    jobTitle: 'Step 1: Provide Personal Details',
    price: '',
    time: '5-10 min',
    breadcrumb: [
      { name: 'Estimated Time:', value: '5-10 min' },
      { name: 'Required' },
      { name: 'Step:', value: '1 of 6' },
    ],
    jobDescription: [
      {
        descTitle: 'What we need',
        desc: 'Provide your legal name, address, phone number, SIN, and email.',
      },
      {
        descTitle: 'Why it matters',
        desc: 'This information is required to verify identity and comply with Canadian regulations.',
      },
    ],
    skills: ['Name on legal ID', 'Address', 'Phone', 'SIN Number', 'Email'],
    rating: 5,
    location: 'Canada',
    support: {
      email: 'support@canmore.com',
      desc: 'Need help? Contact support for guidance on personal details.',
    },
    info: [
      { title: 'Legal Name', value: ['Enter full legal name'], icon: PiUserLight },
      { title: 'Address', value: ['Enter your address'], icon: PiMapPinLight },
      { title: 'Phone', value: ['Enter phone number'], icon: PiClockLight },
      { title: 'SIN Number', value: ['Enter your SIN'], icon: PiFileTextLight },
      { title: 'Email', value: ['Enter your email'], icon: PiUserLight },
    ],
  },
  {
    type: 'intake',
     route: '/business-details',
    companyName: 'Business Information',
    logo: 'https://img.icons8.com/?size=100&id=DgsmyXBwXajP&format=png&color=000000',
    jobTitle: 'Step 2: Provide Business Details',
    price: '',
    time: '10-15 min',
    breadcrumb: [
      { name: 'Estimated Time:', value: '10-15 min' },
      { name: 'Required' },
      { name: 'Step:', value: '2 of 6' },
    ],
    jobDescription: [
      {
        descTitle: 'What we need',
        desc: 'Provide the company name, contact information, business number, GST/HST/PST numbers, shareholders, directors, incorporation and sale dates.',
      },
      {
        descTitle: 'Why it matters',
        desc: 'Ensures your corporate records are accurate and helps Canmore prepare for acquisition and compliance.',
      },
    ],
    skills: [
      'Business Name',
      'Address',
      'Phone Number',
      'Email',
      '9-digit Business Number',
      'GST/HST/PST Number',
      'Shareholders List',
      'Directors List',
      'Date of Incorporation',
      'Date of Sale',
    ],
    rating: 5,
    location: 'Canada',
    support: {
      email: 'support@canmore.com',
      desc: 'Need help completing business information? Reach out to support.',
    },
    info: [
      { title: 'Business Name', value: ['Enter official business name'], icon: PiBuildingsLight },
      { title: 'Business Address', value: ['Enter main office address'], icon: PiMapPinLight },
      { title: 'Business Phone', value: ['Enter business phone number'], icon: PiClockLight },
      { title: 'Business Email', value: ['Enter business email'], icon: PiUserLight },
      { title: '9-digit Business Number', value: ['Enter number'], icon: PiFileTextLight },
      { title: 'GST/HST/PST Number', value: ['Enter applicable tax numbers'], icon: PiCurrencyCircleDollarLight },
      { title: 'Shareholders', value: ['First & last name, percent shares owned'], icon: PiUserLight },
      { title: 'Directors', value: ['First & last name'], icon: PiUserLight },
      { title: 'Date of Incorporation', value: ['MM/DD/YYYY'], icon: PiCalendarBlankLight },
      { title: 'Date of Sale', value: ['MM/DD/YYYY'], icon: PiCalendarBlankLight },
    ],
  },
  {
    type: 'intake',
    route: '/witness-details',
    companyName: 'Witness Information',
    logo: 'https://img.icons8.com/?size=100&id=yS1WkLiSopOK&format=png&color=000000',
    jobTitle: 'Step 3: Provide Witness Details',
    price: '',
    time: '5-10 min',
    breadcrumb: [
      { name: 'Estimated Time:', value: '5-10 min' },
      { name: 'Required' },
      { name: 'Step:', value: '3 of 6' },
    ],
    jobDescription: [
      {
        descTitle: 'What we need',
        desc: 'Provide the legal name, address, phone number, and email of the witness.',
      },
      {
        descTitle: 'Why it matters',
        desc: 'Witness information is required for legal and acquisition purposes.',
      },
    ],
    skills: ['Name', 'Address', 'Phone Number', 'Email'],
    rating: 5,
    location: 'Canada',
    support: {
      email: 'support@canmore.com',
      desc: 'Need help with witness information? Contact support.',
    },
    info: [
      { title: 'Witness Name', value: ['Enter full name'], icon: PiUserLight },
      { title: 'Witness Address', value: ['Enter address'], icon: PiMapPinLight },
      { title: 'Witness Phone', value: ['Enter phone number'], icon: PiClockLight },
      { title: 'Witness Email', value: ['Enter email address'], icon: PiUserLight },
    ],
  },
  {
    type: 'intake',
    route: '/document-details',
    companyName: 'Upload Documents',
    logo: 'https://img.icons8.com/?size=100&id=b1BRXcUlImAs&format=png&color=000000',
    jobTitle: 'Step 4: Upload Required Documents',
    price: '',
    time: '10-20 min',
    breadcrumb: [
      { name: 'Estimated Time:', value: '10-20 min' },
      { name: 'Required' },
      { name: 'Step:', value: '4 of 6' },
    ],
    jobDescription: [
      {
        descTitle: 'What we need',
        desc: 'Upload Articles of Incorporation, minute book, and valid IDs for all shareholders.',
      },
      {
        descTitle: 'Why it matters',
        desc: 'These documents are required for corporate compliance and acquisition processing.',
      },
    ],
    skills: ['Articles of Incorporation', 'Minute Book', 'Valid License & Passport of Shareholders'],
    rating: 5,
    location: 'Canada',
    support: {
      email: 'support@canmore.com',
      desc: 'Need help uploading documents? Contact support.',
    },
    info: [
      { title: 'Articles of Incorporation', value: ['Upload PDF or image'], icon: PiFileTextLight },
      { title: 'Minute Book', value: ['Upload PDF or image'], icon: PiFileTextLight },
      { title: 'Shareholder IDs', value: ['Upload valid license & passport'], icon: PiFileTextLight },
    ],
  },
  {
    type: 'intake',
    route: '/non-tax-debt-schedule-details',
    companyName: 'Non-Tax Related Debt Schedule',
    logo: 'https://img.icons8.com/?size=100&id=cIbqAwhKHiTj&format=png&color=000000',
    jobTitle: 'Step 5: Provide Non-Tax Debt Details',
    price: '',
    time: '15-25 min',
    breadcrumb: [
      { name: 'Estimated Time:', value: '15-25 min' },
      { name: 'Required' },
      { name: 'Step:', value: '5 of 6' },
    ],
    jobDescription: [
      {
        descTitle: 'What we need',
        desc: 'Provide creditor details, amount owed, debt description, and upload supporting documents.',
      },
      {
        descTitle: 'Why it matters',
        desc: 'This helps Canmore accurately assess your financial situation and prepare for debt resolution.',
      },
    ],
    skills: [
      'Creditor Name',
      'Creditor Address',
      'Creditor Contact 1',
      'Creditor Contact 2',
      'Amount Owed (CAD)',
      'Debt Description',
      'Upload Document',
    ],
    rating: 5,
    location: 'Canada',
    support: {
      email: 'support@canmore.com',
      desc: 'Need help with debt information? Contact support.',
    },
    info: [
      { title: 'Creditor Name', value: ['Enter creditor name'], icon: PiUserLight },
      { title: 'Creditor Address', value: ['Enter address'], icon: PiMapPinLight },
      { title: 'Creditor Contact 1', value: ['Enter primary contact'], icon: PiClockLight },
      { title: 'Creditor Contact 2', value: ['Enter secondary contact (optional)'], icon: PiClockLight },
      { title: 'Amount Owed (CAD)', value: ['Enter total amount owed'], icon: PiCurrencyCircleDollarLight },
      { title: 'Debt Description', value: ['Provide short description'], icon: PiFileTextLight },
      { title: 'Upload Document', value: ['Upload PDF or image'], icon: PiFileTextLight },
    ],
  },
  {
    type: 'intake',
    route: '/cra-debt-schedule',
    companyName: 'CRA Tax-Related Debt Schedule',
    logo: 'https://img.icons8.com/?size=100&id=oMqKuY3HcEZt&format=png&color=000000',
    jobTitle: 'Step 6: Provide Tax-Related Debt Details',
    price: '',
    time: '20-30 min',
    breadcrumb: [
      { name: 'Estimated Time:', value: '20-30 min' },
      { name: 'Required' },
      { name: 'Step:', value: '6 of 6' },
    ],
    jobDescription: [
      {
        descTitle: 'What we need',
        desc: 'Provide HST, corporate, personal, payroll taxes, and CRA contact information with supporting documents.',
      },
      {
        descTitle: 'Why it matters',
        desc: 'This ensures Canmore can accurately resolve tax-related obligations and avoid compliance issues.',
      },
    ],
    skills: [
      'HST Number',
      'HST Owed',
      'Corporate Tax Number',
      'Corporate Tax Owed',
      'Personal Tax Number',
      'Personal Tax Owed',
      'Payroll Contributions Tax Number',
      'Payroll Contributions Tax Owed',
      'CRA Contact Name 1-3',
      'CRA Contact Email 1-3',
      'CRA Contact Telephone 1-3',
      'Upload Documents',
    ],
    rating: 5,
    location: 'Canada',
    support: {
      email: 'support@canmore.com',
      desc: 'Need help with tax information? Contact support.',
    },
    info: [
      { title: 'HST Number', value: ['Enter HST number'], icon: PiFileTextLight },
      { title: 'HST Owed', value: ['Enter amount owed'], icon: PiCurrencyCircleDollarLight },
      { title: 'Corporate Tax Number', value: ['Enter corporate tax number'], icon: PiFileTextLight },
      { title: 'Corporate Tax Owed', value: ['Enter amount owed'], icon: PiCurrencyCircleDollarLight },
      { title: 'Personal Tax Number', value: ['Enter personal tax number'], icon: PiFileTextLight },
      { title: 'Personal Tax Owed', value: ['Enter amount owed'], icon: PiCurrencyCircleDollarLight },
      { title: 'Payroll Contributions Tax Number', value: ['Enter number'], icon: PiFileTextLight },
      { title: 'Payroll Contributions Tax Owed', value: ['Enter amount owed'], icon: PiCurrencyCircleDollarLight },
      { title: 'CRA Contact Name 1', value: ['Enter full name'], icon: PiUserLight },
      { title: 'CRA Contact Email 1', value: ['Enter email'], icon: PiUserLight },
      { title: 'CRA Contact Telephone 1', value: ['Enter phone'], icon: PiClockLight },
      { title: 'CRA Contact Name 2', value: ['Enter full name'], icon: PiUserLight },
      { title: 'CRA Contact Email 2', value: ['Enter email'], icon: PiUserLight },
      { title: 'CRA Contact Telephone 2', value: ['Enter phone'], icon: PiClockLight },
      { title: 'CRA Contact Name 3', value: ['Enter full name'], icon: PiUserLight },
      { title: 'CRA Contact Email 3', value: ['Enter email'], icon: PiUserLight },
      { title: 'CRA Contact Telephone 3', value: ['Enter phone'], icon: PiClockLight },
      { title: 'Upload Documents', value: ['Upload PDF or images'], icon: PiFileTextLight },
    ],
  },
];

export type jobFilterTypeProps = {
  type: string;
  available: number;
};

export const jobFeedJobTypes = [
  {
    id: '1',
    name: 'Current Position',
    count: 103,
  },
  {
    id: '2',
    name: 'Full Time',
    count: 38,
  },
  {
    id: '3',
    name: 'Internship',
    count: 50,
  },
  {
    id: '4',
    name: 'Paid Fellowship',
    count: 68,
  },
  {
    id: '5',
    name: 'Part Time',
    count: 50,
  },
  {
    id: '6',
    name: 'Volunteer',
    count: 83,
  },
];

export const jobFeedJobPositions = [
  {
    id: '1',
    name: 'On-site',
    count: 103,
  },
  {
    id: '2',
    name: 'Remote',
    count: 38,
  },
  {
    id: '3',
    name: 'Hybrid',
    count: 50,
  },
];

export const jobFeedJobSpecialties = [
  {
    id: '1',
    name: 'Graphic Designer',
    count: 103,
  },
  {
    id: '2',
    name: 'UI Engineer',
    count: 38,
  },
  {
    id: '3',
    name: 'UX Engineer',
    count: 50,
  },
  {
    id: '4',
    name: 'Web Designer',
    count: 68,
  },
  {
    id: '5',
    name: 'Full Stack Developer',
    count: 50,
  },
  {
    id: '6',
    name: 'Front-end Developer',
    count: 83,
  },
];

export const socialInfos = [
  {
    title: 'Share',
    icon: FacebookIcon,
    href: 'https://facebook.com',
  },
  {
    title: 'Tweet',
    icon: TwitterIcon,
    href: 'https://.x.com',
  },
];

export type InitialStateType = {
  filter: string;
  recommended: [];
  startDate: string;
};

export const initialState: InitialStateType = {
  filter: '',
  recommended: [],
  startDate: '',
};
