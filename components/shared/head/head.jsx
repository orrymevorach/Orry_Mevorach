import React from 'react';
import NextHead from 'next/head';

// Next.js adds the charset meta tag itself, and the lang attribute is set on
// <html> in pages/_document.js.
export default function Head({ title = '' }) {
  const pageTitle = `Orry Mevorach | ${title || 'Freelance Web Developer'}`;

  return (
    <NextHead>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="X-UA-Compatible" content="ie=edge" />
      <meta
        name="description"
        content="Orry is a freelance web developer, who specializes with JavaScript and React, located in Toronto, ON."
      />
      <meta
        name="keywords"
        content="Freelance web developer, web developer, toronto, frontend developer, senior frontend developer, react, contentful, next.js, contractor"
      />
      <title>{pageTitle}</title>

      {/* Icon */}
      <link
        rel="icon"
        href="https://orry-mevorach.s3.ca-central-1.amazonaws.com/smiley.png"
      />

      {/* Icon library stylesheet, pinned to an exact version so a new release
          on the CDN cannot change the site without a code change */}
      <link
        rel="stylesheet"
        type="text/css"
        href="https://cdn.jsdelivr.net/npm/devicon@2.18.0/devicon.min.css"
      />
    </NextHead>
  );
}
