# Deutsch Connections

A rather simple NYT Connections clone meant to be used as a learning tool for the Case Western Reserve University's German Club. Connections is a good language learning helper, as it encourages students to think of and connect words in new, creative ways. Additionally, when used with good vocabulary, this can help students learn new things about words, such as their grammatical quirks, meaning, etc.

## Usage

If someone actually stumbles across this:

Run the repo with `npm run dev` or build and host statically somewhere.

## Details

A default starting state is stored as `DEFAULT_STATE` in [GameInit.ts](/src/util/GameInit). New games can be configured and shared via URL. Game state is encoded as a Base64 URL parameter that is read by the application and used to generate the board.
