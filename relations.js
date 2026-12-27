// The two spellings represent disclosure records. They are deliberately separate.
(() => {
'use strict';
const root = document.querySelector('#relations');
const map = root.querySelector('.r-map');
const panel = root.querySelector('.r-panel');
const sheet = root.querySelector('.r-sheet');
const details = root.querySelector('.r-proof');
const svg = map.querySelector('svg');
const noGuesses = root.querySelector('#r-facts');
const small = matchMedia('(max-width: 1020px)');
const cn = 'https://static.cninfo.com.cn/finalpage/';
const hkex = 'https://www.hkexnews.hk/listedco/listconews/';
const cr = 'https://www.cr.gov.hk/docs/wrpt/wk_new%26changednamecoys_';
const sd = 'https://www.shuididp.cn/yp-';
const cite = (image,label,url) => ({image:'assets/'+image+'.png',label,url});
const interim=cn+'2026-08-18/1225478556.PDF#page=';
const documents = {
  early:cite('evidence/d029-contract','D029 · 0025 的初始质押','index.html#D029'),
  fee:cite('evidence/prepay','B 公告第 3 页 · 预付与抵扣',cn+'2026-06-02/1225344649.PDF#page=3'),
  half:cite('evidence/half-year','半年报第 22 页 · 两笔五年期订单',interim+'22'),
  assurance:cite('evidence/h1-guarantee','半年报第 58 页 · 履约担保',interim+'58'),
  advance:cite('evidence/h1-lines','半年报第 145 页 · 合同负债',interim+'145'),
  balance:cite('evidence/h1-balance','半年报第 146 页 · AI 业务服务款',interim+'146'),
  clean:cite('evidence/d205-text','D205 · 明文校准与客户栏','index.html#D205'),
  short205:cite('evidence/d205-short','D205 · 补充协议的短名称','index.html#D205'),
  short207:cite('evidence/d207-short','D207 · 补充协议的短名称','index.html#D207'),
  sy48:cite('suyin-056','D056 · 0748 号的 51 个编号','index.html#D056'),
  pay48:cite('suyin-060','D060 · 0748 号的 5.202 亿元','index.html#D060'),
  term:cite('evidence/d203-term','D203 · 订单 4 对应的应收款','index.html#D203'),
  a: cite('evidence/order-a','5 月 6 日公告 · A 框架，第 1 页',cn+'2026-05-06/1225277440.PDF#page=1'),
  b: cite('evidence/order-b','6 月 2 日公告 · B 合同，第 1 页',cn+'2026-06-02/1225344649.PDF#page=1'),
  c: cite('evidence/order-c','7 月 11 日公告 · C 合同，第 1 页',cn+'2026-07-11/1225420208.PDF#page=1'),
  owner: cite('evidence/sh-owner','东阳光股东会材料 · 第 52 页表尾',cn+'2026-07-04/1225408626.PDF#page=52'),
  rep: cite('evidence/sh-director','东阳光股东会材料 · 第 53 页表首',cn+'2026-07-04/1225408626.PDF#page=53'),
  patent: cite('evidence/CN114780206A','CN114780206A · 申请人及发明人','https://patentimages.storage.googleapis.com/61/f2/58/4e007691008297/CN114780206A.pdf#page=1'),
  game: cite('evidence/CN119299387A','CN119299387A · 云游戏专利申请','https://patentimages.storage.googleapis.com/ad/0c/15/8a062c4453b018/CN119299387A.pdf#page=1'),
  anchor: cite('anchor','D112 · A 公司、0005 与订单 2','index.html#D112'),
  first: cite('first','D003 · 兴业 133、0005 与订单 1','index.html#D003'),
  debtor: cite('debtor','D033 · 订单 1 的债务人栏','index.html#D033'),
  customer: cite('customer','D205 · 下游合同及客户栏','index.html#D205'),
  pledge: cite('pledge','D207 · 0025 的债务人栏','index.html#D207'),
  fourth: cite('order4','D206 · 续页中的订单 4','index.html#D206'),
  liquid: cite('liquid','D030 · 液冷合同及订单 1','index.html#D030'),
  bridge: cite('bridge','D107 · 兴业 287、298 与 0005','index.html#D107'),
  syLease: cite('suyin-042','D042 · 苏银 0747 租赁清单','index.html#D042'),
  syPledge: cite('suyin-046','D046 · 苏银 0747 质押清单','index.html#D046'),
  lot031: {image:'assets/evidence/lot-031.jpg',label:'D031 · 兴业 133 号下的 YS',url:'index.html#D031'},
  lot142: {image:'assets/evidence/lot-142.jpg',label:'D142 · 兴业 287 号下的 KH',url:'index.html#D142'},
  lot143: {image:'assets/evidence/lot-143.jpg',label:'D143 · 兴业 298 号下的 KH',url:'index.html#D143'},
  lot205: {image:'assets/evidence/lot-205.jpg',label:'D205 · 32 台设备与下游合同号',url:'index.html#D205'},
  director: cite('mo-director','2017 年报 · 毛杰简历，第 31 页',hkex+'SEHK/2018/0430/LTN20180430333.pdf#page=31'),
  shares: cite('mo-shares','2023 年通函 · 附录五注 7，第 93 页',hkex+'sehk/2023/0309/2023030901050_c.pdf#page=93'),
  old: cite('relations/old','江海股份 2012 年公告 · 第 3 页',cn+'2012-06-13/61129699.PDF#page=3'),
  who: cite('chang-address','江海股份 2014-034 · 第 1 页',cn+'2014-08-20/1200140304.PDF#page=1'),
  holder: cite('chang-holder','江海股份 2014-034 · 第 2 页',cn+'2014-08-20/1200140304.PDF#page=2'),
  brother: cite('brother-holder','东阳光科临 2014-52 · 第 3 页',cn+'2014-10-01/1200278830.PDF#page=3'),
  related: cite('brother-related','东阳光科临 2014-52 · 第 2 页',cn+'2014-10-01/1200278830.PDF#page=2'),
  sale: cite('brother-sale','东阳光 2025 年报 · 第 74 页',cn+'2026-04-10/1225090784.PDF#page=74'),
  wh: cite('relations/wh','香港公司注册处 · 第 114 页第 963 项',cr+'20250331.pdf#page=114'),
  inn: cite('relations/in','香港公司注册处 · 第 185 页第 1473 项',cr+'20250609.pdf#page=185'),
  blue: cite('relations/bl','香港公司注册处 · 第 35 页第 280 项',cr+'20260615.pdf#page=35'),
  cloud: cite('relations/cl','香港公司注册处 · 第 167 页第 1332 项',cr+'20260921.pdf#page=167'),
  kun: cite('relations/kh','水滴点评 · 湖北鲲和股东信息',sd+'f052ff2d973757a630662f67de06cb01.html#gudong'),
  pu: cite('relations/px','水滴点评 · 湖北浦象股东信息',sd+'a5e906c3ee23bdd7d86ac0f3b3eab901.html#gudong'),
  kh: cite('kh','D143 · KH 采购清单','index.html#D143'),
  px: cite('supply','D205 · PX 采购合同及供应商栏','index.html#D205'),
  ys: cite('ys','D031 · 首批 YS 清单','index.html#D031')
};
// Directory entries document a listed address only. Registration lists do not show ownership.
const directories = {
  int:['22093998','north-south-brother-international-investment-hk-co-limited'],
  chang:['32694164','tc/hong-kong-chang-neng-international-investment-limited'],
  wah:['77949528','han-wah-intelligent-technology-hong-kong-limited'],
  eng:['78276136','hong-kong-innovation-engineering-limited'],
  blue:['80667381','tc/bluematrix-ventures-limited'],
  cloud:['81297082','tc/hong-kong-cloud-compute-technology-co-limited']
};
const nodes = {};
function node(id,x,y,label,sub,title,note,refs,where=[]) {
  nodes[id]={id,x,y,label,sub,title,note,refs,where};
}
// Keep the two appearances of the name separate, even when guesses are visible.
node('inventor',0,0,'曹默渐','专利发明人','曹默渐 · 专利署名',
 '图像渲染专利申请只列一位发明人。另一件云游戏专利申请也出现这个姓名。两份首页均未说明其是否在上海云智算任职。',['patent','game']);
node('rep',1,0,'曹默渐','法定代表人','曹默渐 · 上海子公司法定代表人',
 '把股东会材料第 52 页末行和第 53 页首行连起来读，能核对公司和法定代表人。文件未披露其在米哈游的履历。',['owner','rep']);
node('sh',2,0,'上海云智算','上海子公司','上海东阳光云智算数据服务有限公司',
 '股东会材料列出东莞云智算持股 100%，下一页写明法定代表人。三笔公告列明的服务提供方都是东莞公司。',['owner','rep']);
node('mihoyo',1,1,'米哈游天命','客户候选','上海米哈游天命科技有限公司',
 '天命在 171 个同长度名称的三处固定排版检验中都排第一。D205 用明文校准扩至 1,392 个名称后仍排第一。三份公告均未写出它的全名。',['clean','pledge','debtor','short205','short207','patent']);
node('a',0,2,'A 框架','160–190 亿','A 框架 · 预计 160 至 190 亿元',
 '5 月 6 日公告披露框架合同。D112 同段写出 A 公司与 0005，沿这个号码可以查到 YS 和 KH 两类采购代码。公告没有写出客户全名。',['a','anchor','first','bridge']);
node('advance',2,1,'预收服务款','约 10.75 亿','东阳光半年报 · 预收服务款',
 '截至 6 月底，预收服务款为 1,075,015,503.19 元。公司将变动主要归因于 AI 业务。集团期末余额没有细分到付款人或合同。',['advance','balance']);
node('units',1,6,'128 个编号','苏银 · 两组','从两张清单读出 77 和 51',
 'D042 第二行列出 YZS10001 至 10077，D056 续至 10128，采购号都含 YS。D042 另列 YZS11001，质押清单也列有 0024。把这 128 个编号归给 0025 订单 1 依赖设备和应收分项的配对。',['syLease','sy48','syPledge','pay48']);
node('estimate',1,7,'8,192 张卡','假设情景','8,192 张卡需要三个乘数',
 '128 个编号 × 假设 8 批 × 假设每台 8 卡。批数来自预收余额倒推。没有八批清单、装卡配置或实名验收记录，不能据此确认米哈游的用量。',['early','balance','fee','syLease','sy48']);
node('b',2,2,'B 合同','100–120 亿','B 合同 · 预计 100 至 120 亿元',
 '6 月 2 日公告使用 B 代称。只有在 B 对应 0025 的假设成立时，才值得沿这条线查 YS 和 PX。尚无同时写出 B 和合同号的登记。',['b','fee','early','half','balance']);
node('c',1,2,'C 合同','130–150 亿','C 合同 · 预计 130 至 150 亿元',
 '7 月 11 日公告列出 C，未给全名。现有材料不能把 C 单独对应到某个合同编号或采购批次。也不能只因代称不同就认定三家客户互不相同。',['c']);
node('buyer',1,3,'东阳光云智算','东莞 · 采购方','东莞东阳光云智算科技有限公司',
 '向上看三份算力服务公告，向下看融资登记。点 0005 或 0025，能查到哪些采购号和这份合同出现在同一组文件里。只有股权线带箭头。',['a','b','c','first','lot205']);
node('f5',0,4,'合同 0005','订单 1、2','HT-20260430-0005',
 'D112 把 A 公司和订单 2 写在一起。设备线索来自同一框架下的订单 1，兴业 133 号对应 YS，287 和 298 号对应 KH。',['anchor','first','lot031','bridge','lot142','lot143']);
node('f25',2,4,'合同 0025','订单 1、4','HT-20260601-0025',
 '苏银 0747 的设备、应收清单可交叉查到 YS 与订单 1。基石的设备清单把 PX 与下游 0025 放在同一张表，续页写出订单 4。',['early','liquid','syLease','syPledge','sy48','pay48','lot205','px','fourth','term']);
node('kh',0,5,'KH 采购','兴业金租','KH · 两批服务器',
 '两份租赁清单可读到 YZS-KH-20260728 和 YZS-KH-20260806。D107 把它们的租赁合同号连到 0005 订单 1。供应商全名未公开。',['lot142','lot143','bridge']);
node('ys',1,5,'YS 采购','销方未明','YS · 两份合同都有关联',
 '先在兴业 133 号清单找到 0518，再在苏银 0747 号找到 0701。5 月已有 YS，早于鲲和、浦象成立。仅凭代码无法确认销方，更无法认定进口人。',['lot031','first','syLease','syPledge']);
node('px',2,5,'PX 采购','基石 · 32 台','PX · 32 台设备的采购栏',
 '从同一张表的左栏读 YZS-PX-20261012，右栏读下游合同 0025。第 4 号订单属于这份合同，不能另算一笔百亿订单。',['px','lot205','customer','fourth','term']);
node('mo',0,10,'毛杰','Mo Kit','毛杰 · Mo Kit',
 '年报列出他在国际投资和药业投资的董事职务。另一份通函记录他在控股公司的持股。两份文件的披露时间不同，均未指明他是香港昌能的董事。',['director','shares']);
node('hold',1,10,'南北兄弟控股','I · 2023','North & South Brother Investment Holdings Limited',
 '2023 年通函的英文名称以 Investment 拼写。毛杰当时持有该公司全部股权，该公司全资持有药业投资。',['shares']);
node('pharma',2,10,'南北兄弟','药业投资','南北兄弟药业投资有限公司',
 '2023 年通函中的下属公司是药业投资。毛杰的简历把药业投资与国际投资列为两家不同的公司。',['shares','director']);
node('int',0,9,'南北兄弟','国际投资','香港南北兄弟国际投资有限公司',
 '2014 年公告披露其股东和关联交易，2017 年报记录毛杰任董事。2025 年东阳光又向它购买东莞必胜电子 26.03% 股权。',['brother','director','related','sale'],['int']);
node('bvi',1,9,'BVI 股东名','T · 2014','NORTH & SOUTH BROTHER TNVESTMENT HOLDINGS LIMITED',
 '本节点汇集两份 2014 年公告里的同一拼写。两份文件还列出了同一间湾仔办公室。缺少 BVI 注册号，尚不能完成法人身份核对。',['holder','brother','who']);
node('chang',2,9,'香港昌能','国际投资','香港昌能国际投资有限公司',
 '2012 年公告列郭梅高 98%、吕正强 2%。2014 年同一公司编号的公告改列 BVI 股东，未给持股比例。2026 年目录出现撤销注册申请，不能按已注销处理。',['holder','who','old'],['chang']);
node('wah',0,8,'恒华智能','香港 · 2025','恒华智能科技（香港）有限公司',
 '2025 年 4 月 2 日成立。2026 年 1 月 13 日的 ND2B 与 NR1 编号为 22001952557、558。变更详情及地址的目录没有披露股东或董事姓名。',['wh'],['wah']);
node('room',1,8,'半岛中心','1014 室','香港九龙尖沙咀东么地道 67 号',
 '六家企业的目录都列半岛中心 10 楼 1014 室。它是查册地址，也可能由秘书服务机构代办。2014 年公告中的湾仔越秀大厦是另一个地址。',[],Object.keys(directories));
node('eng',2,8,'香港创新工程','香港 · 2025','香港创新工程有限公司',
 '2025 年 6 月 9 日成立。2026 年 7 月 2 日的 ND2B 编号 24002169768，紧邻数界投资及蓝矩阵创投的文件。编号顺序不能证明同一董事。',['inn'],['eng']);
node('blue',0,7,'蓝矩阵创投','香港 · 2026','蓝矩阵创投有限公司',
 '2026 年 6 月 18 日成立。湖北鲲和的股东信息页列该公司持股 100%。香港的成立名录只确认名称、编号和日期。',['kun','blue'],['blue']);
node('cloud',2,7,'香港云算科技','香港 · 2026','香港云算科技有限公司',
 '2026 年 9 月 25 日成立，比湖北浦象成立日晚两天。浦象后期页面列它为全资股东，不能据此倒推成立时的股东。',['pu','cloud'],['cloud']);
node('kun',0,6,'湖北鲲和','宜都 · 2026','湖北鲲和信息科技有限公司',
 '2026 年 7 月 15 日成立。公开企业页列蓝矩阵创投持股 100%。名称首字母与 KH 相合，尚未取得实名采购合同。',['kun','kh']);
node('pu',2,6,'湖北浦象','宜都 · 2026','湖北浦象科技发展有限公司',
 '2026 年 9 月 23 日成立。后期企业页列香港云算科技持股 100%。PX 缩写和遮挡拟合只能提供线索，无法确认卖方。',['pu','px']);
const edges=[];
function edge(a,b,label,type,title,note,refs,where=[]){
  edges.push({id:a+'-'+b,a,b,label,type,title,note,refs,where});
}
edge('inventor','rep','同名','guess','两处“曹默渐”是同一人吗？',
 '名字相同可以直接核对，但缺少能把两份记录连到同一人的任职履历。即便同一人得到确认，也还需要独立的交易证据。',['patent','rep','owner']);
edge('rep','sh','任职','role','上海云智算的法定代表人',
 '第 52 页末尾先确认上海公司全名，第 53 页首行列出曹默渐。法定代表人身份不能推出个人持股。',['owner','rep']);
edge('inventor','mihoyo','专利署名','patent','谁申请，谁发明？',
 'CN114780206A 首页的（71）申请人是上海米哈游天命科技有限公司，（72）发明人为曹默渐。第二份申请也有同名署名。两栏都没有说明当前劳动关系。',['patent','game']);
edge('mihoyo','a','候选','guess','米哈游天命是 A 吗？',
 'D112 同列 A 与 0005。订单 1 的 D033 在 171 个等长名称中最接近天命，但首行曾用“上海米哈游”校准。还要假设订单 1 和订单 2 的付款人相同。',['anchor','first','debtor','a']);
edge('mihoyo','b','候选','guess','米哈游天命是 B 吗？',
 '待核实两件事。先看 0025 的客户栏，171 个等长名称分别重拟合，天命在 D205 和 D207 排第一，两处三字片段也最像“米哈游”。两表同源，不能确认签约方。其次，0025 对应 B 仍靠时间和金额推断。',['clean','pledge','short205','short207','b','early']);
edge('advance','b','10%？','guess','预收款来自 B 吗？',
 '按 B 公告，全部下单后 10% 预付约 10 至 12 亿元。预收服务款余额在这个范围内，但税额、抵扣进度和其他客户都可能影响余额。未见能对上 0025 的付款凭证。',['fee','advance','balance']);
edge('ys','units','77＋51','trade','两组 YS 清单的连续编号',
 '在苏银 0747 的第二行和 0748 的设备栏找同一采购号 YZS-YS-20260701-001。共 128 个连续编号。按 0025 两笔应收分项平摊，都为每编号 1,020 万元。',['syLease','sy48','syPledge','pay48']);
edge('units','estimate','外推','guess','为什么假设有八批？',
 '半年报预收服务款除以 10%，再除以 D029 的 13.44 亿元，约为 7.999。取整后假定有八批，且每批 128 台、每台八卡。用后来两笔合计 13.056 亿元代入，同样八批的预付款就差了约 3,054 万元。',['early','balance','fee','syPledge','pay48']);
for(const [id,date] of [['a','05.06'],['b','06.02'],['c','07.11']]){
 const n=nodes[id];
 edge(id,'buyer',date,'order',n.label+'与东莞云智算',n.note,n.refs);
}
edge('a','f5','同列 A','match','D112 写出 A 公司与 0005',
 '芯鑫变更登记把 A 公司、框架合同 0005 和采购订单 2 写在同一段。该对应有直接文字支持，仍依赖登记与公告的 A 代称一致，公告没有给出合同号。',['anchor','a']);
edge('b','f25','待核','guess','0025 为什么优先对照 B？',
 '编号日期与 B 披露消息同日。7 月 6 日已有 0025，早于 C 生效。半年报指出 5 月、6 月签约，预收服务款与 B 的 10% 预付量级相符。但 D046 还有另一份液冷合同 0024，缺同时写明 B 和 0025 的文件。',['early','b','half','assurance','fee','balance','syPledge']);
edge('buyer','f5','应收','trade','东莞云智算与 0005',
 'D003 列明东莞云智算将 0005 订单 1 项下应收账款用于质押。D107 再次引用该订单，列出另一组融资合同号。',['first','bridge']);
edge('buyer','f25','下游','trade','东莞云智算与 0025',
 'D205 下游栏写出东莞云智算和 HT-20260601-0025。D206 续页继续列出订单 4。客户名称仍被遮挡。',['lot205','customer','fourth']);
edge('f5','kh','287、298','trade','0005 与 KH 共用哪些融资编号？',
 '先看 D107 的 287、298 和下方的 0005 订单 1。再逐一核对 D142 和 D143 左上角的编号，两张清单都在采购合同栏写出 KH。',['bridge','lot142','lot143']);
edge('f5','ys','133 号','trade','0005 与 YS · 兴业 133 号',
 'D003 把 CIBFL-2026-133-ZZ 与 0005 订单 1 写在一起。D031 表头沿用 133 号，采购栏为 YZS-YS-20260518，覆盖首批 128 个编号。',['first','lot031']);
edge('f25','ys','0747 号','trade','0025 与 YS · 苏银 0747 号',
 '同一组融资的两张表分别列出 YS 设备和 0025 应收。D046 还列有 0024，无法据此把清单内每一台服务器都分给 0025。',['syLease','syPledge','liquid']);
edge('f25','px','订单 4','trade','0025 与 PX · 同一张租赁清单',
 '核对 D205 相邻两栏，一栏给出 YZS-PX-20261012，一栏给出 HT-20260601-0025。续页 D206 可查采购订单 4。这里确认的是采购号，未确认供应商名称。',['lot205','px','customer','fourth']);
edge('buyer','sh','全资','stake','东莞云智算全资持有上海云智算',
 '股东会材料第 52 页表尾给出了上海子公司的完整名称和 100% 的持股比例。上海公司的法定代表人信息接在下一页。',['owner','rep']);
edge('mo','hold','100%','stake','毛杰持有控股公司 100% 股权','以 2023 年通函披露时点为准。注 7 同时说明了控股公司与药业投资的关系。',['shares']);
edge('hold','pharma','100%','stake','控股公司全资持有药业投资','通函披露的是药业投资的上层股东，未在这一段提及香港昌能。',['shares']);
edge('mo','int','董事','role','毛杰曾任国际投资董事','2017 年报记载，他自 1998 年 9 月起担任该职务。这是董事履历，不能据此判断其个人在国际投资的持股比例。',['director']);
edge('hold','bvi','同一法人？','guess','只差一个字母，是同一家公司吗？','两份 2014 年公告都写作 Tnvestment，2023 年通函写作 Investment。缺少注册号或名称变更证明，不能把三份披露直接合并。',['holder','brother','shares']);
edge('bvi','int','100%','stake','国际投资的 100% 属于谁？','东阳光科 2014 年公告第 2 页末介绍国际投资，第 3 页接着列明该 BVI 股东全资持有国际投资。',['brother','related']);
edge('bvi','chang','股东','stake','香港昌能的股东栏出现同一拼写','江海股份 2014 年公告列出该股东名称，未说明比例。28% 是昌能当时持有绵阳江海的比例。',['holder','who']);
for(const [id,doc] of Object.entries({int:'brother',chang:'who',wah:'wh',eng:'inn',blue:'blue',cloud:'cloud'})){
  const historic=['int','chang'].includes(id);
  edge(id,'room','同址','address',nodes[id].title+' · 1014 室',
   '地址来自恒诚查册目录。'+(historic?'所附公告是历史资料，列出的湾仔旧址与现目录地址不同。':'所附注册处名录仅供核对公司名称与登记号。')+' 这条线不表示持股或共同控制。',[doc],[id]);
}
edge('blue','kun','100%','stake','蓝矩阵创投 → 湖北鲲和','水滴点评的鲲和股东页列蓝矩阵创投持股 100%。该比例来自第三方企业信息页，未另取得工商内档。',['kun','blue']);
edge('cloud','pu','100%','stake','香港云算科技 → 湖北浦象','第三方股东页列 100%。香港公司晚于浦象成立，比例仅按后期页面展示，设立时股东待查。',['pu','cloud']);
edge('kun','kh','候选','guess','KH 可能是湖北鲲和吗？','D143 的采购号有 KH，日期与公司成立时间相容，供应商栏被遮挡。公司全称、发票和验收序列号仍缺直接对应。',['kh','kun']);
edge('pu','px','候选','guess','PX 可能是湖北浦象吗？','D205 出现 YZS-PX-20261012，供应商一栏的字形拟合支持浦象这一候选。原件没有露出完整名称，尚不能确认交易。',['px','pu']);
const view=new URLSearchParams(location.search).get('view');
const finance=view==='finance',cooling=view==='cooling',compact=finance||cooling;
for(const [name,caption] of Object.entries({
 '129-1':'东莞质押与 A 公司订单 2','129-2':'质押续页','401-1':'五号承租 Y037','401-name':'承租人全称','402-1':'五号 M-08','316-1':'二号 M-07',
 '303-1':'二号变更登记','303-2':'二号内部合同','112-1':'东莞变更登记','403-1':'五号追加质押',
 '148-1':'浦银首行','174-2':'第 17 行改列 PX','174-7':'明细止于 20528','130-1':'浦银 64 台',
 '318':'二号起点','345':'二号末批','406':'五号起点','407':'五号末号',
 '206-clause':'32 台前的色块','206-end':'合计 32 台','207-price':'60 个月计费条款','202-1':'回租设备登记','203-1':'质押金额和主合同'
})){
 const id='D'+name.split('-')[0];
 documents[name]=cite('finance/D'+name,id+' · '+caption,'index.html#'+id);
}
for(const p of [6,7])documents['q'+p]=cite('finance/D0-'+p,'担保公告 · 第 '+p+' 页',cn+'2026-10-23/1225617274.PDF#page='+p);
nodes.f5.note+=' 订单 2 的回款则用于芯鑫融资，二号和五号也参与质押。';
nodes.f5.refs.push('129-1','316-1','402-1');
nodes.f25.note+=' 清单的 32 台可数，整单 64 台来自色块拟合。订单 2、3 的设备数未知。';
nodes.f25.refs.push('206-clause','206-end');
nodes.estimate.note+=' 订单 4 若为 64 台，等量外推的依据就更弱。';
nodes.estimate.refs.push('206-clause','term');
const pxLine=edges.find(e=>e.id==='f25-px');
pxLine.note+=' 浦银另有相同 PX 号，不能据此并入基石的 32 台。';
pxLine.refs.push('174-2','206-end');
for(const [id,file,label,source] of [
 ['stamp2','stamp2','D406 · 五号章名局部','D406'],['stamp3','stamp3','D345 · 二号章名局部','D345'],
 ['book','footer','D148 · 母公司台账声明','D148'],['p1','113','D113 · 112 台','D113'],['p2','118','D118 · 72 台','D118'],['p3','121','D121 · 72 台','D121'],['mask','114','D114 · 未列下游合同号','D114']
])documents[id]=cite('review/'+file,label,'index.html#'+source);
documents.idc=cite('review/dec','股东会材料第 6 页 · 已签 IDC 合同',cn+'2026-12-02/1225701484.PDF#page=6');
if(finance){
 root.classList.add('finance');
 root.querySelector('#r-title').textContent='两份合同，三条融资线';
 root.querySelector('.r-intro').textContent='从左看 A 公司订单 2 的回款如何担保芯鑫租赁，中间对照浦银和芯鑫的重号，右侧看 0025 订单 4 的 32 台与 64 台。点选节点或连线可看原件。';
 const tabs=root.querySelectorAll('.f-nav a');
 tabs[0].removeAttribute('aria-current');tabs[1].setAttribute('aria-current','page');
 root.querySelector('.r-inspect').innerHTML='<span>追踪线索</span><button data-trace="xin">Y037 三份质押</button><button data-trace="same">528 个重号</button><button data-trace="js32">32 台原件</button><button data-trace="n64">64 台推测</button>';
 root.querySelector('.r-key').innerHTML='<span><i></i>文件记录或编号对照</span><span><i class="r-dash"></i>推测</span>';
 root.querySelector('.r-foot span').innerHTML='实线只表示标注的关系。同号无法确认同一台实物，质押也无法确认最终客户。<a href="index.html#overlap">回到编号对照 ↗</a>';
 const positions={a:[0,0],buyer:[1,0],b:[2,0],f5:[0,1],f25:[2,1]};
 for(const [id,n] of Object.entries(nodes)){
  if(positions[id])[n.x,n.y]=positions[id];else delete nodes[id];
 }
 const keep=edges.filter(e=>nodes[e.a]&&nodes[e.b]);
 edges.splice(0,edges.length,...keep);
 nodes.buyer.sub='东莞';nodes.buyer.note='左侧为芯鑫融资涉及的下游回款，中间为浦银的设备登记，右侧为基石回租。三条线不能按台数直接合并。';
 nodes.buyer.refs=['129-1','q6','q7','lot205'];
 node('ord2',0,2,'采购订单 2','A · 应收款','0005 订单 2 的回款担保了什么？','D129 的主合同栏写 Y037，下方明列 A 公司、0005 和采购订单 2。质押登记没有列出客户实际验收的设备。',['129-1','129-2','anchor']);
 node('py',1,2,'浦银金租','6 批 · 528 行','浦银的最后一批如何计数？','从 YZS20001 到 20528。D130 正文与 D174 明细均支持末批 64 台，页脚却写 88，按明细计。',['148-1','130-1','174-7','q6']);
 node('o4',2,2,'采购订单 4','60 个月','0025 补充协议（伍）附件 4','D205 写明 0025，续页 D206 出现订单 4。服务费质押登记列 12.672 亿元。',['lot205','206-clause','203-1','term']);
 node('xin',0,3,'芯鑫租赁','9 批 · 576 行','同一笔 Y037 的三份质押','D401 是五号租赁。D402、D316、D129 对应五号、二号、东莞，三笔质押的主合同金额均为 510,041,958.76 元。',['401-name','401-1','402-1','316-1','129-1']);
 node('same',1,3,'528 个同号','非实物认定','512 ＋ 16 ＝ 528','二号全部 512 行、五号最初 16 行的编号在浦银也出现。两组没有可核对的完整出厂序列号，不能据此认定同机或重复融资。',['148-1','318','174-2','345','406','174-7']);
 node('js32',2,3,'基石回租','32 台 · PX','清单实际列出 32 台','从 YZS30001 到 YZS30032。浦银也出现相同 PX 采购号，但设备编号不同，不计入这张表。',['lot205','206-end','202-1','174-2']);
 node('two',0,4,'智算二号','512 行','东莞东阳光云智算二号数据服务有限公司','Y026 至 Y029、Y031 至 Y035 共八份租赁登记。YZS20001 至 20512，租赁财产价值合计 44.032 亿元。',['318','345','303-1','303-2','316-1','q7']);
 node('five',1,4,'智算五号','64 行','东莞东阳光云智算五号数据服务有限公司','五号租赁 Y037，资产号 YZS20513 至 20576。这里有 64 行，但这组编号与 0025 订单 4 的推测无直接关系。',['401-name','401-1','406','407','402-1']);
 node('n64',2,4,'整单 64 台？','33 万/月？','64 台与月租 33 万元的假设','D206 九格拟合中 64 排首位。假设质押额等于全单服务费，12.672 亿元除以 60 个月和 64 台，得每台每月 33 万元。D207 的月价拟合受字体影响。',['206-clause','term','203-1','207-price']);
 function fact(a,b,label,title,note,refs){edge(a,b,label,'trade',title,note,refs);}
 fact('buyer','py','担保','东莞与浦银的两笔担保','临 2026-110 第 6 页把东莞的浦银担保与二号的芯鑫担保列在不同记录中。',['q6','q7','130-1']);
 fact('f5','ord2','明列','同段出现合同与订单号','D112 和 D129 先后列明 A 公司、0005 和采购订单 2。',['anchor','129-1']);
 fact('ord2','xin','质押','A 公司订单 2 的回款用于芯鑫融资','对照 D129 与 D401 的 Y037 主合同号，再对照 D112 和 D303 的四个早期主合同号。',['129-1','401-1','112-1','303-1']);
 fact('xin','two','承租','二号租赁与内部应收款','按编号查二号首尾清单，按 Y037 查 M-07。二号另为五号的租赁提供质押。',['q6','q7','318','345','316-1']);
 fact('xin','five','承租','五号承租 Y037','对照 D401 的承租人、租赁财产价值和 D402 的 M-08。',['401-name','401-1','402-1']);
 fact('two','five','共押','分别出质，同指 Y037','两家公司对东莞有不同的内部服务合同，分别以 M-07 和 M-08 提供质押。这里不表示互相持股。',['316-1','402-1','129-1']);
 fact('py','same','全段','浦银的 528 行都能找到同号','浦银六批覆盖 YZS20001 至 20528。D174 的 PX 采购号只适用于该清单所列的相应行。',['148-1','174-2','174-7','318','406']);
 fact('xin','same','同号','芯鑫有 48 个编号未在浦银出现','二号止于 20512，五号接至 20576。浦银止于 20528，后面 48 个编号仅在芯鑫出现。',['345','406','407','174-7']);
 fact('f25','o4','附件 4','从 0025 追至采购订单 4','D205 下游栏的合同号和续页 D206 合读，核对补充协议（伍）。',['lot205','customer','206-clause','term']);
 fact('o4','js32','清单','可点数的 32 台','D206 写明回租范围，末行资产号 YZS30032，合计 32 台。',['lot205','206-clause','206-end']);
 edge('js32','n64','拟合','guess','32 台可能只是整单的一部分','对 990 个整数模拟，64 的误差最低。月租另测五种设置，三种偏向 33，另两种偏向 57。仍缺完整订单或验收单。',['206-clause','206-end','term','207-price']);
 nodes.same.refs.unshift('book','stamp3','stamp2');
 nodes.same.note+=' 首 112 行批均相同，登记仅差一天。后 416 行批均不同，按编号切分共 13 段。';
 node('idc',0,5,'庆阳秦阳','IDC 托管','三份已签 IDC 合同','母公司、二号和五号分别签约，上限为 2 亿元、3,960 万元、500 万元。新拟签的 7 亿元另列。',['idc']);
 node('seal',1,5,'母公司章名','清单局部','设备清单上的母公司章名','二号、五号附件见云智算科技字样，浦银清单另有固定资产台账声明。章名不能确认实物同一或产权，未验印。',['stamp2','stamp3','book']);
 fact('two','idc','托管','二号与庆阳秦阳','已签 IDC 合同上限 3,960 万元。未披露逐台序列号。',['idc','318']);
 fact('five','idc','托管','五号与庆阳秦阳','已签 IDC 合同上限 500 万元。两份上限之比 7.92 接近行数之比 8，不能据此反推台数。',['idc','406']);
 fact('five','seal','章名','五号附件上的章名','D406 的“云智算科技”字样也见于二号 D345，和浦银台账声明可对读。',['stamp2','stamp3','book']);
 const joint=edges.find(e=>e.id==='two-five');
 joint.refs.push('stamp3','stamp2');joint.note+=' 两份清单还出现母公司章名。';
 edge('py','f25','分单？','guess','0025 订单 2、3 各 128 台？','浦银前三批 112＋72＋72＝256。平分需要把第二批拆成 16 和 56。63 种整批组合都凑不出 128，浦银也没有明列下游合同号。',['p1','p2','p3','mask','anchor']);
 root.querySelector('.r-inspect').insertAdjacentHTML('beforeend','<button data-trace="py">订单 2、3？</button><button data-trace="idc">IDC 合同</button>');
}
if(cooling){
 root.classList.add('finance','cooling');
 root.querySelector('#r-title').textContent='庆阳的液冷项目，能连到 0025 吗？';
 root.querySelector('.r-intro').textContent='上方是两份合同和一个已启动的项目，下方是两批设备。点实线核对原件，点虚线查看还缺什么证据。';
 const tabs=root.querySelectorAll('.f-nav a');
 tabs[0].removeAttribute('aria-current');tabs[2].setAttribute('aria-current','page');
 root.querySelector('.r-key').innerHTML='<span><i></i>原件记录</span><span><i class="r-dash"></i>待证关系或计算假设</span>';
 root.querySelector('.r-inspect').innerHTML='<span>追踪线索</span><button data-trace="seller">8,670 万元</button><button data-trace="site">120 kW</button><button data-trace="lease">融资租金</button><button data-trace="lot">庆阳 32 台</button><button data-trace="cards">卡数复算</button>';
 root.querySelector('.r-foot span').innerHTML='拟采购不代表已验收。两份合同尚未通过机柜号对应。<a href="cooling.html">阅读庆阳液冷专题 ↗</a>';
 for(const id of Object.keys(nodes))delete nodes[id];
 edges.length=0;
 const reply='https://pdf.dfcfw.com/pdf/H2_AN202609221829761563_1.pdf#page=';
 const deal=cn+'2026-12-19/1225735372.PDF#page=';
 for(const [file,label,url] of [
  ['project.png','问询回复 · 第 186 页',reply+'186'],
  ['capacity.png','问询回复 · 第 8 页',reply+'8'],
  ['offer.png','拟采购上限 · 第 5 页',deal+'5'],
  ['scope.png','自产与外协 · 第 6 页',deal+'6'],
  ['price.png','天健专项核查 · 第 105 页','https://pdf.dfcfw.com/pdf/H2_AN202609221829761575_1.pdf#page=105'],
  ['hgx.png','超微 HGX B300 · 第 4 页','https://www.supermicro.com/manuals/brochure/brochure_NVIDIA-Blackwell-Solutions.pdf#page=4'],
  ['idc.png','秦阳 IDC 公告 · 第 3 页',cn+'2026-06-25/1225385828.PDF#page=3'],
  ['rent.jpg','D026 · 租金与期限','index.html#D026'],
  ['pledge.jpg','D030 · 质押金额','index.html#D030'],
  ['order.jpg','D030 · 订单 1 续页','index.html#D030'],
  ['location.jpg','D202 · 回租地点','index.html#D202'],
  ['term.jpg','D203 · 60 个月服务费','index.html#D203']
 ]) documents['c'+file.split('.')[0]]={image:'assets/cooling/'+file,label,url};
 documents.cend=cite('finance/D206-end','D206 · 数量合计及编号末行','index.html#D206');
 const one=['syLease','syPledge','sy48','pay48'],four=['lot205','fourth','cend','cterm'],rent=['crent','cpledge','corder','sy48'];
 node('qh',0,0,'庆阳秦淮','采购方','庆阳秦淮数据科技有限公司','拟采购液冷设备及配套服务。公告没有列出对应机柜或算力客户。',['coffer','cscope']);
 node('seller',1,0,'东阳光液冷','拟供货方','广东东阳光液冷科技有限公司','三份合同合计上限 4.46 亿元。庆阳一份上限 8,670 万元，涵盖设备和配套服务。',['coffer','cscope']);
 node('cdu',2,0,'2 MW CDU','产品能力','有产品，庆阳用的是哪一款？','供应商披露 2 MW 产品，采购公告未明确站点选型、数量和备用比例。',['ccapacity','cscope']);
 node('site',0,1,'庆阳液冷','120 kW 以上','项目启动到哪一步？','问询回复把 32 kW 风冷写为已部署，120 kW 以上液冷写为已启动。尚缺验收文件。',['cproject']);
 node('qy',1,1,'庆阳秦阳','机柜包电','庆阳秦阳信息科技有限公司','为东莞云智算提供机房服务。合同未披露 0025 所在楼栋或机柜。',['cidc']);
 node('buyer',2,1,'东莞云智算','承租方','东莞东阳光云智算科技有限公司','向秦阳采购 IDC 服务，同时在回租清单中列出 0025。两份文件缺少相同的机柜编号。',['cidc','lot205']);
 node('hgx',0,2,'HGX B300','配置示例','八台八卡服务器也能组成液冷柜','超微公开方案每柜 64 张卡，支持 800G。这里只用它检验识别方法，未发现这款机器的交付记录。',['chgx']);
 node('f25',1,2,'0025','液冷采购','HT-20260601-0025','苏银的质押文件列出订单 1，基石的回租清单续页指向订单 4。',['cpledge','corder',...four]);
 node('o4',2,2,'订单 4','12.672 亿','应收款覆盖 60 个月','整单月费折合 2,112 万元。回租部分是否覆盖整单仍不清楚。',four);
 node('price',0,3,'历史包电价','约 879 元','秦淮跨项目均价','2024 年每千瓦每月 890.41 元，按后续两期变动率折至约 879.05 元，不含税。未取得庆阳单价。',['cprice']);
 node('o1',1,3,'订单 1','128 个号','两个批次分别有 77、51 个编号','两组每个号均对应 1,020 万元应收。按 60 个月折算，每月 17 万元。',one);
 node('lot',2,3,'庆阳 32 台','基石回租','32 台能从清单逐号核对','编号为 YZS30001 至 30032。64 台来自拟合，128 台来自同价检验。',['clocation',...four]);
 node('cost',0,4,'整柜测算','120 kW','如果按 120 kW 足额计费','参考价下月费 10.55 万元。只有核实当地单价、计费方式和承担方，才能算出实际支出。',['cprice','cidc','cproject']);
 node('lease',1,4,'苏银 0748','七年租金','每号月均融资租金约 11.43 万元','按租金总额 489,671,840 元、84 个月和 51 个号分摊。若月收 17 万元，剩余约 5.57 万元。',rent);
 node('cards',2,4,'卡数推算','非验收数','每号八卡能推到多少张？','128 与 32 两批按八卡折合 1,280 张。订单 4 若有 64 台，则两批合计 1,536 张。两种台数互斥。',[...one,...four,'chgx']);
 edge('qh','seller','拟采购','record','拟采购上限 8,670 万元','买方为庆阳秦淮，产品和服务以正式合同为准。',['coffer','cscope']);
 edge('seller','cdu','产品','record','产品线包括 2 MW CDU','问询回复给出产品能力，合同履约安排给出拟自产范围。',['ccapacity','cscope']);
 edge('qh','site','同项目？','guess','项目和拟供货范围是否一致？','一份资料写庆阳项目，另一份写庆阳买方。尚未找到共同工程编号。',['coffer','cproject']);
 edge('site','qy','同址？','guess','秦阳的托管在这个液冷项目吗？','缺少相同的楼栋、模组和柜号。',['cproject','cidc']);
 edge('qy','buyer','包电','record','秦阳提供 IDC 服务','6 月公告给出包电月结方式，预计 12 个月合计不超过 2 亿元。',['cidc']);
 edge('buyer','f25','合同号','trade','清单写明东莞云智算与 0025','租赁物清单的下游栏保留了合同号。',['lot205','corder']);
 edge('site','hgx','可选？','guess','高密度液冷无法单独识别 NVL72','超微八卡机也可采用液冷。没有证据指向该站点采用此型号。',['chgx','cproject']);
 edge('f25','o1','订单 1','trade','苏银的质押写明订单 1','前页合同号以 HT- 起头，续页能读到 0025 和订单 1。',['cpledge','corder','pay48']);
 edge('f25','o4','订单 4','trade','基石回租清单指向订单 4','核对清单下游栏、续页和应收款的期限。',four);
 edge('o4','lot','回租','trade','32 台列在庆阳回租清单','清单写明城市和设备编号，订单 4 的全部设备数量仍未知。',['clocation',...four]);
 edge('o1','lease','51 个号','trade','0748 是订单 1 的一部分','核对 0748 的租赁与质押，YZS10078 至 10128 共 51 个。',rent);
 edge('price','cost','试算','guess','历史价是否适用于庆阳？','按每号 120 kW 足额计费，每月 120 × 879.05 约为 105,486 元。该价格未在庆阳合同中披露。',['cprice','cidc']);
 edge('cost','lease','够吗？','guess','独占一整柜，每月还差约 4.98 万元','按假设收入扣平均融资租金和历史价托管费。七年融资、五年服务，不能据此计算利润或彻底排除 NVL72。',['crent','cpledge','sy48','cprice']);
 edge('o1','cards','× 8？','guess','128 个号按八卡折合 1,024 张','只有每号对应一台八卡机才成立。若每号是一整柜 NVL72，则为 9,216 张。',[...one,'chgx']);
 edge('lot','cards','× 8？','guess','已登记 32 台按八卡折合 256 张','若每台均是一套 NVL72，改为 2,304 张。仍需配置单。',[...four,'chgx']);
}
const hypothesis=cooling?'cards':finance?'n64':'estimate';
const mk=(tag,cls,txt)=>{
 const el=document.createElement(tag);el.className=cls||'';
 if(txt)el.textContent=txt;
 return el;
};
function button(cls,title,fn){
 const el=mk('button',cls);el.type='button';el.setAttribute('aria-label',title);el.onclick=fn;
 return el;
}
function svgEl(tag,attrs){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,val] of Object.entries(attrs))el.setAttribute(key,val);
 return el;
}
function link(text,url,cls){
 const a=mk('a',cls,text);a.href=url;return a;
}
const allItems=[...Object.values(nodes),...edges];
// Extend the highlight to the relevant financing records without changing line styles.
const batchPath=['b-f25','f25-ys','ys-units','units-estimate','advance-b'];
const traces={a:['a-f5','f5-ys','f5-kh'],b:[...batchPath,'f25-px'],estimate:batchPath,'units-estimate':batchPath};
if(finance)Object.assign(traces,{
 a:['a-f5','f5-ord2','ord2-xin'], b:['b-f25','f25-o4','o4-js32'],
 xin:['f5-ord2','ord2-xin','xin-two','xin-five','two-five'],same:['py-same','xin-same','xin-two','xin-five'],
 n64:['f25-o4','o4-js32','js32-n64']
});
if(cooling)Object.assign(traces,{
 seller:['qh-seller','seller-cdu'],site:['qh-site','site-qy','qy-buyer'],
 lease:['f25-o1','o1-lease','price-cost','cost-lease'],lot:['f25-o4','o4-lot'],
 cards:['f25-o1','f25-o4','o4-lot','o1-cards','lot-cards']
});
const readings={
 'xin-chain':['核对三份质押','ord2','f5','f5-ord2','ord2-xin','xin','xin-two','xin-five','two-five','two','five'],
 overlap:['查 528 个同号','same','py','buyer-py','py-same','xin-same','xin','two','five'],
 'b-evidence':['核对 0025 与 B','advance','advance-b','b','b-buyer','b-f25','f25'],
 expanded:['查看全部拟合排名','mihoyo','mihoyo-a','mihoyo-b'],
 scale8192:['复算批数与卡数','units','ys-units','estimate','units-estimate'],
 'order4-test':['复算订单 4 台数','o4','f25-o4','o4-js32','js32','n64','js32-n64','f25','px','f25-px']
};
const join=(e,id)=>e.a===id||e.b===id;
let selected=nodes.buyer;
const shortName=n=>['int','pharma','inventor','rep'].includes(n.id)?n.label+' · '+n.sub:n.label;
function evidence(item) {
 const label=({record:'公告及产品披露',guess:'推测 · 待核实',address:'目录记录 · 同址',role:'公开文件 · 任职',stake:'持股记录',patent:'专利申请 · 署名',order:'上市公司公告',trade:'登记文件 · 采购与应收',match:'登记原文 · 同列代称'})[item.type]||'节点资料';
 details.replaceChildren(mk('div','r-tag',label),mk('h3','',item.title),mk('p','',item.note));
 const choices=mk('div','r-choices');
 const related=item.a?[nodes[item.a],nodes[item.b]]:edges.filter(e=>join(e,item.id)&&!(noGuesses.checked&&e.type==='guess'));
 for(const opt of related){
  const next=button('r-related',opt.title,()=>select(opt));
  next.textContent=opt.a?(opt.type==='order'?opt.label+' 公告':opt.label)+' · '+shortName(nodes[opt.a===item.id?opt.b:opt.a]):shortName(opt);
  choices.append(next);
 }
 details.append(choices);
 if(cooling){
  const section=['o1','lease','price','cost','o1-lease','price-cost','cost-lease','f25-o1'].includes(item.id)?'rent':item.id.includes('cards')?'cards':['lot','o4','o4-lot','f25-o4'].includes(item.id)?'four':item.id.includes('hgx')?'rack':['buyer','qy','site','site-qy','qy-buyer','buyer-f25','f25'].includes(item.id)?'site':'plant';
  details.append(link('阅读专题与计算过程 ↗','cooling.html#'+section,'r-read'));
 }else if(['buyer','f25','idc','js32','n64','units','estimate','o4'].includes(item.id))details.append(link('查看庆阳液冷图 ↗','ys.html?view=cooling#relations','r-read'));
 if(!compact&&['buyer','a','b','f5','f25','estimate','px','f25-px'].includes(item.id))details.append(link('查看订单与融资图 ↗','ys.html?view=finance#relations','r-read'));
 for(const [anchor,[text,...ids]] of Object.entries(readings)){
  if(ids.includes(item.id))details.append(link(text+' ↗','index.html#'+anchor,'r-read'));
 }
 if(finance){
  const orders=['py','f25','py-f25'].includes(item.id);
  const locations=['seal','idc','two-idc','five-idc','five-seal','two','five','two-five'].includes(item.id);
  details.append(link(orders?'核对两单各 128 台的假设 ↗':locations?'核对章名与托管合同 ↗':'查 13 段编号对照 ↗','review.html#'+(orders?'orders':locations?'pair':'ranges'),'r-read'));
 }
 const sources=mk('div','r-docs');
 function directory(){
  if(!item.where.length)return;
  const box=mk('div','r-directory');
  box.append(mk('b','','注册办事处 · 目录摘录'),mk('p','','香港九龙尖沙咀东么地道 67 号半岛中心 10 楼 1014 室'));
  item.where.forEach(key=>{
   const [id,path]=directories[key];
   box.append(link(nodes[key].label+' · '+id+' ↗','https://www.86hc.com/'+path));
  });
  box.append(mk('small','','第三方目录按简体转录，可点登记号核查。原站可能要求验证，未调取付费申报表。'));
  sources.append(box);
 }
 if(item.type==='address'||item.id==='room')directory();
 for(const key of item.refs){
  const doc=documents[key];
  const fig=mk('figure','proof'),a=link('',doc.image,'zoom'),img=mk('img');
  img.src=doc.image;img.alt=doc.label;
  a.setAttribute('aria-label','放大查看 '+doc.label);a.append(img);
  const cap=mk('figcaption');cap.append(link(doc.label+' ↗',doc.url));
  fig.append(a,cap);sources.append(fig);
 }
 if(item.type!=='address'&&item.id!=='room')directory();
 details.append(sources);
 details.scrollTop=0;
}
function update(){
 const order=selected.type==='order'?selected.a:selected.id;
 const trace=(noGuesses.checked&&order==='b')?[]:(traces[order]||[]);
 const ids=selected.a?[selected.a,selected.b]:[selected.id];
 for(const e of edges){
  const off=noGuesses.checked&&e.type==='guess';
  e.button.hidden=off;
  e.line.style.display=off?'none':'';
  const active=!off&&(selected===e||(!selected.a&&join(e,selected.id))||trace.includes(e.id));
  e.line.classList.toggle('linked',active);
  e.button.classList.toggle('linked',active);
  if(active)ids.push(e.a,e.b);
 }
 for(const it of allItems){
  it.button.setAttribute('aria-pressed',String(it===selected));
  if(!it.a)it.button.classList.toggle('linked',ids.includes(it.id));
 }
 if(!compact)nodes.mihoyo.button.lastChild.textContent=noGuesses.checked?'专利申请人':'客户候选';
 nodes[hypothesis].button.hidden=noGuesses.checked;
 if(cooling){
  nodes.cost.button.hidden=noGuesses.checked;
  root.querySelector('#r-pick option[value="cost"]').disabled=noGuesses.checked;
 }
 root.querySelector('[data-trace='+hypothesis+']').hidden=noGuesses.checked;
 root.querySelector('#r-pick option[value="'+hypothesis+'"]').disabled=noGuesses.checked;
 evidence(selected);
}
function select(item){
 selected=item;update();
 if(small.matches&&!sheet.open)sheet.showModal();
 else if(!small.matches){
  const rect=item.button.getBoundingClientRect();
  if(rect.top<12||rect.bottom>innerHeight-12)item.button.scrollIntoView({block:'center'});
 }
}
for(const n of Object.values(nodes)){
 const btn=button('r-node',n.title,()=>select(n));
 btn.dataset.node=n.id;btn.title=n.title;
 btn.append(mk('strong','',n.label),mk('span','',n.sub));
 map.append(btn);n.button=btn;
}
for(const e of edges){
 const btn=button('r-edge '+e.type,e.title,()=>select(e));
 btn.dataset.edge=e.id;btn.title=e.title;
 btn.textContent=e.label;map.append(btn);
 const g=svgEl('g',{class:e.type}),hit=svgEl('path',{class:'r-hit'}),line=svgEl('path',{class:'r-line'});
 if(e.type==='stake')line.setAttribute('marker-end','url(#r-arrow)');
 if(e.id==='buyer-sh')g.append(svgEl('path',{class:'r-halo'}));
 g.append(hit,line);svg.append(g);
 g.onclick=()=>select(e);
 g.onmouseenter=()=>btn.classList.add('hover');
 g.onmouseleave=()=>btn.classList.remove('hover');
 e.line=g;e.button=btn;
}
function place(el,x,y){
 el.style.left=x+'px';el.style.top=y+'px';
}
function arrange(){
 const w=map.clientWidth,h=map.clientHeight;
 if(!w)return;
 const bw=nodes.buyer.button.offsetWidth,bh=nodes.buyer.button.offsetHeight;
 const left=bw/2+(w<480?6:20),right=compact?w-left:w-bw/2-(w<480?26:39),top=bh/2+(compact&&w<450?29:20);
 for(const n of Object.values(nodes)){
  n.cx=[left,(left+right)/2,right][n.x];n.cy=top+(h-2*top)*n.y/(cooling?4:finance?5:10);
  place(n.button,n.cx,n.cy);
 }
 for(const e of edges){
  const a=nodes[e.a],b=nodes[e.b],dx=Math.sign(b.cx-a.cx),dy=Math.sign(b.cy-a.cy);
  const tip=e.type==='stake'?4:0;
  let x=(a.cx+b.cx)/2,y=(a.cy+b.cy)/2,d;
  if(e.id==='buyer-sh'){
   // Bridge over the B hypothesis without joining the two paths.
   const rail=w-(w<480?11:16),cross=right+bw*.24;
   d='M '+(a.cx+bw/2)+' '+a.cy+(noGuesses.checked?'':' H '+(cross-7)+' q 7 -13 14 0')+' H '+(rail-7)+' q 7 0 7 -7 V '+(b.cy+7)+' q 0 -7 -7 -7 H '+(b.cx+bw/2+tip);
   x=rail;y=b.cy+(a.cy-b.cy)*.34;
  }else if(dy===0){
   d='M '+(a.cx+dx*bw/2)+' '+y+' H '+(b.cx-dx*(bw/2+tip));
   if(cooling&&w<450)y+=(e.id==='f25-o4'?1:-1)*(bh/2+12);
   else if(!compact||w>=450)y-=17;
   else if(e.type==='order')y-=43;
  }else if(dx===0){
   if(!compact&&e.id==='b-f25')y+=(b.cy-a.cy)*.23;
   if(!compact&&(e.id==='a-f5'||e.id==='b-f25'))x+=e.id==='a-f5'?-bw*.24:bw*.24;
   d='M '+x+' '+(a.cy+dy*bh/2)+' V '+(b.cy-dy*(bh/2+tip));
  }else{
   const start=a.cx+dx*bw*.27,end=b.cx-dx*bw*.27;
   x=(start+end)/2;
   d='M '+start+' '+(a.cy+dy*bh/2)+' V '+(y-8*dy)+' q 0 '+(8*dy)+' '+(8*dx)+' '+(8*dy)+' H '+(end-8*dx)+' q '+(8*dx)+' 0 '+(8*dx)+' '+(8*dy)+' V '+(b.cy-dy*bh/2);
  }
  place(e.button,x,y);
  for(const path of e.line.children)path.setAttribute('d',d);
 }
}
function mount(){
 if(sheet.open)sheet.close();
 (small.matches?sheet:panel).append(details);
 arrange();
}
small.addEventListener('change',mount);
sheet.onclick=e=>{if(e.target===sheet)sheet.close()};
noGuesses.onchange=()=>{
 if(noGuesses.checked&&(selected.type==='guess'||selected===nodes[hypothesis]||(cooling&&selected===nodes.cost)))selected=nodes.buyer;
 arrange();update();
};
root.querySelector('#r-pick').onchange=e=>{
 const item=nodes[e.target.value];
 if(item){item.button.scrollIntoView({block:'center'});select(item);}
 e.target.value='';
};
for(const n of Object.values(nodes))root.querySelector('#r-pick').add(new Option(n.title,n.id));
for(const btn of root.querySelectorAll('[data-trace]')){
 btn.onclick=()=>{
  const item=nodes[btn.dataset.trace];
  if(item===nodes[hypothesis]&&noGuesses.checked){noGuesses.checked=false;arrange();}
  select(item);
  if(!small.matches)item.button.scrollIntoView({block:'center'});
 };
}
root.querySelector('.r-start').onclick=()=>select(selected);
mount();update();
new ResizeObserver(arrange).observe(map);
})();
