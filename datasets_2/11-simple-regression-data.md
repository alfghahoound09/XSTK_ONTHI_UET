# Dữ liệu — Chương 11 (Hồi quy tuyến tính đơn)

Dữ liệu thật, công khai, minh họa hồi quy tuyến tính đơn qua nhiều lĩnh vực (kỹ thuật, lâm sinh, địa chất/vật liệu, vận hành công nghiệp). Tất cả tải từ [Rdatasets](https://vincentarelbundock.github.io/Rdatasets/) (Vincent Arel-Bundock) — datasets đi kèm bản cài đặt R gốc (`datasets`), công bố cùng các nghiên cứu/giáo trình học thuật gốc.

## Danh mục tệp

| Tệp | Nội dung | Số quan sát | Nguồn trong tài liệu | Đang dùng ở đâu |
|---|---|---|---|---|
| `cars_stopping.csv` | Tốc độ xe (dặm/giờ) và quãng đường phanh (feet), 1920s | 50 | `11-simple-regression.qmd`, ví dụ xuyên suốt `exm-cars-intro`, khối mã `lst-correlation`, `lst-ols`, `fig-residual-diagnostics` | Giáo trình |
| `trees_cherry.csv` | Đường kính, chiều cao, thể tích gỗ của cây anh đào đen | 31 | Chưa dùng trong giáo trình — ứng viên ví dụ thứ hai (lâm sinh/sinh học), xem "To do" | Chưa dùng |
| `rock_petroleum.csv` | Diện tích, chu vi, hình dạng lỗ rỗng và độ thấm của mẫu đá dầu khí | 48 | `week14.md`, Bài tập 7 (bảng output `perm ~ area + peri + shape`, `area`/`peri` chia 1000) | Slide Tuần 14 |
| `stackloss_plant.csv` | Lưu lượng khí, nhiệt độ nước, nồng độ axit và tỉ lệ thất thoát của một nhà máy hóa chất (Brownlee) | 21 | `12-multivariate-regression.qmd`, ví dụ `exm-stackloss-intro`, khối mã `lst-multiple-ols`, `lst-vif` | Giáo trình chương 12 |

## Ghi chú

- `cars_stopping.csv`: cột `speed` = tốc độ (dặm/giờ), `dist` = quãng đường phanh (feet). Dữ liệu thật từ những năm 1920 (bộ `cars` trong R), không phải mô phỏng — quãng đường phanh không tỉ lệ thuần tuyến tính với tốc độ theo vật lý (tỉ lệ bậc hai với vận tốc), nên phần dư có xu hướng phân tán rộng hơn ở tốc độ cao (xem mục 11.3.2 của giáo trình).
- `trees_cherry.csv`: cột `Girth` = đường kính thân cây đo ở độ cao ngực (inch), `Height` = chiều cao (feet), `Volume` = thể tích gỗ (feet khối). Phù hợp hồi quy đơn `Volume ~ Girth`.
- `rock_petroleum.csv`: cột `area`/`peri`/`shape` mô tả hình học lỗ rỗng, `perm` = độ thấm — biến kết quả kỹ thuật thường dùng trong hồi quy `perm ~ area` hoặc log-biến đổi.
- `stackloss_plant.csv`: dữ liệu kinh điển của Brownlee (1960) về vận hành nhà máy oxy hóa amoniac; `stack.loss` là biến kết quả (% amoniac thất thoát), ba biến còn lại là điều kiện vận hành.
- Toàn bộ 4 tệp trên đều **thật, không phải mô phỏng**. `stackloss_plant.csv` nay dùng trong `12-multivariate-regression.qmd` (hồi quy đa biến, đúng dự đoán ban đầu vì có 3 biến dự đoán). `rock_petroleum.csv` dùng ở Bài tập 7 của `week14.md`. `trees_cherry.csv` vẫn là ứng viên chưa dùng cho lần mở rộng ví dụ đa ngành tiếp theo — nếu dùng thật, cập nhật cột "Đang dùng ở đâu" và thêm dòng tương ứng ở nơi dùng.
