# 同济健身网

<div align="center">
<img src="https://img.shields.io/badge/tests-node%20--test-247649" alt="Checks with Node test">
<img src="https://img.shields.io/badge/license-MIT-157347" alt="MIT">
<img src="https://img.shields.io/badge/version-1.0.0-333333" alt="Version 1.0.0">
<img src="https://img.shields.io/badge/language-JavaScript-e9c34a" alt="JavaScript">
</div>

[同济健身网](https://muscle.hachile.org/)是同济薄肌俱乐部的官网。出门前可以查场馆的开放时间，选课时可以查看体育课指南，训练前可以查阅动作说明。点击「加入俱乐部」即可复制 QQ 群号 `1128552670`，在 QQ 中搜索并申请加入。

[使用指南](#使用指南) / [本地运行](#本地运行) / [资料来源](#资料来源) / [收藏与隐私](#收藏与隐私) / [维护与发布](#维护与发布) / [许可证](#许可证)

## 使用指南

| 入口 | 如何使用 |
| --- | --- |
| [运动场馆](https://muscle.hachile.org/#venues) | 按四平路、嘉定、沪西、沪北校区筛选，选择运动项目、室内外和开放时段。点击卡片查看周末安排和学校预约入口。 |
| [体育课程](https://muscle.hachile.org/#courses) | 查看学期要求、查班步骤、上课地点、满员申请、保健班和体测信息。 |
| [健身技巧](https://muscle.hachile.org/#tips) | 查看每周运动安排、哑铃入门、靠墙俯卧撑、坐站、提踵和恢复建议。 |
| [我的收藏](https://muscle.hachile.org/#saved) | 点击书签保存项目。语言切换保留栏目、校区、筛选条件和收藏。 |

语言入口为 [简体中文](https://muscle.hachile.org/)、[繁體中文](https://muscle.hachile.org/fz/)、[English](https://muscle.hachile.org/en/)、[日本語](https://muscle.hachile.org/ja/)、[한국어](https://muscle.hachile.org/ko/)、[Deutsch](https://muscle.hachile.org/de/)、[Français](https://muscle.hachile.org/fr/) 和 [Italiano](https://muscle.hachile.org/it/)。

## 本地运行

使用 Node.js 22 或更新版本、npm 和 Python 3。站点没有第三方 npm 依赖。

```sh
git clone https://github.com/GPDdev/muscle.hachile.org.git
cd muscle.hachile.org
npm run build
npm test
npm run dev
```

打开 [http://localhost:18803/](http://localhost:18803/)。如需联调登录，按 [UniGun 的本地开发说明](https://github.com/GPDdev/unigun.hachile.org#本地开发) 在 `localhost:18787` 启动本地服务。只预览静态内容时，可用 `python -m http.server 8080 --directory docs`，收藏保存在本机。

## 资料来源

- [同济大学体育部 2026–2027 学年第一学期开放方案](https://sports.tongji.edu.cn/info/1049/3133.htm)列出 29 处场地，彰武、南校区归入四平路。开放时段按上海时间计算。教学和校队训练优先，预约余量和临时变动以学校系统及[体育部通知](https://sports.tongji.edu.cn/tztg.htm)为准。
- 课程信息参考[2026 级新生选课通知](https://jwc.tongji.edu.cn/d5/00/c30359a382208/page.htm)、[选课操作说明](https://bksy.tongji.edu.cn/d4/f7/c30359a382199/page.htm)和[体育部体测说明](https://sports.tongji.edu.cn/jwjx/tzjksm.htm)。各年级以自己的培养方案为准。
- 训练内容依据 [NHS](https://www.nhs.uk/live-well/exercise/strength-exercises/)、[Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842) 和 [CDC](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html) 的公开资料整理，供一般运动学习参考。
- 页面配图为 AI 生成的运动示意图。实际场地请查看[学校场馆图](https://sports.tongji.edu.cn/jwjx/jxcg.htm)。

## 收藏与隐私

游客的条目编号保存在浏览器 `localStorage` 的 `muscle-saved-v1`。清除浏览器数据后，本机收藏会丢失。UniGun 授权后可选择导入本机记录，账号收藏在其他已授权设备上也能查看。退出本站后恢复本机收藏。

登录组件来自 [UniGun](https://github.com/GPDdev/unigun.hachile.org/blob/main/scripts/unigun.js)，通过会话读取账号标识和昵称，向 `/api/favorites` 发送站点、用户标识、条目编号和收藏操作。本站不收集 QQ 号、体测数据、训练记录或位置。

## 维护与发布

- 在 [src/venues.mjs](src/venues.mjs) 更新场馆与时段，工作日关闭用 `null` 表示。请保留已有的稳定编号，以便继续识别收藏。
- 在 [src/content.mjs](src/content.mjs) 维护界面文案和链接，在 [src/guides.mjs](src/guides.mjs) 维护课程和技巧。新增条目请按 `languages` 顺序补齐八种语言，并注明可核验的来源。
- [docs/ui.js](docs/ui.js) 由构建器和浏览器共同使用。[docs/app.js](docs/app.js) 处理筛选、详情、语言和收藏。请运行 `npm run build` 和 `npm test`，检查手机和桌面效果后，将源码及生成的 HTML 一起提交。
- GitHub Pages 从 `main` 的 `/docs` 目录发布。保留 `docs/CNAME` 和 `docs/.nojekyll`。提交纠错时请附上校区、场地名称以及最新的学校通知链接。

## 许可证

项目代码使用 [MIT 许可证](LICENSE)。[Lucide](docs/licenses/lucide.txt) 图标保留原始许可。[Inter](docs/licenses/inter.txt) 与 Noto Sans [SC](docs/licenses/noto-zh.txt)、[TC](docs/licenses/noto-fz.txt)、[JP](docs/licenses/noto-ja.txt)、[KR](docs/licenses/noto-ko.txt) 字体遵循 SIL Open Font License。学校及其他外部资料的权利归原作者所有。
