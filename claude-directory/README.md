# Humanizer PRO for Claude

Connects Claude to your Humanizer PRO account through the hosted server at `https://texthumanizer.pro/mcp`. This folder holds instructions and connection details only. It contains no scripts.

## What it does

- **Rewrite** text you own or may edit. This is a style edit that removes stock AI phrasing and makes the wording more natural, in Everyday, Formal, or SEO mode. Each completed pass uses your account's words.
- **AI score (optional)** with `scan_ai_detection`: estimates how AI-like a text reads when you ask for an AI score. It does not change your text and makes no guarantee about who wrote a text or what score another tool will give.
- **Compare two drafts** and flag changed numbers, missing phrases and changes in meaning.
- **Check your word balance** against a list of drafts. Only word counts are sent.

## Try it

- "Compare both drafts and flag any changed numbers or missing phrases."
- "Check my live balance for three drafts of 800, 500 and 300 words in order."
- "Rewrite my product description in SEO mode: ..."
- "Give me an AI score for this paragraph: ..."

## Sign in and cost

You need a Humanizer PRO account. Sign in through Claude's connector controls (OAuth). A free account includes 500 words, one time. Paid plans are listed at https://texthumanizer.pro/pricing.

## Data

Text is sent only when you ask for a rewrite or an AI score. Rewrites go to Rephrasy, and the source and result are saved in your Humanizer PRO history. AI-score checks go to ZeroGPT only when you ask for an AI score, and that text is not saved in your Humanizer PRO history. See [PRIVACY.md](PRIVACY.md).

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
