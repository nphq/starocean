<script setup>
import { computed, onBeforeUnmount, onMounted } from 'vue'
import StatusTag from '../components/StatusTag.vue'
import { toast } from '../toast'
import {
  DOC_STATUSES,
  DOC_TABS,
  closeDrawer,
  docAmount,
  docBook,
  docKindLabel,
  money,
  resetDocs,
  setDocTab,
  toggleDoc,
} from '../store'

const rows = computed(() => {
  const keyword = docBook.keyword.trim()
  return docBook.list.filter((row) => {
    if (row.kind !== docBook.tab) return false
    if (docBook.status !== '全部' && row.status !== docBook.status) return false
    if (!keyword) return true
    return row.no.includes(keyword) || row.partner.includes(keyword) || row.owner.includes(keyword)
  })
})

const current = computed(() => docBook.list.find((row) => row.id === docBook.selectedId) || null)

const listTotal = computed(() => rows.value.reduce((sum, row) => sum + docAmount(row), 0))

const actions = computed(() => {
  const row = current.value
  if (!row) return []
  if (row.kind === 'purchase') {
    return [
      { label: '保存草稿', status: '草稿' },
      { label: '审核', status: '已审核', primary: true },
      { label: '入库', status: '已入库' },
      { label: '驳回', status: '草稿' },
    ]
  }
  if (row.kind === 'sales') {
    return [
      { label: '保存草稿', status: '草稿' },
      { label: '审核', status: '已审核', primary: true },
      { label: '出库', status: '已出库' },
      { label: '驳回', status: '草稿' },
    ]
  }
  return [
    { label: '保存草稿', status: '草稿' },
    { label: '审核', status: '已审核', primary: true },
    { label: '确认退货', status: '已退货' },
    { label: '驳回', status: '草稿' },
  ]
})

function count(kind) {
  return docBook.list.filter((row) => row.kind === kind).length
}

function run(action) {
  if (!current.value) return
  current.value.status = action.status
  toast(`「${current.value.no}」${action.label}：状态 ${action.status}（仅前端）`)
}

function reset() {
  resetDocs()
  toast('已恢复单据示例')
}

function onKey(event) {
  if (event.key === 'Escape') closeDrawer()
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <section class="page">
    <header class="page-head">
      <div>
        <h1>单据流</h1>
        <p class="sub">采购、销售与退货。点一行打开明细，再点同一行可收起。</p>
      </div>
    </header>

    <div class="tabs" role="tablist">
      <button
        v-for="tab in DOC_TABS"
        :key="tab.id"
        type="button"
        role="tab"
        :class="{ on: docBook.tab === tab.id }"
        :aria-selected="docBook.tab === tab.id"
        @click="setDocTab(tab.id)"
      >
        {{ tab.label }}<em>{{ count(tab.id) }}</em>
      </button>
    </div>

    <div class="toolbar">
      <label class="search">
        <span>过滤</span>
        <input v-model="docBook.keyword" placeholder="单号 / 往来单位 / 业务员" />
      </label>
      <div class="chips" role="group" aria-label="状态过滤">
        <button
          v-for="status in DOC_STATUSES"
          :key="status"
          type="button"
          :class="{ on: docBook.status === status }"
          @click="docBook.status = status"
        >
          {{ status }}
        </button>
      </div>
      <span class="grow"></span>
      <button class="btn ghost" type="button" @click="reset">恢复示例</button>
    </div>

    <div class="table-wrap panel">
      <table class="data">
        <thead>
          <tr>
            <th style="width: 140px">单号</th>
            <th style="width: 110px">日期</th>
            <th>往来单位</th>
            <th style="width: 130px">金额</th>
            <th style="width: 90px">业务员</th>
            <th style="width: 100px">状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="rows.length === 0">
            <td class="empty" colspan="6">当前页签下没有匹配的示例单据</td>
          </tr>
          <tr
            v-for="row in rows"
            :key="row.id"
            class="pick"
            :class="{ active: docBook.selectedId === row.id && docBook.drawerOpen }"
            @click="toggleDoc(row.id)"
          >
            <td class="mono">{{ row.no }}</td>
            <td>{{ row.date }}</td>
            <td>{{ row.partner }}</td>
            <td class="num">{{ money(docAmount(row)) }}</td>
            <td>{{ row.owner }}</td>
            <td><StatusTag :text="row.status" /></td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="foot">
            <td colspan="3">合计 {{ rows.length }} 笔</td>
            <td class="num">{{ money(listTotal) }}</td>
            <td colspan="2"></td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div v-if="docBook.drawerOpen && current" class="mask" @click.self="closeDrawer">
      <aside class="drawer" role="dialog" aria-modal="true" :aria-label="current.no">
        <div class="drawer-head">
          <div>
            <strong>{{ current.no }}</strong>
            <div class="sub">{{ docKindLabel(current.kind) }} · {{ current.partner }}</div>
          </div>
          <span class="grow"></span>
          <StatusTag :text="current.status" />
          <button class="btn ghost" type="button" @click="closeDrawer">关闭</button>
        </div>
        <div class="drawer-body">
          <div class="kv">
            <b>日期</b><span>{{ current.date }}</span>
            <b>往来单位</b><span>{{ current.partner }}</span>
            <b>业务员</b><span>{{ current.owner }}</span>
            <b>仓库</b><span>{{ current.warehouse }}</span>
            <div class="remark">{{ current.remark }}</div>
          </div>
          <table class="data">
            <thead>
              <tr>
                <th>商品编码</th>
                <th>商品名称</th>
                <th>规格</th>
                <th>数量</th>
                <th>单价</th>
                <th>金额</th>
                <th>仓库</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(line, index) in current.lines" :key="index">
                <td class="mono">{{ line.sku }}</td>
                <td>{{ line.name }}</td>
                <td>{{ line.spec }}</td>
                <td class="num">{{ line.qty }}</td>
                <td class="num">{{ money(line.price) }}</td>
                <td class="num">{{ money(line.qty * line.price) }}</td>
                <td>{{ line.warehouse }}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr class="foot">
                <td colspan="5">合计</td>
                <td class="num">{{ money(docAmount(current)) }}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="drawer-foot">
          <button
            v-for="action in actions"
            :key="action.label"
            class="btn"
            :class="{ primary: action.primary, danger: action.label === '驳回' }"
            type="button"
            @click="run(action)"
          >
            {{ action.label }}
          </button>
        </div>
      </aside>
    </div>
  </section>
</template>
