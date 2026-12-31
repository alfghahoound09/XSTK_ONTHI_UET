# Dữ liệu — Chương 9 (Quan hệ nhân quả)

Một bộ dữ liệu: `grad_job.csv`, minh họa ví dụ tính ATE trong `../9-causality.qmd`.

## Danh mục tệp

| Tệp | Nội dung | Số quan sát | Nguồn trong tài liệu |
|---|---|---|---|
| `grad_job.csv` | 20 sinh viên tốt nghiệp: GPA, số năm kinh nghiệm, mức thư giới thiệu, có tốt nghiệp từ California hay không, có tìm được việc tốt hay không | 20 | `../9-causality.qmd`, ví dụ `exm-ate-grad-job` (mục "Mô hình kết quả tiềm năng") |

## Ghi chú

- Cột: `id` (1–20), `GPA` (thang 0–4), `years_exp` (số năm kinh nghiệm, làm tròn), `rec` (`strong`/`moderate`/`weak` — mức độ thư giới thiệu), `cal_grad` (`True`/`False` — biến can thiệp: có tốt nghiệp từ một trường California hay không), `good_job` (`yes`/`no` — biến kết quả: có tìm được việc tốt hay không).
- **Nguồn gốc:** đây là bộ dữ liệu `grad_job` của gói R [`stat20data`](https://github.com/stat-20/stat20data), dùng trong học liệu Stat 20 (UC Berkeley), cụ thể ở `5-causation/03-matching/notes.qmd` của [stat20/stat20](https://github.com/stat20/stat20) (`library(stat20data); head(grad_job, n = 20)`). Ví dụ Cal-grad/`good_job` (gọi là "Evelyn" trong bản gốc) xuất hiện từ `5-causation/01-defining-causality/notes.qmd`.
- **Dữ liệu là mô phỏng tổng hợp, không phải khảo sát thật.** Mã nguồn sinh dữ liệu (để lại dạng chú thích trong `03-matching/notes.qmd` bản gốc) cho biết: `cal_grad = TRUE` với xác suất 0.3; khi `TRUE`, `GPA = 2 + 2·Beta(3,2)`, `years_exp = round(4·Beta(2,4))`, `rec` lấy `strong/moderate/weak` với xác suất `(0.6, 0.3, 0.1)`; khi `FALSE`, `GPA ~ Uniform(2.5, 4)`, `years_exp = round(Uniform(0,4))`, `rec` lấy xác suất `(0.3, 0.4, 0.3)`; cả hai nhánh đều lấy `good_job = "yes"` với xác suất 0.6, **không phụ thuộc `cal_grad`** — tức trong đúng cơ chế sinh dữ liệu này, tác động nhân quả thật của `cal_grad` lên `good_job` bằng 0. Dòng `set.seed(...)` trong bản gốc bị comment nên không tái lập được chính xác 20 dòng gốc từ mã một cách xác định.
- **Vì sao tệp CSV này khớp đúng 20 dòng thay vì được sinh lại ngẫu nhiên:** kho `stat-20/stat20data` công khai hiện tại (nhánh `master` và `dev`, kiểm tra 2026-08-19) không chứa tệp `data/grad_job.rda`, dù học liệu vẫn tham chiếu `library(stat20data)`. `../9-causality.qmd` bản trước đó đọc từ `data/grad_job.rda` cục bộ (không có trong repo này) và đã render ra `9-causality.html` với một bảng 20 dòng cụ thể. 20 dòng trong `grad_job.csv` được trích xuất nguyên văn từ bảng đã render đó (`9-causality.html`, khối xuất kết quả ngay sau ví dụ `exm-ate-grad-job`) — tức là đúng dữ liệu từng dùng để ra kết quả `ATE ước lượng = 0.333` đã in trong chương, chỉ không còn là bản sao byte-for-byte của tệp `.rda` gốc (tệp đó không có sẵn để đối chiếu).
- `../9-causality.qmd` đọc trực tiếp `data/grad_job.csv` bằng `pandas.read_csv` (không cần gói `rdata`/R nữa).
