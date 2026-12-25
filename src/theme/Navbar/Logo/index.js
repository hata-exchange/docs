import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useThemeConfig} from '@docusaurus/theme-common';
import ThemedImage from '@theme/ThemedImage';

// Keyed by the first path segment; other pages use the logo in themeConfig.
const PLATFORM_LOGOS = {
  my: {
    alt: 'Hata Malaysia',
    src: 'img/hata_malaysia_light.svg',
    srcDark: 'img/hata_malaysia_dark.svg',
  },
  global: {
    alt: 'Hata Global',
    src: 'img/hata_global_light.svg',
    srcDark: 'img/hata_global_dark.svg',
  },
};

export default function NavbarLogo() {
  const {navbar} = useThemeConfig();
  const {pathname} = useLocation();
  const baseUrl = useBaseUrl('/');
  const platform = pathname.slice(baseUrl.length).split('/')[0];
  const logo = PLATFORM_LOGOS[platform] ?? navbar.logo;
  const sources = {
    light: useBaseUrl(logo.src),
    dark: useBaseUrl(logo.srcDark),
  };

  return (
    <Link to={baseUrl} className="navbar__brand">
      <div className="navbar__logo">
        <ThemedImage sources={sources} alt={logo.alt} />
      </div>
    </Link>
  );
}
