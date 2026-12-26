# 核查 0025 订单 4

在装有宋体 simsun.ttc 的 Windows 上，从仓库根目录执行。脚本读取原包 (2) 里的 D205、D206、D207，按 data/manifest.csv 验证原件 SHA-256，覆盖本目录两张分数表。网页上的节选不能代替原件。没有原件可运行 python method/check.py 检查分数表和金额换算。

```sh
python -m pip install numpy pillow freetype-py opencv-python
python method/order4/check.py "原包目录"
```

[D206.csv](D206.csv) 对 10 至 999 的候选数字分别平移起点、试 9 和 10 像素字距。使用 D205 编号末位建立模板，D206 可见的 2、3、4 校正墨色，比较 3 × 3 格。主模型、可用粗体替换、只看前两排三列都以 64 的误差最小。模拟只检验局部数字，不足以确认句意或总台数。

[D207.csv](D207.csv) 假设金额为 10 至 99 的整数，比较 2 × 3 格。五种 FreeType 设置下三列以 33 居首，另两列以 57 居首。使用 FreeType 2.13.2，字库与版本变化可能改变排序。两次检验都依赖事后选择的位置和版式。得分为均方根误差，不能解释为概率。
