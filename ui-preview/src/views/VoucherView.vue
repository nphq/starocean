<script setup>
import { computed, ref } from 'vue'
import StatusTag from '../components/StatusTag.vue'
import { toast } from '../toast'
import {
  ACCOUNTS,
  addLine,
  applyAccount,
  applyVoucherAction,
  lineTotals,
  money,
  onAmountBlur,
  onAmountInput,
  removeLine,
  resetVouchers,
  selectVoucher,
  voucherBook,
} from '../store'

const selected = ref(-1)

const voucher = computed(() => {
  return voucherBook.list.find((item) => item.id === voucherBook.currentId) || voucherBook.list[0]
})

const period = computed(() => (voucher.value.date || '').slice(0, 7) || '—')
const totals = computed(() => lineTotals(voucher.value.lines))
const balanced = computed(() => Math.abs(totals.value.diff) < 0.005)

const bannerTone = computed(() => {
  if (voucher.value.status === '已红冲') return 'danger'
  if (voucher.value.status === '已过账') return 'ok'
  if (voucher.value.status === '待审核') return 'warn'
  return ''
})

function act(action) {
  const text = applyVoucherAction(voucher.value, action)
  toast(`凭证 ${voucher.value.no}：${text}`)
}

function add() {
  addLine(voucher.value)
  selected.value = voucher.value.lines.length - 1
  toast('已增加一行（仅前端）')
}

function remove() {
  if (selected.value < 0) {
    toast('请先点选要删除的分录行')
    return
  }
  removeLine(voucher.value, selected.value)
  selected.value = -1
  toast('已删除分录行（仅前端）')
}

function openVoucher(id) {
  selectVoucher(id)
  selected.value = -1
}

function pick(index) {
  selected.value = selected.value === index ? -1 : index
}

function reset() {
  resetVouchers()
  selected.value = -1
  toast('已恢复凭证示例')
}

function attachmentsInput(event) {
  const digits = String(event.target.value).replace(/[^\d]/g, '')
  voucher.value.attachments = digits ? Number(digits) : 0
}
</script>

<template>
  <section class="page">
    <header class="page-head">
      <div>
        <h1>凭证录入</h1>
        <p class="sub">记账凭证 · 会计期间 {{ period }}</p>
      </div>
      <StatusTag :text="voucher.status" />
    </header>

    <div class="voucher-layout">
      <article class="sheet" :class="{ reversed: voucher.status === '已红冲' }">
        <div class="toolbar">
          <button class="btn primary" type="button" @click="act('draft')">保存草稿</button>
          <button class="btn" type="button" @click="act('submit')">提交</button>
          <button class="btn" type="button" @click="act('review')">审核</button>
          <button class="btn" type="button" @click="act('post')">过账</button>
          <button class="btn danger" type="button" @click="act('reverse')">红冲</button>
          <span class="sep"></span>
          <button class="btn" type="button" @click="add">增行</button>
          <button class="btn" type="button" @click="remove">删行</button>
          <span class="grow"></span>
          <button class="btn ghost" type="button" @click="reset">恢复示例</button>
        </div>
        <div class="action-banner" :class="bannerTone">
          当前状态：{{ voucher.status }} · {{ voucher.lastAction }}
        </div>
        <div class="sheet-title">
          <div class="co">星海商贸</div>
          <h2>记账凭证</h2>
          <div class="people">
            制单 {{ voucher.preparer }} · 审核 {{ voucher.reviewer || '—' }} · 过账 {{ voucher.poster || '—' }}
          </div>
        </div>
        <div class="form-grid">
          <label class="field">
            <span>凭证号</span>
            <input v-model="voucher.no" />
          </label>
          <label class="field">
            <span>日期</span>
            <input v-model="voucher.date" type="date" />
          </label>
          <label class="field">
            <span>附件数</span>
            <input :value="voucher.attachments" inputmode="numeric" @input="attachmentsInput" />
          </label>
          <label class="field">
            <span>期间</span>
            <input :value="period" readonly />
          </label>
          <label class="field span-all">
            <span>摘要</span>
            <input v-model="voucher.summary" />
          </label>
        </div>
        <div class="table-wrap">
          <table class="data plain">
            <thead>
              <tr>
                <th style="width: 36px">行</th>
                <th style="min-width: 210px">摘要</th>
                <th style="width: 96px">科目编码</th>
                <th style="width: 196px">科目名称</th>
                <th style="width: 112px">借方</th>
                <th style="width: 112px">贷方</th>
                <th style="width: 148px">辅助核算</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(row, index) in voucher.lines"
                :key="index"
                :class="{ active: selected === index }"
                @click="pick(index)"
              >
                <td class="num">{{ index + 1 }}</td>
                <td>
                  <input v-model="row.summary" class="cell-input" :title="row.summary" @click.stop />
                </td>
                <td>
                  <input
                    v-model="row.code"
                    class="cell-input mono"
                    list="acct-codes"
                    @click.stop
                    @change="applyAccount(row)"
                    @blur="applyAccount(row)"
                  />
                </td>
                <td>
                  <input v-model="row.name" class="cell-input" :title="row.name" @click.stop />
                </td>
                <td>
                  <input
                    class="cell-input num"
                    :value="row.debit"
                    inputmode="decimal"
                    @click.stop
                    @input="onAmountInput(row, 'debit', $event.target.value)"
                    @blur="onAmountBlur(row, 'debit')"
                  />
                </td>
                <td>
                  <input
                    class="cell-input num"
                    :value="row.credit"
                    inputmode="decimal"
                    @click.stop
                    @input="onAmountInput(row, 'credit', $event.target.value)"
                    @blur="onAmountBlur(row, 'credit')"
                  />
                </td>
                <td>
                  <input v-model="row.aux" class="cell-input" placeholder="客户/部门/仓库" @click.stop />
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr class="foot">
                <td colspan="4">合计</td>
                <td class="num">{{ money(totals.debit) }}</td>
                <td class="num">{{ money(totals.credit) }}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
          <datalist id="acct-codes">
            <option v-for="account in ACCOUNTS" :key="account.code" :value="account.code">{{ account.name }}</option>
          </datalist>
        </div>
        <div class="balance" :class="{ bad: !balanced }">
          <span>{{ balanced ? '借贷平衡' : '借贷不平' }}</span>
          <span>差额 {{ money(totals.diff) }}</span>
        </div>
      </article>

      <aside class="panel v-list">
        <div class="panel-hd">
          <span>本期凭证</span>
          <span>{{ voucherBook.list.length }} 张</span>
        </div>
        <button
          v-for="item in voucherBook.list"
          :key="item.id"
          type="button"
          :class="{ active: item.id === voucherBook.currentId }"
          @click="openVoucher(item.id)"
        >
          <span class="no">{{ item.no }}</span>
          <StatusTag :text="item.status" />
          <span class="date">{{ item.date }}</span>
          <span class="sum">{{ item.summary }}</span>
        </button>
      </aside>
    </div>
  </section>
</template>
