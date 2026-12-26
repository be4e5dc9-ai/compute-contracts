# 0025 复核材料
[正文与检验器](../../index.html#expanded) · [在线阅读](https://be4e5dc9-ai.github.io/compute-contracts/#expanded)。公司名只作图像对照。未附原始登记压缩包。

## 样本
list.tsv 每行一个名称和首次记录来源，有 1379 个由两组名录提取的名称和 13 个补充对照。国家数据局 PDF 文件页码 87 至 93，取机构栏。游戏审批表取 2025 年 11 月至 2026 年 5 月的出版与运营单位。按公司字样结尾筛选并按全名去重。可能存在曾用名、抽取和字体差异。测试名单不能视为实际客户名单或完整工商库。样本来源网址及下载文件 SHA-256 见 sources.tsv。

## 复现
Windows，Python 3，numpy、Pillow、scipy、opencv-python，需 simsun.ttc、simfang.ttf、STFANGSO.TTF。将三个中登网原始压缩包保持原名放在同一目录，从本目录执行命令，将 ZIP_DIR 换成压缩包所在目录。上层的 verify.py 是原博客比对函数，其余脚本均从它加载图像。不同 OpenCV、字体和优化器版本可能导致末位差异。

- python audit.py ZIP_DIR 生成 same-length.csv 与 center-test.csv。前者只比较 13 字组。D033 两行取第一行 5 排和第二行 4 排，D205 取整行前 2 排，D207 取三行有效网格。后者对所有不同长度作居中压力测试。
- python transfer.py ZIP_DIR 生成 transfer.csv。D205 的上一行以东莞公司全名第二个字起对应 13 字，行高 42 像素。先把明文按 9 像素网格平均后估排版参数，再平移用于客户栏。
- python refit.py ZIP_DIR 生成 refit.csv。在 171 个等长候选内各自调整横纵位置、字距、字号及灰度，采用字形积分图连续面积近似，D207 各行分别拟合后按网格数汇总。近似方式与固定参数渲染略有差异，排名只能在同一方法同一列比较。
- python shorttest.py ZIP_DIR 生成 short.csv。从名称中枚举连续三字片段，对应补充协议的两处疑似简称。字串未必是合法简称，重复出现也可能是同一底稿。操作属于探索性比对，真值未知。

- 依次完成四个脚本后执行 python build.py 生成 data/fit.js。在仓库根目录执行 python method/check.py 可核对在线数据与表格。
