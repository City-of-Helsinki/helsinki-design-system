import { getCookieBannerHtml, getGroupHtml } from './template';
import siteSettings from './example/common_sitesettings.json';

const { translations, fallbackLanguage } = siteSettings;
const directions = { en: 'ltr' };

const banner = (theme) =>
  getCookieBannerHtml(translations, 'en', directions, fallbackLanguage, siteSettings, '', theme, true);

const buttonTags = (html) => html.match(/<button[\s\S]*?>/g);

describe('cookie banner button themes', () => {
  it('adds the theme class to every banner button when theme is black', () => {
    const buttons = buttonTags(banner('black'));
    expect(buttons).toHaveLength(4);
    buttons.forEach((tag) => expect(tag).toContain('hds-button--theme-black'));
  });

  it('adds the theme class to the group detail button when theme is black', () => {
    const html = getGroupHtml(
      { title: 'Group', description: 'Group description' },
      translations,
      'en',
      directions,
      fallbackLanguage,
      'group-1',
      '',
      false,
      false,
      { date: '1.1.2026', time: '12.00' },
      'black',
    );
    buttonTags(html).forEach((tag) => expect(tag).toContain('hds-button--theme-black'));
  });
});
