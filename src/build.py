"""Ghép style.css, core.js và từng hình thành các tệp HTML độc lập. Chạy: python3 src/build.py"""
from pathlib import Path
S=Path(__file__).parent; R=S.parent
css=(S/'style.css').read_text(); 
TRANG = [ # thư mục, tệp nguồn, tệp đích, tiêu đề, tệp dùng chung
 ('phi-tuyen','chia-doi','chia-doi','Phương pháp chia đôi',[]),
 ('phi-tuyen','lap-don','lap-don','Phương pháp lặp đơn',[]),
 ('phi-tuyen','newton','newton','Phương pháp Newton',[]),
 ('noi-suy','lagrange','lagrange','Đa thức nội suy Lagrange',['da-thuc']),
 ('noi-suy','newton-ns','newton','Đa thức nội suy Newton',['da-thuc']),
 ('noi-suy','runge','runge','Hiện tượng Runge',['da-thuc']),
 ('noi-suy','spline','spline','Spline bậc ba',['da-thuc']),
 ('noi-suy','binh-phuong','binh-phuong','Phương pháp bình phương bé nhất',['da-thuc']),
 ('dao-ham-tich-phan','dao-ham','dao-ham','Tính gần đúng đạo hàm',[]),
 ('dao-ham-tich-phan','lam-tron','lam-tron','Sai số khi h nhỏ dần',[]),
 ('dao-ham-tich-phan','tich-phan','tich-phan','Tính gần đúng tích phân',['vung']),
 ('dao-ham-tich-phan','gauss','gauss','Công thức Gauss hai điểm',['vung']),
 ('vi-phan','euler','euler','Phương pháp Euler',['them','vi-phan']),
 ('vi-phan','on-dinh-euler','on-dinh','Bước h quá lớn',['them']),
 ('vi-phan','heun','euler-cai-tien','Euler cải tiến',['them','vi-phan']),
 ('vi-phan','rk4','runge-kutta','Runge–Kutta bậc bốn',['them','vi-phan']),
 ('vi-phan','so-sanh','so-sanh','So sánh ba phương pháp',['them','vi-phan']),
 ('vi-phan','bien','bai-toan-bien','Bài toán biên: sai phân hữu hạn',['them']),
 ('dao-ham-rieng','nhiet','phuong-trinh-nhiet','Phương trình nhiệt làm san phẳng nhiệt độ',['them']),
 ('dao-ham-rieng','luoi','luoi','Lưới sai phân của phương trình nhiệt',['them']),
 ('dao-ham-rieng','on-dinh-nhiet','on-dinh','Ổn định và không ổn định',['them']),
 ('he-phuong-trinh','lu','lu','Phân tích LU (Doolittle)',['them']),
 ('he-phuong-trinh','chuan','chuan','Chuẩn của ma trận',['them']),
 ('he-phuong-trinh','dieu-kien','so-dieu-kien','Số điều kiện',['them']),
 ('he-phuong-trinh','lap-he','jacobi-gauss-seidel','Jacobi và Gauss–Seidel',['them']),
]
for thu_muc, nguon, dich, td, chung in TRANG:
    (R/thu_muc).mkdir(exist_ok=True)
    js = '\n'.join((S/(x+'.js')).read_text() for x in ['core',*chung,nguon])
    (R/thu_muc/f'{dich}.html').write_text(f'<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{td}</title><style>\n{css}</style></head><body><div id="app"></div><script>\n{js}</script></body></html>\n')
(R/'index.html').write_text((S/'index.src.html').read_text().replace('/*CSS*/',css))

# Địa chỉ ngắn cho mã QR: /NumMethod/n1 -> phi-tuyen/newton.html?vd=1&x0=1.3
# KHÔNG đổi hay xóa mã đã in trên slide; chỉ thêm mã mới.
NGAN = {
 'c1':'phi-tuyen/chia-doi.html?vd=1','c2':'phi-tuyen/chia-doi.html?vd=2','c3':'phi-tuyen/chia-doi.html?vd=3',
 'l1':'phi-tuyen/lap-don.html?vd=1','l2':'phi-tuyen/lap-don.html?vd=2','l3':'phi-tuyen/lap-don.html?vd=3','l4':'phi-tuyen/lap-don.html?vd=4',
 'n1':'phi-tuyen/newton.html?vd=1&x0=1.3','n2':'phi-tuyen/newton.html?vd=1&x0=2','n3':'phi-tuyen/newton.html?vd=2','n4':'phi-tuyen/newton.html?vd=3',
 'g1':'noi-suy/lagrange.html?vd=1','g2':'noi-suy/lagrange.html?vd=1','g3':'noi-suy/lagrange.html?vd=1',
 'h1':'noi-suy/newton.html?vd=1','h2':'noi-suy/newton.html?vd=2',
 'r1':'noi-suy/runge.html?vd=1','r2':'noi-suy/runge.html?vd=2',
 's1':'noi-suy/spline.html?vd=1','s2':'noi-suy/spline.html?vd=2','s3':'noi-suy/spline.html?vd=2','s4':'noi-suy/spline.html?vd=2','s5':'noi-suy/spline.html?vd=1',
 'b1':'noi-suy/binh-phuong.html?vd=1','b2':'noi-suy/binh-phuong.html?vd=2',
 'd1':'dao-ham-tich-phan/dao-ham.html?vd=1','d2':'dao-ham-tich-phan/lam-tron.html?vd=1',
 't1':'dao-ham-tich-phan/tich-phan.html?vd=1','t2':'dao-ham-tich-phan/tich-phan.html?vd=2','t3':'dao-ham-tich-phan/tich-phan.html?vd=3',
 'q1':'dao-ham-tich-phan/gauss.html?vd=1',
 'e1':'vi-phan/euler.html?vd=1','e2':'vi-phan/on-dinh.html?vd=1','e3':'vi-phan/euler-cai-tien.html?vd=1',
 'k1':'vi-phan/runge-kutta.html?vd=1','k2':'vi-phan/so-sanh.html?vd=1','v1':'vi-phan/bai-toan-bien.html?vd=1',
 'p1':'dao-ham-rieng/phuong-trinh-nhiet.html?vd=1','p2':'dao-ham-rieng/luoi.html?vd=1','p3':'dao-ham-rieng/on-dinh.html?vd=1','p4':'dao-ham-rieng/luoi.html?vd=2','p5':'dao-ham-rieng/on-dinh.html?vd=2',
 'a1':'he-phuong-trinh/lu.html?vd=1','m1':'he-phuong-trinh/chuan.html?vd=1','m2':'he-phuong-trinh/so-dieu-kien.html?vd=2',
 'j1':'he-phuong-trinh/jacobi-gauss-seidel.html?vd=1','j2':'he-phuong-trinh/jacobi-gauss-seidel.html?vd=2','j3':'he-phuong-trinh/jacobi-gauss-seidel.html?vd=3',
}
for ma, dich in NGAN.items():
    (R/ma).mkdir(exist_ok=True)
    h = '../' + dich.replace('&','&amp;')
    (R/ma/'index.html').write_text(f'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Hình động</title><script>location.replace("../{dich}"+location.search.replace("?","&"))</script><noscript><meta http-equiv="refresh" content="0;url={h}"></noscript></head><body><a href="{h}">Mở hình động</a></body></html>\n')
