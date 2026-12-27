# 设计稿字体

本目录把 Figma 设计稿使用的字体转换成了 WOFF2，由 [`assets/site.css`](../site.css) 通过 `@font-face` 加载，不再依赖访客电脑上是否装有这些字体。

| 字体 | 文件 | 用途 |
| --- | --- | --- |
| 华文中宋 / STZhongsong Regular | `st-zhongsong-regular.woff2` | 各页大标题、文章标题、倒计时文案 |
| 华文宋体 / STSong Regular | `st-song-regular.woff2` | 正文小标题、友链信息卡 |
| 思源黑体 / Source Han Sans SC VF | `source-han-sans-sc-variable.woff2` | 胶囊导航、列表标题、日期和元信息 |
| Noto Sans SC | `noto-sans-sc-variable.woff2` | 文章正文、友链名称与规则 |
| DS-Digital Regular | `ds-digital-regular.woff2` | 高考倒计时数字 |
| Airbus Special Italic | `airbus-special-italic.woff2` | 文章列表的月份标签 |

这些文件由当前机器上已安装的字体转换而来，以完整字库保证旧文章和新文章都能正常显示。字体本身的版权与 Web 嵌入／分发许可仍归各自权利人所有；其中华文中宋、华文宋体等属于商业字体，把站点公开发布前请确认你的授权范围，如有需要可在 `assets/site.css` 中替换为有相应许可的字体。
