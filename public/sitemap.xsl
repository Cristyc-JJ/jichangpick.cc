<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8" />
        <title>XML Sitemap - 机场精选 jichangpick.cc</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; color: #1f1b18; background: #f7f2e8; margin: 0; padding: 32px 16px; }
          .wrap { max-width: 1020px; margin: 0 auto; background: #fffdf9; border: 1px solid #d9d0c1; border-radius: 10px; padding: 24px 28px; }
          h1 { margin: 0 0 8px; font-size: 22px; }
          p { margin: 0 0 20px; color: #665e55; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; font-size: 13px; }
          th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #ebe4d8; }
          th { background: #f2ece0; font-weight: 600; }
          a { color: #b44735; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>机场精选 jichangpick.cc｜XML 网站地图</h1>
          <p>共收录 <xsl:value-of select="count(sitemap:urlset/sitemap:url)" /> 个可索引页面（已自动排除 404 与 noindex 别名页）。<a href="https://jichangpick.cc/">返回首页</a></p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>页面 URL</th>
                <th>更新频率</th>
                <th>权重</th>
                <th>最后更新</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><xsl:value-of select="position()" /></td>
                  <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc" /></a></td>
                  <td><xsl:value-of select="sitemap:changefreq" /></td>
                  <td><xsl:value-of select="sitemap:priority" /></td>
                  <td><xsl:value-of select="sitemap:lastmod" /></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
