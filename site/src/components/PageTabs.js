import React, { isValidElement, useEffect } from 'react';
import PropTypes from 'prop-types';
import { navigate } from 'gatsby';
import { Tabs } from 'hds-react';

import { stripParagraphAsFirstChild } from './stripParagraphAsFirstChild';

import './PageTabs.scss';

const resolvePathFromSubSlug = (slug) => {
  const parts = slug
    .trim()
    .split('/')
    .filter((p) => !!p);
  return `/${parts.slice(0, -1).join('/')}`;
};

const pageTabListComponentName = 'PageTabList';
const pageTabPanelComponentName = 'PageTabPanel';
const pageTabComponentName = 'PageTab';

const trimTrailingSlash = (path) => path.replace(/\/+$/, '') || '/';

// Each tab is a separate page, so selecting one navigates and Gatsby moves focus to the top of the new page.
// The path of the page a tab navigated to is kept here, so that the page can move focus back to its selected tab.
let pathToFocusTabOn = null;

const PageTabs = ({ pageContext, children }) => {
  const slug = pageContext.frontmatter.slug;

  useEffect(() => {
    // Gatsby renders every started navigation, so a page loaded by an earlier tab click can render before
    // the page of a later one. Only the page the target points to clears it, so the later page still gets the focus.
    if (pathToFocusTabOn === null || pathToFocusTabOn !== trimTrailingSlash(slug)) {
      return undefined;
    }
    pathToFocusTabOn = null;
    // Gatsby's router focuses its page wrapper in an effect of a parent component, which runs after this one.
    // The timeout lets that happen first, so the selected tab gets the focus.
    const timeout = setTimeout(() => {
      const selectedTab = document.querySelector('.page-tabs-list [role="tab"][aria-selected="true"]');
      if (selectedTab) {
        selectedTab.focus();
      }
    }, 0);
    return () => clearTimeout(timeout);
  }, [slug]);

  const mdxChildren = Array.isArray(children) ? children : [children];

  const tabList = mdxChildren.find(
    (reactChild) => isValidElement(reactChild) && reactChild.type.componentName === pageTabListComponentName,
  );
  const tabPanel = mdxChildren.find(
    (reactChild) => isValidElement(reactChild) && reactChild.type.componentName === pageTabPanelComponentName,
  );
  const tabs = tabList.props?.children.filter((reactChild) => reactChild.type.componentName === pageTabComponentName);
  const tabActiveIndex = tabs.findIndex((tab) => slug.endsWith(tab.props.href));
  const activeIndex = tabActiveIndex === -1 ? 0 : tabActiveIndex;
  const rootPath = activeIndex === 0 ? slug : resolvePathFromSubSlug(slug);

  return (
    <Tabs initiallyActiveTab={activeIndex}>
      <Tabs.TabList className="page-tabs-list">
        {tabs.map((tab, index) => (
          <Tabs.Tab
            key={tab.props.href}
            onClick={() => {
              const path = tab.props.href === '/' ? rootPath : rootPath + tab.props.href;
              if (index !== activeIndex) {
                pathToFocusTabOn = trimTrailingSlash(path);
              }
              // The state tells shouldUpdateScroll in gatsby-browser.js to keep the scroll position.
              navigate(path, { state: { pageTabNavigation: true } });
            }}
          >
            {stripParagraphAsFirstChild(tab.props.children)}
          </Tabs.Tab>
        ))}
      </Tabs.TabList>
      {tabs.map((tab, index) => (
        <Tabs.TabPanel key={tab.props.href}>{activeIndex === index ? tabPanel.props.children : <div />}</Tabs.TabPanel>
      ))}
    </Tabs>
  );
};

PageTabs.propTypes = {
  pageContext: PropTypes.shape({
    frontmatter: PropTypes.shape({
      slug: PropTypes.string.isRequired,
    }),
  }),
  children: PropTypes.node.isRequired,
};

// TabList, Tab, and TabPanel are placeholder elements to be replaced with HDS Tab components after resolving suitable properties, etc.
const TabList = ({ children }) => <Tabs.TabList>{children}</Tabs.TabList>;
TabList.componentName = pageTabListComponentName;
TabList.propTypes = {
  children: PropTypes.node.isRequired,
};
const Tab = ({ href, slug, children }) => <Tabs.Tab> {children}</Tabs.Tab>;
Tab.componentName = pageTabComponentName;
Tab.propTypes = {
  slug: PropTypes.string,
  href: PropTypes.string,
  children: PropTypes.node.isRequired,
};
const TabPanel = ({ children }) => <Tabs.TabPanel>{children}</Tabs.TabPanel>;
TabPanel.componentName = pageTabPanelComponentName;
TabPanel.propTypes = {
  children: PropTypes.node.isRequired,
};

PageTabs.TabList = TabList;
PageTabs.Tab = Tab;
PageTabs.TabPanel = TabPanel;

export default PageTabs;
