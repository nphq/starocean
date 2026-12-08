import { reactive } from 'vue'

/** 页面内示例。不请求网络，也不表达过账、审核或权限的真实规则。 */

export const SCOPES = [
  { id: 1, name: '全部', hint: '可见这份示例里的全部行' },
  { id: 2, name: '本组织', hint: '只留下与当前身份同一组织的行' },
  { id: 3, name: '本部门及下级', hint: '当前部门，以及它的下级部门' },
  { id: 4, name: '本部门', hint: '只留下当前身份所在部门' },
  { id: 5, name: '仅本人', hint: '只留下经办人等于当前身份的行' },
]

export const ACCOUNTS = [
  { code: '1001', name: '库存现金' },
  { code: '1002', name: '银行存款' },
  { code: '1122', name: '应收账款' },
  { code: '1405', name: '库存商品' },
  { code: '2202', name: '应付账款' },
  { code: '222101', name: '应交税费-应交增值税-销项税额' },
  { code: '222102', name: '应交税费-应交增值税-进项税额' },
  { code: '6001', name: '主营业务收入' },
  { code: '6401', name: '主营业务成本' },
  { code: '6602', name: '管理费用' },
]

export const BUTTON_DEFS = [
  { group: '凭证操作', key: 'voucherSave', label: '保存草稿' },
  { group: '凭证操作', key: 'voucherSubmit', label: '提交' },
  { group: '凭证操作', key: 'voucherReview', label: '审核' },
  { group: '凭证操作', key: 'voucherPost', label: '过账' },
  { group: '凭证操作', key: 'voucherReverse', label: '红冲' },
  { group: '单据操作', key: 'docView', label: '查看' },
  { group: '单据操作', key: 'docCreate', label: '新建' },
  { group: '单据操作', key: 'docAudit', label: '审核' },
  { group: '单据操作', key: 'docShip', label: '出库/入库' },
  { group: '单据操作', key: 'docReturn', label: '退货' },
]

const DEPT_PARENT = {
  总经办: null,
  财务部: null,
  销售中心: null,
  销售一部: '销售中心',
  销售二部: '销售中心',
  仓储部: null,
  华东财务: null,
}

const VOUCHER_STATUS = {
  draft: '草稿',
  submit: '待审核',
  review: '已审核',
  post: '已过账',
  reverse: '已红冲',
}

const VOUCHER_ACTION = {
  draft: '已保存草稿',
  submit: '已提交',
  review: '已审核',
  post: '已过账',
  reverse: '已红冲',
}

function line(summary, code, name, debit, credit, aux) {
  return { summary, code, name, debit, credit, aux }
}

