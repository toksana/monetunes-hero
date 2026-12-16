import { faker } from '@faker-js/faker';
import { afterEach, describe, expect, it } from 'vitest';

import { CLEAN_HEAD_SCRIPT } from './cleanHead';

// Runs the exact string that ships in the inline <script>, not a re-implementation.
// eslint-disable-next-line @typescript-eslint/no-implied-eval -- executing the shipped inline script is the point of this test
const runShippedScript = new Function(CLEAN_HEAD_SCRIPT) as () => void;

const ELEMENT_NODE = 1;

const addRandomHeadNodes = (count: number): void => {
  Array.from({ length: count }).forEach(() => {
    const kind = faker.helpers.arrayElement(['comment', 'meta', 'link', 'text']);
    if (kind === 'comment') document.head.append(document.createComment(faker.lorem.sentence()));
    if (kind === 'meta') {
      const meta = document.createElement('meta');
      meta.name = faker.lorem.word();
      document.head.append(meta);
    }
    if (kind === 'link') document.head.append(document.createElement('link'));
    if (kind === 'text') document.head.append(document.createTextNode('\n'));
  });
};

const headNodes = (): ChildNode[] => Array.from(document.head.childNodes);

describe('CLEAN_HEAD_SCRIPT', () => {
  afterEach(() => {
    document.head.replaceChildren();
  });

  it('removes the newline and comment Netlify injects after <meta charset>', () => {
    // Arrange
    const charset = document.createElement('meta');
    charset.setAttribute('charset', 'utf-8');
    document.head.append(
      charset,
      document.createTextNode('\n'),
      document.createComment(' This site is hosted on Netlify '),
    );

    // Act
    runShippedScript();

    // Assert
    expect(headNodes()).toEqual([charset]);
  });

  it('removes every comment and text node and keeps every element, in order', () => {
    // Arrange
    addRandomHeadNodes(faker.number.int({ min: 0, max: 30 }));
    const expected = headNodes().filter((node) => node.nodeType === ELEMENT_NODE);

    // Act
    runShippedScript();

    // Assert
    expect(headNodes()).toEqual(expected);
  });

  it('does nothing to an empty head', () => {
    // Arrange & Act
    runShippedScript();

    // Assert
    expect(headNodes()).toHaveLength(0);
  });
});
