// 燃练 Service Worker（自动生成）
const CACHE = 'ranlian-1798732496637';
const ASSETS = ["./","./audio/voice/a_10.mp3","./audio/voice/a_go.mp3","./audio/voice/a_half.mp3","./audio/voice/a_last.mp3","./audio/voice/a_music.mp3","./audio/voice/a_switch.mp3","./audio/voice/calib_done.mp3","./audio/voice/calib_fail.mp3","./audio/voice/calib_start.mp3","./audio/voice/c_done_pct.mp3","./audio/voice/c_ge.mp3","./audio/voice/c_goal.mp3","./audio/voice/c_goal_end.mp3","./audio/voice/c_hold.mp3","./audio/voice/c_need.mp3","./audio/voice/c_progress.mp3","./audio/voice/c_pr_beat.mp3","./audio/voice/c_pr_hold.mp3","./audio/voice/c_to.mp3","./audio/voice/done.mp3","./audio/voice/ex_aero1.mp3","./audio/voice/ex_aero2.mp3","./audio/voice/ex_aero3.mp3","./audio/voice/ex_aero4.mp3","./audio/voice/ex_next_prefix.mp3","./audio/voice/ex_now_prefix.mp3","./audio/voice/ex_plank.mp3","./audio/voice/ex_pushup.mp3","./audio/voice/ex_twister.mp3","./audio/voice/finish.mp3","./audio/voice/go.mp3","./audio/voice/g_done.mp3","./audio/voice/g_group.mp3","./audio/voice/g_next.mp3","./audio/voice/h_almost.mp3","./audio/voice/h_faster.mp3","./audio/voice/h_fifty.mp3","./audio/voice/h_form.mp3","./audio/voice/h_half.mp3","./audio/voice/h_last5.mp3","./audio/voice/h_nice.mp3","./audio/voice/h_one_more.mp3","./audio/voice/h_slow.mp3","./audio/voice/h_steady.mp3","./audio/voice/h_strong.mp3","./audio/voice/h_ten.mp3","./audio/voice/h_thirty.mp3","./audio/voice/h_twenty.mp3","./audio/voice/lost.mp3","./audio/voice/n0.mp3","./audio/voice/n1.mp3","./audio/voice/n10.mp3","./audio/voice/n100.mp3","./audio/voice/n11.mp3","./audio/voice/n12.mp3","./audio/voice/n13.mp3","./audio/voice/n14.mp3","./audio/voice/n15.mp3","./audio/voice/n16.mp3","./audio/voice/n17.mp3","./audio/voice/n18.mp3","./audio/voice/n19.mp3","./audio/voice/n2.mp3","./audio/voice/n20.mp3","./audio/voice/n3.mp3","./audio/voice/n30.mp3","./audio/voice/n4.mp3","./audio/voice/n40.mp3","./audio/voice/n5.mp3","./audio/voice/n50.mp3","./audio/voice/n6.mp3","./audio/voice/n60.mp3","./audio/voice/n7.mp3","./audio/voice/n70.mp3","./audio/voice/n8.mp3","./audio/voice/n80.mp3","./audio/voice/n9.mp3","./audio/voice/n90.mp3","./audio/voice/pct25.mp3","./audio/voice/pct50.mp3","./audio/voice/pct75.mp3","./audio/voice/p_breathe.mp3","./audio/voice/p_goal.mp3","./audio/voice/p_last5.mp3","./audio/voice/p_lost.mp3","./audio/voice/p_ok.mp3","./audio/voice/p_pr_new.mp3","./audio/voice/p_record.mp3","./audio/voice/p_sec.mp3","./audio/voice/p_steady.mp3","./audio/voice/p_strong.mp3","./audio/voice/ready.mp3","./audio/voice/rest.mp3","./audio/voice/s10.mp3","./audio/voice/s15.mp3","./audio/voice/s20.mp3","./audio/voice/s3.mp3","./audio/voice/s30.mp3","./audio/voice/s45.mp3","./audio/voice/s5.mp3","./audio/voice/s60.mp3","./audio/voice/t120.mp3","./audio/voice/t150.mp3","./audio/voice/t180.mp3","./audio/voice/t210.mp3","./audio/voice/t240.mp3","./audio/voice/t30.mp3","./audio/voice/t300.mp3","./audio/voice/t360.mp3","./audio/voice/t60.mp3","./audio/voice/t90.mp3","./audio/voice/t_10.mp3","./audio/voice/t_15.mp3","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./models/pose_landmarker_lite.task","./vendor/wasm/vision_wasm_internal.js","./vendor/wasm/vision_wasm_internal.wasm","./vendor/wasm/vision_wasm_nosimd_internal.js","./vendor/wasm/vision_wasm_nosimd_internal.wasm"];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (let i = 0; i < ASSETS.length; i += 10) {
      await Promise.all(ASSETS.slice(i, i + 10).map(u => cache.add(u).catch(() => {})));
    }
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isNav = req.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (isNav) {
      // 页面导航：网络优先（保证取到最新版），断网回退缓存
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put('./index.html', res.clone());
        return res;
      } catch (err) {
        const fb = await cache.match('./index.html');
        if (fb) return fb;
        throw err;
      }
    }
    // 静态资源（wasm/模型/语音/图标）：缓存优先，避免重复下载
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  })());
});
