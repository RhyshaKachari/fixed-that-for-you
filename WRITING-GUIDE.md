# Writing guide

Every article is one Markdown file in `src/content/posts/`. Screenshots go in
`public/images/<article-name>/` and are referenced as `/images/<article-name>/file.png`.
In the admin page, uploading an image to the media library puts it in the right place.

## Title

Wrap one or two words in stars to show them in lavender italics:

```
Why Instamart's *cart nudges* work
```

## Headings, text and quotes

```md
## 1. Section heading

Normal paragraph text. **Bold** for emphasis.

> This becomes a big pull quote. Use it once per article for your sharpest line.
```

## A plain screenshot with a caption

```md
![Description of the image](/images/my-article/screen.png "Caption shown under the image")
```

## Annotated screenshot (numbered pins + notes)

```md
:::annotated{src="/images/my-article/screen.png" caption="Fig 1. Cart screen" pins="93,47;7,66;93,94"}
1. First thing you noticed
2. Second thing
3. Third thing
:::
```

- `pins` places each numbered pin as `x,y` in percent from the top-left of the screenshot,
  separated by `;`. Leave `pins` out and they're placed down the sides automatically.
- Add `frame="desktop"` for a website screenshot, or `frame="none"` for no frame.

## Before and after

```md
::compare{before="/images/my-article/before.png" after="/images/my-article/after.png" beforeLabel="Today" afterLabel="My proposal"}
```

## Bar chart

```md
:::bars{title="Chart headline" caption="What it shows and the source" total="136"}
- First label | 38
- Second label | 30
:::
```

The top bar is mint. With `total`, values show as a percentage plus the count.

## Tables

Normal Markdown tables. On phones each row turns into a small card automatically.

## Callouts

```md
:::improvement
Your proposed change, why, and the metric you'd watch.
:::

:::insight
A key takeaway, in mint.
:::
```

Add `{label="Custom label"}` after the name to change the small heading, e.g. `:::insight{label="Hypothesis"}`.

## TL;DR and metrics

These are fields in the admin page (or the top of the file), not part of the body.
The metrics row appears at the end of the article.

## Publishing

New articles start as drafts. Untick **Draft** and save to publish. The site updates
about a minute after saving.
