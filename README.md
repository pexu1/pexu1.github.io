# Personal Website of Pexu
[pexu1.github.io](https://pexu1.github.io)

## Updating the website

The site uses Jekyll. Run `jekyll serve` to preview it locally.

- Add a presentation at the top of `_data/presentations.yml`. Use a unique, stable `id`, a quoted date (`YYYY-MM` or `YYYY-MM-DD`) and a type of `Oral` or `Poster`. The homepage shows the four newest entries.
- Edit `_data/research.yml` to update both the homepage summaries and research page. Each `related` value points to the ID of a presentation.
- Place new photos in `gallery/`. For faster loading, add a matching WebP preview in `assets/photos/` and a caption in `_data/photos.yml`. Both use the filename without its extension, lowercased with punctuation and spaces replaced by hyphens. For example, `Izu_2.jpg` uses `izu-2.webp` and the key `izu-2`. If a preview is missing, the gallery displays the original.