function voucherSeed() {
  return [
    {
      id: 'v42',
      no: '记-2026-12-0042',
      date: '2026-12-08',
      attachments: 3,
      summary: '确认海岚贸易销售收入并结转成本',
      status: '草稿',
      preparer: '林晓海',
      reviewer: '',
      poster: '',
      lastAction: '尚未操作',
      lines: [
        line('确认海岚贸易销售收入并结转成本', '1122', '应收账款', '113000.00', '', '客户/海岚贸易'),
        line('确认海岚贸易销售收入并结转成本', '6001', '主营业务收入', '', '100000.00', '部门/销售一部'),
        line('确认海岚贸易销售收入并结转成本', '222101', '应交税费-应交增值税-销项税额', '', '13000.00', ''),
        line('结转海岚贸易销售成本', '6401', '主营业务成本', '62000.00', '', '仓库/主仓'),
        line('结转海岚贸易销售成本', '1405', '库存商品', '', '62000.00', '仓库/主仓'),
      ],
    },
    {
      id: 'v38',
      no: '记-2026-12-0038',
      date: '2026-12-08',
      attachments: 2,
      summary: '苏州纬衡材料采购入库',
      status: '已审核',
      preparer: '林晓海',
      reviewer: '周衡',
      poster: '',
      lastAction: '示例：已审核',
      lines: [
        line('苏州纬衡材料采购入库', '1405', '库存商品', '14000.00', '', '仓库/主仓'),
        line('苏州纬衡材料进项税额', '222102', '应交税费-应交增值税-进项税额', '1820.00', '', ''),
        line('苏州纬衡材料应付货款', '2202', '应付账款', '', '15820.00', '供应商/苏州纬衡材料'),
      ],
    },
    {
      id: 'v31',
      no: '记-2026-12-0031',
      date: '2026-12-04',
      attachments: 1,
      summary: '支付办公运费',
      status: '待审核',
      preparer: '林晓海',
      reviewer: '',
      poster: '',
      lastAction: '示例：待审核',
      lines: [
        line('支付办公运费', '6602', '管理费用', '860.00', '', '部门/总经办'),
        line('支付办公运费', '1001', '库存现金', '', '860.00', ''),
      ],
    },
    {
      id: 'v22',
      no: '记-2026-12-0022',
      date: '2026-12-02',
      attachments: 1,
      summary: '支付12月物业费',
      status: '已过账',
      preparer: '林晓海',
      reviewer: '周衡',
      poster: '周衡',
      lastAction: '示例：已过账',
      lines: [
        line('支付12月物业费', '6602', '管理费用', '2400.00', '', '部门/总经办'),
        line('支付12月物业费', '1002', '银行存款', '', '2400.00', '账户/基本户'),
      ],
    },
    {
      id: 'v17',
      no: '记-2026-12-0017',
      date: '2026-12-01',
      attachments: 1,
      summary: '收回北辰零售货款（示例红冲）',
      status: '已红冲',
      preparer: '林晓海',
      reviewer: '周衡',
      poster: '周衡',
      lastAction: '示例：已红冲',
      lines: [
        line('收回北辰零售货款', '1002', '银行存款', '8000.00', '', '账户/基本户'),
        line('收回北辰零售货款', '1122', '应收账款', '', '8000.00', '客户/北辰零售'),
      ],
    },
  ]
}

function doc(kind, id, no, date, partner, owner, warehouse, status, remark, lines) {
  return { kind, id, no, date, partner, owner, warehouse, status, remark, lines }
}

function item(sku, name, spec, qty, price, warehouse) {
  return { sku, name, spec, qty, price, warehouse }
}

function docSeed() {
  return [
    doc('purchase', 'po1', 'CG-2026-1201', '2026-12-01', '宁波澄海五金', '吴仓', '主仓', '已入库', '紧固件与色带到货，已入主仓。', [
      item('SP-1008', '不锈钢紧固件', 'M8 / 盒', 80, 280, '主仓'),
      item('SP-3302', '标签色带', '110mm / 卷', 40, 155, '主仓'),
    ]),
    doc('purchase', 'po2', 'CG-2026-1208', '2026-12-08', '苏州纬衡材料', '周衡', '主仓', '已审核', '电缆补货，等待入库。', [
      item('SP-1180', '铜芯电缆', '2.5mm² / 米', 186, 70, '主仓'),
      item('SP-0904', '工业手套', 'L / 打', 24, 100, '主仓'),
    ]),
    doc('purchase', 'po3', 'CG-2026-1211', '2026-12-11', '东莞启明包装', '吴仓', '包材仓', '草稿', '纸箱尚未确认交期。', [
      item('SP-2041', '瓦楞纸箱', '40×30×20 / 只', 400, 20.8, '包材仓'),
    ]),
    doc('purchase', 'po4', 'CG-2026-1119', '2026-11-19', '杭州青禾纸业', '周衡', '包材仓', '已入库', '上月纸箱尾单。', [
      item('SP-2041', '瓦楞纸箱', '50×40×30 / 只', 200, 32, '包材仓'),
    ]),
    doc('sales', 'so1', 'SO-2026-1188', '2026-12-06', '海岚贸易', '马川', '主仓', '已出库', '月结合同，货已发出。', [
      item('SP-1008', '不锈钢紧固件', 'M8 / 盒', 100, 860, '主仓'),
      item('SP-1180', '铜芯电缆', '2.5mm² / 米', 300, 90, '主仓'),
    ]),
    doc('sales', 'so2', 'SO-2026-1192', '2026-12-07', '北辰零售', '苏晚', '主仓', '已审核', '门店补货，尚未出库。', [
      item('SP-3302', '标签色带', '110mm / 卷', 80, 220, '主仓'),
      item('SP-0904', '工业手套', 'L / 打', 40, 177, '主仓'),
    ]),
    doc('sales', 'so3', 'SO-2026-1196', '2026-12-08', '云栖咖啡', '赵宁', '包材仓', '草稿', '客户还在确认箱规。', [
      item('SP-2041', '瓦楞纸箱', '40×30×20 / 只', 100, 98, '包材仓'),
    ]),
    doc('sales', 'so4', 'SO-2026-1170', '2026-11-28', '星澜商贸', '钱程', '主仓', '部分出库', '电缆已发，紧固件待发。', [
      item('SP-1008', '不锈钢紧固件', 'M8 / 盒', 40, 900, '主仓'),
      item('SP-1180', '铜芯电缆', '2.5mm² / 米', 200, 100, '主仓'),
    ]),
    doc('return', 'rt1', 'TH-2026-0041', '2026-12-05', '海岚贸易', '马川', '主仓', '已审核', '客户退回四盒紧固件。', [
      item('SP-1008', '不锈钢紧固件', 'M8 / 盒', 4, 800, '主仓'),
    ]),
    doc('return', 'rt2', 'TH-2026-0018', '2026-12-03', '苏州纬衡材料', '周衡', '主仓', '草稿', '来料短码，拟退供应商。', [
      item('SP-1180', '铜芯电缆', '2.5mm² / 米', 10, 86, '主仓'),
    ]),
    doc('return', 'rt3', 'TH-2026-0036', '2026-11-22', '云栖咖啡', '苏晚', '包材仓', '已退货', '箱规不符，已退回入库。', [
      item('SP-2041', '瓦楞纸箱', '40×30×20 / 只', 15, 100, '包材仓'),
    ]),
  ]
}

