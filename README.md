# CodeLoom

Learn Python and Java from the first instruction, then practise data structures and algorithms. Select a line to see what it does, follow the explanation one step at a time, or switch languages to compare solutions.

- 45 Python lessons and 45 Java lessons
- 100 DSA problems and 12 harder challenges, each with Python and Java solutions
- 2D diagrams, step-by-step syntax help and recorded Python replays for DSA
- Output prediction, fill-in-the-blank exercises, notes and bookmarks

## Upload to GitHub

1. Extract the ZIP. Open the extracted folder and find `index.html`.
2. [Create a repository](https://github.com/new) named `codeloom`. Use **Private** if you only want to store your code. For free public hosting with GitHub Pages, choose **Public**. Anyone can read a public repository.
3. In the empty repository, select **uploading an existing file**. In an existing one, choose **Add file → Upload files**.
4. Select the files inside the extracted folder. Keep `index.html`, the JavaScript files and the two stylesheets together at the top level. Uploading the ZIP itself will only store the archive.
5. Choose **Commit changes**. Confirm the repository's main file list shows `index.html` alongside `app.js` and `style.css`.

## Publish the website

GitHub Pages normally makes the website public. Skip this section if you only want a private backup.

1. Open **Settings → Pages** in the repository.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the branch holding the files, usually `main`, choose **/(root)** and save.
4. When deployment finishes, use **Visit site** in the Pages settings. A project named `codeloom` under a personal account normally opens at `https://YOUR-USERNAME.github.io/codeloom/`.
5. Try **DSA 100 → Two Sum**. Switch between Python and Java, choose a line and check **Read all**.

If the homepage is blank, check that all the JavaScript and CSS files are in the same folder as `index.html` and that the file names still use the original capitalization. If Pages returns a 404, check the selected branch and folder.

## Use it locally

Open `index.html` in a recent browser. For a local web address you can also run the following command from this folder with Python installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8000/) and stop the server with Ctrl+C when finished. There is no package installation, build step, database or API key.

The app shows recorded examples. Download an example from a lesson to run or edit it with Python 3 or JDK 21. Links to additional practice on LeetCode and GeeksforGeeks need an internet connection.

## Progress and privacy

The app saves progress, notes and bookmarks in the current browser's local storage. Publishing creates a fresh copy. Your previous study history stays on the original site in that browser. Clearing site data can erase progress. Anyone sharing an origin such as `YOUR-USERNAME.github.io` in the same browser profile can potentially access that origin's storage. Keep sensitive information out of notes.

## Edit the project

| Files | What they control |
| --- | --- |
| `index.html` | Page structure and script order |
| `style.css`, `reader.css` | Layout and lesson styling |
| `app.js` | Navigation, progress, practice and replay |
| `data.js` | Lessons, problems, code samples, outputs and recorded values |
| `frames.js`, `models.js` | 2D diagrams and playback |
| `guides.js`, `course-guides.js`, `step-titles.js` | Explanations, step labels and line numbers |
| `reader.js`, `syntax.js` | Clickable code, step controls and syntax definitions |

When you change an example, check its recorded output, explanation line numbers and replay. Keep all site links relative so the app also works under a project path.

[GitHub file uploads](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
