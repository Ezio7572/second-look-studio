# Second Look Studio

A browser-based demonstration for [PetFinder.my AI Fur Good](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview). One intake model orders a human review queue. Rescuers, managers, sponsors and donors share a simulated ledger. The project has no affiliation with the competition host. Use fictional details only. No money moves.

## Try the four roles

Open [index.html](index.html) in current Chrome or Edge, or serve this directory on a static HTTPS host. The HTML contains the complete application source, readable JavaScript and CSS, inline portraits and fonts, a 100-tree ranker and historical summaries. No compilation or API key is required. The per-browser demo stores local changes where available. Use Demo to reset. Sharing a browser shares this local state.

1. From **View as → Rescuer → Improvement lab**, enter a female cat, 16 months, medium adult size, short coat, quantity one. Check that the relative score reaches 94 of 99 cutoffs. Start a campaign and name her Nori. Set a goal of RM 100, with RM 60 for meals and RM 40 for bedding.
2. In **Management**, compare Nori with Sunny and check the care plan. Try approval without checking the review box. Then confirm the review and publish. All requests can receive a human review.
3. In **Sponsor**, reserve RM 25. The pledge changes the available budget. Nothing is credited yet.
4. In **Donor**, confirm RM 50 and inspect RM 75 of gross credit with RM 25 left to goal. Receipts record integer sen. Try an excessive gift. Inspect Insights and post a fictional care update as the rescuer.

The demo cannot authenticate a user, verify a real campaign, receive funds or provide a secure audit log. Never submit real personal, payment or case information. On a real service the operator would verify accounts and settle payments through an approved provider with server-side concurrency controls and abuse screening.

## Reproduce the model and scenarios

Attach [the competition data](https://www.kaggle.com/competitions/petfinder-ai-fur-good/data) to [studio.ipynb](studio.ipynb) on Kaggle, then run all cells. For a local run use Python 3.12, the [tested dependencies](requirements.txt) and a Jupyter environment. Put your own authorized copy of the adoption training CSV at `input/train.csv` in a private working directory. Run the notebook there. Never commit the input directory. The notebook verifies the input checksum. Outputs include the frozen rank.json, comparisons and cost scenarios. Tests can be rerun with `node check.cjs` using Node 24 and its built-in modules.

The notebook reconstructs the six-field gradient booster, compares its development scores with frozen tree parameters and tests the same model used by the browser. The parameters are zlib-compressed JSON in the notebook. The original development split holds out entire rescuer accounts. The final test has already been used. The [test summary](results/assessment.csv), [paired intervals](results/intervals.csv) and [access checks](results/subgroups.csv) are historical estimates. See [the evaluation protocol](protocol.md). Supplementary development charts in the web interface are fixed historical comparisons from the project analysis. The notebook focuses on the deployed decision, baselines, uncertainty and [financial scenarios](results/economics.csv).

The queue uses a relative risk of a long adoption wait. It cannot infer urgency, lifetime cost, likelihood of donating or the effect of a gift. At 295 reviews the method found roughly 167 of 927 long waits, including only 23 of 480 among younger animals. Keep manual referral available. The intervention still requires a prospective test.

## Source and credits

The complete source is [index.html](index.html). Its inline `DATA` object holds the model and display inputs. Search for `function rank(`, `function transact(`, `function lockedReview(` and `function scenario(` for the main decisions. [check.cjs](check.cjs) verifies reference scores and ledger behavior.

Original software and model code use the [MIT License](LICENSE). Original written documentation is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Third-party content and competition inputs have separate terms. See [notices](NOTICE.md). AI assistance was used in coding, testing, analysis and drafting.