function buttons(partial) {
  return {
    voucherSave: false,
    voucherSubmit: false,
    voucherReview: false,
    voucherPost: false,
    voucherReverse: false,
    docView: false,
    docCreate: false,
    docAudit: false,
    docShip: false,
    docReturn: false,
    ...partial,
  }
}

function roleSeed() {
  return [
    {
      id: 'admin',
      name: '系统管理员',
      person: '陈星海',
      dept: '总经办',
      org: '星海贸易',
      scope: 1,
      note: '账套内示例全部可见',
      buttons: buttons({
        voucherSave: true,
        voucherSubmit: true,
        voucherReview: true,
        voucherPost: true,
        voucherReverse: true,
        docView: true,
        docCreate: true,
        docAudit: true,
        docShip: true,
        docReturn: true,
      }),
    },
    {
      id: 'cfo',
      name: '财务主管',
      person: '周衡',
      dept: '财务部',
      org: '星海贸易',
      scope: 2,
      note: '本组织的审核与过账',
      buttons: buttons({
        voucherSave: true,
        voucherSubmit: true,
        voucherReview: true,
        voucherPost: true,
        voucherReverse: true,
        docView: true,
        docAudit: true,
      }),
    },
    {
      id: 'gl',
      name: '会计',
      person: '林晓海',
      dept: '财务部',
      org: '星海贸易',
      scope: 4,
      note: '制单、提交，看本部门',
      buttons: buttons({
        voucherSave: true,
        voucherSubmit: true,
        docView: true,
      }),
    },
    {
      id: 'sm',
      name: '销售经理',
      person: '苏晚',
      dept: '销售中心',
      org: '星海贸易',
      scope: 3,
      note: '销售中心及销售一、二部',
      buttons: buttons({
        docView: true,
        docCreate: true,
        docAudit: true,
        docReturn: true,
      }),
    },
    {
      id: 'wh',
      name: '仓管员',
      person: '吴仓',
      dept: '仓储部',
      org: '星海贸易',
      scope: 4,
      note: '本部门出入库',
      buttons: buttons({
        docView: true,
        docShip: true,
      }),
    },
    {
      id: 'rep',
      name: '业务员',
      person: '马川',
      dept: '销售一部',
      org: '星海贸易',
      scope: 5,
      note: '只看自己经办的行',
      buttons: buttons({
        docView: true,
        docCreate: true,
        docReturn: true,
      }),
    },
  ]
}

