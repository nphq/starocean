<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import StatusTag from '../components/StatusTag.vue'
import {
  docAmount,
  docBook,
  money,
  permBook,
  scopeName,
  selectVoucher,
  voucherBook,
} from '../store'

const router = useRouter()

const draftVouchers = computed(() => voucherBook.list.filter((item) => item.status === '草稿').length)
const openDocs = computed(() => {
  return docBook.list.filter((item) => item.status === '草稿' || item.status === '已审核').length
})
const role = computed(() => permBook.roles.find((item) => item.id === permBook.roleId) || permBook.roles[0])
const recentDocs = computed(() => {
  return [...docBook.list].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
})

function openVoucher(id) {
  selectVoucher(id)
  router.push('/vouchers')
}

function openDoc(row) {
  docBook.tab = row.kind
  docBook.selectedId = row.id
  docBook.drawerOpen = true
  docBook.keyword = ''
  docBook.status = '全部'
  router.push('/documents')
}
</script>

<template>
  <section class="page">
    <header class="page-head">
      <div>
        <h1>首页</h1>
        <p class="sub">星海商贸演示账套。数字来自页面里的示例，会随你在其他页的点击变化。</p>
      </div>
    </header>

    <div class="stat-row">
      <button class="stat" type="button" @click="router.push('/vouchers')">
        <em>{{ draftVouchers }}</em>
        <span>草稿凭证</span>
      </button>
      <button class="stat" type="button" @click="router.push('/documents')">
        <em>{{ openDocs }}</em>
        <span>草稿或已审核单据</span>
      </button>
      <button class="stat" type="button" @click="router.push('/vouchers')">
        <em>{{ voucherBook.list.length }}</em>
        <span>本期凭证</span>
      </button>
      <button class="stat" type="button" @click="router.push('/permissions')">
        <em>{{ role.scope }}</em>
        <span>当前范围 · {{ scopeName(role.scope) }}</span>
      </button>
    </div>

    <div class="home-grid">
      <article class="panel">
        <div class="panel-hd">
          <span>本期凭证</span>
          <button class="linkish" type="button" @click="router.push('/vouchers')">进入凭证</button>
        </div>
        <table class="data">
          <thead>
            <tr>
              <th>凭证号</th>
              <th>日期</th>
              <th>摘要</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in voucherBook.list" :key="item.id" class="pick" @click="openVoucher(item.id)">
              <td class="mono">{{ item.no }}</td>
              <td>{{ item.date }}</td>
              <td>{{ item.summary }}</td>
              <td><StatusTag :text="item.status" /></td>
            </tr>
          </tbody>
        </table>
      </article>

      <article class="panel">
        <div class="panel-hd">
          <span>最近单据</span>
          <button class="linkish" type="button" @click="router.push('/documents')">进入单据</button>
        </div>
        <table class="data">
          <thead>
            <tr>
              <th>单号</th>
              <th>往来单位</th>
              <th>金额</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in recentDocs" :key="item.id" class="pick" @click="openDoc(item)">
              <td class="mono">{{ item.no }}</td>
              <td>{{ item.partner }}</td>
              <td class="num">{{ money(docAmount(item)) }}</td>
              <td><StatusTag :text="item.status" /></td>
            </tr>
          </tbody>
        </table>
      </article>
    </div>
  </section>
</template>
