# Source registry

Baseline research: 2026-12-19. All pages below were fetched on that date unless marked **[Unverified]** (search snippet only, or the statement was not found on the fetched page). Links are starting points, not frozen policy: re-open the page when a decision depends on it and report conflicts instead of guessing. Rules marked [Inference] in [rules.md](rules.md) are judgement drawn from these sources, not statements they make.

## Usability research
- [NN/g: 10 usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — #4 "Users should not have to wonder whether different words, situations, or actions mean the same thing… Follow platform and industry conventions." #8 "Interfaces should not contain information that is irrelevant or rarely needed."
- [NN/g: Tabs, used right](https://www.nngroup.com/articles/tabs-used-right/) — "Use only one row of tabs"; "Don't mix and match tab types"; "If you don't find distinct groupings, tabs are likely the wrong interface control… a single-page layout with subheadings would be more appropriate." No statement on tabs nested inside tab panels.
- [NN/g: Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) — beyond 2 levels usability is typically low.
- [NN/g: Wizards](https://www.nngroup.com/articles/wizards/), [Filters vs facets](https://www.nngroup.com/articles/filters-vs-facets/), [Confirmation dialogs](https://www.nngroup.com/articles/confirmation-dialog/), [Empty states](https://www.nngroup.com/articles/empty-state-interface-design/), [Error messages](https://www.nngroup.com/articles/error-message-guidelines/), [Skeleton screens](https://www.nngroup.com/articles/skeleton-screens/), [Visibility of system status](https://www.nngroup.com/articles/visibility-system-status/).

## Design systems
- [Carbon: Status indicators](https://carbondesignsystem.com/patterns/status-indicator-pattern/) (page inconsistent on 2 vs 3 cues), [Carbon: Empty states](https://carbondesignsystem.com/patterns/empty-states-pattern/).
- [Atlassian: Error messages](https://atlassian.design/foundations/content/designing-messages/error-messages), [Atlassian: Lozenge](https://atlassian.design/components/lozenge/usage).
- [Primer: Degraded experiences](https://primer.style/product/ui-patterns/degraded-experiences/).
- [Shopify App Home: Settings template](https://shopify.dev/docs/api/app-home/patterns/templates/settings).
- Polaris account connection ("Always use the verb Connect") — [Unverified]: search snippet; the page now redirects.

## Platform and marketplace guidelines
- [Slack Marketplace guidelines and requirements](https://docs.slack.dev/slack-marketplace/slack-marketplace-app-guidelines-and-requirements/) — state, minimal scopes, usable with required scopes only, actionable errors, token revocation on delete, no token logging.
- [Zapier integration checks](https://docs.zapier.com/platform/publish/integration-checks-reference) (D002, D011, D026), [connection label](https://docs.zapier.com/platform/build/connection-label), [test auth](https://docs.zapier.com/platform/build/test-auth).
- [Stripe API keys](https://docs.stripe.com/keys), [Stripe webhooks](https://docs.stripe.com/webhooks), [Stripe Apps settings sign-in](https://docs.stripe.com/stripe-apps/patterns/settings-signin).
- GitHub: [webhook best practices](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks), [redelivering webhooks](https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/redelivering-webhooks), [authorizing GitHub Apps](https://docs.github.com/en/apps/using-github-apps/authorizing-github-apps), [reviewing installed apps](https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps), [personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens).
- [Google granular OAuth permissions](https://developers.google.com/identity/protocols/oauth2/resources/granular-permissions).
- Microsoft Teams tab design (prefer SSO) — [Unverified]: search snippet only.

## Standards
- [RFC 8252 OAuth 2.0 for native apps](https://datatracker.ietf.org/doc/html/rfc8252) §6, §8.9, §8.12.
- [WCAG 2.2 Use of color (1.4.1)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), [Status messages (4.1.3)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
- [WAI-ARIA APG: Modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

## Products observed
- [Vercel integrations](https://vercel.com/docs/integrations), [Notion connections](https://www.notion.com/help/add-and-manage-connections-with-the-api), [Linear integration directory](https://linear.app/docs/integration-directory), [Datadog integrations](https://docs.datadoghq.com/getting_started/integrations/), [Airbyte add a source](https://docs.airbyte.com/platform/using-airbyte/getting-started/add-a-source), [Retool troubleshooting](https://docs.retool.com/data-sources/guides/troubleshooting), [n8n credential sharing](https://docs.n8n.io/credentials/credential-sharing/), [Make credential requests](https://help.make.com/credential-requests), [Atlassian reauthorize connector](https://support.atlassian.com/organization-administration/docs/reauthorize-a-connector/).
- [Unverified]: Make "replace connections across modules", Retool JDBC test scope.
- Not checked: Segment (403), Dify tools, Postman, RudderStack, Google Workspace Marketplace, Atlassian Forge, Salesforce Lightning, Fluent 2, Apple HIG.

## Gaps
- No fetched source rules on "Catalog | Connected" as tabs vs one page; IA-2/IA-4 are [Inference] from Notion's separate entries and NN/g tab guidance.
- No fetched source requires an in-UI data-egress notice; AI-1 is [Inference].
