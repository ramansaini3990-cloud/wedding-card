# Wedding Website

A static wedding invitation website. It needs no server, database or build step, so it can be hosted for free on Vercel or Netlify.

```
index.html          ← the page (also holds the WhatsApp share-preview tags)
css/style.css       ← colours, fonts and layout
js/config.js        ← ALL the content: names, dates, events, photos, phone numbers
js/main.js          ← builds the page from config.js (no need to touch)
assets/favicon.svg  ← browser-tab icon used by link previews
assets/images/      ← put your own photos here
assets/music/       ← put your song here (wedding-song.mp3)
```

---

## 1. Put in the real details (edit `js/config.js`)

Open `js/config.js` in any text editor (Notepad works; [VS Code](https://code.visualstudio.com/) is nicer) and change the values. Each field has a comment explaining what it does.

The values you'll most likely change:

| What | Where in config.js |
|---|---|
| Both couples' names & initials | `couples[0]` & `couples[1]` (`groom.name`, `bride.name`, `initials`) |
| Separate wedding dates, times & venues (drives countdowns, venues & calendar) | `couples[0].wedding` & `couples[1].wedding` (`date`, `time`, `venue`, `mapEmbedUrl`) |
| Each couple's story timeline | `couples[0].story` & `couples[1].story` |
| Each function (Haldi, Mehndi, Sangeet…) | the `events: [ … ]` list (`couple: "couple1"`, `"couple2"`, or `"both"`) |
| RSVP WhatsApp number | `rsvp.whatsappNumber`: country code + number, digits only, e.g. `"919876543210"` |
| Google Form (optional) | `rsvp.googleFormUrl`: paste the form link, or leave `""` to hide the button |
| Family names (common grooms' family + each bride's family) | `family.groomSide`, `family.brideSides[0]` & `family.brideSides[1]` |
| Phone numbers in the footer | `contacts` |
| Hashtag | `footer.hashtag` |

Rules that keep the file working:
- Keep text inside quotes `"like this"`, and keep the commas at the end of lines.
- Dates are `"YYYY-MM-DD"`. Times are 24-hour `"HH:MM"`, so 7:30 PM is `"19:30"`.
- If the page comes up blank after an edit, a comma or quote is probably missing near the line you changed.

**Also update the share preview.** WhatsApp builds link previews from the top of `index.html` and doesn't read `config.js`. When the real details are ready, edit the lines between `SHARE PREVIEW` and `END SHARE PREVIEW` in `index.html`: the title, description and `og:image`. The image must be a full `https://…` address, and 1200×630 works best. Also change the letters `RP` in `assets/favicon.svg` to the couple's initials.

## 2. Replace the photos and music

**Photos**
1. Copy your photos into `assets/images/`, for example `hero.jpg`, `story-1.jpg`, `gallery-01.jpg`.
2. In `config.js`, replace each `https://images.unsplash.com/...` link with the local path, for example:
   ```js
   backgroundImage: "assets/images/hero.jpg",
   ```
   In the gallery, `src` is the large version shown when a photo is tapped and `thumb` is the small grid version. You can give both the same file.
3. Shrink large phone photos before uploading. About 1600px wide and under 400 KB each works well, and [squoosh.app](https://squoosh.app) is free for this. Smaller files make the site load quickly on mobile data.
4. File names are case-sensitive once the site is online, so `Hero.JPG` and `hero.jpg` count as different files.

**Music**
1. Put an `.mp3` in `assets/music/` named `wedding-song.mp3`, or use any name and update `music.src`.
2. Phones block autoplay, so guests start the music by tapping the 🎵 button.
3. To remove the music button, set `src: ""`.

## 3. Deploy for free

### Option A: Netlify (drag and drop, about 1 minute)
1. Go to <https://app.netlify.com/drop> and sign up (free).
2. Drag the whole project folder (the one containing `index.html`) onto the page.
3. You get a link like `https://random-name.netlify.app`. To change it, go to **Site configuration → Change site name**, e.g. `rahul-weds-priya`.
4. To update the site later, open your site in Netlify, go to **Deploys**, and drag the folder onto the page again.

### Option B: Vercel
1. Sign up at <https://vercel.com> (free; a GitHub login is easiest).
2. **Without GitHub:** install Node.js, open a terminal in this folder and run:
   ```
   npx vercel
   ```
   Accept the defaults. Run `npx vercel --prod` to publish the final version.
3. **With GitHub:** upload this folder to a new GitHub repository, then in Vercel choose **Add New → Project → Import** that repository. Leave **Framework Preset** as **Other** with no build command, then click **Deploy**.
4. You get a link like `https://rahul-weds-priya.vercel.app`.

### After deploying
- Optionally set `site.url` in `config.js` to the final link, so the Share and calendar buttons always use it.
- Send the link to yourself on WhatsApp to check the preview. WhatsApp caches previews, so if you change the image later, add `?v=2` to the end of the link you share.

## Preview on your computer
Double-clicking `index.html` works for most things. For a closer match to the live site, open a terminal in this folder and run:
```
npx serve .
```
Then open the address it prints, usually <http://localhost:3000>.
