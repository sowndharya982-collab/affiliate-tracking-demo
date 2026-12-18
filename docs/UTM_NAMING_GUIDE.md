# UTM Naming Guide

A practical convention for consistent campaign reporting. Adapt it to your team's analytics governance.

## Required parameters

| Parameter | Purpose | Example |
|---|---|---|
| `utm_source` | Platform or referrer | `instagram`, `google`, `newsletter` |
| `utm_medium` | Channel type | `paid_social`, `cpc`, `email`, `organic_social` |
| `utm_campaign` | Campaign identifier | `2026_summer_launch` |

## Optional parameters

| Parameter | Purpose | Example |
|---|---|---|
| `utm_content` | Creative distinction | `video_01`, `carousel_a` |
| `utm_term` | Keyword or audience label | `running_shoes` |
| `affiliate_id` | Partner identifier | `publisher_24` |
| `click_id` | Demo click reference | `click_demo_001` |

## Recommended rules

1. Prefer lowercase ASCII and underscores.
2. Use the same vocabulary across campaigns.
3. Never put personally identifiable or sensitive information in campaign parameters.
4. Do not reuse campaign names for unrelated initiatives.
5. Keep creative labels in `utm_content`, not in `utm_campaign`.

UTM values can appear in browser history, server logs, referrer headers, and analytics systems. Never include email addresses, phone numbers, names, passwords, or access tokens.
