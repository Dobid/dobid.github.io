# CV PDF source

Source of `assets/pdf/CV_David_Olivares (ENG).pdf`, rendered with RenderCV 1.18 (LaTeX).
`dobid/` is the `classic` theme with small tweaks (extra header text, area on a new line, `¶` line breaks in text entries).

```bash
pip install --target /tmp/rcv "rendercv<2"
PYTHONPATH=/tmp/rcv python3 -m rendercv render David_Olivares_CV.yaml --dont-generate-markdown --dont-generate-html --dont-generate-png
cp rendercv_output/David_OLIVARES_CV.pdf "../assets/pdf/CV_David_Olivares (ENG).pdf"
```
