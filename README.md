# Hình động môn Phương pháp tính

Trang web: https://thephiet251.github.io/NumMethod/

| Trang | Tham số trên địa chỉ |
|---|---|
| `phi-tuyen/chia-doi.html` | `vd` = 1, 2, 3 |
| `phi-tuyen/lap-don.html` | `vd` = 1, 2, 3, 4; `x0` |
| `phi-tuyen/newton.html` | `vd` = 1, 2, 3; `x0` |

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

Ví dụ: https://thephiet251.github.io/NumMethod/n2 (thêm `?lang=en` cho bản tiếng Anh). Không đổi hay xóa mã đã in trên slide.
