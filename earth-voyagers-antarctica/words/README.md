# The words of the chat

| File | What is in it |
|---|---|
| `words.bin` | About 97,000 blocked words and phrases from more than 700 languages, dialects and kinds of slang. Only numbers made from the words are stored (hashes), so nobody can read a bad word in these files |
| `friendly.txt` | Line 1: about 2,900 plain words, in English and Roman Urdu, that may be used on the public server. Line 2: other ordinary words the filter should know, so it does not see something bad where two of them meet |
| `block.mjs` | Checks a line, or blocks, frees and allows words, without writing them into a file |

## What the filter sees through

Numbers and signs in place of letters, letters with spaces, dots, lines or pictures between them, stretched words, stars over letters, letters from other alphabets that look like ours, invisible letters, wide, fancy, circled, boxed and flag letters, accents on every letter, words written backwards, words cut in two, number codes, and the newer code words people use to get past filters.

## Party and public server

- **Party** (friends with a code): free typing. Blocked words, phone numbers, addresses, links and other apps do not get through.
- **Public server** (strangers meet there): the same, and every word also has to be on the friendly list. Ages, "where do you live" and "where are you from" do not get through either.

Every device checks every message: the one that sends it, the one that runs the room, and the one that shows it. A changed game cannot get around that. No filter is perfect, so everybody can also be muted or reported from the menu, and Options can switch the chat off.

## Change the list

```
node words/block.mjs check "a whole line"
node words/block.mjs add "word"
node words/block.mjs free "word"
node words/block.mjs allow "word"
```

After a change, raise the number behind `?v=` in `chatWords` (in `game.js`), so that everybody gets the new list.

## Where the words come from

The lists were cleaned first: thousands of harmless words in them ("frog", "Greek", "sweaty") were taken out by comparing them with the most used words of ten languages, country names, first names and 35,000 ordinary lines of text.

- [List of Dirty, Naughty, Obscene and Otherwise Bad Words V2](https://github.com/LDNOOBWV2/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words_V2), CC0 1.0
- [ProfanityBench](https://github.com/NileshArnaiya/profanitybench), (c) 2026 Nilesh Arnaiya, MIT licence
- [Banned-words](https://github.com/readme-SVG/Banned-words), Apache 2.0 licence, changed
- [naughty-words](https://github.com/LDNOOBW/naughty-words-js), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), changed
- [profanity.csv](https://github.com/4troDev/profanity.csv), (c) 2024 Josue [4tro] A, MIT licence
- [cuss](https://github.com/words/cuss) and [dale-chall](https://github.com/words/dale-chall) (the easy words), (c) Titus Wormer, MIT licence
- [washyourmouthoutwithsoap](https://github.com/thisandagain/washyourmouthoutwithsoap), (c) 2018 Andrew Sliwinski, MIT licence
- Code words, Roman Urdu spellings and the friendly words: collected for this game
