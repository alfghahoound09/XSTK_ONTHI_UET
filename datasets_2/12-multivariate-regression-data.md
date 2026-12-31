# Dữ liệu — Chương 12 (Hồi quy đa biến, dự đoán và phân loại)

## Danh mục tệp

| Tệp | Nội dung | Số quan sát | Nguồn trong tài liệu | Đang dùng ở đâu |
|---|---|---|---|---|
| `stackloss_plant.csv` | Lưu lượng khí, nhiệt độ nước, nồng độ axit và tỉ lệ thất thoát của một nhà máy oxy hóa amoniac (Brownlee, 1960) | 21 | `12-multivariate-regression.qmd`, ví dụ `exm-stackloss-intro`, khối mã `lst-multiple-ols`, `lst-vif` | Giáo trình — mục 12.1 |
| Dữ liệu "vật liệu" (`material`) | Độ bền kéo theo độ dày mẫu, 2 loại vật liệu A/B — **mô phỏng, khai báo trực tiếp trong code** | 10 | `12-multivariate-regression.qmd`, khối mã `lst-material-data`, `lst-interaction-model` | Giáo trình — mục 12.2 |
| Dữ liệu "kiểm tra chất lượng" (`qc`) | Điểm đo một chỉ số kỹ thuật và kết quả đạt/không đạt — **mô phỏng, khai báo trực tiếp trong code** | 20 | `12-multivariate-regression.qmd`, khối mã `lst-logistic-data` và các khối tiếp theo | Giáo trình — mục 12.3–12.4 |

## Ghi chú

- `stackloss_plant.csv`: cột gốc `Air.Flow`, `Water.Temp`, `Acid.Conc.`, `stack.loss` (dấu chấm trong tên cột là quy ước R, không hợp lệ trực tiếp trong công thức `statsmodels` nên đổi tên thành `air_flow`, `water_temp`, `acid_conc`, `stack_loss` trong code). Dữ liệu thật, kinh điển của Brownlee (1960) — đã dùng cho chương 11 làm ứng viên, nay chính thức dùng ở chương 12 vì có 3 biến dự đoán, phù hợp minh họa hồi quy đa biến và đa cộng tuyến (VIF thật đo được đều dưới 3 sau khi tính đúng, xem `12-multivariate-regression-extra-notes.md`). Xem thêm dòng gốc trong `11-simple-regression-data.md`.
- Dữ liệu "vật liệu" và "kiểm tra chất lượng" đều là **dữ liệu mô phỏng nhỏ**, khai báo trực tiếp bằng `pd.DataFrame({...})` trong `12-multivariate-regression.qmd`, không có tệp CSV riêng — theo đúng quy ước "dữ liệu nhỏ, minh họa cơ chế, không cần độ chân thực thống kê cao" đã dùng ở các chương khác khi không tìm được nhanh một bộ dữ liệu thật phù hợp cấu trúc cần minh họa. Đây là điểm khác biệt lớn nhất so với chương 11 (dùng dữ liệu thật xuyên suốt); xem "To do" trong `12-multivariate-regression.qmd`.
- Không có tệp CSV mới nào được tải riêng cho chương này — nguồn dữ liệu thật đã có sẵn từ chương 11 được tái sử dụng.
