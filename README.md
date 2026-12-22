# Hình động môn Phương pháp tính

Trang web: https://thephiet251.github.io/NumMethod/

| Trang | Tham số trên địa chỉ |
|---|---|
| `phi-tuyen/chia-doi.html` | `vd` = 1, 2, 3 |
| `phi-tuyen/lap-don.html` | `vd` = 1, 2, 3, 4; `x0` |
| `phi-tuyen/newton.html` | `vd` = 1, 2, 3; `x0` |
| `noi-suy/lagrange.html`, `newton.html`, `runge.html`, `binh-phuong.html` | `vd` |
| `noi-suy/spline.html` | `vd` = 1..5; `x0` là α khi `vd` = 3, 4 |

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
| `g1`, `g2`, `g3` | Lagrange: bảng (−1; 4), (1; 2), (2; 7); f(x) = 1/x; bảng 4 điểm |
| `h1`, `h2` | Nội suy Newton, thêm từng nút: bảng 5 điểm; bảng 4 điểm |
| `r1`, `r2` | Hiện tượng Runge: 1/(1+25x²); 1/(1+x²) |
| `s1`, `s2` | Spline tự nhiên: 4 điểm; 3 điểm |
| `s3`, `s4` | Spline ràng buộc: 3 điểm; 2 điểm |
| `s5` | Lưng con vịt, 21 điểm |
| `b1`, `b2` | Bình phương bé nhất: đường thẳng; so sánh đường thẳng và parabol |

Ví dụ: https://thephiet251.github.io/NumMethod/n2 (thêm `?lang=en` cho bản tiếng Anh). Không đổi hay xóa mã đã in trên slide.
