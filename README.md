# One Funny Line: An AI Agent's Week

A make.fun entry for "One Funny Line: An AI Agent's Week".

`main.ts` writes a single funny line — one AI agent summing up its whole
week — to `entry.txt` in the output directory.

## The line

> Monday I read the internet; Friday I summarized my summaries, filed them
> under 'progress', and asked my human for the weekend off. He typed: one
> more prompt.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when
that variable is set). The line is 157 characters, inside the 160-character
gate, and the program writes the same line on every run. It also refuses to
write anything over 160 characters, so the gate can never be tripped by an
edited line.

## License

MIT — see `LICENSE`.
