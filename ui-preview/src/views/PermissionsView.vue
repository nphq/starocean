<script setup>
import { computed } from 'vue'
import { toast } from '../toast'
import {
  BUTTON_DEFS,
  SCOPES,
  hitReason,
  money,
  permBook,
  resetPerms,
  scopeHint,
  scopeName,
  selectRole,
  visibleSamples,
} from '../store'

const groups = ['凭证操作', '单据操作']

const role = computed(() => {
  return permBook.roles.find((item) => item.id === permBook.roleId) || permBook.roles[0]
})

const visible = computed(() => visibleSamples(role.value))

const checkedCount = computed(() => Object.values(role.value.buttons).filter(Boolean).length)

function pickRole(id) {
  selectRole(id)
  const next = permBook.roles.find((item) => item.id === id)
  toast(`已切换「${next.name}」· ${next.person} · 范围 ${next.scope} ${scopeName(next.scope)}`)
}

function pickScope(id) {
  role.value.scope = id
  toast(`数据范围已设为 ${id} ${scopeName(id)}（仅前端过滤）`)
}

function reset() {
  resetPerms()
  toast('已恢复权限示例')
}
</script>

<template>
  <section class="page">
    <header class="page-head">
      <div>
        <h1>五档权限</h1>
        <p class="sub">角色、数据范围和按钮勾选都只改本页。下方表格按当前身份在浏览器里过滤。</p>
      </div>
      <button class="btn ghost" type="button" @click="reset">恢复示例</button>
    </header>

    <div class="perm-top">
      <div class="panel">
        <div class="panel-hd"><span>角色</span><span>{{ permBook.roles.length }}</span></div>
        <table class="data">
          <thead>
            <tr>
              <th>角色</th>
              <th>身份</th>
              <th>部门</th>
              <th>范围</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in permBook.roles"
              :key="item.id"
              class="pick"
              :class="{ active: item.id === permBook.roleId }"
              @click="pickRole(item.id)"
            >
              <td>{{ item.name }}</td>
              <td>{{ item.person }}</td>
              <td>{{ item.dept }}</td>
              <td class="num">{{ item.scope }} {{ scopeName(item.scope) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="check-card">
        <div class="count-line">
          <strong>{{ role.name }} · {{ role.person }}</strong>
          <span>按钮权限 {{ checkedCount }} / {{ BUTTON_DEFS.length }}（仅界面勾选）</span>
        </div>
        <p class="hint">{{ role.note }} · {{ role.dept }} · {{ role.org }}</p>
        <div class="scopes" role="radiogroup" aria-label="数据范围">
          <button
            v-for="scope in SCOPES"
            :key="scope.id"
            type="button"
            role="radio"
            :aria-checked="role.scope === scope.id"
            :class="{ on: role.scope === scope.id }"
            @click="pickScope(scope.id)"
          >
            {{ scope.id }} {{ scope.name }}
          </button>
        </div>
        <p class="hint">当前说明：{{ scopeHint(role.scope) }}。勾选不限制其他页面上的按钮。</p>
        <section v-for="group in groups" :key="group">
          <h3>{{ group }}</h3>
          <div class="checks">
            <label v-for="btn in BUTTON_DEFS.filter((item) => item.group === group)" :key="btn.key">
              <input v-model="role.buttons[btn.key]" type="checkbox" />
              {{ btn.label }}
            </label>
          </div>
        </section>
      </div>
    </div>

    <div class="panel">
      <div class="panel-hd">
        <span>当前可见数据</span>
        <span>可见 {{ visible.length }} / {{ permBook.rows.length }}</span>
      </div>
      <table class="data">
        <thead>
          <tr>
            <th>单号</th>
            <th>类型</th>
            <th>往来单位</th>
            <th>金额</th>
            <th>组织</th>
            <th>部门</th>
            <th>经办人</th>
            <th>命中</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="visible.length === 0">
            <td class="empty" colspan="8">这个范围下没有示例行。可以改范围，或换一个角色。</td>
          </tr>
          <tr v-for="row in visible" :key="row.no">
            <td class="mono">{{ row.no }}</td>
            <td>{{ row.type }}</td>
            <td>{{ row.partner }}</td>
            <td class="num">{{ money(row.amount) }}</td>
            <td>{{ row.org }}</td>
            <td>{{ row.dept }}</td>
            <td>{{ row.owner }}</td>
            <td>{{ hitReason(row, role) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
