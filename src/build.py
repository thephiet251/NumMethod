"""Ghép style.css, core.js và từng hình thành các tệp HTML độc lập. Chạy: python3 src/build.py"""
from pathlib import Path
S=Path(__file__).parent; R=S.parent
css=(S/'style.css').read_text(); core=(S/'core.js').read_text()
(R/'phi-tuyen').mkdir(exist_ok=True)
for ten,td in [('chia-doi','Phương pháp chia đôi'),('lap-don','Phương pháp lặp đơn'),('newton','Phương pháp Newton')]:
    (R/'phi-tuyen'/f'{ten}.html').write_text(f'<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{td}</title><style>\n{css}</style></head><body><div id="app"></div><script>\n{core}\n{(S/(ten+".js")).read_text()}</script></body></html>\n')
(R/'index.html').write_text((S/'index.src.html').read_text().replace('/*CSS*/',css))

# Địa chỉ ngắn cho mã QR: /NumMethod/n1 -> phi-tuyen/newton.html?vd=1&x0=1.3
# KHÔNG đổi hay xóa mã đã in trên slide; chỉ thêm mã mới.
NGAN = {
 'c1':'phi-tuyen/chia-doi.html?vd=1','c2':'phi-tuyen/chia-doi.html?vd=2','c3':'phi-tuyen/chia-doi.html?vd=3',
 'l1':'phi-tuyen/lap-don.html?vd=1','l2':'phi-tuyen/lap-don.html?vd=2','l3':'phi-tuyen/lap-don.html?vd=3','l4':'phi-tuyen/lap-don.html?vd=4',
 'n1':'phi-tuyen/newton.html?vd=1&x0=1.3','n2':'phi-tuyen/newton.html?vd=1&x0=2','n3':'phi-tuyen/newton.html?vd=2','n4':'phi-tuyen/newton.html?vd=3',
}
for ma, dich in NGAN.items():
    (R/ma).mkdir(exist_ok=True)
    h = '../' + dich.replace('&','&amp;')
    (R/ma/'index.html').write_text(f'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Hình động</title><script>location.replace("../{dich}"+location.search.replace("?","&"))</script><noscript><meta http-equiv="refresh" content="0;url={h}"></noscript></head><body><a href="{h}">Mở hình động</a></body></html>\n')
