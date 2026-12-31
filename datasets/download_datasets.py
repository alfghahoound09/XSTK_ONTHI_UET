"""Tải lại toàn bộ dữ liệu dùng chung trong thư mục này từ nguồn gốc.

Chạy:  python download_datasets.py            # ghi đè các file CSV
       python download_datasets.py --check    # chỉ so sánh với file hiện có

Yêu cầu: pandas, numpy (đã có sẵn trong môi trường của khóa học).
Mỗi hàm build_* trả về nội dung CSV (chuỗi) đúng như file đang lưu trong repo.
"""

import argparse
import io
import sys
import urllib.request
from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).resolve().parent

OPENINTRO = "https://www.openintro.org/data/csv/{}.csv"
RDATASETS = "https://vincentarelbundock.github.io/Rdatasets/csv/{}/{}.csv"
PENGUINS = "https://raw.githubusercontent.com/allisonhorst/palmerpenguins/main/inst/extdata/penguins.csv"
POVERTY = ("https://raw.githubusercontent.com/OpenIntroStat/openintro-statistics-slides/"
           "master/Chp%208/8-1_linefit_res_corr/figures/poverty/poverty.txt")


def fetch(url, encoding="utf-8"):
    req = urllib.request.Request(url, headers={"User-Agent": "curl/8.0", "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read().decode(encoding)


def read(url, encoding="utf-8", **kw):
    return pd.read_csv(io.StringIO(fetch(url, encoding)), float_precision="round_trip", **kw)


def to_csv(df):
    return df.to_csv(index=False, lineterminator="\n")


# ---------------------------------------------------------------- builders

def build_penguins():
    return fetch(PENGUINS)


def build_loan50():
    d = read(OPENINTRO.format("loan50"))
    for c in ["emp_length", "term", "annual_income", "total_income"]:
        d[c] = d[c].astype(float)
    return to_csv(d)


def build_loans():
    d = read(OPENINTRO.format("loans_full_schema"))
    return to_csv(d[["application_type", "homeownership", "interest_rate", "loan_amount"]])


def build_gpa_study_hours():
    return to_csv(read(OPENINTRO.format("gpa_study_hours")).astype(float))


def build_arbuthnot():
    d = read(OPENINTRO.format("arbuthnot"))
    d["total"] = d["boys"] + d["girls"]
    return to_csv(d)


def build_msleep():
    d = read(RDATASETS.format("ggplot2", "msleep"))
    d["log_bodywt"] = np.log(d["bodywt"] * 1000)  # log tự nhiên của khối lượng (gam)
    return to_csv(d[["name", "sleep_total", "bodywt", "log_bodywt", "vore", "conservation"]])


def build_allbacks():
    d = read(RDATASETS.format("DAAG", "allbacks")).drop(columns="rownames")
    for c in ["volume", "area", "weight"]:
        d[c] = d[c].astype(float)
    return to_csv(d)


def build_zagat():
    d = read(RDATASETS.format("openintro", "nyc"), encoding="latin-1").drop(columns="rownames")
    for c in ["price", "food", "decor", "service"]:
        d[c] = d[c].astype(float)
    d["geo"] = np.where(d.pop("east") == 1, "east", "west")
    return to_csv(d)


def build_poverty():
    d = read(POVERTY, sep="\t")
    return to_csv(d[["State", "Graduates", "Poverty"]])


def build_email50():
    d = read(OPENINTRO.format("email50"))
    d["time"] = pd.to_datetime(d["time"]).dt.strftime("%Y-%m-%d %H:%M:%S")
    for c in ["image", "attach", "dollar", "inherit", "viagra", "password",
              "exclaim_subj", "exclaim_mess"]:
        d[c] = d[c].astype(float)
    return to_csv(d)


def build_mcu_films():
    d = read(OPENINTRO.format("mcu_films"))
    for c in ["length_hrs", "length_min", "opening_weekend_us", "gross_us", "gross_world"]:
        d[c] = d[c].astype(float)
    return to_csv(d)


def build_nycflights():
    return fetch(OPENINTRO.format("nycflights"))


def build_gss2010():
    return fetch(OPENINTRO.format("gss2010"))


def build_county():
    return fetch(OPENINTRO.format("county"))


def build_run10():
    return fetch(OPENINTRO.format("run10"))


def build_exam_grades():
    return fetch(OPENINTRO.format("exam_grades"))


def build_ncbirths():
    return fetch(OPENINTRO.format("ncbirths"))


def build_loans_full_schema():
    return fetch(OPENINTRO.format("loans_full_schema"))


def build_seattlepets():
    d = read(OPENINTRO.format("seattlepets"))
    return to_csv(d[["license_issue_date", "animal_name", "species"]])


BUILDERS = {
    "penguins.csv": build_penguins,
    "loan50.csv": build_loan50,
    "loans.csv": build_loans,
    "gpa_study_hours.csv": build_gpa_study_hours,
    "arbuthnot.csv": build_arbuthnot,
    "msleep.csv": build_msleep,
    "allbacks.csv": build_allbacks,
    "zagat.csv": build_zagat,
    "poverty.csv": build_poverty,
    "email50.csv": build_email50,
    "mcu_films.csv": build_mcu_films,
    "seattlepets.csv": build_seattlepets,
    "nycflights.csv": build_nycflights,
    "gss2010.csv": build_gss2010,
    "county.csv": build_county,
    "run10.csv": build_run10,
    "exam_grades.csv": build_exam_grades,
    "ncbirths.csv": build_ncbirths,
    "loans_full_schema.csv": build_loans_full_schema,
}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="so sánh, không ghi file")
    ap.add_argument("files", nargs="*", help="chỉ xử lý các file này (mặc định: tất cả)")
    args = ap.parse_args()

    names = args.files or list(BUILDERS)
    ok = True
    for name in names:
        text = BUILDERS[name]()
        path = HERE / name
        if args.check:
            same = path.exists() and path.read_text(encoding="utf-8") == text
            ok &= same
            print(f"{'OK  ' if same else 'DIFF'} {name}")
        else:
            path.write_text(text, encoding="utf-8", newline="\n")
            print(f"đã ghi {name} ({text.count(chr(10)) - 1} hàng)")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
