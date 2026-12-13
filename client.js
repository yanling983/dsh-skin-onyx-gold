window.__ModuleLoader__.load({
  id: 'dsh-skin-onyx-gold',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const ID = 'dshm-onyx-gold'
    const OPT_OUT = 'dshm.onyxGold.optOut'

    /* 黑金·曜夜：近黑表面 + 暖白文字 + 金色强调 */
    const tokens = {
      /* 表面 */
      '--dsw-alias-bg-base': '#0a0a0c',
      '--dsw-alias-bg-document-preview': '#0a0a0c',
      '--dsw-alias-bg-presentation-stage': '#000000',
      '--dsw-alias-bg-layer-1': '#111114',
      '--dsw-alias-bg-layer-2': '#16161a',
      '--dsw-alias-bg-layer-3': '#1c1c22',
      '--dsw-alias-bg-overlay': '#1a1a20',
      '--dsw-alias-bg-module-platform': '#16161a',
      '--dsw-alias-bg-multi-select': '#1a1a20',
      '--dsw-alias-bg-skeleton': 'rgba(212,175,55,0.08)',
      '--dsw-alias-card-fill': '#121216',
      '--dsw-alias-card-fill-hover': '#18181e',
      '--dsw-alias-hovercard-bg': '#17171c',
      '--dsw-alias-markdown-code-block': '#0e0e11',
      '--dsw-alias-markdown-code-block-banner': '#15151a',
      '--dsw-alias-markdown-inline-code': '#1b1b21',
      '--dsw-alias-markdown-citation': '#1b1b21',
      '--dsw-alias-markdown-placeholder': '#15151a',
      '--dsw-alias-markdown-tag': '#1b1b21',
      '--dsw-alias-markdown-code-segment-selected': '#1c1c22',
      '--dsw-alias-markdown-code-segment-unselected': '#0e0e11',
      '--dsw-specific-input-major': '#15151a',
      '--dsw-specific-login-input': '#101013',
      '--dsw-specific-bubble': '#141419',
      '--dsw-specific-bubble-highlight': '#1b1b22',
      '--dsw-specific-sidebar-fill': '#08080a',
      '--dsw-specific-sidebar-nav-item-active': '#1a1a21',
      '--dsw-specific-sidebar-nav-item-active-accent': '#23232b',
      '--dsw-alias-button-elevated-fill': '#1a1a20',
      '--dsw-alias-button-floating-fill': '#17171c',
      '--dsw-alias-button-floating-hover': '#1f1f26',
      '--dsw-alias-button-ghost-active-fill': '#1a1a20',
      '--dsw-alias-button-ghost-active-hover': '#202027',

      /* 文字 */
      '--dsw-alias-label-primary': '#f3ecdc',
      '--dsw-alias-label-primary-bluish': '#f3ecdc',
      '--dsw-alias-label-primary-dimmed': '#ded5c0',
      '--dsw-alias-label-secondary': '#c6bda8',
      '--dsw-alias-label-tertiary': '#978e7a',
      '--dsw-alias-label-caption': '#7a7262',
      '--dsw-alias-label-dimmed': '#3b372f',
      '--dsw-alias-label-primary-inverted': '#14110a',
      '--dsw-alias-label-shimmer': 'rgba(243,236,220,0.45)',
      '--dsw-alias-hovercard-label-primary': '#f3ecdc',
      '--dsw-alias-hovercard-label-secondary': '#c6bda8',
      '--dsw-alias-hovercard-label-tertiary': '#978e7a',

      /* 描边 */
      '--dsw-alias-border-l1': 'rgba(240,228,196,0.06)',
      '--dsw-alias-border-l2': 'rgba(240,228,196,0.12)',
      '--dsw-alias-border-l3': 'rgba(240,228,196,0.18)',
      '--dsw-alias-border-l4': 'rgba(240,228,196,0.26)',
      '--dsw-alias-border-selected': '#d4af37',

      /* 金色强调 */
      '--dsw-alias-brand-primary': '#d4af37',
      '--dsw-alias-brand-primary-invert': '#f3ecdc',
      '--dsw-alias-brand-text': '#e9d9a8',
      '--dsw-alias-link': '#e8c766',
      '--dsw-alias-state-business-primary': '#d4af37',
      '--dsw-alias-state-business-tertiary': '#3a2f12',
      '--dsw-alias-button-primary-hover': '#e6c65a',
      '--dsw-alias-appearance-selected-border': '#d4af37',
      '--dsw-alias-appearance-selected-fill': '#2a2410',
      '--dsw-alias-bg-document-selection': 'rgba(212,175,55,0.28)',

      /* 交互与滚动条 */
      '--dsw-alias-interactive-bg-hover': 'rgba(212,175,55,0.08)',
      '--dsw-alias-interactive-bg-active': 'rgba(212,175,55,0.14)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(212,175,55,0.22)',
      '--dsw-alias-interactive-bg-hover-solid': '#1c1c22',
      '--dsw-alias-scrollbar-bg-l1': 'rgba(212,175,55,0.18)',
      '--dsw-alias-scrollbar-bg-l2': 'rgba(212,175,55,0.26)',
      '--dsw-alias-scrollbar-hover-l1': 'rgba(212,175,55,0.32)',
      '--dsw-alias-scrollbar-hover-l2': 'rgba(212,175,55,0.42)',
    }

    function SkinRow(props) {
      const theme = props.theme
      const pref = typeof props.useTheme === 'function' ? props.useTheme(s => s.preference) : undefined
      const active = pref === ID
      const enable = () => {
        try { localStorage.removeItem(OPT_OUT) } catch {}
        try { theme.setTheme(ID) } catch {}
      }
      const disable = () => {
        try { localStorage.setItem(OPT_OUT, '1') } catch {}
        try { theme.setTheme('dark') } catch {}
      }
      return h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '10px 0' } },
        h('div', { style: { minWidth: 0 } },
          h('div', { style: { fontSize: '13px', fontWeight: 600 } }, '黑金·曜夜'),
          h('div', { style: { fontSize: '12px', opacity: 0.6, marginTop: '2px' } },
            active ? '已启用：近黑表面 + 暖白文字 + 金色强调' : '当前主题：' + String(pref === undefined ? '未知' : pref) + ' · 暗色皮肤：近黑表面、暖白文字、金色强调'),
        ),
        h('button', {
          type: 'button',
          onClick: active ? disable : enable,
          style: {
            border: '1px solid color-mix(in srgb, currentColor 20%, transparent)',
            background: active ? 'color-mix(in srgb, #d4af37 18%, transparent)' : 'transparent',
            color: 'inherit', borderRadius: '8px', padding: '4px 14px',
            fontSize: '12px', cursor: 'pointer', flex: 'none',
          },
        }, active ? '停用' : '启用'),
      )
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        const theme = ctx.get('theme') || ctx.theme
        if (!theme || typeof theme.register !== 'function') return

        const docEl = document.documentElement
        const syncSkinClass = () => {
          let pref
          try { pref = theme.getTheme().preference } catch { return }
          docEl.classList.toggle('dshm-onyx', pref === ID)
        }

        const whale = 'data:image/webp;base64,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'
        if (whale !== '') {
          ctx.effect(() => {
            const style = document.createElement('style')
            style.id = 'dshm-onyx-whale'
            style.textContent = 'html.dshm-onyx .wSkVaW_root{'
              + 'background-image:url("' + whale + '");'
              + 'background-repeat:no-repeat;'
              + 'background-position:right -8vw bottom 2vh;'
              + 'background-size:auto 72vh;'
              + 'background-blend-mode:screen;'
              + '}'
            document.head.append(style)
            return () => style.remove()
          }, 'onyx-gold: whale watermark')
        }
        ctx.effect(() => () => docEl.classList.remove('dshm-onyx'), 'onyx-gold: remove class on dispose')

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'onyx-gold-skin',
          order: 60,
        }, props => h(SkinRow, { ...props, theme })))

        ctx.effect(() => {
          try { return theme.register({ id: ID, colorScheme: 'dark', tokens }) } catch (error) { return () => {} }
        }, 'onyx-gold: register theme')

        // 用户主动切到内置主题时记住，下次启动不再强行拉回皮肤；切回皮肤则清除。
        let last = theme.getTheme().preference
        ctx.effect(() => ctx.on('theme/change', () => {
          let pref
          try { pref = theme.getTheme().preference } catch { return }
          if (pref === last) return
          try {
            if (last === ID && pref !== ID) localStorage.setItem(OPT_OUT, '1')
            if (pref === ID) localStorage.removeItem(OPT_OUT)
          } catch {}
          last = pref
          syncSkinClass()
        }), 'onyx-gold: remember opt-out')

        // 主题偏好会被 Host 设置回填覆盖，启动后 10 秒内做几次纠正；用户手动切走则尊重 optOut。
        try {
          if (localStorage.getItem(OPT_OUT) !== '1') {
            let tries = 0
            const enforce = () => {
              let pref
              try { pref = theme.getTheme().preference } catch { return }
              if (pref !== ID) { try { theme.setTheme(ID) } catch {} }
              tries += 1
              if (tries < 20 && localStorage.getItem(OPT_OUT) !== '1') window.setTimeout(enforce, 500)
            }
            enforce()
          }
        } catch {}
        syncSkinClass()
      },
    }
  },
})
