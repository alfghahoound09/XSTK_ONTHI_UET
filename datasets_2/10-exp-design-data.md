# Dữ liệu — Chương 10 (Thiết kế thí nghiệm)

Các tệp trong thư mục này là dữ liệu mô phỏng (simulated), được khai báo trực tiếp trong `../10-exp-design.qmd` và/hoặc `../10-lesson-plan-exercise.qmd` để minh họa Ví dụ A (so sánh website/PDF) và Ví dụ B (chương trình đọc hiểu theo trường). Không có nguồn thực tế bên ngoài; các số liệu được đặt ra cho mục đích giảng dạy. Mỗi tệp CSV dưới đây được trích xuất nguyên văn từ mã Python hoặc bảng đề bài tương ứng để `format_study.csv` (được `10-exp-design-lessson-plan.md` tham chiếu trực tiếp) và các bộ dữ liệu liên quan có thể dùng lại được mà không phải chép lại từ tài liệu.

## Danh mục tệp

| Tệp | Nội dung | Số quan sát | Nguồn trong tài liệu |
|---|---|---|---|
| `format_study.csv` | Ví dụ A: GPA, tuổi, tiền sử học thống kê của 10 sinh viên, gán vào website (`group=1`) hoặc PDF (`group=0`) | 10 | `../10-exp-design.qmd`, khối mã `lst-format-data` (mục "Tính SMD và biểu đồ Love bằng Python"); cùng bảng dữ liệu ở bài tập `VN-02` trong `../10-lesson-plan-exercise.qmd`; được `../10-exp-design-lessson-plan.md` tham chiếu là `data/format_study.csv` (Hoạt động 9 — Xưởng phân tích dữ liệu) |
| `block_randomization_gpa.csv` | Ví dụ A: 12 sinh viên chia thành ba khối theo mức GPA (thấp/vừa/cao) trước khi ngẫu nhiên hóa trong khối | 12 | `../10-exp-design.qmd`, khối mã `lst-block-randomization` (mục "Ngẫu nhiên hóa và bố trí thí nghiệm"); cùng cấu trúc khối dùng trong bài tập `LT-K3-03` của `../10-lesson-plan-exercise.qmd` |
| `school_pair_gains.csv` | Ví dụ B: mức tăng điểm đọc hiểu (`t_gain`/`c_gain`) của 4 cặp trường ghép cặp, mỗi cặp gồm một trường can thiệp và một trường đối chứng | 4 cặp | `../10-exp-design.qmd`, khối mã `lst-block-permutation` (mục "Kiểm định hoán vị theo cơ chế phân bổ", ví dụ `exp-block-permutation`); cùng số liệu dùng trong bài tập `VN-04` của `../10-lesson-plan-exercise.qmd` |
| `permutation_toy.csv` | Dữ liệu đồ chơi cho kiểm định hoán vị chính xác: 4 đơn vị với giá trị kết quả `x`, 2 đơn vị được gán quan sát vào nhóm can thiệp | 4 | `../10-exp-design.qmd`, khối mã `lst-exact-permutation` (ví dụ `exp-exact-permutation`); cùng số liệu dùng trong bài tập `LT-K6-02` của `../10-lesson-plan-exercise.qmd` |

## Ghi chú

- Toàn bộ dữ liệu là số liệu mô phỏng, không lấy từ nghiên cứu hay khảo sát thực tế; đối chiếu nguồn học thuật cho từng khái niệm (không phải dữ liệu) nằm trong `../10-exp-design-extra-notes.md`.
- `format_study.csv`: `group=1` là nhóm website (nghiệm thức), `group=0` là nhóm PDF (đối chứng); `prior_statistics=1` nghĩa là sinh viên đã học thống kê trước đó.
- `school_pair_gains.csv`: hàng thứ `pair` tương ứng vị trí thứ `pair` trong mảng `t_gain`/`c_gain` của khối mã `lst-block-permutation`; đây cũng là cặp trường thành thị/nông thôn mô tả trong ví dụ `exm-two-designs`.
- `permutation_toy.csv`: `group_observed=1` là hai đơn vị được gán quan sát vào nhóm can thiệp (`x=1,2`), khớp với `observed_idx=(0,1)` trong khối mã `lst-exact-permutation`.
- Không có tệp dữ liệu nào ở định dạng khác CSV trong thư mục này; nếu bổ sung dữ liệu không phải CSV (ví dụ `.rda`, `.xlsx`) trong tương lai, hãy chuyển sang CSV và cập nhật bảng trên trước khi dùng trong bài giảng.