function sampleSeed() {
  return [
    { no: 'XS-2401', type: '销售', partner: '海岚贸易', amount: 12800, owner: '陈星海', dept: '总经办', org: '星海贸易' },
    { no: 'CG-2402', type: '采购', partner: '宁波澄海五金', amount: 28600, owner: '周衡', dept: '财务部', org: '星海贸易' },
    { no: 'XS-2403', type: '销售', partner: '北辰零售', amount: 24680, owner: '林晓海', dept: '财务部', org: '星海贸易' },
    { no: 'XS-2404', type: '销售', partner: '云栖咖啡', amount: 9800, owner: '苏晚', dept: '销售中心', org: '星海贸易' },
    { no: 'XS-2405', type: '销售', partner: '星澜商贸', amount: 56000, owner: '马川', dept: '销售一部', org: '星海贸易' },
    { no: 'XS-2406', type: '销售', partner: '青禾纸业', amount: 6400, owner: '赵宁', dept: '销售一部', org: '星海贸易' },
    { no: 'XS-2407', type: '销售', partner: '远航机电', amount: 17320, owner: '钱程', dept: '销售二部', org: '星海贸易' },
    { no: 'CG-2408', type: '采购', partner: '东莞启明包装', amount: 8320, owner: '吴仓', dept: '仓储部', org: '星海贸易' },
    { no: 'XS-2409', type: '销售', partner: '金陵百货', amount: 41000, owner: '沈东', dept: '华东财务', org: '华东分公司' },
    { no: 'TH-2410', type: '退货', partner: '海岚贸易', amount: 3200, owner: '马川', dept: '销售一部', org: '星海贸易' },
    { no: 'CG-2411', type: '采购', partner: '苏州纬衡材料', amount: 15420, owner: '周衡', dept: '财务部', org: '星海贸易' },
    { no: 'XS-2412', type: '销售', partner: '里巷茶社', amount: 2100, owner: '苏晚', dept: '销售中心', org: '星海贸易' },
  ]
}

export const voucherBook = reactive({
  currentId: 'v42',
  list: voucherSeed(),
})

export const docBook = reactive({
  tab: 'purchase',
  keyword: '',
  status: '全部',
  selectedId: null,
  drawerOpen: false,
  list: docSeed(),
})

export const permBook = reactive({
  roleId: 'admin',
  roles: roleSeed(),
  rows: sampleSeed(),
})

export const DOC_TABS = [
  { id: 'purchase', label: '采购' },
  { id: 'sales', label: '销售' },
  { id: 'return', label: '退货(P1)' },
]

export const DOC_STATUSES = ['全部', '草稿', '已审核', '部分出库', '已出库', '已入库', '已退货']

export function scopeName(id) {
  return SCOPES.find((item) => item.id === id)?.name || ''
}

export function scopeHint(id) {
  return SCOPES.find((item) => item.id === id)?.hint || ''
}

export function blankLine(summary = '') {
  return { summary, code: '', name: '', debit: '', credit: '', aux: '' }
}

export function selectVoucher(id) {
  voucherBook.currentId = id
}

export function addLine(voucher) {
  voucher.lines.push(blankLine(voucher.summary))
}

export function removeLine(voucher, index) {
  if (index < 0 || index >= voucher.lines.length) return false
  voucher.lines.splice(index, 1)
  if (voucher.lines.length === 0) voucher.lines.push(blankLine(voucher.summary))
  return true
}

export function applyAccount(row) {
  const hit = ACCOUNTS.find((item) => item.code === String(row.code).trim())
  if (hit) row.name = hit.name
}

export function parseAmt(value) {
  if (value === null || value === undefined) return 0
  const text = String(value).replace(/,/g, '').trim()
  if (!text) return 0
  const number = Number(text)
  return Number.isFinite(number) ? number : 0
}

