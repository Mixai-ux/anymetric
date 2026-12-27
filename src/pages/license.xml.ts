import { target } from '../lib/locales.mjs';
// RSL 1.0 (rslstandard.org/rsl): search is free, AI training and answers are free with visible credit and a working link.
// The licences are alternatives. Words for people: /terms, section 8.
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rsl xmlns="https://rslstandard.org/rsl">
  <content url="/">
    <license>
      <permits type="usage">search ai-index</permits>
      <payment type="free"/>
    </license>
    <license>
      <permits type="usage">ai-train ai-input</permits>
      <payment type="attribution">
        <custom>${target.site}/terms</custom>
      </payment>
    </license>
    <copyright type="organization" contactEmail="lab@anymetric.ai">Anymetric</copyright>
    <terms>${target.site}/terms</terms>
  </content>
</rsl>
`, { headers: { 'Content-Type': 'application/rsl+xml; charset=utf-8' } });
