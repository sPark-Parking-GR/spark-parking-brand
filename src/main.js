;(function () {
  'use strict'

  var DATA = window.__SPARK__ || {}

  function $(id) {
    return document.getElementById(id)
  }

  if (DATA.interest && $('interestForm')) initInterest(DATA.interest)

  function initInterest(cfg) {
    var copy = cfg.copy
    var form = $('interestForm')
    var submit = $('interestSubmit')
    var status = $('interestStatus')
    var FIELDS = [
      'email',
      'full_name',
      'city',
      'os',
      'business_name',
      'phone',
      'address',
      'spaces',
      'current_setup',
      'notes',
    ]

    var mode = DATA.audience
    var token = null
    var widgetId = null
    var widgetStale = false
    var scriptState = 'idle'
    var pending = null
    var pendingTimer = null
    var busy = false

    function setStatus(text, kind) {
      status.textContent = text
      status.className = 'if-status' + (kind ? ' is-' + kind : '')
    }

    function onToken(value) {
      token = value
      widgetStale = false
      if (pending) {
        var run = pending
        pending = null
        clearTimeout(pendingTimer)
        run()
      }
    }

    function failVerification() {
      token = null
      widgetStale = true
      if (pending) {
        pending = null
        clearTimeout(pendingTimer)
        finish()
        setStatus(copy.errors.verify, 'error')
      }
    }

    window.sparkTurnstileReady = function () {
      scriptState = 'ready'
      widgetId = window.turnstile.render('#interestTurnstile', {
        sitekey: cfg.siteKey,
        action: 'interest',
        language: DATA.locale,
        theme: effectiveTheme(),
        appearance: 'interaction-only',
        callback: onToken,
        'expired-callback': function () {
          token = null
          widgetStale = true
        },
        'timeout-callback': failVerification,
        'error-callback': failVerification,
      })
    }

    function loadTurnstile() {
      if (scriptState !== 'idle') return
      scriptState = 'loading'
      var script = document.createElement('script')
      script.src = cfg.script + '&onload=sparkTurnstileReady'
      script.async = true
      script.onerror = function () {
        scriptState = 'idle'
        if (pending) {
          pending = null
          clearTimeout(pendingTimer)
          finish()
          setStatus(copy.errors.network, 'error')
        }
      }
      document.head.appendChild(script)
    }

    function resetWidget() {
      token = null
      widgetStale = false
      if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId)
    }

    function finish() {
      busy = false
      submit.disabled = false
    }

    function collect() {
      var payload = {
        lead_type: mode === 'business' ? 'portal_business' : 'mobile_user',
        consent: true,
        locale: DATA.locale,
        privacy_version: cfg.privacyVersion,
      }
      FIELDS.forEach(function (name) {
        var control = form.elements.namedItem(name)
        if (!control || control.disabled) return
        var value = control.value.trim()
        if (value === '') return
        if (name === 'spaces') payload[name] = Number(value)
        else if (name === 'email') payload[name] = value.toLowerCase()
        else payload[name] = value
      })
      return payload
    }

    function failure(code) {
      if (code === 400) return copy.errors.invalid
      if (code === 403) return copy.errors.verify
      if (code === 429) return copy.errors.rate
      if (code === 0) return copy.errors.network
      return copy.errors.server + ' ' + DATA.email + '.'
    }

    function send() {
      setStatus(copy.sending, '')
      var payload = collect()
      payload.turnstile_token = token
      token = null
      var controller = window.AbortController ? new AbortController() : null
      var timer = controller
        ? setTimeout(function () {
            controller.abort()
          }, 45000)
        : null

      fetch(cfg.endpoint, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined,
      })
        .then(function (response) {
          clearTimeout(timer)
          finish()
          resetWidget()
          if (response.ok) {
            form.reset()
            setStatus(copy[mode].success, 'ok')
          } else {
            setStatus(failure(response.status), 'error')
          }
        })
        .catch(function () {
          clearTimeout(timer)
          finish()
          resetWidget()
          setStatus(failure(0), 'error')
        })
    }

    form.addEventListener('focusin', function (event) {
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName)) loadTurnstile()
    })

    form.addEventListener('submit', function (event) {
      event.preventDefault()
      if (busy) return
      setStatus('', '')
      if (!form.checkValidity()) {
        form.reportValidity()
        return
      }
      busy = true
      submit.disabled = true
      if (token) {
        send()
        return
      }
      setStatus(copy.checking, '')
      pending = send
      pendingTimer = setTimeout(failVerification, 30000)
      if (widgetStale) resetWidget()
      loadTurnstile()
    })

    submit.disabled = false
  }

  initReveal()

  function initReveal() {
    if (!document.documentElement.classList.contains('reveal')) return
    var pending = Array.prototype.slice.call(
      document.querySelectorAll('[data-reveal], [data-stagger]'),
    )
    var queued = false

    pending.forEach(function (el) {
      if (!el.hasAttribute('data-stagger')) return
      Array.prototype.forEach.call(el.children, function (child, i) {
        child.style.setProperty('--i', Math.min(i, 7))
      })
    })

    function sweep() {
      queued = false
      var line = window.innerHeight * 0.92
      pending = pending.filter(function (el) {
        if (el.getBoundingClientRect().top >= line) return true
        el.classList.add('is-in')
        return false
      })
      if (!pending.length) {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
      }
    }

    function schedule() {
      if (queued) return
      queued = true
      requestAnimationFrame(sweep)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    var root = document.documentElement
    if (root.dataset.nav) {
      root.classList.add('instant')
      sweep()
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          root.classList.remove('instant')
        })
      })
    } else {
      requestAnimationFrame(function () {
        requestAnimationFrame(sweep)
      })
    }
  }

  var SUN =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
  var MOON =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>'

  function effectiveTheme() {
    var t = document.documentElement.dataset.theme
    if (t === 'dark' || t === 'light') return t
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark'
  }

  function updateToggleIcon() {
    $('themeToggle').innerHTML = effectiveTheme() === 'dark' ? SUN : MOON
  }

  updateToggleIcon()

  $('themeToggle').addEventListener('click', function () {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('spark-theme', next)
    } catch (e) {}
    updateToggleIcon()
  })

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)')
    var onChange = function () {
      if (!document.documentElement.dataset.theme) updateToggleIcon()
    }
    if (mq.addEventListener) mq.addEventListener('change', onChange)
    else if (mq.addListener) mq.addListener(onChange)
  }
})()
