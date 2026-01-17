import { Metadata } from 'next';
import logoImg from '@public/logo.svg';
import canmoreIcon from '@public/canmore-icon.png';
import { LAYOUT_OPTIONS } from '@/config/enums';
import logoIconImg from '@public/logo-short.svg';
import { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types';

enum MODE {
  DARK = 'dark',
  LIGHT = 'light',
}

export const siteConfig = {
title: 'Canmore Acquisitions – Expert Business & Tax Solutions',
description: 'Canmore Acquisitions helps small to medium-sized businesses thrive with tailored corporate, tax, and financial strategies. From tax relief and payroll to corporate setup and accounting, our expert team streamlines compliance, reduces liabilities, and protects your bottom line so you can focus on growth with confidence.',
  logo: canmoreIcon,
  icon: canmoreIcon,
  mode: MODE.DARK,
  layout: LAYOUT_OPTIONS.HYDROGEN,
  // TODO: favicon
};

export const metaObject = (
  title?: string,
  openGraph?: OpenGraph,
  description: string = siteConfig.description
): Metadata => {
  return {
    title: siteConfig.title,
    description,
    openGraph: openGraph ?? {
      title: title,
      description,
      url: 'https://canmoreacquisitions.com',
      siteName: 'Canmore Acquisitions',
      images: {
        url: 'https://s3.amazonaws.com/redqteam.com/isomorphic-furyroad/itemdep/isobanner.png',
        width: 1200,
        height: 630,
      },
      locale: 'en_US',
      type: 'website',
    },
  };
};
