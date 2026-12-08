<script setup>
import { useRoute } from 'vue-router'
import { dismissToast, toasts } from './toast'

const route = useRoute()

const nav = [
  { to: '/home', label: '首页', icon: 'home' },
  { to: '/vouchers', label: '凭证', icon: 'book' },
  { to: '/documents', label: '单据', icon: 'docs' },
  { to: '/permissions', label: '权限', icon: 'key' },
]
</script>

<template>
  <div class="shell">
    <aside class="sider">
      <div class="brand">
        <svg class="logo" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#12344c" />
          <path d="M3 23c4.2-6 8-6 12.2 0S23.6 29 28 23" fill="none" stroke="#7fd1cb" stroke-width="1.7" />
          <path d="M16 6.2l1.5 3.4 3.7.3-2.8 2.4.9 3.6L16 14.2l-3.3 1.7.9-3.6-2.8-2.4 3.7-.3z" fill="#f3d48a" />
        </svg>
        <div>
          <div class="brand-name">星海</div>
          <div class="brand-en">STAROCEAN</div>
        </div>
      </div>
      <nav class="nav" aria-label="主导航">
        <router-link
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          :class="{ on: route.path === item.to }"
          :aria-current="route.path === item.to ? 'page' : undefined"
        >
          <svg v-if="item.icon === 'home'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" />
          </svg>
          <svg v-else-if="item.icon === 'book'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 0-3 3z" />
            <path d="M5 4.5A3 3 0 0 0 2 7.5V20a3 3 0 0 1 3-3h14" />
          </svg>
          <svg v-else-if="item.icon === 'docs'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M7 3.5h7l5 5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
            <path d="M14 3.5V9h5M8 13h8M8 17h5" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="8" cy="12" r="3" />
            <path d="M11 12h10v3M17 12v3" />
          </svg>
          {{ item.label }}
        </router-link>
      </nav>
      <div class="sider-foot">演示账套 · 星海商贸<br />2026 年 12 期</div>
    </aside>

    <div class="main">
      <header class="topbar">
        <div class="product">星海 ERP</div>
        <span class="badge">纯 UI 预览</span>
        <div class="top-meta">星海商贸 · 演示账套 · 2026年12期</div>
      </header>
      <button
        v-if="toasts.length"
        class="toast-bar"
        type="button"
        @click="dismissToast(toasts[0].id)"
      >
        {{ toasts[0].message }}
      </button>
      <main class="content">
        <router-view />
      </main>
      <footer class="preview-banner">纯 UI 预览 · 不接后端 · 操作仅前端状态</footer>
    </div>
  </div>
</template>
