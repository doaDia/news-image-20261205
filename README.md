# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/doaDia/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/doaDia/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image that sums up the world's news of Saturday 5 December 2026: the Fort Hood firing squad — the first US military execution since 1961 — going ahead at 1pm CT after the Supreme Court cleared it; militants seizing hostages at Barrick's Reko Diq copper-gold mine in Pakistan; a US F-16 going down near the Strait of Hormuz with its pilot rescued by a drone boat; Indonesia's Papua unrest toll rising to 64 dead; a truck fire killing 26 in a Fujian highway tunnel; and the Abu Dhabi Ukraine talks ending without a breakthrough — with John Bolton's six-month sentence and India's rate hike in the footer.

The picture is a newspaper front page drawn for this day alone: the masthead names the date, the lead story is the Fort Hood execution, and six more stories cover Pakistan, Hormuz, Indonesia, China, Ukraine and Washington. Every story is drawn from what news services reported on 5 December 2026 (UTC day), checked on the late morning of 5 December 2026. The jobs report (-6,000 payrolls) and Bitcoin under $50,000 are deliberately not used — both are 4 December news, already the previous day's contest stories.

## Stories in the image

- **Fort Hood / Execution (lead):** Firing squad at Fort Hood today — the Supreme Court refused on Friday to halt the execution of former Army Maj. Nidal Hasan, who killed 13 people in the 2009 attack; he dies by firing squad at 1pm CT, the first US military execution since 1961 and the first firing squad since 1945.
- **Pakistan / Reko Diq:** Hostages seized at Barrick mine — militants storm the Reko Diq copper-gold camp in Balochistan; foreign nationals are among the hostages and a rescue operation is under way. The exact hostage count is unconfirmed.
- **Hormuz / F-16:** US jet down, pilot rescued — an F-16 goes down near the Strait of Hormuz; the pilot is picked up by a Saronic Corsair drone boat and is "in great shape". The cause is unclear.
- **Indonesia / Papua:** Riots toll now 64 dead — police count 62 dead in Papua and 2 in Kendari; 69 hurt and 11,111 displaced. The worst toll is in Wamena: 39.
- **China / Tunnel fire:** Truck blaze kills 26 — a semi-trailer catches fire inside the Jikeng Tunnel in Fujian late on Friday night; thick smoke traps the vehicles behind it.
- **Ukraine / Talks:** Abu Dhabi talks end, no deal — US envoys head to Moscow and Dublin after the trilateral talks wrap up without a breakthrough.
- **Washington / Bolton:** Bolton jailed 6 months — the former national security adviser is sentenced for unlawfully retaining classified material; he pleaded guilty in June.
- **Footer:** India hikes rates to 6% — the central bank raises its key rate by 50 basis points. Tesla FSD launches in China as a Level 2 driver-assistance system.

## How it is built

`entry.png` is the finished 1024×1024 front page, rendered with a Python script (PIL + DejaVu fonts) from the verified stories of the day. `main.ts` is a small Node 22 program, standard library only: it copies `entry.png` to `/output/entry.png`, so both grading runs write byte-identical output and no network is needed at run time.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
