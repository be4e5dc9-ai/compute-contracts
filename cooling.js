(() => {
  const id = key => document.getElementById(key);
  const num = key => Number(id(key).value);
  const fmt = n => Math.round(n).toLocaleString('zh-CN');
  function budget() {
    const power = num('kw'), price = num('fee');
    const available = 520200000 / 51 / 60 / num('share') - 489671840 / 84 / 51;
    const gap = available - power * price;
    id('kwText').textContent = power + ' kW';
    id('feeText').textContent = price.toFixed(2) + ' 元/kW·月';
    id('left').textContent = '每号每月托管费约 ' + fmt(power * price) + ' 元。扣除平均融资租金和托管费，' +
      (gap < 0 ? '还差 ' : '余下 ') + fmt(Math.abs(gap)) + ' 元。当前条件下的临界包电价约为 ' + fmt(available / power) + ' 元/kW·月。';
  }
  function count() {
    const a = 128 * num('first'), b = num('number') * num('second');
    id('parts').textContent = '订单 1　' + fmt(a) + ' 张　＋　订单 4　' + fmt(b) + ' 张';
    id('total').textContent = fmt(a + b) + ' 张 GPU';
  }
  id('reset').onclick = () => {
    for (const input of id('budget').querySelectorAll('input')) input.value = input.defaultValue;
    id('share').selectedIndex = 0;
    budget();
  };
  id('budget').oninput = budget;
  id('counting').oninput = count;
  budget();
  count();
})();
