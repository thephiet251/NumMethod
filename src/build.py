"""Ghép style.css, core.js và từng hình thành các tệp HTML độc lập. Chạy: python3 src/build.py"""
from pathlib import Path
S=Path(__file__).parent; R=S.parent
css=(S/'style.css').read_text(); core=(S/'core.js').read_text()
(R/'phi-tuyen').mkdir(exist_ok=True)
for ten,td in [('chia-doi','Phương pháp chia đôi'),('lap-don','Phương pháp lặp đơn'),('newton','Phương pháp Newton')]:
    (R/'phi-tuyen'/f'{ten}.html').write_text(f'<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{td}</title><style>\n{css}</style></head><body><div id="app"></div><script>\n{core}\n{(S/(ten+".js")).read_text()}</script></body></html>\n')
(R/'index.html').write_text((S/'index.src.html').read_text().replace('/*CSS*/',css))
