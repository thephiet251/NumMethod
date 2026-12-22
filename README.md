# Hình động môn Phương pháp tính

Trang web: https://thephiet251.github.io/NumMethod/

| Trang | Tham số trên địa chỉ |
|---|---|
| `phi-tuyen/chia-doi.html` | `vd` = 1, 2, 3 |
| `phi-tuyen/lap-don.html` | `vd` = 1, 2, 3, 4; `x0` |
| `phi-tuyen/newton.html` | `vd` = 1, 2, 3; `x0` |
| `noi-suy/lagrange.html`, `newton.html`, `runge.html`, `binh-phuong.html` | `vd` |
| `noi-suy/spline.html` | `vd` = 1, 2; `x0` là α khi `vd` = 2 |

Thêm `lang=en` để mở bản tiếng Anh. Ví dụ: `phi-tuyen/newton.html?vd=1&x0=2&lang=en`.

Phím tắt: → / PageDown / Space (tiếp), ← / PageUp (lùi), `r` (làm lại), `z` (phóng to).

Mỗi trang là một tệp HTML độc lập, mở được khi không có mạng. Sửa trong `src/`, rồi chạy `python3 src/build.py`.

## Địa chỉ ngắn (dùng cho mã QR)

| Mã | Hình |
|---|---|
| `c1`, `c2`, `c3` | Chia đôi: x³−x−1; 5x³−cos 3x; √x−cos x |
| `l1`, `l2`, `l3`, `l4` | Lặp đơn: cos x; ∛(x+1); 3+5/x²; x³−1 (phân kỳ) |
| `n1`, `n2` | Newton: ln(x−1)+cos(x−1) với x₀ = 1.3; x₀ = 2 |
| `n3`, `n4` | Newton: x³−3x+1; x²−5 |
| `g1` | Đa thức cơ sở Lagrange (`g2`, `g3` là mã cũ, mở cùng hình) |
| `h1`, `h2` | Newton tiến; Newton lùi |
| `r1`, `r2` | Hiện tượng Runge: 1/(1+25x²); 1/(1+x²) |
| `s1` | Nối 6 điểm bằng đường bậc 1, bậc 2, bậc 3 (`s5` là mã cũ, mở cùng hình) |
| `s2` | Spline ràng buộc so với spline tự nhiên (`s3`, `s4` là mã cũ, mở cùng hình) |
| `b1`, `b2` | Bình phương bé nhất: đường thẳng; so sánh đường thẳng và parabol |
| `d1`, `d2` | Đạo hàm: tiến, lùi, hướng tâm; sai số khi h nhỏ dần |
| `t1`, `t2`, `t3` | Tích phân: hình thang; Simpson; điểm giữa |
| `q1` | Gauss hai điểm |
| `e1`, `e2`, `e3` | Euler; bước h quá lớn; Euler cải tiến |
| `k1`, `k2` | Runge–Kutta bậc bốn; so sánh ba phương pháp |
| `v1` | Bài toán biên bằng sai phân hữu hạn |
| `p1` | Ý nghĩa của phương trình nhiệt |
| `p2`, `p4` | Lưới sai phân: sơ đồ hiện; sơ đồ ẩn |
| `p3`, `p5` | Ổn định theo λ: sơ đồ hiện; sơ đồ ẩn |
| `a1` | Phân tích LU (Doolittle) |
| `m1`, `m2` | Chuẩn ma trận; số điều kiện |
| `j1`, `j2`, `j3` | Jacobi; Gauss–Seidel; Jacobi phân kỳ khi đổi chỗ hai phương trình |

Ví dụ: https://thephiet251.github.io/NumMethod/n2 (thêm `?lang=en` cho bản tiếng Anh). Không đổi hay xóa mã đã in trên slide.
