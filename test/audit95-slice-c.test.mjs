import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";
import {
  HeroCanvasLogo, HeroArtist, HeroAlbum, HeroRadio, HeroDashboard, HeroDarkCta,
} from "../dist/HeroCanvasLogo.js";
import {
  AlbumCard, SongCard, ArtistCard, PlaylistCard, ProductCard,
} from "../dist/MusicCard.js";
import {
  FullCard, ArtistPageCard, CartProductCard, ArtistLandingLayout,
} from "../dist/FullCard.js";
import { Splitter } from "../dist/Splitter.js";
import { DescriptionList } from "../dist/DescriptionList.js";

const render = (Component, props, ...children) =>
  renderToStaticMarkup(React.createElement(Component, props, ...children));
const blocked = "javascript:alert(1)";

describe("audit95 slice C: layout heroes cards shell splitter description", () => {
  it("bare DashboardShell renders the full Space dashboard, not an S placeholder", () => {
    const html = render(DashboardShell, null);
    for (const text of [
      "Stackdio", "Main menu", "Dashboard", "My releases", "Upload", "Radio",
      "Business", "Analytics", "Royalties", "Events", "Settings", "Sign out",
      "Your releases and royalties this month at a glance.",
      "Search dashboard", "Notifications", "SK",
      "Total plays", "269.6K", "Royalties", "Rp2.73M", "Followers", "48,210",
      "Kawaranai Rizumu", "Radio slot booked", "Royalty payout",
    ]) assert.match(html, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), text);
    assert.doesNotMatch(html, /stackdiorama-shell__glyph[^>]*>S</);
    assert.match(html, /aria-label="Notifications/);
    // Explicit empty props still opt out of every default.
    const empty = render(DashboardShell, {
      brand: "Acme", nav: [], title: "Home", subtitle: null,
      notifications: [], avatar: null, topActions: null,
      sidebarFooter: null, children: "Custom body",
    });
    assert.match(empty, /Custom body/);
    assert.doesNotMatch(empty, /My releases|Kawaranai Rizumu|Sign out/);
  });

  it("DashboardShell blocks script hrefs, disabled clicks and modified navigation", () => {
    const html = render(DashboardShell, {
      nav: [
        { label: "Evil", href: blocked },
        { label: "Off", href: "#off", disabled: true },
        { label: "Blank", href: "https://example.com", attributes: { target: "_blank" } },
      ],
      children: "x",
    });
    assert.doesNotMatch(html, /javascript:/);
    assert.match(html, /rel="noopener noreferrer"/);
  });

  it("heroes render real Space defaults and safe actions", () => {
    assert.match(render(HeroCanvasLogo, null), /Your releases, your radio/);
    assert.match(render(HeroCanvasLogo, null), /Start releasing/);
    assert.match(render(HeroCanvasLogo, null), /Listen to radio/);
    const artist = render(HeroArtist, null);
    assert.match(artist, /ORU/);
    assert.match(artist, /Play top track/);
    assert.match(artist, />Follow</);
    assert.match(artist, /48\.2K/);
    const album = render(HeroAlbum, { title: "Mada Ikiteiru" });
    assert.match(album, /Play album/);
    assert.match(album, /aria-label="Like album"/);
    assert.match(album, /aria-label="Share album"/);
    const radio = render(HeroRadio, { title: "Radio Stackdio" });
    assert.match(radio, /Live now/);
    assert.match(radio, /3,218/);
    assert.match(radio, /Listen live/);
    assert.match(render(HeroDashboard, { title: "Artist dashboard" }), /269\.6K/);
    assert.match(render(HeroDashboard, { title: "Artist dashboard" }), /Open dashboard/);
    const cta = render(HeroDarkCta, { title: "Your music deserves to be heard." });
    assert.match(cta, /Create artist account/);
    assert.match(cta, /See the player/);
    const evil = render(HeroDarkCta, {
      title: "x",
      primaryAction: { label: "Evil", href: blocked },
      secondaryAction: { label: "Off", href: "#off", disabled: true },
    });
    assert.doesNotMatch(evil, /javascript:/);
    assert.doesNotMatch(evil, /href="#off"/);
    assert.match(evil, /disabled=""/);
  });

  it("music cards render functional play like follow cart and track preview", () => {
    const album = render(AlbumCard, { title: "Mada Ikiteiru", subtitle: "ORU" });
    assert.match(album, /aria-label="Play Mada Ikiteiru"/);
    assert.match(album, /aria-label="Like Mada Ikiteiru"/);
    assert.match(render(SongCard, { title: "Kawaranai Rizumu" }), /aria-label="Play Kawaranai Rizumu"/);
    assert.match(render(ArtistCard, { title: "ORU", verified: true }), />Follow</);
    const product = render(ProductCard, {
      title: "Vinyl", price: "Rp349K", compareAtPrice: "Rp399K",
      onAddToCart: async () => {},
    });
    assert.match(product, /Rp349K/);
    assert.match(product, /<s[^>]*>Rp399K<\/s>/);
    assert.match(product, /Add to cart/);
    assert.match(render(ProductCard, { title: "Vinyl", soldOut: true }), /Sold out/);
    const playlist = render(PlaylistCard, { title: "Full Album" });
    assert.match(playlist, /Kawaranai Rizumu/);
    assert.match(playlist, /O-Yurushi Mukae/);
    assert.match(playlist, /aria-label="Play Full Album"/);
    const evil = render(AlbumCard, { title: "X", titleHref: blocked });
    assert.doesNotMatch(evil, /javascript:/);
    const linked = render(AlbumCard, {
      title: "X", titleHref: "https://example.com", titleTarget: "_blank",
    });
    assert.match(linked, /rel="noopener noreferrer"/);
    // An explicit action node (even null) suppresses default actions.
    assert.doesNotMatch(render(AlbumCard, { title: "X", action: null }), /aria-label="Play X"/);
  });

  it("full, artist page, cart and landing cards are not empty placeholders", () => {
    const full = render(FullCard, { title: "Mada Ikiteiru - ORU" });
    assert.match(full, /aria-label="Play"/);
    assert.match(full, /aria-label="Like"/);
    assert.match(full, /aria-label="Share"/);
    assert.doesNotMatch(
      render(FullCard, { title: "X", titleHref: blocked, primaryAction: { label: "Go", href: blocked } }),
      /javascript:/,
    );
    const page = render(ArtistPageCard, null);
    assert.match(page, /ORU/);
    assert.match(page, />Follow</);
    assert.match(page, /48\.2K/);
    const cart = render(CartProductCard, {
      title: "Vinyl", price: "Rp349K", quantity: Number.NaN,
      summary: [{ label: "Subtotal", value: "Rp349K" }], total: "Rp349K",
    });
    assert.match(cart, /aria-label="Decrease quantity"/);
    assert.match(cart, /aria-label="Remove item"/);
    assert.match(cart, /stackdiorama-cart-product-card__swipe/);
    assert.match(cart, /href="#checkout"/);
    assert.doesNotMatch(cart, /NaN/);
    const landing = render(ArtistLandingLayout, null);
    for (const text of ["ORU", "Still alive, still playing.", "Play the album",
      "Featured release", "Playlist", "Store", "Mada Ikiteiru vinyl"]) {
      assert.match(landing, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), text);
    }
  });

  it("splitter clamps to 0-100 and description list has Space defaults", () => {
    const splitter = render(Splitter, { size: 50, minSize: -40, maxSize: 240 });
    assert.match(splitter, /aria-valuemin="0"/);
    assert.match(splitter, /aria-valuemax="100"/);
    assert.match(splitter, /Track list/);
    assert.match(splitter, /Preview/);
    const desc = render(DescriptionList, null);
    assert.match(desc, /Mada Ikiteiru/);
    assert.match(desc, /OGG Opus/);
    assert.match(render(DescriptionList, { items: [] }), /No details/);
  });
});
