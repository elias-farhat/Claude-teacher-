# Word alignment report

- Voice: `scripts/stubbs/voice.wav` (46.68 s) · script: `scripts/stubbs/SCRIPT.md` (10 lines, 109 words)
- Method: torchaudio MMS_FA forced alignment of the script text; check transcript by faster-whisper medium.en
- First word 'For' at 0.06 s · last word 'America' ends at 46.28 s
- Heard 106 words; aligned vs Whisper start time: median 0.061 s, 90th pct 0.163 s

## Script vs heard
- 4 difference(s) between the script and the transcript:
  - line 1: script `twenty` · heard `∅` (delete)
  - line 2: script `talkeetna` · heard `talkeedna` (replace)
  - line 2: script `nine hundred` · heard `∅` (delete)
  - line 5: script `wrote` · heard `rode` (replace)

## Pauses longer than 0.4 s between words
- 4.68 → 5.80 s (1.12 s)
- 8.26 → 8.88 s (0.62 s)
- 9.20 → 9.68 s (0.48 s)
- 10.44 → 11.69 s (1.24 s)
- 15.51 → 16.31 s (0.80 s)
- 18.43 → 19.13 s (0.70 s)
- 19.59 → 20.29 s (0.70 s)
- 20.69 → 21.65 s (0.96 s)
- 24.91 → 25.37 s (0.46 s)
- 26.39 → 27.27 s (0.88 s)
- 28.23 → 29.51 s (1.28 s)
- 32.17 → 32.69 s (0.52 s)
- 33.07 → 33.57 s (0.50 s)
- 34.41 → 34.90 s (0.48 s)
- 35.59 → 36.66 s (1.06 s)
- 39.18 → 40.28 s (1.10 s)
- 43.76 → 44.42 s (0.66 s)
- 44.88 → 45.28 s (0.40 s)

## Lines
| line | start | end | words |
|---|---|---|---|
| 1 | 0.06 | 4.68 | For twenty years a small town in Alaska had a cat as its mayor |
| 2 | 5.80 | 10.44 | Talkeetna Alaska About nine hundred people And no human mayor |
| 3 | 11.69 | 18.43 | One day a store manager found a box of kittens in her parking lot One little orange kitten had no tail |
| 4 | 19.13 | 20.69 | His name Stubbs |
| 5 | 21.65 | 26.39 | The story goes the town didn't like the people running for mayor so they wrote in the cat |
| 6 | 27.27 | 28.23 | And Stubbs won |
| 7 | 29.51 | 35.59 | Every day Mayor Stubbs went to work at the general store Napping Greeting tourists Being adored |
| 8 | 36.66 | 39.18 | People came from all over the world just to meet him |
| 9 | 40.28 | 43.76 | No scandals No broken promises No taxes raised |
| 10 | 44.42 | 46.28 | Honestly Best mayor in America |
