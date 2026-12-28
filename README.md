# Mutashabihat

**See the mutashabihat phrases of the Quran juzuk by juzuk, and see how surahs connect through them in a graph.**

Mutashabihat al-lafzi are ayat with similar or repeated wording, for example the same phrase appearing in two surahs with one word changed. They are a well-known challenge in hifz and murajaah. This site puts them side by side so you can compare them, find them, and see the bigger pattern.

**Open the site:** https://mutashabihat.github.io

---

## What's inside

### 1. The list: mutashabihat by juzuk
[`index.html`](index.html)

- Every ayah that shares a repeated phrase with another ayah, grouped by **juzuk**, then by **surah**.
- The shared words are **highlighted in yellow**.
- Under each phrase, small buttons jump to the other ayat where it appears.
- Each ayah has its English translation.
- Filters:
  - **Topic group and topic**: e.g. Stories › Prophets, or a single topic such as Moses.
  - **Root word**: e.g. ب ح ر (bHr, "sea"). Words from that root are outlined in gold.
  - **Phrase**: type Arabic words, e.g. وجوه يومئذ, with or without harakat. It searches the whole Quran, including two-word phrases that are missing from the QUL list.
  - **Go to ayah**: type `2:58` to jump straight to it.
- Your filters are remembered in your browser for next time.

### 2. The graph: how surahs connect
[`graph.html`](graph.html)

- Each circle is a surah. Two surahs are linked when they share a repeated phrase, and thicker lines mean more shared phrases.
- Circle colour shows Makki (grey) or Madani (blue). Circle size shows how many mutashabihat ayat the surah has.
- Click a surah to list its neighbours, then click a link to read the shared phrases.
- It follows the filters you set on the list page. For example, choose the root bHr there, then open the graph to see only the surahs linked through ayat about the sea.
- With a phrase typed in the list, every surah that contains it is linked, searching the whole Quran. Click a surah to read its ayat.
- With no filter, only surahs that share 3 or more phrases are linked, to keep the graph readable.

### At a glance

| | |
|---|---|
| Ayat in the list | 2,232 of 6,236 |
| Repeated phrases | 814 |
| Surahs involved | 91 of 114 |
| Juzuk covered | all 30 |
| Topics | 1,701, in 5 broad groups |
| Root words | 1,137 |

---

## Where the data comes from

| What | Source |
|---|---|
| Repeated phrases (mutashabihat) | [QUL, Quranic Universal Library](https://qul.tarteel.ai/resources/mutashabihat/mutashabihat-ul-quran) by Tarteel |
| Ayah topics | [QUL](https://qul.tarteel.ai) topics dataset |
| Root words | [QUL](https://qul.tarteel.ai) word-root dataset |
| English translation of the ayat | Saheeh International, through the [Quran.com API](https://api-docs.quran.com) |
| Arabic text (Uthmani), juzuk boundaries, surah names, English word meanings | [Quran.com API](https://api-docs.quran.com) |

Credit and thanks go to Tarteel (QUL) and Quran.com for making this data available.

### Please note

- **The phrase list is partial.** QUL's public export is a filtered subset: phrases of 3 or more words found in more than one ayah, without shorter phrases or phrases that sit inside a longer one. Some well-known mutashabihat are therefore missing, such as all two-word phrases. This has been reported to QUL in [TarteelAI/quranic-universal-library#1227](https://github.com/TarteelAI/quranic-universal-library/issues/1227).
- **The licence for QUL's mutashabihat data is not yet confirmed** by Tarteel. This site is a free, non-commercial study tool and credits its sources.
- **Checked against the Arabic text.** Every highlighted word and every root-word outline was checked against its exact word position in the Quran.com text. A small number of source errors were fixed:
  - 3 phrase ranges that were off by one or two words;
  - 1 range that ran past the end of its ayah (48:10);
  - "بَعْدَ مَا" counted as one word in 2:181, 8:6 and 13:37;
  - 1 wrong root entry in 2:282.
- Topic names and root-word meanings are in English, as they come from the sources.

If you spot a mistake, please [open an issue](https://github.com/mutashabihat/mutashabihat.github.io/issues) with the ayah number.

---

## How the files are organised

```
index.html   the list page (by juzuk, then surah)
graph.html   the surah connection graph
data.js      the main data, prepared in advance (about 1.5 MB)
quran.js     words of the ayat with no repeated phrase, loaded only when a filter needs them
english.js   the English translation, loaded after the list appears
search.js    the phrase search: matches everyday spelling to the mushaf spelling
i18n.js      the page wording, kept in one place
```

There's no build step, server or account needed. The pages are plain HTML and JavaScript. The graph uses [D3](https://d3js.org), loaded from a CDN.

**To run it on your own computer:** download the files and open `index.html` in a browser.

### Inside `data.js`

`data.js` holds one object, `D`:

| Key | Holds |
|---|---|
| `D.s` | surahs: name, Arabic name, Makki/Madani, number of ayat |
| `D.p` | phrases: the Arabic text, how many ayat share it, its length, and which ayat |
| `D.a` | ayat: ayah key (e.g. `2:58`), juzuk, the words, and where each shared phrase starts and ends |
| `D.t` | topics and the ayat under each |
| `D.g` | the 5 broad topic groups and their sub-groups |
| `D.r` | root words, the ayat and word positions they appear in, and their common English meanings |

Words are stored one by one, exactly as Quran.com splits them, so each highlight lands on the right word.

---

## Purpose

This is a personal study project. It's meant to help with memorising and revising the Quran by making similar ayat easy to compare, and to show how the surahs echo each other.
