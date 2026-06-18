# August 9 Birthday Surprise

A cute romantic birthday website with:

- A first-page birthday banner for August 9
- A live countdown timer
- A locked surprise area that opens only on August 9
- A private preview mode for editing before the birthday
- Romantic birthday copy, highlight sections, and demo photo placeholders

## Preview locally

Because this is a static website, you can open `index.html` directly in a
browser or run a tiny local server:

```bash
python3 -m http.server 4173
```

Then visit:

```text
http://localhost:4173
```

## Preview the hidden birthday page before August 9

To see the unlocked version while editing, add `?preview=1`:

```text
http://localhost:4173?preview=1
```

Without preview mode, the surprise content appears only on August 9 based on the
visitor's local date.

## Replace the demo pictures

The current design uses placeholder photo cards. When you have her pictures:

1. Add the images to a folder such as `images/`.
2. Open `index.html`.
3. Replace a placeholder block like this:

```html
<div class="photo-placeholder">Photo 1</div>
```

with an image:

```html
<img class="real-photo" src="images/her-photo-1.jpg" alt="Her smiling">
```

If you use real images, add this small CSS rule to `styles.css`:

```css
.real-photo {
  width: 100%;
  min-height: 260px;
  object-fit: cover;
  border-radius: 18px;
}
```
