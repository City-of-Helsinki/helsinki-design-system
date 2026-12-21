import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';

import { StepByStep } from './StepByStep';
import { getCommonElementTestProps, getElementAttributesMisMatches } from '../../utils/testHelpers';

const steps = [
  {
    title: 'Vaiheen 1 otsikko',
    description:
      'Tähän voit lisätä tekstiä, joka kertoo käyttäjälle mitä kyseisessä vaiheessa tapahtuu. Pidä teksti tiiviinä, jotta käyttäjä saa kokonaiskuvan prosessista ja sen vaiheista helposti silmäilemällä.',
    buttons: [
      {
        children: 'Esimerkki painikkeesta',
        href: 'https://hel.fi',
      },
    ],
    links: [
      {
        children: 'Esimerkki lisätietolinkistä',
        href: 'https://hel.fi',
      },
    ],
  },
  {
    title: 'Vaiheen 2 otsikko',
    description: 'Tähän voit lisätä tekstiä.',
  },
];

describe('<StepByStep /> spec', () => {
  it('renders the component', () => {
    const { asFragment } = render(<StepByStep numberedList steps={steps} />);
    expect(asFragment()).toMatchSnapshot();
  });
  it('should not have basic accessibility issues', async () => {
    const { container } = render(<StepByStep steps={steps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
  it('native html props are passed to the element', async () => {
    const divProps = getCommonElementTestProps('div');
    const { getByTestId } = render(<StepByStep {...divProps} steps={steps} />);
    const element = getByTestId(divProps['data-testid']);
    expect(getElementAttributesMisMatches(element, { ...divProps })).toHaveLength(0);
  });
  describe('step titles', () => {
    const titleOnlySteps = [{ title: 'Step 1' }, { title: 'Step 2' }];

    it('are paragraphs when no step has content', () => {
      const { getByText, queryAllByRole } = render(<StepByStep title="Main title" steps={titleOnlySteps} />);
      expect(queryAllByRole('heading')).toHaveLength(1);
      expect(getByText('Step 1').tagName).toBe('P');
    });
    it('are headings one level below the main heading when a step has content', () => {
      const { getAllByRole } = render(<StepByStep title="Main title" steps={steps} />);
      expect(getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
        'Vaiheen 1 otsikko',
        'Vaiheen 2 otsikko',
      ]);
    });
    it('are all headings when only one step has content', () => {
      const { getAllByRole } = render(
        <StepByStep steps={[{ title: 'Step 1' }, { title: 'Step 2', links: [{ children: 'Link', href: '#' }] }]} />,
      );
      expect(getAllByRole('heading', { level: 3 })).toHaveLength(2);
    });
    it('follow a custom headerLevel', () => {
      const { getAllByRole } = render(<StepByStep title="Main title" headerLevel={3} steps={steps} />);
      expect(getAllByRole('heading', { level: 4 })).toHaveLength(2);
    });
    it('are at most level 6 headings', () => {
      const { getAllByRole } = render(<StepByStep title="Main title" headerLevel={6} steps={steps} />);
      expect(getAllByRole('heading', { level: 6 })).toHaveLength(3);
    });
    it('use stepHeaderLevel when it is given, also without content', () => {
      const { getAllByRole } = render(<StepByStep steps={titleOnlySteps} stepHeaderLevel={4} />);
      expect(getAllByRole('heading', { level: 4 })).toHaveLength(2);
    });
    it('limit stepHeaderLevel to level 6', () => {
      // @ts-expect-error -- levels above 6 are not allowed by the type
      const { getAllByRole } = render(<StepByStep steps={titleOnlySteps} stepHeaderLevel={7} />);
      expect(getAllByRole('heading', { level: 6 })).toHaveLength(2);
    });
    it('should not have basic accessibility issues as headings', async () => {
      const { container } = render(<StepByStep title="Main title" numberedList steps={steps} />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
  it('wraps a string description in a paragraph', () => {
    const { getByText } = render(<StepByStep steps={[{ title: 'Step', description: 'Text description' }]} />);
    expect(getByText('Text description').tagName).toBe('P');
  });
  it('renders a JSX description as is, without a wrapping paragraph', () => {
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const description = (
      <div data-testid="jsx-description">
        <p>Paragraph inside JSX description</p>
      </div>
    );
    const { getByTestId } = render(<StepByStep steps={[{ title: 'Step', description }]} />);
    const nestingWarnings = consoleErrorSpy.mock.calls.filter(([message]) =>
      String(message).includes('cannot be a descendant of'),
    );
    consoleErrorSpy.mockRestore();
    expect(nestingWarnings).toHaveLength(0);
    const element = getByTestId('jsx-description');
    expect(element.parentElement?.tagName).toBe('DIV');
    expect(element.closest('p')).toBeNull();
  });
});
