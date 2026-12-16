import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { organizationJsonLd, serializeJsonLd, webSiteJsonLd } from './jsonLd';
import { makeSite } from './testFactories';

describe('organizationJsonLd', () => {
  it('describes the organization with absolute url and logo', () => {
    // Arrange
    const site = makeSite();
    const origin = new URL(site.siteUrl).origin;

    // Act
    const org = organizationJsonLd(site);

    // Assert
    expect(org['@type']).toBe('Organization');
    expect(org.url).toBe(`${origin}/`);
    expect(org.logo).toBe(`${origin}${site.logoPath}`);
    expect(org.sameAs).toEqual([...site.sameAs]);
  });
});

describe('webSiteJsonLd', () => {
  it('points its publisher at the organization node', () => {
    // Arrange
    const site = makeSite();

    // Act
    const webSite = webSiteJsonLd(site);

    // Assert
    expect(webSite.publisher['@id']).toBe(organizationJsonLd(site)['@id']);
    expect(webSite['@id']).not.toBe(webSite.publisher['@id']);
  });
});

describe('serializeJsonLd', () => {
  it('round-trips to the same data', () => {
    // Arrange
    const data = organizationJsonLd(makeSite());

    // Act
    const json = serializeJsonLd(data);

    // Assert
    expect(JSON.parse(json)).toEqual(data);
  });

  it('cannot be broken out of an inline script tag', () => {
    // Arrange
    const hostile = `${faker.lorem.word()}</script><script>alert(1)</script>`;
    const data = organizationJsonLd(makeSite({ description: hostile }));

    // Act
    const json = serializeJsonLd(data);

    // Assert
    expect(json).not.toContain('<');
    expect(JSON.parse(json)).toEqual(data);
  });
});
