// 《第三席》手机插件 · 私信生成器加载器
// 从 jsDelivr 拉取 dm_generator.js（三域备胎，被墙自动换源）
// 脚本本体版权：改造自 Sugar Daddy Simulator（fannnnnnn，含 UWU / 好大鱼 授权），见脚本头部声明
(async function () {
  var urls = ["testingcf.jsdelivr.net", "fastly.jsdelivr.net", "cdn.jsdelivr.net"].map(function (h) {
    return 'https://' + h + '/gh/z2668602282-cyber/hello-world@main/dist/sd/dm_generator.js';
  });
  var code = null, lastErr = null;
  for (var i = 0; i < urls.length; i++) {
    try {
      var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 12000) : null;
      var resp = await fetch(urls[i], { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
      if (timer) clearTimeout(timer);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      code = await resp.text();
      if (!code || code.length < 1000) throw new Error('内容异常(' + (code ? code.length : 0) + ')');
      console.log('[第三席] dm_generator.js 加载自 ' + urls[i].split('/')[2] + ' (' + code.length + ' 字符)');
      break;
    } catch (e) { lastErr = e; code = null; console.warn('[第三席] dm_generator.js 源' + (i + 1) + '失败，换下一个', e); }
  }
  if (code == null) {
    try { if (typeof toastr !== 'undefined') toastr.error('私信生成器加载失败（三个源都不通，多半断网）：' + ((lastErr && lastErr.message) || lastErr), '第三席'); } catch (e) {}
    console.error('[第三席] dm_generator.js 全部源失败', lastErr);
    return;
  }
  try { eval(code); } catch (e) {
    try { if (typeof toastr !== 'undefined') toastr.error('私信生成器执行出错：' + ((e && e.message) || e), '第三席'); } catch (e2) {}
    console.error('[第三席] dm_generator.js eval 失败', e);
  }
})();