export function money(value) {
  return parseAmt(value).toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function lineTotals(lines) {
  const debit = lines.reduce((sum, row) => sum + parseAmt(row.debit), 0)
  const credit = lines.reduce((sum, row) => sum + parseAmt(row.credit), 0)
  return {
    debit,
    credit,
    diff: Math.round((debit - credit) * 100) / 100,
  }
}

export function onAmountInput(row, side, raw) {
  row[side] = raw
  const other = side === 'debit' ? 'credit' : 'debit'
  if (parseAmt(raw) !== 0) row[other] = ''
}

export function onAmountBlur(row, side) {
  const raw = String(row[side] ?? '').replace(/,/g, '').trim()
  if (!raw) {
    row[side] = ''
    return
  }
  const number = Number(raw)
  row[side] = Number.isFinite(number) ? number.toFixed(2) : ''
}

export function applyVoucherAction(voucher, action) {
  voucher.status = VOUCHER_STATUS[action]
  voucher.lastAction = `${VOUCHER_ACTION[action]}（仅前端状态）`
  if (action === 'review' && !voucher.reviewer) voucher.reviewer = '周衡'
  if ((action === 'post' || action === 'reverse') && !voucher.poster) voucher.poster = '周衡'
  return voucher.lastAction
}

export function resetVouchers() {
  const seed = voucherSeed()
  voucherBook.list.splice(0, voucherBook.list.length, ...seed)
  voucherBook.currentId = seed[0].id
}

export function docAmount(row) {
  return row.lines.reduce((sum, lineRow) => sum + lineRow.qty * lineRow.price, 0)
}

export function docKindLabel(kind) {
  if (kind === 'purchase') return '采购订单'
  if (kind === 'sales') return '销售订单'
  return '退货单'
}

export function closeDrawer() {
  docBook.drawerOpen = false
}

export function toggleDoc(id) {
  if (docBook.selectedId === id && docBook.drawerOpen) {
    docBook.selectedId = null
    docBook.drawerOpen = false
    return
  }
  docBook.selectedId = id
  docBook.drawerOpen = true
}

export function setDocTab(tab) {
  docBook.tab = tab
  docBook.selectedId = null
  docBook.drawerOpen = false
}

export function resetDocs() {
  docBook.list.splice(0, docBook.list.length, ...docSeed())
  docBook.tab = 'purchase'
  docBook.keyword = ''
  docBook.status = '全部'
  docBook.selectedId = null
  docBook.drawerOpen = false
}

export function currentRole() {
  return permBook.roles.find((item) => item.id === permBook.roleId) || permBook.roles[0]
}

export function selectRole(id) {
  permBook.roleId = id
}

function deptAndBelow(root) {
  const out = []
  const stack = [root]
  const seen = new Set()
  while (stack.length) {
    const current = stack.pop()
    if (!current || seen.has(current)) continue
    seen.add(current)
    out.push(current)
    for (const [name, parent] of Object.entries(DEPT_PARENT)) {
      if (parent === current) stack.push(name)
    }
  }
  return out
}

export function visibleSamples(role) {
  if (role.scope === 1) return permBook.rows.slice()
  if (role.scope === 2) return permBook.rows.filter((row) => row.org === role.org)
  if (role.scope === 3) {
    const allowed = new Set(deptAndBelow(role.dept))
    return permBook.rows.filter((row) => row.org === role.org && allowed.has(row.dept))
  }
  if (role.scope === 4) {
    return permBook.rows.filter((row) => row.org === role.org && row.dept === role.dept)
  }
  return permBook.rows.filter((row) => row.owner === role.person)
}

export function hitReason(row, role) {
  if (role.scope === 1) return '全部'
  if (role.scope === 2) return '同组织'
  if (role.scope === 3) return row.dept === role.dept ? '本部门' : '下级部门'
  if (role.scope === 4) return '本部门'
  return '本人'
}

export function resetPerms() {
  permBook.roles.splice(0, permBook.roles.length, ...roleSeed())
  permBook.rows.splice(0, permBook.rows.length, ...sampleSeed())
  permBook.roleId = 'admin'
}
