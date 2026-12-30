# Humanizer PRO for Claude

Humanizer PRO is a style editor for Claude. Rewrites are written by Rephrasy's AI rewriting model (rephrasy.ai), called through Humanizer PRO's API.

Connects Claude to your Humanizer PRO account through the hosted server at `https://texthumanizer.pro/mcp`. This folder holds instructions and connection details only. It contains no scripts.

## What it does

- **Rewrite** drafts you own or may edit. This is a style edit that removes stock AI phrasing and makes the wording read naturally, in Everyday, Formal, or SEO style. Each completed pass uses your account's words.
- **Compare two drafts** and flag changed numbers, missing phrases and changes in meaning.
- **Check your word balance** against a list of drafts. Only word counts are sent.

## Try it

- "Compare both drafts and flag any changed numbers or missing phrases."
- "Check my live balance for three drafts of 800, 500 and 300 words in order."
- "Rewrite my product description in SEO mode: ..."

## Sign in and cost

You need a Humanizer PRO account. Sign in through Claude's connector controls (OAuth). A free account includes 500 words, one time. Paid plans are listed at https://texthumanizer.pro/pricing.

## Data

Text is sent only when you ask for a rewrite. The text you ask to rewrite is sent to Humanizer PRO, and the source and result are saved in your Humanizer PRO history. Balance checks send word counts, never text. See [PRIVACY.md](PRIVACY.md).

## Limits

Rewrites can change facts or meaning, so review them before use. Follow the disclosure rules of your employer, client or publisher.

## Troubleshooting

- **Tools are missing or ask you to sign in:** open Claude's connector settings, reconnect Humanizer PRO and sign in again. In Claude Code, run `/mcp` and choose humanizer-pro.
- **Not enough words:** the reply shows how many words the text needs and how many you have. Use a shorter selection, or check your balance first.
- **A rewrite times out:** check your word balance before trying again, then use a shorter text.
- **Something else:** see https://texthumanizer.pro/mcp-docs or email hello@khadinakbar.com. Do not include private drafts in the email.

## Links

- Documentation and support: https://texthumanizer.pro/mcp-docs
- Privacy policy: https://texthumanizer.pro/privacy
- Terms of service: https://texthumanizer.pro/terms
- Contact: hello@khadinakbar.com
