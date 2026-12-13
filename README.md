<a href="https://shawnrruss.github.io/shawnrruss/#watch-reel">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/shawnrruss/shawnrruss/d04fda8aff2fb5bea682c117921705280976392e/docs/media/profile.png">
    <img src="https://raw.githubusercontent.com/shawnrruss/shawnrruss/d04fda8aff2fb5bea682c117921705280976392e/docs/media/profile.gif" width="100%" alt="Shawn Russ — A fix you can verify. Watch my 40-second software reel.">
  </picture>
</a>

**[Portfolio ↗](https://shawnrruss.github.io/shawnrruss/)** &nbsp; · &nbsp; [Reel (0:40)](https://shawnrruss.github.io/shawnrruss/#watch-reel) &nbsp; · &nbsp; [Work with me on Upwork](https://www.upwork.com/freelancers/~01159cc098d8e7ab67)

I fix software bugs and automate workflows in Python and TypeScript. I turn a failing example into a focused patch and a regression test your team can rerun. I use AI-assisted development and review the results before submission.

## Selected work

| [![Two conflicting YAML values flagged by the merged PyRIT fix](https://raw.githubusercontent.com/shawnrruss/shawnrruss/d04fda8aff2fb5bea682c117921705280976392e/docs/media/pyrit.jpg)](https://shawnrruss.github.io/shawnrruss/#watch-yaml) | [![Muddy Paws appointment scheduler](https://raw.githubusercontent.com/shawnrruss/shawnrruss/d04fda8aff2fb5bea682c117921705280976392e/docs/media/book.jpg)](https://shawnrruss.github.io/shawnrruss/#watch-book) |
| :--- | :--- |
| **[Microsoft PyRIT · 0:20](https://shawnrruss.github.io/shawnrruss/#watch-yaml)**<br>My merged fix catches duplicates and preserves valid overrides. [Compare eight cases](https://shawnrruss.github.io/shawnrruss/#fix). | **[Muddy Paws · 0:24](https://shawnrruss.github.io/shawnrruss/#watch-book)**<br>A booking demo that leaves ten minutes for cleanup. [Try a second booking](https://shawnrruss.github.io/shawnrruss/#booking). |
| [![Storybook selects the public Button for the documentation](https://raw.githubusercontent.com/shawnrruss/shawnrruss/d04fda8aff2fb5bea682c117921705280976392e/docs/media/story.jpg)](https://shawnrruss.github.io/shawnrruss/#watch-story) | [![Northwind Roasters animated annual report with sample sales](https://raw.githubusercontent.com/shawnrruss/shawnrruss/d04fda8aff2fb5bea682c117921705280976392e/docs/media/coffee.jpg)](https://shawnrruss.github.io/shawnrruss/#watch-coffee) |
| **[Storybook · 0:24](https://shawnrruss.github.io/shawnrruss/#watch-story)**<br>In a local test, [my proposed fix](https://github.com/storybookjs/storybook/pull/38304) keeps the public button in the docs in either file order. | **[Northwind · 0:20](https://shawnrruss.github.io/shawnrruss/#watch-coffee)**<br>An animated sales report for a fictional roastery checks each breakdown against the annual total. |

## Selected merged contributions

| Pull request | Change |
| --- | --- |
| [Microsoft PyRIT #4523](https://github.com/microsoft/PyRIT/pull/4523) | Fix 13 `unsound-assignment` findings across nine scoped model and registry files (UA-6), with taxonomy YAML validation and regression coverage. |
| [Salt #70653](https://github.com/saltstack/salt/pull/70653) | Fix `file_client: local` minion connections by adding `AsyncPillar.aclose()`, with regression coverage. |
| [Microsoft PyRIT #3956](https://github.com/microsoft/PyRIT/pull/3956) | Reject duplicate YAML keys while preserving merge overrides, with regression coverage for both supported loader backends. |
| [Microsoft PyRIT #4145](https://github.com/microsoft/PyRIT/pull/4145) | Update the Copilot SDK session integration while preserving local multi-turn history; cover session settings and fallbacks with offline tests. |
| [Microsoft PyRIT #3815](https://github.com/microsoft/PyRIT/pull/3815) | Restore the queued state to scenario history filters, shared URLs, and API requests. |
| [Microsoft PyRIT #4305](https://github.com/microsoft/PyRIT/pull/4305) | Make private CLI banner helpers keyword-only without changing public behavior. |
| [elmo #1089](https://github.com/elmohq/elmo/pull/1089) | Add regression tests for API-key scope conversion, ordering, and round trips. |

## Case studies

Two examples of the problem, the fix, the checks, and the maintainer review:

- [Microsoft PyRIT: type safety and YAML validation](case-studies/pyrit-ua6.md) — Resolve 13 typing findings and address an empty-YAML edge case during review.
- [Salt: restoring local-file minion connections](case-studies/salt-local-minion.md) — Add missing asynchronous cleanup and a regression test for `file_client: local`.

## Independent project: Simlab

[See the code and example reports](https://github.com/shawnrruss/demo-sim-lab). Simlab is a Python project for exploring staffing and project timelines. It includes a repeatable queue simulation, a Monte Carlo schedule model, and standalone reports. Tests compare key outputs against analytical reference cases, and CI covers Windows and Linux. The published examples use simulated data and are not client work or validated business forecasts.

Available for scoped Python automation, bug fixes, and regression-test work.
