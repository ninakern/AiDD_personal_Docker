# Personal Webpage Showcase (Flask)

## Run locally
```bash
cd personal_flask_site
python3 -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install flask
python app.py
```
Open http://127.0.0.1:5000/

## Structure
- `app.py` — Flask routes
- `templates/` — Jinja2 HTML pages (Home, About, Resume, Projects, Contact, Thank You)
- `static/css/styles.css` — Spectral theme with plum & burnt orange
- `static/js/script.js` — confetti + validation + shoe generator
- `static/images/me.svg` — placeholder portrait (replace with `me.jpg` if you want)
- `static/docs/Kern_Nina_Resume.pdf` — embedded resume
- `.prompt/dev_notes.md` — AI prompts + reflection

> Note: Fonts and confetti load via CDN when you have internet access.
