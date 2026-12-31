# Dữ liệu dùng chung

Các notebook đọc dữ liệu bằng đường dẫn tương đối `../datasets/<tên file>`.

## Tải lại dữ liệu

Script [`download_datasets.py`](download_datasets.py) tải từng file từ nguồn gốc và tạo lại CSV giống hệt (từng byte) file đang lưu ở đây. Cần Python có `pandas` và `numpy`.

```bash
python download_datasets.py              # tải và ghi đè tất cả file CSV
python download_datasets.py poverty.csv  # chỉ tạo lại một file
python download_datasets.py --check      # so sánh với file hiện có, không ghi
```

## Danh mục

| File | Đơn vị quan sát | Nguồn | Dùng ở |
|---|---|---|---|
| `penguins.csv` | một chim cánh cụt được đo (344 hàng) | Gorman, Williams & Fraser (2014); gói R `palmerpenguins` (Horst, Hill & Gorman), CC0 — [CSV](https://raw.githubusercontent.com/allisonhorst/palmerpenguins/main/inst/extdata/penguins.csv) | 01, 02, 03 |
| `loan50.csv` | một khoản vay (50 hàng) | gói R `openintro`, dữ liệu Lending Club — [CSV](https://www.openintro.org/data/csv/loan50.csv) | 01, 02 |
| `loans.csv` | một khoản vay (10.000 hàng; 4 cột trích từ `loans_full_schema`) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/loans_full_schema.csv) | 02 |
| `gpa_study_hours.csv` | một sinh viên (193 hàng): GPA và số giờ tự học mỗi tuần | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/gpa_study_hours.csv) | 02 |
| `arbuthnot.csv` | một năm (82 hàng): số trẻ rửa tội ở London 1629–1710; cột `total = boys + girls` được tính thêm | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/arbuthnot.csv) | 03 |
| `msleep.csv` | một loài động vật có vú (83 hàng; 5 cột trích); `log_bodywt` = ln(khối lượng tính bằng gam) được tính thêm | gói R `ggplot2`, theo Savage & West (2007) — [CSV qua Rdatasets](https://vincentarelbundock.github.io/Rdatasets/csv/ggplot2/msleep.csv) | 03 |
| `allbacks.csv` | một cuốn sách (15 hàng): thể tích, khối lượng, loại bìa | gói R `DAAG` — [CSV qua Rdatasets](https://vincentarelbundock.github.io/Rdatasets/csv/DAAG/allbacks.csv) | 04 |
| `zagat.csv` | một nhà hàng Ý ở Manhattan (168 hàng); `geo` đổi từ cột `east` (1 → `east`, 0 → `west`) | gói R `openintro` (`nyc`), đánh giá Zagat — [CSV qua Rdatasets](https://vincentarelbundock.github.io/Rdatasets/csv/openintro/nyc.csv) | 04 |
| `poverty.csv` | một bang của Hoa Kỳ hoặc Washington DC (51 hàng): `Graduates` = % tốt nghiệp THPT, `Poverty` = % sống dưới ngưỡng nghèo | slide OpenIntro Statistics, chương 8 — [poverty.txt](https://raw.githubusercontent.com/OpenIntroStat/openintro-statistics-slides/master/Chp%208/8-1_linefit_res_corr/figures/poverty/poverty.txt) (3 cột trích); trùng khớp với [`poverty.csv` của STAT 20](https://github.com/stat20/stat20/blob/main/2-summarizing-data/06-summarizing-associations/poverty.csv) | 04 |
| `email50.csv` | một thư điện tử (50 hàng) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/email50.csv) | 01 |
| `mcu_films.csv` | một phim MCU (23 hàng) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/mcu_films.csv) | 01 |
| `seattlepets.csv` | một giấy phép thú cưng (52.519 hàng; 3 cột trích) | gói R `openintro`, cổng dữ liệu mở Seattle — [CSV](https://www.openintro.org/data/csv/seattlepets.csv) | 01 |
| `nycflights.csv` | một chuyến bay khởi hành từ New York năm 2013 (32.735 hàng) | gói R `openintro` (mẫu con của `nycflights13`) — [CSV](https://www.openintro.org/data/csv/nycflights.csv) | PS02 |
| `gss2010.csv` | một người trả lời General Social Survey 2010 (2.044 hàng) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/gss2010.csv) | PS02 |
| `county.csv` | một quận/hạt của Hoa Kỳ (3.142 hàng) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/county.csv) | PS03 |
| `run10.csv` | một người hoàn thành Cherry Blossom 10-mile run 2010 (16.924 hàng) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/run10.csv) | PS03 |
| `exam_grades.csv` | một sinh viên (233 hàng): điểm ba bài thi và `course_grade` | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/exam_grades.csv) | PS03 |
| `ncbirths.csv` | một ca sinh ở North Carolina (1.000 hàng) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/ncbirths.csv) | PS03 |
| `loans_full_schema.csv` | một khoản vay Lending Club (10.000 hàng, đủ 55 cột; `loans.csv` là bản trích 4 cột) | gói R `openintro` — [CSV](https://www.openintro.org/data/csv/loans_full_schema.csv) | PS03 |

Dữ liệu từ gói `openintro` được dùng cho mục đích giảng dạy, ghi nguồn theo OpenIntro Statistics 4e và Introduction to Modern Statistics 2e.
