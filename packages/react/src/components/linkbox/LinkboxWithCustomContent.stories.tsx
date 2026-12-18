import React from 'react';

import { Linkbox, LinkboxSize } from './Linkbox';
import { Tag } from '../tag';

export default {
  component: Linkbox,
  title: 'Components/Linkbox/With custom content',
  decorators: [(storyFn) => <div style={{ maxWidth: '912px' }}>{storyFn()}</div>],
  parameters: {
    backgrounds: {
      default: 'gray',
      values: [{ name: 'gray', value: '#efefef' }],
    },
    controls: { expanded: true },
  },
};

const Tags = ({ tags }: { tags: string[] }) => (
  <div role="group" aria-label="Categories" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2-xs)' }}>
    {tags.map((tag) => (
      <Tag key={tag}>{tag}</Tag>
    ))}
  </div>
);

export const WithTags = () => (
  <div style={{ width: '284px' }}>
    <Linkbox href="https://hds.hel.fi" heading="Linkbox title" size={LinkboxSize.Small}>
      <Tags tags={['Culture', 'Free', 'Outdoors', 'Families']} />
      <p style={{ margin: 0 }}>Linkbox text</p>
    </Linkbox>
  </div>
);

export const WithTagsLarge = () => (
  <div style={{ maxWidth: '576px' }}>
    <Linkbox href="https://hds.hel.fi" heading="Linkbox title" size={LinkboxSize.Large}>
      <Tags tags={['Culture', 'Free', 'Outdoors', 'Families']} />
      <p style={{ margin: 0 }}>Linkbox text</p>
    </Linkbox>
  </div>
);

export const List = () => (
  // Safari does not announce a list without markers as a list, unless it has the role
  // eslint-disable-next-line jsx-a11y/no-redundant-roles
  <ul
    role="list"
    style={{
      display: 'grid',
      gap: 'var(--spacing-s)',
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(284px, 100%), 1fr))',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    }}
  >
    {['Events', 'Libraries', 'Sports and outdoor activities'].map((heading) => (
      <li key={heading}>
        <Linkbox
          href="https://hds.hel.fi"
          heading={heading}
          headingLevel={3}
          text="Linkbox text"
          size={LinkboxSize.Small}
          border
        />
      </li>
    ))}
  </ul>
);
