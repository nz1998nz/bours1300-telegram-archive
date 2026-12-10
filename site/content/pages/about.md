+++
title = "About"
path = "about"
template = "page.html"
+++

{{ avatar() }}

*A static mirror of the public Telegram channel [@tradetogetherisbest](https://t.me/tradetogetherisbest).*

تجارب شخصی  ترید با ایچیموکو  
<https://www.youtube.com/@learntogether-kx6di>

**1.78K** subscribers · **1.96K** images · **311** videos · **37** files · **65** links · **257** audios

🎧 Podcast: [audio](https://nz1998nz.github.io/telegram_channel_to_static_website/podcast.xml) · [video](https://nz1998nz.github.io/telegram_channel_to_static_website/video-podcast.xml)





In the git repository: **251 MB** — **24%** of the [1 GB GitHub Pages limit](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages#usage-limits).

In [GitHub Releases](https://github.com/nz1998nz/telegram_channel_to_static_website/releases): **555 MB** of media files — outside git, so it doesn't count toward the limit.

By kind:

- **Audio** 141 MB
- **Images** 104 MB
- **Text** 5.5 MB
- **Other** 39.3 KB

Largest files:

- 4.5 MB — cb63435f7cb37d10.ogg
- 4.0 MB — 179d0be3a09cc1db.ogg
- 3.8 MB — c05ae2552413de38.ogg
- 3.2 MB — comment-1599199503-47303-01.ogg
- 2.8 MB — ba36801fd820b22d.ogg
- 2.7 MB — aee6e29720f526b5.ogg
- 2.6 MB — 3df94ca092d4e153.ogg
- 2.5 MB — 9a0f50243c6f9dc3.ogg
- 2.3 MB — 929898e217cd4fe0.ogg
- 2.3 MB — e7ec4de5a9ec853f.ogg

Generated in **5m 40s**.

Last updated **2026-12-10 19:34 UTC** · [build log](https://github.com/nz1998nz/telegram_channel_to_static_website/actions/runs/48627318316)



Source repository: [https://github.com/nz1998nz/telegram_channel_to_static_website](https://github.com/nz1998nz/telegram_channel_to_static_website)

**No Telegram bot, token, or API is needed for the public web preview** — the site is built from it, with all media except audio and big videos downloaded locally, so it keeps working even if the channel is removed.

The optional [MTProto](https://github.com/Lonami/grammers) backend was not used — public web preview only. Enable it with the `mtproto` build feature and Telegram API credentials.



<ul class="commits"><li title="Removed scheduled trigger for daily workflow."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/52a80d04a44ed9be8564705fb9369f5a08997a47"><code>52a80d0</code></a> Remove daily schedule from GitHub Actions workflow <span class="cdate">2026-12-10</span></li><li title="Use title_max_len (default 200 characters) instead of a hardcoded 64-character cap for related-post labels, preserve normal punctuation such as parentheses in HTML-rendered [[extra.related]] labels, and truncate on word boundaries using character counts rather than byte offsets.&#10;&#10;Also match balanced parentheses inside Markdown link/image URLs in strip_md so links like Wikimedia Commons File:...(604).jpg do not leak trailing fragments into plain text, descriptions, or related labels.&#10;&#10;Bump version to v0.85.2."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/297de0d7cae078ab761d5a108aa981a52675c098"><code>297de0d</code></a> Raise related-post label cap to title_max_len and break on word boundaries <span class="cdate">2026-12-05</span></li><li title="Download MTProto comment videos, audio, stickers, and documents (plus optional channel media) via precise: true chunking directly from each file's owning data center instead of grammers's client.download_media, which requested 512 KiB chunks with precise: false and truncated every non-photo attachment at the last 512 KiB boundary (or 0 bytes under 512 KiB).&#10;&#10;Raise the per-file comment media timeout to 900s without aborting an already-started download at the 180s sync budget so large comment videos and archives can finish cleanly and be reused from GitHub Releases on subsequent runs.&#10;&#10;Bump version to v0.85.1."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/ac90bcf719de3eac6da3fba4ecba0b9347c98476"><code>ac90bcf</code></a> Use exact chunked downloads for all MTProto comment media <span class="cdate">2026-12-04</span></li><li title="Archive comment photos, stickers, videos, audio/voice notes, and documents across both the public web-embed fetcher and the optional MTProto backend. Store local comment media under site/static/comment-media/ (pruned when comments or posts are removed) and offload comment videos, .tar.xz archives, and &gt;= 50 MiB attachments to the media GitHub Release when VIDEO_RELEASES is enabled, reusing confirmed Release assets and preserving MTProto-archived media during web-only runs.&#10;&#10;Prioritize legacy has_media threads newest-first for upgrade, render archived media across post pages and all full-post views with base-url and offline support, extend integrity checks to cover local and Release comment media, and document the feature.&#10;&#10;Bump version to v0.85.0."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/39407d7c1dbe6869d4ff5538e7bac45b6c315060"><code>39407d7</code></a> Archive and render discussion comment media <span class="cdate">2026-12-03</span></li><li title="Run MTProto discussion sync after media enrichment and stop starting new&#10;discussion fetches when remaining budget is smaller than the per-request&#10;timeout, so a discussion FLOOD_WAIT/deadline can never abort or discard&#10;fetched videos, audio, photos, attachments, or reactions.&#10;&#10;Reuse poster-only videos already confirmed in the repository's `media`&#10;GitHub Release inventory — skipping redundant MTProto downloads on live&#10;runs when byte size and extension match, and preserving playable Release&#10;videos (including video-podcast.xml entries, #video tagging, release&#10;integrity checks, and portable exports) when MTProto is skipped or&#10;unconfigured.&#10;&#10;Bump version to v0.84.1."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/1da7365148e23c541a9150d5c04002b42d102649"><code>1da7365</code></a> Reuse confirmed Release videos and decouple MTProto discussion sync <span class="cdate">2026-12-02</span></li><li title="Fetch public channel-post discussions via Telegram's public web embed&#10;(?embed=1&amp;discussion=1) when MTProto is not configured, while keeping&#10;MTProto discussion sync (now skipping zero-comment posts and recording&#10;verified channel/group-admin authorship instead of 'Unknown author').&#10;&#10;Render archived discussions on post pages and all full-post views (home&#10;feed, /tags/&lt;tag&gt;/full/, and /day/&lt;date&gt;/) with per-post heading IDs,&#10;disabled via --no-discussions / DISCUSSIONS=false / discussions = false.&#10;&#10;Promote hashtags from channel and discussion-group admin comments into&#10;post taxonomies, clickable body tag links, tag counts, pagination&#10;tooltips, calendar metadata, and related-post ranking, and hide&#10;tags-only owner comments once promoted.&#10;&#10;Bump version to v0.84.0."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/fbebdfa7ca5edd869f284ebfb32d84d17f528973"><code>fbebdfa</code></a> Render comments on full-post views, fetch via web embed, and promote owner comment tags <span class="cdate">2026-12-01</span></li><li title="Move the forwarded-channel tooltip fixture in zola_build_produces_expected_html to post 3 so it renders on page 1 of the paginated home feed (posts_per_page = 2), and bump the patch release to v0.83.1."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/24e1cffe88a65bdb9c861fad0dc6331518c1adad"><code>24e1cff</code></a> Attach forwarded-channel e2e fixture to a page-1 post <span class="cdate">2026-12-01</span></li><li title="Fetch public forwarded Telegram channel descriptions and subscriber counts once per unique channel in linktitles::enrich, emit forwarded_from_title in post front matter, and attach it as the title attribute on repost source attributions. Closes #4.&#10;&#10;Document Portage installation (source and binary ebuilds plus daily OpenRC/systemd services) in README.md, add unit/mock/e2e test coverage, and bump the release to v0.83.0."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/0a1c6f1be51878372516947466533c41758a441d"><code>0a1c6f1</code></a> Add forwarded channel description and subscribers to repost tooltips <span class="cdate">2026-12-01</span></li><li title="Fold standalone, non-forwarded tags-only posts with all immediately following reposts sharing the exact same timestamp, even when those reposts carry their own hashtags, so tag pages show the reposted content.&#10;&#10;Preserve forwarded attribution, reply, and poll metadata on merged posts, track the constituent forwarded message ID so MTProto still resolves original forward links, document the grouping behavior, add regression tests, and bump the release to v0.82.0."><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/835bd4542a4f10dff00e666ae08d1b707278a7a7"><code>835bd45</code></a> Merge tags-only posts with same-timestamp reposts <span class="cdate">2026-12-01</span></li><li title="Gate only the SonarQube scan on token availability so forks and pull requests without SONAR_TOKEN still run tests and generate coverage. Keep the token scoped to the scan step and set the job timeout to 360 minutes.&#10;&#10;Document the optional scan and fork configuration, and bump the patch release to v0.81.3.&#10;&#10;Co-authored-by: OpenAI ChatGPT &lt;noreply@openai.com&gt;"><a href="https://github.com/nz1998nz/telegram_channel_to_static_website/commit/8a337837487bb9b9f369f2ff8492d144ed0eda4f"><code>8a33783</code></a> Skip SonarQube scanning when its token is unavailable <span class="cdate">2026-11-28</span></li></ul>
