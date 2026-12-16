// 把插件中心的 Loon/Egern 安装链接改成 Surge 安装链接
(function () {
  var body = ($response && $response.body) || "";
  body = body.replace(/loon:\/\/import\?plugin=/g, "surge:///install-module?url=");
  body = body.replace(/egern:\/\/\/modules\/new\?url=/g, "surge:///install-module?url=");
  $done({ body: body });
})();
