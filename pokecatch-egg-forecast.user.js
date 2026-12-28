// ==UserScript==
// @name         PokéCatch 孵蛋闪光预测
// @namespace    local.pokecatch.egg-forecast
// @version      1.3.100
// @description  孵蛋预测、指定神兽捕获、特殊获取、地下通道配队、晶洞预测、超级石获取、地区图鉴补全与世界交换预测
// @match        https://pokecatch-online.app/*
// @run-at       document-start
// @grant        none
// @noframes
// @downloadURL  https://raw.githubusercontent.com/q727912610-afk/pokecatch-egg-forecast/refs/heads/main/pokecatch-egg-forecast.user.js
// @updateURL    https://raw.githubusercontent.com/q727912610-afk/pokecatch-egg-forecast/refs/heads/main/pokecatch-egg-forecast.user.js
// ==/UserScript==

(() => {
    'use strict';

    // Keep the newest release first. The bundled version also works without a userscript manager.
    const RELEASE_NOTES = [
        ['1.3.100', '适配游戏构建 a01ad7ce1a 的孵蛋闪光预测、本地与服务器开蛋提示、指定神兽捕获、特殊获取、地下通道召回和晶洞预测。更新多主题配队的战斗模块和简中资源，修复精英配队、地区图鉴和路闪预测的表格读取，适配世界交换的跨日挂牌、成交、退回与神秘异色重选。同步支持超级石、推币机和挂机经验预测。'],
        ['1.3.99', '口味默认在宝可梦卡片下方分两行显示。上排显示加成，满 20% 为黄色、未满为红色，下排用浅色显示减益。保留等级、闪光和参战标记，未解锁的留空。点「口味」可收起或重新显示。'],
        ['1.3.98', '定向路闪的未收集列表新增「仅显示可精准定向」。开启后，最近预测和自动连抓只选形态唯一的路闪，跳过仍需随机决定进化阶段的机会。暂时排除的勾选会在关闭筛选后恢复。'],
        ['1.3.97', '定向路闪新增未收集闪光多选，可跨地区筛选、预测最近可达目标并自动连抓。按闪光图鉴确认，抓到后重新排序，漏抓或出现其他进化阶段时保留目标。'],
        ['1.3.96', '定向路闪自动获取改为先在关都灰色徽章刷进度，遇到首个训练家就重开，剩 50 次野外判定时切回目标章节并复核路线。修正跨地区树果判定，防止计数回退后反复换章。'],
        ['1.3.95', '口味标记改为头像左侧红黄色条，每项加成一条。游戏仓库和配队页可点「口味」切换等级与加减属性。未解锁不显示。各章节路闪使用游戏地图的地区内章节编号。'],
        ['1.3.94', '路闪预测新增按章节查看下一次闪光。按地区和地点列出普通野怪候选及进化阶段概率，红色 × 标记未解锁的闪光图鉴。支持仅看未收集、按名称或编号搜索，标明无法捕捉的遭遇。'],
        ['1.3.93', '定向路闪新增百变怪，目标为关都冠军之路的 23 号道路，无需先捕捉普通百变怪。按关都图鉴、时段、天气和树果预测。自动获取会换章、重开，错过或漏抓后继续预测，确认新捕获闪光百变怪才完成。兼容无法使用计算线程的浏览器，樱子果排除目标时会提示。'],
        ['1.3.92', '适配游戏构建 443c0fff1a 的孵蛋闪光预测、本地与服务器开蛋提示、指定神兽捕获、特殊获取、地下通道召回和晶洞预测。更新多主题配队的战斗模块与简中资源，修复精英配队提示表和地区图鉴、定向路闪的遭遇表读取，适配世界交换的跨日挂牌、成交、退回与神秘异色重选。同步支持超级石、推币机和挂机经验。'],
        ['1.3.91', '适配游戏构建 60316f0bbb 的孵蛋闪光预测、本地与服务器开蛋提示、指定神兽捕获、特殊获取、晶洞预测、地下通道召回与多主题配队。更新精英配队的异色挑战和提示数据读取，适配世界交换的跨日挂牌、成交与退回。同步支持地区图鉴、定向路闪、超级石、推币机和挂机经验。'],
        ['1.3.90', '跟进游戏 v0.6.35 的队伍占位和通道结算。精英一键上阵、收藏和还原跳过忙碌队员，挤占自动归队名额前先确认。地下通道支持 12 个主题，详情显示主题属性，派遣时处理已领取的结算卡，并复核选队页起始层。修复切换训练家后旧好友名单延迟返回的问题，区分寄养赠蛋和异色奖励蛋。'],
        ['1.3.89', '适配游戏构建 cd5ebdd3b7 的孵蛋预测、本地与服务器开蛋提示、指定神兽、特殊获取、晶洞和地下通道召回。配队新增繁茂、工业、冰封、骸骨、巢穴和陨石主题。修正第 250 层起的破墙时间和百变怪招式，最终复算改用同一线程，减少耗时和收益估算波动。修复团体战遮挡结冰洛托姆路线按钮的问题。同步更新战斗模块、简中资源、好友借用名单、精英配队、图鉴、定向路闪、超级石、推币机、挂机经验和世界交换预测。'],
        ['1.3.88', '特殊获取、超级石和地区图鉴新增搜索筛选。优化配队、图鉴、路闪和世界交换的加载重试，修复老虎机计算无响应。通道进度保留模拟层数和道具说明，兼容压缩掉落。修正刷新和队列的战斗保护、燃烧虫蛋任务误停、精英禁招后复用旧推荐、闪光分支提示和收益重复计数。'],
        ['1.3.87', '地下通道队伍进度改为每坑一张卡，显示楼层、结束时间及晶洞、碎片、糖果和金币。展开可对比当前和全程掉落，按层模拟召回，点道具名查看用途。刷新时保留同一趟的展开状态。'],
        ['1.3.86', '默认开启前台挂机 30 分钟刷新、5 分钟无进展检测、自动恢复和任务完成或异常提醒，可手动关闭。修复浏览器限制计算线程时世界交换预测无法启动的问题，补齐异色挂牌和神秘交换结算，预测中可随时停止。'],
        ['1.3.85', '适配游戏构建 9cd34683c1 的孵蛋闪光预测、本地与服务器开蛋提示、指定神兽捕获、特殊获取、地下通道召回和晶洞预测。更新地下通道多主题配队的战斗模块和简中资源，适配精英配队的首领数据及世界交换的计时、成交、退回和神秘异色重选。同步支持地区图鉴、定向路闪、超级石、推币机和挂机经验预测。'],
        ['1.3.84', '适配游戏构建 69ed3ef602 的孵蛋预测、本地与服务器开蛋提示、指定神兽捕获、特殊获取、地下通道召回和晶洞预测。更新地下通道多主题配队的战斗模块与简中资源，适配精英配队的首领数据和世界交换的成交、退回与神秘异色重选。同步支持地区图鉴、定向路闪、超级石、推币机和挂机经验预测。'],
        ['1.3.83', '适配游戏 dcec7d513c 的孵蛋预测、本地与服务器开蛋提示、指定神兽捕获、特殊获取、晶洞预测和地下通道召回。更新多主题配队的战斗模块与简体中文资源，同步适配精英配队、地区图鉴、定向路闪、超级石、推币机、挂机经验和世界交换预测。'],
        ['1.3.82', '适配游戏 4953f74968 的孵蛋与开蛋提示、指定神兽、特殊获取、晶洞、地下通道召回与多主题配队。修正玛纳霏普通蛋误报闪光，保留剧情指定闪光。按历史最深层与新纪录解锁起始层。修正差不多娃娃进化石孵蛋次数、传说超级团体战普通捕获阶段的首领数值和定向路闪的暴雪条件。同步适配地区图鉴、挂机经验、推币机和世界交换神秘异色结算。'],
        ['1.3.81', '新增任务条件顺延、挂机记录、无进展检测与恢复、资源保留和结束提醒。地下通道可单坑重算、对比备选队并取消派遣前核对。精英配队增加三档模拟、保留更优原队和按出战顺序区分的新战绩。减少手机重复读取与后台界面刷新，复用有效模拟结果。'],
        ['1.3.80', '运行中的任务队列支持在同一标签页刷新后自动续跑。开启 30 分钟刷新后，队列运行时也会计时，遇到投球、闪光战斗、首领挑战或模拟计算会延后。返回普通冒险后核对账号、队列和存档，跳过已完成目标。手动暂停、停止或只添加未启动的队列不会自动运行。'],
        ['1.3.79', '新增地下通道必带、预留与禁用，跨功能任务队列、闪光图鉴助手、挂机收益统计、每日待办与限时提醒、阵容收藏。保留精英配队实战胜率对照。提醒需手动开启，任务队列刷新后需手动启动，地下通道仍由你确认派遣。'],
        ['1.3.78', '首页支持置顶 3 项、查看自动任务进度和队列、暂停与继续。收起后显示任务状态，首页可直接查看地下通道待领取队伍和下次结束时间。精英配队增加五阶重打和异色团体战切换、好友借用开关、推荐队与原队胜率对照、同队实战记录和还原原队。'],
        ['1.3.77', '精英配队在胜率旁显示挑战模式、首领血量和速度，可展开查看攻防。修正首领催眠和冰冻冷却、持续伤害、天气、反击及蓄力招式，纠正借用宝可梦的闪光加成和同一好友每日 3 只限制。胜率只统计击败首领，不包含捕获。'],
        ['1.3.76', '修复精英挑战、异色试炼、异色团体战和传说超级团体战在本机估算时需要点两次一键配队的问题。现在点一次就按推荐顺序上阵并核对队员。支持精英第 5 阶重打，换队后保留仅闪光筛选。模拟配队和推荐队伍仍只预览，不会自动开战。'],
        ['1.3.75', '修复浏览器限制计算线程时的老虎机倍率推荐、图鉴补全、定向路闪和精英配队。精英及团体战本机估算需确认后上阵，定向路闪会随图鉴加权变化重算。预测期间暂停定时刷新及自动确认更新。'],
        ['1.3.74', '修复 Chrome 和 Edge 限制计算线程时无法预测世界交换的问题，支持本机计算挂牌、心愿单、手续费、成交及退回时间。改进地下通道本地模拟的出招、命中、异常状态、守卫、换人顺序与好友异色加成。模拟结果仍需手动确认派遣。'],
        ['1.3.73', '修复手机 Edge 地下通道模拟因计算线程被浏览器拦截而停止的问题。辅助线程失败时自动单线程重试，线程不可用时改用本地兼容估算并明确标注。保留单坑、整波、好友借用、收益和省时模式，派遣仍需手动确认。'],
        ['1.3.72', '适配游戏 c66a5bfb29 的孵蛋预测（含本地与服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测、地下通道召回与多主题配队。世界交换预测同步部分未收集异色报价的保留概率（从 5% 调至 15%），适配成交、退回和神秘异色目标重选。同步核验精英配队、地区图鉴、定向路闪、超级石和推币机预测。'],
        ['1.3.71', '插件主页改为三组功能，进入功能后单独显示，顶部可返回或收起。挂机刷新移到设置。地下通道分为配队派遣、队伍进度、晶洞预测，坑位和阵容合并显示，底部固定已选队数、预计收益和派遣按钮。'],
        ['1.3.70', '适配游戏 6c8ff59690 的孵蛋预测（含本地和服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测、地下通道召回与多主题配队。超级石首领时段和刷取队列计入自然雨雪与连续开放时间，修复游走增益延长战斗时漏报结冰洛托姆和首领的问题。更新世界交换对成交、退回和神秘异色目标重选规则的读取方式。同步验证精英配队、地区图鉴、定向路闪和推币机预测。'],
        ['1.3.69', '适配游戏 b8edcb9121 的孵蛋预测（含本地和服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测、地下通道召回与多主题配队。配队同步新版简体中文资源。世界交换适配成交、退回和神秘异色目标重选，按预测时间计算新地区异色评分，修正跨日预报。同步验证精英配队、地区图鉴、定向路闪、超级石和推币机预测。'],
        ['1.3.68', '适配游戏 8ac72a5812 和 b88fc5fa8a 的孵蛋预测（含本地与服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测和地下通道召回。更新多主题配队与精英配队所用的战斗计时器和简体中文资源，适配世界交换的成交、退回及神秘异色目标重选，同步验证地区图鉴、定向路闪、超级石和推币机预测。'],
        ['1.3.67', '适配游戏 109dfe8b29 的孵蛋预测（含本地和服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测和地下通道召回。更新多主题配队的战斗模块、计时器和中文资源，同步适配精英配队、地区图鉴和定向路闪。世界交换预测改用新版异色评分判断神秘交换资格。推币机预测按新规则在未持有毒属性阿尔宙斯时重抽最高档毒属性宝石。'],
        ['1.3.66', '仅在手动点击模拟、配队或派遣时按游戏冷却刷新好友名单。地下通道自动续算和精英配队自动重试只使用已收到的名单。派遣前仍核对原队。'],
        ['1.3.65', '地下通道单坑和整波模拟保留当前结果，好友刷新、友谊涨分或新增借员不再触发重算。手动模拟才纳入新借员，派遣前核对原队，失效队伍不会出发。'],
        ['1.3.64', '适配游戏 84d26a2ecc 的孵蛋预测（含本地和服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测、地下通道召回与多主题配队。更新世界交换预测对成交、退回和神秘异色目标重选规则的读取方式。'],
        ['1.3.63', '适配游戏 a209244c0e 的孵蛋预测（含本地和服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测与地下通道召回。更新多主题配队的战斗计时器和中文资源，修复旧方案和部分预览按错误图鉴号查找圣诞皮卡丘的问题。适配世界交换的成交、退回和神秘异色目标重选。'],
        ['1.3.62', '适配游戏 d2ae51c7ab 的孵蛋预测（含本地与服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测、地下通道召回和多主题配队。更新战斗模拟的计时器绑定及世界交换预测读取成交、退回和神秘异色目标的方式。'],
        ['1.3.61', '适配游戏 6e9c1d36ea 的孵蛋预测（含本地与服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测、地下通道召回与多主题配队。更新战斗模拟的计时器绑定和世界交换预测的结算规则读取方式。'],
        ['1.3.60', '地下通道空闲坑新增「单独模拟」，按收益或省时优先只计算该坑，确认后可只派这一队。保留「模拟本波」，面板顶部只显示版本号。'],
        ['1.3.59', '适配游戏 a96e004254 的孵蛋预测（含服务器开蛋状态）、指定神兽捕获、特殊获取、晶洞预测、地下通道召回与多主题配队。更新世界交换结算规则的读取方式，恢复面板顶部可展开的「更新内容」。'],
        ['1.3.58', '修复闪光详情中其他进化分支漏标红叉的问题。图鉴和仓库打开结草贵妇时，也会检查绅士蛾。伊布等多分支家族同样生效。'],
        ['1.3.57', '图鉴和仓库的闪光详情中，未收集的进化前形态也会标红叉，保留进化后标记。插件面板只显示版本号，移除更新说明入口。'],
        ['1.3.56', '地下通道所有主题每队每个出发层初筛从 3 次增至 8 次。按所选模式为每套候选阵容保留最佳出发层复试，累计 18 次后再独立验证 24 次。多队重排也加测，模拟耗时会增加。'],
        ['1.3.55', '图鉴详情切换到闪光后，未收集的闪光进化形态右上角显示红叉，切回普通即隐藏。修复未识别游戏版本时地下通道误显示 12 趟的问题，当前满 4 坑每日 10 趟。'],
        ['1.3.54', '适配游戏 ed54d3cde5，支持孵蛋预测、指定神兽捕获、特殊获取、晶洞预测和地下通道多主题配队。更新配队中文资源。世界交换预测会按当前存档重新判断神秘异色成交时的换入目标。'],
        ['1.3.53', '适配游戏 9c5cbb99cb，支持孵蛋预测、指定神兽捕获、特殊获取、晶洞预测和地下通道多主题配队。更新配队中文资源与世界交换结算规则的读取方式。'],
        ['1.3.52', '精英挑战、每日异色团体战和地下通道配队前自动刷新好友，沿用游戏的 5 分钟冷却。刷新失败时提示名单状态。'],
        ['1.3.51', '修复云同步漏读好友和精英一键配队沿用旧名单。每日异色团体战可借最多 4 只。地下通道有新增可借成员时重新模拟，确认后再派遣。'],
        ['1.3.50', '地下通道和精英挑战加入好友借用，显示来源、可借资格和地下通道加成。各队不重复借用。修正焰白酋雷姆、暗黑酋雷姆等形态的中文名。'],
        ['1.3.49', '地下通道只保留收益优先和省时优先。按剩余趟数预排不重复的队伍，提示人手和时间缺口。打开面板收齐队伍后自动续算，派遣仍须手动确认。'],
        ['1.3.48', '地下通道按当前洞窟分波推荐，显示每个坑的队伍、预计收益和用时。模拟不出发，可勾选本波或只派一队，收队后按新洞续排。'],
        ['1.3.47', '面板顶部显示当前版本，点「更新内容」可查看近期改动。修复对战塔、糖果工厂和部分团体战期间世界交换预测偶尔报错（team）的问题。'],
        ['1.3.46', '适配游戏 6a18c941ea，更新世界交换预测读取成交与退回时间的方式。'],
        ['1.3.45', '适配游戏 b82d7dc967，更新世界交换结算规则的读取方式，保留旧版支持。'],
        ['1.3.44', '适配游戏 fc0cd17bac，更新世界交换预测。异色图鉴按游戏新规则统计未知图腾的不同形态。'],
    ];

    const SAVE_KEY = 'gachamon-save-v1';
    const MEGA_ROUTE_BUILDS = new Set(['bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const KALOS_BUILDS = new Set(['6a9833760e', '451f56eae2', '8735c5e80f', 'b695578207', '90a6c5cd92', '9b948e175f', '7b8dd08ea8', '6f2c3ea644', 'be9b7301f7', 'f357727372', '8820ddabc4', '97fdc92520', '8154cba652', 'fa3f4f3376', '73dc76a357', 'bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const VERIFIED_BUILDS = new Map([
        ['f1ef0dd44e', 1], ['afec80c6e0', 1],
        ['f3a9382a50', 4], ['e2eb68ec8c', 4], ['f467030697', 4],
        ['0696234a19', 4], ['f87e394696', 4],
        ['ed6f25e306', 4], ['b2ce9ed48e', 4], ['8e590d99d0', 4], ['6e904dfeb4', 4], ['a736e7726c', 4], ['79f563cd7e', 4], ['9a62123d5e', 4], ['232b9ccbdc', 4], ['93f960a5ee', 4], ['adfde98d5a', 4], ['2ad60114f3', 4], ['7a71dbfd30', 4], ['066b3ebbb6', 4], ['763e597814', 4], ['0554e3d69c', 4], ['bdcf5cd612', 4], ['b3bf93876e', 4], ['f8fbc2300c', 4], ['8ef57ae2e4', 4],
        ['355cbfe644', 4], ['c6e894e455', 4], ['f0f2fa4e23', 4], ['f382fb907a', 4], ['e7d3b7b937', 4], ['6cf4932077', 4], ['d9070633e4', 4], ['79501d32e8', 4], ['95859f460f', 4], ['fa3dcbd8be', 4], ['f203bbb4dc', 4], ['034c45c134', 4], ['e530fce102', 4], ['fa7b96559e', 4], ['92755728eb', 4], ['d20503364b', 4], ['3436114ef2', 4], ['9f43635c66', 4], ['37a8208445', 4], ['4eaade859c', 4], ['a41f22be20', 4], ['55e31666b6', 4], ['4bd0f36131', 4], ['6b99d81123', 4], ['a4eb46b02e', 4], ['05fe34b6d4', 4], ['19aec1c39b', 4], ['6a9833760e', 4], ['451f56eae2', 4], ['8735c5e80f', 4], ['b695578207', 4], ['90a6c5cd92', 4], ['9b948e175f', 4], ['7b8dd08ea8', 4], ['6f2c3ea644', 4], ['be9b7301f7', 4], ['f357727372', 4], ['8820ddabc4', 4], ['97fdc92520', 4], ['8154cba652', 4], ['fa3f4f3376', 4], ['73dc76a357', 4], ['bd2af65dff', 4], ['5d38d857f1', 4], ['04653a29e3', 4], ['4a1547283b', 4], ['327fba13ff', 4], ['221fb9ce33', 4], ['95e43dca13', 4], ['5718a4349b', 4], ['b2c3cb2405', 4], ['9f5e9f1437', 4], ['1cf3568bf0', 4], ['5dbccb4158', 4], ['0f1c482e35', 4], ['4c6da440b5', 4], ['113c9e7aba', 4], ['be599d53c2', 4], ['45817de6b3', 4], ['fc5403600d', 4], ['a67a76f50a', 4], ['0858e68d80', 4], ['f62bce8f30', 4], ['28dc9071b5', 4], ['21515a1bca', 4], ['784c82c0ab', 4], ['ef06dd7a47', 4], ['4fb5e1334c', 4], ['c76e4027d8', 4], ['242da9ca97', 4], ['4fd8e4e847', 4], ['7babe62851', 4], ['ce35d318f3', 4], ['c2ff35abc4', 4], ['c278bcb03f', 4], ['d188dcffca', 4], ['7262318498', 4], ['a81aa0cb63', 4], ['2c1dc664ea', 4], ['992dd35961', 4], ['87a54a15f7', 4], ['d9a7100d3f', 4], ['bb92ef7de7', 4], ['63f32d0a32', 4], ['1c6ca6eb54', 4], ['89a670ab8f', 4], ['d8f0c00f1d', 4], ['3e8639af06', 4], ['34dfb8a4eb', 4], ['6f10b7a9e6', 4], ['033642135f', 4], ['2f61b064ef', 4], ['fc0cd17bac', 4], ['b82d7dc967', 4], ['6a18c941ea', 4], ['9c5cbb99cb', 4], ['ed54d3cde5', 4], ['a96e004254', 4], ['6e9c1d36ea', 4], ['d2ae51c7ab', 4], ['a209244c0e', 4], ['84d26a2ecc', 4], ['109dfe8b29', 4], ['8ac72a5812', 4], ['b88fc5fa8a', 4], ['b8edcb9121', 4], ['6c8ff59690', 4], ['c66a5bfb29', 4], ['4953f74968', 4], ['dcec7d513c', 4], ['69ed3ef602', 4], ['9cd34683c1', 4], ['cd5ebdd3b7', 4], ['60316f0bbb', 4], ['443c0fff1a', 4], ['a01ad7ce1a', 4],
    ]);
    const LOCAL_HATCH_DEFAULT_BUILDS = new Set(['fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const SERVER_EGG_BUILDS = new Set(['c6e894e455', 'f0f2fa4e23', 'f382fb907a', 'e7d3b7b937', '6cf4932077', 'd9070633e4', '79501d32e8', '95859f460f', 'fa3dcbd8be', 'f203bbb4dc', '034c45c134', 'e530fce102', 'fa7b96559e', '92755728eb', 'd20503364b', '3436114ef2', '9f43635c66', '37a8208445', '4eaade859c', 'a41f22be20', '55e31666b6', '4bd0f36131', '6b99d81123', 'a4eb46b02e', '05fe34b6d4', '19aec1c39b', '6a9833760e', '451f56eae2', '8735c5e80f', 'b695578207', '90a6c5cd92', '9b948e175f', '7b8dd08ea8', '6f2c3ea644', 'be9b7301f7', 'f357727372', '8820ddabc4', '97fdc92520', '8154cba652', 'fa3f4f3376', '73dc76a357', 'bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const APP_BUNDLE = /^https:\/\/pokecatch-online\.(?:app|pages\.dev)\/bundle\/app\.([a-f0-9]{10})\.js(?:[?#].*)?$/;
    const FIRST_DITTO_BUILDS = new Set(['f382fb907a', 'e7d3b7b937', '6cf4932077', 'd9070633e4', '79501d32e8', '95859f460f', 'fa3dcbd8be', 'f203bbb4dc', '034c45c134', 'e530fce102', 'fa7b96559e', '92755728eb', 'd20503364b', '3436114ef2', '9f43635c66', '37a8208445', '4eaade859c', 'a41f22be20', '55e31666b6', '4bd0f36131', '6b99d81123', 'a4eb46b02e', '05fe34b6d4', '19aec1c39b', '6a9833760e', '451f56eae2', '8735c5e80f', 'b695578207', '90a6c5cd92', '9b948e175f', '7b8dd08ea8', '6f2c3ea644', 'be9b7301f7', 'f357727372', '8820ddabc4', '97fdc92520', '8154cba652', 'fa3f4f3376', '73dc76a357', 'bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const QUEST_EGG_BUILDS = new Set(['6cf4932077', 'd9070633e4', '79501d32e8', '95859f460f', 'fa3dcbd8be', 'f203bbb4dc', '034c45c134', 'e530fce102', 'fa7b96559e', '92755728eb', 'd20503364b', '3436114ef2', '9f43635c66', '37a8208445', '4eaade859c', 'a41f22be20', '55e31666b6', '4bd0f36131', '6b99d81123', 'a4eb46b02e', '05fe34b6d4', '19aec1c39b', '6a9833760e', '451f56eae2', '8735c5e80f', 'b695578207', '90a6c5cd92', '9b948e175f', '7b8dd08ea8', '6f2c3ea644', 'be9b7301f7', 'f357727372', '8820ddabc4', '97fdc92520', '8154cba652', 'fa3f4f3376', '73dc76a357', 'bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const FAIRY_ARCEUS_BUILDS = new Set(['fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const DITTO = 132;
    const RANGES = [
        [1, 649], [20101, 20127], [35101, 35103], [38601, 38603],
        [41201, 41202], [41301, 41302], [42201, 42201], [42301, 42301],
        [47901, 47905], [48701, 48701], [49201, 49201], [49301, 49316],
        [58501, 58503], [58601, 58603], [64101, 64101], [64201, 64201],
        [64501, 64501], [64601, 64602], [64801, 64801], [64901, 64904], [90025, 90025], [90125, 90125],
    ];
    // Species for which the verified native canLay({id}) returns false.
    const NO_EGGS = new Set([
        137, 144, 145, 146, 150, 151, 233, 243, 244, 245, 249, 250, 251,
        377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 442, 474, 479,
        480, 481, 482, 483, 484, 485, 486, 487, 488, 491, 492, 493, 494, 556,
        638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649,
        38601, 38602, 38603, 47901, 47902, 47903, 47904, 47905, 48701,
        49201, 49301, 49302, 49303, 49304, 49305, 49306, 49307, 49308, 49309,
        49310, 49311, 49312, 49313, 49314, 49315, 49316, 64101, 64201,
        64501, 64601, 64602, 64801, 64901, 64902, 64903, 64904, 90025, 90125,
    ]);
    const FEMALE_PARENT_FORMS = new Set([52101, 59201, 59301, 66801]);
    const KALOS_PARENT_FORMS = new Set([
        42101, 55001, 55501, 67801, 68101,
        66601, 66602, 66603, 66604, 66605, 66606, 66607, 66608, 66609, 66610,
        66611, 66612, 66613, 66614, 66615, 66616, 66617, 66618, 66619,
        66901, 66902, 66903, 66904, 67001, 67002, 67003, 67004, 67101, 67102, 67103, 67104,
        67601, 67602, 67603, 67604, 67605, 67606, 67607, 67608, 67609,
        71001, 71002, 71003, 71101, 71102, 71103,
    ]);
    const KALOS_NO_EGGS = new Set([
        707, 716, 717, 718, 719, 720, 721, 17201, 71811, 72001, 90225,
        // Mega forms.
        70031, 70061, 70062, 70091, 70151, 70181, 70651, 70801, 70941, 71151,
        71271, 71301, 71421, 71501, 71502, 72081, 72121, 72141, 72291, 72481,
        72541, 72571, 72601, 72821, 73021, 73031, 73061, 73081, 73101, 73191,
        73231, 73341, 73541, 73591, 73621, 73731, 73761, 73801, 73811, 73821,
        73831, 73841, 74281, 74451, 74481, 74601, 74751, 75311, 77191,
    ]);
    const SCAN_OPTIONS = [100, 500, 2000, 10000];
    const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    const isCounter = value => Number.isSafeInteger(value) && value >= 0;
    const validFlag = value => value === undefined || [true, false, 1, 0].includes(value);
    const isSeedPart = value => (typeof value === 'string' && value.trim() !== '') || Number.isFinite(value);

    const MEGA_PARENT_BUILDS = new Set(['5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const FERTILE_MEGAS = new Set([
        70031, 70061, 70062, 70091, 70151, 70181, 70651, 70801, 70941, 71151, 71271, 71301, 71421, 71811,
        72081, 72121, 72141, 72291, 72481, 72541, 72571, 72601, 72821, 73021, 73031, 73061, 73081, 73101,
        73191, 73231, 73341, 73541, 73591, 73621, 73731, 73761, 74281, 74451, 74481, 74601, 74751, 75311,
    ]);

    function parentSlots(pension, build, save) {
        const gifts = save.adv?.gifts;
        if (!Array.isArray(pension.mons)) throw Error('找不到寄养亲本列表。');
        const firstDitto = FIRST_DITTO_BUILDS.has(build) ? pension.mons.findIndex(entry => entry?.mon?.id === DITTO) : -1;
        return pension.mons.map((entry, index) => {
            const mon = entry?.mon;
            const id = mon?.id;
            const fairyArceus = id === 49317 && FAIRY_ARCEUS_BUILDS.has(build);
            const additionalSpecies = fairyArceus || (MEGA_ROUTE_BUILDS.has(build) && FEMALE_PARENT_FORMS.has(id)) ||
                (KALOS_BUILDS.has(build) &&
                    ((id >= 650 && id <= 721) || KALOS_PARENT_FORMS.has(id) || KALOS_NO_EGGS.has(id)));
            if (!Number.isSafeInteger(id) || (!additionalSpecies && !RANGES.some(([min, max]) => id >= min && id <= max))) {
                throw Error(`槽位 ${index + 1} 的物种编号无法识别。`);
            }
            if (!validFlag(mon.shiny) || !validFlag(mon.noEgg)) {
                throw Error(`槽位 ${index + 1} 的亲本标记无法识别。`);
            }
            const pairing = mon.id === DITTO && (firstDitto === -1 || index === firstDitto);
            const questGift = QUEST_EGG_BUILDS.has(build) ? QUEST_EGG_GIFTS.get(mon.id) : undefined;
            const megaRules = MEGA_PARENT_BUILDS.has(build);
            const megaParent = megaRules && FERTILE_MEGAS.has(id);
            const nursing = megaRules && (id === 531 || id === 75311) && megaLeagueDone(save) &&
                !hasMegaStone(save, 'audinite', mon.shiny ? 's' : 'g') &&
                pension.mons.some((other, i) => i !== index && other?.mon?.id !== DITTO);
            const canLay = questGift ? Boolean(gifts?.[questGift] && (id === 442 || gifts?.['rotom-tv'])) :
                megaParent || (!fairyArceus && !NO_EGGS.has(id) && !(KALOS_BUILDS.has(build) && KALOS_NO_EGGS.has(id)));
            return {slot: index + 1, id: mon.id, shiny: Boolean(mon.shiny), pairing,
                eligible: !pairing && !mon.noEgg && !nursing && canLay};
        });
    }

    const QUEUED_GIFT_BUILDS = new Set(['34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const STORY_EGG_IDS = new Set([172, 173, 174, 175, 236, 238, 239, 240, 447, 490, 636]);

    function waitingGiftCount(pension, build) {
        if (!QUEUED_GIFT_BUILDS.has(build) || pension.wait == null) return 0;
        if (!Array.isArray(pension.wait)) return null;
        for (const gift of pension.wait) {
            // A choice of species still produces just one gift egg.
            const ids = Array.isArray(gift?.id) ? gift.id : [gift?.id];
            if (!ids.length || !ids.every(id => STORY_EGG_IDS.has(id))) return null;
        }
        return pension.wait.length;
    }

    function inspectSave(raw, build) {
        if (raw === null) throw Error('找不到本机游戏存档。请先进入游戏，等游戏保存一次再试。');
        let save;
        try {
            save = JSON.parse(raw);
        } catch {
            throw Error('本机游戏存档不是可识别的 JSON。');
        }
        if (!isObject(save)) throw Error('本机游戏存档格式无法识别。');
        if (save.fmt !== undefined && (save.fmt !== 2 || !Array.isArray(save.mz?.m))) {
            throw Error('当前存档格式尚未核对。');
        }
        const pension = save.pension;
        if (!isObject(pension)) throw Error('存档没有培育屋数据。');
        const eggs = Array.isArray(pension.eggs) ? pension.eggs : null;
        const queued = validFlag(pension.bx) ? Number(pension.bx ?? 0) : pension.bx;
        const waitingGifts = waitingGiftCount(pension, build);
        let next = pension.laid;
        let counterSource = '存档的共享蛋号';
        // At capacity a gift can initialize the counter between egg removal and the hatched increment.
        if (next == null && waitingGifts === 0 && isCounter(save.stats?.hatched) && eggs !== null) {
            next = save.stats.hatched + eggs.length;
            counterSource = '原生初始化：已孵化数 + 孵化器中的蛋数';
        }
        const trainer = save.trainer;
        const seed = isSeedPart(trainer?.since) && isSeedPart(trainer?.id) ?
            `${trainer.since}:${trainer.id}` : null;
        return {
            slots: parentSlots(pension, build, save),
            next: isCounter(next) ? next : null, counterSource, waitingGifts,
            pendingBerries: isCounter(queued) ? queued : null, eggs,
            berryStock: isCounter(save.items?.['belue-berry']) ? save.items['belue-berry'] : null,
            seed,
        };
    }

    // Matches the game's local fixed rolls for eggs, geodes and Mega raids.
    function hashRoll(key) {
        let low = 1779033703 ^ ((24348 << 16) | 41597);
        let high = 3144134277 ^ ((15337 << 16) | 49222);
        for (let index = 0; index < key.length; index++) {
            const unit = key.charCodeAt(index);
            low = Math.imul(low ^ unit, 2654435761);
            high = Math.imul(high ^ unit, 1597334677);
        }
        low = Math.imul(low ^ (low >>> 16), 2246822507) ^ Math.imul(high ^ (high >>> 13), 3266489909);
        high = Math.imul(high ^ (high >>> 16), 2246822507) ^ Math.imul(low ^ (low >>> 13), 3266489909);
        return (4294967296 * (high & 2097151) + (low >>> 0)) / 9007199254740992;
    }

    function roll(seed, number, draw) {
        return hashRoll(`${seed}|egg|${number}|${draw}`);
    }

    function eggRate(parentStrength, berry) {
        let baseRate = 1 / 512;
        if (parentStrength) baseRate = Number(parentStrength) === 2 ? 1 / 16 : 1 / 10;
        return baseRate * (berry ? 2 : 1);
    }

    const MANAPHY_LOCK_BUILDS = new Set(['4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const manaphyLocked = (egg, build) => MANAPHY_LOCK_BUILDS.has(build) && Number(egg?.id) === 490;

    function incubatingShiny(egg, seed, build) {
        if (!isObject(egg)) return null;
        const locked = manaphyLocked(egg, build);
        if (!locked && SERVER_EGG_BUILDS.has(build) && Number.isInteger(egg.so)) return egg.so === 1;
        if (Object.hasOwn(egg, 'shiny')) {
            return egg.shiny !== undefined && validFlag(egg.shiny) ? Boolean(egg.shiny) : null;
        }
        if (locked) return false;
        if (!build || !validFlag(egg.bx)) return null;
        if (!validFlag(egg.sp) && ![2, '1', '2'].includes(egg.sp)) return null;
        const rate = eggRate(egg.sp, egg.bx);
        if (egg.k != null) {
            if (!isCounter(egg.k) || seed === null) return null;
            return roll(seed, egg.k, 0) < rate;
        }
        const legacyKey = egg.uid ?? egg.laidAt;
        return isSeedPart(legacyKey) ? hashRoll(String(legacyKey)) < rate : null;
    }

    function predict(snapshot, limit, maxQueuedBerries) {
        const layers = snapshot.slots.filter(parent => parent.eligible);
        if (!snapshot.slots.some(parent => parent.id === DITTO)) {
            return {reason: '当前没有寄养百变怪，无法自然产蛋。'};
        }
        if (layers.length === 0) return {reason: '当前没有可产蛋的亲本。'};
        if (snapshot.waitingGifts === null) return {reason: '排队赠蛋记录无法识别。'};
        if (snapshot.next === null) return {reason: '共享蛋号缺失或无效。'};
        if (snapshot.seed === null) return {reason: '缺少完整的训练家种子。'};
        if (snapshot.pendingBerries === null || snapshot.pendingBerries > maxQueuedBerries) {
            return {reason: '待用靛莓果数量无法识别。'};
        }
        // Pending gifts take shared numbers before the next natural egg, without consuming berries.
        const firstNatural = snapshot.next + (snapshot.waitingGifts ?? 0);
        if (firstNatural > Number.MAX_SAFE_INTEGER - (limit - 1)) return {reason: '预测范围超出安全蛋号上限。'};

        const natural = [];
        const onlyWithBerry = [];
        let nextEgg;
        let nextCurrentShiny;
        for (let offset = 0; offset < limit; offset++) {
            const number = firstNatural + offset;
            const parent = layers[Math.floor(roll(snapshot.seed, number, 1) * layers.length)];
            const value = roll(snapshot.seed, number, 0);
            const rate = eggRate(parent.shiny ? 2 : 0, false);
            const egg = {number, position: offset + 1, parent, natural: value < rate, withBerry: value < 2 * rate};
            if (offset === 0) nextEgg = egg;
            if (egg.natural) natural.push(egg);
            else if (egg.withBerry) onlyWithBerry.push(egg);
            if (!nextCurrentShiny && (offset < snapshot.pendingBerries ? egg.withBerry : egg.natural)) {
                nextCurrentShiny = egg;
            }
        }
        return {natural, onlyWithBerry, nextEgg, nextCurrentShiny};
    }

    function element(tag, value, className) {
        const node = document.createElement(tag);
        if (value !== undefined) node.textContent = value;
        if (className) node.className = className;
        return node;
    }

    function field(container, label, value) {
        const row = element('p');
        row.append(element('strong', label), value);
        container.append(row);
    }

    function position(egg) {
        return `第 ${egg.position} 枚（#${egg.number}）`;
    }

    function showSeries(container, label, hits) {
        const group = element('details');
        const first = hits.length ? ` · 最早第 ${hits[0].position} 枚` : '';
        group.append(element('summary', `${label} · ${hits.length} 枚${first}`));
        group.append(element('p', hits.length ? hits.map(position).join('、') : '本次范围内没有命中。', 'series'));
        container.append(group);
    }

    function describeParent(parent) {
        const species = parent.id === DITTO ? '百变怪 #132' : `#${parent.id}`;
        const status = parent.pairing ? '配对' : parent.eligible ? '可产蛋' : '不产蛋';
        return `槽 ${parent.slot} ${species}${parent.shiny ? ' ✦' : ''}（${status}）`;
    }

    function gameBuild() {
        const builds = new Set();
        for (const script of document.scripts) {
            const match = APP_BUNDLE.exec(script.src);
            if (match) builds.add(match[1]);
        }
        if (builds.size === 0) return {problem: '没有找到游戏程序。请等游戏加载完成后再试。'};
        const [build] = builds;
        if (builds.size > 1 || !VERIFIED_BUILDS.has(build)) {
            return {build: builds.size === 1 ? build : null, problem: `游戏构建尚未核对（${[...builds].join('、')}）。请更新脚本。`};
        }
        return {build, maxQueuedBerries: VERIFIED_BUILDS.get(build)};
    }

    function incubatingList(eggs, seed, build) {
        if (eggs === null) return '存档中没有孵化器列表';
        if (eggs.length === 0) return '孵化器内没有蛋';
        let serverEggs = SERVER_EGG_BUILDS.has(build);
        if (serverEggs) {
            try {
                serverEggs = Boolean(localStorage.getItem('pokecatch-cloud-user'));
            } catch {
                // Keep the server confirmation label if account status is unavailable.
            }
        }
        const list = element('span', undefined, 'egg-list');
        eggs.forEach((egg, index) => {
            const number = isCounter(egg?.k) ? `#${egg.k}` : `第 ${index + 1} 枚（无编号）`;
            const shiny = incubatingShiny(egg, seed, build);
            const conditional = serverEggs && !manaphyLocked(egg, build) && Number.isInteger(egg?.k) &&
                !Number.isInteger(egg.so) && !Object.hasOwn(egg, 'shiny');
            const localResult = shiny === true ? '闪光' : shiny === false ? '普通' : '待确认';
            const badge = conditional ? `绑定账号待开蛋确认 · 本地推算${localResult}` : shiny ? '✦ 闪光' : localResult;
            const item = element('span', undefined, 'egg-item');
            item.append(number, ' ', element('span', badge, shiny && !conditional ? 'egg-shiny' : 'muted'));
            list.append(item);
        });
        return list;
    }

    function renderSnapshot(output, snapshot, build) {
        const number = snapshot.next === null ? '未知' : `#${snapshot.next}（${snapshot.counterSource}）`;
        field(output, '下一枚共享蛋号　', number);
        field(output, '正在孵化的蛋　', incubatingList(snapshot.eggs, snapshot.seed, build));
        field(output, '当前寄养　', snapshot.slots.map(describeParent).join('；') || '空');
        const stock = snapshot.berryStock === null ? '' : ` · 背包记录 ${snapshot.berryStock} 枚`;
        const queued = snapshot.pendingBerries === null ? '未知' : snapshot.pendingBerries ?
            `${snapshot.pendingBerries} 枚，每颗新产的自然蛋消耗 1 枚` : '无';
        field(output, '待用靛莓果　', queued + stock);
    }

    function renderForecast(output, snapshot, forecast, limit) {
        if (forecast.reason) {
            output.append(element('p', `无法确认：${forecast.reason}`, 'notice'));
            return;
        }
        const {nextEgg, natural, onlyWithBerry, nextCurrentShiny} = forecast;
        if (snapshot.waitingGifts) {
            field(output, '排队赠蛋　', `${snapshot.waitingGifts} 枚先占用蛋号，不消耗靛莓果。以下从自然蛋 #${nextEgg.number} 开始推算。`);
        }
        const naturalResult = nextEgg.natural ? '闪光' : '普通';
        const berryResult = nextEgg.withBerry ? '闪光' : '普通';
        field(output, '下一枚 · 不用果　', naturalResult);
        field(output, '下一枚 · 用靛莓果　', berryResult);
        field(output, '下一枚 · 按当前待用果状态　', snapshot.pendingBerries ? berryResult : naturalResult);
        field(output, '预计抽中亲本　', describeParent(nextEgg.parent));
        field(output, '距下一闪 · 按当前状态　', nextCurrentShiny ?
            `再产 ${nextCurrentShiny.position} 枚（#${nextCurrentShiny.number}）` : `未来 ${limit} 枚内未找到`);
        showSeries(output, '不用果也闪', natural);
        showSeries(output, '仅该枚用果才闪', onlyWithBerry);
        output.append(element('p',
            '两列都以当前亲本和槽位顺序为条件。一颗靛莓果只加成一枚自然蛋；寄养处排队的赠蛋会占蛋号，对战塔和好友的异色奖励蛋另计。更换亲本、产蛋或领寄养赠蛋后请重新预测。',
            'muted'));
    }

    function isVisible(button) {
        return Boolean(button && !button.disabled && button.getClientRects().length
            && getComputedStyle(button).visibility === 'visible');
    }

    function mountMegaRewardDismissal() {
        let root;
        const observer = new MutationObserver(closeReward);
        function closeReward() {
            if (!root) {
                root = document.getElementById('modal-root');
                if (!root) return;
                observer.disconnect();
                observer.observe(root, {childList: true, attributes: true, attributeFilter: ['class']});
            }
            const card = root.querySelector(':scope.open > .dexcard-modal.gf-modal');
            if (!card?.querySelector('.modal-body .gf-hero > img.gf-gem')) return;
            const button = card.querySelector(':scope > .modal-actions.solo > button.btn.gold:only-child');
            if (isVisible(button)) button.click();
        }
        observer.observe(document.body, {childList: true});
        closeReward();
    }

    // Several independent previews can run at once; a stopped job releases only its own hold.
    const runningPreviews = new Set();

    function protectedAdventure(adv) {
        return !!(adv?.zone || adv?.tower || adv?.event || adv?.league || adv?.pending ||
            adv?.battle?.enemies?.some(enemy => enemy?.shiny));
    }

    function mountUpdateReentry(panel, automation) {
        const key = 'pokecatch-plugin.update-reentry';
        const timeout = 5 * 60000;
        let started = 0;
        try {
            started = Number(sessionStorage.getItem(key)) || 0;
            sessionStorage.removeItem(key);
        } catch {}
        let returning = started > 0 && Date.now() >= started && Date.now() - started < timeout;
        const plan = automation.taskQueue;
        const resumedAt = plan?.takeReturn(returning, timeout);
        if (resumedAt) {
            started = resumedAt;
            returning = true;
        }
        let readySince = 0;
        const clicked = new WeakSet();
        const refreshKey = 'pokecatch-plugin.hourly-refresh';
        const refreshInterval = 30 * 60000;
        const setting = element('label', undefined, 'hourly-refresh');
        const toggle = element('input');
        toggle.type = 'checkbox';
        const caption = element('span');
        setting.append(toggle, caption);
        panel.querySelector('.plugin-settings').prepend(setting);
        toggle.checked = true;
        try { toggle.checked = sessionStorage.getItem(refreshKey) !== '0'; } catch {}
        try {
            const saved = localStorage.getItem(refreshKey);
            if (saved !== null) toggle.checked = saved !== '0';
        } catch {}
        let elapsed = 0;
        let lastTick = null;
        let unloading = false;
        // Standalone jobs still block refreshing. A running queue can save its place.
        function blocksRefresh() {
            return plan?.restoring || plan?.requesting || (automation.owner && !plan?.canReload());
        }
        function markReturn() {
            try {
                // Delay both the timer and the game's update prompt, even without a queue.
                if (document.querySelector('#evt-pick.open, #screen-trade.active, #enemy-slot .enemy.in-ball')) return false;
                if (automation.owner ? !plan?.saveReturn(false) : protectedAdventure(pcSnapshot()?.adv)) return false;
                sessionStorage.setItem(key, String(Date.now()));
                return true;
            } catch { return false; }
        }
        function updateCaption() {
            const remaining = Math.max(0, Math.ceil((refreshInterval - elapsed) / 60000));
            let text = '前台挂机满30分钟自动刷新';
            if (toggle.checked) {
                if (plan?.restoring) text += ' · 等待队列恢复';
                else if (blocksRefresh()) text += ' · 自动任务占用，计时暂停';
                else if (runningPreviews.size) text += ' · 模拟计算中，已暂停';
                else if (remaining) text += ` · 剩余 ${remaining} 分钟`;
                else text += ' · 等待可刷新';
            }
            if (caption.textContent !== text) caption.textContent = text;
        }
        function tickRefresh() {
            const now = performance.now();
            if (lastTick !== null) elapsed += now - lastTick;
            const playing = toggle.checked && !blocksRefresh() && !runningPreviews.size && !document.hidden &&
                !document.querySelector('.title-fx, .cu-veil, body.launching, body.titled') &&
                document.querySelector('.screen.active, .sleep-fx');
            lastTick = playing ? now : null;
            updateCaption();
            if (!playing || elapsed < refreshInterval || unloading ||
                document.querySelector('#modal-root.open, #screen-trade.active, #enemy-slot .enemy.in-ball')) return;
            if (!markReturn()) return;
            unloading = true;
            location.reload();
        }
        toggle.addEventListener('change', () => {
            const enabled = toggle.checked ? '1' : '0';
            try { sessionStorage.setItem(refreshKey, enabled); } catch {}
            try { localStorage.setItem(refreshKey, enabled); } catch {}
            elapsed = 0;
            lastTick = null;
            tickRefresh();
        });

        function check() {
            tickRefresh();
            if (unloading) return;
            if (resumedAt && returning && !plan.checkReturn(timeout)) returning = false;
            if (document.hidden || (automation.owner && !plan?.canReload()) || runningPreviews.size || plan?.requesting) return;
            const dialog = document.querySelector('#modal-root.open > .modal');
            const reload = dialog?.querySelector(':scope.up-modal > .modal-actions.solo > button.btn.primary:only-child');
            if (isVisible(reload) && !clicked.has(reload) && Date.now() - started >= timeout) {
                if (!markReturn()) return;
                started = Date.now();
                clicked.add(reload);
                reload.click();
                return;
            }
            if (!returning || automation.owner || Date.now() - started >= timeout) return;
            const title = document.querySelector('.title-fx .ti-menu > button.ti-go');
            const recap = dialog?.querySelector(':scope.oc-modal > .modal-actions.solo > button.gold:only-child');
            const label = title?.textContent.trim();
            const translation = window.I18N?.[document.documentElement.lang]?.Continuer;
            const canContinue = label && [translation, 'Continuer', 'Continue', '继续', '繼續'].includes(label);
            const resume = dialog ? recap : canContinue ? title : null;
            if (isVisible(resume) && !clicked.has(resume)) {
                clicked.add(resume);
                resume.click();
            }
            if (dialog || title || document.querySelector('.title-fx, .cu-veil, body.launching, body.titled, #modal-root.open') ||
                !document.querySelector('#screen-adventure.active')) readySince = 0;
            else if (!readySince) readySince = Date.now();
            else if (Date.now() - readySince >= 1200 && plan?.restoring) {
                plan.resume();
                returning = plan.restoring;
            } else if (Date.now() - readySince >= 3000) returning = false;
        }
        automation.refreshQueue = () => {
            if (unloading || document.hidden || runningPreviews.size || !plan?.canReload() ||
                document.querySelector('#modal-root.open') || !markReturn()) return false;
            unloading = true;
            location.reload();
            return true;
        };
        check();
        document.addEventListener('visibilitychange', check);
        setInterval(check, 1500);
    }

    function wasCaptured(save, id) {
        return Boolean(save?.dex?.[id]
            || (Array.isArray(save?.roam?.caught) && save.roam.caught.includes(id))
            || (Array.isArray(save?.mons) && save.mons.some(mon => mon?.id === id)));
    }

    function selectMapRegion(map, region) {
        const regionButton = Array.from(map.querySelectorAll('button.rg.open[data-rg]'))
            .find(button => button.dataset.rg === region);
        if (!regionButton || regionButton.disabled) return null;
        if (!regionButton.classList.contains('active')) regionButton.click();
        return document.querySelector('#screen-map.active #map-root');
    }

    function openMap(region) {
        const mapTrigger = ['chapter-btn', 'side-chapter']
            .map(id => document.getElementById(id)).find(isVisible);
        if (!mapTrigger) return null;

        mapTrigger.click();
        let map = document.querySelector('#screen-map.active #map-root');
        const current = map?.querySelector('button.mp-row.current[data-ch]');
        if (region && map) map = selectMapRegion(map, region);
        return map ? { map, currentChapter: current?.dataset.ch } : null;
    }

    function closeMap() {
        if (document.querySelector('#screen-map.active')) {
            document.querySelector('#tabs [data-screen="adventure"]')?.click();
        }
    }

    function clickChapter(map, row, chapter, restart) {
        const selector = restart
            ? `.ch-det button.mp-restart[data-restart="${chapter}"]`
            : `.ch-det button.mp-go[data-go="${chapter}"]`;
        let action = map.querySelector(selector);
        if (!isVisible(action) && isVisible(row)) {
            // Opening the row renders the chapter details and the mobile drawer.
            row.click();
            // A Mega raid can open in place of the chapter controls.
            map.querySelector('.ch-det button[data-ch-tab="chapter"]:not(.on)')?.click();
            action = map.querySelector(selector);
        }
        if (!isVisible(action)) return false;
        action.click();
        return true;
    }

    function queueTaskButton(automation, owner, status, snapshot, label = '加入任务队列') {
        const button = element('button', label);
        button.type = 'button';
        button.dataset.queueAdd = owner;
        let feedback;
        button.addEventListener('click', () => {
            try {
                const item = snapshot();
                status.textContent = automation.taskQueue.add({owner, ...item});
                button.textContent = label + ' ✓';
            } catch (error) {
                status.textContent = error.message;
                button.textContent = label + ' !';
                status.scrollIntoView?.({block:'nearest'});
            }
            clearTimeout(feedback);
            feedback = setTimeout(() => { button.textContent = label; }, 2000);
        });
        return button;
    }

    function mountTaskQueue(view, automation) {
        const handlers = automation.queueHandlers ??= Object.create(null);
        const titles = {mega: '超级石', special: '特殊获取', dex: '图鉴补全', roamer: '指定神兽'};
        const toolbar = element('div', undefined, 'toolbar');
        const status = element('p', '', 'muted');
        const list = element('div');
        const hint = element('p', '在超级石获取、特殊获取、图鉴补全或指定神兽捕获里点「加入任务队列」。按顺序执行，已完成项会移除。开启顺延后暂时无法执行的目标会留在原位，当前任务结束后优先重查较早的目标。运行中在本标签页刷新会自动续跑，暂停或停止后不会自动开始。', 'muted');
        status.setAttribute('role', 'status');
        let key = '', raw = null, items = [], active = null, unlock, requesting = false;
        let confirmClear = 0, badData = false;
        const returnKey = 'pokecatch-plugin.queue-return.v1';
        let restoring = null;
        const standby = {owner:'queueWait', label:'等待可用任务'};
        const deferred = new Map();
        const mode = element('input');
        mode.type = 'checkbox';
        mode.checked = true;
        mode.setAttribute('aria-label', '条件不符时自动顺延');
        const preference = element('label');
        preference.style.cssText = 'display:flex;gap:6px;align-items:center;margin:5px 0';
        preference.append(mode, element('span', '条件不符时自动顺延'));
        let deferring = false, waitPaused = false, lastGuard = 0;
        let retryAt = 0;
        function emit(type, item, message = '') {
            try { automation.queueEvent?.(type, {owner:item?.owner, label:item?.label || '', message}); }
            catch { /* Recording cannot interrupt the queue. */ }
        }
        function deadline() {
            let earliest = Infinity;
            for (const entry of deferred.values()) earliest = Math.min(earliest, entry.at);
            return earliest;
        }
        function nextCheck() {
            return new Date(Math.max(Date.now(), retryAt)).toLocaleTimeString('zh-CN', {hour12:false});
        }
        automation.jobs.queueWait = {
            get paused() {return waitPaused;},
            read() {
                if (active !== standby) return null;
                return {
                    title:'任务队列', target:items.length + ' 项等待条件',
                    detail: waitPaused ? '已暂停核对' : '下次核对 ' + nextCheck() + ' · 回到普通冒险后继续',
                    queue: items.map(item => item.label + ' · ' + (deferred.get(item)?.message || '等待核对')),
                    canPause:true, paused:waitPaused,
                };
            },
            toggle() {
                if (active !== standby || !guard(standby.owner, local())) return false;
                waitPaused = !waitPaused;
                if (!waitPaused) retryAt = Math.min(retryAt, Date.now());
                update();
                return true;
            },
        };
        function releaseWait() {
            if (automation.owner === standby.owner) automation.owner = null;
            if (active === standby) active = null;
            waitPaused = false;
            retryAt = 0;
        }
        function waitForConditions() {
            active = standby;
            automation.owner = standby.owner;
            const due = deadline();
            retryAt = items.every(item => deferred.has(item)) && Number.isFinite(due) ? due : Date.now() + 5000;
            draw();
            emit('wait', standby, '全部目标等待条件，下次核对 ' + nextCheck());
        }
        function wake(force = false) {
            if (active !== standby || waitPaused || document.hidden || (!force && Date.now() < retryAt)) return;
            retryAt = Date.now() + 5000;
            const save = local();
            if (!guard(standby.owner, save)) return;
            if (!ordinaryAdventure(save) || document.querySelector('#modal-root.open') || runningPreviews.size) {
                if (force) notice('请先回到普通冒险并处理弹窗。');
                return;
            }
            if (force) for (const entry of deferred.values()) entry.at = 0;
            releaseWait();
            advance();
        }
        function rememberWait(item, message, state, delay) {
            const now = Date.now();
            const nextHour = 3600000 - undergroundNow() % 3600000 + 1000;
            const at = now + Math.max(5000, Math.min(delay || 60000, nextHour));
            const last = deferred.get(item);
            deferred.set(item, {message, state, at});
            if (last?.message !== message) emit('defer', item, message);
        }
        // Never discard a temporarily unavailable target. Release its child job
        // before advancing, but retain this account's exclusive browser lock.
        function defer(id, message, delay) {
            if (!active || active.owner !== id || !mode.checked || deferring || automation.jobs[id]?.paused) return false;
            if (!guard(id, local())) return true;
            const item = active;
            try {
                rememberWait(item, message, handlers[id].checkpoint?.(), delay);
                if (automation.owner === id) {
                    deferring = true;
                    try { handlers[id].cancel(); }
                    finally { deferring = false; }
                }
                active = null;
                queueMicrotask(advance);
            } catch (error) { halt('无法顺延 · ' + error.message); }
            return true;
        }
        function checkpoint() {
            const index = items.indexOf(active);
            const state = index < 0 ? null : handlers[active.owner].checkpoint?.();
            const waits = [];
            for (const [item, note] of deferred) {
                const pos = items.indexOf(item);
                if (pos >= 0) waits.push({...note, pos});
            }
            return {version:2, index, state, waits};
        }
        function unpack(saved) {
            deferred.clear();
            if (saved == null) return;
            if (saved.version !== 2) return {item:items[0], state:saved};
            if (mode.checked && Array.isArray(saved.waits)) {
                for (const note of saved.waits) {
                    const item = items[note?.pos];
                    if (item && typeof note.message === 'string' && Number.isFinite(note.at) && note.at <= Date.now() + 3602000)
                        deferred.set(item, note);
                }
            }
            return {item:items[saved.index], state:saved.state};
        }
        mode.addEventListener('change', () => {
            try { if (key) localStorage.setItem(key.replace('queue.v1.', 'defer.v1.'), mode.checked ? '1' : '0'); } catch {}
        });

        function button(label, action) {
            const control = element('button', label);
            control.type = 'button';
            control.addEventListener('click', () => {
                try { action(); }
                catch (error) { halt(error.message); }
            });
            return control;
        }
        const start = button('开始队列', launch);
        const pause = button('暂停', () => {
            if (active) automation.jobs[active.owner]?.toggle();
            update();
        });
        const stop = button('停止队列', () => halt('已停止，保留未完成的任务。', 'stop'));
        const retry = button('重新核对', () => wake(true));
        retry.hidden = true;
        const skip = button('跳过当前', skipCurrent);
        const clear = button('清空', () => {
            if (active || requesting || restoring || !items.length && !badData) return;
            if (Date.now() > confirmClear) {
                confirmClear = Date.now() + 3500;
                clear.textContent = '确认清空';
                return;
            }
            write([]);
            notice('队列已清空。');
            emit('clear', null, '队列已清空。');
        });
        toolbar.append(start, pause, stop, skip, retry, clear);
        view.append(preference, toolbar, status, list, hint);

        function account(save) {
            const trainer = save?.trainer;
            if (!isSeedPart(trainer?.id) || !isSeedPart(trainer?.since)) return '';
            return 'pokecatch-plugin.queue.v1.' + encodeURIComponent(JSON.stringify([trainer.id, trainer.since]));
        }
        function local() {
            try { return pcSnapshot(); }
            catch { return null; }
        }
        // Keep only a single-use handoff in this tab. A saved list alone never starts a job.
        function canReload() {
            return !!active && active.owner === automation.owner && automation.jobs[active.owner]?.paused === false;
        }
        function ordinaryAdventure(save) {
            const adv = save?.adv;
            return save?.team?.length && adv && !protectedAdventure(adv) &&
                document.querySelector('#screen-adventure.active') &&
                !document.querySelector('.title-fx, .cu-veil, body.launching, body.titled, #evt-pick.open, #screen-trade.active, #enemy-slot .enemy.in-ball');
        }
        function saveReturn(leaving) {
            if (!canReload()) return false;
            const save = local();
            if (!key || !raw || account(save) !== key || localStorage.getItem(key) !== raw) return false;
            if (!leaving && (!ordinaryAdventure(save) || runningPreviews.size)) return false;
            const state = checkpoint();
            sessionStorage.setItem(returnKey, JSON.stringify({key, raw, at:Date.now(), state}));
            return true;
        }
        window.addEventListener('pagehide', event => {
            if (event.persisted) return;
            try {
                sessionStorage.removeItem(returnKey);
                if (restoring) sessionStorage.setItem(returnKey, JSON.stringify(restoring));
                else saveReturn(true);
            } catch { /* A manual reload with unavailable storage leaves the list stopped. */ }
        });
        function takeReturn(automatic, timeout) {
            try {
                const stored = sessionStorage.getItem(returnKey);
                sessionStorage.removeItem(returnKey);
                if (!stored || (!automatic && performance.getEntriesByType?.('navigation')[0]?.type !== 'reload')) return;
                const entry = JSON.parse(stored);
                const age = Date.now() - entry.at;
                if (!Number.isFinite(entry.at) ||
                    typeof entry.key !== 'string' || !entry.key.startsWith('pokecatch-plugin.queue.v1.') ||
                    !entry.raw || typeof entry.raw !== 'string') return;
                if (age < 0 || age >= timeout) {
                    queueMicrotask(() => {
                        if (!active && account(local()) === entry.key) halt('刷新超时，未完成队列已保留，请手动开始。');
                    });
                    return;
                }
                restoring = entry;
                return entry.at;
            } catch { /* Missing or invalid handoff: require a manual start. */ }
        }
        function checkReturn(timeout) {
            if (!restoring) return false;
            try {
                const age = Date.now() - restoring.at;
                const trainer = account(local());
                if (age < 0 || age >= timeout) halt('等待游戏加载超时，请手动开始队列。');
                else if (automation.owner) halt('已开始其他任务，取消自动续跑。');
                else if ((trainer && trainer !== restoring.key) || localStorage.getItem(restoring.key) !== restoring.raw)
                    halt('账号或队列已变化，取消自动续跑。');
            } catch { halt('无法核对存档，请手动开始队列。'); }
            return !!restoring;
        }
        function resume() {
            if (!restoring) return;
            try {
                const save = local();
                if (!account(save) || !ordinaryAdventure(save) || document.querySelector('#modal-root.open')) return;
                const game = gameBuild();
                if (!game.build) return;
                if (game.problem) return halt('游戏版本尚未核对，未自动续跑。');
                sync(save);
                if (badData || key !== restoring.key || raw !== restoring.raw || !items.length)
                    return halt('队列已变化，取消自动续跑。');
                const {state} = restoring;
                restoring = null;
                launch(state);
            } catch (error) { halt('队列恢复失败 · ' + error.message); }
        }
        function notice(text) {
            status.textContent = text;
            update();
        }
        function write(next) {
            if (!key || account(local()) !== key || localStorage.getItem(key) !== raw)
                throw Error('账号或本地队列变化，请重新打开队列。');
            const text = next.length ? JSON.stringify(next) : null;
            if (text) localStorage.setItem(key, text);
            else localStorage.removeItem(key);
            raw = text;
            items = next;
            for (const item of deferred.keys()) if (!items.includes(item)) deferred.delete(item);
            badData = false;
            confirmClear = 0;
            draw();
        }
        function sync(save) {
            const next = account(save);
            const stored = next && localStorage.getItem(next) || null;
            if (next === key && raw === stored) return false;
            if (next !== key) {
                try { mode.checked = !next || localStorage.getItem(next.replace('queue.v1.', 'defer.v1.')) !== '0'; }
                catch { mode.checked = true; }
            }
            deferred.clear();
            key = next;
            raw = stored;
            badData = false;
            try {
                const data = JSON.parse(stored ?? '[]');
                if (!Array.isArray(data) || !data.every(item =>
                    item && Object.hasOwn(titles, item.owner) && typeof item.label === 'string' && item.config))
                    throw Error();
                items = data;
            } catch { items = []; badData = true; }
            draw();
            notice(badData ? '队列数据损坏，请清空后重新添加。' : '');
            return true;
        }
        function pending(save) {
            return items.filter(item => !handlers[item.owner]?.done(item.config, save));
        }
        function add(item) {
            if (active || requesting || restoring) throw Error('任务队列运行中，请先停止再编辑。');
            const save = local();
            sync(save);
            if (!key) throw Error('未能确认当前训练家，请先进入游戏。');
            if (badData) throw Error('请在任务队列页清空损坏的配置。');
            const next = pending(save);
            const handler = handlers[item.owner];
            if (handler.done(item.config, save)) throw Error('目标已完成，无须加入。');
            const signature = JSON.stringify(item.config);
            if (next.some(task => task.owner === item.owner && JSON.stringify(task.config) === signature))
                throw Error('这组目标已在任务队列中。');
            write([...next, JSON.parse(JSON.stringify(item))]);
            notice('已保存目标，点「开始队列」后按顺序执行。');
            return '已加入任务队列第 ' + items.length + ' 项 · ' + item.label;
        }
        function edit(item, delta) {
            if (active || requesting || restoring) return;
            const index = items.indexOf(item);
            if (index < 0) return;
            const next = items.slice();
            next.splice(index, 1);
            if (delta) next.splice(index + delta, 0, item);
            write(next);
            notice(delta ? '已调整顺序。' : '已移除该项。');
        }
        function draw() {
            list.replaceChildren();
            items.forEach((item, i) => {
                const row = element('div', undefined, 'mega-stone');
                const controls = element('div', undefined, 'toolbar');
                const up = button('上移', () => edit(item, -1));
                const down = button('下移', () => edit(item, 1));
                const remove = button('移除', () => edit(item, 0));
                up.disabled = i === 0;
                down.disabled = i === items.length - 1;
                controls.append(up, down, remove);
                controls.hidden = !!active || requesting || !!restoring;
                const prefix = (i + 1) + '. ' + titles[item.owner] + ' · ';
                let label;
                if (item.label.length > 36) {
                    label = element('details');
                    label.append(element('summary', prefix + item.label.slice(0, 18) + '…'), element('p', item.label, 'muted'));
                } else label = element('div', prefix + item.label);
                label.style.cssText = 'overflow-wrap:anywhere;padding:4px 0';
                if (active === item) label.className = 'egg-shiny';
                row.append(label, controls);
                const wait = deferred.get(item);
                if (wait) row.append(element('p', '顺延 · ' + wait.message, 'muted'));
                list.append(row);
            });
            if (!items.length) list.append(element('p', badData ? '当前配置不可用。' : '还没有待执行的任务。', 'muted'));
            update();
        }
        function update() {
            const job = active && automation.jobs[active.owner]?.read();
            start.hidden = clear.hidden = !!active || !!restoring;
            start.disabled = requesting || !items.length || !!automation.owner || !!badData;
            clear.disabled = requesting || !items.length && !badData;
            if (Date.now() > confirmClear) clear.textContent = '清空';
            stop.hidden = !active && !restoring;
            pause.hidden = !active;
            skip.hidden = !active || active === standby;
            retry.hidden = active !== standby;
            retry.disabled = waitPaused;
            mode.disabled = !!active || requesting || !!restoring || !key;
            if (restoring) {
                const text = '等待游戏加载并回到普通冒险，随后自动续跑。';
                if (status.textContent !== text) status.textContent = text;
            }
            pause.disabled = !job?.canPause;
            pause.textContent = job?.paused ? '继续' : '暂停';
            if (job) {
                const text = (job.paused ? '已暂停' : active === standby ? '等待中' : '执行中') + ' · ' + job.target + ' · ' + job.detail;
                if (status.textContent !== text) status.textContent = text;
            }
        }
        function halt(message, type = 'error') {
            restoring = null;
            const current = active;
            if (current === standby) releaseWait();
            if (current && automation.owner === current.owner) {
                active = null;
                handlers[current.owner].cancel();
            }
            active = null;
            deferred.clear();
            unlock?.();
            unlock = null;
            draw();
            notice(message);
            emit(type, current, message);
        }
        function guard(id, save) {
            if (!active || active.owner !== id) return true;
            try {
                if (account(save) === key && key && localStorage.getItem(key) === raw) return true;
            } catch { /* Stop before making another game action. */ }
            halt('账号、存档或本地队列变化，已停止。');
            return false;
        }
        function skipCurrent() {
            if (!active || active === standby || !guard(active.owner, local())) return;
            const previous = active;
            const paused = automation.jobs[previous.owner].paused;
            active = null;
            emit('skip', previous, '已跳过当前任务');
            handlers[previous.owner].cancel();
            write(items.filter(item => item !== previous));
            if (paused || !items.length) halt('已跳过该项，队列已停止。', 'stop');
            else advance();
        }
        function ended(id, success, message) {
            if (deferring || !active || active.owner !== id) return;
            if (!success) return halt((message || '当前任务停止。') + ' 队列已停止，未完成目标已保留。', /^已手动停止|^已停止自动刷石。|^已停止补图鉴。/.test(message || '') ? 'stop' : 'error');
            if (!guard(id, local())) return;
            const previous = active;
            active = null;
            try {
                write(items.filter(item => item !== previous));
                if (!items.length) halt('任务队列已完成。', 'complete');
                else queueMicrotask(advance);
            } catch (error) { halt(error.message); }
        }
        function advance(resumeState) {
            try {
                if (automation.owner || active) throw Error('请先停止其他自动任务。');
                const save = local();
                if (!key || key !== account(save) || localStorage.getItem(key) !== raw)
                    throw Error('账号或队列变化，已停止。');
                const next = pending(save);
                if (next.length !== items.length) write(next);
                if (!items.length) return halt('任务队列已完成。', 'complete');
                if (!resumeState && mode.checked && save?.team?.length && save.adv && !save.adv.tower &&
                    !save.adv.event && !save.adv.league && (protectedAdventure(save.adv) || document.hidden ||
                    document.querySelector('#modal-root.open, .cu-veil, #evt-pick.open, #enemy-slot .enemy.in-ball')))
                    return waitForConditions();
                if (!mode.checked && (save?.adv?.pending || save?.adv?.battle?.enemies?.some(enemy => enemy?.shiny) ||
                    document.querySelector('#modal-root.open, .cu-veil, #evt-pick.open, #enemy-slot .enemy.in-ball')))
                    throw Error('请先处理当前战斗或弹窗，再启动队列。');
                if (!save?.team?.length || !save.adv || save.adv.zone || save.adv.tower || save.adv.event ||
                    save.adv.league || document.hidden) throw Error('请配置队伍并回到普通冒险，再开始队列。');
                // A refresh never interrupts a running item just because a previously
                // skipped task became eligible while the page was loading.
                const previous = resumeState?.item;
                const order = previous && items.includes(previous) && previous !== items[0]
                    ? [previous, ...items.filter(item => item !== previous)] : items;
                for (const current of order) {
                    const wait = deferred.get(current);
                    if (wait?.at > Date.now()) continue;
                    const checkpoint = current === resumeState?.item ? resumeState.state : wait?.state;
                    const reason = mode.checked && handlers[current.owner].wait?.(current.config, save, checkpoint);
                    if (reason) {
                        rememberWait(current, reason, checkpoint);
                        continue;
                    }
                    deferred.delete(current);
                    active = current;
                    draw();
                    emit('start', current, '执行队列任务');
                    handlers[current.owner].run(current.config, save, checkpoint);
                    if (active !== current) return;
                    if (automation.owner !== current.owner) throw Error('无法启动该项，请重新核对条件。');
                    update();
                    return;
                }
                waitForConditions();
            } catch (error) { halt('队列已停止 · ' + error.message); }
        }
        function launch(checkpoint) {
            if (active || requesting || restoring || automation.owner || !items.length) return;
            if (sync(local())) return notice('账号或队列变化，请核对后再次开始。');
            const state = unpack(checkpoint);
            if (!navigator.locks?.request) return advance(state);
            requesting = true;
            draw();
            navigator.locks.request(key, {ifAvailable: true}, lock => {
                requesting = false;
                if (!lock) return halt('本账号的队列已在另一个页面运行。');
                return new Promise(resolve => { unlock = resolve; advance(state); });
            }).catch(() => { requesting = false; halt('无法锁定本机队列，请关闭其他游戏页面后再试。'); });
        }
        function refresh() {
            try {
                if (!active && !requesting) {
                    const save = local();
                    sync(save);
                    if (!restoring && save?.adv && !badData) {
                        const next = pending(save);
                        if (next.length !== items.length) write(next);
                    }
                }
                update();
            } catch (error) { halt('队列读取失败 · ' + error.message); }
        }
        automation.taskQueue = {add, guard, ended, canReload, saveReturn, takeReturn, checkReturn, resume,
            defer, stop: message => halt(message || '已停止队列。', message ? 'error' : 'stop'),
            get allowsDefer() { return mode.checked; },
            get deferring() { return deferring; },
            get currentLabel() {return active?.label || '';},
            get waitingForConditions() {
                return active === standby || !!handlers[automation.owner]?.waiting?.();
            },
            get restoring() { return !!restoring; },
            get requesting() { return requesting; },
            read: () => ({
            count: items.length, running: !!active, paused: !!active && !!automation.jobs[active.owner]?.paused,
            owner: active?.owner, waiting:active === standby,
        })};
        new MutationObserver(() => { if (!view.hidden) refresh(); }).observe(view, {attributes:true, attributeFilter:['hidden']});
        setInterval(() => {
            if (active && (automation.jobs[active.owner]?.paused || active.owner === 'dex' || active === standby) &&
                Date.now() - lastGuard >= 5000) {
                lastGuard = Date.now();
                guard(active.owner, local());
            }
            if (active === standby) wake();
            if (!view.hidden) update();
        }, 1000);
        window.addEventListener('storage', event => {
            if (event.key === key || event.key === null) {
                if (active) guard(active.owner, local());
                else if (!requesting) refresh();
            }
        });
        queueMicrotask(refresh);
    }

    // Pausing suspends only this script's actions. The underlying game can keep progressing.
    function registerAutoTask(automation, id, status, describe, options = {}) {
        let paused = false, account, warning = '';
        const notice = element('p', '', 'notice');
        notice.setAttribute('role', 'status');
        const message = options.message || '仅暂停插件操作，游戏仍会继续。';
        function identity() {
            try {
                const save = pcSnapshot();
                if (save) return JSON.stringify([save.trainer?.id, save.trainer?.since, gameBuild().build]);
            } catch { /* Keep this task paused until the save is readable. */ }
            return null;
        }
        const task = {
            get paused() { return paused; },
            start() {
                account = identity();
                automation.owner = id;
                automation.monitor?.begin(id);
                if (automation.monitor) automation.monitor.protect(id);
            },
            stop(success = false, message = '') {
                const owned = automation.owner === id;
                if (owned) {
                    automation.monitor?.end(id,success,message);
                    automation.owner = null;
                }
                if (paused) {
                    status.hidden = false;
                    notice.remove();
                }
                paused = false;
                warning = '';
                if (owned) automation.taskQueue?.ended(id, success, message);
            },
            read() {
                if (automation.owner !== id) return null;
                const info = describe();
                return {...info, paused, canPause: paused || info.canPause !== false,
                    detail: paused ? warning || message : info.detail || ''};
            },
            toggle(reason = '') {
                if (!task.read()?.canPause) return false;
                if (paused && automation.monitor) {
                    const blocked = automation.monitor.protectionReason();
                    if (blocked) { warning = notice.textContent = blocked; return false; }
                }
                if (paused && (!account || identity() !== account)) {
                    warning = '存档未就绪、账号或游戏版本已变化，仍保持暂停。请核对后重试或停止任务。';
                    notice.textContent = warning;
                    return false;
                }
                warning = paused ? '' : reason;
                paused = !paused;
                status.hidden = paused;
                if (paused) {
                    notice.textContent = '已暂停 · ' + (warning || message) + '在首页点「继续」恢复。';
                    status.after(notice);
                } else notice.remove();
                options.changed?.(paused);
                automation.monitor?.pause(id, paused, warning);
                return true;
            },
        };
        (automation.jobs ??= Object.create(null))[id] = task;
        return task;
    }

    function mountRoamer(controls, automation) {
        const BUTTON_ID = 'pokecatch-roamer-restart';
        const ROAMERS = new Map([
            [243, { name: '雷公', region: 'johto' }],
            [244, { name: '炎帝', region: 'johto' }],
            [245, { name: '水君', region: 'johto' }],
            [380, { name: '拉帝亚斯', region: 'hoenn' }],
            [381, { name: '拉帝欧斯', region: 'hoenn' }],
            [481, { name: '艾姆利多', region: 'sinnoh' }],
            [641, { name: '龙卷云', region: 'unova' }],
            [642, { name: '雷电云', region: 'unova' }],
        ]);
        const ESCAPE_MESSAGES = {
            'zh-Hans': ['糟糕！{mon}挣脱了！它还在附近徘徊……'],
            'zh-Hant': ['糟糕！{mon}掙脫了！它還在附近徘徊……'],
            en: ["Oh no! {mon} broke free! It's still roaming around here…"],
            fr: ["Oh non ! {mon} s'est libéré ! Il rôde encore dans le coin…"],
            es: ['¡Oh, no! ¡{mon} se ha liberado! Sigue merodeando por aquí…'],
            de: ['Oh nein! {mon} hat sich befreit! Es streift noch hier herum…'],
            ja: ['ああっ！ {mon}がボールから出てしまった！ まだこのあたりを徘徊している…'],
            ko: [
                '이런! {mon}이 볼에서 나왔다! 아직 이 근처를 배회하고 있어…',
                '이런! {mon}가 볼에서 나왔다! 아직 이 근처를 배회하고 있어…',
            ],
        };
        const FIXED_ESCAPE_MESSAGES = {
            'zh-Hans': ['糟糕！{mon}挣脱后逃走了！'],
            en: ["Oh no! {mon} broke free and fled!"],
            fr: ["Oh non ! {mon} s'est libéré et s'enfuit !"],
        };

        const CAPTURE_MESSAGES = {
            'zh-Hans': ['好耶！收服了{mon}！'],
            'zh-Hant': ['好耶！收服了{mon}！'],
            en: ['Gotcha! {mon} was caught!'],
            fr: ['Gotcha ! {mon} est capturé !'],
            es: ['¡Ya está! ¡{mon} ha sido capturado!'],
            de: ['Toll! {mon} wurde gefangen!'],
            ja: ['やったー！ {mon}を捕まえたぞ！'],
            ko: ['신난다! {mon}을 잡았다!', '신난다! {mon}를 잡았다!'],
        };

        const MAP_LABELS = {
            'zh-Hans': ['{mon}在这里徘徊'],
            'zh-Hant': ['{mon}在這裡徘徊'],
            en: ['{mon} is roaming here'],
            fr: ['{mon} rôde ici'],
            es: ['{mon} merodea por aquí'],
            de: ['{mon} streift hier umher'],
            ja: ['{mon}がこのあたりを徘徊している'],
            ko: ['{mon}이 이 근처를 배회하고 있어', '{mon}가 이 근처를 배회하고 있어'],
        };

        function normalize(text) {
            return text.normalize('NFKC').replace(/\s+/g, ' ').trim();
        }

        function matchesMessage(templates, name, message) {
            // Untranslated game messages can still be displayed in French or English.
            const variants = [...(templates[document.documentElement.lang] ?? []), ...templates.fr, ...templates.en];
            return variants.some(template => normalize(template.replace('{mon}', () => name)) === message);
        }

        function spriteSpecies(image) {
            const src = image?.getAttribute('src') ?? '';
            const match = /(?:^|\/)assets\/pokemon\/(?:(?:art|anim|shiny|still)\/)*(\d+)\.(?:png|gif)(?:[?#].*)?$/i.exec(src);
            return match ? Number(match[1]) : null;
        }

        function battleEnemy(adventure) {
            return adventure?.querySelector('#enemy-slot .enemy.in-ball[data-uid]:not(.fxclone)')
                ?? adventure?.querySelector('#enemy-slot .enemy[data-uid]:not(.fxclone)');
        }

        function battleSpecies(enemy, save) {
            if (!enemy) return null;
            const species = spriteSpecies(enemy.querySelector('.wrap img'));
            if (species !== null) return species;

            const enemies = save?.adv?.battle?.enemies;
            if (!enemy.dataset.uid || !Array.isArray(enemies)) return null;
            const savedEnemy = enemies.find(mon => mon?.uid === enemy.dataset.uid);
            return Number.isSafeInteger(savedEnemy?.id) ? savedEnemy.id : null;
        }

        function savedRoamerChapter(save, id) {
            const chapter = save?.roam?.at?.[id]?.ch;
            return Number.isSafeInteger(chapter) && chapter >= 0 ? chapter : null;
        }

        function findRoamer(map, target) {
            const matches = Array.from(map.querySelectorAll('button.mp-row.rm-here[data-ch]'))
                .map(row => ({ row, id: rowSpecies(row) }))
                .filter(({row, id}) => {
                    if (target.id !== null && id !== null) return id === target.id;
                    const label = row.querySelector('.rm-pill')?.getAttribute('title') ?? '';
                    return matchesMessage(MAP_LABELS, target.name, normalize(label));
                });
            if (matches.length !== 1) return null;
            target.id ??= matches[0].id;
            return matches[0].row;
        }

        function fixedZoneRows(map) {
            return Array.from(map.querySelectorAll('button.mp-row.lz-open:not(.lz-closed)[data-ch^="Z"]'));
        }

        function rowSpecies(row) {
            return spriteSpecies(row.querySelector('.bd .mp-ev img'));
        }

        function rowTitle(row) {
            const heading = row.querySelector('.t > b')?.cloneNode(true);
            heading?.querySelector('.rm-pill')?.remove();
            return heading?.textContent.trim() ?? '';
        }

        function chapterName(row) {
            const number = row.querySelector('.n')?.textContent.trim();
            return [number, rowTitle(row)].filter(Boolean).join(' · ') || `章节 ${row.dataset.ch}`;
        }

        function scanMap(save) {
            try {
                const initial = openMap();
                if (!initial) return null;
                const entries = new Map();
                const regions = new Map(Array.from(initial.map.querySelectorAll('button.rg.open[data-rg]'),
                    button => [button.dataset.rg, button.querySelector('.rg-top b')?.textContent.trim()]));
                for (const [region, regionName] of regions) {
                    const currentMap = document.querySelector('#screen-map.active #map-root');
                    if (!currentMap) break;
                    const map = selectMapRegion(currentMap, region);
                    if (!map) continue;
                    const chapters = Array.from(map.querySelectorAll('button.mp-row:not(.locked)[data-ch]'))
                        .filter(row => /^\d+$/.test(row.dataset.ch))
                        .map(row => ({value: row.dataset.ch, label: chapterName(row)}));
                    for (const [id, roamer] of ROAMERS) {
                        if (roamer.region !== region || wasCaptured(save, id)) continue;
                        const row = findRoamer(map, { id, ...roamer });
                        const chapter = chapters.find(item => item.value === row?.dataset.ch);
                        if (chapter) entries.set(id, {id, ...roamer, chapters, location: chapter.label});
                    }
                    for (const row of fixedZoneRows(map)) {
                        const zone = /^Z(\d+)$/.exec(row.dataset.ch);
                        const id = rowSpecies(row);
                        const name = rowTitle(row);
                        if (!zone || id === null || !name || wasCaptured(save, id)) continue;
                        const location = regionName ? `${regionName} · 固定传说区域` : '固定传说区域';
                        entries.set(id, {id, name, region, zoneId: Number(zone[1]), location});
                    }
                }
                return entries;
            } finally {
                closeMap();
            }
        }

        function navigateToRoamer(adventure, target, retryIfHere, savedChapter) {
            try {
                const result = openMap(target.region);
                if (!result) return 'unavailable';
                const {map, currentChapter = String(savedChapter ?? '')} = result;
                if (target.zoneId != null) {
                    const row = fixedZoneRows(map).find(item =>
                        item.dataset.ch === `Z${target.zoneId}` && rowSpecies(item) === target.id);
                    if (!row) return 'unavailable';
                    row.click();
                    const action = map.querySelector(`button.mp-go[data-zone="${target.zoneId}"]:not([data-tier])`);
                    if (!isVisible(action)) return 'unavailable';
                    action.click();
                    return adventure.classList.contains('active') ? 'zone' : 'unavailable';
                }
                const destination = target.startChapter != null
                    ? map.querySelector(`button.mp-row:not(.locked)[data-ch="${target.startChapter}"]`)
                    : findRoamer(map, target);
                const chapter = destination?.dataset.ch;
                if (!currentChapter || !chapter || !/^\d+$/.test(chapter)) return 'unavailable';
                const sameChapter = chapter === currentChapter;
                if (sameChapter && !retryIfHere) return 'here';

                return clickChapter(map, destination, chapter, sameChapter) && adventure.classList.contains('active')
                    ? (sameChapter ? 'restarted' : 'moved') : 'unavailable';
            } finally {
                closeMap();
            }
        }

        function mount() {
            const toggle = document.createElement('button');
            toggle.id = BUTTON_ID;
            toggle.type = 'button';
            toggle.className = 'btn small';
            toggle.style.display = 'inline-grid';
            const toggleLabel = document.createElement('span');
            const missedLabel = document.createElement('small');
            toggle.append(toggleLabel, missedLabel);
            const settings = element('div', undefined, 'roamer-settings');
            const species = element('select');
            species.setAttribute('aria-label', '未捕获神兽');
            const chapterPicker = element('select');
            chapterPicker.setAttribute('aria-label', '起始章节');
            const loadTargets = element('button', '读取可捕获神兽');
            loadTargets.type = 'button';
            const addTarget = element('button', '加入捕获队列');
            addTarget.type = 'button';
            const queueList = element('ol', undefined, 'roamer-queue');
            queueList.setAttribute('aria-label', '捕获队列');
            let queue = [], prior = null, pendingZones = false;
            let available = new Map();
            const settingsStatus = element('p', undefined, 'muted');
            settingsStatus.setAttribute('role', 'status');

            function appendOption(select, value, label) {
                const option = element('option', label);
                option.value = value;
                select.append(option);
            }

            const speciesLabel = element('label', '未捕获神兽');
            speciesLabel.append(species);
            const chapterLabel = element('label', '起始章节');
            chapterLabel.append(chapterPicker);
            settings.append(speciesLabel, chapterLabel, addTarget);
            controls.replaceChildren(loadTargets, settingsStatus, settings, queueList, toggle);
            const schedule = queueTaskButton(automation, 'roamer', settingsStatus, () => {
                const list = queue.length ? queue : [selectedTarget()].filter(Boolean);
                if (!list.length) throw Error('请先选择未捕获的神兽。');
                return {
                    label: list.map(row => row.name + (row.startChapter == null ? '' : '（' + row.chapterLabel + '）')).join('、'),
                    config: list.map(row => ({id:row.id, startChapter:row.startChapter, zoneId:row.zoneId})),
                };
            });
            controls.append(schedule);

            function resetChapters() {
                chapterPicker.replaceChildren();
                const entry = available.get(Number(species.value));
                chapterLabel.hidden = !entry?.chapters;
                if (!entry?.chapters) return;
                appendOption(chapterPicker, '', '直接跟随当前位置');
                for (const {value, label} of entry.chapters) appendOption(chapterPicker, value, label);
            }

            function renderAvailable() {
                const previous = species.value;
                species.replaceChildren();
                appendOption(species, '', '选择神兽');
                for (const entry of available.values()) {
                    appendOption(species, String(entry.id), `${entry.name} · ${entry.location}`);
                }
                if (available.has(Number(previous))) species.value = previous;
                settings.hidden = available.size === 0;
                resetChapters();
            }

            let enabled = false;
            let target = null;
            let log = null;
            let lastLog = '';
            let lastLogName = null;
            let lastFailedUid = null;
            let lastSaveText;
            let snapshot = null;
            let missedCount = 0;
            let total = 0;
            const taskControl = registerAutoTask(automation, 'roamer', settingsStatus, () => ({
                title: '指定神兽捕获', target: target?.name || '等待目标',
                detail: '未捕获 ' + missedCount + ' 次 · ' + (target?.chapterLabel || '跟随当前位置'),
                progress: [total - queue.length, total], queue: queue.map(item => item.name),
            }), {changed(paused) {
                if (!paused && target) target.nextAttemptAt = 0;
                renderQueue();
                showToggle();
            }});

            function selectedTarget() {
                const entry = available.get(Number(species.value));
                if (!entry) return null;
                const option = chapterPicker.selectedOptions[0];
                const startChapter = option?.value ? Number(option.value) : null;
                return { ...entry, startChapter, chapterLabel: option?.textContent ?? entry.location };
            }

            function beginTarget(entry) {
                return { ...entry, restartPending: false, started: !!entry.tracking, nextAttemptAt: 0 };
            }

            function removeCaptured(save) {
                for (const id of available.keys()) {
                    if (wasCaptured(save, id)) available.delete(id);
                }
                for (let i = queue.length - 1; i >= 0; i--) {
                    if (wasCaptured(save, queue[i].id)) queue.splice(i, 1);
                }
            }

            function renderQueue() {
                queueList.replaceChildren();
                queueList.hidden = queue.length === 0;
                for (const [index, entry] of queue.entries()) {
                    const current = enabled && entry.id === target?.id ? (taskControl.paused ? '已暂停 · ' : '正在捕获 · ') : '';
                    const row = element('li', `${current}${entry.name} · ${entry.chapterLabel}`);
                    const remove = element('button', '移除');
                    remove.type = 'button';
                    remove.disabled = enabled;
                    remove.setAttribute('aria-label', `从队列移除${entry.name}`);
                    remove.addEventListener('click', () => {
                        queue.splice(index, 1);
                        renderQueue();
                        showToggle();
                    });
                    row.append(remove);
                    queueList.append(row);
                }
            }

            function showToggle(label = '') {
                const caption = label || (enabled ? '停止捕获' : '开始捕获');
                if (toggleLabel.textContent !== caption) toggleLabel.textContent = caption;
                const missed = `未捕获 ${missedCount} 次`;
                if (missedLabel.textContent !== missed) missedLabel.textContent = missed;
                toggle.setAttribute('aria-pressed', String(enabled));
                toggle.title = enabled ? '点击停止捕获' : '按队列顺序捕获未拥有的神兽';
                toggle.disabled = !enabled && !queue.length && !species.value;
                species.disabled = enabled;
                chapterPicker.disabled = enabled || !species.value;
                loadTargets.disabled = enabled;
                addTarget.disabled = enabled || !species.value;
                schedule.disabled = enabled || !queue.length && !species.value;
            }

            function readSave() {
                try {
                    const raw = localStorage.getItem(SAVE_KEY);
                    if (raw !== lastSaveText) {
                        lastSaveText = raw;
                        snapshot = raw ? pcSnapshot(raw) : null;
                    }
                } catch {
                    snapshot = null;
                }
                return snapshot;
            }

            function finishCapture() {
                const name = target.name;
                available.delete(target.id);
                queue.shift();
                removeCaptured(readSave());
                target = queue.length ? beginTarget(queue[0]) : null;
                enabled = Boolean(target);
                if (!enabled) {
                    if (pendingZones && automation.taskQueue?.defer?.('roamer', '等待其余神兽区域开放')) return;
                    restoreDraft();
                    taskControl.stop(true);
                }
                renderAvailable();
                renderQueue();
                showToggle(target ? `已捕捉${name}，接着捕获${target.name}` : `已捕捉：${name}`);
            }

            function checkLocation() {
                if (!target || taskControl.paused || document.hidden) return;

                const save = readSave();
                if (automation.taskQueue?.guard('roamer', save) === false || automation.monitor?.protect('roamer',save)) return;
                if (!save) return;
                if (wasCaptured(save, target.id)) {
                    finishCapture();
                    return;
                }
                if (target.confirmBy) {
                    if (Date.now() > target.confirmBy) cancelCapture('未能从存档确认捕获，请稍后重试。');
                    return;
                }
                const adventure = document.getElementById('screen-adventure');
                if (!adventure?.classList.contains('active')) return;
                const state = save?.adv;
                if (state?.zone || state?.league || state?.tower || state?.event
                    || document.querySelector('#modal-root.open')) return;

                const now = Date.now();
                if (now < target.nextAttemptAt) return;

                const starting = target.startChapter != null;
                const enemy = battleEnemy(adventure);
                if (enemy?.classList.contains('in-ball')
                    && (!target.restartPending || enemy.dataset.uid !== target.failedUid)) return;
                const chapter = savedRoamerChapter(save, target.id);
                if (target.zoneId == null && !target.restartPending && !starting) {
                    if (battleSpecies(enemy, save) === target.id) {
                        target.started = true;
                        return;
                    }
                    if (target.started && chapter !== null && chapter === state?.chapter) {
                        showToggle(`在本章追踪：${target.name}`);
                        return;
                    }
                }
                target.nextAttemptAt = now + 8000;
                // Starting a fresh chapter run lets the game schedule an encounter that moved here mid-run.
                const retryIfHere = target.restartPending || (target.zoneId == null && !target.started);
                const result = navigateToRoamer(adventure, target, retryIfHere, state?.chapter);
                if (result === 'unavailable') {
                    const waiting = target.zoneId != null || starting ? '等待区域可进入' : '位置待核对';
                    target.unavailable = true;
                    if (automation.taskQueue?.defer?.('roamer', target.name + ' · ' + waiting)) return;
                    showToggle(`${target.name}：${waiting}`);
                    return;
                }
                target.unavailable = false;
                target.started = true;
                if (starting) {
                    target.startChapter = null;
                    target.nextAttemptAt = now + 2000;
                    showToggle(`已到起始章节：${target.name}`);
                    return;
                }
                target.restartPending = false;
                if (result === 'zone') {
                    showToggle(`已进入固定区域：${target.name}`);
                    return;
                }
                const status = result === 'moved' ? '已换章' : result === 'restarted' ? '已重开' : '追踪中';
                showToggle(`${status}：${target.name}`);
            }

            function readLog() {
                if (!log) return;
                // With reduced capture animations, the game appends a probability to the same log line.
                const message = normalize(log.textContent).replace(/\s*\(\d+\s*%\)$/, '');
                const nameNode = log.querySelector('b');
                if (message === lastLog && nameNode === lastLogName) return;
                lastLog = message;
                lastLogName = nameNode;
                const adventure = document.getElementById('screen-adventure');
                if (!target || taskControl.paused || document.hidden || !adventure?.classList.contains('active')) return;

                const name = nameNode?.textContent.trim();
                const fixed = target.zoneId != null;
                if (!name) return;
                const captured = matchesMessage(CAPTURE_MESSAGES, name, message);
                if (!captured && !matchesMessage(fixed ? FIXED_ESCAPE_MESSAGES : ESCAPE_MESSAGES, name, message)) return;
                const save = readSave();
                if (automation.taskQueue?.guard('roamer', save) === false || automation.monitor?.protect('roamer',save)) return;
                const enemy = battleEnemy(adventure);
                const id = battleSpecies(enemy, save);
                const matchesTarget = id === null ? target.name === name : target.id === id;
                if (!matchesTarget) return;
                if (captured) {
                    if (prior && !wasCaptured(save, target.id)) {
                        target.confirmBy = Date.now() + 30000;
                        showToggle('等待存档确认捕获');
                        return;
                    }
                    finishCapture();
                    return;
                }
                const failedUid = enemy?.dataset.uid ?? null;
                if (failedUid ? failedUid === lastFailedUid : target.restartPending) return;
                if (wasCaptured(save, target.id)) return;

                lastFailedUid = failedUid;
                missedCount += 1;
                if (fixed) {
                    showToggle(`继续挑战：${target.name}`);
                    return;
                }
                Object.assign(target, {name, failedUid, startChapter: null, restartPending: true, nextAttemptAt: 0});
                showToggle(`${name}：准备重开`);
                checkLocation();
            }

            const observer = new MutationObserver(readLog);
            function bindLog() {
                const next = document.querySelector('#screen-adventure #battle-log');
                if (next === log) return;
                observer.disconnect();
                log = next;
                if (log) {
                    readLog();
                    observer.observe(log, { childList: true, subtree: true, characterData: true });
                }
            }

            species.addEventListener('change', () => {
                resetChapters();
                showToggle();
            });
            addTarget.addEventListener('click', () => {
                const entry = selectedTarget();
                if (!entry) return;
                if (wasCaptured(readSave(), entry.id)) {
                    available.delete(entry.id);
                    renderAvailable();
                    showToggle();
                    settingsStatus.textContent = `${entry.name}已捕捉，已从可选列表移除。`;
                    return;
                }
                const index = queue.findIndex(item => item.id === entry.id);
                if (index === -1) queue.push(entry);
                else queue[index] = entry;
                settingsStatus.textContent = `已加入${entry.name}。将按加入顺序捕获。`;
                renderQueue();
                showToggle();
            });
            loadTargets.addEventListener('click', () => {
                if (automation.owner && automation.owner !== 'roamer') {
                    settingsStatus.textContent = '请先停止当前的自动任务。';
                    return;
                }
                const save = readSave();
                if (!save) {
                    settingsStatus.textContent = '未读到本地存档。';
                    return;
                }
                const state = save.adv;
                if (!document.querySelector('#screen-adventure.active')
                    || state?.zone || state?.league || state?.tower || state?.event
                    || document.querySelector('#modal-root.open')
                    || battleEnemy(document.getElementById('screen-adventure'))?.classList.contains('in-ball')) {
                    settingsStatus.textContent = '请在普通冒险章节中读取地图。';
                    return;
                }
                const candidates = scanMap(save);
                if (!candidates) {
                    settingsStatus.textContent = '暂时无法读取章节地图。';
                    return;
                }
                available = candidates;
                removeCaptured(save);
                renderAvailable();
                renderQueue();
                showToggle();
                settingsStatus.textContent = available.size
                    ? `${available.size} 只未捕获神兽目前可进入。选中后可加入队列。`
                    : '当前没有可进入的未捕获神兽。';
            });
            function restoreDraft() {
                if (!prior) return;
                ({queue, available} = prior);
                pendingZones = false;
                prior = null;
                removeCaptured(readSave());
            }
            function cancelCapture(message) {
                enabled = false;
                target = null;
                restoreDraft();
                taskControl.stop(false, message);
                renderAvailable();
                renderQueue();
                showToggle();
                settingsStatus.textContent = message;
            }
            (automation.queueHandlers ??= Object.create(null)).roamer = {
                done: (config, save) => config.length && config.every(row => wasCaptured(save, row.id)),
                waiting: () => !!target?.unavailable,
                checkpoint: () => target?.started && target.zoneId == null && target.startChapter == null && !target.restartPending
                    ? {tracking:target.id} : null,
                run(config, save, checkpoint) {
                    if (!Array.isArray(config) || !config.length || document.querySelector('#modal-root.open, .cu-veil, #enemy-slot .enemy.in-ball')
                        || !document.querySelector('#screen-adventure.active')) throw Error('请回到普通冒险并处理游戏弹窗。');
                    const options = scanMap(save);
                    if (!options) throw Error('暂时无法读取章节地图。');
                    const todo = config.filter(row => !wasCaptured(save, row.id));
                    const list = todo.map(row => {
                        const entry = options.get(row.id);
                        if (!entry && automation.taskQueue?.allowsDefer && Number.isSafeInteger(row.id) &&
                            (ROAMERS.has(row.id) || Number.isSafeInteger(row.zoneId))) return null;
                        const tracking = checkpoint?.tracking === row.id;
                        const startChapter = tracking ? null : row.startChapter;
                        const chapter = entry?.chapters?.find(c => Number(c.value) === startChapter);
                        if (!entry || entry.zoneId !== row.zoneId || (startChapter != null && !chapter))
                            throw Error('神兽或起始章节当前不可进入。');
                        return {...entry, tracking, startChapter, chapterLabel:chapter?.label ?? entry.location};
                    }).filter(Boolean);
                    if (!list.length && todo.length && automation.taskQueue?.defer?.('roamer', '等待神兽区域开放')) return;
                    if (!list.length) throw Error('无法确认神兽目标。');
                    pendingZones = list.length !== todo.length;
                    prior = {queue, available};
                    queue = list;
                    available = options;
                    changeCapture();
                },
                cancel: () => cancelCapture('已停止队列捕获。'),
            };
            function changeCapture() {
                const nextEnabled = !enabled;
                if (nextEnabled && automation.owner && automation.owner !== 'roamer') {
                    settingsStatus.textContent = '同一时间只能运行一个自动任务，请先停止当前任务。';
                    return;
                }
                enabled = false;
                target = null;
                missedCount = 0;
                lastFailedUid = null;
                bindLog();
                readLog();
                if (nextEnabled) {
                    const picked = selectedTarget();
                    if (!queue.length && picked) queue.push(picked);
                    removeCaptured(readSave());
                    if (queue.length) {
                        target = beginTarget(queue[0]);
                        enabled = true;
                        total = queue.length;
                        taskControl.start();
                    }
                    renderAvailable();
                } else if (automation.owner === 'roamer') {
                    restoreDraft();
                    renderAvailable();
                    taskControl.stop(false, '已手动停止神兽捕获。');
                }
                renderQueue();
                showToggle(target ? `捕获目标：${target.name}` : '');
                checkLocation();
            }
            toggle.addEventListener('click', changeCapture);
            renderAvailable();
            showToggle();
            renderQueue();
            setInterval(() => {
                if (!enabled || taskControl.paused) return;
                bindLog();
                checkLocation();
            }, 1000);
        }

        mount();
    }

    // Chapter indices, climate weights and daily encounter locations verified against this game build.
    const SPECIAL_BUILDS = new Set(['355cbfe644', 'c6e894e455', 'f0f2fa4e23', 'f382fb907a', 'e7d3b7b937', '6cf4932077', 'd9070633e4', '79501d32e8', '95859f460f', 'fa3dcbd8be', 'f203bbb4dc', '034c45c134', 'e530fce102', 'fa7b96559e', '92755728eb', 'd20503364b', '3436114ef2', '9f43635c66', '37a8208445', '4eaade859c', 'a41f22be20', '55e31666b6', '4bd0f36131', '6b99d81123', 'a4eb46b02e', '05fe34b6d4', '19aec1c39b', '6a9833760e', '451f56eae2', '8735c5e80f', 'b695578207', '90a6c5cd92', '9b948e175f', '7b8dd08ea8', '6f2c3ea644', 'be9b7301f7', 'f357727372', '8820ddabc4', '97fdc92520', '8154cba652', 'fa3f4f3376', '73dc76a357', 'bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const HONEY_BURMY_FORMS = new Map([
        [412, '结草儿（草木蓑衣）'],
        [41201, '结草儿（砂土蓑衣）'],
        [41202, '结草儿（垃圾蓑衣）'],
    ]);
    const SPIRITOMB_GHOSTS = new Map([
        [92, '鬼斯'], [93, '鬼斯通'], [94, '耿鬼'], [200, '梦妖'], [429, '梦妖魔'], [302, '勾魂眼'],
        [353, '怨影娃娃'], [354, '诅咒娃娃'], [355, '夜巡灵'], [356, '彷徨夜灵'], [477, '黑夜魔灵'],
        [292, '脱壳忍者'], [425, '飘飘球'], [426, '随风球'], [478, '雪妖女'], [479, '普通洛托姆'],
    ]);
    const SPECIAL_CONDITION_BUILDS = new Set(['34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const SPECIAL_TARGETS = [
        {id: 442, name: '花岩怪', region: 'sinnoh', chapter: 51, place: '御灵塔'},
        {id: 637, name: '火神蛾', region: 'unova', chapter: 69, place: '荒野名胜区',
            site: 'Désert Délassant', climate: {sand: 5, sun: 1}},
        {id: 479, name: '普通洛托姆', region: 'sinnoh', chapter: 49, once: 'rotom-tv', timing: 'night', place: '森之洋馆'},
        {id: 47904, name: '旋转洛托姆', region: 'sinnoh', chapter: 49, once: 'rotom-fan', place: '山谷发电厂',
            skies: ['storm'], climate: {storm: 2, rain: 2, sun: .25}},
        {id: 47902, name: '清洗洛托姆', region: 'sinnoh', chapter: 52, once: 'rotom-wash', place: '213号道路',
            skies: ['rain', 'storm'], climate: {sun: 1.5, rain: 1, storm: .5}},
        {id: 47905, name: '切割洛托姆', region: 'sinnoh', chapter: 52, once: 'rotom-mow', timing: 'day', place: '奖杯庭院'},
        {id: 47903, name: '结冰洛托姆', region: 'sinnoh', chapter: 55, once: 'rotom-frost', timing: 'night', place: '217号道路',
            skies: ['blizzard'], climate: {blizzard: 6, snow: 2}},
        {id: 47901, name: '加热洛托姆', region: 'sinnoh', chapter: 65, once: 'rotom-heat', place: '227号道路',
            skies: ['ash', 'sun'], climate: {ash: 3, sun: .5}},
        {id: 610, name: '牙牙任务', region: 'unova', chapter: 72, once: 'axew-nest', place: '吹寄洞穴', item: 'axew-fang'},
        {id: 349, name: '丑丑鱼（丰缘）', region: 'hoenn', daily: 'hoenn'},
        {id: 349, name: '丑丑鱼（神奥）', region: 'sinnoh', daily: 'sinnoh'},
        ...[...HONEY_BURMY_FORMS, [415, '三蜜蜂'], [420, '樱花宝'], [265, '刺尾虫'],
            [190, '长尾怪手'], [214, '赫拉克罗斯'], [446, '小卡比兽']].map(([id, name]) =>
            ({id, name: '蜂蜜树 · ' + name, region: 'sinnoh', daily: 'honey'})),
    ];

    const QUEST_EGG_GIFTS = new Map([
        [442, 'spiritomb'],
        ...SPECIAL_TARGETS.filter(target => target.once?.startsWith('rotom-')).map(({id, once}) => [id, once]),
    ]);

    const SPECIAL_CHAPTER_CLIMATES = {
        69: {sand: 9, sun: 2},
        0: {rain: 7, storm: 1.5},
        1: {rain: 7, snow: 1, storm: 2},
        4: {rain: 8, storm: 2},
        31: {rain: 8, sun: 8, storm: 2},
        34: {rain: 4, sun: 7, storm: 1.5, ash: 4},
        38: {rain: 8, sun: 5, storm: 2, fog: 3, snow: 1},
        39: {rain: 6, sun: 5, storm: 1.5},
        49: {rain: 16, sun: 4.75, storm: 5},
        52: {rain: 20, sun: 5.5, storm: 3, fog: 2},
        55: {snow: 16, blizzard: 17},
        65: {rain: 5, sun: 2.5, snow: 2, storm: 1.5, ash: 3, sand: 4},
    };
    const WEATHER_NAMES = {rain: '雨', storm: '雷雨', sun: '烈日', snow: '雪', blizzard: '暴风雪', ash: '火山灰', sand: '沙暴', fog: '雾'};
    const WEATHER_FALLBACKS = {rain: ['snow'], storm: ['rain', 'snow'], snow: ['rain', 'blizzard'], blizzard: ['snow', 'rain']};
    const DAILY_SITES = {
        hoenn: [
            ['Route 119|rse:hoenn-route-119-area', 37, '119号道路'],
            ['Route 120|rse:hoenn-route-120-area', 37, '120号道路'],
            ['Route 118|rse:hoenn-route-118-area', 37, '118号道路'],
            ['Route 117|rse:hoenn-route-117-area', 34, '117号道路'],
            ['Route 114|rse:hoenn-route-114-area', 35, '114号道路'],
        ],
        sinnoh: [['Mont Couronné|dppt:mt-coronet-1f-route-207+dppt:mt-coronet-b1f', 50, '天冠山']],
        honey: [
            ['Route 205 (sud)', 49, '205号道路南段'], ['Route 206', 50, '206号道路', 41201],
            ['Route 208', 50, '208号道路'], ['Route 209', 51, '209号道路'],
            ['Route 210 (sud)', 51, '210号道路南段'], ['Route 211', 53, '211号道路', 41201],
            ['Route 212 (nord)', 52, '212号道路北段'], ['Route 214', 52, '214号道路'],
            ['Route 215', 51, '215号道路'], ['Route 218', 53, '218号道路'],
            ['Pré de Floraville', 49, '花苑花田'], ['Les Éoliennes', 49, '山谷发电厂'],
            ['Forêt Vestigion', 49, '百代森林'], ['Square Paisible', 50, '互动广场', 41202],
        ],
    };
    const HONEY_START_DAY = Date.UTC(2026, 10, 2) / 86400000;
    const HONEY_RARE_GROUPS = [[13], [1, 5]];
    const HONEY_CALENDAR = [];
    const HONEY_RARE_TIMES = [HONEY_START_DAY + 2, HONEY_START_DAY + 5];
    const HONEY_RARE_VISITS = [0, 0];
    const HONEY_REGULAR = DAILY_SITES.honey.map((_, index) => index)
        .filter(index => !HONEY_RARE_GROUPS.some(group => group.includes(index)));
    let honeyRegularPicks = 0;
    let honeyRound = [];
    const PARIS_DATE = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit'});

    function parisDateParts(now) {
        return Object.fromEntries(PARIS_DATE.formatToParts(now).map(part => [part.type, part.value]));
    }

    function honeyRoll(value) {
        value = Math.imul(value ^ value >>> 16, 2146121005);
        value = Math.imul(value ^ value >>> 15, 2221713035);
        return ((value ^ value >>> 16) >>> 0) / 4294967296;
    }

    function dailySite(kind, now) {
        const date = parisDateParts(now);
        const day = Date.UTC(Number(date.year), Number(date.month) - 1, Number(date.day)) / 86400000;
        const sites = DAILY_SITES[kind];
        if (kind !== 'honey' || day < HONEY_START_DAY) {
            return sites[(Math.imul(day, 2654435761) >>> 0) % sites.length];
        }

        // The ordinary sites shuffle without repetition. The game schedules two rare groups separately.
        for (let date = HONEY_START_DAY + HONEY_CALENDAR.length; date <= day; date++) {
            const rare = HONEY_RARE_TIMES.indexOf(date);
            if (rare >= 0) {
                const group = HONEY_RARE_GROUPS[rare];
                const visit = HONEY_RARE_VISITS[rare]++;
                HONEY_CALENDAR.push(group[visit % group.length]);
                let next = date + 7 + Math.floor(honeyRoll(rare * 7919 + visit * 104729 + 1) * 8);
                if (HONEY_RARE_TIMES.includes(next)) next += next - date < 14 ? 1 : -1;
                HONEY_RARE_TIMES[rare] = next;
                continue;
            }
            if (honeyRound.length === 0) {
                const round = Math.floor(honeyRegularPicks / HONEY_REGULAR.length);
                honeyRound = [...HONEY_REGULAR];
                for (let i = honeyRound.length - 1; i > 0; i--) {
                    const j = Math.floor(honeyRoll(round * 31337 + i * 7 + 2) * (i + 1));
                    [honeyRound[i], honeyRound[j]] = [honeyRound[j], honeyRound[i]];
                }
                if (honeyRound[0] === HONEY_CALENDAR.at(-1)) [honeyRound[0], honeyRound[1]] = [honeyRound[1], honeyRound[0]];
            }
            honeyRegularPicks++;
            HONEY_CALENDAR.push(honeyRound.shift());
        }
        return sites[HONEY_CALENDAR[day - HONEY_START_DAY]];
    }

    function specialWeatherRoll(key) {
        let value = 2166136261;
        for (const char of key) value = Math.imul(value ^ char.charCodeAt(0), 16777619);
        value = Math.imul(value ^ value >>> 16, 2246822507);
        value = Math.imul(value ^ value >>> 13, 3266489909);
        return ((value ^ value >>> 16) >>> 0) / 4294967296;
    }

    function isSpecialNight(save, now) {
        if (save.adv.chapter === 0 && save.adv.unlocked === 0) return false;
        const hour = new Date(now).getHours();
        return hour < 8 || hour >= 20;
    }

    function specialWeather(target, night, now) {
        const hour = Math.floor(now / 3600000);
        const key = 'ch' + target.chapter;
        let chain = 0;
        while (chain < 64 && specialWeatherRoll(key + '|' + (hour - chain)) < .54) chain++;
        if (chain % 2 === 0) return null;
        const choices = Object.entries(SPECIAL_CHAPTER_CLIMATES[target.chapter]).filter(([name]) => !night || name !== 'sun');
        let roll = specialWeatherRoll(hour + '|' + key) * choices.reduce((sum, [, weight]) => sum + weight, 0);
        const [weather] = choices.find(([, weight]) => (roll -= weight) <= 0) ?? choices.at(-1);
        const suitable = name => target.climate[name] && (!night || name !== 'sun');
        return suitable(weather) ? weather : (WEATHER_FALLBACKS[weather] ?? []).find(suitable) ?? null;
    }

    function specialItemCount(save, target) {
        const link = save?.link;
        const side = link?.to === target.region ? 'to' : 'from';
        const items = link && side !== link.side ? link.stash?.items : save?.items;
        return Number(items?.[target.item]) || 0;
    }

    function specialWarehouse(save) {
        const roster = save?.fmt === 2 ? save.mz?.m : save?.mons;
        if (!Array.isArray(roster) || (save.fmt !== undefined && save.fmt !== 2)) return null;
        const team = new Set(save.team ?? []);
        const ids = new Set();
        for (const mon of roster) {
            const compact = Array.isArray(mon);
            const uid = compact ? mon[7]?.uid ?? mon[0] : mon?.uid;
            const id = compact ? mon[7]?.id ?? mon[1] : mon?.id;
            if (!team.has(uid)) ids.add(id);
        }
        return ids;
    }

    function desertSun(target, save, now) {
        // Tornadus and Thundurus temporarily replace the chapter weather.
        for (const id of [641, 642]) {
            const visit = save?.roam?.at?.[id];
            if (visit?.ch === target.chapter && visit.until > now && !save.roam.caught?.includes(id)) return false;
        }
        return specialWeather(target, isSpecialNight(save, now), now) === 'sun';
    }

    function desertForecast(target, save, now) {
        const hour = 3600000;
        const current = desertSun(target, save, now);
        let previous = current;
        const departures = [641, 642].map(id => save.roam?.at?.[id])
            .filter(visit => visit?.ch === target.chapter && visit.until > now).map(visit => visit.until);
        let at = now;
        while (at < now + 90 * 24 * hour) {
            at = Math.min((Math.floor(at / hour) + 1) * hour, ...departures.filter(time => time > at));
            const sunny = desertSun(target, save, at);
            if (sunny && !previous) {
                const date = new Date(at).toLocaleString('zh-CN', {month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false});
                return (current ? '当前烈日 · ' : '') + '下次烈日预计 ' + date + '（本地时间）';
            }
            previous = sunny;
        }
        return '未来90天未找到下一次烈日';
    }

    // This route ends at Larvesta or its egg. Evolution still needs the player.
    function larvestaProgress(save) {
        const roster = save?.fmt === 2 ? save.mz?.m : save?.mons;
        if (!Array.isArray(roster)) return '';
        if (roster.some(mon => (Array.isArray(mon) ? mon[7]?.id ?? mon[1] : mon?.id) === 636)
            || save.pension?.mons?.some(entry => entry?.mon?.id === 636)) {
            return '已有燃烧虫，升至59级可进化为火神蛾';
        }
        if ([...(save.pension?.eggs ?? []), ...(save.pension?.wait ?? [])].some(egg => egg?.id === 636)) {
            return '燃烧虫蛋已领取，孵化后升至59级可进化为火神蛾';
        }
        return '';
    }

    function volcaronaAvailability(target, save, now) {
        const progress = larvestaProgress(save);
        if (progress) return {reason: progress, routeComplete: true};
        const wild = Boolean(save.adv.gifts?.['egg:636']);
        if (!wild && !save.adv.badges?.includes('Maître Unys')) return {reason: '首次领蛋需要合众冠军徽章'};
        if (!desertSun(target, save, now)) return {temporary: true, reason: '等待烈日'};
        if (wild && save.adv.capture?.on === false) return {reason: '请先开启游戏的自动捕捉'};
        return {destination: {...target, id: 636, desertMode: wild ? 'wild' : 'egg'},
            available: wild ? '可尝试捕捉燃烧虫' : '可领取燃烧虫蛋'};
    }

    function spiritombAvailability(target, save, now) {
        const repeat = Boolean(save.adv.gifts?.spiritomb);
        const souls = specialItemCount(save, {region: target.region, item: 'soul'});
        const farming = !repeat && souls < 108;
        const chapter = farming && save.adv.unlocked < 51 ? 49 : 51;
        const farmPlace = chapter === 51 ? '209号道路 → 迷失塔' : '森之洋馆';
        const place = farming ? farmPlace : repeat ? '209号道路' : target.place;
        const progress = repeat ? '' : `灵魂 ${souls}/108`;
        if (!repeat) {
            const missing = [...SPIRITOMB_GHOSTS].filter(([id]) => !save.dex?.[id]).map(([, name]) => name);
            if (missing.length) return {place, progress, reason: '图鉴还缺' + missing.join('、')};
        }
        if (!Number.isInteger(save.adv.unlocked) || save.adv.unlocked < chapter) {
            return {place, progress, reason: '对应章节未解锁'};
        }
        if (!farming && !isSpecialNight(save, now)) return {place, progress, temporary: true, reason: '等待本地时间20:00进入夜间'};
        if (!farming && save.adv.capture?.on === false) return {place, progress, reason: '请先开启游戏的自动捕捉'};
        const destination = {...target, chapter, place, spiritombStage: farming ? 'souls' : repeat ? 'wild' : 'tower'};
        const available = farming ? '刷幽灵系收集灵魂' : repeat ? '寻找野生花岩怪' : '捕捉御灵塔花岩怪';
        return {place, progress, destination, available};
    }

    function spiritombCatchCount(save) {
        const entry = save?.dex?.[442];
        return Number(Array.isArray(entry) ? entry[0] : entry?.caught) || 0;
    }

    function specialAvailability(target, save, now, warehouse = specialWarehouse(save)) {
        if (!save?.adv) return {reason: '找不到冒险存档'};
        if (!warehouse) return {reason: '无法读取仓库'};
        if (warehouse.has(target.id)) return {acquired: true};
        if (target.id === 442) return spiritombAvailability(target, save, now);
        if (target.once && save.adv.gifts?.[target.once]) {
            return {reason: '本章的一次性遇敌事件已完成'};
        }

        let destination = target;
        if (target.daily) {
            const [site, chapter, place, burmyId = 412] = dailySite(target.daily, now);
            if (HONEY_BURMY_FORMS.has(target.id) && target.id !== burmyId) {
                return {temporary: true, reason: `今日热点可遇到${HONEY_BURMY_FORMS.get(burmyId)}`, place};
            }
            if (target.daily === 'honey' && target.id === 265 && isSpecialNight(save, now) &&
                (site === 'Forêt Vestigion' || site === 'Pré de Floraville') &&
                SPECIAL_CONDITION_BUILDS.has(gameBuild().build)) {
                return {temporary: true, reason: '此处的刺尾虫只在白天出现', place};
            }
            destination = {...target, site, chapter, place};
        }
        if (target.item && specialItemCount(save, target) >= 10) {
            if (save.adv.capture?.on === false) return {reason: '已集齐断牙，请先开启游戏的自动捕捉'};
            // A newly generated route contains the den encounter once the required fangs are held.
            const {item, ...encounter} = target;
            destination = encounter;
        }
        const {chapter, place} = destination;
        if (!Number.isSafeInteger(save.adv.unlocked) || chapter > save.adv.unlocked) {
            return {reason: '对应章节未解锁', place};
        }
        if (target.id === 637) return volcaronaAvailability(target, save, now);
        if (target.id > 47900 && !wasCaptured(save, 479)) return {reason: '须先捕获普通洛托姆', place};
        const night = isSpecialNight(save, now);
        if (target.timing && (target.timing === 'night') !== night) {
            return {temporary: true, reason: target.timing === 'night' ? '需要夜晚' : '需要白天', place};
        }
        if (target.skies) {
            let weather = specialWeather(target, night, now);
            if (target.id === 47903 && megaLeagueDone(save) && SPECIAL_CONDITION_BUILDS.has(gameBuild().build)) {
                // On Route 217 after the Kalos League, only the Abomasnow raid brings a blizzard.
                if (megaRaidActive('abomasite', Math.floor(now / MEGA_HOUR), save, now, gameBuild().build)) weather = 'blizzard';
                else if (weather === 'blizzard') weather = 'snow';
            }
            if (!target.skies.includes(weather)) {
                return {temporary: true, reason: `当前${WEATHER_NAMES[weather] ?? '晴朗'}，需要${target.skies.map(key => WEATHER_NAMES[key]).join('或')}`, place};
            }
        }
        return {destination, place};
    }

    function specialNodeMatches(node, target) {
        if (target.spiritombStage === 'souls') {
            const lastArea = target.chapter === 51 ? 'Tour Perdue' : 'Vieux Château';
            return node?.type === 'wild' && node.name === lastArea;
        }
        if (target.spiritombStage === 'wild') return node?.type === 'wild' && node.name === 'Route 209';
        if (target.spiritombStage === 'tower') return node?.type === 'static' && node.once === 'spiritomb' && node.id === 442;
        if (target.desertMode) return node?.name === target.site && (target.desertMode === 'wild'
            ? node.type === 'wild' : node.type === 'item' && !node.find && Boolean(node.loot?.['egg:636']));
        if (target.item) return node?.type === 'item' && node.find?.item === target.item;
        if (!target.daily) return node?.type === 'static' && node.id === target.id && node.once === target.once;
        if (node?.type !== 'wild') return false;
        const habitat = node.habitat ?? (node.areas?.length ? node.name + '|' + node.areas.join('+')
            : node.species?.length ? node.name + '|species' : '');
        return habitat === target.site || habitat.startsWith(target.site + '|');
    }

    function pcSearchBox(label, update) {
        const input = element('input', undefined, 'pc-search');
        input.type = 'search';
        input.value = '';
        input.placeholder = label;
        input.autocomplete = 'off';
        input.setAttribute('aria-label', label);
        input.addEventListener('input', event => { if (!event.isComposing) update(); });
        input.addEventListener('compositionend', update);
        return input;
    }

    function mountSpecial(view, automation) {
        const refresh = element('button', '读取特殊获取条件');
        refresh.type = 'button';
        const stopButton = element('button', '停止自动重开');
        stopButton.type = 'button';
        stopButton.hidden = true;
        const status = element('p', undefined, 'muted');
        status.setAttribute('role', 'status');
        const list = element('div', undefined, 'output');
        const filter = element('div', undefined, 'pc-search-bar');
        const search = pcSearchBox('搜索名称、地点或条件', filterTargets);
        const hideOwned = element('input');
        hideOwned.type = 'checkbox';
        hideOwned.addEventListener('change', filterTargets);
        const label = element('label');
        label.append(hideOwned, '隐藏已获取');
        filter.append(search, label);
        const empty = element('p', '没有匹配的目标，可调整筛选。', 'muted');
        empty.hidden = filter.hidden = true;
        view.append(refresh, stopButton, status, filter, list, empty);
        function filterTargets() {
            const query = search.value.trim().toLowerCase();
            const field = query && Array.from(list.children).some(row => row.dataset.name?.includes(query)) ? 'name' : 'target';
            let found = false;
            for (const row of list.children) {
                if (!row.dataset.target) continue;
                row.hidden = (hideOwned.checked && row.dataset.owned === 'true') || !row.dataset[field].includes(query);
                if (!row.hidden) found = true;
            }
            empty.hidden = found || filter.hidden;
        }

        let active = null;
        let activeSite = null;
        let initialSpiritombCount = 0;
        let displayedSpiritombProgress;
        let retryAt = 0;
        let rounds = 0;
        let scanned = false;
        let lastSaveText;
        let saveSnapshot = null;
        let warehouse = null;
        const taskControl = registerAutoTask(automation, 'special', status, () => {
            const count = active?.item ? ' · 断牙 ' + specialItemCount(saveSnapshot, active) + '/10' :
                active?.id === 442 && displayedSpiritombProgress ? ' · ' + displayedSpiritombProgress : '';
            return {title: '特殊获取', target: active?.name || '等待目标', detail: '已换章或重开 ' + rounds + ' 次' + count};
        }, {changed: display});
        const targetKey = entry => [entry.id, entry.region, entry.daily, entry.once, entry.place].join('/');
        const findTarget = key => SPECIAL_TARGETS.find(entry => targetKey(entry) === key);
        (automation.queueHandlers ??= Object.create(null)).special = {
            done(key, save) {
                const target = findTarget(key);
                return target && (specialWarehouse(save)?.has(target.id) ||
                    (target.id === 637 && !!larvestaProgress(save)));
            },
            wait(key) {
                const target = findTarget(key);
                if (!target || !supported()) return '';
                const {save, now} = inspect();
                const result = specialAvailability(target, save, now, warehouse);
                return result.temporary ? result.reason : '';
            },
            checkpoint: () => ({site:activeSite}),
            run(key, snapshot, checkpoint) {
                const target = findTarget(key);
                if (!target || !supported()) throw Error('当前游戏版本无法确认特殊目标。');
                const {save, now} = inspect();
                const result = specialAvailability(target, save, now, warehouse);
                if (!result.destination) throw Error(target.name + ' · ' + (result.reason || '可用条件已变化。'));
                if (checkpoint?.site && checkpoint.site !== result.destination.site) throw Error('今日热点已更换，请重新读取。');
                scanned = true;
                start(target);
            },
            cancel: () => stop('已停止队列中的特殊获取。'),
        };

        function inspect() {
            try {
                const raw = localStorage.getItem(SAVE_KEY);
                if (raw !== lastSaveText) {
                    saveSnapshot = raw ? pcSnapshot(raw) : null;
                    warehouse = specialWarehouse(saveSnapshot);
                    lastSaveText = raw;
                }
            } catch {
                saveSnapshot = null;
                warehouse = null;
                lastSaveText = undefined;
            }
            const save = saveSnapshot;
            const wall = Date.now();
            let now = wall;
            try {
                const gameClock = Number(localStorage.getItem('pokecatch.clock'));
                if (Number.isFinite(save?.lastTick) && Math.abs(save.lastTick - wall) > 30000
                    && gameClock > 0 && Math.abs(gameClock - save.lastTick) < 90000) {
                    now = Math.max(gameClock, save.lastTick);
                }
            } catch {
                // Use the browser clock when the game's clock record is inaccessible.
            }
            return {save, now};
        }

        function supported() {
            const {build} = gameBuild();
            return SPECIAL_BUILDS.has(build);
        }

        function display() {
            list.replaceChildren();
            filter.hidden = empty.hidden = true;
            if (!scanned) return;
            if (!supported()) {
                list.append(element('p', '当前游戏构建的特殊获取规则尚未核对。', 'notice'));
                return;
            }
            const {save, now} = inspect();
            for (const target of SPECIAL_TARGETS) {
                const result = specialAvailability(target, save, now, warehouse);
                if (target.id === 442) displayedSpiritombProgress = result.progress;
                const count = target.item && !result.acquired ? ` · 断牙 ${specialItemCount(save, target)}/10` : '';
                const available = target.item && result.destination
                    ? (result.destination.item ? '继续收集断牙' : '可以捕捉巢穴牙牙')
                    : '可尝试';
                const detail = result.acquired ? '已获取' : result.reason ?? result.available ?? available;
                const forecast = target.id === 637 && save?.adv ? desertForecast(target, save, now) : '';
                const row = element('div', undefined, 'special-target');
                const dexLabel = !result.acquired && Boolean(save?.dex?.[target.id]) ? '图鉴已解锁' : '';
                const description = [dexLabel, target.name + count, result.progress, result.place ?? target.place, detail, forecast]
                    .filter(Boolean).join(' · ');
                row.append(element('span', description));
                if (result.destination || result.temporary) {
                    const button = element('button', active === target ? (taskControl.paused ? '已暂停' : '运行中') : '开启');
                    button.type = 'button';
                    button.disabled = Boolean(active);
                    button.addEventListener('click', () => start(target));
                    const actions = element('div');
                    actions.style.cssText = 'display:grid;gap:4px;flex-shrink:0';
                    const schedule = queueTaskButton(automation, 'special', status, () =>
                        ({label:target.name, config:targetKey(target)}), '排队');
                    schedule.setAttribute('aria-label', '加入任务队列 · ' + target.name);
                    schedule.disabled = Boolean(active);
                    if (result.destination) actions.append(button);
                    actions.append(schedule);
                    row.append(actions);
                }
                row.dataset.name = target.name.toLowerCase();
                row.dataset.target = description.toLowerCase();
                row.dataset.owned = String(!!result.acquired);
                list.append(row);
            }
            filter.hidden = false;
            filterTargets();
        }

        function stop(message, success = false) {
            active = null;
            activeSite = null;
            taskControl.stop(success, message);
            stopButton.hidden = true;
            status.textContent = message;
            display();
        }

        function navigate(target, state) {
            try {
                const result = openMap(target.region);
                if (!result) return false;
                const row = result.map.querySelector(`button.mp-row:not(.locked)[data-ch="${target.chapter}"]`);
                if (!row) return false;
                const chapter = String(target.chapter);
                const restart = (result.currentChapter ?? String(state.chapter)) === chapter;
                return clickChapter(result.map, row, chapter, restart)
                    && document.querySelector('#screen-adventure.active') !== null;
            } finally {
                closeMap();
            }
        }

        function update() {
            if (!active || taskControl.paused || document.hidden) return;
            if (!supported()) {
                stop('已停止，游戏构建尚未核对。');
                return;
            }
            const {save, now} = inspect();
            if (automation.taskQueue?.guard('special', save) === false || automation.monitor?.protect('special',save)) return;
            const result = specialAvailability(active, save, now, warehouse);
            if (active.id === 442 && spiritombCatchCount(save) > initialSpiritombCount) {
                stop('花岩怪已捕获，自动重开已停止。', true);
                return;
            }
            if (active.id === 442 && result.progress !== displayedSpiritombProgress) display();
            if (result.acquired) {
                stop(active.item ? '巢穴牙牙已捕获，任务完成。' : `已获取${active.name}，自动重开已停止。`, true);
                return;
            }
            if (result.routeComplete) {
                stop(result.reason, true);
                return;
            }
            if (result.reason) {
                if (result.temporary && automation.taskQueue?.defer?.('special', result.reason)) return;
                stop(`已停止 · ${result.reason}`);
                return;
            }
            if (activeSite && result.destination.site !== activeSite) {
                stop('已停止 · 今日热点已更换，请重新读取。');
                return;
            }
            const next = specialAvailability(active, save, now + 4000, warehouse);
            if (next.reason || next.destination?.chapter !== result.destination.chapter
                || next.destination?.site !== result.destination.site) {
                if (next.temporary && automation.taskQueue?.defer?.('special', next.reason, 6000)) return;
                stop('已停止 · 天气、时间或今日地点正在切换，请重新读取。');
                return;
            }

            const state = save.adv;
            const target = result.destination;
            if (state.zone || state.league || state.tower || state.event) {
                stop('已停止 · 请回到普通冒险章节。');
                return;
            }
            if (!document.querySelector('#screen-adventure.active')
                || document.querySelector('#modal-root.open, #enemy-slot .enemy.in-ball')) return;
            if (state.chapter === target.chapter) {
                if (!Array.isArray(state.nodes) || !state.nodes.length || !Number.isSafeInteger(state.node)) {
                    stop('已停止 · 存档尚未记录可确认的章节路线。');
                    return;
                }
                const upcoming = state.nodes.some((node, index) => index >= state.node && specialNodeMatches(node, target));
                const battling = !target.item && target.id != null && state.battle?.enemies?.some(enemy => enemy?.id === target.id);
                const ghostBattle = target.spiritombStage === 'souls' && state.battle?.kind === 'wild'
                    && state.battle.enemies?.some(enemy => SPIRITOMB_GHOSTS.has(enemy?.id));
                if (upcoming || battling || ghostBattle) {
                    const detail = target.spiritombStage ? [result.available, result.progress].filter(Boolean).join(' · ')
                        : target.desertMode === 'egg' ? '等待拾取燃烧虫蛋' : target.desertMode === 'wild' ? '正在寻找野生燃烧虫'
                        : target.daily ? '正在跑今日热点' : target.item ? '这趟有断牙，等待拾取' : `这趟有${active.item ? '巢穴牙牙' : '洛托姆'}，等待捕获`;
                    const message = `${target.name} · ${detail}（已换章或重开 ${rounds} 次）`;
                    if (status.textContent !== message) status.textContent = message;
                    return;
                }
            }
            if (state.pending || state.battle?.enemies?.some(enemy => enemy?.shiny)
                || Date.now() < retryAt) return;

            retryAt = Date.now() + 4000;
            if (!navigate(target, state)) {
                stop('已停止 · 游戏地图暂时无法进入或重开该章节。');
                return;
            }
            rounds++;
            status.textContent = `${target.name} · 已换章或重开 ${rounds} 次，正在核对新路线`;
        }

        function start(target) {
            if (automation.owner) {
                status.textContent = '同一时间只能运行一个目标，请先停止其他自动捕获。';
                return;
            }
            const {save, now} = inspect();
            const result = specialAvailability(target, save, now, warehouse);
            if (!supported() || !result.destination) {
                stop('该目标当前不可获取，请重新读取条件。');
                return;
            }
            active = target;
            if (target.id === 442) initialSpiritombCount = spiritombCatchCount(save);
            activeSite = result.destination.site ?? null;
            rounds = 0;
            retryAt = 0;
            taskControl.start();
            stopButton.hidden = false;
            status.textContent = `准备前往${target.name}的章节`;
            display();
            if (!document.querySelector('#screen-adventure.active, #modal-root.open')) {
                const adventureTab = document.querySelector('#tabs [data-screen="adventure"]');
                if (isVisible(adventureTab)) adventureTab.click();
            }
            update();
        }

        refresh.addEventListener('click', () => {
            scanned = true;
            if (!active) status.textContent = '选择一个当前可获取的目标。';
            display();
        });
        stopButton.addEventListener('click', () => stop('已手动停止。'));
        setInterval(update, 750);
    }

    // Simplified Chinese labels from the game’s Underground tables and language pack.
    const UNDERGROUND_ITEM_NAMES = new Map(Object.entries({
        "rare-candy": "神奇糖果",
        "exp-candy-s": "经验糖果S",
        "exp-candy-m": "经验糖果M",
        "exp-candy-xl": "经验糖果XL",
        "exp-candy-big": "经验糖果特大",
        "fire-stone": "火之石",
        "water-stone": "水之石",
        "thunder-stone": "雷之石",
        "leaf-stone": "叶之石",
        "moon-stone": "月之石",
        "sun-stone": "日之石",
        "shiny-stone": "光之石",
        "dusk-stone": "暗之石",
        "dawn-stone": "觉醒之石",
        "ice-stone": "冰之石",
        "kings-rock": "王者之证",
        "metal-coat": "金属膜",
        "dragon-scale": "龙之鳞片",
        "prism-scale": "美丽鳞片",
        "deep-sea-tooth": "深海之牙",
        "deep-sea-scale": "深海鳞片",
        "oval-stone": "浑圆之石",
        "protector": "护具",
        "electirizer": "电力增幅器",
        "magmarizer": "熔岩增幅器",
        "reaper-cloth": "灵界之布",
        "razor-claw": "锐利之爪",
        "razor-fang": "锐利之牙",
        "cheri-berry": "樱子果",
        "bluk-berry": "墨莓果",
        "razz-berry": "蔓莓果",
        "pinap-berry": "凰梨果",
        "lansat-berry": "兰萨果",
        "golden-razz-berry": "金色蔓莓果",
        "nanab-berry": "蕉香果",
        "enigma-berry": "谜芝果",
        "starf-berry": "星桃果",
    }));

    const UNDERGROUND_ITEM_DESCRIPTIONS = new Map(Object.entries({
        "rare-candy": "让一只宝可梦提升1级。",
        "exp-candy-s": "给一只宝可梦经验值。",
        "exp-candy-m": "给一只宝可梦许多经验值。",
        "exp-candy-xl": "给一只宝可梦大量经验值。",
        "exp-candy-big": "给一只宝可梦堆积如山的经验值。",
        "fire-stone": "用于让特定宝可梦进化。",
        "water-stone": "用于让特定宝可梦进化。",
        "thunder-stone": "用于让特定宝可梦进化。",
        "leaf-stone": "用于让特定宝可梦进化。",
        "moon-stone": "用于让特定宝可梦进化。",
        "sun-stone": "用于让特定宝可梦进化。",
        "shiny-stone": "用于让特定宝可梦进化。",
        "dusk-stone": "用于让特定宝可梦进化。",
        "dawn-stone": "用于让特定宝可梦进化。",
        "ice-stone": "用于让特定宝可梦进化。",
        "kings-rock": "用于让特定宝可梦进化。",
        "metal-coat": "用于让特定宝可梦进化。",
        "dragon-scale": "用于让特定宝可梦进化。",
        "prism-scale": "用于让特定宝可梦进化。",
        "deep-sea-tooth": "用于让特定宝可梦进化。",
        "deep-sea-scale": "用于让特定宝可梦进化。",
        "oval-stone": "用于让特定宝可梦进化。",
        "protector": "用于让特定宝可梦进化。",
        "electirizer": "用于让特定宝可梦进化。",
        "magmarizer": "用于让特定宝可梦进化。",
        "reaper-cloth": "用于让特定宝可梦进化。",
        "razor-claw": "用于让特定宝可梦在夜间进化。",
        "razor-fang": "用于让特定宝可梦在夜间进化。",
        "cheri-berry": "区域内只出现常见种类。",
        "bluk-berry": "少见种类出现权重翻倍。",
        "razz-berry": "提高捕捉几率。",
        "golden-razz-berry": "进一步提高捕捉几率。",
        "pinap-berry": "提高经验收益。",
        "lansat-berry": "提高金币收益。",
        "nanab-berry": "提高稀有宝可梦的出现概率。",
        "enigma-berry": "提高未登记宝可梦的出现概率。",
        "starf-berry": "提高异色宝可梦的出现概率。",
    }));

    const UNDERGROUND_PLATE_NAMES = new Map(Object.entries({
        "fire": "火球石板",
        "water": "水滴石板",
        "grass": "碧绿石板",
        "electric": "雷电石板",
        "ice": "冰柱石板",
        "fighting": "拳头石板",
        "poison": "剧毒石板",
        "ground": "大地石板",
        "flying": "蓝天石板",
        "psychic": "神奇石板",
        "bug": "玉虫石板",
        "rock": "岩石石板",
        "ghost": "妖怪石板",
        "dragon": "龙之石板",
        "dark": "恶颜石板",
        "steel": "钢铁石板",
        "fairy": "妖精石板",
    }));

    const UNDERGROUND_FOSSIL_NAMES = new Map(Object.entries({
        "138": "菊石兽",
        "140": "化石盔",
        "142": "化石翼龙",
        "345": "触手百合",
        "347": "太古羽虫",
        "408": "头盖龙",
        "410": "盾甲龙",
        "564": "原盖海龟",
        "566": "始祖小鸟",
        "696": "宝宝暴龙",
        "698": "冰雪龙",
    }));

    const GEODE_FORECAST_BUILDS = new Set(['355cbfe644', 'c6e894e455', 'f0f2fa4e23', 'f382fb907a', 'e7d3b7b937', '6cf4932077', 'd9070633e4', '79501d32e8', '95859f460f', 'fa3dcbd8be', 'f203bbb4dc', '034c45c134', 'e530fce102', 'fa7b96559e', '92755728eb', 'd20503364b', '3436114ef2', '9f43635c66', '37a8208445', '4eaade859c', 'a41f22be20', '55e31666b6', '4bd0f36131', '6b99d81123', 'a4eb46b02e', '05fe34b6d4', '19aec1c39b', '6a9833760e', '451f56eae2', '8735c5e80f', 'b695578207', '90a6c5cd92', '9b948e175f', '7b8dd08ea8', '6f2c3ea644', 'be9b7301f7', 'f357727372', '8820ddabc4', '97fdc92520', '8154cba652', 'fa3f4f3376', '73dc76a357', 'bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const GEODE_TIERS = ['普通', '少见', '稀有', '传说'];
    const OPAL_TIER = '蛋白石';
    const GEODE_UPGRADE_RATES = [0.10, 0.06, 0.03];
    const GEODE_SCAN_LIMIT = 2000;
    const GEODE_TYPE_NAMES = {
        normal: '一般', fire: '火', water: '水', electric: '电', grass: '草', ice: '冰',
        fighting: '格斗', poison: '毒', ground: '地面', flying: '飞行', psychic: '超能力',
        bug: '虫', rock: '岩石', ghost: '幽灵', dragon: '龙', dark: '恶', steel: '钢', fairy: '妖精',
    };
    // Keep the game's region order and each tier's order of first occurrence in the Pokédex.
    const GEODE_REGIONS = [
        {name: '关都', chapter: 13, badge: 'Maître', fallbackFrom: 0, types: [
            'bug poison normal flying electric ground fairy fire grass water fighting psychic rock steel ghost',
            'bug poison normal flying electric ground fairy grass fighting water psychic rock steel ice ghost',
            'grass poison fire flying water bug normal ground fairy fighting psychic rock ice ghost electric dragon',
            'ice flying electric fire psychic',
        ]},
        {name: '城都', chapter: 29, badge: 'Maître Johto', types: [
            'normal flying bug poison water electric fairy psychic grass ground fire ice',
            'normal flying bug poison water electric psychic fairy rock grass ground steel dark ice fire fighting',
            'grass fire water poison flying fairy electric normal psychic dark ghost steel ground bug rock fighting ice dragon',
            'electric fire water psychic flying grass',
        ]},
        {name: '丰缘', chapter: 47, badge: 'Maître Hoenn', types: [
            'dark normal bug water grass flying psychic fairy ground fighting rock steel electric poison fire ghost ice',
            'dark normal bug water grass psychic fairy flying fighting steel rock electric poison fire ground dragon ghost ice',
            'grass fire fighting water ground bug flying poison dark normal psychic fairy ghost steel rock electric dragon ice',
            'rock ice steel dragon psychic water ground flying',
        ]},
        {name: '神奥', chapter: 64, badge: 'Maître Sinnoh', types: [
            'normal flying bug electric grass poison water ghost dark steel psychic rock fairy ground fighting',
            'normal flying water electric bug grass ground ghost psychic poison dark fighting ice',
            'grass ground fire fighting water steel normal flying bug electric poison rock ghost dark psychic dragon ice fairy',
            'psychic steel dragon water fire normal ghost dark grass',
        ]},
        {name: '合众', chapter: 82, badge: 'Maître Unys', types: [
            'normal dark psychic flying electric rock fighting water bug grass poison fairy ground ghost ice steel fire',
            'normal dark psychic flying electric rock fighting water ground bug grass poison fairy fire ghost ice steel',
            'grass fire fighting water normal flying rock psychic ground steel bug poison dark ice electric ghost dragon',
            'psychic fire steel fighting rock grass flying electric dragon ground ice water normal bug',
        ]},
    ];
    const GEODE_ARCEUS_TYPES = [
        'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground',
        'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel',
    ];
    // The Kalos build reorders the earlier regions' species tiers as well.
    const KALOS_GEODE_REGIONS = [
        {...GEODE_REGIONS[0], key: 'kanto', fallbackFrom: 0, types: [
            'bug poison normal flying electric ground fairy fire grass water fighting psychic rock steel ghost',
            'bug flying poison normal electric ground fairy fire grass water fighting psychic rock steel ice ghost',
            'grass poison fire flying water ice fighting normal bug electric rock dragon',
            'ice flying electric fire psychic',
        ]},
        {...GEODE_REGIONS[1], key: 'johto', fallbackFrom: 14, types: [
            'normal flying bug poison water electric fairy psychic grass ground dark ghost ice fire',
            'normal flying bug poison water electric psychic grass fairy rock ground steel fire ice dark dragon fighting',
            'grass fire water fairy flying psychic dark normal bug steel rock fighting ice electric ground',
            'electric fire water psychic flying grass',
        ]},
        {...GEODE_REGIONS[2], key: 'hoenn', fallbackFrom: 31, types: [
            'dark normal bug water grass flying ground fighting fairy rock ghost steel psychic electric poison fire ice',
            'dark normal bug flying poison water grass psychic fairy fighting ghost steel rock electric fire ground dragon ice',
            'grass fire fighting water ground psychic fairy normal rock bug dragon flying steel',
            'rock ice steel dragon psychic water ground flying',
        ]},
        {...GEODE_REGIONS[3], key: 'sinnoh', fallbackFrom: 48, types: [
            'normal flying bug electric grass poison water ghost dark steel psychic rock fairy ground fighting ice',
            'normal flying water bug electric grass poison ground ghost dark psychic steel fighting ice rock',
            'grass ground fire fighting water steel rock ghost dark dragon flying normal fairy ice psychic electric',
            'psychic steel dragon water fire normal ghost dark grass',
        ]},
        {...GEODE_REGIONS[4], key: 'unova', fallbackFrom: 66, types: [
            'normal dark psychic flying electric rock fighting bug poison grass fairy water ground fire ghost ice steel',
            'normal dark grass fire water psychic flying electric rock fighting ground bug poison fairy ghost ice steel dragon',
            'grass fire fighting water ground steel normal rock flying dark electric dragon ice bug',
            'psychic fire steel fighting rock grass flying electric dragon ground ice water normal bug',
        ]},
        {key: 'kalos', name: '卡洛斯', chapter: 100, badge: 'Maître Kalos', fallbackFrom: 84, types: [
            'normal flying bug fighting psychic poison water electric ghost grass',
            'normal ground fire flying bug fairy grass fighting dark psychic steel ghost rock water poison dragon electric ice',
            'grass fighting fire psychic water dark normal fairy steel ghost rock dragon ice flying electric',
            'fairy dark flying dragon ground rock psychic ghost fire water',
        ]},
    ];
    const GEODE_TYPE_OVERRIDE_BUILDS = new Set(['4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const GEODE_TYPE_OVERRIDES = {
        kanto: {2: 'grass poison fire flying water psychic ice ghost fighting normal bug electric rock dragon'},
        johto: {
            1: 'normal flying bug poison water electric psychic grass fairy rock ground steel fire ice dragon fighting',
            2: 'grass fire water fairy flying electric psychic dark normal steel ground bug rock fighting ice',
        },
        hoenn: {
            0: 'dark normal bug water grass flying ground fighting fairy rock steel psychic electric poison fire ghost ice',
            2: 'grass fire fighting water ground psychic fairy normal steel rock bug dragon flying',
        },
        sinnoh: {2: 'grass ground fire fighting water steel rock ghost dark dragon flying normal electric fairy ice psychic'},
    };
    const SUPREME_GEODE_BUILDS = new Set(['04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const SUPREME_GEODE_NAME = '至尊晶洞';
    const SUPREME_GEM_NAME = '至尊宝石';
    const SUPREME_GEODE_TYPES = 'psychic fighting dragon water ground fire flying rock fairy'.split(' ');
    const OPAL_TYPES = 'grass poison fire dragon flying water bug normal psychic ghost dark rock fighting electric steel ground fairy ice'.split(' ');

    function ownedArceusTypes(save, build) {
        const collection = save.fmt === 2 ? save.mz?.m : save.mons;
        if (!Array.isArray(collection) || (save.fmt !== undefined && save.fmt !== 2)) {
            throw Error('存档中的宝可梦列表格式无法识别。');
        }
        const arceus = new Set();
        const rememberForm = mon => {
            const id = Array.isArray(mon) ? mon[7]?.id ?? mon[1] : mon?.id;
            const type = id === 49317 && FAIRY_ARCEUS_BUILDS.has(build) ? 'fairy' : GEODE_ARCEUS_TYPES[id - 49301];
            if (type) arceus.add(type);
        };
        collection.forEach(rememberForm);
        save.pension?.mons?.forEach(entry => rememberForm(entry?.mon));
        save.under?.slots?.forEach(slot => slot?.mons?.forEach(mon => {
            if (!mon?.lent) rememberForm(mon);
        }));
        return arceus;
    }

    function geodePool(save, build) {
        const unlocked = save?.adv?.unlocked;
        const badges = save?.adv?.badges ?? [];
        if (!isCounter(unlocked) || !Array.isArray(badges)) throw Error('找不到可识别的地区进度。');
        const kalos = KALOS_BUILDS.has(build);
        const allRegions = kalos ? KALOS_GEODE_REGIONS : GEODE_REGIONS;
        const traveled = kalos ? save.travel?.to ?? [] : [];
        if (!Array.isArray(traveled)) throw Error('存档中的旅行记录格式无法识别。');
        const completed = allRegions.filter(region => unlocked > region.chapter || badges.includes(region.badge));
        const regions = completed.length ? completed : allRegions.filter(region =>
            region.fallbackFrom !== undefined && unlocked >= region.fallbackFrom &&
            (!kalos || region.key === 'kanto' || traveled.includes(region.key)));
        const arceus = ownedArceusTypes(save, build);
        const overrides = GEODE_TYPE_OVERRIDE_BUILDS.has(build) ? GEODE_TYPE_OVERRIDES : null;
        const pools = GEODE_TIERS.map((_, tier) => {
            const types = new Set(regions.flatMap(region => (overrides?.[region.key]?.[tier] ?? region.types[tier]).split(' ')));
            if (tier === 3) for (const type of arceus) types.add(type);
            return [...types];
        });
        if (kalos) pools.push(SUPREME_GEODE_BUILDS.has(build) ? SUPREME_GEODE_TYPES : OPAL_TYPES);
        return {completed, regions, pools, totalRegions: allRegions.length};
    }

    function geodeResult(seed, tier, number, pools) {
        const roll = draw => hashRoll(`${seed}|geode${tier}|${number}|${draw}`);
        let to = tier;
        while (to < 3 && roll(to) < GEODE_UPGRADE_RATES[to]) to++;
        const types = pools[to];
        return {to, type: types[Math.floor(roll(9) * types.length)]};
    }

    function forecastGeodes(save, build) {
        const {completed, regions, pools, totalRegions} = geodePool(save, build);
        const {since, id} = save.trainer ?? {};
        if (!isSeedPart(since) || !isSeedPart(id)) throw Error('找不到可识别的训练家存档。');
        const seed = `${since}:${id}`;
        const tiers = pools.map((_, tier) => {
            const opened = save.under?.opened?.[tier] ?? 0;
            const stock = save.under?.geodes?.[tier] ?? 0;
            if (!isCounter(opened) || !isCounter(stock) || !Number.isSafeInteger(opened + GEODE_SCAN_LIMIT)) {
                throw Error('晶洞库存或开启次数格式无法识别。');
            }
            const next = geodeResult(seed, tier, opened, pools);
            const upgrades = [];
            for (let offset = 0; tier < 3 && offset < GEODE_SCAN_LIMIT && upgrades.length < 5; offset++) {
                const result = offset === 0 ? next : geodeResult(seed, tier, opened + offset, pools);
                if (result.to > tier) upgrades.push({...result, position: offset + 1});
            }
            return {opened, stock, next, upgrades};
        });
        return {completed, regions, tiers, totalRegions};
    }

    const MEGA_PITY_V2_BUILDS = new Set(['4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);

    function predictGeodeStones(save, build) {
        const opened = save.under?.opened?.[4] ?? 0;
        if (!isCounter(opened) || !Number.isSafeInteger(opened + GEODE_SCAN_LIMIT))
            throw Error('无法读取至尊晶洞开启次数。');
        const seed = encounterSeed(save);
        // Keep the game's candidate order. Each species has one slot, even if both variants are missing.
        const pool = Array.from(MEGA_GEODES, key => ({
            key, variants: ['g', 's'].filter(v => !hasMegaStone(save, key, v))
        })).filter(row => row.variants.length);
        const rising = MEGA_PITY_V2_BUILDS.has(build);
        // Older saves without a streak use prior opens only if no geode stone has been found.
        const found = pool.length < MEGA_GEODES.size || pool.some(row => row.variants.length < 2);
        let dry = Number.isFinite(save.under?.stoneDry) ? save.under.stoneDry : found ? 0 : opened;
        const drops = [];
        for (let position = 1; pool.length && position <= GEODE_SCAN_LIMIT; position++) {
            const roll = draw => hashRoll(seed + '|geode4|' + (opened + position - 1) + '|' + draw);
            const rate = rising ? Math.min(1, .1 + Math.max(0, dry + 2 - 10) * .025) : .1;
            if (roll(20) >= rate) {
                dry++;
                continue;
            }
            dry = 0;
            const index = Math.min(pool.length - 1, Math.floor(roll(21) * pool.length));
            const {key, variants} = pool[index];
            const variant = variants.splice(variants.length === 2 && roll(22) < 0.1 ? 1 : 0, 1)[0];
            drops.push({position, key, variant});
            if (!variants.length) pool.splice(index, 1);
        }
        return {drops, remaining: pool.map(row => row.key)};
    }

    function showGeodeStones(section, save, build, onlyKey, forecast) {
        if (!SUPREME_GEODE_BUILDS.has(build) || !MEGA_REBALANCE_BUILDS.has(build)) return;
        const heading = onlyKey ? '至尊晶洞预测' : '额外进化石预测';
        if (!megaLeagueDone(save)) {
            field(section, heading + '　', '需先通关卡洛斯联盟，通关后请重新读取。');
            return;
        }
        try {
            const stock = save.under?.geodes?.[4] ?? 0;
            if (!isCounter(stock)) throw Error('无法读取至尊晶洞库存。');
            const {drops, remaining} = forecast ? forecast() : predictGeodeStones(save, build);
            const rows = drops.filter(row => !onlyKey || row.key === onlyKey);
            const pending = onlyKey ? remaining.includes(onlyKey) : remaining.length > 0;
            if (!rows.length && !pending) {
                field(section, heading + '　', '普通和异色均已获得。');
                return;
            }
            section.append(element('p', heading + ' · 从下一颗至尊晶洞开始计数', 'muted'));
            for (const {position, key, variant} of rows) {
                const gap = position > stock ? '还差 ' + (position - stock) + ' 颗' : '库存足够';
                field(section, '第 ' + position + ' 颗　', (variant === 's' ? '异色' : '普通') +
                    MEGA_STONES[key] + '进化石 · ' + gap);
            }
            if (pending) section.append(element('p', '未来 ' + GEODE_SCAN_LIMIT + ' 颗内仍有未集齐的进化石。', 'muted'));
        } catch (error) {
            field(section, heading + '　', error.message);
        }
    }

    function mountGeodeForecast(view) {
        const group = element('div', undefined, 'ug-forecast');
        const refresh = element('button', '读取晶洞预测');
        refresh.type = 'button';
        const output = element('div', undefined, 'output');
        output.setAttribute('role', 'status');
        group.append(refresh, output);
        view.append(group);

        const describe = ({to, type}, build) => `${to === 4 ?
            (SUPREME_GEODE_BUILDS.has(build) ? SUPREME_GEM_NAME : OPAL_TIER) : GEODE_TIERS[to] + '宝石'} · ${GEODE_TYPE_NAMES[type]}属性`;
        const upgradeText = (result, stock, build) => `本档第 ${result.position} 颗 · ${describe(result, build)}` +
            (result.position > stock ? `（还差 ${result.position - stock} 颗库存）` : '');

        refresh.addEventListener('click', () => {
            output.replaceChildren();
            try {
                const {build, problem} = gameBuild();
                if (problem) throw Error(problem);
                if (!GEODE_FORECAST_BUILDS.has(build)) throw Error('此游戏构建的晶洞规则尚未核对。');
                const raw = localStorage.getItem(SAVE_KEY);
                if (raw === null) throw Error('找不到本机游戏存档。');
                const save = JSON.parse(raw);
                const {completed, regions, tiers, totalRegions} = forecastGeodes(save, build);
                const names = regions.map(region => region.name).join('、');
                field(output, '已完成地区　', `${completed.length} / ${totalRegions}` +
                    (completed.length ? ` · ${names}` : ` · 当前使用已解锁的${names}奖池`));
                output.append(element('p', '颗数按每档分别从当前存档往后数。开过晶洞或地区进度变化后可重新读取。', 'muted'));
                tiers.forEach(({opened, stock, next, upgrades}, tier) => {
                    const section = element('section');
                    field(section, `${tier === 4 ? (SUPREME_GEODE_BUILDS.has(build) ? SUPREME_GEODE_NAME : OPAL_TIER + '晶洞') : GEODE_TIERS[tier] + '晶洞'}　`, `库存 ${stock} · 已开启 ${opened}`);
                    field(section, '下一颗　', describe(next, build));
                    if (tier === 4) showGeodeStones(section, save, build);
                    if (tier >= 3) field(section, '升档　', '无升档');
                    else if (upgrades.length) field(section, '下次升档　', upgradeText(upgrades[0], stock, build));
                    else field(section, '下次升档　', `未来 ${GEODE_SCAN_LIMIT} 颗内未出现`);
                    if (upgrades.length > 1) {
                        const more = element('details');
                        more.append(element('summary', '更多升档预测'));
                        for (const result of upgrades.slice(1)) more.append(element('p', upgradeText(result, stock, build)));
                        section.append(more);
                    }
                    output.append(section);
                });
            } catch (error) {
                output.append(element('p', error.message, 'notice'));
            }
        });
        return refresh;
    }

    // Keep one running total per reward. The simulator only changes the comparison column.
    function summarizeUndergroundLoot(floors, count, build, structured = false) {
        const totals = new Map();
        for (let i = 0; i < Math.min(count, floors.length); i++) {
            const rewards = floors[i];
            if (!Array.isArray(rewards)) throw new Error('逐层掉落格式无法识别。');
            for (const reward of rewards) {
                const {k, n, id, t, type} = reward ?? {};
                let label;
                let amount = 1;
                switch (k) {
                    case 'money': label = '金币'; amount = n; break;
                    case 'shards': label = '碎片'; amount = n; break;
                    case 'item':
                        label = UNDERGROUND_ITEM_NAMES.get(id) ?? globalThis.I18N_DATA?.['zh-Hans']?.items?.[id] ?? ('未收录道具 · ' + id);
                        break;
                    case 'geode':
                        label = t === 4 ? (SUPREME_GEODE_BUILDS.has(build) ? SUPREME_GEODE_NAME : OPAL_TIER + '晶洞')
                            : GEODE_TIERS[t] && `${GEODE_TIERS[t]}晶洞`;
                        break;
                    case 'plate':
                        label = (UNDERGROUND_PLATE_NAMES.get(type) ?? ('未收录石板 · ' + type)) + '（档位 ' + t + '）';
                        break;
                    case 'fossil':
                        label = '化石 · ' + (UNDERGROUND_FOSSIL_NAMES.get(String(id)) ?? ('#' + id));
                        break;
                }
                if (!label || !Number.isSafeInteger(amount) || amount < 0) {
                    throw new Error('掉落类型或数量无法识别。');
                }
                if (!amount) continue;
                let row = totals.get(label);
                if (!row) {
                    const category = k === 'item' ? (/^(?:rare-candy|exp-candy-)/.test(id) ? 'candy' : 'item') : k;
                    row = {label, category, tier: t, total: 0, steps: [],
                        description: k === 'item' ? UNDERGROUND_ITEM_DESCRIPTIONS.get(id) : undefined};
                    totals.set(label, row);
                }
                row.total += amount;
                row.steps.push({floor: i + 1, total: row.total});
            }
        }
        const rows = Array.from(totals.values());
        if (structured) return rows;
        return rows.map(row => row.label + ' × ' + row.total +
            (row.description ? '（' + row.description + '）' : '')).join('、') || '无';
    }

    function undergroundLootAt(row, floor) {
        let total = 0;
        for (const step of row.steps) {
            if (step.floor > floor) break;
            total = step.total;
        }
        return total;
    }

    // SaveWire can pack a run into an item dictionary and one string per floor.
    function undergroundRewards(res) {
        if (!res?.lz) return res?.loot;
        const [size, text, ids] = Array.isArray(res.lz) ? res.lz : [];
        const invalid = () => { throw Error('无法读取压缩的逐层掉落，请刷新存档后重试。'); };
        if (!isCounter(size) || typeof text !== 'string' || !Array.isArray(ids)) return invalid();
        const layers = size === 0 && text === '' ? [] : text.split('/');
        if (layers.length !== size) return invalid();
        return layers.map(layer => !layer ? [] : layer.split(',').map(token => {
            const guard = token.endsWith('!');
            const value = guard ? token.slice(1, -1) : token.slice(1);
            const [a,b,c] = value.split('.');
            let reward;
            if (token[0] === 'p' && /^[a-z][a-z-]*\.\d+$/.test(value) && isCounter(+b)) {
                reward = {k:'plate', type:a, t:+b};
            } else if (token[0] === 'f' && /^\d+\.\d+\.[a-z][a-z-]*$/.test(value) && isCounter(+a) && isCounter(+b)) {
                reward = {k:'fossil', id:+a, lv:+b, reg:c};
            } else {
                if (!/^\d+$/.test(value) || !isCounter(+value)) return invalid();
                switch (token[0]) {
                    case 'm': reward = {k:'money', n:+value}; break;
                    case 's': reward = {k:'shards', n:+value}; break;
                    case 'g': reward = {k:'geode', t:+value}; break;
                    case 'i':
                        if (typeof ids[+value] !== 'string') return invalid();
                        reward = {k:'item', id:ids[+value]};
                        break;
                    default: return invalid();
                }
            }
            if (guard) reward.guard = true;
            return reward;
        }));
    }

    function undergroundProgress(slot, now) {
        const {start, end, from = 1, recalled, res} = slot ?? {};
        const {floors, at} = res ?? {};
        const loot = undergroundRewards(res);
        if (![start, end].every(Number.isFinite) || end < start ||
            !Number.isSafeInteger(from) || from < 1 || !Number.isSafeInteger(floors) || floors < 0 ||
            !Array.isArray(loot) || loot.length < floors || !Array.isArray(at) ||
            at.length < floors || (recalled != null && !Number.isFinite(recalled))) {
            throw new Error('存档缺少可识别的探险结果。');
        }
        const elapsed = ((recalled ?? now) - start) / 2800;
        let completed = 0;
        if (recalled == null && now >= end) completed = floors;
        else for (let i = 0; i < floors && at[i] <= elapsed; i++) completed++;
        return {completed, floors, from, loot, end, recalled};
    }

    const UNDERGROUND_TEAM_BUILDS = new Map([
        ['242da9ca97', {hash: '242da9ca976ca824b11b516c325ac10c03c24214dd2c5acd6d47382d368ee280',
            timer: 'us', interval: 'Zo', names: '/bundle/lang-zh-Hans.0c72ec696e.js'}],
        ['4fd8e4e847', {hash: '4fd8e4e847eae23cf04ca4d854475bc92ec3e96cc3a123debaaf6334573f11c5',
            timer: 'fs', interval: 'tr', names: '/bundle/lang-zh-Hans.0c72ec696e.js'}],
        ['7babe62851', {hash: '7babe628518c8427fda8dd74687084495c5155e701f7e6a8a29a5a9271bf0766',
            timer: 'fs', interval: 'tr', names: '/bundle/lang-zh-Hans.0c72ec696e.js'}],
        ['ce35d318f3', {hash: 'ce35d318f36edb7b2b6fdedc0c67eb82ca8194f181dc54f2bb480cbf9baae11a',
            timer: 'is', interval: 'ar', names: '/bundle/lang-zh-Hans.a403f3dd3a.js'}],
        ['c2ff35abc4', {hash: 'c2ff35abc47c852f00fb3233e79e9e4648ee45a4e54d2f880c50e55350f5a1b8',
            timer: 'is', interval: 'tr', names: '/bundle/lang-zh-Hans.0c2ccf8c91.js'}],
        ['c278bcb03f', {hash: 'c278bcb03f794c3f50960d2c8f61e99b1b5a3910ad6df41f74d26aa89ac8890b',
            timer: 'cs', interval: 'er', names: '/bundle/lang-zh-Hans.0c2ccf8c91.js'}],
        ['d188dcffca', {hash: 'd188dcffcaffd07c4784cc1a33b6764d8be903b66f22de5c1200cfc1d51dd3e4',
            timer: 'cs', interval: 'er', names: '/bundle/lang-zh-Hans.0c2ccf8c91.js'}],
        ['7262318498', {hash: '72623184982e689a826b5b6ff36b5fad6b8cf805bb7837ad92da9ad1d57ebc58',
            timer: 'cs', interval: 'er', names: '/bundle/lang-zh-Hans.0c2ccf8c91.js'}],
        ['a81aa0cb63', {hash: 'a81aa0cb634356f4add01c70aa1139d6d1aab2d91e9c1815d44a2a0dcea20dca',
            timer: 'cs', interval: 'er', names: '/bundle/lang-zh-Hans.0c2ccf8c91.js'}],
        ['2c1dc664ea', {hash: '2c1dc664ea5a03eb7875d83550df07f863f7fe07e615b18d72360868198d68d8',
            timer: 'ds', interval: 'er', names: '/bundle/lang-zh-Hans.a56531464e.js'}],
        ['6f10b7a9e6', {hash: '6f10b7a9e66844cf719afe0c40ddf278c6a363544d9c3a7dd869bef118a7fc8c',
            timer: 'ds', interval: 'tr', names: '/bundle/lang-zh-Hans.d66374e368.js'}],
        ['033642135f', {hash: '033642135f1b640880395a662c6e5b0913d2685f4d8cc8a4ed5c61b85e033579',
            timer: 'ds', interval: 'tr', names: '/bundle/lang-zh-Hans.d66374e368.js'}],
        ['2f61b064ef', {hash: '2f61b064efd2478b9543bd4a246fe96fcea39e4f6dee5072d407941e5d187429',
            timer: 'ds', interval: 'tr', names: '/bundle/lang-zh-Hans.d66374e368.js'}],
        ['fc0cd17bac', {hash: 'fc0cd17bacfd5ce2acdfc8567bafb323389ce8750d831a68425dcb721218c344',
            timer: 'ws', interval: 'cr', names: '/bundle/lang-zh-Hans.0d523874f4.js', tradeLayout: 2}],
        ['b82d7dc967', {hash: 'b82d7dc96753ce27c48ac7cf2aa835ca52eeb3adaf22f505b231b7c0f81ebb4a',
            timer: 'gs', interval: 'cr', names: '/bundle/lang-zh-Hans.1211c908c1.js', tradeLayout: 3}],
        ['6a18c941ea', {hash: '6a18c941ea91839108b61f8265e666a5a07daf7dd65d783c345e4c0da5f42d57',
            timer: 'fs', interval: 'ir', names: '/bundle/lang-zh-Hans.e9a4ea6c7b.js', tradeLayout: 4}],
        ['9c5cbb99cb', {hash: '9c5cbb99cb575349c4c6c9294379e8af7a5bbe4e07877c6b74f3731ffe9d7a83',
            timer: 'fs', interval: 'ir', names: '/bundle/lang-zh-Hans.26ab52b876.js', tradeLayout: 5}],
        ['ed54d3cde5', {hash: 'ed54d3cde596c9e0a5de48061fb86935bd22705a10fcb1f356622d1901241d35',
            timer: 'hs', interval: 'fr', names: '/bundle/lang-zh-Hans.736867ca04.js', tradeLayout: 6}],
        ['a96e004254', {hash: 'a96e0042545ac8c59bfdeeff892e53608acd6b16f5d583c1a91e30823ef021b5',
            timer: 'fs', interval: 'fr', names: '/bundle/lang-zh-Hans.736867ca04.js', tradeLayout: 7}],
        ['6e9c1d36ea', {hash: '6e9c1d36ea7e3db4815a742c9f3eca5d0db599d5f05ef53a09baf492b397d872',
            timer: 'gs', interval: 'pr', names: '/bundle/lang-zh-Hans.736867ca04.js', tradeLayout: 8}],
        ['d2ae51c7ab', {hash: 'd2ae51c7ababba976ec439f286b6184646248e345121f40d28411d9fdcdc26d6',
            timer: 'fs', interval: 'fr', names: '/bundle/lang-zh-Hans.736867ca04.js', tradeLayout: 9}],
        ['a209244c0e', {hash: 'a209244c0ee7265284ae49e44d7bfd1a301a923fc2432ec23890ff89291ccbf5',
            timer: 'ys', interval: 'fr', names: '/bundle/lang-zh-Hans.dd74fd52d5.js', tradeLayout: 10}],
        ['84d26a2ecc', {hash: '84d26a2ecc717f1928f64b7470f8b66652a7e8346cae6fb7f8c07fb768cbfe40',
            timer: 'ys', interval: 'fr', names: '/bundle/lang-zh-Hans.dd74fd52d5.js', tradeLayout: 11}],
        ['109dfe8b29', {hash: '109dfe8b299e7225fcacc5845e68baf75893777030562d9e4cd42102a7e3740b',
            scope: 't', timer: 'ks', interval: 'yr', names: '/bundle/lang-zh-Hans.c1025e739c.js', tradeLayout: 12}],
        ['8ac72a5812', {hash: '8ac72a58124231363935e263be27a7721512f8efa22ca5ccb59463564ed7f1fb',
            scope: 't', timer: 'ks', interval: 'kr', names: '/bundle/lang-zh-Hans.b26bed41c9.js', tradeLayout: 13}],
        ['b88fc5fa8a', {hash: 'b88fc5fa8a885616082db9fe458ee8b8216ec60a9ee9bbd3775764d9929c3dad',
            scope: 't', timer: 'ks', interval: 'kr', names: '/bundle/lang-zh-Hans.b26bed41c9.js', tradeLayout: 14}],
        ['b8edcb9121', {hash: 'b8edcb91214f91a62c02ff50515eb1cf3e59629691310c64c46f9fdcbf5aab4e',
            scope: 't', timer: 'ks', interval: 'kr', names: '/bundle/lang-zh-Hans.029542bfc1.js', tradeLayout: 15}],
        ['6c8ff59690', {hash: '6c8ff59690b3d37b59ad5ceb15d233ccaf3992e8e46c1346df2325d122954367',
            scope: 't', timer: 'ks', interval: 'kr', names: '/bundle/lang-zh-Hans.029542bfc1.js', tradeLayout: 16}],
        ['c66a5bfb29', {hash: 'c66a5bfb2905558a9461b7262ca97c0689b6693031aa5c8d346c11de140b5734',
            scope: 't', timer: 'ks', interval: 'kr', names: '/bundle/lang-zh-Hans.029542bfc1.js', tradeLayout: 17}],
        ['4953f74968', {hash: '4953f749687ce2b3496b6324c6a501067d4e8f35aebc25387e3e422cf2925eb1',
            scope: 't', timer: 'ys', interval: 'Mr', names: '/bundle/lang-zh-Hans.4563025d3e.js', tradeLayout: 18}],
        ['dcec7d513c', {hash: 'dcec7d513cc8e3afb8e151cc4789b906e0697693f03aaa607b09e25ece2aa7db',
            scope: 't', timer: 'gs', interval: 'Or', names: '/bundle/lang-zh-Hans.686c391d7a.js', tradeLayout: 19}],
        ['69ed3ef602', {hash: '69ed3ef6022f3442df2b899b8e1384fe3d2a2f35f79162f29a229f4ecad91bb2',
            scope: 't', timer: 'hs', interval: 'Rr', names: '/bundle/lang-zh-Hans.e6b6316e6d.js', tradeLayout: 20}],
        ['9cd34683c1', {hash: '9cd34683c1bceb74f19f53de068e52e0629d502dc4a2f80499b1b9dacac8727b',
            scope: 't', timer: 'gs', interval: 'Or', names: '/bundle/lang-zh-Hans.f96540e0f4.js', tradeLayout: 21}],
        ['cd5ebdd3b7', {hash: 'cd5ebdd3b78b6384e06f3e8f38a896509d54ea5cdfa9539d42524a17f7c6ebba',
            scope: 'Rs', timer: 'us', interval: '$r', names: '/bundle/lang-zh-Hans.c115f3a426.js', tradeLayout: 22}],
        ['60316f0bbb', {hash: '60316f0bbbfb54a4055c3838bc220d561f2c3987e4f12ed3c17f07c5f5166fc9',
            scope: 'Rs', timer: 'us', interval: '$r', names: '/bundle/lang-zh-Hans.c115f3a426.js', tradeLayout: 23}],
        ['443c0fff1a', {hash: '443c0fff1a1908f1772dc05aaa6326f829a222e74a880a937e21078b7fc48682',
            scope: 'Es', timer: 'us', interval: '$r', names: '/bundle/lang-zh-Hans.426d170911.js', tradeLayout: 24}],
        ['a01ad7ce1a', {hash: 'a01ad7ce1a7f443b350689f72798802ebdee72b76c618d8e12c45731b1923ee4',
            scope: 'Os', timer: 'ms', interval: 'br', names: '/bundle/lang-zh-Hans.a5b3b49c4b.js', tradeLayout: 25}],
        ['34dfb8a4eb', {hash: '34dfb8a4eba87dd27d7867a9cc76f1f2ac8f91eb69828ced0bff134444d98919',
            timer: 'ds', interval: 'tr', names: '/bundle/lang-zh-Hans.d66374e368.js'}],
        ['3e8639af06', {hash: '3e8639af06550ec5b03af6c80d4e9af0a927f6b4a508e0dd8b318085b6e6d713',
            timer: 'us', interval: 'tr', names: '/bundle/lang-zh-Hans.2bd229d5ee.js'}],
        ['d8f0c00f1d', {hash: 'd8f0c00f1d1c8cf409817304f59f6c263ec5a6b485fef6008a249989f97c8161',
            timer: 'ds', interval: 'Qo', names: '/bundle/lang-zh-Hans.2bd229d5ee.js'}],
        ['89a670ab8f', {hash: '89a670ab8fbb98b5fabbbc2e27fb49f0ad77656024370d6296a0c0ed511e0740',
            timer: 'us', interval: 'ar', names: '/bundle/lang-zh-Hans.0f88d3af5b.js'}],
        ['1c6ca6eb54', {hash: '1c6ca6eb54e34209be18f305911d46328bf94c342604110e6aae9666d0de63b6',
            timer: 'us', interval: 'ar', names: '/bundle/lang-zh-Hans.0f88d3af5b.js'}],
        ['63f32d0a32', {hash: '63f32d0a32a8e4d007154427b431f80846513e781dee686b9f895de54be12a69',
            timer: 'us', interval: 'ar', names: '/bundle/lang-zh-Hans.0f88d3af5b.js'}],
        ['bb92ef7de7', {hash: 'bb92ef7de73375c299c8b9c89ffca1cf0ea27ff8f547943bb159322d00e660ce',
            timer: 'us', interval: 'ar', names: '/bundle/lang-zh-Hans.0f88d3af5b.js'}],
        ['d9a7100d3f', {hash: 'd9a7100d3f83c86d04a858695900ddb9e42601c6f6ec297672a3a556bf30b863',
            timer: 'cs', interval: 'ar', names: '/bundle/lang-zh-Hans.a56531464e.js'}],
        ['87a54a15f7', {hash: '87a54a15f7581f25e3ff963b5c4157b26164da90a3b107e06a0d83bab33cbeac',
            timer: 'cs', interval: 'er', names: '/bundle/lang-zh-Hans.a56531464e.js'}],
        ['992dd35961', {hash: '992dd35961c71d223e360de2ab677adc10bdfa6543bb07b099de01fd5e58abf2',
            timer: 'cs', interval: 'er', names: '/bundle/lang-zh-Hans.a56531464e.js'}],
        ['c76e4027d8', {hash: 'c76e4027d8cb338bccb1cdd32c827f92c14a15c3e44d2c3799656d0db03f99ac',
            timer: 'us', interval: 'Zo', names: '/bundle/lang-zh-Hans.0c72ec696e.js'}],
        ['4fb5e1334c', {hash: '4fb5e1334c92fc242e1ad4a484bfd0a612561b26276a1c2ad8a68bee7ecc96e1',
            timer: 'os', interval: 'mr', names: '/bundle/lang-zh-Hans.b47274157a.js'}],
        ['ef06dd7a47', {hash: 'ef06dd7a4724f9e2555e01a0ec3eb935e3c1e44dfe2409e363a7c633e297b9d5',
            timer: 'os', interval: 'mr', names: '/bundle/lang-zh-Hans.b47274157a.js'}],
        ['784c82c0ab', {hash: '784c82c0ab94fd0499abf0c4377ed8a2836b627b8b57d297ff5669fe88399d78',
            timer: 'ns', interval: 'dr', names: '/bundle/lang-zh-Hans.b47274157a.js'}],
        ['21515a1bca', {hash: '21515a1bcacaae4775768f8e6832d0877fa288e0f8369e587d379a54f36c21dd',
            timer: 'ts', interval: 'pr', names: '/bundle/lang-zh-Hans.b47274157a.js'}],
        ['28dc9071b5', {hash: '28dc9071b5721fc1c6ea88ea202327de7e4e2ed0bdabf3845f79663dd95433f0',
            timer: 'ts', interval: 'pr', names: '/bundle/lang-zh-Hans.b47274157a.js'}],
        ['f62bce8f30', {hash: 'f62bce8f3018c1f487ab814b31eec93289ce42dfe7df10678ab6a69c46b8dcaf',
            timer: 'ts', interval: 'dr', names: '/bundle/lang-zh-Hans.d12a720290.js'}],
        ['0858e68d80', {hash: '0858e68d80b9b09d094c69024aee81f45dd2e65132dae8817fe8af2a1e54a39e',
            timer: 'ss', interval: 'lr', names: '/bundle/lang-zh-Hans.d12a720290.js'}],
        ['a67a76f50a', {hash: 'a67a76f50ac2ce20c4ad339bc44169287cf1b1f9d6bd326ceb143bae95b44e86',
            timer: 'ss', interval: 'ir', names: '/bundle/lang-zh-Hans.d12a720290.js'}],
        ['fc5403600d', {hash: 'fc5403600d64355a384c393a9ab3b5213859be40f156cefba5bfe1f8b3a7df18',
            timer: 'ss', interval: 'rr', names: '/bundle/lang-zh-Hans.d12a720290.js'}],
        ['45817de6b3', {hash: '45817de6b32ee3563568745487e0f6b65d37d9104d948614154a4a890f5dcf49',
            timer: 'ns', interval: 'ir', names: '/bundle/lang-zh-Hans.1981d80bac.js'}],
        ['be599d53c2', {hash: 'be599d53c271be158bc37d470fcd43b827812054de1d5f707e77d686c2c42d36',
            timer: 'os', interval: 'cr', names: '/bundle/lang-zh-Hans.7467d2f92b.js'}],
        ['113c9e7aba', {hash: '113c9e7aba0a0cef81a1a362df47847eda091547794bae96f93ba650ee668733',
            timer: 'os', interval: 'cr', names: '/bundle/lang-zh-Hans.7467d2f92b.js'}],
        ['4c6da440b5', {hash: '4c6da440b521861b81cf03e547d3cac0f009cac7f5720836b38b830e49917b1b',
            timer: 'os', interval: 'lr', names: '/bundle/lang-zh-Hans.7467d2f92b.js'}],
        ['0f1c482e35', {hash: '0f1c482e35197abe0cb1c630a6d5632dd1fa3feb19394e2be1d9802e7da5d40b',
            timer: 'os', interval: 'lr', names: '/bundle/lang-zh-Hans.7467d2f92b.js'}],
        ['5dbccb4158', {hash: '5dbccb41583962059ebd217c3f003a66bb49ea89fe920e73884580c2e95af93d',
            timer: 'os', interval: 'lr', names: '/bundle/lang-zh-Hans.7467d2f92b.js'}],
        ['1cf3568bf0', {hash: '1cf3568bf000c556d0b9baf07ad5ae28a37100ba61f7427cfe7155f10c643666',
            timer: 'os', interval: 'lr', names: '/bundle/lang-zh-Hans.7467d2f92b.js'}],
        ['9f5e9f1437', {hash: '9f5e9f14377c91261cd3415f43dd6f9ba0408e3a0ee5a55857305541679fe71e',
            timer: 'os', interval: 'lr', names: '/bundle/lang-zh-Hans.7467d2f92b.js'}],
        ['b2c3cb2405', {hash: 'b2c3cb2405f4a3fe460ae417908061c1e770ca2077fdbe1ad1e17d421d6a4356',
            timer: 'cs', interval: 'cr', names: '/bundle/lang-zh-Hans.595c3dbd02.js'}],
        ['5718a4349b', {hash: '5718a4349b4ceb6f57aa773ea5ad700f62535f0b44668933f931273a72c2a52b',
            timer: 'cs', interval: 'cr', names: '/bundle/lang-zh-Hans.f7d3bb3baf.js'}],
        ['95e43dca13', {hash: '95e43dca13fd0cd7099bbf7bfc5fee3d5b0b2364a57b977dadff67fa67ac61f1',
            timer: 'ms', interval: 'dr', names: '/bundle/lang-zh-Hans.f8a09da287.js'}],
        ['221fb9ce33', {hash: '221fb9ce33bd6e94f736d38e7ee4d98aba1e1831a073b32209854db9a8624b99',
            timer: 'ms', interval: 'dr', names: '/bundle/lang-zh-Hans.f8a09da287.js'}],
        ['327fba13ff', {hash: '327fba13ff7c8ec11bb2afb34540f287919f84c97739745345d10879146ef207',
            timer: 'ms', interval: 'dr', names: '/bundle/lang-zh-Hans.cf9571d976.js'}],
        ['4a1547283b', {hash: '4a1547283bb3a58ef66b3deec431658b12ce1e7b1dd2898da535ad437b848f29',
            timer: 'ps', interval: 'fr', names: '/bundle/lang-zh-Hans.7e87a6c308.js'}],
        ['04653a29e3', {
        hash: '04653a29e33f4e6fb9aa5926bcda7079a0d74e29f3f2ff09bb29c9be544d7b89',
        timer: 'cs', interval: 'mr', names: '/bundle/lang-zh-Hans.8b3062d6c4.js',
    }],
        ['355cbfe644', {hash: '355cbfe644c17de4067d40b713fdac1468245ad84d25ea4252bf33e50bb905c5',
            timer: 'Kt', names: '/bundle/lang-zh-Hans.8966451780.js'}],
        ['c6e894e455', {hash: 'c6e894e455e64e4c7d6f057088c64ff69e198b9bb699180ef4f1da1c7bec674a',
            timer: 'Jt', names: '/bundle/lang-zh-Hans.c86210ae37.js'}],
        ['f0f2fa4e23', {hash: 'f0f2fa4e238c6a102fcdf47e659659cd4d8089762b831cd7cd835f6d57f2479e',
            timer: 'Jt', names: '/bundle/lang-zh-Hans.e0bebc14f0.js'}],
        ['f382fb907a', {hash: 'f382fb907a1cda4afbd538362d45e0336243b77f0c8199fc0a0b79165bda2868',
            timer: 'Yt', interval: 'so', names: '/bundle/lang-zh-Hans.a869b004bc.js'}],
        ['e7d3b7b937', {hash: 'e7d3b7b937136aaf3dd8e2275eb1a5586c3bb9bc83aff1924b1d5e0c0fe91d26',
            timer: 'Wt', interval: 'lo', names: '/bundle/lang-zh-Hans.8cb13dd9da.js'}],
        ['6cf4932077', {hash: '6cf49320775ebb22f6dcf43443b9620493083448a0270d739436c895bd14383a',
            timer: 'Yt', interval: 'oo', names: '/bundle/lang-zh-Hans.41c9f7ee07.js'}],
        ['d9070633e4', {hash: 'd9070633e4c1a4f5b76ca32d56a89f3266477a49c0414d404a37a277c2aa9d3d',
            timer: 'Yt', interval: 'oo', names: '/bundle/lang-zh-Hans.41c9f7ee07.js'}],
        ['79501d32e8', {hash: '79501d32e84b46325a04863eebb5cff0825d090f74feabbe4b23478c0866b98a',
            timer: 'Ht', interval: 'oo', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['95859f460f', {hash: '95859f460f7229e0985b5416a67ca99e004fb1766d5388a3b3145cd427134aae',
            timer: 'Ht', interval: 'oo', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['fa3dcbd8be', {hash: 'fa3dcbd8beb87ba105fbce2646d0048978bf0f139dc26802dc749314309abd24',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['f203bbb4dc', {hash: 'f203bbb4dcda14dd0d69f69bbcb667ff18be3d2885b4ef021c53c031e3fcb671',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['034c45c134', {hash: '034c45c1343844b3df4ea62c61431181d57b3f1081ca2b399bd97d568f44d038',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['e530fce102', {hash: 'e530fce10227969e4bef5f92bc3bdf8eef125fc25e37e5dc8877c7a19949f69b',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['fa7b96559e', {hash: 'fa7b96559e179cb4c048a3925ef821c99caf5cfea6f03f568474b05c65e1b144',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['92755728eb', {hash: '92755728eb21f79647d2c89d81623e8a7d520904e4297783415defe5226bff9d',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['d20503364b', {hash: 'd20503364b99fb1ac5f90b559bf950fdcbb95c14c4d80b0e37e96f87747b433f',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['3436114ef2', {hash: '3436114ef27015c4792102345e0dce285cce8b49bee13fc2337fbf9c4858a1b6',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['9f43635c66', {hash: '9f43635c66c52a08c8d453f130f42e1b94e2aaf82aa1ab29cd3b2309cf2e241c',
            timer: 'Ht', interval: 'oo', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['37a8208445', {hash: '37a82084456aba1ddf69302c805bc26a8597a02eeccb32f7bb1c8fc53ad2d927',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['4eaade859c', {hash: '4eaade859cb06c48c84a8ce8fb189a82f66c439d7380275eed47fbfb2a10c444',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['a41f22be20', {hash: 'a41f22be20f9883332edbbd195fa3f1c2adb97f8b3085470d0aa8a5295718aaf',
            timer: 'Ht', interval: 'ro', names: '/bundle/lang-zh-Hans.d496f956d6.js'}],
        ['55e31666b6', {hash: '55e31666b660b09eaa7cbe7c1e229fc86164abfdac05a90f3427d6f75dd6b79e',
            timer: 'Gt', interval: 'oo', names: '/bundle/lang-zh-Hans.21da756262.js'}],
        ['4bd0f36131', {hash: '4bd0f361312a8456562a17ec08483bc5d2188350898c86b16ce3e27f89111e8f',
            timer: 'Gt', interval: 'io', names: '/bundle/lang-zh-Hans.21da756262.js'}],
        ['6b99d81123', {hash: '6b99d8112347ab120c6bee0970280cfdc0e73af08a983db79d45f78fdda4b119',
            timer: 'Gt', interval: 'ro', names: '/bundle/lang-zh-Hans.21da756262.js'}],
        ['a4eb46b02e', {hash: 'a4eb46b02ef0a24f3179b67c6409abbbb70cdeaf6758990584404117937d91c7',
            timer: 'Xt', interval: 'io', names: '/bundle/lang-zh-Hans.21da756262.js'}],
        ['05fe34b6d4', {hash: '05fe34b6d40a67c256b8d9087727c027ec57e60764c5d4d87f09b2e5d50c7025',
            timer: 'Xt', interval: 'io', names: '/bundle/lang-zh-Hans.21da756262.js'}],
        ['19aec1c39b', {hash: '19aec1c39b6ea61ae367408105d39fe1602e532a316ae3c09d2dc604d64ad542',
            timer: 'Vt', interval: 'ro', names: '/bundle/lang-zh-Hans.21da756262.js'}],
        ['6a9833760e', {hash: '6a9833760ea59af82167b9a0b7f8eda583705175071f998dec7fdcb612a28542',
            timer: 'us', interval: 'ir', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['451f56eae2', {hash: '451f56eae266b75fdbec90c6595979c3eceb6141a5977459872158ef1cd9d716',
            timer: 'us', interval: 'ir', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['8735c5e80f', {hash: '8735c5e80f1d88b3ec65a5e43b3ed56c6d1cf1ce8f7ac620f774fab891a260b3',
            timer: 'us', interval: 'ir', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['b695578207', {hash: 'b69557820750a9fe63e15b27a4d9f36fcb62ba6d7fe68af6bf32aa0fd2e0d37c',
            timer: 'us', interval: 'ir', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['90a6c5cd92', {hash: '90a6c5cd92f2b9b281f3dc8c0d1f9c73c0ebb8256621738bf703935e57df1198',
            timer: 'us', interval: 'rr', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['9b948e175f', {hash: '9b948e175fc90bf683d8745f768610ea4816a4506014355a57cee8ae50cdb054',
            timer: 'ds', interval: 'rr', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['7b8dd08ea8', {hash: '7b8dd08ea8c7b8c0d0a3c7620454064e15d100c3a5c92a909033688473bf690b',
            timer: 'us', interval: 'rr', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['6f2c3ea644', {hash: '6f2c3ea644ef127088079b17b2045c96f180243efd9484cffa69dee8b9ae6a89',
            timer: 'ds', interval: 'rr', names: '/bundle/lang-zh-Hans.371cc40366.js'}],
        ['f357727372', {hash: 'f35772737210f3753928db8e2cb3fab0854a2fe94bd101d971177e72cec33301',
            timer: 'ds', interval: 'rr', names: '/bundle/lang-zh-Hans.fe5715b531.js'}],
        ['5d38d857f1', {hash: '5d38d857f122a12cde488be7d0d7c83e12cbbe2bdf7b38260dab26015907bcf9',
            timer: 'ps', interval: 'cr', names: '/bundle/lang-zh-Hans.2051fa74c5.js'}],
        ['bd2af65dff', {hash: 'bd2af65dff0cab0f66af6b5e81e593612949c45958951ec2d5d12309fa941ee9',
            timer: 'cs', interval: 'rr', names: '/bundle/lang-zh-Hans.0087f1dd1b.js'}],
        ['73dc76a357', {hash: '73dc76a3578c8398b3198c0b5baac9db9edf55512dc7b06552579a0cd7a0a76a',
            timer: 'us', interval: 'or', names: '/bundle/lang-zh-Hans.0087f1dd1b.js'}],
        ['fa3f4f3376', {hash: 'fa3f4f3376386fa27fb6a35ef7f74d300038b9cacfbcc151afbd9f6d5ad33b6d',
            timer: 'cs', interval: 'ir', names: '/bundle/lang-zh-Hans.0087f1dd1b.js'}],
        ['8154cba652', {hash: '8154cba652873715334d18fe5a48cb35208bfcc7b841d9bf1f6a30952482e2bb',
            timer: 'us', interval: 'rr', names: '/bundle/lang-zh-Hans.0087f1dd1b.js'}],
        ['97fdc92520', {hash: '97fdc925206e63000e7965a4b5c238d51135b0dce1f111d80ddc67f1c370c691',
            timer: 'us', interval: 'rr', names: '/bundle/lang-zh-Hans.fe5715b531.js'}],
        ['8820ddabc4', {hash: '8820ddabc4312800ab93ec84bf7cebd84d5c519502f451ed0673d7db9e2ebced',
            timer: 'us', interval: 'ir', names: '/bundle/lang-zh-Hans.fe5715b531.js'}],
        ['be9b7301f7', {hash: 'be9b7301f772feba3c6397c1e25d1dd5d9e1025613241dabbcbb0714b98f2869',
            timer: 'us', interval: 'rr', names: '/bundle/lang-zh-Hans.fe5715b531.js'}],
    ]);
    const UNDERGROUND_THEME_NAMES = {
        flooded: '水淹', volcanic: '火山', crystal: '水晶', dark: '幽暗', ancient: '远古', galleries: '坑道',
        lush: '繁茂', industrial: '工业', frozen: '冰封', ossuary: '骸骨', hideout: '巢穴', meteor: '陨石',
    };

    function undergroundEngineSource(source) {
        const scope = source.includes('Os.POKEDEX=[') ? 'Os' : source.includes('Es.POKEDEX=[') ? 'Es' : source.includes('Rs.POKEDEX=[') ? 'Rs' : source.includes('t.POKEDEX=[') ? 't' : 'a';
        const sections = [
            [scope + '.POKEDEX=[', ',' + scope + '.I18n=function'],
            [scope + '.DAYTIME=function', ',' + scope + '.Events=function'],
        ];
        // These bundles register modules through Rs, Es or Os but read them through t.
        const bindings = ['Rs', 'Es', 'Os'].includes(scope) ? `const t=${scope};\n` : '';
        return bindings + sections.map(([start, end]) => {
            const first = source.indexOf(start);
            const last = source.indexOf(end, first + start.length);
            if (first === -1 || last === -1) throw Error('游戏战斗模块的格式无法识别。');
            return source.slice(first, last);
        }).join(';\n');
    }

    async function undergroundTeamNames(url, signal) {
        const shortNames = words => Object.fromEntries(Object.entries(words)
            .filter(([key, value]) => key.length < 32 && typeof value === 'string' && value.length < 18));
        const loaded = window.I18N_DATA?.['zh-Hans']?.pokemon;
        if (loaded?.[1]?.[0] === '妙蛙种子') {
            const names = Object.fromEntries(Object.entries(loaded).map(([id, info]) => [id, info[0]]));
            names.forms = shortNames(window.I18N?.['zh-Hans'] || {});
            return names;
        }
        try {
            const response = await fetch(url, {signal, credentials: 'omit'});
            if (!response.ok) return {};
            const text = await response.text();
            const start = text.indexOf('pokemon:{');
            const end = text.indexOf('},moves:', start);
            if (start === -1 || end === -1) return {};
            const entries = text.slice(start + 'pokemon:{'.length, end)
                .matchAll(/(?:^|,)(\d+):\[("(?:[^"\\]|\\.)*")/g);
            const names = Object.fromEntries(Array.from(entries, ([, id, name]) => [id, JSON.parse(name)]));
            const words = text.slice(end).matchAll(/(?:[,{])(?:"([^"\\]{1,31})"|([\p{L}_$0-9]{1,31})):"([^"\\]{1,17})"/gu);
            names.forms = Object.fromEntries(Array.from(words, match => [match[1] || match[2], match[3]]));
            return names;
        } catch {
            return {};
        }
    }

    // Only retain the public lend cards returned to this game's own friends screen.
    // Never issue a request or inspect headers, request bodies, or login credentials.
    let friendCards = null;
    let friendOwner = '';
    let friendRevision = 0;
    let pendingFriends;
    const friendUID = uid => typeof uid === 'string' && uid.startsWith('f:');
    const trainerKey = save => save?.trainer?.id != null ? save.trainer.since + ':' + save.trainer.id : '';
    function observeFriends() {
        if (typeof window === 'undefined' || !window.fetch) return;
        const original = window.fetch;
        let serial = 0, applied = 0;
        window.fetch = function (...args) {
            const result = original.apply(this, args);
            try {
                const input = args[0];
                const url = new URL(typeof input === 'string' ? input : input?.url || input?.href, location.href);
                const method = url.pathname.match(/^\/rest\/v1\/rpc\/(friends_list|cloud_load|cloud_sync|cloud_sync_p|blob_sync|friend_request|friend_respond|friend_remove|friend_gift|friend_gift_open|friends_clear)$/)?.[1];
                if (!method || (url.origin !== location.origin && url.origin !== 'https://qglircqqrtgdvxawisoz.supabase.co')) return result;
                // Cloud load can establish a new trainer. Other replies belong to the trainer who requested them.
                const requestOwner = method === 'cloud_load' ? null : trainerKey(JSON.parse(localStorage.getItem(SAVE_KEY)));
                if (requestOwner === '') return result;
                if (method === 'friends_list') listRequests++;
                const order = ++serial;
                const read = result.then(async response => {
                    if (!response?.ok || order < applied) return;
                    const data = await response.clone().json();
                    const sync = method === 'cloud_sync' || method === 'cloud_sync_p' || method === 'blob_sync';
                    if (method === 'blob_sync' && (data?.again || data?.sh)) return;
                    if (sync && (!data?.head || data.full === true)) return;
                    const list = sync ? data.flist : method === 'friends_clear' ? [] : method === 'cloud_load' ? data?.friends :
                        Array.isArray(data) ? data : data?.list;
                    if (!Array.isArray(list) || order < applied) return;
                    const cards = [];
                    for (const f of list) {
                        if (f?.status !== 'accepted' || !f.uid || !Array.isArray(f.lend)) continue;
                        for (const mon of f.lend) {
                            if (!mon?.u || !Number.isInteger(mon.id)) continue;
                            const {u, id, shiny, level, rank, taste, sb} = mon;
                            cards.push({from: f.uid, name: String(f.name || '好友').split('#')[0], since: f.since,
                                pts: +f.pts || 0, incoming: Array.isArray(f.fpIn) && f.fpIn[1] === f.since ? +f.fpIn[0] || 0 : 0,
                                u, id, shiny: !!shiny, level, rank, taste, sb: Number.isFinite(sb) && sb >= 0 ? sb : undefined});
                        }
                    }
                    const cloudOwner = (sync || method === 'cloud_load') && trainerKey(data.save?.data ?? data.save);
                    const owner = cloudOwner || (method === 'cloud_load' ? '' : trainerKey(JSON.parse(localStorage.getItem(SAVE_KEY))));
                    if (requestOwner && owner !== requestOwner) return;
                    applied = order;
                    friendCards = cards;
                    friendOwner = owner;
                    friendRevision++;
                    lastRefreshFailed = false;
                    if (method === 'friends_list') lastListRead = Date.now();
                    else if (method === 'cloud_load') lastListRead = 0;
                }).catch(() => {});
                pendingFriends = read;
                read.then(() => { if (pendingFriends === read) pendingFriends = null; });
            } catch { /* The game must always receive the original response. */ }
            return result;
        };
    }

    function loanSnapshot(save) {
        const owner = trainerKey(save);
        if (!owner || !friendCards) return null;
        if (!friendOwner) friendOwner = owner;
        return owner === friendOwner ? friendCards : null;
    }

    // A five-minute recommendation can be stale as soon as a loan is listed or used.
    function eliteLoanKey(save, now, cards) {
        const {year, month, day} = parisDateParts(now);
        const today = [year, month, day].join('-');
        const used = save.fl?.day === today && save.fl.used;
        const sent = save.under?.day === today && save.under.used;
        const away = new Set((save.under?.slots || []).flatMap(s => s?.team || s?.mons?.map(m => m.uid) || []));
        // A removed offer can still consume one of that friend's three daily slots.
        const usedIds = Object.keys(used || {});
        const offers = cards?.map(c => {
            const uid = 'f:' + c.from + ':' + c.u;
            const count = usedIds.filter(key => key.startsWith('f:' + c.from + ':')).length;
            return [c, count, !!(used?.[uid] || sent?.[uid] || away.has(uid)), save.fl?.fp?.[c.from]];
        });
        return JSON.stringify([trainerKey(save), today, save.adv?.unlocked, save.adv?.badges, offers]);
    }

    async function settleFriendRead() {
        if (!pendingFriends) return;
        let timer;
        const timeout = new Promise(resolve => { timer = setTimeout(resolve, 1800); });
        try { await Promise.race([pendingFriends, timeout]); }
        finally { clearTimeout(timer); }
    }

    // Only manual actions may use the game's Refresh button. Automatic previews
    // and retries use loanSnapshot, even when the five-minute cooldown has ended.
    let refreshFriendsJob;
    let lastListRead = 0;
    let listRequests = 0;
    let lastRefreshFailed = false;
    function friendRefreshButton() {
        return document.querySelector('#friends-root [data-fr-refresh]');
    }

    function prepareFriendsPage() {
        const root = document.getElementById('friends-root');
        if (!root || friendRefreshButton() || document.hidden) return false;
        const tab = document.querySelector('#side [data-screen="friends"], #tabs [data-screen="friends"]');
        const previous = document.querySelector('#side [data-screen].active, #tabs [data-screen].active');
        const screen = previous && document.getElementById('screen-' + previous.dataset.screen);
        if (!tab || tab === previous || !screen?.classList.contains('active') ||
            tab.matches(':disabled,.locked,[hidden]') || previous.matches(':disabled,.locked')) return false;
        const panel = screen.querySelector('#raid-root > .rh-pn[data-pn]');
        const page = panel?.dataset.pn;
        if ((page && page !== 'chroma' && page !== 'mega') ||
            screen.querySelector('[data-ug-big]:not([hidden])')) return false;
        const scroller = panel?.querySelector('.pg-info');
        const offset = scroller?.scrollTop;
        const focus = document.activeElement;
        const x = window.scrollX, y = window.scrollY;
        try {
            tab.click();
        } finally {
            // Return synchronously, before waiting for the network. Only use the
            // page tabs, never a challenge, battle, gift, or expedition control.
            if (document.querySelector('#screen-friends.active')) {
                previous.click();
                if (page && !screen.querySelector('#raid-root > .rh-pn[data-pn="' + page + '"]')) {
                    screen.querySelector('#raid-root [data-raid-page="' + page + '"], #raid-root [data-raid-drawer="' + page + '"]')?.click();
                }
                const restored = screen.querySelector('#raid-root > .rh-pn .pg-info');
                if (restored && offset != null) restored.scrollTop = offset;
                if (focus?.isConnected && focus !== document.body) focus.focus?.({preventScroll: true});
                window.scrollTo({left: x, top: y, behavior: 'instant'});
            }
        }
        return !!friendRefreshButton();
    }

    async function refreshFriends() {
        if (pendingFriends) await settleFriendRead();
        const save = JSON.parse(localStorage.getItem(SAVE_KEY));
        const owner = trainerKey(save);
        if (!owner || (owner === friendOwner && lastListRead && Date.now() - lastListRead < 300000)) return;
        const before = listRequests;
        const revision = friendRevision;
        const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
        if (!friendRefreshButton()) {
            if (!prepareFriendsPage()) return;
            // Entering the tab can already start a request on an old game session.
            await pause(220);
        }
        if (before === listRequests && revision === friendRevision) {
            const button = friendRefreshButton();
            if (!button || button.disabled || trainerKey(JSON.parse(localStorage.getItem(SAVE_KEY))) !== owner) return;
            button.click();
        }
        for (let tick = 0; tick < 100 && revision === friendRevision; tick++) {
            await pause(60);
            if (listRequests !== before && !pendingFriends) break;
        }
        lastRefreshFailed = revision === friendRevision;
    }

    function ensureFriends() {
        if (!refreshFriendsJob) {
            refreshFriendsJob = refreshFriends().catch(() => { lastRefreshFailed = true; })
                .finally(() => { refreshFriendsJob = null; });
        }
        return refreshFriendsJob;
    }

    // Battle stats depend on the disliked stat and the five current taste levels.
    // Feeding history and key order can differ between cloud and friends responses.
    function loanTasteKey(taste) {
        if (!taste?.h) return '';
        return JSON.stringify([taste.h, ...['atk', 'def', 'spa', 'spd', 'spe'].map(stat => Number(taste.up?.[stat]) || 0)]);
    }

    function sameLoan(save, info, day) {
        const used = save.fl?.day === day && save.fl.used;
        if (!info || used?.[info.uid]) return false;
        const card = loanSnapshot(save)?.find(c => 'f:' + c.from + ':' + c.u === info.uid);
        if (!card || card.since !== info.since || (save.under?.day === day && save.under.used?.[info.uid]) ||
            save.under?.slots?.some(slot => slot.team?.includes(info.uid) || slot.mons?.some(m => m.uid === info.uid))) return false;
        if (Object.keys(used || {}).filter(key => key.startsWith('f:' + card.from + ':')).length >= 3) return false;
        return card.id === info.id && card.level === info.level && card.shiny === info.shiny &&
            (card.rank || 0) === info.rank && card.sb === info.sb && loanTasteKey(card.taste) === loanTasteKey(JSON.parse(info.taste ?? 'null'));
    }

    function showLoans(container, info, underground = false) {
        container.replaceChildren();
        if (!info) return;
        if (!info.loaded) {
            container.append(element('p', '暂未读取好友名单。' + (lastRefreshFailed ? '刷新未成功。' : '') +
                '当前仅用自有成员，可稍后重试。', 'muted'));
            return;
        }
        if (lastRefreshFailed) container.append(element('p', '好友刷新未成功，使用上次读取的名单。', 'muted'));
        const details = element('details');
        const {rows} = info;
        const usable = rows.filter(row => !row.reason).length;
        details.append(element('summary', '好友借用 · 可用 ' + usable + '/' + rows.length +
            ' 只 · 今日已用 ' + rows.filter(row => row.used).length + ' 只'));
        details.append(element('p', info.dailyLimit ? '每日异色团体战最多借 ' + info.dailyLimit + ' 只 100 级闪光，开始战斗才消耗当天借用资格。' :
            underground ? '每队最多借 1 只。出发即用掉当天资格。友谊加成只计金币、碎片和道具，晶洞不加成。' :
            '每队最多借 1 只 100 级闪光。友谊掉落加成仅适用于地下通道。', 'muted'));
        for (const row of rows) details.append(element('p', row.name + ' · ' + row.source + ' · ' +
            (row.reason || '今日可借 1 次 · 该好友今日剩余 ' + row.remaining + '/3') +
            ' · 地下通道 +' + Math.round(100 * row.bonus) + '%', row.reason ? 'muted' : ''));
        container.append(details);
    }

    // This helper is serialized into both simulation workers. All combat state is disposable.
    function loanRoster(runtime, cards, names, now, zone) {
        const {Game: game, CONFIG: config, Underground: ug, FORMS: forms} = runtime;
        const save = game.S;
        const under = !zone;
        const rows = [], mons = [], byUid = new Map();
        const info = {loaded: Array.isArray(cards), rows, dailyLimit: zone?.daily ? config.RAID.LENT : 0};
        if (!info.loaded || !config.FRIENDS?.LOOT || !ug.dayKey) return {info, mons};
        const today = ug.dayKey(now);
        const party = new Set((save.under?.slots || []).flatMap(s => s.team || s.mons?.map(m => m.uid) || []));
        const used = save.fl?.day === today ? save.fl.used : null;
        const usedIds = Object.keys(used || {});
        const place = under ? 'sinnoh' : zone.region;
        const here = !place || game.regionDone(place);
        for (const card of cards) {
            const {id, from, u, name: source, since} = card;
            const uid = 'f:' + from + ':' + u;
            if (byUid.has(uid) || !game.DEX[id] || game.isLegend(id)) continue;
            // FriendLend checks the entire day's used list, including cards no longer on offer.
            const remaining = Math.max(0, 3 - usedIds.filter(key => key.startsWith('f:' + from + ':')).length);
            const base = forms.isMega(id) ? forms.baseOf(id) : id;
            const region = game.regionOfDex(base);
            const points = save.fl?.fp?.[from];
            const local = since && points?.[1] === since ? +points[0] || 0 : 0;
            const total = card.pts + (since ? local + card.incoming : 0);
            const level = config.FRIENDS.LEVELS.filter(v => total >= v).length;
            const bonus = config.FRIENDS.LOOT[level - 1] || 0;
            const mon = {id, uid, level: Math.max(1, Math.min(config.MAX_LEVEL, card.level | 0)), xp: 0,
                shiny: !!card.shiny, lent: {from, name: source, u, remaining}, friendBonus: bonus};
            if (zone?.daily && level) mon.statMult = config.FRIENDS.BONUS?.[level - 1] || 1;
            if (mon.shiny && card.sb >= 0) mon.sb = Math.min(card.sb | 0, Math.round(config.SHINY_DEX.MAX * 100));
            if (card.rank >= 1 && card.rank <= 5) mon.rank = card.rank | 0;
            if (card.taste && runtime.TASTES?.valid(card.taste)) mon.taste = card.taste;
            const spent = !!used?.[uid] || !!(save.under?.day === today && save.under.used?.[uid]);
            const reason = spent ? '今日已用' : !remaining ? '该好友今日已借满 3 只' :
                party.has(uid) ? '正在探险' : !here ? '使用地区联盟未通关' :
                !region || !game.regionDone(region) ? '所属地区联盟未通关' :
                mon.level !== 100 ? '未满 100 级' : !under && !mon.shiny ? '非闪光' :
                !zone?.daily && game.can(mon, under ? 'region' : 'zone', under ? 'sinnoh' : zone.id) ? '地区限制' : '';
            const row = {uid, id, source, since, points: total, used: spent, bonus, remaining, reason, name: simulationName(runtime, names, id),
                level: mon.level, shiny: mon.shiny, rank: mon.rank || 0, sb: card.sb, taste: JSON.stringify(card.taste ?? null)};
            rows.push(row);
            byUid.set(uid, mon);
            if (!reason) mons.push(mon);
        }
        // f: IDs are resolved separately by the native engine. Prefer the per-battle
        // clone so HP, status and turn changes cannot leak into the next trial.
        if (mons.length) runtime.FriendLend = {
            mon: uid => game.S.mons.find(m => m.uid === uid) || byUid.get(uid),
            isCopy: uid => String(uid).startsWith('f:'),
            keep() {}, step() {}, lock() { return null; }, hereLock() { return null; },
        };
        return {info, mons};
    }

    function simulationName(runtime, names, id) {
        const forms = runtime.FORMS;
        if (forms.isMega(id)) {
            const base = names[forms.baseOf(id)] || runtime.Game.DEX[forms.baseOf(id)]?.name;
            const tag = forms.tagOf(id);
            if (base) return tag === 'P' ? '原始' + base : '超级' + base + (tag.slice(1) || '');
        }
        const full = {17201: '刺刺耳皮丘', 64601: '暗黑酋雷姆', 64602: '焰白酋雷姆', 72001: '解放胡帕'};
        if (full[id]) return full[id];
        const variant = forms.LIST?.find(row => row.id === id && row.base !== id);
        const label = variant && names.forms?.[variant.form];
        if (label && names[variant.base]) return variant.full ? label : names[variant.base] + '（' + label + '）';
        return names[id] || runtime.Game.DEX[id]?.name || '#' + id;
    }

    // The same team search can use either a dedicated worker or a private in-memory channel.
    function runUndergroundTeamWorker(loadEngine, channel = self, checkpoint, runtime) {
        const themeSlots = (ug, config, under) => {
            const slots = ug.slots();
            const bays = Array.from({length: ug.slotsMax()}, (_, index) => index);
            const assigned = new Map();
            const legacy = [];
            for (const slot of slots) {
                if (bays.includes(slot.bay) && !assigned.has(slot.bay)) assigned.set(slot.bay, slot);
                else legacy.push(slot);
            }
            for (const bay of bays) if (!assigned.has(bay) && legacy.length) assigned.set(bay, legacy.shift());
            const pending = bays.filter(bay => !assigned.has(bay));
            const taken = new Set([...assigned.values()].map(slot => slot.theme));
            const ready = [];
            for (const bay of pending) {
                const key = under?.next?.[bay];
                const theme = config.THEMES.find(item => item.key === key);
                if (theme && !taken.has(key)) {
                    ready.push({bay, theme});
                    taken.add(key);
                }
            }
            return {ready, pending};
        };

        const average = values => values.reduce((sum, value) => sum + value, 0) / values.length;

        function candidateTeams(game, adventure, available, guards, saved, fixed = [], anchor = null) {
            if (available.length < 3 || available.filter(mon => !mon.lent).length < 2) return {teams: []};
            const options = available.map(mon => {
                const scores = guards.map(id => adventure.counterParts(mon, {id, level: 100, boss: false}).value);
                const raw = average(scores);
                strength.set(mon.uid, Math.max(raw, strength.get(mon.uid) || 0));
                return {mon, scores, raw};
            });
            // Match the game's Underground Optimise order before normalizing guard scores.
            const seen = new Set();
            let ranked = [...options].sort((a, b) => b.raw - a.raw).filter(({mon}) => {
                const key = game.beingOf(mon);
                return !key || (!seen.has(key) && seen.add(key));
            });
            let nativeTeam;
            for (let i = 0; i < 4 && ranked.length >= 3; i++) {
                const ids = adventure.counterTeam(ranked.map(({mon, raw}) => ({
                    uid: mon.uid, value: raw, dot: 0, para: 0, legend: game.isLegend(mon.id),
                })), 3, Infinity);
                const team = ids.map(id => game.getMon(id));
                const conflict = team.find((mon, pos) => team.slice(0, pos).some(other => (mon.lent && other.lent) || game.teamApart(mon, other)));
                if (!conflict) { nativeTeam = team; break; }
                ranked = ranked.filter(item => item.mon !== conflict);
            }
            const scales = guards.map((_, index) => Math.max(1, ...options.map(item => item.scores[index])));
            for (const item of options) item.scores = item.scores.map((score, index) => score / scales[index]);
            options.sort((left, right) => average(right.scores) - average(left.scores));
            const shortlist = new Set();
            const groups = new Set();
            for (const option of options) {
                // Mega forms share a team slot, but have different battle stats and typings.
                const group = game.isMegaMon(option.mon) ? option.mon.id : game.beingOf(option.mon);
                if (!groups.has(group)) {
                    groups.add(group);
                    shortlist.add(option);
                }
                if (shortlist.size === 12) break;
            }
            for (let index = 0; index < guards.length && shortlist.size < 18; index++) {
                const best = options.reduce((left, right) => right.scores[index] > left.scores[index] ? right : left);
                shortlist.add(best);
            }
            // Also keep enough non-Mega partners even when Mega forms dominate the ranking.
            for (const option of options.filter(item => !game.isMegaMon(item.mon)).slice(0, 6)) shortlist.add(option);
            const loans = options.filter(item => item.mon.lent);
            if (loans.length) {
                for (const item of options.filter(row => !row.mon.lent).slice(0, 8)) shortlist.add(item);
                for (const item of loans.slice(0, 4)) shortlist.add(item);
                shortlist.add(loans.sort((x, y) => y.mon.friendBonus - x.mon.friendBonus)[0]);
            }
            for (const item of options) if (fixed.includes(item.mon) || anchor?.includes(item.mon)) shortlist.add(item);
            const selected = [...shortlist];
            const compatible = (a, b) => !(a.lent && b.lent) && !game.teamApart(a, b) && game.beingOf(a) !== game.beingOf(b);
            const triples = [];
            for (let first = 0; first < selected.length - 2; first++) {
                for (let second = first + 1; second < selected.length - 1; second++) {
                    if (!compatible(selected[first].mon, selected[second].mon)) continue;
                    for (let third = second + 1; third < selected.length; third++) {
                        const team = [selected[first], selected[second], selected[third]];
                        if (fixed.length && !fixed.every(mon => team.some(item => mon === item.mon))) continue;
                        if (!compatible(team[0].mon, team[2].mon) || !compatible(team[1].mon, team[2].mon)) continue;
                        const coverage = average(guards.map((_, index) => Math.max(...team.map(item => item.scores[index]))));
                        const strength = average(team.map(item => average(item.scores)));
                        triples.push({team: team.map(item => item.mon), score: coverage + strength});
                    }
                }
            }
            triples.sort((left, right) => right.score - left.score);
            const teams = [];
            const ids = new Set();
            function add(team) {
                if (!team || team.length !== 3 || team.filter(mon => mon.lent).length > 1 ||
                    !fixed.every(mon => team.includes(mon))) return;
                const key = JSON.stringify(team.map(mon => mon.uid));
                if (!ids.has(key)) {
                    ids.add(key);
                    teams.push(team);
                }
            }
            if (fixed.length && !fixed.every(mon => nativeTeam?.includes(mon))) nativeTeam = null;
            add(nativeTeam);
            if (anchor && anchor.every(mon => available.includes(mon))) add(anchor);
            add(triples[0]?.team);
            if (loans.length) {
                add(triples.find(row => row.team.every(mon => !mon.lent))?.team);
                add(triples.find(row => row.team.some(mon => mon.lent))?.team);
                add(triples.find(row => row.team.includes(loans[0].mon))?.team);
            }
            const megaChoices = new Set();
            for (const {team} of triples) {
                const mega = team.find(mon => game.isMegaMon(mon));
                if (!mega || megaChoices.has(mega.id)) continue;
                megaChoices.add(mega.id);
                add(team);
                if (megaChoices.size >= 4) break;
            }
            for (const mon of triples[0]?.team ?? []) add(triples.find(item => !item.team.includes(mon))?.team);
            for (const {team} of triples) {
                if (teams.length >= 6) break;
                if (teams.every(other => other.filter(mon => team.includes(mon)).length < 2)) add(team);
            }
            for (const {team} of triples) {
                if (teams.length >= 6) break;
                add(team);
            }
            const byId = new Map(available.map(mon => [mon.uid, mon]));
            const manual = Array.isArray(saved) ? saved.map(id => byId.get(id)) : [];
            if (manual.length === 3 && manual.every(Boolean) && new Set(manual).size === 3 &&
                compatible(manual[0], manual[1]) && compatible(manual[0], manual[2]) && compatible(manual[1], manual[2])) {
                add(manual);
            }
            return {teams, nativeTeam};
        }

        // Average over the loot table for each cleared floor. A handful of sampled rare
        // drops would otherwise dominate the much smaller battle simulation sample.
        const candyIds = ['exp-candy-s', 'exp-candy-m', 'exp-candy-xl', 'exp-candy-big'];
        const tierKeys = ['common', 'uncommon', 'rare', 'legendary', 'supreme'];
        const rewardKeys = ['geodes', ...tierKeys, 'shards', 'money', 'fossils', 'rareCandy', ...candyIds];

        function geodeValues(config, ug) {
            // Roll upgrades first, then fall back to the next lower non-empty gem pool.
            const pools = ug.gemKinds();
            const values = tierKeys.map((_, tier) => {
                while (tier > 0 && !pools[tier]?.length) tier--;
                return pools[tier]?.length ? config.GEM_PRICE[tier] : 0;
            });
            // Only the first three tiers can upgrade. Legendary never rolls into Supreme.
            for (let tier = 2; tier >= 0; tier--) {
                const chance = config.GEODE_UP[tier];
                values[tier] += chance * (values[tier + 1] - values[tier]);
            }
            return values;
        }

        function expeditionYield(a, game, ug) {
            const config = a.CONFIG.UNDERGROUND;
            const loot = config.LOOT;
            const prices = geodeValues(config, ug);
            const save = game.S;
            const unlocked = region => a.STORY.regionUnlocked(region, save.adv);
            const allowed = id => {
                if (id.endsWith('-stone') && !/^(fire|water|thunder|leaf|moon)-/.test(id))
                    return unlocked(id === 'sun-stone' ? 'johto' : 'sinnoh');
                const evolutions = Object.values(a.EVOLUTIONS).flat().filter(row => row.item === id);
                return !evolutions.length || evolutions.some(row => unlocked(game.regionOfDex(row.to)));
            };
            const fossils = Object.entries(loot.FOSSILS).some(([region, list]) => unlocked(region) &&
                (!loot.FOSSIL_AFTER?.includes(region) || list.some(([id]) => game.famIds(id).some(key => save.dex[key]))));
            const plates = a.CONFIG.WORLDBOSS?.UNLOCK && game.regionDone(a.CONFIG.WORLDBOSS.UNLOCK) &&
                (save.wb?.live || save.seen?.[493] || save.dex?.[493]);
            const pool = loot.ITEMS.map(row => row.kind === 'item'
                ? {...row, choices: (row.of || [row.id]).filter(allowed)} : row).filter(row => {
                if (row.kind === 'item') return row.choices.length;
                if (row.kind === 'fossil') return fossils;
                if (row.kind === 'plate') return plates;
                return row.tier !== 4 || a.Mega?.open?.();
            });
            const empty = () => Object.fromEntries(rewardKeys.map(key => [key, 0]));
            const bands = loot.BANDS.map((start, index) => {
                function odds(guard) {
                    let sum = 0;
                    const weights = empty();
                    const amount = guard ? loot.GUARD_MULT : 1;
                    for (const row of pool) {
                        if (guard && !row.guard) continue;
                        const weight = row.w[index] || 0;
                        sum += weight;
                        if (row.kind === 'geode') {
                            weights.geodes += weight;
                            weights[tierKeys[row.tier]] += weight;
                        } else if (row.kind === 'shards') {
                            weights.shards += weight * loot.SHARDS[index] * amount;
                        } else if (row.kind === 'money') {
                            weights.money += weight * loot.MONEY[index] * amount;
                        } else if (row.kind === 'fossil') {
                            weights.fossils += weight;
                        } else if (row.kind === 'item') {
                            for (const id of row.choices) {
                                const share = weight / row.choices.length;
                                if (id === 'rare-candy') weights.rareCandy += share;
                                else if (candyIds.includes(id)) weights[id] += share;
                            }
                        }
                    }
                    const rolls = guard ? loot.GUARD_ROLLS : loot.WALL_ROLLS;
                    for (const key of rewardKeys) weights[key] *= rolls / (sum || 1);
                    // Guaranteed rewards are independent of the random wall/guard rolls.
                    if (guard) weights.shards += loot.GUARD_SHARDS[index];
                    else weights.money += loot.FIGHT[index];
                    return weights;
                }
                return {start, end: (loot.BANDS[index + 1] ?? config.FLOORS + 1) - 1, wall: odds(false), boss: odds(true)};
            });
            const cache = new Map();
            return (from, floor) => {
                const key = from + ':' + floor;
                if (cache.has(key)) return cache.get(key);
                const multiplier = Math.min(2, Math.max(1, (ug.bonusOf?.(from) || 1) * (config.LOOT_MULT || 1)));
                const result = empty();
                for (const band of bands) {
                    const start = Math.max(from, band.start), end = Math.min(floor, band.end);
                    if (start > end) continue;
                    const walls = end - start + 1;
                    const gap = config.GUARD_EVERY;
                    const bosses = gap ? Math.floor(end / gap) - Math.floor((start - 1) / gap) : 0;
                    for (const name of rewardKeys) {
                        result[name] += walls * band.wall[name] + bosses * band.boss[name];
                    }
                }
                for (const name of rewardKeys) result[name] *= multiplier;
                result.geodeValue = tierKeys.reduce((sum, name, tier) => sum + result[name] * prices[tier], 0);
                result.candyXP = candyIds.reduce((xp, id) => xp + result[id] * a.CONFIG.EXP_CANDIES[id].xp, 0);
                cache.set(key, result);
                return result;
            };
        }

        function summarize(trials) {
            const floors = trials.map(row => row.floor);
            const sorted = [...floors].sort((left, right) => left - right);
            const middle = (sorted.length - 1) / 2;
            const rewards = Object.fromEntries([...rewardKeys, 'candyXP', 'geodeValue'].map(key =>
                [key, average(trials.map(row => row[key]))]));
            const shardValue = rewards.shards + rewards.geodeValue;
            const duration = average(trials.map(row => row.duration));
            // Total value / total elapsed hours, not the mean of individual run rates.
            const hourlyValue = duration > 0 ? shardValue * 3600000 / duration : 0;
            return {
                low: sorted[Math.floor(middle / 2)], high: sorted[Math.ceil(middle * 1.5)],
                peak: sorted.at(-1), median: (sorted[Math.floor(middle)] + sorted[Math.ceil(middle)]) / 2,
                ...rewards, shardValue, hourlyValue, duration,
                mean: average(sorted), reached150: sorted.filter(floor => floor >= 150).length,
                reached200: sorted.filter(floor => floor >= 200).length, trials: sorted.length,
            };
        }

        // Keep interchangeable copies in the same bucket (including all Mega forms).
        // A bucket with >= k members can supply at most one member to each of k teams.
        const strength = new Map();
        function reserveTeams(game, mons, limit) {
            if (limit <= 0) return [];
            const groups = new Map();
            const score = mon => strength.get(mon.uid) || 0;
            for (const mon of mons) {
                const group = mon.lent ? 'friend-loan' : game.beingOf(mon);
                if (!groups.has(group)) groups.set(group, []);
                groups.get(group).push(mon);
            }
            const pools = [...groups.values()];
            for (const pool of pools) pool.sort((a, b) => score(b) - score(a));
            for (let count = Math.min(limit, Math.floor(mons.length / 3)); count > 0; count--) {
                if (pools.reduce((sum, pool) => sum + Math.min(pool.length, count), 0) < count * 3) continue;
                const left = pools.map(pool => pool.slice(0, count));
                const teams = [];
                for (let k = count; k > 0; k--) {
                    const team = [];
                    const choices = left.filter(pool => pool.length).sort((a, b) =>
                        Number(b.length >= k) - Number(a.length >= k) || score(b[0]) - score(a[0]));
                    for (const pool of choices) {
                        const i = pool.findIndex(mon => team.every(other => !game.teamApart(other, mon) && game.beingOf(other) !== game.beingOf(mon)));
                        if (i < 0) continue;
                        team.push(pool.splice(i, 1)[0]);
                        if (team.length === 3) break;
                    }
                    if (team.length < 3) break;
                    teams.push(team);
                }
                if (teams.length === count) return teams;
            }
            return [];
        }

        function compareYield(priority) {
            return (left, right) => priority === 'time'
                ? right.hourlyValue - left.hourlyValue || left.duration - right.duration || right.shardValue - left.shardValue
                : right.shardValue - left.shardValue || right.hourlyValue - left.hourlyValue || right.mean - left.mean;
        }

        channel.onmessage = async ({data: {raw, now, names, helper, ports = [], priority, friends, focus, locks = [], held = []}}) => {
            try {
                const byYield = compareYield(priority);
                const snapshot = JSON.parse(raw);
                const collection = snapshot?.fmt === 2 ? snapshot.mz?.m : snapshot?.mons;
                if (!snapshot?.adv || !Array.isArray(collection) || (snapshot.fmt !== undefined && snapshot.fmt !== 2)) {
                    throw Error('找不到可用的冒险进度或宝可梦存档。');
                }
                const a = runtime || {
                    Clock: {now: () => now}, dispatchEvent() {}, addEventListener() {},
                    CandyRun: {run: () => a.Game.S.candy?.run},
                };
                const storage = {getItem: key => key === 'gachamon-save-v1' ? raw : null, setItem() {}, removeItem() {}};
                const document = {documentElement: {lang: 'fr'}, querySelector: () => null};
                let randomState = 0;
                const randomMath = Object.create(Math);
                const random = () => {
                    randomState = (Math.imul(1664525, randomState) + 1013904223) >>> 0;
                    return randomState / 4294967296;
                };
                Object.defineProperty(randomMath, 'random', {value: random});
                const translate = (text, values) => text.replace(/\{([^}]+)\}/g, (key, name) => values?.[name] ?? key);
                if (!runtime) loadEngine(a, translate, setTimeout, () => 0, storage, document, {hostname: ''}, randomMath);
                const game = a.Game;
                const adventure = a.Adventure;
                const ug = a.Underground;
                game.load();
                if (!ug.unlocked()) throw Error('本机存档还未解锁地下通道。');
                if (ug.left() === 0) throw Error('今日探险次数已用完。');
                const {ready: open, pending} = themeSlots(ug, a.CONFIG.UNDERGROUND, game.S.under);
                if (!pending.length) throw Error('当前没有空闲的探险槽位。');
                const ready = focus == null ? open : open.filter(row => row.bay === focus.bay && row.theme.key === focus.theme);
                if (!ready.length) throw Error(focus == null ? '本机存档还没有生成空槽主题。等游戏显示主题并保存后再读取。' :
                    '指定坑已占用或主题已变化，请重新选择空闲坑。');
                const loans = loanRoster(a, friends, names || {}, now);
                let available = game.S.mons.concat(loans.mons).filter(mon => mon?.level === 100 && game.DEX[mon.id] && mon.uid && !ug.why(mon));
                if (!helper) channel.postMessage({type: 'loans', info: loans.info});
                const blocked = new Set();
                const assignment = new Map(), must = new Map();
                const offers = new Map(loans.info.rows.map(row => [row.uid, row]));
                const roster = new Map(available.map(mon => [mon.uid, mon]));
                const used = locks.length && game.S.under.day === ug.dayKey(now) ? game.S.under.used : null;
                const bayName = bay => (bay + 1) + ' 号坑';
                const rejects = (left, right) => left.lent && right.lent || game.teamApart(left, right) ||
                    game.beingOf(left) === game.beingOf(right);
                const namesOf = mons => mons.map(mon => simulationName(a, names, mon.id)).join('、');
                for (const rule of locks) {
                    if (!rule?.uid || !['must', 'keep', 'skip'].includes(rule.kind) || assignment.has(rule.uid) || blocked.has(rule.uid))
                        throw Error('队员锁定规则重复或不完整，请重新设置。');
                    if (rule.kind === 'skip') { blocked.add(rule.uid); continue; }
                    if (!open.some(row => row.bay === rule.bay && row.theme.key === rule.theme))
                        throw Error(bayName(rule.bay) + '已占用或主题变化，请重新核对锁定。');
                    assignment.set(rule.uid, rule.bay);
                    if (focus && focus.bay !== rule.bay) { blocked.add(rule.uid); continue; }
                    const mon = roster.get(rule.uid), offer = offers.get(rule.uid);
                    const eligible = mon && mon.id === rule.id && (!mon.lent || rule.since === offer?.since);
                    if (!eligible) {
                        blocked.add(rule.uid);
                        if (rule.kind === 'keep') continue;
                        const reason = offer?.reason || (used?.[rule.uid] ? '今日已参加地下通道' :
                            rule.uid.startsWith('f:') ? '好友已撤回、未读取名单或借用资格已变化' :
                                '当前不可派遣，请检查是否在仓库、达到 100 级、形态未变且未被占用');
                        throw Error(bayName(rule.bay) + '必带的' + rule.name + '无法使用。' + reason + '。');
                    }
                    if (rule.kind !== 'must') continue;
                    const other = pending.find(other => other !== rule.bay && game.S.eventTeams?.['under:' + other]?.includes(rule.uid));
                    if (other != null) throw Error(rule.name + '已在游戏的' + bayName(other) + '待选队伍，请先移出再模拟。');
                    const group = must.get(rule.bay) || [];
                    if (group.length >= 3) throw Error(bayName(rule.bay) + '最多指定 3 只。');
                    for (const chosen of group) {
                        if (chosen.lent && mon.lent) throw Error(bayName(rule.bay) + '每队最多借 1 只好友宝可梦。');
                        if (rejects(chosen, mon)) throw Error(bayName(rule.bay) + namesOf([chosen, mon]) + '无法同队，请检查相同形态或 Mega 限制。');
                    }
                    group.push(mon);
                    must.set(rule.bay, group);
                }
                if (must.size > ug.left()) throw Error('必带队伍有 ' + must.size + ' 队，今日只剩 ' + ug.left() + ' 趟。请减少锁定或单独模拟。');
                // A single-bay rerun must leave the other rows dispatchable, including
                // each lender's remaining daily allowance. Never reserve a whole species.
                const occupied = new Set(), borrowed = new Map();
                if (held.length >= ug.left()) throw Error('剩余次数已留给其他坑，未改动原方案。');
                for (const row of held) {
                    if (!focus || focus.bay === row.bay || !open.some(hole => hole.bay === row.bay && hole.theme.key === row.theme))
                        throw Error('其他坑状态已变化，请重新模拟本波。');
                    for (const member of row.team) {
                        const mon = roster.get(member.uid);
                        if (!mon || mon.id !== member.id || occupied.has(member.uid) ||
                            (mon.lent && member.since !== offers.get(member.uid)?.since))
                            throw Error(bayName(row.bay) + '的队员已变化，请重新模拟。');
                        occupied.add(mon.uid);
                        if (!mon.lent) continue;
                        const from = mon.lent.from;
                        const count = (borrowed.get(from) || 0) + 1;
                        if (count > mon.lent.remaining) throw Error('其他坑的好友借用次数不足，请重新核对。');
                        borrowed.set(from, count);
                    }
                }
                for (const mon of available) if (mon.lent) {
                    mon.lent.remaining -= borrowed.get(mon.lent.from) || 0;
                    if (!mon.lent.remaining) blocked.add(mon.uid);
                }
                for (const group of must.values()) if (group.some(mon => occupied.has(mon.uid) || blocked.has(mon.uid)))
                    throw Error('本坑必带队员与保留方案的成员或好友借用次数冲突。');
                available = available.filter(mon => !blocked.has(mon.uid) && !occupied.has(mon.uid));
                if (locks.length && available.length < Math.max(1, must.size) * 3)
                    throw Error('执行禁用和预留后剩 ' + available.length + ' 只可派队员，不足以配满 ' + Math.max(1, must.size) + ' 队。请减少限制或改为单坑模拟。');
                const need = bay => must.get(bay) || [];
                const canLend = (mon, spent) => {
                    if (!mon.lent) return true;
                    let count = 0;
                    for (const uid of spent) if (roster.get(uid)?.lent?.from === mon.lent.from) count++;
                    return count < mon.lent.remaining;
                };
                const allowed = (mon, bay) => !assignment.has(mon.uid) || assignment.get(mon.uid) === bay;
                const free = (mon, spent) => !spent.has(mon.uid) && canLend(mon, spent);
                if (available.length < 3) throw Error(`今天可派遣的 100 级宝可梦只有 ${available.length} 只，至少需要 3 只。`);
                if (available.filter(mon => !mon.lent).length < 2)
                    throw Error('每队最多借 1 只，至少需要 2 只自己的可用 100 级宝可梦。');
                // Underground battles do not change story progress. Cache caps only
                // inside this disposable engine and invalidate on badge changes.
                for (const key of ['levelCap', 'regionCap']) {
                    const story = a.STORY;
                    const native = story?.[key];
                    if (!native || Object.isFrozen(story)) continue;
                    const caps = new WeakMap();
                    story[key] = function (adv, region) {
                        if (!adv) return native.call(this, adv, region);
                        let row = caps.get(adv);
                        if (!row || row.unlocked !== adv.unlocked || row.badges !== adv.badges || row.count !== adv.badges?.length) {
                            row = {unlocked: adv.unlocked, badges: adv.badges, count: adv.badges?.length, values: new Map()};
                            caps.set(adv, row);
                        }
                        if (!row.values.has(region)) row.values.set(region, native.call(this, adv, region));
                        return row.values.get(region);
                    };
                }
                const estimateYield = expeditionYield(a, game, ug);
                async function simulate(team, theme, from, trial) {
                    if (checkpoint) await checkpoint();
                    const seed = `preview:${game.S.under?.n ?? 0}:${trial}`;
                    const result = await ug.simulate(team, theme, from, seed);
                    if (result.steps > 200000 && !result.floors) throw Error('战斗模拟超出限制。');
                    const floor = result.floors >= from ? result.floors : 0;
                    const steps = Math.max(result.end ?? 0, result.at?.at(-1) ?? result.steps) + 1;
                    const forecast = estimateYield(from, floor);
                    const bonus = team.find(mon => mon.lent)?.friendBonus || 0;
                    if (!bonus) return {floor, ...forecast, duration: steps * a.CONFIG.UNDERGROUND.STEP_MS};
                    // Do not mutate the shared per-floor cache. Friend rewards use stochastic rounding.
                    const adjusted = {...forecast};
                    for (const key of ['money', 'shards', 'rareCandy', 'candyXP', ...candyIds]) adjusted[key] *= 1 + bonus;
                    return {floor, ...adjusted, duration: steps * a.CONFIG.UNDERGROUND.STEP_MS};
                }
                if (helper) {
                    const roster = new Map(available.map(mon => [mon.uid, mon]));
                    helper.onmessage = async ({data: {uids, key, from, trial}}) => {
                        try {
                            const theme = ready.find(row => row.theme.key === key).theme;
                            const trialResult = await simulate(uids.map(uid => roster.get(uid)), theme, from, trial);
                            helper.postMessage({trialResult});
                        } catch (error) { helper.postMessage({error: error.message}); }
                    };
                    return;
                }
                const starts = ug.starts();
                const screenTrials = 8, retestTrials = 10, validationTrials = 24;
                const rosterFor = bay => {
                    // Other idle teams lock their selected members in the live picker.
                    const locked = new Set(pending.filter(other => other !== bay)
                        .flatMap(other => game.S.eventTeams?.['under:' + other] || []));
                    return available.filter(mon => !locked.has(mon.uid) && allowed(mon, bay));
                };
                // Keep one complete, legal fallback for all mandatory bays. A strong early
                // pick must not consume the last partner a later locked pair can use.
                const requiredBays = [...must.keys()].sort((a, b) => need(b).length - need(a).length);
                const candidatesFor = new Map(requiredBays.map(bay => [bay, rosterFor(bay).filter(mon =>
                    !need(bay).includes(mon) && need(bay).every(locked => !rejects(mon, locked)))]));
                function jointTeams(start, spent) {
                    let steps = 0;
                    const teams = new Map();
                    const taken = new Set(spent);
                    function complete(pos) {
                        if (pos === requiredBays.length) return true;
                        const bay = requiredBays[pos], members = [...need(bay)], pool = candidatesFor.get(bay);
                        if (!members.every(mon => free(mon, taken))) return false;
                        members.forEach(mon => taken.add(mon.uid));
                        function fill(index) {
                            if (members.length === 3) {
                                teams.set(bay, members.slice());
                                if (complete(pos + 1)) return true;
                                teams.delete(bay);
                                return false;
                            }
                            for (let i = index; i < pool.length; i++) {
                                if (++steps > 120000) throw Error('必带队伍组合过多，请逐坑模拟或再指定一名队友。');
                                const mon = pool[i];
                                if (!free(mon, taken) || members.some(other => rejects(mon, other))) continue;
                                members.push(mon);
                                taken.add(mon.uid);
                                if (fill(i + 1)) return true;
                                taken.delete(mon.uid);
                                members.pop();
                            }
                            return false;
                        }
                        if (fill(0)) return true;
                        members.forEach(mon => taken.delete(mon.uid));
                        return false;
                    }
                    return complete(start) ? teams : null;
                }
                let backup = jointTeams(0, new Set());
                if (!backup) throw Error(requiredBays.map(bayName).join('、') + '的必带队员无法同时配满。请检查可用队友、预留、禁用和同一好友剩余借用次数。');
                // Share the shortlist between the two shard objectives. A different start can
                // win on both metrics after the longer replay, even if it lost the initial screen.
                const byTrip = compareYield('value'), byHour = compareYield('time');
                function shortlist(rows, native, limit) {
                    const sorted = rows.sort(byTrip);
                    const fastest = [...rows].sort(byHour);
                    const top = new Set();
                    for (let i = 0; i < rows.length && top.size < limit; i++) {
                        top.add(sorted[i]);
                        if (top.size < limit) top.add(fastest[i]);
                    }
                    const baseline = native && sorted.find(row => row.team === native);
                    if (baseline) top.add(baseline);
                    // Several floors of one team can take every leading spot. Keep
                    // each screened lineup's best start for the requested priority.
                    const represented = new Set();
                    for (const row of priority === 'time' ? fastest : sorted) {
                        if (represented.has(row.team)) continue;
                        represented.add(row.team);
                        top.add(row);
                    }
                    return [...top];
                }
                async function validate(finalists, evaluate) {
                    const trip = finalists.sort(byTrip)[0];
                    const hour = finalists.sort(byHour)[0];
                    const first = await evaluate(trip);
                    if (trip === hour) return first;
                    const second = await evaluate(hour);
                    return byYield(second, first) < 0 ? second : first;
                }
                const searches = new Map();
                const results = [];
                const describeTeam = team => team.map(mon => ({
                    uid: mon.uid, name: simulationName(a, names, mon.id) + (mon.nickname ? `（${mon.nickname}）` : ''),
                    id: mon.id, level: mon.level, rank: game.rankOf(mon), shiny: Boolean(mon.shiny),
                    loan: mon.lent ? loans.info.rows.find(row => row.uid === mon.uid) : undefined,
                }));
                for (const [index, {bay, theme}] of ready.entries()) {
                    const progress = (tested, totalTeams, phase, step, totalSteps) => channel.postMessage({
                        type: 'progress', index, total: ready.length, theme: theme.key, tested, totalTeams, phase, step, totalSteps, screenTrials,
                    });
                    progress(0, 0);
                    const {teams, nativeTeam} = candidateTeams(game, adventure, rosterFor(bay), ug.guardsOf(theme.key), game.S.eventTeams?.['under:' + bay], need(bay), backup.get(bay));
                    if (!teams.length) {
                        results.push({bay, theme: theme.key});
                        continue;
                    }
                    // Each engine runs one battle at a time. Index results by seed,
                    // so timing cannot change sample order or team comparisons.
                    async function sample({team, from}, start, count, helpers = ports) {
                        const trials = new Array(count);
                        const uids = team.map(mon => mon.uid);
                        let next = 0;
                        async function work(port) {
                            while (next < count) {
                                const i = next++;
                                const trial = start + i;
                                trials[i] = port ? await new Promise((resolve, reject) => {
                                    port.onmessage = ({data}) => data.error ? reject(Error(data.error)) : resolve(data.trialResult);
                                    port.postMessage({uids, key: theme.key, from, trial});
                                }) : await simulate(team, theme, from, trial);
                            }
                        }
                        await Promise.all([null, ...helpers].map(work));
                        return trials;
                    }
                    // Reuse the screen in the retest. Keep the final estimate independent
                    // of both selection rounds, including for reserved replacement teams.
                    // Reassignment can revisit a screened team or start floor. The
                    // encounter seed and trial sequence are fixed for this bay.
                    const screened = new Map(), tested = new Map(), verified = new Map();
                    const keyOf = (team, from) => JSON.stringify([from, ...team.map(mon => mon.uid)]);
                    async function screen(team, from) {
                        const key = keyOf(team, from);
                        if (!screened.has(key)) {
                            const samples = await sample({team, from}, 0, screenTrials);
                            screened.set(key, {team, from, samples, ...summarize(samples)});
                        }
                        return screened.get(key);
                    }
                    async function retest({team, from, samples}, helpers = ports) {
                        const key = keyOf(team, from);
                        if (!tested.has(key)) {
                            const extra = await sample({team, from}, screenTrials, retestTrials, helpers);
                            tested.set(key, {team, from, ...summarize(samples.concat(extra))});
                        }
                        return tested.get(key);
                    }
                    async function evaluate({team, from}) {
                        const key = keyOf(team, from);
                        if (!verified.has(key)) {
                            // Keep final timings on one engine, as in the finalist retest. Screening stays parallel.
                            const trials = await sample({team, from}, screenTrials + retestTrials, validationTrials, []);
                            verified.set(key, {team, from, ...summarize(trials)});
                        }
                        return verified.get(key);
                    }
                    const candidates = [];
                    for (const [teamIndex, team] of teams.entries()) {
                        for (const from of starts) {
                            progress(teamIndex + 1, teams.length, '初筛', from);
                            candidates.push(await screen(team, from));
                        }
                    }
                    searches.set(bay, {theme, screen, retest, evaluate, measured: candidates, tested});
                    const finalists = [];
                    const selected = shortlist(candidates, nativeTeam, 6);
                    for (const candidate of selected) {
                        progress(teams.length, teams.length, '复试', finalists.length + 1, selected.length);
                        // Keep close finalists on one engine so helper scheduling cannot change the winner.
                        finalists.push(await retest(candidate, []));
                    }
                    progress(teams.length, teams.length, '验证', 1, 1);
                    const estimate = await validate(finalists, evaluate);
                    results.push({...estimate, bay, theme: theme.key, team: describeTeam(estimate.team)});
                }
                results.sort((left, right) => left.team && right.team ? byYield(left, right) : Boolean(right.team) - Boolean(left.team));
                const best = results[0]?.team ? results[0] : null;
                if (!best) throw Error(locks.length ? '锁定后无法组成三人队，请核对其他坑的预留、游戏待选队伍及同队限制。' :
                    '当前存档没有找到可以同时上场的三人队。');
                const numbers = Object.fromEntries(game.S.mons.concat(loans.mons).map(mon => [mon.uid, game.DEX[mon.id]?.num ?? mon.id]));
                async function report(plan, reserves) {
                    // Compare different lineups on the same 24 independent trials.
                    // Prefer an alternative that can coexist with every other planned bay.
                    for (const pick of plan) {
                        pick.themeTypes = ready.find(row => row.bay === pick.bay)?.theme.types;
                        const search = searches.get(pick.bay);
                        const other = new Set(plan.filter(row => row !== pick).flatMap(row => row.team.map(mon => mon.uid)));
                        const current = new Set(pick.team.map(mon => mon.uid));
                        const options = [...search.tested.values()].filter(row => row.team.some(mon => !current.has(mon.uid))).sort(byYield);
                        const option = options.find(row => row.team.every(mon => free(mon, other))) || options[0];
                        if (!option) continue;
                        const alt = await search.evaluate(option);
                        pick.alternative = {...alt, team:describeTeam(alt.team)};
                    }
                    channel.postMessage({type:'result', best, plan, results, numbers,
                        unknown:focus ? 0 : pending.length - open.length, attempts:ug.left(), available:available.length,
                        loans:loans.info, resetAt:ug.dayEnds?.(now), reserves:reserves.map(describeTeam)});
                }
                if (focus) {
                    const spent = new Set(best.team.map(mon => mon.uid));
                    const remaining = held.length ? ug.left() - held.length - 1 : 0;
                    const spare = available.filter(mon => !assignment.has(mon.uid) && free(mon, spent));
                    await report([best], reserveTeams(game, spare, remaining));
                    return;
                }
                // Keep the highest-yield original recommendation. Only re-evaluate a theme if a prior
                // team has taken one of its members. Reuse measurements for identical lineups.
                const plan = [];
                const reserved = new Set();
                const goal = Math.min(ug.left(), Math.floor(available.length / 3));
                const limit = Math.min(goal, ready.length);
                const reservePool = spent => available.filter(mon => !assignment.has(mon.uid) && free(mon, spent));
                let reserves = reserveTeams(game, reservePool(reserved), goal);
                const mandatory = requiredBays.map(bay => results.find(row => row.bay === bay));
                if (mandatory.some(row => !row?.team)) throw Error('必带队伍未能完成模拟，请检查队友或单独模拟。');
                const ordered = [...mandatory, ...results.filter(row => !must.has(row.bay))];
                for (const original of ordered) {
                    if (plan.length >= limit || !original.team) break;
                    let pick = original;
                    const fixed = need(original.bay);
                    if (original.team.some(mon => !free(mon, reserved))) {
                        const {theme, screen, retest, evaluate, measured} = searches.get(original.bay);
                        const remaining = rosterFor(original.bay).filter(mon => free(mon, reserved));
                        if (remaining.length < 3) continue;
                        const {teams, nativeTeam} = candidateTeams(game, adventure, remaining, ug.guardsOf(theme.key),
                            game.S.eventTeams?.['under:' + original.bay], fixed, backup.get(original.bay));
                        if (!teams.length) continue;
                        // Preserve already screened alternatives, even outside the new shortlist.
                        const options = measured.filter(row => row.team.every(mon => free(mon, reserved)));
                        const seen = new Set(options.map(row => JSON.stringify(row.team.map(mon => mon.uid))));
                        const baseline = nativeTeam && options.find(row =>
                            row.team.every((mon, index) => mon.uid === nativeTeam[index].uid))?.team;
                        for (const team of teams.slice(0, 4)) {
                            if (seen.has(JSON.stringify(team.map(mon => mon.uid)))) continue;
                            for (const from of starts) options.push(await screen(team, from));
                        }
                        const finalists = [];
                        for (const row of shortlist(options, baseline || nativeTeam, 4)) finalists.push(await retest(row));
                        const estimate = await validate(finalists, evaluate);
                        pick = {...estimate, bay: original.bay, theme: original.theme, team: describeTeam(estimate.team)};
                    }
                    if (fixed.length) {
                        const next = plan.length + 1;
                        let witness = jointTeams(next, new Set([...reserved, ...pick.team.map(mon => mon.uid)]));
                        if (!witness) {
                            const {screen, evaluate} = searches.get(original.bay);
                            const options = [];
                            for (const from of starts) options.push(await screen(backup.get(original.bay), from));
                            const estimate = await validate(options, evaluate);
                            pick = {...estimate, bay: original.bay, theme: original.theme, team: describeTeam(estimate.team)};
                            witness = backup;
                        }
                        backup = witness;
                    }
                    // Reject a local improvement that would strand the last few trips.
                    const keep = Math.max(0, reserves.length - 1);
                    const spent = new Set([...reserved, ...pick.team.map(mon => mon.uid)]);
                    let after = reserveTeams(game, reservePool(spent), goal - plan.length - 1);
                    if (!fixed.length && after.length < keep) {
                        const allowed = new Set(rosterFor(original.bay).map(mon => mon.uid));
                        const fallback = reserves.find(team => team.every(mon => allowed.has(mon.uid) && free(mon, reserved)));
                        if (fallback) {
                            const {screen, evaluate} = searches.get(original.bay);
                            const options = [];
                            for (const from of starts) options.push(await screen(fallback, from));
                            const estimate = await validate(options, evaluate);
                            pick = {...estimate, bay: original.bay, theme: original.theme, team: describeTeam(estimate.team)};
                            after = reserves.filter(team => team !== fallback);
                        }
                    }
                    reserves = after;
                    plan.push(pick);
                    for (const mon of pick.team) reserved.add(mon.uid);
                    if (!locks.length && plan.length < limit) channel.postMessage({type: 'partial', plan});
                }
                for (const [bay, group] of must) {
                    const row = plan.find(row => row.bay === bay);
                    if (!row || !group.every(mon => row.team.some(item => item.uid === mon.uid)))
                        throw Error(bayName(bay) + '未满足必带名单，请尝试单独模拟。');
                }
                await report(plan, reserves);
            } catch (error) {
                channel.postMessage({type: 'error', message: error.message});
            }
        };
    }

    // Parse only data literals from a previously verified game bundle, never executable source.
    function undergroundPortableData(bundle, save, now) {
        const invalid = () => { throw Error('无法识别当前游戏的基础数据，请更新插件。'); };
        const token = /"(?:[^"\\]|\\.)*"|[A-Za-z_$][\w$]*|![01]|-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/iy;
        let cursor;
        function atom() {
            token.lastIndex = cursor;
            const match = token.exec(bundle);
            if (!match) invalid();
            cursor = token.lastIndex;
            const s = match[0];
            if (s[0] === '"') return s.includes('\\') ? JSON.parse(s) : s.slice(1, -1);
            if (s === '!0' || s === 'true') return true;
            if (s === '!1' || s === 'false') return false;
            if (s === 'null') return null;
            return Number.isNaN(+s) ? s : +s;
        }
        function read(depth = 0) {
            if (depth > 32) invalid();
            const mark = bundle[cursor];
            if (mark !== '[' && mark !== '{') {
                // The underground record cutoff is emitted as a UTC date, not a numeric literal.
                if (bundle.startsWith('Date.UTC(', cursor)) {
                    const date = /^Date\.UTC\((\d{4}),(\d{1,2}),(\d{1,2})\)/.exec(bundle.slice(cursor, cursor + 24));
                    if (!date) invalid();
                    cursor += date[0].length;
                    return Date.UTC(+date[1], +date[2], +date[3]);
                }
                let value = atom();
                if (typeof value === 'number') {
                    while (bundle[cursor] === '/' || bundle[cursor] === '*') {
                        const divide = bundle[cursor++] === '/';
                        const next = atom();
                        if (typeof next !== 'number') invalid();
                        value = divide ? value / next : value * next;
                    }
                } else if (typeof value === 'string' && mark !== '"') invalid();
                return value;
            }
            cursor++;
            const array = mark === '[';
            const end = array ? ']' : '}';
            const out = array ? [] : Object.create(null);
            while (bundle[cursor] !== end) {
                if (array) out.push(read(depth + 1));
                else {
                    const key = atom();
                    if (bundle[cursor++] !== ':') invalid();
                    out[key] = read(depth + 1);
                }
                if (bundle[cursor] === end) break;
                if (bundle[cursor++] !== ',') invalid();
            }
            cursor++;
            return out;
        }
        function after(key, offset = 0) {
            const at = bundle.indexOf(key, offset);
            if (at < 0) invalid();
            return at + key.length;
        }
        const at = index => { cursor = index; return read(); };
        const field = (key, offset) => at(after(key, offset));
        const base = field('.POKEDEX=');
        const dex = Object.fromEntries(base.map(mon => [mon.id, mon]));
        const moves = field('.MOVES=', cursor);
        const evolutions = field('.EVOLUTIONS=');
        const types = field('.TYPE_CHART=');
        const configStart = after('.CONFIG={');
        const config = {};
        const keys = 'MAX_LEVEL SHINY_STAT_BONUS SHINY_DEX SIGNATURE_POWER MOVE_POWER_OVERRIDES MOVE_BLACKLIST ' +
            'MULTI_HIT MULTI_HIT_ODDS ACC_CURVE TEAM_APART TASTES TYPE_EFF_MAX TYPE_EFF_MIN ENEMY_DAMAGE UNDERGROUND ' +
            'HP_LEVEL_MAX HP_LEVEL_SCALE HP_BOOST LEVEL_GAP CRIT_CHANCE CRIT_MULT DRAIN MAX_ROUNDS ' +
            'STATUS_FX STATUS_RESIST THAW_CHANCE FULL_PARA_CHANCE CONFUSION_SELF_HIT STATUS_MOVE_CHANCE STALL_ROUNDS ' +
            'EXP_CANDIES ONLINE_TRADE FRIENDS MOVE_LEVELS MOVE_FLOOR_FROM MOVE_RECHARGE MOVE_GAP_MAX MOVE_STEP';
        for (const key of keys.split(' ')) config[key] = field(',' + key + ':', configStart);
        config.WORLDBOSS = {UNLOCK: field('UNLOCK:', after('WORLDBOSS:{', configStart))};
        config.PENSION = {ONE_ONLY: field('ONE_ONLY:', configStart)};
        config.RAID = {LENT: field(',LENT:', configStart)};
        const status = field('=', after('.STATUS=function(){const '));
        const regions = field('REGIONS:', after('.STORY={')).filter(row => row.dex);
        const limits = new Map(KALOS_GEODE_REGIONS.map(row => [row.key, row]));
        for (const row of regions) if (save.travel?.to?.includes(row.key)) row.open = true;
        const regionDone = key => {
            const row = limits.get(key);
            return !!row && (save.adv?.unlocked > row.chapter || !!save.adv?.badges?.includes(row.badge));
        };
        const story = {REGIONS: regions, regionUnlocked(key, adv = save.adv) {
            return !!regions.find(r => r.key === key)?.open && adv?.unlocked >= limits.get(key)?.fallbackFrom;
        }};

        const unown = dex[201];
        for (let i = 1; i < 28; i++) dex[20100 + i] = {...unown, id: 20100 + i, num: 201};
        for (const spec of field('=', after('.SPECIALS=function(){const '))) {
            const {id, base} = spec;
            dex[id] = {...dex[base], ...spec, name: spec.label || spec.name, num: base, unique: true};
        }
        const kalos = after('.KALOS={');
        const megas = field('megas:', kalos);
        const variants = field('forms:', kalos);
        const formsStart = after('.FORMS=function(){const ');
        const extra = field('=', formsStart), own = field('=', cursor);
        const list = [];
        const formStart = cursor;
        const formData = bundle.slice(cursor, after('...t.KALOS', cursor));
        for (const match of formData.matchAll(/\{id:\d+,base:\d+,slug:|\.\.\.\[\["/g)) {
            const index = formStart + match.index;
            if (match[0][0] === '{') { list.push(at(index)); continue; }
            const rows = at(index + 3);
            const pattern = bundle.slice(cursor, cursor + 420);
            const start = +pattern.match(/\bid:(\d+)\+/)?.[1];
            const statsIndex = pattern.indexOf('stats:{');
            const stats = statsIndex >= 0 ? at(cursor + statsIndex + 6) : null;
            rows.forEach(([id, label, type, move], i) => {
                const key = start + i;
                if (start === 47901) list.push({id:key, base:479, form:'Forme ' + label, types:['electric',type], single:true, move, stats});
                else if (start === 49301) list.push({id:key, base:493, form:label, types:[id], single:true, plate:id});
                else if (start === 64901) list.push({id:key, base:649, form:'Module ' + label, types:['bug','steel'], single:true, techno:type});
                else if (start === 58501) {
                    list.push({id:key, base:585, form:'Forme ' + label, types:dex[585].types, evo:[{to:key+100,level:34}]},
                        {id:key+100, base:586, form:'Forme ' + label, types:dex[586].types});
                } else invalid();
            });
        }
        list.push(...variants, ...megas.filter(row => dex[row.base]).map(row => ({...row, mega:true, kalos:true, region:'kalos'})));
        const byId = new Map(list.map(row => [row.id, row]));
        const singles = new Set(list.filter(row => row.single).map(row => row.base));
        const forms = {
            LIST:list, isMega:id=>!!byId.get(id)?.mega, isForm:id=>byId.has(id), baseOf:id=>byId.get(id)?.base ?? id,
            tagOf:id=>byId.get(id)?.tag, regionOf:id=>byId.get(id)?.region, ownLearn:id=>!!own[id],
            single:id=>singles.has(forms.baseOf(id)) ? forms.baseOf(id) : null
        };
        const regionOfDex = id => {
            const number = dex[id]?.num ?? id;
            return forms.regionOf(id) || regions.find(row => row.dex[0] <= number && number <= row.dex[1])?.key;
        };
        for (const row of list) {
            const source = dex[row.base];
            const mon = dex[row.id] = {...source, ...row, num: row.base};
            let learn = own[row.id] || source.learn;
            if (row.plate || row.techno) {
                const key = row.plate ? 'judgment' : 'techno-blast';
                const type = row.plate || row.techno, variant = key + '-' + type;
                moves[variant] = {...moves[key], type};
                learn = learn.map(([level, id]) => [level, id === key ? variant : id]);
            }
            mon.learn = [...learn, ...(extra[row.id] || []), ...[row.move, ...(row.moves || [])].filter(Boolean).map(key => [50, key])]
                .filter(([, key]) => moves[key]);
            if (row.evo) evolutions[row.id] = row.evo;
        }
        for (const id of config.PENSION.ONE_ONLY) if (dex[id]) dex[id].unique = true;
        for (const m of bundle.slice(kalos, formsStart).matchAll(/\.EVOLUTIONS\[(\d+)\]=\[\.\.\..+?\|\|\[\],(\{to:\d+[^}]*\})\]/g)) {
            (evolutions[m[1]] ||= []).push(at(kalos + m.index + m[0].indexOf(m[2])));
        }
        // Separate later evolutions that are available only via a special encounter.
        const tweaks = after('.MOVE_POWER_OVERRIDES[', after('.SaveWire='));
        const family = field('=', after('{learn:!0}),', tweaks));
        for (const [key, targets] of Object.entries(family)) {
            const next = evolutions[key]?.filter(row => !targets.includes(row.to));
            if (next?.length) evolutions[key] = next;
            else delete evolutions[key];
        }
        const additions = field('=', after('}const ', cursor));
        for (const [id, rows] of Object.entries(additions)) dex[id].learn = [...dex[id].learn, ...rows.filter(([, key]) => moves[key])];
        for (const mon of Object.values(dex)) {
            if (mon.mega) continue;
            const species = forms.baseOf(mon.id);
            if (species === 671) mon.learn = mon.learn.filter(([, key]) => key !== 'moonblast');
            if (species === 669) mon.learn = mon.learn.concat([[36,'giga-drain'],[54,'energy-ball']]);
        }
        const keep = field('=', after(');const ', after('"energy-ball"', cursor)));
        const inheritLast = new Set(field('new Set(', cursor));
        const banned = field('=', cursor), presets = field('=', cursor);
        const parents = {};
        const evolvesAt = {};
        for (const [id, rows] of Object.entries(evolutions)) for (const {to, level} of rows) {
            if (parents[to]) continue;
            parents[to] = +id;
            if (level > 1) evolvesAt[to] = level;
        }
        for (const [id, rows] of Object.entries(family)) for (const to of rows) parents[to] ??= +id;
        const familyRoot = id => parents[id] ? familyRoot(parents[id]) : id;
        function acquiredAt(id) {
            if (!parents[id] && !forms.isMega(id)) id = forms.baseOf(id);
            return evolvesAt[id] || (parents[id] ? Math.max(20, 10 + acquiredAt(parents[id])) : 0);
        }
        const users = {};
        for (const mon of Object.values(dex)) {
            const root = familyRoot(forms.baseOf(mon.id));
            for (const [, key] of mon.learn) (users[key] ||= new Set()).add(root);
        }
        const power = key => {
            const m = config.MULTI_HIT[key];
            const count = m === '2-5' ? config.MULTI_HIT_ODDS.reduce((v, p, i) => v + p * (i + 2), 0) : m || 1;
            return config.MOVE_POWER_OVERRIDES[key] ?? (Array.isArray(m) ? m.reduce((a,b) => a+b, 0) : (moves[key]?.power || 0) * count);
        };
        for (const mon of Object.values(dex)) {
            const id = mon.id, base = forms.baseOf(id);
            const learn = mon.learn.filter(([, k]) => !banned[id]?.includes(k)).map(([lv, k]) => [lv, k, id]);
            const seen = new Set(mon.learn.map(pair => pair[1]));
            let cursor = mon.mega || (!parents[id] && !own[id]) ? base : id;
            for (let from = parents[cursor]; from && dex[from] && !inheritLast.has(id); from = parents[from]) {
                for (const [lv, k] of dex[from].learn) if (!seen.has(k)) {
                    seen.add(k);
                    learn.push([lv, k, from]);
                }
            }
            const score = k => power(k) * (moves[k].cat === 'phys' ? mon.stats.atk : mon.stats.spa);
            const normal = k => power(k) > 0 && !config.MOVE_BLACKLIST.includes(k) && config.MOVE_POWER_OVERRIDES[k] == null;
            const schedule = learn.filter(([, k]) => !config.MOVE_RECHARGE.includes(k)).map(([level,k,source]) => ({
                level, k, source, original:level, sort:score(k), attack:power(k)>0, min:power(k) < config.MOVE_FLOOR_FROM ?
                    0 : config.MOVE_LEVELS.find(([limit]) => limit >= power(k))[1],
            }));
            const groups = new Map();
            const byPower = (a,b) => a.sort-b.sort || a.level-b.level;
            const byLevel = (a,b) => a.level-b.level || a.sort-b.sort;
            for (const row of schedule) {
                if (row.level) row.level = Math.max(row.level,row.min);
                if (!normal(row.k)) continue;
                const type = moves[row.k].type;
                if (!groups.has(type)) groups.set(type,[]);
                groups.get(type).push(row);
            }
            // Each damage type has its own progression. Insert level-zero evolution moves
            // between their two neighbours and avoid repeating weaker, widely shared moves.
            for (const group of groups.values()) {
                let peak = 0;
                const ladder = [];
                for (const row of group.filter(r=>r.level).sort(byLevel)) {
                    if (row.sort <= peak && users[row.k].size > 1 && !keep[id]?.includes(row.k)) row.skip = true;
                    else { peak = Math.max(peak,row.sort); ladder.push(row); }
                }
                const slots = ladder.map(r=>[r.level,r.original]);
                ladder.sort(byPower).forEach((r,i)=>[r.level,r.original]=slots[i]);
                for (const row of group.filter(r=>!r.original).sort(byPower)) {
                    const i = ladder.filter(r => r.sort <= row.sort).length;
                    const before = ladder[i-1]?.level, after = ladder[i]?.level;
                    row.level = before == null ? (after == null ? acquiredAt(row.source) : Math.max(1,after-5)) :
                        after == null ? Math.min(100,before+5) : Math.round((before+after)/2);
                    ladder.splice(i,0,row);
                }
            }
            const retained = schedule.filter(r=>!r.skip);
            for (const r of retained) r.level = Math.max(r.min,r.level || acquiredAt(r.source));
            const useful = retained.filter(r=>!config.MOVE_BLACKLIST.includes(r.k) && (r.attack || status[r.k]));
            const active = useful.filter(r=>r.attack).sort((a,b)=>a.level-b.level || a.original-b.original || a.sort-b.sort);
            let previous = 0;
            for (const row of active) {
                if (previous) row.level = Math.min(row.level,previous+config.MOVE_GAP_MAX);
                previous=row.level;
            }
            for (const group of groups.values()) {
                const rows=group.filter(r=>!r.skip);
                const slots=rows.map(r=>r.level).sort((a,b)=>a-b);
                rows.sort(byPower).forEach((row,i)=>row.level=slots[i]);
            }
            useful.sort((a,b)=>a.level-b.level || Number(b.attack)-Number(a.attack) || a.sort-b.sort);
            // Deterministic spacing, compressed on large movepools to fit within level 100.
            const [minStep,maxStep] = config.MOVE_STEP;
            const levels = [];
            for (let spacing=minStep+1; spacing>=1; spacing--) {
                for (let i=0; i<useful.length; i++) {
                    const gap = spacing>minStep ? minStep+((Math.imul(id*64+i,0x9e3779b1)>>>16)%(maxStep-minStep+1)) : spacing;
                    levels[i]=i ? Math.max(useful[i].level,levels[i-1]+gap) : useful[i].level;
                }
                if (levels.at(-1)<=config.MAX_LEVEL) break;
            }
            previous=0;
            useful.forEach((row,i)=>{
                row.level=levels[i];
                if (!row.attack) return;
                if (previous) row.level = Math.min(row.level,Math.max(previous+config.MOVE_GAP_MAX,useful[i-1].level+minStep));
                previous=row.level;
            });
            mon.learnAll = retained.map(r=>[r.level,r.k,r.source]);
            if (inheritLast.has(id)) for (const row of dex[parents[id]]?.learnAll || []) {
                if (!mon.learnAll.some(pair => pair[1] === row[1])) mon.learnAll.push(row.slice());
            }
            for (const [k, level] of Object.entries(presets[id] || (mon.mega && presets[base]) || {})) {
                const row = mon.learnAll.find(pair => pair[1] === k);
                if (!row) mon.learnAll.push([level,k,id]);
                else if (!mon.mega) row[0] = level;
            }
            mon.learnAll.sort((a,b) => a[0] - b[0]);
        }
        const ug = config.UNDERGROUND;
        const guards = {}, wild = {};
        const limit = Math.max(151,...regions.filter(row => !row.follows && regionDone(row.key)).map(row => row.dex[1]));
        const [first,last] = regions.find(row => row.key === 'sinnoh').dex;
        const sum = mon => Object.values(mon.stats).reduce((a,b) => a+b, 0);
        for (const theme of ug.THEMES) {
            const pool = (low, high) => base.filter(mon => mon.id >= low && mon.id <= high &&
                !mon.legendary && !mon.mythical && !mon.baby && !mon.unique && mon.types.some(type => theme.types.includes(type)) &&
                !evolutions[mon.id]?.some(evo => evo.to <= high && dex[evo.to]));
            const native = pool(first, last).sort((a,b) => sum(b) - sum(a)).slice(0,ug.GUARD_POOL).map(m => m.id);
            const common = pool(1, limit).map(m => m.id);
            guards[theme.key] = native.length ? native : common;
            wild[theme.key] = common.length ? common : native;
        }
        return {readAt:at, family, dex, moves, types, forms, config, story, evolutions, guards, wild, items:ug.LOOT.ITEMS, status, regionDone, regionOfDex};
    }

    // The compatibility calculator consumes numeric tables from the verified build.
    // It never executes the downloaded bundle or touches the game's live objects.
    function undergroundPortableStats(data, save) {
        const {config, dex, forms, moves, types} = data;
        const ug = config.UNDERGROUND;
        const gains = config.TASTES;
        const ranks = mon => Math.min(ug.RANK_MAX, Math.max(0, Math.floor(Number(mon.rank) || 0)));
        const owned = new Set(save.mons.map(mon => mon.uid));
        const quests = new Set(config.ONLINE_TRADE?.QUEST || []);
        const shiny = new Set();
        for (const [key, row] of Object.entries(save.dex || {})) {
            if (Array.isArray(row) ? row[3] : row?.shiny) shiny.add(Number(key));
        }
        for (const row of forms.LIST) if (shiny.has(row.id)) shiny.add(row.base);
        if ([...shiny].some(id=>id>=20101 && id<=20127)) shiny.add(201);
        const regionBoost = new Map();
        const shinyStat = mon => {
            if (!mon.shiny) return 0;
            const settings = config.SHINY_DEX;
            // Preview battles copy the whole team into a temporary party, including loans.
            if (!settings?.ON || !(mon.underTeam || owned.has(mon.uid) || (mon.src && owned.has(mon.src)))) {
                return mon.sb >= 0 ? mon.sb / 100 : config.SHINY_STAT_BONUS || 0;
            }
            const region = data.regionOfDex(forms.isMega(mon.id) ? forms.baseOf(mon.id) : mon.id);
            if (regionBoost.has(region)) return regionBoost.get(region);
            const range = data.story.REGIONS.find(r => r.key === region)?.dex;
            let count = 0, got = 0;
            if (range) for (let id = range[0]; id <= range[1]; id++) {
                const row = dex[id];
                if (!row || row.legendary || row.mythical || quests.has(id)) continue;
                count++;
                if (shiny.has(id)) got++;
            }
            const value = count ? Math.floor(got * settings.STEPS / count) * (settings.MAX / settings.STEPS) : 0;
            regionBoost.set(region, value);
            return value;
        };
        const matchup = (type, defending) => {
            const row = types[type];
            let factor = 1;
            for (const key of defending) factor *= row?.[key] ?? 1;
            return Math.min(config.TYPE_EFF_MAX ?? 4, Math.max(config.TYPE_EFF_MIN ?? 0, factor));
        };
        const blocked = new Set(config.MOVE_BLACKLIST || []);
        const [low, high, minAcc] = config.ACC_CURVE;
        const accuracy = (power,move) => power > 0 ?
            100 - (100 - minAcc) * Math.max(0, Math.min(1, (power - low) / (high - low))) : move.acc || 100;
        const struggle = {key:'struggle', type:'normal', special:false, power:50, minPower:50,
            typeless:true, acc:accuracy(50,moves.struggle)};
        const levelMoves = new Map();
        const moveSet = (mon, entry) => {
            const key = [mon.id, mon.level, (mon.ban || []).join(','), Boolean(mon.learn)].join(':');
            if (levelMoves.has(key)) return levelMoves.get(key);
            const all = [];
            let last;
            for (const [level, name] of entry.learnAll || entry.learn || []) {
                const move = moves[name];
                if (!move || level > mon.level) continue;
                const hits = config.MULTI_HIT?.[name];
                let power = move.power || 0;
                if (Array.isArray(hits)) power = hits.reduce((sum, v) => sum + v, 0);
                else if (hits === '2-5') power *= config.MULTI_HIT_ODDS.reduce((sum, p, i) => sum + p * (i + 2), 0);
                else if (typeof hits === 'number') power *= hits;
                power = (!mon.learn ? config.SIGNATURE_POWER?.[name] : null) ?? config.MOVE_POWER_OVERRIDES?.[name] ?? power;
                const acc = accuracy(power,move);
                const minPower = hits === '2-5' ? 2 * move.power : power;
                last = {key: name, type: move.type, special: move.cat !== 'phys', power, acc, minPower};
                if (power > 0 && !blocked.has(name)) all.push(last);
            }
            const allowed = mon.ban?.length ? all.filter(move => !mon.ban.includes(move.key)) : all;
            const rows = allowed.length ? allowed : all;
            if (!rows.length) rows.push(last ? {...last,power:0,minPower:0} : {...struggle,typeless:false});
            levelMoves.set(key, rows);
            return rows;
        };
        const cache = new Map();
        function base(mon) {
            const key = [mon.uid,mon.src,mon.underTeam,mon.id,mon.level,mon.rank||0,mon.statMult||1,mon.shiny,mon.sb,mon.ban,
                !!mon.learn,mon.taste && JSON.stringify(mon.taste)].join(':');
            if (cache.has(key)) return cache.get(key);
            const entry = dex[mon.id];
            if (!entry?.stats) throw Error('缺少编号 ' + mon.id + ' 的能力数据。');
            const level = mon.level;
            const multiplier = (1 + shinyStat(mon)) * (mon.statMult || 1) * ug.RANK_STAT ** ranks(mon);
            const stat = name => {
                const raw = Math.floor(2 * entry.stats[name] * level / 100);
                if (name === 'hp') return Math.floor((raw + level + 10) * multiplier);
                let taste = 1;
                if (mon.taste) {
                    const x = Math.min(1, Math.max(0, Number(mon.taste.up?.[name]) || 0) / gains.MAX);
                    taste += gains.CAP * (x + (1 - gains.LIN) * x * (1 - x));
                    if (mon.taste.h === name) taste -= gains.DIS0;
                }
                return Math.floor((raw + 5) * multiplier * taste);
            };
            const result = {hp: stat('hp'), atk: stat('atk'), spa: stat('spa'), def: stat('def'),
                spd: stat('spd'), spe: stat('spe'), types: entry.types, options: moveSet(mon, entry)};
            cache.set(key, result);
            return result;
        }
        function stats(mon, foe) {
            const own = base(mon), entry = dex[mon.id];
            const enemy = foe && (foe.types ? foe : base(foe));
            let score = -1, move;
            for (const option of own.options) {
                if (!option.power) continue;
                const category = option.special ? 'spa' : 'atk';
                const stab = own.types.includes(option.type) ? 1.5 : 1;
                let hit = entry.stats[category] * option.power;
                if (enemy) {
                    const defense = Math.max(1, (option.special ? enemy.spd : enemy.def) || 1);
                    hit = ((2 * mon.level / 5 + 2) * option.power * own[category] / defense / 50 + 2) *
                        matchup(option.type, enemy.types);
                }
                const expected = hit * (stab * option.acc / 100);
                if (expected > score) { score = expected; move = option; }
            }
            if (!move) return {...own, move:own.options[0], score:0};
            return {...own, move:enemy && !score ? struggle : move, score};
        }
        function counterParts(mon, opponent, cap=opponent.level) {
            const attacker = cap < mon.level ? {...mon,level:cap} : mon;
            const score = (user,foe) => {
                const unit = user.id===132 && foe.id!==132 ? {...user,id:foe.id} : user;
                return stats(unit,foe).score * config.LEVEL_GAP ** (unit.level-foe.level);
            };
            const hpScale=Math.min(config.HP_LEVEL_MAX,1+config.HP_LEVEL_SCALE*attacker.level/100);
            const hp = Math.floor(base(attacker).hp * hpScale * config.HP_BOOST * (attacker.hpMult || 1));
            return {value:score(attacker,opponent)*hp/Math.max(1,hp/10,score(opponent,attacker)),dot:0,para:0};
        }
        return {stats, matchup, counterParts, ranks};
    }

    // In-memory combatants only. Decisions are cached for each direction of a duel.
    function undergroundHitModel(data) {
        const {config, dex, moves, types, status} = data;
        const immune = {poison: ['poison', 'steel'], burn: ['fire'], paralysis: ['electric'], freeze: ['ice']};
        const highCap = new Set(['nuzzle', 'spore', 'dynamic-punch', 'zap-cannon', 'sacred-fire', 'inferno']);
        const control = config.STATUS_RESIST || {ON: ['freeze', 'sleep', 'paralysis'], STEP: .6, FLOOR: .25};
        const fx = config.STATUS_FX;
        const choices = new WeakMap();
        const speed = unit => unit.info.spe * (unit.status === 'paralysis' ? .25 : 1);
        const canReceive = (unit, effect) => effect === 'confusion' ? !unit.confused :
            !unit.status && !immune[effect]?.some(t => unit.info.types.includes(t));
        function apply(unit, effect, percent, random) {
            if (effect === 'tri') effect = ['burn', 'paralysis', 'freeze'][Math.floor(3 * random())];
            const limited = control.ON.includes(effect);
            const rate = limited ? Math.max(control.FLOOR, control.STEP ** (unit.resist || 0)) : 1;
            if (random() * 100 >= percent * rate || !canReceive(unit, effect)) return false;
            if (limited) unit.resist = (unit.resist || 0) + 1;
            if (effect === 'confusion') unit.confused = 2 + Math.floor(4 * random());
            else {
                unit.status = effect;
                if (effect === 'sleep') unit.turns = 1 + Math.floor(3 * random());
                else if (effect === 'paralysis') unit.turns = fx?.PARA_TURNS ?? 3;
                else unit.turns = fx?.DOT_TURNS ?? 5;
            }
            return true;
        }
        const unitPower = (from, to, physical) => (.4 * from.level + 2) *
            (physical ? from.atk / to.def : from.spa / to.spd) / 50;
        function build(from, to, move) {
            const gap = config.LEVEL_GAP ** (from.level - to.level);
            const scale = [unitPower(from, to, true), unitPower(from, to, false)];
            const versus = type => to.types.reduce((x, t) => x * (types[type]?.[t] ?? 1), 1);
            const actions = [], utility = [];
            const source = from.options || [{...move, power: move.basePower, acc: move.accuracy * 100}];
            for (const slot of source) {
                if (!slot.power) continue;
                const factor = Math.max(config.TYPE_EFF_MIN, Math.min(config.TYPE_EFF_MAX, versus(slot.type)));
                if (!factor) continue;
                const kind = Number(slot.special);
                const type = (from.types.includes(slot.type) ? 1.5 : 1) * factor;
                const group = config.MULTI_HIT[slot.key];
                const each = moves[slot.key]?.power || slot.power;
                const minimum = slot.minPower ?? (group === '2-5' ? 2 * each : slot.power);
                const effect = status[slot.key];
                const chance = effect ? Math.min(effect[1], highCap.has(slot.key) ? 75 : 30) : 0;
                actions.push({kind, key: slot.key, type: slot.type, power: slot.power, chance, effect: effect?.[0],
                    coeff: scale[kind], factor: type * gap, acc: slot.acc / 100, minimum, each, group,
                    drain: config.DRAIN?.[slot.key] || 0});
            }
            if (!actions.length && source.some(slot => slot.power)) {
                const [low, high, floor] = config.ACC_CURVE;
                const acc = 1 - (1 - floor / 100) * Math.max(0, Math.min(1, (50 - low) / (high - low)));
                actions.push({kind: 0, type: '', power: 50, coeff: scale[0], factor: gap,
                    acc, minimum: 50, typeless: true});
            }
            const entry = dex[from.id ?? from.mon.id];
            for (const [lv, key] of entry.learnAll || entry.learn) {
                if (lv > from.level || !status[key] || from.mon.ban?.includes(key)) continue;
                const option = moves[key];
                if (!option || option.power || !versus(option.type)) continue;
                utility.push([status[key][0], Math.min(75, option.acc || status[key][1])]);
            }
            return {actions, utility: utility.reverse()};
        }
        const adjust = (base, power) => power === 1 ? base : Math.max(1, Math.round(base * power));
        function attack(user, target, move, random, power) {
            // Both sides choose a target even when only one combatant remains.
            random();
            let pair = choices.get(move);
            if (!pair) {
                pair = build(move.mimic ?? user.info, target.info, move);
                if (move.mimic) pair.utility.length = 0;
                choices.set(move, pair);
            }
            const phys = (user.status === 'burn' ? .75 : 1) / (target.status === 'sleep' ? .75 : 1);
            const spec = (user.status === 'poison' ? .75 : 1) / (target.status === 'freeze' ? .75 : 1);
            let best, guaranteed, top = -1;
            for (const action of pair.actions) {
                const ratio = action.coeff * (action.kind ? spec : phys);
                const low = Math.max(1, Math.floor((ratio * action.minimum + 2) * action.factor * .85));
                if (!action.typeless && adjust(low, power) >= target.health &&
                    (!guaranteed || action.acc > guaranteed.acc ||
                    (action.acc === guaranteed.acc && action.power > guaranteed.power))) guaranteed = action;
                const score = (ratio * action.power + 2) * action.factor * action.acc;
                if (score > top) { best = action; top = score; }
            }
            const picked = guaranteed || best;
            if (!guaranteed) for (const [effect, chance] of pair.utility) {
                if (!canReceive(target, effect)) continue;
                if (random() < (config.STATUS_MOVE_CHANCE ?? .3) || picked?.typeless)
                    return apply(target, effect, chance, random);
                break;
            }
            if (!picked) return false;
            if (user.missed) user.missed = false;
            else if (random() > picked.acc) { user.missed = true; return false; }
            const ratio = picked.coeff * (picked.kind ? spec : phys);
            const parts = picked.group;
            let count = 1;
            if (parts === '2-5') {
                count = 2;
                let draw = random();
                for (const weight of config.MULTI_HIT_ODDS) {
                    draw -= weight;
                    if (draw <= 0) break;
                    count++;
                }
            } else if (parts) count = Array.isArray(parts) ? parts.length : parts;
            for (let i = 0; i < count; i++) {
                const strength = !parts ? picked.power : Array.isArray(parts) ? parts[i] : picked.each;
                const critical = random() < config.CRIT_CHANCE ? config.CRIT_MULT : 1;
                const damage = (ratio * strength + 2) * picked.factor * critical * (.85 + .15 * random());
                target.health = Math.max(0, target.health - adjust(Math.max(1, Math.floor(damage)), power));
            }
            if (picked.drain)
                user.health = Math.min(user.info.hp, user.health + Math.ceil(user.info.hp * picked.drain));
            if (target.health > 0) {
                if (target.status === 'freeze' && picked.type === 'fire') target.status = '';
                if (picked.effect) apply(target, picked.effect, picked.chance, random);
            }
            return true;
        }
        function hit(user, target, move, random, power, reserve = false) {
            if (user.status === 'sleep') {
                if (user.turns > 0) { user.turns--; return false; }
                user.status = '';
            } else if (user.status === 'freeze') {
                if (random() >= (config.THAW_CHANCE ?? .2)) return false;
                user.status = '';
            }
            const paralyzed = user.status === 'paralysis';
            if (paralyzed) user.turns--;
            let changed = false;
            if (!paralyzed || random() >= (config.FULL_PARA_CHANCE ?? .25)) {
                if (user.confused && --user.confused && random() < (config.CONFUSION_SELF_HIT ?? .33)) {
                    user.health = Math.max(0, user.health - Math.floor(unitPower(user.info, user.info, true) * 40 + 2));
                    changed = true;
                } else changed = attack(user, target, move, random, power);
            }
            if ((target.health > 0 || reserve) && user.health > 0) {
                const hurt = user.status === 'burn' || user.status === 'poison';
                if (hurt) {
                    user.health = Math.max(0, user.health - Math.max(1, Math.floor(user.info.hp / 8)));
                    changed = true;
                }
                if (hurt) user.turns--;
                if ((paralyzed || hurt) && user.turns <= 0 && user.health > 0) user.status = '';
            }
            return changed;
        }
        return {hit, speed, build, canReceive};
    }

    // Play each floor on disposable combatants. Route and fight use separate
    // random sequences and the same trial labels as the worker.
    function undergroundPortableBattle(data, save, stats, matchup) {
        const {config, guards, wild} = data;
        const rules = config.UNDERGROUND;
        const ranks = rules.FOE_RANKS, extra = rules.EXTRA_FIGHTS;
        const enemyCache = new Map(), allies = new WeakMap();
        const player = (save.trainer?.since ?? '') + ':' + (save.trainer?.id ?? '');

        function dice(seed, purpose) {
            const key = player + '|away|under|' + seed + '|' + purpose + '|';
            // SFC32, with a separate stream for the route and the battles.
            let [a, b, c, d] = [0, 1, 2, 3].map(i => (hashRoll(key + i) * 4294967296) | 0);
            return () => {
                const next = (a + b + d++) | 0;
                a = b ^ (b >>> 9);
                b = Math.imul(c, 9);
                c = ((c >>> 11 | c << 21) + next) | 0;
                return (next >>> 0) / 4294967296;
            };
        }

        const {hit, speed} = undergroundHitModel(data);
        function traits(mon) {
            if (mon.lent) mon = {...mon, underTeam: true};
            const base = stats(mon);
            const hpScale = Math.min(config.HP_LEVEL_MAX, 1 + mon.level / 100 * config.HP_LEVEL_SCALE);
            return {...base, mon, hp: Math.floor(base.hp * hpScale * config.HP_BOOST),
                id: mon.id, level: mon.level};
        }
        function foe(id, floor, rank, guard) {
            const level = Math.min(100, Math.round(rules.LV0 + (floor - 1) * rules.STEP));
            const deep = ranks ? Math.max(0, floor - ranks.FROM - ranks.EVERY * rules.RANK_MAX) : 0;
            const key = (((id * 101 + level) * 10 + rank) * 2 + Number(guard)) * 10000 + deep;
            let result = enemyCache.get(key);
            if (!result) {
                const factor = (1 + deep * (ranks?.AFTER || 0)) * (guard ? rules.GUARD_MULT : 1);
                result = traits({id, level, rank, foe: true, statMult: factor});
                enemyCache.set(key, result);
            }
            return result;
        }
        function fighter(mon) {
            if (!allies.has(mon)) allies.set(mon, {...traits(mon), duels: new WeakMap()});
            const info = allies.get(mon);
            return {info, health: info.hp, missed: false, status: '', turns: 0};
        }
        function attack(user, target) {
            // Ditto copies the opponent for attacks only. Keep the original fighter for HP and turn order.
            const mimic = user.id === 132 && target.id !== 132 ? traits({...user.mon, id: target.id}) : null;
            if (mimic) user = mimic;
            const move = stats(user.mon, target).move;
            const special = move.special;
            const ratio = special ? user.spa / target.spd : user.atk / target.def;
            const affinity = !move.typeless && user.types.includes(move.type) ? 1.5 : 1;
            const factor = move.typeless ? 1 : matchup(move.type, target.types);
            const base = (.4 * user.level + 2) * move.power * ratio / 50 + 2;
            const damage = move.power ? base * affinity * factor * config.LEVEL_GAP ** (user.level - target.level) : 0;
            const accuracy = (move.acc ?? 100) / 100;
            const mean = Math.max(1, Math.floor(damage * .925)) * accuracy;
            return {mimic, key: move.key, type: move.type, basePower: move.power, special, damage, accuracy,
                turns: damage && mean ? Math.max(1, target.hp / mean) : 1000};
        }
        function pairing(user, target) {
            let result = user.duels.get(target);
            if (!result) {
                const outward = attack(user, target), inward = attack(target, user);
                result = {outward, inward, score: inward.turns / outward.turns};
                user.duels.set(target, result);
            }
            return result;
        }

        function simulate(team, theme, from, seed) {
            const route = dice(seed, 'plan'), random = dice(seed, 'fight');
            const key = theme.key ?? theme, pool = wild[key], keepers = guards[key];
            if (!pool?.length || !keepers?.length) throw Error('缺少当前坑位的敌人资料。');
            const party = team.map(fighter), teamOrder = party.slice();
            const wall = rules.WALL_FROM?.[from] ?? rules.WALL_MS;
            const power = config.ENEMY_DAMAGE?.trainer ?? .9;
            let alive = party.length, steps = 0, delay = 0, floors = from - 1;
            // Team and road are shuffled even at rest stops. Keeping these
            // draws separate from plan generation preserves the tie order.
            function shuffle(order) {
                for (let i = order.length - 1; i > 0; i--) {
                    const j = Math.floor(random() * (i + 1));
                    const temp = order[i];
                    order[i] = order[j];
                    order[j] = temp;
                }
            }
            function nextNode() {
                steps++;
                shuffle(teamOrder);
                shuffle(party);
            }
            function heal() {
                nextNode();
                alive = party.length;
                for (let i = 0; i < party.length; i++) party[i] = teamOrder[i];
                for (const ally of party) {
                    ally.health = ally.info.hp;
                    ally.status = '';
                    ally.turns = ally.confused = 0;
                }
            }
            function fight(info) {
                nextNode();
                random(); // new enemy
                const enemy = {info, health: info.hp, missed: false, status: '', turns: 0};
                for (const unit of party) unit.resist = unit.confused = 0;
                let round = 0, stale = 0, waiting = false;
                while (alive && enemy.health > 0) {
                    let ally, duel;
                    for (const unit of party) {
                        if (unit.health <= 0) continue;
                        const pair = pairing(unit.info, info);
                        if (!duel || pair.score > duel.score) {
                            ally = unit;
                            duel = pair;
                        }
                    }
                    if (waiting) {
                        steps++;
                        if (hit(enemy, ally, duel.inward, random, power, alive > 1)) stale = 0;
                        waiting = false;
                    }
                    while (ally.health > 0 && enemy.health > 0) {
                        if (++stale > config.STALL_ROUNDS || ++round > config.MAX_ROUNDS) { steps++; return; }
                        const ours = speed(ally), theirs = speed(enemy);
                        const lead = ours > theirs || (ours === theirs && random() >= .5);
                        for (let i = 0; i < 2 && ally.health > 0 && enemy.health > 0; i++) {
                            steps++;
                            const changed = (i === 0) === lead ? hit(ally, enemy, duel.outward, random, 1)
                                : hit(enemy, ally, duel.inward, random, power, alive > 1);
                            if (changed) stale = 0;
                            if (!i && lead && ally.health <= 0) waiting = true;
                        }
                    }
                    if (ally.health <= 0 && --alive && enemy.health > 0) steps++;
                    if (enemy.health <= 0) random(); // victory
                }
            }
            for (let floor = from; floor <= rules.FLOORS && steps < 200000; floor++) {
                const before = party.reduce((n, unit) => n + (unit.health >= .005 * unit.info.hp ? 1 : 0), 0);
                const tier = ranks && floor >= ranks.FROM ? (floor - ranks.FROM) / ranks.EVERY : -1;
                const high = Math.min(rules.RANK_MAX, Math.floor(tier) + 1);
                const encounter = () => {
                    const id = pool[Math.floor(route() * pool.length)];
                    const rank = tier < 0 ? 0 : tier >= rules.RANK_MAX || route() < tier % 1 ? high : high - 1;
                    fight(foe(id, floor, rank, false));
                };
                encounter();
                if (extra && floor > extra.FROM) {
                    const count = extra.MAX * Math.min(1, (floor - extra.FROM) / (extra.TO - extra.FROM));
                    const n = Math.floor(count) + (count % 1 && route() < count % 1 ? 1 : 0);
                    for (let i = 0; alive && i < n; i++) encounter();
                }
                if (!alive) break;
                if (route() < rules.CAMP) heal();
                if (rules.GUARD_EVERY && floor % rules.GUARD_EVERY === 0) {
                    heal();
                    fight(foe(keepers[Math.floor(route() * keepers.length)], floor, high, true));
                    if (!alive) break;
                }
                const wallMs = floor >= (rules.WALL_DEEP?.FROM ?? Infinity) ? rules.WALL_DEEP.MS : wall;
                delay += rules.FLOOR_EXTRA + wallMs * rules.WALL_SLOW[before] / rules.STEP_MS;
                floors = floor;
            }
            return {floors, steps, end: Math.round(steps + delay)};
        }
        return {simulate, guardsOf: key => guards[key]};
    }

    function undergroundPortableRuntime(bundle, raw, now, build) {
        const save = JSON.parse(raw);
        if (save.fmt === 2) {
            const regions = save.mz?.r || [];
            save.mons = save.mz?.m?.map(entry => Array.isArray(entry) ? {
                uid: entry[0], id: entry[1], level: entry[2], xp: entry[3], reg: regions[entry[4]],
                shiny: false, ...entry[7],
            } : entry);
        }
        if (!Array.isArray(save.mons) || !save.adv || !save.under) throw Error('找不到地下通道存档。');
        const attempts = undergroundAttempts(save, now, build);
        if (!attempts) throw Error('本机存档还未解锁地下通道。');
        if (!attempts.remaining) throw Error('今日探险次数已用完。');
        const data = undergroundPortableData(bundle, save, now);
        const {config, dex, forms, story, regionOfDex, regionDone} = data;
        const {stats, matchup, ranks, counterParts} = undergroundPortableStats(data, save);
        const battle = undergroundPortableBattle(data, save, stats, matchup);
        const dayKey = date => {
            const {year, month, day} = parisDateParts(date);
            return year + '-' + month + '-' + day;
        };
        const today = dayKey(now);
        const dayEnds = () => {
            let start = now, end = now + 26 * 3600000;
            while (end - start > 1) {
                const mid = Math.floor((end + start) / 2);
                if (dayKey(mid) === today) start = mid;
                else end = mid;
            }
            return end;
        };
        const under = save.under;
        const used = under.day === today && under.used;
        const busy = new Set((save.candy?.run?.mons || []).map(row => row.src));
        for (const slot of under.slots || []) {
            for (const uid of slot.team ?? slot.mons?.map(mon => mon.uid) ?? []) busy.add(uid);
        }
        const rules = config.UNDERGROUND;
        const base = id => forms.baseOf(id) ?? id;
        const own = new Map(save.mons.map(mon => [mon.uid, mon]));
        const runtime = {
            CONFIG: config, FORMS: forms, EVOLUTIONS: data.evolutions || {},
            STORY: story,
            TASTES: {valid: taste => typeof taste?.h === 'string' && Object.hasOwn(config.TASTES.FLAVORS, taste.h)},
            Mega: {open: () => !!story.REGIONS.find(row => row.key === 'kalos' && !row.wip)},
            Game: {
                S: save, DEX: dex, regionOfDex, regionDone, rankOf: ranks, load() {},
                getMon: uid => own.get(uid) || runtime.FriendLend?.mon(uid),
                isLegend: id => !!(dex[id]?.legendary || dex[id]?.mythical),
                isMegaMon: mon => forms.isMega(mon.id),
                beingOf: mon => forms.isMega(mon.id) ? 'mega' : forms.single(mon.id) || (mon.shiny ? 's:' : 'm:') + mon.id,
                teamApart: (left, right) => config.TEAM_APART.some(([id, excluded]) =>
                    left.id === id && excluded.includes(right.id) || right.id === id && excluded.includes(left.id)),
                can: mon => !!save.link && ((save.link.to === 'sinnoh') !== (mon.reg === save.link.to)),
                famIds: id => [id, base(id), ...forms.LIST.filter(f => f.base === id).map(f => f.id)],
            },
            Adventure: {
                counterParts,
                counterTeam: (options, count) => options.slice().sort((a, b) => b.value - a.value)
                    .slice(0, count).map(row => row.uid),
            },
            Underground: {
                ...battle, dayKey, dayEnds, unlocked: () => true, left: () => attempts.remaining,
                slots: () => under.slots || [], slotsMax: () => Math.max((under.slots || []).length, 1 + Math.min(3, under.extra || 0)),
                why: mon => !!used?.[mon.uid] || busy.has(mon.uid) || runtime.Game.can(mon),
                starts: () => [1, ...rules.START_FLOORS.filter(floor => floor <=
                    Math.max(under.best || 0, rules.RECORD_FROM == null ? 0 : under.top || 0))],
                bonusOf: from => rules.START_BONUS?.[from] || 1,
                gemKinds: () => geodePool(save, build).pools,
            },
        };
        return runtime;
    }

    // A browser may accept the Worker constructor and still reject the Blob URL
    // asynchronously. Only an explicit CSP denial is remembered for this page.
    let forecastWorkerBlocked = false;
    // A blocked blob worker affects all six previews for the lifetime of this page.
    globalThis.document?.addEventListener?.('securitypolicyviolation', event => {
        if (event.disposition !== 'report' && event.effectiveDirective === 'worker-src' &&
            event.blockedURI?.startsWith('blob')) forecastWorkerBlocked = true;
    });
    function startUndergroundPreview(run, native, bundle, input, receive) {
        const {signal} = run.controller;
        let batch, url, startup;
        function dispose() {
            clearTimeout(startup);
            const workers = batch;
            batch = null;
            for (const worker of workers || []) worker.terminate();
        }
        function blocked(event) {
            if (event.disposition === 'report' || !['worker-src', 'child-src', 'script-src'].includes(event.effectiveDirective) ||
                !event.blockedURI?.startsWith('blob')) return;
            forecastWorkerBlocked = true;
            if (batch && !batch.started) estimate();
        }
        document.addEventListener('securitypolicyviolation', blocked);
        signal.addEventListener('abort', () => {
            document.removeEventListener('securitypolicyviolation', blocked);
            dispose();
            if (url) URL.revokeObjectURL(url);
        }, {once: true});

        const sleep = () => new Promise(resolve => setTimeout(resolve, 0));
        async function estimate() {
            if (signal.aborted || run.identity.approximate) return;
            dispose();
            run.identity.approximate = true;
            receive({type: 'retry', message: '正在本机逐回合模拟地下通道…'});
            try {
                await sleep();
                if (signal.aborted) return;
                const runtime = undergroundPortableRuntime(bundle, input.raw, input.now, run.identity.build);
                let last = performance.now();
                async function checkpoint() {
                    if (performance.now() - last >= 12) {
                        await sleep();
                        last = performance.now();
                    }
                    if (signal.aborted) throw Error('模拟已停止。');
                }
                const channel = {postMessage(message) {
                    if (!signal.aborted) receive(message);
                }};
                runUndergroundTeamWorker(null, channel, checkpoint, runtime);
                await channel.onmessage({data: input});
            } catch (error) {
                if (!signal.aborted) receive({type: 'error', message: '本机模拟未完成。' + error.message});
            }
        }
        function launch(helperCount, retried) {
            if (signal.aborted) return;
            if (forecastWorkerBlocked || typeof Worker !== 'function') return estimate();
            const workers = [];
            batch = workers;
            const current = () => batch === workers && !signal.aborted;
            function retry(event) {
                event?.preventDefault?.();
                if (!current()) return;
                dispose();
                if (retried || forecastWorkerBlocked) return estimate();
                receive({type: 'retry', message: '计算线程启动失败，正在改用单线程重试…'});
                // Give the browser a turn to report a worker-src denial.
                setTimeout(() => launch(0, true), 0);
            }
            function createWorker() {
                const worker = new Worker(url);
                workers.push(worker);
                worker.onerror = worker.onmessageerror = retry;
                return worker;
            }
            const ports = [];
            try {
                if (!url) {
                    const engine = undergroundEngineSource(bundle);
                    const source = `${simulationName}\n${loanRoster}\n(${runUndergroundTeamWorker})(function (${native.scope ?? 'a'}, e, ${native.timer}, ${native.interval ?? 'uo'}, localStorage, document, location, Math) {\n${engine}\n});\nself.postMessage({type:"ready"});`;
                    url = URL.createObjectURL(new Blob([source], {type: 'text/javascript'}));
                }
                const main = createWorker();
                startup = setTimeout(retry, 15000);
                main.onmessage = ({data}) => {
                    if (!current()) return;
                    if (data.type !== 'ready') {
                        if (data.type === 'loans' || data.type === 'progress') clearTimeout(startup);
                        receive(data);
                        return;
                    }
                    workers.started = true;
                    let waiting = helperCount;
                    const submit = () => {
                        if (!current()) return;
                        try { main.postMessage({...input, ports}, ports); }
                        catch { retry(); }
                    };
                    if (!waiting) return submit();
                    try {
                        for (let i = 0; i < helperCount; i++) {
                            const helper = createWorker();
                            helper.onmessage = ({data}) => {
                                if (!current()) return;
                                if (data.type === 'error') return retry();
                                if (data.type !== 'ready') return;
                                try {
                                    const {port1, port2} = new MessageChannel();
                                    const {raw, now, friends, focus} = input;
                                    helper.postMessage({raw, now, friends, focus, helper: port2}, [port2]);
                                    ports.push(port1);
                                    if (--waiting === 0) submit();
                                } catch { retry(); }
                            };
                        }
                    } catch { retry(); }
                };
            } catch { retry(); }
        }
        const mobile = navigator.userAgentData?.mobile || /Android|iPhone|iPad/i.test(navigator.userAgent);
        const cores = navigator.hardwareConcurrency || 2;
        launch(mobile || typeof MessageChannel !== 'function' ? 0 : cores >= 6 ? 2 : cores >= 4 ? 1 : 0, false);
    }

    const LEGEND_MEGA_BUILDS = new Set(['34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);

    function currentMegaRaid(now) {
        const {year, month, day} = parisDateParts(now);
        const week = year + '-' + month + '-' + day;
        if (new Date(week + 'T12:00:00Z').getUTCDay() !== 2) return null;
        let file;
        try { file = JSON.parse(localStorage.getItem('pokecatch.dayfile')); } catch {}
        // Use today's published boss only. Previews for next Tuesday are also shown in the game.
        const boss = file?.day === week && file.mega?.week === week && Number(file.mega.boss);
        if (boss) return {week, boss};
        const button = document.querySelector('[data-mr-team][data-mr-tier]');
        const shown = Number(button?.dataset.mrTeam);
        if (shown && button.getClientRects().length) return {week, boss: shown};
        return null;
    }


    // Restricted browsers can still compare local teams. Only read data literals
    // from the verified build. Never evaluate bundle code in the page context.
    function localEliteEngine(bundle, {raw, now, weekly, target}, signal, buildId) {
        const save = JSON.parse(raw);
        if (save.fmt === 2) save.mons = save.mz?.m?.map(row => Array.isArray(row) ? {
            uid: row[0], id: row[1], level: row[2], xp: row[3], reg: save.mz.r?.[row[4]], ...row[7],
        } : row);
        if (!save.adv || !save.mons?.length) throw Error('找不到本机冒险存档或宝可梦。');
        save.team ||= [];
        save.eventTeams ||= {};
        const data = undergroundPortableData(bundle, save, now);
        const {config, dex, forms, regionDone, regionOfDex} = data;
        const section = bundle.lastIndexOf(',function(){const ', bundle.indexOf('.LegendZones='));
        function table(key, start = section) {
            const offset = bundle.indexOf(key, start);
            if (start < 0 || offset < 0) throw Error('无法识别精英挑战规则，请更新插件。');
            return data.readAt(offset + key.length);
        }
        for (const name of ['ELITE', 'RAID', 'TEAM_SIZE', 'LEGEND_ZONE', 'ENEMY_HP_PER_ALLY', 'BOSS_STATUS', 'WEATHER', 'NIGHT_DAMAGE'])
            config[name] = table(',' + name + ':', bundle.indexOf('.CONFIG={'));
        const elite = config.ELITE, rules = config.LEGEND_ZONE;
        const firstRankCapture = ['c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(buildId);
        const [adjustments, chromas, hints, raids] = buildId === 'a01ad7ce1a'
            ? [table(',qe='), table(',rt='), table(',At='), table(',ke=')]
            : buildId === '443c0fff1a'
            ? [table(',Ge='), table(',et='), table(',Ot='), table(',ve=')]
            : buildId === '60316f0bbb'
            ? [table(',Ge='), table(',et='), table(',Pt='), table(',ve=')]
            : buildId === 'cd5ebdd3b7'
            ? [table(',Ge='), table(',st='), table(',Ot='), table(',ve=')]
            : buildId === '9cd34683c1'
            ? [table(',Ie='), table(',Le='), table(',ct='), table(',q=')]
            : buildId === '69ed3ef602'
            ? [table(',Ie='), table(',De='), table(',ut='), table(',S=')]
            : buildId === 'dcec7d513c'
            ? [table(',Te='), table(',Le='), table(',ct='), table(',M=')]
            : buildId === '4953f74968'
            ? [table(',Ie='), table(',De='), table(',it='), table(',M=')]
            : [table('xe='), table('ve='), table('Xe='), table('H=')];
        if (!adjustments[144]?.length || !chromas[144] || !Array.isArray(hints[144]) || !raids[0]?.mega)
            throw Error('无法核对本机精英挑战规则，请更新插件。');
        // Zones omit the adventure HP boost. The daily raid still uses it.
        if (!target?.daily) config.HP_BOOST = 1;
        const {stats, matchup, ranks, counterParts} = undergroundPortableStats(data, save);
        const {speed, build, canReceive} = undergroundHitModel(data);
        const date = new Date(now);
        const night = date.getHours() < 8 || date.getHours() >= 20;
        const monday = Math.floor(now / 86400000) - (date.getUTCDay() + 6) % 7;
        const {year, month, day} = parisDateParts(now - 8 * 3600000);
        const moon = Date.UTC(+year, month - 1, +day) / 86400000 % 8;
        function dayKey(time) {
            const {year, month, day} = parisDateParts(time);
            return [year, month, day].join('-');
        }
        const own = new Map(save.mons.map(mon => [mon.uid, mon]));
        const owned = new Set(save.mons.map(mon => mon.id));
        for (const row of save.pension?.mons || []) if (row.mon) owned.add(row.mon.id);
        for (const slot of save.under?.slots || []) for (const mon of slot.mons || []) if (!mon.lent) owned.add(mon.id);
        const records = save.elite || {};
        const best = id => (records[id]?.r || records[id])?.t || 0;
        const next = id => elite.TIERS.find(tier => tier === best(id) + 1) || 0;
        const cxOf = (id, foe) => id === 386 ? records[id]?.cxf?.[foe] : records[id]?.cx;
        const deoxys = [386, 38601, 38602, 38603];
        const drive = [64901, 64902, 64903, 64904];
        const kCatalogue = ['cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(buildId);
        const catalogue = bundle.slice(bundle.indexOf(kCatalogue ? 'k=[{id:145,' : 'g=[{id:145,', section),
            bundle.indexOf(buildId === 'a01ad7ce1a' ? 'Z={id:493,wb:' : kCatalogue ? 'ae={id:493,wb:' : buildId === '9cd34683c1' ? 'te={id:493,wb:' : ['dcec7d513c', '69ed3ef602'].includes(buildId) ? 'se={id:493,wb:' : 'ce={id:493,wb:', section));
        const fields = new Map();
        for (const [, key, row] of catalogue.matchAll(/\bid:(\d+),([^{}]+)/g)) {
            const read = field => new RegExp('(?:^|,)' + field + ':"([^"]+)"').exec(row)?.[1];
            fields.set(+key, {burst: read('burst'), weather: read('weather') || MEGA_ROAM_WEATHER[+key],
                night: read('when') === 'night' || /(?:^|,)(?:night:!0|moon:)/.test(row)});
        }
        const zones = Object.keys(adjustments).map(Number).filter(id =>
            !raids.some(row => row.id === id) && !deoxys.slice(1).includes(id)).concat(151, drive)
            .map(id => ({id, weather: MEGA_ROAM_WEATHER[id], ...fields.get(id), region: regionOfDex(forms.baseOf(id) || id), chromaOf: drive.includes(id) ? 649 : 0}));
        const locations = new Map([...zones, ...raids].map(zone => [zone.id, zone]));
        const available = ({id}) => {
            if (id === 386) return deoxys.every(form => save.dex?.[form]) && !!(save.items?.auroraticket || save.link?.stash?.items?.auroraticket);
            if (!save.dex?.[id] || !owned.has(id)) return false;
            if (id === 488 || id === 491) return night && (id === 488 ? moon < 2 : moon === 4 || moon === 5);
            if ([483, 643, 648, 716, 49201].includes(id)) return !night;
            return ![484, 644, 64801, 717, 492].includes(id) || night;
        };
        const region = key => key === 'kanto2' ? 'johto' : key || 'kanto';
        let rankTier;
        const effective = mon => ranks(mon) > rankTier ? rankTier + (ranks(mon) - rankTier) * elite.OVER : ranks(mon);
        const combatants = new Map();
        function fighter(mon, hpScale = 1) {
            const key = mon.uid ?? 'boss';
            if (!combatants.has(key)) {
                const unit = mon.foe ? mon : {...mon, rank: 0,
                    statMult: (mon.statMult || 1) * config.UNDERGROUND.RANK_STAT ** effective(mon)};
                const base = stats(unit);
                const hp = Math.floor(base.hp * Math.min(config.HP_LEVEL_MAX, 1 + config.HP_LEVEL_SCALE) * config.HP_BOOST * hpScale);
                combatants.set(key, {...base, mon: unit, id: unit.id, level: unit.level, hp, attack: {}, defense: {}});
            }
            const info = combatants.get(key);
            return {info, health: info.hp, status: '', turns: 0, missed: false};
        }
        // These rolls only compare lineups in a private, repeatable set of trials.
        const trainer = (save.trainer?.since ?? '') + ':' + (save.trainer?.id ?? '');
        function trialDice(seed) {
            const key = trainer + '|away|elite-preview|' + seed + '|';
            let [a, b, c, d] = [0, 1, 2, 3].map(i => hashRoll(key + i) * 4294967296 | 0);
            return () => {
                const value = (a + b + d++) | 0;
                a = b ^ (b >>> 9);
                b = Math.imul(c, 9);
                c = ((c >>> 11 | c << 21) + value) | 0;
                return (value >>> 0) / 4294967296;
            };
        }
        const bossRules = config.BOSS_STATUS, resistance = config.STATUS_RESIST;
        const alive = unit => unit.health > 0;
        const chargedMove = key => {
            const move = data.moves[key];
            if (!move?.power) return null;
            const power = config.SIGNATURE_POWER?.[key] ?? config.MOVE_POWER_OVERRIDES[key] ?? move.power;
            const [low, high, min] = config.ACC_CURVE;
            return {key, type: move.type, special: move.cat !== 'phys', power, minPower: power,
                acc: 100 - (100 - min) * Math.max(0, Math.min(1, (power - low) / (high - low)))};
        };
        function actions(from, to, zone) {
            const source = from.id === 132 ? {...stats({...from.mon, id: to.id}), mon: from.mon, level: from.level, id: to.id} : from;
            const result = build(source, to);
            const weather = zone.weatherDamage ?? config.WEATHER.TYPES[zone.weather]?.damage;
            const adjust = move => {
                if (move.typeless) return;
                move.factor *= (weather?.[move.type] ?? 1) * (zone.night ? config.NIGHT_DAMAGE[move.type] ?? 1 : 1);
            };
            for (const action of result.actions) adjust(action);
            if (from.mon.foe) {
                const unique = [...new Map(result.actions.filter(m => m.key).map(m => [m.key, m])).values()];
                const same = unique.filter(m => from.types.includes(m.type)).sort((a, b) => a.power - b.power);
                result.counter = same[(same.length - 1) >> 1];
                if (!result.counter) result.others = unique.sort((a, b) => a.power - b.power);
                // A burst is chosen independently of the last normal counter.
                if (zone.burst) {
                    const option = chargedMove(zone.burst);
                    if (option && matchup(option.type, to.types)) {
                        result.burst = build({...from, options:[option]}, to).actions[0];
                        if (result.burst) adjust(result.burst);
                    }
                }
            }
            return result;
        }
        function ratio(action, user, target) {
            const reduced = action.kind ? user.status === 'poison' : user.status === 'burn';
            const vulnerable = action.kind ? target.status === 'freeze' : target.status === 'sleep';
            return action.coeff * (reduced ? .75 : 1) / (vulnerable ? .75 : 1);
        }
        const scale = (damage, power) => Math.max(1, Math.round(damage * power));
        function chooseMove(pair, attacker, target, execute) {
            let best, guaranteed, high = -1;
            for (const action of pair.actions) {
                const value = ratio(action, attacker, target);
                const expected = (value * action.power + 2) * action.factor * action.acc;
                if (expected > high) { high = expected; best = action; }
                if (!execute || action.typeless) continue;
                const low = Math.floor((value * action.minimum + 2) * action.factor * .85);
                if (scale(Math.max(1, low), execute) >= target.health && (!guaranteed ||
                    action.acc > guaranteed.acc || action.acc === guaranteed.acc && action.power > guaranteed.power))
                    guaranteed = action;
            }
            return {best, guaranteed};
        }
        function turns(attacker, target, pair) {
            const {best} = chooseMove(pair, attacker, target);
            if (!best) return 1000;
            const damage = Math.max(1, Math.floor((best.coeff * best.power + 2) * best.factor * .925));
            return Math.max(1, target.info.hp / (damage * best.acc));
        }
        function allowed(unit, effect) {
            return !((effect === 'sleep' || effect === 'freeze') && unit.lock > 0) && canReceive(unit, effect);
        }
        function inflict(unit, effect, chance, random) {
            if (effect === 'tri') effect = ['burn','paralysis','freeze'][Math.floor(random() * 3)];
            const boss = unit.info.mon.foe;
            const limited = resistance.ON.includes(effect);
            const multiplier = limited ? Math.max(resistance.FLOOR, resistance.STEP ** (unit.resist || 0)) : 1;
            if (random() * 100 >= chance * (boss ? elite.RESIST[rankTier] ?? 1 : 1) * multiplier ||
                !allowed(unit, effect)) return false;
            if (effect === 'confusion') { unit.confused = 2 + Math.floor(4 * random()); return true; }
            const caps = boss && limited && bossRules.FADE?.[effect];
            const cap = caps && caps[Math.min(unit.resist || 0, caps.length - 1)];
            if (limited) unit.resist = (unit.resist || 0) + 1;
            unit.status = effect;
            if (effect === 'sleep') {
                unit.turns = 1 + Math.floor(3 * random());
                if (cap) unit.turns = 1 + Math.floor(cap * random());
                if (boss) unit.turns = Math.min(bossRules.LOCK_MAX, unit.turns);
            } else if (effect === 'freeze') unit.turns = boss ? Math.min(cap || Infinity, bossRules.LOCK_MAX) : Infinity;
            else if (effect === 'paralysis') unit.turns = cap || config.STATUS_FX.PARA_TURNS;
            else unit.turns = (boss ? bossRules : config.STATUS_FX).DOT_TURNS;
            return true;
        }
        function wake(unit) {
            unit.status = '';
            if (unit.info.mon.foe) unit.lock = bossRules.LOCK_CD + 1;
        }
        function canAct(unit, random) {
            if (unit.status === 'sleep' || unit.status === 'freeze') {
                if (unit.turns > 0 && (unit.status === 'sleep' || random() >= config.THAW_CHANCE)) {
                    unit.turns--;
                    return false;
                }
                wake(unit);
            }
            if (unit.status === 'paralysis' && random() < config.FULL_PARA_CHANCE) return false;
            if (unit.confused && --unit.confused && random() < config.CONFUSION_SELF_HIT) {
                const info = unit.info;
                const damage = Math.floor((.4 * info.level + 2) * 40 * info.atk / info.def / 50 + 2);
                unit.health = Math.max(0, unit.health - damage);
                return false;
            }
            return true;
        }
        function endTurn(unit) {
            if (unit.status === 'burn' || unit.status === 'poison') {
                const divisor = unit.info.mon.foe ? elite.HURT[rankTier] ?? bossRules.HURT : 8;
                unit.health = Math.max(0, unit.health - Math.max(1, Math.floor(unit.info.hp / divisor)));
            } else if (unit.status !== 'paralysis') return;
            if (--unit.turns <= 0) unit.status = '';
        }
        function damageWith(action, user, target, power, random, counter = false) {
            if (!action) return false;
            if (!user.missed && random() > action.acc) { user.missed = true; return false; }
            user.missed = false;
            const base = ratio(action, user, target);
            const group = action.group;
            let count = 1;
            if (group === '2-5') {
                let pick = random();
                count = 2;
                for (const weight of config.MULTI_HIT_ODDS) {
                    if ((pick -= weight) <= 0) break;
                    count++;
                }
            } else if (group) count = Array.isArray(group) ? group.length : group;
            for (let i = 0; i < count; i++) {
                const strength = !group ? action.power : Array.isArray(group) ? group[i] : action.each;
                const crit = random() < config.CRIT_CHANCE ? config.CRIT_MULT : 1;
                const raw = (base * strength + 2) * action.factor * crit * (.85 + .15 * random());
                target.health = Math.max(0, target.health - scale(Math.max(1, Math.floor(raw)), power));
            }
            if (!counter) {
                if (action.drain) user.health = Math.min(user.info.hp, user.health + Math.ceil(user.info.hp * action.drain));
                if (alive(target)) {
                    if (target.status === 'freeze' && action.type === 'fire') wake(target);
                    if (action.effect) inflict(target, action.effect, action.chance, random);
                }
            }
            return true;
        }
        function strike(user, target, pair, power, random) {
            const {best, guaranteed} = chooseMove(pair, user, target, power);
            if (!guaranteed) for (const [effect, chance] of pair.utility) {
                if (!allowed(target, effect)) continue;
                if (random() < config.STATUS_MOVE_CHANCE || best?.typeless) {
                    inflict(target, effect, chance, random);
                    return false;
                }
                break;
            }
            return damageWith(guaranteed || best, user, target, power, random);
        }
        function counter(boss, target, power, random) {
            const pair = target.info.defense;
            let move = pair.counter;
            if (!move) {
                const {best} = chooseMove(pair, boss, target);
                move = pair.others.find(other => other !== best) || best;
            }
            damageWith(move, boss, target, power, random, true);
        }
        function burst(boss, live, zone, power, random) {
            let key;
            if (!zone.burst) {
                const total = new Map();
                for (const target of live) for (const action of target.info.defense.byKey.values()) {
                    const expected = (ratio(action, boss, target) * action.power + 2) * action.factor * action.acc;
                    total.set(action.key, (total.get(action.key) || 0) + expected);
                }
                let high = 0;
                for (const move of boss.info.options) {
                    const value = total.get(move.key);
                    if (value > high) { key = move.key; high = value; }
                }
            }
            for (const target of live) {
                const pair = target.info.defense;
                let move;
                if (zone.burst) move = pair.burst ?? chooseMove(pair, boss, target).best;
                else if (key) move = pair.byKey.get(key);
                else move = pair.actions.find(action => action.typeless);
                if (!move) { // Immunity is checked after accuracy in the game.
                    if (key) boss.missed = !boss.missed && random() * 100 > boss.info.options.find(m => m.key === key).acc;
                    continue;
                }
                damageWith(move, boss, target, power, random, true);
            }
        }
        function previewFight(team, seed, {id, foe, tier, chroma}) {
            const zone = locations.get(id);
            const adjust = rows => rows[foe] || rows[id] || rows[zone.chromaOf];
            const [hp, power] = adjust(adjustments)?.[rankTier - 1] || [1, 1];
            const [shp, spower] = chroma && adjust(chromas) || [1, 1];
            // These builds start the weekly capture at elite rank I, including its combat multipliers.
            const useZoneStats = tier === 7 && !firstRankCapture;
            const hpScale = useZoneStats ? zone.hp : hp * shp * elite.BASE.hp * elite.HP[rankTier];
            const damage = (config.ENEMY_DAMAGE.static ?? 1) * (useZoneStats ? zone.power :
                power * spower * elite.BASE.power * elite.POWER[rankTier]);
            const boss = fighter({id: foe, level: config.MAX_LEVEL, rank: useZoneStats ? 0 : rankTier, shiny: !!chroma, foe: true},
                hpScale * (1 + config.ENEMY_HP_PER_ALLY * (config.TEAM_SIZE - 1)));
            const allies = team.map(mon => fighter(mon));
            for (const unit of allies) {
                const info = unit.info;
                if (info.scoreVsBoss != null) continue;
                info.attack = actions(info, boss.info, zone);
                info.defense = actions(boss.info, info, zone);
                info.defense.byKey = new Map(info.defense.actions.filter(a => a.key).map(a => [a.key, a]));
                info.scoreVsBoss = Math.log2(turns(boss, unit, info.defense) / turns(unit, boss, info.attack));
            }
            if (save.autoSwitch !== false) allies.sort((a,b) => b.info.scoreVsBoss - a.info.scoreVsBoss);
            const random = trialDice(seed);
            random(); // Static encounter initialization precedes the first speed sort.
            let rage = 0, step = 1, calm = 0;
            const increment = rules.RAGE_TEAM ? config.TEAM_SIZE / team.length : 1;
            for (let round = 0; round <= config.MAX_ROUNDS && alive(boss) && allies.some(alive); round++) {
                if (round && ++calm > config.STALL_ROUNDS) break;
                if (boss.lock > 0) boss.lock--;
                const order = [...allies.filter(alive), boss].sort((a,b) => speed(b) - speed(a) || random() - .5);
                for (const unit of order) {
                    if (!alive(boss) || !allies.some(alive)) break;
                    if (!alive(unit)) continue;
                    step++;
                    let dealt = false;
                    const before = unit.health;
                    if (canAct(unit, random)) {
                        if (unit === boss) {
                            const group = allies.filter(alive);
                            const target = group[Math.floor(random() * group.length)];
                            dealt = strike(unit, target, target.info.defense, damage, random);
                        } else {
                            random(); // The normal target selector samples even a single enemy.
                            dealt = strike(unit, boss, unit.info.attack, 1, random);
                        }
                    }
                    if (alive(unit) && alive(boss) && allies.some(alive)) endTurn(unit);
                    if (dealt || unit.health !== before) calm = 0;
                    if (unit === boss || !dealt || !alive(boss) || boss.status === 'sleep' || boss.status === 'freeze' ||
                        (boss.status === 'paralysis' && random() < bossRules.PARA_BLOCK)) continue;
                    rage += increment;
                    const group = allies.filter(alive);
                    if (!group.length) break;
                    if (rage >= rules.RAGE - 1e-9) {
                        burst(boss, group, zone, damage * rules.BURST, random);
                        rage = 0;
                    } else counter(boss, group[Math.floor(random() * group.length)], damage * rules.COUNTER, random);
                }
            }
            const remaining = boss.health / boss.info.hp;
            if (!Number.isFinite(remaining) || remaining < 0 || remaining > 1)
                throw Error('本机战斗数据异常，请重新核对挑战。');
            return {win: !alive(boss), remaining, step};
        }
        let last = 0;
        async function checkpoint() {
            if (performance.now() - last >= 18) {
                await new Promise(resolve => setTimeout(resolve, 0));
                last = performance.now();
            }
            if (signal.aborted) throw Error('模拟已停止。');
        }
        return runtime => {
            const game = {
                S: save, DEX: dex, regionDone, regionOfDex, rankOf: ranks, fightRank: effective, load() {},
                getMon: uid => own.get(uid) || runtime.FriendLend?.mon(uid),
                isLegend: id => !!(dex[id]?.legendary || dex[id]?.mythical),
                isMegaMon: mon => forms.isMega(mon.id),
                beingOf: mon => forms.isMega(mon.id) ? 'mega' : forms.single(mon.id) || mon.id,
                teamApart: (a, b) => config.TEAM_APART.some(([id, rows]) =>
                    a.id === id && rows.includes(b.id) || b.id === id && rows.includes(a.id)),
                can: (mon, kind, id) => !!save.link && ((locations.get(id)?.region === save.link.to) !== (region(mon.reg) === save.link.to)),
                sandbox(state, run) { rankTier = state.adv.zone.elite; return run(); },
                zoneTeam: id => save.eventTeams['zone:' + id] || [],
                eliteTeam: order => choose(order.map(uid => ({uid})), order.length, elite.LEGENDS),
            };
            function choose(rows, size, limit, filter) {
                const picked = [], members = [];
                for (const row of rows) {
                    if (picked.length === size) break;
                    const mon = game.getMon(row.uid);
                    if (!mon || (filter && !filter(picked, row)) || (game.isLegend(mon.id) && !limit) ||
                        members.some(other => game.beingOf(mon) === game.beingOf(other) || game.teamApart(mon, other))) continue;
                    if (game.isLegend(mon.id)) limit--;
                    picked.push(row);
                    members.push(mon);
                }
                return picked.map(row => row.uid);
            }
            Object.assign(runtime, {
                Game: game, CONFIG: config, FORMS: forms, previewFight, checkpoint,
                enemyStats: () => combatants.get('boss'),
                TASTES: {valid: taste => typeof taste?.h === 'string' && Object.hasOwn(config.TASTES.FLAVORS, taste.h)},
                Adventure: {counterParts, counterTeam: (rows, size, limit, filter) => {
                    const sorted = [...rows].sort((a, b) => b.value - a.value);
                    return choose(filter ? [...sorted.filter(row => !row.mon.lent), ...sorted.filter(row => row.mon.lent)] : sorted,
                        size, limit, filter);
                }},
                Underground: {dayKey, unlocked: () => save.adv.badges?.includes(config.UNDERGROUND.OPEN_BADGE),
                    today: () => ({used: save.under?.day === dayKey(now) && save.under.used || {}})},
                LegendZones: {
                    ZONES: zones, ROAM_ZONES: [], get: id => locations.get(id), eliteOpen: available,
                    eliteFoe: zone => zone.id === 386 ? deoxys[Math.floor(monday / 7) % 4] : zone.id,
                    eliteReplay: (id, tier) => tier === 5 && best(id) >= 5 && !drive.includes(id),
                    eliteNext: next, eliteBest: best, cxOf, eliteTips: (id, foe) => hints[foe] || hints[id] || [],
                    chromaStage(id, foe) {
                        const cx = cxOf(id, foe);
                        if (!elite.CHROMA.ON || cx?.caught) return 0;
                        if (drive.includes(id)) return records[649]?.cx?.caught && available({id}) ? 2 : 0;
                        return cx?.won || best(id) >= 5 ? 2 : 0;
                    },
                },
                MegaRaid: {
                    today: () => !!weekly, unlocked: () => regionDone('kalos'), BOSSES: raids.map(row => row.id),
                    weekKey: () => weekly.week, async loadWeek() {}, zone: id => locations.get(id),
                    boss: () => raids.find(row => row.id === weekly?.boss)?.id,
                    ready: id => owned.has(locations.get(id).base), open: id => !records[id]?.cx?.caught,
                    nextStep: id => !records[id]?.mc?.caught && records[id]?.got?.[1] !== 'capture' ? 7 : next(id) || 6,
                    tips: id => locations.get(id).tips || [],
                },
            });
        };
    }


    // New records come only from observed fights. The game's old totals do not encode order.
    const orderedHistoryKey = 'pokecatch-plugin.elite-log.v1.';
    function orderedIdentity(data, uids, forms, hp) {
        return JSON.stringify([data.id, data.foe, data.tier, data.chroma || 0, !!data.replay, hp, uids, forms]);
    }
    function readOrderedHistory(owner) {
        try {
            const rows = JSON.parse(localStorage.getItem(orderedHistoryKey + owner));
            return Array.isArray(rows) ? rows : [];
        } catch { return []; }
    }
    function orderedBattleRecord(owner, data, row) {
        if (!data.bossStats?.hp || !data.forms) return null;
        const key = orderedIdentity(data, row.uids, row.uids.map(uid => data.forms[uid]), data.bossStats.hp);
        const hit = readOrderedHistory(owner).find(entry => entry?.key === key);
        if (!hit || !(hit.total > 0) || !(hit.wins >= 0 && hit.wins <= hit.total)) return null;
        return {...hit, source:'ordered', note:'仅统计插件在本机核对到的相同模式、形态和队员顺序的实战。' +
            (data.capture ? '胜利只计击败首领。' : '')};
    }
    function battleContext(save) {
        const zone = save?.adv?.zone, trainer = save?.trainer;
        if (!trainer || !trainer.id || !zone?.id || !zone.foe || !zone.elite ||
            !Array.isArray(save.road) || !save.road.length || !save.road.every(uid => typeof uid === 'string' && uid) ||
            new Set(save.road).size !== save.road.length) return null;
        const tier = zone.mcap ? 7 : zone.chroma ? 6 : zone.elite;
        return {
            owner: (trainer.since || 0) + ':' + trainer.id, id:zone.id, foe:zone.foe,
            tier, replay:!!zone.again, chroma:zone.chroma || 0, uids:save.road.slice(),
        };
    }
    function logOrderedResult(ctx, table, until) {
        const {id, tier, uids, owner} = ctx;
        const room = tier === 7 ? String(id) : id + ':' + tier;
        const entries = table?.[room];
        if (!Array.isArray(entries)) return false;
        const sorted = [...uids].sort();
        const entry = entries.find(r => r?.u?.length === sorted.length && sorted.every((uid,i) => r.u[i] === uid));
        const last = entry?.r;
        if (!entry || last?.boss !== ctx.foe || !(last.hp > 0) || typeof last.won !== 'boolean' ||
            !(entry.at > 0 && entry.at <= until) || !Number.isSafeInteger(entry.n) || entry.n < 1 ||
            !Number.isSafeInteger(entry.w) || entry.w < 0 || entry.w > entry.n ||
            sorted.some((_,i) => !(entry.m?.[i]?.[0] > 0) || entry.m[i][1] !== 100 || entry.m[i][2] !== 1)) return false;
        const forms = uids.map(uid => entry.m[sorted.indexOf(uid)][0]);
        const key = orderedIdentity(ctx, uids, forms, last.hp);
        const prev = ctx.previous;
        ctx.previous = {key, at:entry.at, n:entry.n, w:entry.w};
        if (entry.at < ctx.since || (prev && entry.at <= prev.at)) return false;
        const history = readOrderedHistory(owner);
        const row = history.find(r => r?.key === key) || {key, total:0, wins:0};
        if (entry.at <= (row.lastAt || 0)) return false;
        // The first sample can only prove the last result. A continuous observation
        // of this same team and mode may cover multiple battles in a single write.
        const count = prev && prev.key === key ? entry.n - prev.n : 1;
        const wins = prev && prev.key === key ? entry.w - prev.w : Number(last.won);
        if (count < 1 || wins < 0 || wins > count || (last.won ? !wins : count === wins)) return false;
        row.total += count;
        row.wins += wins;
        row.lastAt = entry.at;
        if (last.won && last.ms > 0) row.bestMs = Math.min(last.ms, row.bestMs || Infinity);
        try {
            localStorage.setItem(orderedHistoryKey + owner,
                JSON.stringify([row, ...history.filter(r => r && r.key !== key).slice(0, 149)]));
            return true;
        } catch { return false; }
    }
    function watchOrderedBattles() {
        let current, timer, generation = 0;
        const read = () => {
            try {
                const raw = localStorage.getItem(SAVE_KEY);
                if (!raw || !raw.includes('"zone"')) return null;
                return battleContext(pcSnapshot(raw));
            } catch { return null; }
        };
        async function sync(ctx, end) {
            if (!ctx) return;
            const table = await readBattleHistory(ctx.owner).catch(() => null);
            if (table && logOrderedResult(ctx, table, Math.min(end, ctx.until ?? Infinity))) {
                if (battleHistory?.owner === ctx.owner) {
                    battleHistory.table = table;
                    battleHistory.readAt = performance.now();
                }
                window.dispatchEvent(new Event('pc-battle-record'));
            }
        }
        function endFight(now) {
            const last = current;
            current = null;
            if (last) {
                last.until = now;
                // Leave the game time to commit the final result to its own history.
                setTimeout(() => sync(last, now), 450);
            }
        }
        async function sample(token, since) {
            if (generation !== token || document.hidden) return;
            const next = read(), signature = next && JSON.stringify(next);
            const now = Date.now();
            if (current && current.signature !== signature) endFight(now);
            if (!next) return;
            current ??= {...next, signature, since:since || now};
            await sync(current, now);
            if (generation === token && !document.hidden)
                timer = setTimeout(() => sample(token), 2500);
        }
        function restart(delay) {
            clearTimeout(timer);
            const token = ++generation, now = Date.now();
            endFight(now);
            if (!document.hidden) timer = setTimeout(() => sample(token, now), delay);
        }
        document.addEventListener('click', event => {
            const start = event.target.closest?.('[data-lz-again], [data-zone][data-tier], [data-mr-go], .title-fx .ti-go');
            if (start && !start.disabled) restart(260);
        }, true);
        document.addEventListener('visibilitychange', () => restart(400));
        restart(500);
    }

    // LegendZones.histOf reads a device-local history. Never open an upgrade or
    // write simulated outcomes into it. Game records are grouped by unordered UID set.
    let battleHistory;
    function mountBattleLog() {
        if (battleHistory) return;
        battleHistory = {owner: '', table: null, readAt: 0, reading: false};
        watchOrderedBattles();
        document.addEventListener('visibilitychange', () => {
            if (document.hidden || !battleHistory.owner) return;
            battleHistory.readAt = 0;
            window.dispatchEvent(new Event('pc-battle-record'));
        });
    }

    async function readBattleHistory(owner) {
        const dbs = window.indexedDB, name = 'pokecatch-lzhist';
        if (!dbs || (dbs.databases && !(await dbs.databases()).some(db => db.name === name))) return null;
        return new Promise(resolve => {
            const open = dbs.open(name);
            // Some browsers cannot list databases. Abort if it does not exist,
            // including the race where the user clears site data after listing.
            open.onupgradeneeded = () => open.transaction.abort();
            open.onerror = open.onblocked = () => resolve(null);
            open.onsuccess = () => {
                const db = open.result;
                try {
                    const req = db.transaction('h', 'readonly').objectStore('h').get(owner);
                    req.onsuccess = () => resolve(req.result || null);
                    req.onerror = () => resolve(null);
                } catch { resolve(null); }
                finally { db.close(); }
            };
        });
    }

    function matchingBattleRecord(table, data, row) {
        if (!table || !data?.id || !data.foe || !row?.uids?.length || data.daily || data.chroma === 1) return null;
        const tier = data.megaRaid && data.tier === 7 ? 0 : data.chroma ? 6 : data.tier;
        if (!Number.isInteger(tier) || tier < 0 || tier > 6 || (!tier && !data.megaRaid)) return null;
        const entries = table[tier ? data.id + ':' + tier : String(data.id)];
        if (!Array.isArray(entries)) return null;
        const uids = row.uids.map(String).sort();
        const entry = entries.find(e => Array.isArray(e?.u) && e.u.length === uids.length &&
            e.u.every((uid, i) => String(uid) === uids[i]));
        const recap = entry?.r;
        if (!entry || !Number.isSafeInteger(entry.n) || entry.n < 1 || !Number.isSafeInteger(entry.w) ||
            entry.w < 0 || entry.w > entry.n || !Number.isFinite(entry.at) || entry.at <= 0 ||
            recap?.boss !== data.foe || typeof recap.won !== 'boolean' ||
            (recap.won ? !entry.w : entry.w === entry.n)) return null;
        if (data.bossStats?.hp && recap.hp !== data.bossStats.hp) return null;
        // A UID may be kept while evolving, and lent Pokémon can disappear.
        // The native history's saved forms must still match the proposed lineup.
        if (uids.some((uid, i) => {
            const m = entry.m?.[i];
            return !data.forms?.[uid] || m?.[0] !== data.forms[uid] || m[1] !== 100 || m[2] !== 1;
        })) return null;
        // One Deoxys zone contains several bosses; only the last recap identifies
        // the boss form. Never attribute that zone's lifetime totals to one form.
        const latestOnly = data.id === 386 && entry.n > 1;
        const note = latestOnly ? '同区有多个首领形态，仅统计最近一次可核对的结算。' :
            '本机游戏战绩，同队换位合计。' + (tier === 5 && !data.megaRaid ? '五阶含首通与重打。' : '') +
            (data.capture ? '只统计击败首领，未按队伍记录捕获次数。' : '');
        return {source: 'game', note, wins: latestOnly ? Number(recap.won) : entry.w,
            total: latestOnly ? 1 : entry.n, lastAt: entry.at,
            bestMs: !latestOnly && Number.isFinite(entry.t) && entry.t > 0 ? entry.t : null};
    }

    function battleRecord(data, row = data?.best) {
        if (!battleHistory || !data?.recordTrainer || data.daily || !row?.uids?.length) return null;
        let owner;
        try {
            const trainer = JSON.parse(localStorage.getItem(SAVE_KEY))?.trainer;
            if (!trainer || (!trainer.id && !trainer.since)) return null;
            owner = (trainer.since || 0) + ':' + (trainer.id || '');
        } catch { return null; }
        if (owner !== data.recordTrainer) return null;
        if (battleHistory.owner !== owner) battleHistory = {owner, table: null, readAt: 0, reading: false};
        const cache = battleHistory;
        if (!cache.reading && (!cache.readAt || performance.now() - cache.readAt >= 750)) {
            cache.reading = true;
            // The game debounces history writes by 300 ms. Read only after a
            // result is requested, without polling or refreshing the friends list.
            setTimeout(async () => {
                if (cache !== battleHistory) return;
                cache.table = await readBattleHistory(owner).catch(() => null);
                cache.readAt = performance.now();
                cache.reading = false;
                if (cache === battleHistory) window.dispatchEvent(new Event('pc-battle-record'));
            }, 350);
        }
        const exact = orderedBattleRecord(owner, data, row);
        const combined = matchingBattleRecord(cache.table, data, row);
        return exact ? {...exact, combined} : combined;
    }

    async function eliteSimulation(engine, {raw, now, names, target, selected, weekly, friends, depth = 80}, report = data => self.postMessage(data)) {
        const runtime = {Clock: {now: () => now}, UI: {fmt: String}, dispatchEvent() {}, addEventListener() {}};
        const storage = {getItem: key => key === 'gachamon-save-v1' ? raw : null, setItem() {}, removeItem() {}};
        engine(runtime, text => text, () => 0, () => 0, storage,
            {documentElement: {lang: 'fr'}, querySelector: () => null}, {hostname: ''}, Math);
        const {Game: game, Adventure: adventure, LegendZones: zones, CONFIG: config} = runtime;
        game.load();
        const save = game.S;
        if (!save.adv || !save.mons.length) throw Error('找不到本机冒险存档或宝可梦。');
        if (target?.daily) {
            const boss = {id: target.id, level: config.RAID.LEVEL, shiny: true, boss: true};
            if (!game.DEX[boss.id]) throw Error('无法确认今日首领，请重新进入团体战配队页。');
            const ownCount = config.RAID.MINE;
            const limit = target.region ? config.RAID.LENT || 0 : 0;
            const loans = loanRoster(runtime, limit ? friends : null, names, now, {daily: true, region: target.region});
            const own = save.mons.filter(mon => mon.uid && mon.level === 100 && mon.shiny && game.DEX[mon.id]);
            const options = [...own, ...loans.mons].map(mon => ({uid: mon.uid, mon, legend: game.isLegend(mon.id),
                ...adventure.counterParts(mon, boss)}));
            // Fill the personal slots first. Use the native team scorer for both groups,
            // enforcing the shared Mega, duplicate, incompatible-pair and legendary limits.
            const uids = adventure.counterTeam(options, ownCount + limit, config.RAID.LEGENDS, (team, next) =>
                !!next.mon.lent === (team.length >= ownCount) &&
                (!next.mon.lent || team.filter(({mon}) => mon.lent?.from === next.mon.lent.from).length < next.mon.lent.remaining) &&
                team.every(({mon}) =>
                    game.beingOf(mon) !== game.beingOf(next.mon) && !game.teamApart(mon, next.mon)));
            if (uids.length < ownCount) throw Error('需要两只可同时上阵的自有 100 级闪光宝可梦。');
            const describe = uid => {
                const mon = game.getMon(uid);
                return simulationName(runtime, names, mon.id) + (mon.lent ? '（借自 ' + mon.lent.name + '）' : '');
            };
            return {daily: true, region: target.region, loans: limit ? loans.info : null, loanLimit: limit, ownCount,
                best: {uids, team: uids.map(describe)}, alternatives: [],
                label: '每日异色团体战 · ' + simulationName(runtime, names, boss.id),
                numbers: Object.fromEntries(save.mons.map(mon => [mon.uid, game.DEX[mon.id]?.num ?? mon.id])),
                forms: Object.fromEntries(uids.map(uid => [uid, game.getMon(uid).id]))};
        }
        if (!runtime.Underground.unlocked()) throw Error('尚未解锁地下通道和精英挑战。');
        const name = id => simulationName(runtime, names, id);
        const participated = runtime.Underground.today().used;
        const targets = [...zones.ZONES, ...zones.ROAM_ZONES]
            .flatMap(zone => {
                if (zone.mega || (!zone.chromaOf && !zones.eliteOpen(zone))) return [];
                const foe = zones.eliteFoe(zone);
                const next = zone.chromaOf ? 0 : zones.eliteNext(zone.id);
                const chroma = next ? 0 : zones.chromaStage?.(zone.id, foe);
                // The game shares a picker between the unlocked shiny fight and the tier V replay.
                const canReplay = !next && !zone.chromaOf && !!zones.eliteReplay?.(zone.id, 5);
                if (!next && (chroma !== 1 && chroma !== 2 || (target?.id === zone.id && target.replay))) {
                    if (!canReplay) return [];
                    return [{id: zone.id, foe, tier: 5, chroma: 0, replay: true, label: name(foe) + ' #' + foe + ' · 第 5 阶重打'}];
                }
                const label = chroma === 2 ? '异色团体战' : chroma === 1 ? '异色试炼' : '第 ' + next + ' 阶';
                return [{id: zone.id, foe, tier: next || 6, chroma, canReplay, linked: !!zone.chromaOf, label: name(foe) + ' #' + foe + ' · ' + label}];
            });
        const raid = runtime.MegaRaid;
        let raidHint = '';
        if (raid?.today() && raid.unlocked()) {
            if (weekly && weekly.week === raid.weekKey() && raid.BOSSES.includes(weekly.boss)) {
                // Serve the official daily record to the isolated game module without contacting the server.
                runtime.DayFile = {on: () => true};
                runtime.Cloud = {megaRaid: {week: async () => ({data: weekly})}};
                try { await raid.loadWeek(); }
                finally { delete runtime.Cloud; delete runtime.DayFile; }
            }
            const boss = raid.boss();
            if (!boss) raidHint = '请打开游戏的传说超级团体战，等今日首领加载后再读取。';
            else if (!raid.ready(boss)) raidHint = '传说超级团体战需要先拥有' + name(raid.zone(boss).base) + '。';
            else if (raid.open(boss)) {
                const tier = raid.nextStep(boss);
                const stage = tier === 7 ? '普通捕获' : tier === 6 ? '异色捕获' : '精英 ' + ['I', 'II', 'III', 'IV', 'V'][tier - 1];
                targets.unshift({id: boss, foe: boss, tier, megaRaid: true, chroma: tier === 6 ? 2 : 0,
                    label: '传说超级团体战 · ' + name(boss) + ' · ' + stage});
            } else raidHint = '今日传说超级团体战已完成。';
        }
        if (!target) return {targets, raidHint};
        if (target.megaRaid && raidHint) throw Error(raidHint);
        const current = targets.find(row => row.id === target.id);
        if (!current || (target.replay != null && target.replay !== !!current.replay) || (target.foe != null && current.foe !== target.foe) || current.tier !== target.tier ||
            (target.chroma != null && current.chroma !== target.chroma)) {
            throw Error('开放时段、形态或进度已变化，请重新读取挑战。');
        }
        const {id, foe, tier, chroma} = current;
        // The UI opens both shiny stages with tier 6; combat uses rank 5 and distinct shiny rules.
        const mcap = current.megaRaid && tier === 7;
        const rankTier = mcap ? 1 : chroma ? 5 : tier;
        const enemy = {id: foe, level: config.MAX_LEVEL, boss: true, rank: rankTier, elite: rankTier, shiny: !!chroma};
        const zone = current.megaRaid ? raid.zone(id) : zones.get(id);
        const canBorrow = zone && !zone.wb && !current.replay;
        const loans = loanRoster(runtime, canBorrow ? friends : null, names, now, {id, region: zone?.region});
        if (!canBorrow) loans.info = null;
        const usable = save.mons.concat(loans.mons);
        const borrowed = new Set(loans.mons.map(mon => mon.uid));
        const effectiveRanks = new Map();
        const preview = {...save, adv: {...save.adv, zone: {id, foe, elite: rankTier, chroma, mcap, level: enemy.level}, league: null, event: null}};
        const candidates = game.sandbox(preview, () => usable
            .filter(mon => mon.level === 100 && mon.shiny && mon.uid && game.DEX[mon.id] && !game.can(mon, 'zone', id))
            .map(mon => {
                const rank = game.rankOf(mon);
                const effective = game.fightRank(mon);
                effectiveRanks.set(mon.uid, effective);
                // counterParts marks both sides as foes, bypassing fightRank. Carry
                // the native fractional multiplier into this scoring copy only.
                const unit = effective === rank ? mon : {...mon, rank: 0,
                    statMult: (mon.statMult || 1) * config.UNDERGROUND.RANK_STAT ** effective};
                return {uid: mon.uid, legend: game.isLegend(mon.id), ...adventure.counterParts(unit, enemy)};
            }));
        if (!candidates.length) throw Error('没有可参战的 100 级闪光宝可梦。请检查等级、闪光状态和队伍占用。');
        const score = row => row.value + row.dot + row.para;
        candidates.sort((left, right) => score(right) - score(left));
        const size = config.TEAM_SIZE;
        const ranked = candidates.map(row => row.uid);
        const teams = new Map();
        const eligible = new Set(ranked);
        function eliteOrder(order) {
            const first = order.find(uid => borrowed.has(uid));
            return game.eliteTeam(order.filter(uid => !borrowed.has(uid) || uid === first));
        }
        function addTeam(order) {
            const team = eliteOrder([...new Set(order)].filter(uid => eligible.has(uid))).slice(0, size);
            if (team.length) teams.set(JSON.stringify(team), team);
        }
        const planned = selected ?? game.zoneTeam(id);
        const comparable = planned.length > 0 && planned.length <= size &&
            planned.every(uid => eligible.has(uid)) && eliteOrder(planned).length === planned.length;
        // Replace excluded members before testing. Never report a patched team as the original.
        addTeam([...(planned.length ? planned : save.team), ...ranked]);
        if (comparable) addTeam(planned);
        const counters = adventure.counterTeam(candidates, size, config.ELITE.LEGENDS);
        addTeam([...counters, ...ranked]);
        addTeam(ranked);
        if (borrowed.size) {
            const own = ranked.filter(uid => !borrowed.has(uid));
            if (own.length) addTeam(own);
            for (const uid of ranked) if (borrowed.has(uid)) addTeam([uid, ...own]);
        }
        const pool = eliteOrder(ranked).slice(0, size * 3);
        for (const uid of pool) {
            addTeam([uid, ...ranked]);
            addTeam([uid, ...counters, ...ranked]);
        }
        // Test alternatives that compete for the same restricted slot.
        const tips = current.megaRaid ? raid.tips(id) : zones.eliteTips(id, foe);
        const suggested = candidates.filter(row => tips.includes(game.getMon(row.uid).id));
        addTeam([...suggested.map(row => row.uid), ...ranked]);
        for (const {uid} of candidates.filter(row => row.legend).slice(0, 6)) addTeam([uid, ...ranked]);
        // Use the strongest available individual per Mega form, even outside the top six.
        const megas = new Map();
        for (const {uid} of candidates) {
            const mon = game.getMon(uid);
            if (!game.isMegaMon(mon) || megas.has(mon.id)) continue;
            megas.set(mon.id, uid);
            addTeam([uid, ...ranked]);
        }
        const trialState = structuredClone(save);
        trialState.mons.push(...structuredClone(loans.mons));
        trialState.road = null;
        trialState.eventTeams['zone:' + id] = [...teams.values().next().value];
        // A guest keeps the lender's shiny bonus. Leaving it in S.mons would make
        // isMine() use our Pokédex instead. Give each trial a fresh guest copy.
        let trialLoans;
        if (borrowed.size && !runtime.previewFight) {
            const originalGuest = runtime.FriendLend.mon;
            runtime.FriendLend.mon = uid => trialLoans?.get(uid) ?? originalGuest(uid);
        }
        if (!runtime.previewFight) game.sandbox(trialState, () => {
            if (!adventure.startZone(id, tier)) throw Error('当前无法进入该精英挑战，请重新读取。');
        });
        const roster = new Map(trialState.mons.map(mon => [mon.uid, mon]));
        let enemyStats;
        function fight(team, seed) {
            if (runtime.previewFight) return runtime.previewFight(team.map(uid => roster.get(uid)), seed, current);
            const state = structuredClone({
                ...trialState, mons: team.filter(uid => !borrowed.has(uid)).map(uid => roster.get(uid)), team, road: [...team],
                eventTeams: {['zone:' + id]: [...team]},
            });
            if (borrowed.size) trialLoans = new Map(team.filter(uid => borrowed.has(uid)).map(uid => [uid, structuredClone(roster.get(uid))]));
            return game.sandbox(state, () => {
                // startZone heals only the initial lineup. Reset each alternative too.
                game.healTeam();
                game.setDice(game.awayDice('elite-preview|' + seed));
                try {
                    let boss;
                    let maxHp;
                    for (let step = 1; step <= 600; step++) {
                        const events = adventure.step();
                        if (!boss && state.adv.battle) {
                            boss = state.adv.battle.enemies[0];
                            maxHp = boss.hp;
                            enemyStats ??= {...game.statsOf(boss), hp: maxHp};
                        }
                        if (events.some(event => event.type === 'eliteWin' ||
                            ((mcap || chroma === 2) && event.type === 'victory' && boss?.id === foe))) return {win: true, remaining: 0, step};
                        if (boss && !state.adv.battle) return {win: false, remaining: game.curHp(boss) / maxHp, step};
                    }
                    throw Error('战斗未能正常结束，无法比较阵容。');
                } finally {
                    game.setDice(null);
                }
            });
        }
        function evaluate(team, trials, firstSeed) {
            let wins = 0, remaining = 0, steps = 0;
            for (let i = 0; i < trials; i++) {
                const result = fight(team, firstSeed + i);
                if (result.win) wins++;
                remaining += result.remaining;
                steps += result.step;
            }
            return {team, wins, trials, remaining: remaining / trials, steps: steps / trials};
        }
        const rounds = depth === 500 || depth === 40 ? depth : 80;
        const fast = rounds === 40, deep = rounds === 500;
        const compare = (left, right) => right.wins - left.wins || left.remaining - right.remaining || left.steps - right.steps;
        // Keep the local fallback interruptible even during a long final comparison.
        async function sample(team, count, seed, label, start = null) {
            let wins = start?.wins || 0, remaining = (start?.remaining || 0) * (start?.trials || 0);
            let steps = (start?.steps || 0) * (start?.trials || 0), last = 0;
            const batch = runtime.checkpoint ? 4 : 12;
            for (let i = start?.trials || 0; i < count; i += batch) {
                if (runtime.checkpoint) await runtime.checkpoint();
                if (Date.now() - last > 300) {
                    report({progress: label + ' · ' + i + '/' + count + ' 场'});
                    last = Date.now();
                }
                const chunk = evaluate(team, Math.min(count - i, batch), seed + i);
                wins += chunk.wins;
                remaining += chunk.remaining * chunk.trials;
                steps += chunk.steps * chunk.trials;
            }
            return {team, wins, trials: count, remaining: remaining / count, steps: steps / count};
        }
        const tested = [];
        const screen = async () => {
            for (const team of [...teams.values()].slice(tested.length)) {
                if (runtime.checkpoint) await runtime.checkpoint();
                tested.push(evaluate(team, fast ? 3 : deep ? 7 : 4, 0));
                if (tested.length % 5 === 0) report({progress: `已初筛 ${tested.length} 套阵容及顺序…`});
            }
        };
        await screen();
        for (const {team} of [...tested].sort(compare).slice(0, 3)) {
            for (let i = 1; i < team.length; i++) addTeam([...team.slice(i), ...team.slice(0, i)]);
            addTeam([...team].reverse());
        }
        await screen();
        // Keep the original search winner as a control for the expanded search.
        report({progress: '正在复试基础阵容…'});
        const controls = [];
        for (const {team} of [...tested].sort(compare).slice(0, 5)) {
            if (runtime.checkpoint) await runtime.checkpoint();
            controls.push(await sample(team, fast ? 12 : deep ? 36 : 30, 100, '正在复试基础阵容'));
        }
        const baseline = controls.sort(compare)[0];
        const specialists = [];
        for (const key of ['dot', 'para', 'value']) {
            const order = candidates.filter(row => row[key] > 0).sort((a, b) => b[key] - a[key]).map(row => row.uid);
            const leads = game.eliteTeam(order).slice(0, 3);
            specialists.push(...leads);
            if (leads.length) addTeam([...leads, ...ranked]);
        }
        const lead = baseline.team;
        for (let i = 0; i < lead.length; i++) {
            for (let j = i + 1; j < lead.length; j++) {
                const order = [...lead];
                [order[i], order[j]] = [order[j], order[i]];
                addTeam(order);
            }
        }
        const isMega = uid => game.isMegaMon(roster.get(uid));
        function swapMega(team, form, uid) {
            const base = runtime.FORMS.baseOf(form);
            const slot = team.findIndex(key => roster.get(key).id === base);
            if (slot < 0 || team.includes(uid)) return;
            const order = [...team];
            const other = order.findIndex(isMega);
            order[slot] = uid;
            if (other >= 0) {
                const rest = order.filter((_, index) => index !== other);
                const replacement = eliteOrder([...rest, ...ranked])[rest.length];
                if (!replacement || replacement === team[slot]) return;
                order[other] = replacement;
            }
            if (eliteOrder(order).length === team.length) return order;
        }
        for (const [form, uid] of megas) {
            const order = swapMega(lead, form, uid);
            if (order) addTeam(order);
        }
        const bench = new Set([...specialists, ...suggested.map(row => row.uid), ...pool]);
        const limit = teams.size + 24;
        for (const uid of bench) {
            if (lead.includes(uid)) continue;
            for (let i = lead.length - 1; i >= 0 && teams.size < limit; i--) {
                const order = [...lead];
                order[i] = uid;
                if (eliteOrder(order).length === lead.length) addTeam([...order, ...ranked]);
            }
            if (teams.size >= limit) break;
        }
        await screen();
        const shortlist = tested.sort(compare).slice(0, 10);
        const megaTeams = tested.filter(row => row.team.some(isMega)).slice(0, 3);
        for (const row of megaTeams) if (!shortlist.includes(row)) shortlist.push(row);
        const retests = [];
        for (const [index, {team}] of shortlist.entries()) {
            if (runtime.checkpoint) await runtime.checkpoint();
            report({progress: `正在复试第 ${index + 1}/${shortlist.length} 队…`});
            retests.push(await sample(team, fast ? 10 : deep ? 40 : 20, 140, '正在复试第 ' + (index + 1) + '/' + shortlist.length + ' 队'));
        }
        const finalists = retests.sort(compare).filter(row => row.team !== lead).slice(0, 2);
        finalists.unshift(baseline);
        if (megaTeams.length && !finalists.some(row => row.team.some(isMega))) finalists.push(megaTeams[0]);
        const results = [];
        for (const [index, {team}] of finalists.entries()) {
            if (runtime.checkpoint) await runtime.checkpoint();
            report({progress: `正在决选第 ${index + 1}/${finalists.length} 队…`});
            results.push(describe(await sample(team, fast ? 40 : deep ? 150 : 100, 200, '正在决选第 ' + (index + 1) + '/' + finalists.length + ' 队')));
        }
        function describe(result) {
            const team = result.team;
            result.uids = [...team];
            result.team = team.map(uid => {
                const mon = roster.get(uid);
                const rank = game.rankOf(mon);
                const effective = effectiveRanks.get(uid);
                const rankLabel = effective === rank ? (rank ? ' · ' + rank + '阶' : '') :
                    ` · ${rank}阶（实战${+effective.toFixed(2)}阶）`;
                const nickname = mon.nickname ? `（${mon.nickname}）` : '';
                const participation = mon.lent ? ' · 借自 ' + mon.lent.name + '（今日可借 1 次）' : participated[uid] ? ' · 今日已参加地下通道' : '';
                return `${name(mon.id)}${nickname}${mon.shiny ? ' ✦' : ''} Lv.${mon.level}${rankLabel}${participation}`;
            });
            return result;
        }
        const best = results.sort(compare)[0];
        // Use fresh rolls for the displayed estimate to avoid selection bias.
        const sameOrder = team => team.length === planned.length && team.every((uid, i) => uid === planned[i]);
        let check = await sample(best.uids, rounds, 400, '验证推荐阵容');
        let previous;
        if (comparable) {
            let before = sameOrder(best.uids) ? check : await sample(planned, rounds, 400, '同条件对比原队');
            if (before !== check && Math.abs(before.wins - check.wins) * 20 <= rounds) {
                // Extra trials use identical new seeds for both orders. Do not count old rolls twice.
                const count = deep ? 700 : rounds * 2;
                check = await sample(best.uids, count, 400, '差距较小，加测推荐阵容', check);
                before = await sample(planned, count, 400, '差距较小，加测原阵容', before);
            }
            previous = {wins: before.wins, trials: before.trials};
        }
        Object.assign(best, {wins: check.wins, trials: check.trials, remaining: check.remaining, steps: check.steps});
        const numbers = Object.fromEntries(usable.map(mon => [mon.uid, game.DEX[mon.id]?.num ?? mon.id]));
        const alternatives = [];
        for (const [form, uid] of megas) {
            const order = swapMega(best.uids, form, uid);
            if (!order) continue;
            const alt = describe(await sample(order, check.trials, 400, '正在对比' + name(form)));
            alt.form = name(form);
            alternatives.push(alt);
        }
        const forms = {};
        for (const row of [best, ...alternatives]) {
            for (const uid of row.uids) forms[uid] = roster.get(uid).id;
        }
        // Some builds unlock raids at rank V without a prior shiny trial win.
        const directRaid = chroma === 2 && !current.linked && !zones.cxOf?.(id, foe)?.won && zones.eliteBest(id) >= 5;
        const {hp, atk, def, spa, spd, spe} = enemyStats ?? runtime.enemyStats();
        return {id, depth: rounds, planned: [...planned], recordTrainer: (save.trainer?.since || 0) + ':' + (save.trainer?.id || ''),
            bossStats: {hp, atk, def, spa, spd, spe}, tier, best, alternatives, previous, chroma, foe, replay: !!current.replay, loans: loans.info, megaRaid: !!current.megaRaid,
            catchRate: current.megaRaid && (mcap || chroma === 2) ? config.ELITE.CHROMA.CATCH : null,
            capture: !!mcap || chroma === 2, linked: current.linked, directRaid, hadTeam: !!planned.length, forms, available: candidates.length,
            megaCount: megas.size, numbers, tested: tested.length, label: current.label};
    }

    function applyEliteTeam(picker, {best, numbers, forms, loans, daily, loanLimit, ownCount, local, ownOnly}) {
        const save = JSON.parse(localStorage.getItem(SAVE_KEY));
        const members = save?.fmt === 2 ? save.mz?.m : save?.mons;
        const verified = new Set();
        for (const entry of members || []) {
            const packed = Array.isArray(entry);
            const meta = packed ? entry[7] : entry;
            const uid = meta?.uid ?? entry[0];
            if (meta?.shiny && (meta.level ?? entry[2]) === 100 && (meta.id ?? entry[1]) === forms[uid]) verified.add(uid);
        }
        const borrowed = best.uids.filter(friendUID);
        if (!best.uids.length || best.uids.length > 6 || new Set(best.uids).size !== best.uids.length ||
            (local && !daily && (!Number.isFinite(best.remaining) || ![40, 80, 160, 500, 700].includes(best.trials) ||
                !Number.isInteger(best.wins) || best.wins < 0 || best.wins > best.trials)))
            throw Error('模拟结果不完整，已保留原阵容。');
        if (local && borrowed.length && (!loans?.loaded || lastRefreshFailed))
            throw Error('好友资格尚未确认，已保留原阵容。请刷新好友名单再试。');
        if (borrowed.length > (daily ? loanLimit : 1) || new Set(borrowed).size !== borrowed.length ||
            (daily && best.uids.length - borrowed.length !== ownCount)) throw Error('队伍借用数量不符，请重新模拟。');
        if (!ownOnly && !loans?.loaded && picker.querySelector('#evt-team .slot.filled[data-uid^="f:"]'))
            throw Error('尚未读取好友名单，保留原阵容。请在游戏好友页刷新。');
        const {year, month, day} = parisDateParts(undergroundNow());
        for (const uid of borrowed) {
            const offer = loans?.rows.find(row => row.uid === uid);
            if (!offer || offer.id !== forms[uid] || offer.reason || !sameLoan(save, offer, [year, month, day].join('-')))
                throw Error('好友借用资格已变化，请重新模拟。');
            verified.add(uid);
        }
        if (!best.uids.every(uid => verified.has(uid))) throw Error('成员等级、闪光状态或形态已变化，请重新模拟。');
        setPickerTeam(picker, best.uids, numbers, {verifyGuests: ownOnly});
        const slots = picker.querySelectorAll('#evt-team .slot.filled[data-uid]');
        if (slots.length !== best.uids.length || best.uids.some((uid, i) => slots[i].dataset.uid !== uid))
            throw Error('上阵后队员或顺序与推荐不符，请检查当前队伍。');
    }

    function setPickerTeam(picker, desired, numbers, {allowEmpty = false, verifyGuests = false} = {}) {
        const search = picker.querySelector('#evt-search');
        const grid = picker.querySelector('#evt-pc');
        const slots = () => [...picker.querySelectorAll('#evt-team .slot.filled[data-uid]')];
        const lineup = () => slots().map(slot => slot.dataset.uid);
        const original = lineup();
        if (!search || !grid || (!desired.length && !allowEmpty) || !picker.matches('#evt-pick.open')) throw Error('请重新打开配队页。');
        const shiny = picker.querySelector('#evt-shiny.on');
        if (picker.querySelector('#evt-active [data-clear]:not([data-clear="q"]):not([data-clear="shiny"]):not([data-clear="all"])')) {
            throw Error('请先清除仓库筛选，再点一键上阵。');
        }
        const query = search.value;
        const scroll = grid.scrollTop;
        const lend = picker.querySelector('#evt-lend');
        const initialTab = lend && !lend.hidden ? 'lend' : 'pc';
        function tab(key) {
            if (!lend || (key === 'lend') === !lend.hidden) return;
            picker.querySelector('#evt-seg [data-tab="' + key + '"]')?.click();
        }
        function filter(value) {
            search.value = value;
            grid.scrollTop = 0;
            search.dispatchEvent(new Event('input', {bubbles: true}));
        }
        function find(uid) {
            if (friendUID(uid)) {
                if (!lend) return;
                tab('lend');
                filter('');
                return [...lend.querySelectorAll('.pc-cell[data-uid]:not(.evt-lock):not(.ug-out)')].find(cell => cell.dataset.uid === uid);
            }
            tab('pc');
            filter(String(numbers[uid]));
            return [...grid.querySelectorAll('.pc-cell[data-uid]:not(.evt-lock):not(.ug-out)')].find(cell => cell.dataset.uid === uid);
        }
        function tap(node) {
            if (!node?.isConnected || !picker.classList.contains('open')) throw Error('成员已变化，请重新模拟。');
            const options = {bubbles: true, pointerId: 790, pointerType: 'mouse', button: 0};
            node.dispatchEvent(new PointerEvent('pointerdown', options));
            node.dispatchEvent(new PointerEvent('pointerup', options));
        }
        function setTeam(ids) {
            const before = lineup();
            let keep = 0;
            while (keep < ids.length && before[keep] === ids[keep]) keep++;
            for (let index = before.length - 1; index >= keep; index--) {
                tap(slots()[index]);
                if (slots().length !== index) throw Error('移除成员失败。');
            }
            for (let index = keep; index < ids.length; index++) {
                tap(find(ids[index]));
                if (lineup()[index] !== ids[index]) throw Error('成员不可用。');
            }
        }
        try {
            // Temporarily show the entire PC so a rollback can also find non-shiny members.
            shiny?.click();
            // The game virtualizes the PC. Search by Pokédex number and verify each individual UID.
            if (original.some(uid => friendUID(uid) ? verifyGuests && !lend : !numbers[uid]) || desired.some(uid => !original.includes(uid) && !find(uid))) {
                throw Error('仓库成员已变化，请清除筛选后重新模拟。');
            }
            // v0.6.35 drops overflow teamAway entries permanently, even if the lineup is restored.
            const away = picker.querySelectorAll('#evt-team .slot.evt-gone').length;
            const lost = away && desired.length + away - picker.querySelectorAll('#evt-team .slot[data-slot]').length;
            if (lost > 0 && !window.confirm('换队会占用 ' + lost + ' 个灰色位置，对应的宝可梦将无法自动归队。即使点“还原”也无法恢复这些占位。继续换队吗？'))
                throw Error('已取消换队，保留原阵容和灰色占位。');
            try { setTeam(desired); }
            catch {
                try { setTeam(original); }
                catch { throw Error('换队未完成，请核对当前队员。'); }
                throw Error(lost > 0 ? '已恢复可用队员，请检查灰色占位。' : '换队失败，已恢复原阵容。');
            }
        } finally {
            tab(initialTab);
            if (shiny && !picker.querySelector('#evt-shiny.on')) picker.querySelector('#evt-shiny')?.click();
            filter(query);
            grid.scrollTop = scroll;
        }
    }

    const ELITE_PICKER_BUILDS = new Set(['5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);

    let elitePreview, openElitePicker, openTeamShelf;
    // Per-tab only. Never reuse a lineup for a different trainer, build, mode, team or guest pool.
    const eliteResults = new Map();
    const eliteResultAge = 5 * 60000;
    function eliteInputs(save, now, loanKey) {
        const roster = save.fmt === 2 ? save.mz?.m : save.mons;
        const under = save.under;
        return JSON.stringify([gameBuild().build, Math.floor(now / 3600000), currentMegaRaid(now), loanKey,
            save.trainer, save.autoSwitch, save.team, save.elite, save.dex, save.adv?.badges, save.adv?.unlocked,
            save.link, save.travel, save.pension?.mons, save.items?.auroraticket, save.gear, save.buddy?.uid,
            under?.day, under?.used, under?.slots?.map(slot => slot?.mons || slot?.team), save.mz?.r,
            roster?.map(row => {
                const packed = Array.isArray(row);
                const mon = packed ? row[7] || {} : row;
                if (!mon) return null;
                return [mon.uid ?? row[0], mon.id ?? row[1], mon.level ?? row[2], mon.reg ?? row[4], mon.home,
                    mon.rank, mon.shiny, mon.taste, mon.statMult, mon.nickname, mon.move, mon.skill, mon.sb, mon.lent,
                    mon.ban, mon.learn, mon.src, mon.underTeam];
            })]);
    }
    function mountElitePicker() {
        let dispose;
        document.addEventListener('click', event => {
            const trigger = event.target.closest?.('[data-lz-team][data-lz-tier], [data-mr-team][data-mr-tier], [data-raid-edit], [data-raid-lend], [data-raid-go]');
            if (!trigger || trigger.disabled) return;
            const megaRaid = trigger.hasAttribute('data-mr-team');
            if (megaRaid && !LEGEND_MEGA_BUILDS.has(gameBuild().build)) return;
            const daily = !megaRaid && !trigger.hasAttribute('data-lz-team');
            const tier = megaRaid ? Number(trigger.dataset.mrTier) : daily ? 0 : trigger.hasAttribute('data-lz-chroma') ? 6 : Number(trigger.dataset.lzTier);
            if (!daily && !(megaRaid && tier === 7) && ![1, 2, 3, 4, 5, 6].includes(tier)) return;
            if (document.querySelector('#evt-pick.open')) return;
            setTimeout(() => {
                const picker = document.querySelector('#evt-pick.open');
                const foot = picker?.querySelector('#evt-foot');
                if (!foot || !picker.querySelector('#evt-team') || !ELITE_PICKER_BUILDS.has(gameBuild().build)) return;
                const id = daily ? Number(picker.querySelector('#evt-pick-head .evt-leg img[data-id]')?.dataset.id)
                    : Number(megaRaid ? trigger.dataset.mrTeam : trigger.dataset.lzTeam);
                if (!id) return;
                dispose?.();
                const bar = element('div', undefined, 'evt-foot pc-elite-tools');
                bar.style.flex = 'none';
                foot.before(bar);
                const region = daily ? trigger.dataset.raidEdit || trigger.dataset.raidLend || trigger.dataset.raidGo : undefined;
                let replay = false, dual = false;
                if (!daily && !megaRaid && tier >= 5 && ![64901, 64902, 64903, 64904].includes(id)) {
                    try {
                        const state = JSON.parse(localStorage.getItem(SAVE_KEY))?.elite?.[id];
                        const complete = ((state?.r || state)?.t || 0) >= 5;
                        dual = tier === 6 && complete;
                        replay = tier === 5 && complete;
                    } catch { /* The simulation will report an unreadable save. */ }
                }
                openElitePicker = {id, tier, picker, daily, megaRaid, region, dual, replay};
                const cancel = mountEliteSimulation(bar, openElitePicker);
                const frame = bar.closest('.evt-pick');
                function revealPickerTools() {
                    if (!frame || !bar.isConnected || !picker.classList.contains('open')) return;
                    const edge = frame.getBoundingClientRect();
                    const tools = bar.getBoundingClientRect();
                    const clipped = Math.min(edge.bottom, window.innerHeight) - tools.bottom - 8;
                    if (clipped < -1 && tools.top >= edge.top) frame.scrollTop -= clipped;
                }
                const sizeWatcher = frame && typeof ResizeObserver === 'function' ?
                    new ResizeObserver(revealPickerTools) : null;
                sizeWatcher?.observe(bar);
                if (sizeWatcher) sizeWatcher.observe(frame);
                requestAnimationFrame(revealPickerTools);
                window.dispatchEvent(new Event('pc-elite-layout'));
                const observer = new MutationObserver(() => {
                    if (!picker.classList.contains('open')) dispose?.();
                });
                observer.observe(picker, {attributes: true, attributeFilter: ['class']});
                dispose = () => {
                    observer.disconnect();
                    cancel();
                    openElitePicker = null;
                    sizeWatcher?.disconnect();
                    bar.remove();
                    window.dispatchEvent(new Event('pc-elite-layout'));
                    dispose = null;
                };
            }, 0);
        }, true);
    }

    function mountEliteSimulation(view, inline = null) {
        const loanBox = element('div');
        loanBox.style.cssText = 'flex:1 0 100%;max-height:10em;overflow:auto';
        const read = element('button', '读取精英挑战');
        const select = element('select');
        select.setAttribute('aria-label', '神兽与精英难度');
        const run = element('button', '模拟配队');
        const output = element('div', undefined, 'output');
        output.setAttribute('role', 'status');
        read.type = run.type = 'button';
        select.hidden = run.hidden = true;
        const apply = element('button', '一键配队', 'btn small gold');
        apply.type = 'button';
        apply.hidden = !inline;
        const variants = element('select');
        variants.hidden = true;
        variants.style.maxWidth = '100%';
        variants.setAttribute('aria-label', '推荐队伍与 Mega 换位对比');
        const depth = element('select');
        depth.setAttribute('aria-label', '配队验证场次');
        depth.style.cssText = 'min-width:0;width:auto;max-width:100%;border:1px solid #476b66;border-radius:8px;padding:5px 7px;color:#e1fff3;background:#1b3032;font:13px/1.4 system-ui;min-height:32px';
        for (const [n, label] of [[40, '快速'], [80, '标准'], [500, '深度']])
            depth.append(new Option(label + ' · ' + n + ' 场', String(n)));
        depth.value = '80';
        try {
            const pref = localStorage.getItem('pokecatch-plugin.elite-depth');
            if (['40', '80', '500'].includes(pref)) depth.value = pref;
        } catch { /* Use the standard sample when storage is disabled. */ }
        const rate = row => '胜率 ' + +(100 * row.wins / row.trials).toFixed(2) + '%（' + row.wins + '/' + row.trials + ' 胜）';
        const result = element('div');
        result.style.cssText = 'flex:1 0 100%;min-width:0;line-height:1.4;overflow-wrap:anywhere';
        result.hidden = true;
        function battleName(data) {
            if (data.daily) return '每日异色团体战';
            if (data.megaRaid) return '传说超级团体战 · ' + (data.tier === 7 ? '普通捕获' :
                data.tier === 6 ? '异色捕获' : '精英 ' + data.tier + ' 阶');
            if (data.chroma) return data.chroma === 1 ? '异色试炼' : '异色团体战';
            return '精英挑战 ' + data.tier + ' 阶' + (data.replay ? '重打' : '');
        }
        // All text is created as DOM text, including names supplied by the game or friends.
        function styled(tag, label, style) {
            const node = element(tag, label);
            node.style.cssText = style;
            return node;
        }
        const card = 'background:#1b3032;border-radius:10px;color:#edf9f6;padding:9px 10px;font:13px/1.45 system-ui,sans-serif;min-width:0';
        const flex = 'display:flex;align-items:center;gap:6px;flex-wrap:wrap';
        const buttonStyle = 'padding:6px 10px;border:1px solid #476b66;color:#caffea;background:#1b3032;border-radius:8px;min-height:34px;font:600 13px/1.35 system-ui,sans-serif;cursor:pointer';
        const percent = row => +(100 * row.wins / row.trials).toFixed(2);
        const mini = text => styled('div', text, 'font-size:12px;color:#bdcecb');
        function expand(title, ...contents) {
            const section = element('details');
            section.append(styled('summary', title, 'cursor:pointer;color:inherit;line-height:2.35;font-size:13px'), ...contents);
            return section;
        }
        let refreshStats = null;
        function displayRate(data) {
            try { localStorage.setItem('pokecatch-plugin.last-battle', battleName(data)); } catch { /* Storage is optional. */ }
            refreshStats = null;
            if (data.daily) { result.hidden = true; return; }
            const current = data.best, boss = data.bossStats;
            const title = styled('strong', battleName(data) + ' · HP ' + boss.hp.toLocaleString('zh-CN') + ' · 速度 ' + boss.spe, 'font-size:13px');
            const box = styled('div', undefined, card);
            const scores = styled('div', undefined, 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:5px');
            function score(label) {
                const column = element('div');
                const value = styled('strong', '', 'font-size:21px;color:#92ecc6;display:block');
                const note = mini('');
                const heading = mini(label + ' ');
                column.append(heading, value, note);
                scores.append(column);
                return {heading, value, note};
            }
            const sim = score((data.capture ? '击败首领胜率' : '模拟胜率') + ' · ' + current.trials + ' 场');
            sim.value.textContent = percent(current) + '%';
            sim.note.textContent = current.wins + ' 胜 ' + (current.trials - current.wins) + ' 负';
            const actual = score('同队实战胜率');
            actual.value.style.color = '#eef8f7';
            const historyText = mini('');
            const history = expand('战绩 · ' + battleName(data), historyText);
            refreshStats = () => {
                const row = typeof battleRecord === 'function' && battleRecord(data, current);
                actual.heading.textContent = row?.source === 'game' ? '同成员合计 ' : '同顺序实战胜率 ';
                actual.value.textContent = row?.total ? +(100 * row.wins / row.total).toFixed(2) + '%' : '—';
                actual.note.textContent = row?.total ? row.wins + ' 胜 / ' + row.total + ' 场' : '暂无同队记录';
                historyText.textContent = row?.total ? [row.wins + ' 胜 ' + (row.total - row.wins) + ' 负',
                    row.bestMs > 0 ? '最快 ' + +(row.bestMs / 1000).toFixed(2) + ' 秒' : '',
                    row.lastAt ? '最近 ' + new Date(row.lastAt).toLocaleString('zh-CN') : '',
                    row.note, row.combined && '游戏同成员合计 ' + row.combined.wins + ' 胜 / ' + row.combined.total + ' 场（包含不同站位）']
                    .filter(Boolean).join(' · ') : (row?.note || '当前模式与队员暂无可读取的本机战绩。');
            };
            history.addEventListener('toggle', () => { if (history.open) refreshStats?.(); });
            refreshStats();
            box.append(title, scores);
            if (data.capture || data.local) box.append(mini([data.local && '本机估算', data.capture && '不含捕获判定'].filter(Boolean).join(' · ')));
            if (data.catchRate != null) box.append(mini('每球捕获率 ' + +(100 * data.catchRate).toFixed(2) + '% · 无法预测第几球会成功'));
            if (data.previous) {
                const before = percent(data.previous), after = percent(current);
                const delta = +(after - before).toFixed(2);
                const change = delta === 0 ? '与原队持平' : (delta > 0 ? '比原队提高 ' : '比原队低 ') + Math.abs(delta) + ' 个百分点';
                const heading = styled('div', '模拟对比 · ' + change, 'margin-top:8px;color:' + (delta < 0 ? '#ffcb87' : '#92ecc6'));
                box.append(heading);
                for (const [label, n, color] of [['原队', before, '#91abba'], [current.form ? '换位队' : '推荐队', after, '#92ecc6']]) {
                    const line = styled('div', undefined, 'display:grid;grid-template-columns:42px minmax(30px,1fr) 54px;align-items:center;gap:6px;font-size:12px;margin-top:4px');
                    const track = styled('div', undefined, 'height:6px;border-radius:5px;overflow:hidden;background:#0e2125');
                    track.append(styled('div', undefined, 'height:100%;width:' + n + '%;background:' + color));
                    line.append(element('span', label), track, styled('span', n + '%', 'text-align:right'));
                    box.append(line);
                }
            } else if (data.hadTeam) box.append(mini('原阵容有不符合条件的成员，未参与对比。'));
            if (!current.wins) box.append(mini('首领平均剩余 ' + (current.remaining * 100).toFixed(1) + '% 血量'));
            const members = element('div');
            current.team.forEach((text, i) => members.append(mini((i + 1) + '. ' + text)));
            members.append(mini('初筛 ' + data.tested + ' 套，另用 ' + current.trials + ' 场验证胜率。可用 100 级闪光 ' + data.available + ' 只 · 已试 ' + data.megaCount + ' 种 Mega'));
            if (current.trials > data.depth) box.append(mini('初次复测差距不超过 5 个百分点，两队已分别加测 ' + (current.trials - data.depth) + ' 场。'));
            const bossStats = mini('攻击 ' + boss.atk + ' · 防御 ' + boss.def + ' · 特攻 ' + boss.spa + ' · 特防 ' + boss.spd);
            box.append(history, expand('出战顺序与借用来源', members), expand('首领能力', bossStats));
            result.replaceChildren(box);
            result.hidden = false;
        }
        function summary(data) {
            const row = data.best;
            const count = row.uids.filter(friendUID).length;
            const loanText = data.ownOnly ? (data.replay ? '重打仅限自有 · ' : '只用自有 · ') :
                !data.loans ? '' : !data.loans.loaded ? '好友名单未读取 · ' :
                '好友可用 ' + data.loans.rows.filter(r => !r.reason).length + ' 只 · 入选 ' + count + ' 只 · ';
            if (data.daily) return (data.local ? '本机估算 · ' : '') + data.label + ' · ' + loanText + row.team.join('、') + ' · 按首领克制推荐。';
            return loanText + data.label;
        }
        function setVariants(data) {
            if (data.daily) { variants.hidden = true; return; }
            variants.replaceChildren(new Option('推荐阵容', '0'),
                ...data.alternatives.map((row, i) => new Option(row.form + ' · ' + rate(row), String(i + 1))));
            variants.hidden = !data.alternatives.length;
        }
        variants.addEventListener('change', () => {
            if (!recommendation) return;
            resetForce();
            const data = recommendation.original;
            recommendation = {...recommendation, data: {...data, best: data.alternatives[+variants.value - 1] || data.best}};
            displayRate(recommendation.data);
            output.textContent = summary(recommendation.data);
            scrollView.scrollTop = output.scrollTop = 0;
        });
        const matches = (a, b) => a && b && a.id === b.id && a.tier === b.tier && a.region === b.region;
        function currentLoans(preview) {
            try {
                const save = JSON.parse(localStorage.getItem(SAVE_KEY));
                const now = undergroundNow();
                const loanKey = eliteLoanKey(save, now, preview.data.ownOnly ? null : loanSnapshot(save));
                return preview.loanKey === loanKey;
            } catch { return false; }
        }
        const fresh = preview => {
            if (!preview || Date.now() < preview.at || Date.now() - preview.at >= eliteResultAge || !currentLoans(preview)) return false;
            try {
                if (preview.inputs !== eliteInputs(JSON.parse(localStorage.getItem(SAVE_KEY)), undergroundNow(), preview.loanKey)) return false;
            } catch { return false; }
            if (preview.data.megaRaid) {
                if (currentMegaRaid(undergroundNow())?.boss !== preview.id) return false;
                try {
                    const state = JSON.parse(localStorage.getItem(SAVE_KEY))?.elite?.[preview.id];
                    if (!state?.mc?.caught && state?.got?.[1] !== 'capture') return preview.tier === 7;
                    const best = (state?.r ? state.r.t : state?.t) || 0;
                    return !state?.cx?.caught && preview.tier === best + 1;
                } catch { return false; }
            }
            if (preview.tier !== 6) {
                if ((!preview.data.local && !preview.data.replay) || preview.data.daily) return true;
                try {
                    const state = JSON.parse(localStorage.getItem(SAVE_KEY))?.elite?.[preview.id];
                    const best = (state?.r || state)?.t || 0;
                    return preview.data.replay ? best >= 5 && preview.tier === 5 : best + 1 === preview.tier;
                } catch { return false; }
            }
            try {
                const state = JSON.parse(localStorage.getItem(SAVE_KEY))?.elite?.[preview.id];
                const record = state?.cxf?.[preview.data.foe] ?? state?.cx;
                if (record?.caught) return false;
                if (preview.data.chroma === 1) return !record?.won;
                const tier = state?.r ? state.r.t : state?.t;
                return !!record?.won || preview.data.linked || (preview.data.directRaid && tier >= 5);
            } catch { return false; }
        };
        const base = inline && {id: inline.id, tier: inline.tier, daily: inline.daily, megaRaid: inline.megaRaid,
            region: inline.region, canReplay: !!inline.dual, replay: !!inline.replay};
        const runLabel = inline?.daily ? '推荐队伍' : '模拟配队';
        const modes = styled('div', undefined, 'display:flex;gap:3px;background:#0e1b1d;padding:3px;border-radius:9px');
        const shinyMode = element('button', '异色团体战');
        const replayMode = element('button', '精英五阶重打');
        modes.append(shinyMode, replayMode);
        const permission = styled('label', undefined, flex + ';cursor:pointer;font-size:13px;min-height:30px');
        const allow = styled('input', undefined, 'width:16px;height:16px;accent-color:#92ecc6;margin:0');
        allow.type = 'checkbox';
        allow.checked = true;
        permission.append(allow, '允许借用好友');
        const controls = styled('div', undefined, flex + ';justify-content:space-between;margin-bottom:4px');
        controls.append(modes, permission, depth);
        const hint = styled('div', undefined, 'font-size:12px;line-height:1.4;opacity:.9;margin-bottom:5px');
        const restore = element('button', '还原原队');
        for (const node of [shinyMode, replayMode, restore]) node.type = 'button';
        restore.style.cssText = buttonStyle;
        restore.hidden = true;
        const buttons = styled('div', undefined, flex + ';margin-bottom:4px');
        buttons.append(run, apply, restore);
        const force = styled('button', '仍用推荐队', buttonStyle);
        force.hidden = true;
        force.type = 'button';
        let confirmedTeam = null;
        function resetForce() {
            force.hidden = true;
            confirmedTeam = null;
        }
        const body = element('div');
        const scrollView = inline ? view : body;
        let recommendation, active, cached, undo;
        let targets = [], useReplay = false, checking = false;
        const currentBase = () => base || targets[select.selectedIndex];
        function targetNow() {
            const option = currentBase();
            if (!option) return;
            if (useReplay && option.canReplay) return {...option, replay: true, tier: 5, chroma: 0};
            return option;
        }
        const primary = item => item?.daily ? '自有 2 只，最多借 4 只，限 100 级闪光。' :
            battleName({...item, chroma: item.chroma || (item.tier === 6 ? 2 : 0)}) + ' · 仅选 100 级闪光。';
        function syncControls() {
            const item = targetNow();
            controls.hidden = hint.hidden = !item;
            if (!item) return;
            depth.hidden = !!item.daily;
            modes.hidden = !item.canReplay;
            modes.style.display = modes.hidden ? 'none' : 'flex';
            shinyMode.textContent = currentBase()?.chroma === 1 ? '异色试炼' : '异色团体战';
            for (const button of [shinyMode, replayMode]) {
                const on = (button === replayMode) === useReplay;
                button.style.cssText = buttonStyle + ';border:none;background:' + (on ? '#30534c' : 'transparent') + ';color:' + (on ? '#e1fff3' : '#a5beba');
                button.setAttribute('aria-pressed', String(on));
            }
            permission.hidden = !!item.replay;
            permission.style.display = item.replay ? 'none' : 'flex';
            restore.hidden = !undo || (undo.prior.some(friendUID) && (item.replay || !allow.checked));
            if (inline) { inline.tier = item.tier; inline.replay = !!item.replay; }
            hint.textContent = item.canReplay ? '仅切换配队模拟。上阵后请点游戏的「' +
                (useReplay ? '再次挑战 · 精英Ⅴ' : shinyMode.textContent) + '」。' :
                primary(item) + '不会自动开战。';
        }
        function lock(flag) {
            read.disabled = select.disabled = allow.disabled = replayMode.disabled = shinyMode.disabled = flag;
            force.disabled = depth.disabled = variants.disabled = restore.disabled = apply.disabled = flag;
        }
        function clearRecommendation() {
            resetForce();
            recommendation = elitePreview = refreshStats = null;
            result.hidden = variants.hidden = true;
            apply.hidden = !inline;
            result.replaceChildren();
            loanBox.replaceChildren();
            output.replaceChildren();
            syncControls();
            scrollView.scrollTop = 0;
        }
        for (const mode of [shinyMode, replayMode]) mode.addEventListener('click', () => {
            if (active || checking || !currentBase()?.canReplay || useReplay === (mode === replayMode)) return;
            useReplay = mode === replayMode;
            clearRecommendation();
        });
        allow.addEventListener('change', clearRecommendation);
        depth.addEventListener('change', () => {
            try { localStorage.setItem('pokecatch-plugin.elite-depth', depth.value); } catch {}
            clearRecommendation();
        });
        const statsChanged = () => refreshStats?.();
        window.addEventListener('pc-battle-record', statsChanged);
        function loadPreview(preview) {
            resetForce();
            recommendation = preview;
            if (preview.data.depth) depth.value = String(preview.data.depth);
            useReplay = !!(preview.data.replay && currentBase()?.canReplay);
            if (!preview.data.replay) allow.checked = !preview.data.ownOnly;
            syncControls();
            setVariants(preview.original);
            variants.selectedIndex = preview.original.alternatives.indexOf(preview.data.best) + 1;
            displayRate(preview.data);
            showLoans(loanBox, preview.data.loans);
            output.textContent = '已载入推荐阵容 · ' + summary(preview.data);
        }
        select.style.cssText = 'max-width:100%;width:100%';
        output.style.cssText = 'font-size:13px;line-height:1.4;overflow-wrap:anywhere;margin:4px 0;max-height:6em;overflow:auto';
        loanBox.style.cssText = 'font-size:13px;line-height:1.45;overflow-wrap:anywhere';
        body.append(output, variants, force, result, loanBox);
        if (inline) {
            view.style.cssText = 'display:flex;flex-direction:column;flex-wrap:nowrap;align-items:stretch;justify-content:flex-start;gap:0;flex:none;max-height:min(41vh,330px);max-height:min(41dvh,330px);overflow:auto;overscroll-behavior:contain;padding:5px 8px;min-width:0;background:#132427;color:#e6f5f1;font:13px/1.4 system-ui,sans-serif';
            body.style.cssText = 'min-height:0;flex:none';
            controls.style.flex = hint.style.flex = 'none';
            controls.style.order = '-2';
            hint.style.order = '-1';
            buttons.style.cssText += ';flex:none;position:sticky;top:0;background:#132427;z-index:1;padding:2px 0';
            run.hidden = false;
            run.style.cssText = buttonStyle;
            apply.style.cssText = buttonStyle + ';background:#92ecc6;color:#0d372e';
            run.textContent = runLabel;
            view.append(buttons, controls, hint, body);
            inline.loadPreview = loadPreview;
            inline.keepOriginal = (before, message) => {
                confirmedTeam = before;
                force.textContent = recommendation?.data.best.form ? '仍用换位队' : '仍用推荐队';
                force.hidden = false;
                inline.status(message);
            };
            inline.remember = (prior, after, numbers) => {
                if (sameTeam(prior, after)) return;
                undo = {prior, after, numbers};
                restore.hidden = prior.some(friendUID) && (targetNow()?.replay || !allow.checked);
                restore.textContent = prior.length ? '还原原队' : '还原空队';
            };
            inline.busy = () => !!(active || checking);
            inline.allowBorrow = () => !targetNow()?.replay && allow.checked;
            inline.canUndo = () => !!undo && !restore.hidden && !inline.busy();
            inline.undoTeam = () => restore.click();
            inline.undoMessage = () => output.textContent;
            const shelf = pcButton('阵容收藏', () => openTeamShelf?.());
            shelf.style.cssText = buttonStyle + ';font-size:12px;padding-inline:7px';
            body.append(shelf);
            inline.status = text => { output.textContent = text; scrollView.scrollTop = 0; };
        } else {
            const actions = styled('div', undefined, 'display:flex;flex-direction:column');
            controls.style.order = '-2';
            hint.style.order = '-1';
            actions.append(buttons, controls, hint);
            view.append(read, select, actions, body);
        }
        syncControls();
        if (inline && !inline.daily && matches(inline, elitePreview) && fresh(elitePreview)) loadPreview(elitePreview);
        function lineup(picker) {
            return [...picker.querySelectorAll('#evt-team .slot.filled[data-uid]')].map(node => node.dataset.uid);
        }
        function sameTeam(a, b) { return a.length === b.length && a.every((id, i) => id === b[i]); }
        restore.addEventListener('click', () => {
            if (active || checking || !undo || !inline || openElitePicker !== inline) return;
            resetForce();
            if (undo.prior.some(friendUID) && (targetNow()?.replay || !allow.checked)) return;
            if (!sameTeam(lineup(inline.picker), undo.after)) {
                output.textContent = '队伍已手动调整，已保留当前阵容。';
            } else {
                try {
                    setPickerTeam(inline.picker, undo.prior, undo.numbers, {allowEmpty: true});
                    output.textContent = '已还原上次一键配队前的阵容。';
                } catch (error) { output.textContent = error.message; return; }
            }
            restore.hidden = true;
            undo = null;
            scrollView.scrollTop = 0;
        });
        const compatible = (preview, open) => matches(preview, open) ||
            (open?.dual && preview.id === open.id && (preview.data.replay || preview.tier === 6) && !preview.data.megaRaid);
        function equip(preview, manually = false) {
            const current = openElitePicker;
            if (!currentLoans(preview)) {
                output.textContent = '好友名单或资格已变化，请再点一键配队。';
                return;
            }
            const shown = Number(current?.picker.querySelector('#evt-pick-head .evt-leg img[data-id]')?.dataset.id);
            if (!fresh(preview) || (shown && shown !== (preview.data.daily ? preview.id : preview.data.foe))) {
                output.textContent = '首领或进度已变化，请重新打开配队页。';
                return;
            }
            if (!compatible(preview, current) || (!inline && current.busy()) || !current.picker.matches('#evt-pick.open')) {
                output.textContent = '请打开对应神兽和阶数的精英配队页。';
                return;
            }
            try {
                const before = lineup(current.picker);
                const data = preview.data;
                if (!inline) current.loadPreview(preview);
                if (manually && (!confirmedTeam || !sameTeam(confirmedTeam, before))) {
                    resetForce();
                    output.textContent = '队伍已变更，保留当前队伍，请重新模拟。';
                    return;
                }
                if (!manually && !data.daily && !sameTeam(before, data.best.uids)) {
                    const changed = !sameTeam(before, data.planned ?? []);
                    const weaker = data.previous && data.best.wins * data.previous.trials <= data.previous.wins * data.best.trials;
                    if (changed || weaker) {
                        const why = changed ? '当前阵容与模拟时不同' : '推荐队复测胜率未高于原队';
                        output.textContent = why + '，已保留原队。';
                        force.textContent = data.best.form ? '仍用换位队' : '仍用推荐队';
                        confirmedTeam = before;
                        force.hidden = false;
                        if (!inline) current.keepOriginal(before, output.textContent);
                        scrollView.scrollTop = output.scrollTop = 0;
                        return;
                    }
                }
                resetForce();
                applyEliteTeam(current.picker, preview.data);
                current.remember(before, preview.data.best.uids, preview.data.numbers);
                output.textContent = '已按推荐顺序上阵 · ' + summary(preview.data);
                if (!inline) current.status(output.textContent);
                scrollView.scrollTop = output.scrollTop = 0;
            } catch (error) { output.textContent = error.message; }
        }
        apply.addEventListener('click', () => applySelection(false));
        force.addEventListener('click', () => applySelection(true));
        async function applySelection(manually) {
            if (active || checking) return;
            const checkedLoans = recommendation && !recommendation.data.ownOnly;
            if (checkedLoans) {
                checking = true;
                lock(true);
                run.disabled = true;
                output.textContent = '正在核对好友名单…';
                try { await ensureFriends(); }
                finally { checking = false; lock(false); run.disabled = false; }
            }
            if (active || !view.isConnected || (inline && openElitePicker !== inline)) return;
            if (!fresh(recommendation)) {
                resetForce();
                const target = targetNow();
                if (target) start(target, {autoEquip: true, refreshLoans: !checkedLoans});
                else output.textContent = '推荐已过期，请重新模拟。';
                return;
            }
            useRecommendation(manually);
        }
        function useRecommendation(manually = false) {
            if (inline || compatible(recommendation, openElitePicker)) return equip(recommendation, manually);
            const {id, tier} = recommendation;
            const stage = tier === 6 ? '[data-lz-chroma]' : '[data-lz-tier="' + tier + '"]' + (recommendation.data.replay ? '' : ':not([data-lz-chroma])');
            const trigger = recommendation.data.megaRaid
                ? document.querySelector(`[data-mr-team="${id}"][data-mr-tier="${tier}"]:not(:disabled)`)
                : document.querySelector(`[data-lz-team="${id}"]${stage}:not(:disabled)`);
            if (!trigger || !trigger.getClientRects().length || document.querySelector('#evt-pick.open')) {
                elitePreview = recommendation;
                output.textContent = rate(recommendation.data.best) + ' · ' + recommendation.data.label + ' · 请收起插件，进入对应挑战，点队伍头像，核对模式后再点「一键配队」。';
                return;
            }
            const preview = recommendation;
            elitePreview = preview;
            trigger.click();
            setTimeout(() => { if (preview === recommendation) equip(preview, manually); }, 0);
        }
        function finish() {
            runningPreviews.delete(active);
            clearTimeout(active.watchdog);
            active.controller.abort();
            active.worker?.terminate();
            if (active.url) URL.revokeObjectURL(active.url);
            active = null;
            lock(false);
            apply.hidden = !inline && !recommendation;
            run.hidden = !inline && !targets.length;
            run.textContent = runLabel;
        }
        function show(data) {
            if (data.error) throw Error(data.error);
            showLoans(loanBox, data.ownOnly ? null : data.loans);
            if (data.targets) {
                targets = data.targets;
                useReplay = false;
                select.replaceChildren(...targets.map(row => new Option(row.label, String(row.id))));
                select.hidden = !targets.length;
                syncControls();
                output.textContent = (data.local ? '本机估算 · ' : '') + (targets.length ? '仅用 100 级闪光。捕获阶段的胜率仅指击败首领。' : '当前没有可模拟的挑战。') + (data.raidHint || '');
                return;
            }
            setVariants(data);
            displayRate(data);
            output.textContent = summary(data);
            scrollView.scrollTop = output.scrollTop = 0;
            apply.hidden = false;
        }
        async function start(target, {autoEquip = false, retried = false, refreshLoans = false} = {}) {
            const job = {controller: new AbortController(), feature: 'elite'};
            active = job;
            runningPreviews.add(job);
            resetForce();
            recommendation = refreshStats = null;
            scrollView.scrollTop = 0;
            result.replaceChildren();
            variants.replaceChildren();
            const ownOnly = !!target && (!!target.replay || !allow.checked);
            loanBox.replaceChildren();
            result.hidden = variants.hidden = true;
            lock(true);
            run.hidden = false;
            run.textContent = '停止模拟';
            apply.hidden = true;
            output.textContent = '正在读取存档和精英战斗规则…';
            const fail = message => {
                if (active !== job) return;
                output.textContent = message;
                finish();
            };
            try {
                const {build, problem} = gameBuild();
                const native = UNDERGROUND_TEAM_BUILDS.get(build);
                if (problem || !native || !['95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) throw Error(problem || '当前构建的精英挑战尚未核对。');
                if (cached?.build !== build) {
                    const {signal} = job.controller;
                    const {bundle, names} = await forecastAssets(build, native, output, signal);
                    if (active !== job) return;
                    const scope = native.scope ?? 'a';
                    const tower = bundle.slice(bundle.indexOf(scope + '.Tower=function'), bundle.indexOf(',' + scope + '.CandyRun=function'));
                    const zoneExport = bundle.indexOf(scope + '.LegendZones=');
                    const zoneStart = bundle.lastIndexOf(',function(){const ', zoneExport) + 1;
                    const zoneEnd = bundle.indexOf(',' + scope + '.Roaming=function', zoneExport);
                    if (!zoneStart || zoneStart >= zoneExport || zoneEnd <= zoneExport ||
                        !/^function\(\)\{const [\w$]+=\(\)=>[at]\.Game,/.test(bundle.slice(zoneStart, zoneExport))) {
                        throw Error('无法识别传说区域模块，请刷新游戏。');
                    }
                    const zones = bundle.slice(zoneStart, zoneEnd);
                    let weekly = '';
                    if (LEGEND_MEGA_BUILDS.has(build)) {
                        const begin = bundle.indexOf(scope + '.MegaRaid=function');
                        const end = bundle.indexOf(',' + scope + '.Noel=function', begin);
                        if (begin < 0 || end <= begin) throw Error('无法识别传说超级团体战规则。');
                        weekly = bundle.slice(begin, end);
                    }
                    const engine = `function(${native.scope ?? 'a'},e,${native.timer},${native.interval},localStorage,document,location,Math){\n${undergroundEngineSource(bundle)};\n${tower};\nvoid ${zones};\n${weekly};\n}`;
                    const script = `${simulationName}\n${loanRoster}\nonmessage=async({data})=>{try{postMessage(await (${eliteSimulation})(${engine},data))}catch(error){postMessage({error:error.message})}}`;
                    cached = {script, names, bundle, build};
                }
                if (target && refreshLoans && !ownOnly) {
                    output.textContent = '正在读取好友借用名单…';
                    await ensureFriends();
                }
                if (active !== job) return;
                const raw = localStorage.getItem(SAVE_KEY);
                if (!raw) throw Error('找不到本机游戏存档。');
                const save = JSON.parse(raw);
                const friends = ownOnly ? null : loanSnapshot(save);
                const now = undergroundNow();
                const loanKey = eliteLoanKey(save, now, friends);
                const selected = inline ? lineup(inline.picker) : undefined;
                const level = +depth.value;
                const inputs = target ? eliteInputs(save, now, loanKey) : null;
                const cacheKey = target && !target.daily && JSON.stringify([target, level, ownOnly, selected ?? save.eventTeams?.['zone:' + target.id] ?? []]);
                const hit = cacheKey && eliteResults.get(cacheKey);
                if (hit && hit.inputs === inputs && fresh(hit)) {
                    loadPreview(hit);
                    elitePreview = hit;
                    output.textContent = '复用最近模拟 · ' + summary(hit.data);
                    finish();
                    if (autoEquip) useRecommendation();
                    return;
                }
                function monitor() {
                    clearTimeout(job.watchdog);
                    job.watchdog = setTimeout(() => {
                        if (active === job) fail('模拟长时间没有进展，已停止。请回到前台并尝试快速模式。');
                    }, 90000);
                }
                const receive = ({data}) => {
                    if (active !== job) return;
                    if (data.progress) {
                        monitor();
                        if (output.textContent !== data.progress) output.textContent = data.progress;
                        return;
                    }
                    try {
                        if (ownOnly) { data.ownOnly = true; data.loans = null; }
                        show(data);
                        if (data.best && target) {
                            recommendation = {id: target.id, tier: target.tier, region: target.region, inputs, loanKey, at: Date.now(), data, original: data};
                            if (!currentLoans(recommendation)) {
                                finish();
                                if (!retried) return start(target, {autoEquip, retried: true});
                                output.textContent = '好友名单连续变化，请重新模拟。';
                                return;
                            }
                            if (!data.daily) {
                                elitePreview = recommendation;
                                eliteResults.delete(cacheKey);
                                eliteResults.set(cacheKey, recommendation);
                                if (eliteResults.size > 3) eliteResults.delete(eliteResults.keys().next().value);
                            }
                            if (autoEquip) useRecommendation();
                        }
                    } catch (error) { output.textContent = error.message; }
                    finish();
                };
                const weekly = LEGEND_MEGA_BUILDS.has(build) ? currentMegaRaid(now) : null;
                const request = {raw, now, names: cached.names, target, selected, weekly, friends, depth: level};
                monitor();
                const local = async () => {
                    if (active !== job || job.local) return;
                    job.local = cached.local = true;
                    job.worker?.terminate();
                    output.textContent = '正在用本机规则估算配队…';
                    try {
                        await new Promise(resolve => setTimeout(resolve, 0));
                        if (active !== job) return;
                        const engine = localEliteEngine(cached.bundle, request, job.controller.signal, cached.build);
                        const info = await eliteSimulation(engine, request, data => receive({data}));
                        receive({data: {...info, local: true}});
                    } catch (error) { fail(error.message); }
                };
                if (forecastWorkerBlocked || typeof Worker !== 'function' || cached.local) return local();
                try {
                    job.url = URL.createObjectURL(new Blob([cached.script], {type: 'text/javascript'}));
                    job.worker = new Worker(job.url);
                    job.worker.onerror = event => { event.preventDefault?.(); local(); };
                    job.worker.onmessageerror = local;
                    job.worker.onmessage = event => { if (!job.local) receive(event); };
                    job.worker.postMessage(request);
                } catch { return local(); }
            } catch (error) { fail(error.message); }
        }
        read.addEventListener('click', () => start());
        select.addEventListener('change', () => {
            useReplay = false;
            clearRecommendation();
        });
        run.addEventListener('click', () => {
            if (active) {
                finish();
                output.textContent = '已停止模拟。';
            } else if (!checking) start(targetNow(), {refreshLoans: true});
        });
        return () => {
            window.removeEventListener('pc-battle-record', statsChanged);
            if (active) finish();
        };
    }

    // One wave ends when its last team returns. Only departures count against today's quota.

    function undergroundSchedule(rows, reserves, priority, target, capacity, slotEnds, now, resetAt, picked) {
        const timeMode = priority === 'time';
        const score = row => timeMode ? row.hourlyValue : row.shardValue;
        const sorted = [...rows].sort((a, b) => score(b) - score(a));
        const duration = Math.max(1, ...rows.map(row => row.duration), target.duration);
        const collect = 5 * 60000;
        const reset = Number.isFinite(resetAt) ? resetAt : Infinity;
        const longest = Math.max(now + duration, ...slotEnds);
        const later = Math.max(0, Math.ceil((reset - longest - collect) / (duration + collect)));
        const trips = rows.length + reserves.length;
        const preferred = timeMode ? capacity : Math.max(1, rows.filter(row => row.shardValue > target.value).length);
        const size = Math.min(capacity, Math.max(preferred, Math.ceil(trips / (later + 1))));
        const count = Math.max(size, trips - later * capacity);
        const suggested = sorted.slice(0, count).map(row => row.bay);
        const chosen = new Set(picked ?? suggested);
        const current = sorted.filter(row => chosen.has(row.bay));
        const waiting = sorted.filter(row => !chosen.has(row.bay)).map(row => row.team).concat(reserves);
        const waves = [];
        let at = Math.max(now, ...slotEnds, ...current.map(row => now + row.duration)) + collect;
        // Recalculate after manual selections, including a single team sent on its own.
        let possible = current.length;
        while (waiting.length) {
            const windows = Math.max(1, Math.ceil((reset - at) / (duration + collect)));
            const n = Math.min(capacity, Math.max(preferred, Math.ceil(waiting.length / windows)));
            const teams = waiting.splice(0, n);
            if (at < reset) possible += teams.length;
            waves.push({at, teams, late: at >= reset});
            at += duration + collect;
        }
        return {suggested, waves, possible, trips};
    }

    function mountUndergroundTeams(view, automation = {owner: null}) {
        const screen = () => document.querySelector('#screen-underground.active #ug-root');
        let snapshotRaw, snapshot;
        function readSave(raw = localStorage.getItem(SAVE_KEY)) {
            if (raw !== snapshotRaw) {
                snapshot = JSON.parse(raw);
                snapshotRaw = raw;
            }
            return snapshot;
        }
        async function until(run, probe, timeout, message) {
            const end = Date.now() + timeout;
            while (running === run) {
                const result = probe();
                if (result) return result;
                if (Date.now() >= end) throw Error(message);
                await new Promise(resolve => setTimeout(resolve, 200));
            }
            throw Error('已停止。');
        }

        async function openExpeditions(run) {
            if (document.querySelector('#evt-pick.open')) throw Error('请先关闭配队窗口。');
            if (!screen()) {
                const tab = document.querySelector('#side [data-screen="underground"]:not(.locked), #tabs [data-screen="underground"]:not(.locked)');
                if (!tab) throw Error('请先打开游戏的地下通道页面。');
                tab.click();
            }
            const root = await until(run, screen, 4000, '无法打开地下通道，请检查解锁条件。');
            if (running !== run) return;
            root.querySelector('[data-ug-tab="exp"]')?.click();
            await until(run, () => screen()?.querySelector('[data-ug-bays]'), 4000, '探险槽位尚未加载。');
        }

        // Legacy slots may not carry a bay number. Assign them before checking any empty bay.
        function bayLayout(under) {
            const slots = under.slots || [];
            const size = Math.max(slots.length, 1 + Math.min(3, under.extra || 0));
            const occupied = new Map(), legacy = [];
            for (const slot of slots) {
                if (Number.isInteger(slot.bay) && slot.bay >= 0 && slot.bay < size && !occupied.has(slot.bay)) occupied.set(slot.bay, slot);
                else legacy.push(slot);
            }
            for (let i = 0; i < size && legacy.length; i++) if (!occupied.has(i)) occupied.set(i, legacy.shift());
            return {size, occupied};
        }

        // Lock exactly one saved individual, never the first matching species. No game
        // state is written by the editor. Bay rules expire as soon as that hole departs.
        const lockKinds = {must: '必带', keep: '预留', skip: '禁用'};
        const lockBox = element('details', undefined, 'ug-locks');
        lockBox.style.cssText = 'margin:5px 0 8px;background:#1b3032;border-radius:10px;padding:4px 10px';
        const lockHead = element('summary', '队员锁定');
        lockHead.style.cssText = 'font-size:13px;color:#92ecc6;padding:5px 0;cursor:pointer';
        const lockActive = element('div');
        const lockHelp = element('p', '只列出 100 级成员。必带须进指定坑，预留仅供指定坑选用。派出或换洞后这两项解除，禁用至今日重置。', 'muted');
        const lockStatus = element('p', '', 'muted');
        lockStatus.setAttribute('role', 'status');
        const lockKind = element('select'), lockBay = element('select');
        lockKind.setAttribute('aria-label', '队员规则');
        lockBay.setAttribute('aria-label', '指定空闲坑');
        for (const [value, text] of Object.entries(lockKinds)) lockKind.append(new Option(text, value));
        const lockFind = element('input');
        lockFind.type = 'search';
        lockFind.placeholder = '名称、编号、UID 或好友';
        lockFind.setAttribute('aria-label', '搜索地下通道队员');
        lockFind.style.cssText = 'flex:1;min-width:0;height:36px;background:#102526;border:1px solid #476b66;border-radius:8px;padding:5px 8px;color:#e4f6f2;font:13px system-ui';
        const lockReload = element('button', '读取好友');
        lockReload.type = 'button';
        const lockList = element('div');
        lockList.style.cssText = 'max-height:194px;overflow:auto;overscroll-behavior:contain;margin-bottom:6px;scrollbar-width:thin';
        function lockLine(...items) {
            const line = element('div');
            line.style.cssText = 'display:flex;align-items:center;gap:6px;margin:5px 0';
            line.append(...items);
            return line;
        }
        lockBay.style.flex = '1';
        lockBox.append(lockHead, lockActive, lockHelp, lockLine(lockKind, lockBay), lockLine(lockFind, lockReload), lockStatus, lockList);
        let lockRuntime, lockRoster = [], lockPage = 40, lockLoading = false, lockStorage, lockStored;
        const lockKey = save => 'pokecatch-plugin.ug-locks.v1.' + (trainerKey(save) || encounterSeed(save));
        function saveLocks(save, rows) {
            const key = lockKey(save);
            const value = JSON.stringify({day: dayKey(), rows});
            try {
                localStorage.setItem(key, value);
                lockStorage = lockStored = null;
            } catch { lockStorage = key; lockStored = value; }
        }
        function forOpenBays(rows, under) {
            const {size, occupied} = bayLayout(under);
            return (rows || []).filter(rule => rule.kind === 'skip' ||
                (rule.bay >= 0 && rule.bay < size && !occupied.has(rule.bay) &&
                (!under.next?.[rule.bay] || under.next[rule.bay] === rule.theme)));
        }
        function readLocks(save) {
            const key = lockKey(save);
            const data = JSON.parse(lockStorage === key ? lockStored : localStorage.getItem(key));
            if (!data || data.day !== dayKey()) return [];
            const rows = forOpenBays(data.rows, save.under);
            if (rows.length !== data.rows.length) saveLocks(save, rows);
            return rows;
        }
        function locksChanged(save, original) {
            return JSON.stringify(readLocks(save)) !== JSON.stringify(forOpenBays(original, save.under));
        }
        function followsLocks(row, rules) {
            return rules.every(rule => {
                const member = row.team.find(mon => mon.uid === rule.uid);
                if (rule.kind === 'skip' || rule.bay !== row.bay) return !member;
                if (!member) return rule.kind !== 'must';
                return rule.theme === row.theme && rule.id === member.id && (!member.loan || rule.since === member.loan.since);
            });
        }
        function editLocks(uid, member) {
            if (running || lockLoading) return;
            const save = readSave();
            if (!save?.under || !lockRuntime || lockKey(save) !== lockRuntime.key || dayKey() !== lockRuntime.day) {
                lockStatus.textContent = '存档已变化，请重新打开队员锁定。';
                return;
            }
            const rows = readLocks(save).filter(row => row.uid !== uid);
            if (member) {
                const kind = lockKind.value, bay = Number(lockBay.value);
                const rule = {uid, kind, name: member.name, id: member.id, since: member.since, label: member.label};
                if (kind !== 'skip') {
                    const theme = save.under.next?.[bay];
                    if (!lockBay.value || !theme || bayLayout(save.under).occupied.has(bay) || theme !== lockBay.selectedOptions[0]?.dataset.theme) {
                        lockStatus.textContent = '请先选择当前空闲的坑。';
                        return;
                    }
                    const fixed = rows.filter(row => row.bay === bay && row.kind === 'must');
                    if (kind === 'must' && fixed.length >= 3) {
                        lockStatus.textContent = '每坑最多必带 3 只。请先解除一个名额。';
                        return;
                    }
                    if (kind === 'must' && friendUID(uid) && fixed.some(row => friendUID(row.uid))) {
                        lockStatus.textContent = '每队最多借用 1 只好友宝可梦。';
                        return;
                    }
                    Object.assign(rule, {bay, theme});
                }
                rows.push(rule);
            }
            saveLocks(save, rows);
            discardLockedPlan();
            paintLocks(save, true);
            refreshPlan(true);
        }
        function discardLockedPlan() {
            clearTimeout(replanTimer);
            replanTimer = null;
            savedPlan = null;
            persistPlan();
            output.replaceChildren();
            recommendations.replaceChildren();
            loanBox.replaceChildren();
            status.hidden = false;
            status.textContent = '队员锁定已变化，请重新模拟。';
        }
        function paintLocks(save, redraw = false) {
            const rows = readLocks(save);
            const title = '队员锁定' + (rows.length ? ' · ' + Object.entries(lockKinds).map(([key, name]) =>
                [name, rows.filter(row => row.kind === key).length]).filter(([, n]) => n).map(pair => pair.join(' ')).join('　') : '');
            if (lockHead.textContent !== title) lockHead.textContent = title;
            if (!lockBox.open) return;
            const {size, occupied} = bayLayout(save.under);
            const options = [];
            for (let bay = 0; bay < size; bay++) {
                const theme = save.under.next?.[bay];
                if (occupied.has(bay) || !UNDERGROUND_THEME_NAMES[theme]) continue;
                const option = new Option((bay + 1) + ' 号坑 · ' + UNDERGROUND_THEME_NAMES[theme], String(bay));
                option.dataset.theme = theme;
                options.push(option);
            }
            const signature = JSON.stringify([lockKey(save), dayKey(), rows, options.map(option => option.textContent)]);
            if (lockActive.dataset.state !== signature || redraw) {
                lockActive.dataset.state = signature;
                const last = lockBay.value;
                lockBay.replaceChildren(...options);
                if (options.some(item => item.value === last)) lockBay.value = last;
                lockBay.disabled = lockKind.value === 'skip' || !options.length;
                lockActive.replaceChildren();
                for (const rule of rows) {
                    const text = (rule.kind === 'skip' ? '今日禁用' : (rule.bay + 1) + ' 号坑' + lockKinds[rule.kind]) + ' · ' + rule.label;
                    const name = element('span', text);
                    name.style.cssText = 'flex:1;font-size:12px';
                    const clear = element('button', '解除');
                    clear.type = 'button';
                    clear.style.cssText = 'padding:4px 8px;min-height:31px;color:#aeead5;background:none';
                    clear.addEventListener('click', () => editLocks(rule.uid));
                    lockActive.append(lockLine(name, clear));
                }
                if (!lockLoading) drawRoster();
            }
        }
        function drawRoster() {
            const q = lockFind.value.trim().toLocaleLowerCase();
            const list = lockRoster.filter(row => !q || (row.label + ' #' + row.id + ' ' + row.uid).toLocaleLowerCase().includes(q));
            lockList.replaceChildren();
            for (const member of list.slice(0, lockPage)) {
                const row = element('button', member.label + (member.reason ? ' · ' + member.reason : ''));
                row.type = 'button';
                row.dataset.lockUid = member.uid;
                row.title = member.uid;
                row.disabled = !!member.reason;
                row.style.cssText = 'width:100%;height:auto;min-height:37px;text-align:left;background:none;color:#e0f4ed;border:0;border-top:1px solid #345451;border-radius:0;padding:7px 2px;font:12px/1.45 system-ui;white-space:normal;overflow-wrap:anywhere';
                row.addEventListener('click', () => editLocks(member.uid, member));
                lockList.append(row);
            }
            if (list.length > lockPage) {
                const more = element('button', '再显示 40 只');
                more.type = 'button';
                more.addEventListener('click', () => { lockPage += 40; drawRoster(); });
                lockList.append(more);
            }
            lockStatus.textContent = (lockRuntime?.friends ? '已含好友名单' : '暂未读取好友') +
                ' · 匹配 ' + list.length + ' 只 · 点队员设置或改选。';
        }
        let lockAssets;
        async function readRoster(refresh) {
            if (running || lockLoading || !lockBox.open) return;
            lockLoading = lockReload.disabled = true;
            lockList.replaceChildren();
            lockRoster = [];
            try {
                const {build, problem} = gameBuild();
                const native = UNDERGROUND_TEAM_BUILDS.get(build);
                const save = readSave();
                if (!save?.under) throw Error('请先解锁地下通道。');
                const key = lockKey(save), day = dayKey();
                lockRuntime = {key, day};
                paintLocks(save, true);
                if (problem || !native) throw Error(problem || '当前游戏构建尚未核对。');
                if (refresh) {
                    lockStatus.textContent = '正在读取好友名单…';
                    await ensureFriends();
                }
                if (!lockAssets || lockAssets.build !== build) {
                    lockStatus.textContent = '正在核对可用队员…';
                    lockAssets = await forecastAssets(build, native, lockStatus);
                }
                if (running || !lockBox.open) return;
                const raw = localStorage.getItem(SAVE_KEY);
                const latest = JSON.parse(raw);
                if (lockKey(latest) !== key || dayKey() !== day) throw Error('账号或日期已变化，请重新读取。');
                const now = undergroundNow();
                const runtime = undergroundPortableRuntime(lockAssets.bundle, raw, now, build);
                const game = runtime.Game;
                const cards = loanSnapshot(latest);
                const guest = loanRoster(runtime, cards, lockAssets.names, now);
                lockRuntime.friends = guest.info.loaded;
                const add = (mon, name, reason, source, since) => {
                    if (!mon.uid || mon.level !== 100) return;
                    const label = name + (mon.shiny ? ' ✦' : '') + (mon.rank ? ' · ' + mon.rank + ' 阶' : '') +
                        (source ? ' · 借自 ' + source : '') + ' · ' + String(mon.uid).slice(-6);
                    lockRoster.push({uid: mon.uid, name, label, id: mon.id, since, reason});
                };
                for (const mon of game.S.mons) {
                    if (!game.DEX[mon.id] || mon.level !== 100) continue;
                    const name = simulationName(runtime, lockAssets.names, mon.id) + (mon.nickname ? '（' + mon.nickname + '）' : '');
                    add(mon, name, runtime.Underground.why(mon) ? '今日已用、占用或地区受限' : '');
                }
                for (const row of guest.info.rows) add(row, row.name, row.reason, row.source, row.since);
                lockRoster.sort((a, b) => !!a.reason - !!b.reason || !!friendUID(b.uid) - !!friendUID(a.uid) || a.id - b.id);
                lockPage = 40;
                drawRoster();
            } catch (error) {
                lockStatus.textContent = error.message;
            } finally { lockLoading = false; lockReload.disabled = !!running; }
        }
        lockFind.addEventListener('input', () => { lockPage = 40; if (!lockLoading) drawRoster(); });
        lockKind.addEventListener('change', () => { lockBay.disabled = !lockBay.options.length || lockKind.value === 'skip'; });
        lockBox.addEventListener('toggle', () => { if (lockBox.open) readRoster(false); });
        lockReload.addEventListener('click', () => readRoster(true));
        window.addEventListener('storage', event => {
            if (event.key?.startsWith('pokecatch-plugin.ug-locks.v1.')) refreshPlan(true);
        });

        function lockedElsewhere(save, row, size, occupied) {
            for (let i = 0; i < size; i++) {
                if (i === row.bay || occupied.has(i)) continue;
                const ids = save.eventTeams?.['under:' + i];
                if (ids && row.team.some(mon => ids.includes(mon.uid))) return true;
            }
            return false;
        }

        function respectsQuota(rows, save) {
            const from = uid => uid.split(':')[1];
            const used = save.fl?.day === dayKey() && save.fl.used;
            const seen = new Set(), borrowed = new Map();
            for (const uid of Object.keys(used || {})) if (friendUID(uid))
                borrowed.set(from(uid), (borrowed.get(from(uid)) || 0) + 1);
            for (const row of rows) for (const mon of row.team) {
                if (seen.has(mon.uid)) return false;
                seen.add(mon.uid);
                if (!friendUID(mon.uid)) continue;
                const owner = from(mon.uid), count = (borrowed.get(owner) || 0) + 1;
                if (count > 3) return false;
                borrowed.set(owner, count);
            }
            return true;
        }
        function checkDeparture(run, row) {
            const save = readSave();
            const under = save?.under;
            if (!under || dayKey() !== run.identity.day || encounterSeed(save) !== run.identity.owner ||
                gameBuild().build !== run.identity.build) throw Error('存档、日期或游戏版本已变化，请重新模拟。');
            if (locksChanged(save, run.identity.locks) || !followsLocks(row, readLocks(save)))
                throw Error('锁定规则或指定成员已变化，请重新模拟。');
            const attempts = undergroundAttempts(save, undergroundNow(), run.identity.build);
            if (!attempts?.remaining) throw Error('今日次数不足或无法核对。');
            const {size, occupied} = bayLayout(under);
            if (row.bay >= size || occupied.has(row.bay) || under.next?.[row.bay] !== row.theme)
                throw Error('槽位或主题已变化，请重新模拟。');
            if (lockedElsewhere(save, row, size, occupied)) throw Error('其他坑位已选用这些队员，请重新模拟。');
            const team = new Map(row.team.map(mon => [mon.uid, mon.id]));
            const used = under.day === run.identity.day && under.used;
            if (team.size !== 3 || row.team.some(mon => used?.[mon.uid]) ||
                save.candy?.run?.mons?.some(mon => team.has(mon.src))) throw Error('队员已被占用。');
            for (const entry of (save.fmt === 2 ? save.mz?.m : save.mons) || []) {
                const meta = Array.isArray(entry) ? entry[7] : entry;
                const uid = meta?.uid ?? entry[0];
                if ((meta?.level ?? entry[2]) === 100 && team.get(uid) === (meta?.id ?? entry[1])) team.delete(uid);
            }
            const borrowed = row.team.filter(mon => friendUID(mon.uid));
            if (borrowed.length > 1) throw Error('地下通道每队只能借 1 只。');
            for (const mon of borrowed) {
                if (mon.uid !== mon.loan?.uid || mon.id !== mon.loan?.id || !sameLoan(save, mon.loan, run.identity.day)) throw Error('好友借用资格已变化，请重新模拟。');
                team.delete(mon.uid);
            }
            if (team.size) throw Error('队员、等级或形态已变化。');
            const bay = screen()?.querySelector('.ug-bay.idle[data-bay="' + row.bay + '"]');
            if (!bay?.querySelector('.ug-scene.t-' + row.theme)) throw Error('请保持地下通道探险页打开，核对主题后重试。');
            return bay;
        }

        async function sendTeams(run, {plan, numbers}, status) {
            for (const [i, row] of plan.entries()) {
                if (running !== run) return;
                if (document.querySelector('#evt-pick.open')) throw Error('配队窗口已被占用。');
                if (view.hidden || document.hidden || !view.getClientRects().length || automation.owner !== 'underground')
                    throw Error('派遣页已关闭，请核对已提交的队伍。');
                if (!respectsQuota(plan.slice(i), readSave())) throw Error('队员重复或剩余好友借用次数不足。');
                const uids = row.team.map(mon => mon.uid);
                const fromSelector = '[data-ug-from="' + row.bay + '"]';
                // A collected reward can still cover an idle bay. Only dismiss the receipt for the requested bay.
                const receipt = screen()?.querySelector('.ug-bay[data-bay="' + row.bay + '"] button[data-ug-paid="' + row.bay + '"]');
                if (receipt) {
                    receipt.click();
                    await until(run, () => screen()?.querySelector('.ug-bay.idle[data-bay="' + row.bay + '"]'),
                        3500, '请先确认 ' + (row.bay + 1) + ' 号坑的结算卡，再派遣。');
                    if (running !== run) return;
                    if (document.hidden || view.hidden || !view.getClientRects().length || automation.owner !== 'underground' ||
                        document.querySelector('#evt-pick.open')) throw Error('派遣页面已变化，请重试。');
                }
                const from = checkDeparture(run, row).querySelector(fromSelector);
                if (from && Number(from.value) !== row.from) {
                    if (![...from.options].some(option => Number(option.value) === row.from)) throw Error('起始楼层未解锁。');
                    from.value = String(row.from);
                    from.dispatchEvent(new Event('change', {bubbles: true}));
                }
                const slot = checkDeparture(run, row).querySelector('button[data-ug-slot="' + row.bay + '.0"]');
                if (!slot || slot.disabled) throw Error('无法选择队伍。');
                status.textContent = '派遣 ' + (i + 1) + '/' + plan.length + ' · ' + describe(row) + ' · 第 ' + row.from + ' 层出发';
                slot.click();
                const picker = document.querySelector('#evt-pick.open');
                if (!picker?.querySelector('#evt-pick-head .ug-leg')) throw Error('无法确认地下通道配队窗口。');
                try {
                    setPickerTeam(picker, uids, numbers);
                    const bay = checkDeparture(run, row);
                    const selected = [...picker.querySelectorAll('#evt-team .slot.filled[data-uid]')];
                    if (selected.length !== 3 || selected.some((node, j) => node.dataset.uid !== uids[j]) ||
                        Number(bay.querySelector(fromSelector)?.value ?? 1) !== row.from ||
                        Number(picker.querySelector('#evt-go ' + fromSelector)?.value ?? row.from) !== row.from)
                        throw Error('队伍或出发楼层核对失败。');
                    const go = picker.querySelector('#evt-go button.mp-go');
                    if (!go || go.disabled || !picker.matches('#evt-pick.open')) throw Error(go?.title || '当前队伍无法出发。');
                    go.click();
                } catch (error) {
                    picker.querySelector('[data-evt-close]')?.click();
                    throw error;
                }
                await until(run, () => {
                    const saved = readSave()?.under?.slots?.find(slot => slot?.bay === row.bay);
                    if (!saved) return false;
                    const actual = saved.team ?? saved.mons?.map(mon => mon.uid);
                    if (saved.theme !== row.theme || (saved.from ?? 1) !== row.from || actual?.length !== 3 ||
                        actual.some((uid, j) => uid !== uids[j])) throw Error('出发记录与计划不同，请核对游戏。');
                    return true;
                }, 30000, '未确认出发结果，请核对游戏。不会重复提交。');
                refreshPlan(true);
            }
            status.textContent = '本次已派遣 ' + plan.length + ' 队。';
        }

        const label = '模拟本波';
        const button = element('button', label);
        button.type = 'button';
        const output = element('div', undefined, 'output');
        output.setAttribute('role', 'status');
        const priority = element('select');
        const sendWave = element('button');
        sendWave.type = 'button';
        sendWave.hidden = true;
        const status = element('p', '', 'notice');
        status.hidden = true;
        const choices = {value: '收益优先', time: '省时优先'};
        for (const [value, title] of Object.entries(choices)) {
            const option = element('option', title);
            option.value = value;
            priority.append(option);
        }
        priority.setAttribute('aria-label', '地下通道配队目标');
        priority.hidden = true;
        const modes = element('div', undefined, 'ug-modes');
        modes.setAttribute('role', 'group');
        modes.setAttribute('aria-label', '地下通道配队目标');
        for (const [key, title] of Object.entries(choices)) {
            const mode = element('button', title);
            mode.type = 'button';
            mode.dataset.priority = key;
            mode.addEventListener('click', () => {
                if (priority.disabled || priority.value === key) return;
                priority.value = key;
                priority.dispatchEvent(new Event('change'));
            });
            modes.append(mode);
        }
        const hint = () => output.replaceChildren();
        const modeHint = element('p', '', 'muted');
        function explainMode() {
            for (const mode of modes.children) mode.setAttribute('aria-pressed', String(mode.dataset.priority === priority.value));
            modeHint.textContent = priority.value === 'time'
                ? '按每小时碎片等值选队。模拟本波时尽量派满空坑，减少收队轮数。'
                : '按每趟碎片等值选队。模拟本波时可留空坑，临近重置会建议多派。';
        }
        hint();
        const pricing = element('details');
        pricing.append(element('summary', '分波和碎片等值怎么算？'),
            element('p', '每趟等值 = 直接掉落的碎片 + 晶洞折算价值。宝石从普通到至尊按 100、170、340、1,000、5,000 碎片估值。计入连续升档和当前奖池，传说不会升为至尊。', 'muted'),
            element('p', '只有直接掉落的碎片能入账。至尊宝石用参考价，柜台暂不出售。糖果、金币、化石和超级石不折算。每小时等值按模拟总收益除以总耗时计算。', 'muted'));
        pricing.firstElementChild.after(element('p', '仅用今日可派的 100 级成员。模拟不扣次数，每派一队扣 1 次。', 'muted'), modeHint);
        const toolbar = element('div', undefined, 'toolbar ug-toolbar');
        toolbar.append(priority, button, modes);
        const pits = element('div', undefined, 'ug-grid');
        const loanBox = element('div', undefined, 'ug-loans');
        const board = element('div', undefined, 'ug-board');
        const wave = element('div', undefined, 'ug-wave');
        const total = element('p');
        const toggleAll = element('button', '选满本屏');
        toggleAll.type = 'button';
        const resetPicks = element('button', '恢复推荐');
        resetPicks.type = 'button';
        const tools = element('div', undefined, 'ug-picks');
        tools.append(toggleAll, resetPicks);
        wave.append(total, sendWave);
        wave.hidden = true;
        pricing.append(element('p', '收益优先会比较各洞单独配队的平均等值，先派高于平均的队，至少一队。两种模式都按巴黎午夜重置时间预排，最后一波只需在重置前出发。后续洞窟随机，预排用时可能变化。', 'muted'));
        const scroll = element('div', undefined, 'ug-scroll');
        const estimated = element('p', '本机逐回合模拟 · 预计层数、耗时和收益可能与实战有差异。', 'muted');
        estimated.hidden = true;
        scroll.append(board, toolbar, lockBox, estimated, status, pits, tools, loanBox, output, pricing);
        view.append(scroll, wave);
        let running = null;
        let readyRows = [];
        const pickedRows = () => readyRows.filter(row => savedPlan?.picked?.includes(row.bay));
        const minutesText = ms => {
            const min = Math.ceil(ms / 60000);
            return min < 60 ? min + ' 分钟' : Math.floor(min / 60) + ' 小时 ' + min % 60 + ' 分钟';
        };
        const whole = n => Math.round(n).toLocaleString('zh-CN');

        function updateActions() {
            const rows = pickedRows();
            estimated.hidden = !(savedPlan?.approximate || running?.identity?.approximate);
            if (running && lockBox.open) lockBox.open = false;
            lockReload.disabled = !!running || lockLoading;
            for (const mode of modes.children) mode.disabled = !!running;
            for (const action of pits.querySelectorAll('button, input')) action.disabled = !!running;
            wave.hidden = !readyRows.length;
            tools.hidden = wave.hidden || !!savedPlan?.focus || readyRows.length < 2;
            sendWave.hidden = wave.hidden;
            sendWave.disabled = !!running || !rows.length;
            sendWave.replaceChildren(savedPlan?.focus ? '只派这队' : '派遣 ' + rows.length + ' 队', panelIcon('arrow'));
            toggleAll.disabled = !!running || rows.length === readyRows.length;
            resetPicks.disabled = !!running;
            const duration = Math.max(0, ...rows.map(row => row.duration));
            const value = rows.reduce((sum, row) => sum + row.shardValue, 0);
            const selected = rows.map(row => row.bay + 1).sort().join('、');
            const summary = rows.length ? '派遣 ' + selected + ' 号坑 · 最慢约 ' + minutesText(duration) : '请勾选要派遣的队伍';
            total.title = sendWave.title = summary;
            total.replaceChildren(element('strong', '已选 ' + rows.length + ' 队'),
                element('span', rows.length ? '约 ' + whole(value) + ' 碎片等值' : '请先勾选队伍', 'muted'));
        }

        function finish(run) {
            if (running !== run) return;
            runningPreviews.delete(run);
            run.controller.abort();
            priority.disabled = false;
            if (run.sending && automation.owner === 'underground') automation.owner = null;
            running = null;
            if (!run.sending && output.querySelector('details')) pricing.before(output);
            button.textContent = label;
            refreshPlan(true);
        }

        const describe = item => `${UNDERGROUND_THEME_NAMES[item.theme]} · 槽位 ${item.bay + 1}`;
        const depths = item => {
            const floor = value => value < item.from ? '未过起始层' : `${value} 层`;
            return `第 ${item.from} 层出发 · 平均 ${item.mean.toFixed(1)} 层 · 中位 ${floor(item.median)} · 中间 50% 为 ${floor(item.low)} 至 ${floor(item.high)} · 最高 ${floor(item.peak)}` +
                (item.nativeMean == null ? '' : `。游戏优化队（限 100 级）从第 ${item.nativeFrom} 层出发，平均 ${item.nativeMean.toFixed(1)} 层`);
        };
        const yieldDetails = row => {
            const time = minutesText(row.duration);
            const count = value => value > 0 && value < .001 ? '<0.001' : String(+value.toFixed(3));
            const amounts = ['exp-candy-s', 'exp-candy-m', 'exp-candy-xl', 'exp-candy-big'].map(id => row[id]);
            const xp = whole(row.candyXP);
            const breakdown = element('details');
            breakdown.append(element('summary', '神奇糖果 ' + count(row.rareCandy) + ' 颗 · 经验糖果 ' +
                count(amounts.reduce((sum, n) => sum + n, 0)) + ' 颗（约 ' + xp + ' 经验）'),
                element('p', ['S', 'M', 'XL', '特大'].map((size, i) => size + ' × ' + count(amounts[i])).join(' · '), 'muted'),
                element('p', '金币约 ' + whole(row.money) + ' · 化石约 ' + count(row.fossils) + ' 个', 'muted'));
            const tiers = [row.common, row.uncommon, row.rare, row.legendary, row.supreme];
            return [element('p', '碎片等值 · 每趟约 ' + whole(row.shardValue) + ' · 每小时约 ' + whole(row.hourlyValue), 'egg-shiny'),
                element('p', '直接掉落 ' + count(row.shards) + ' 碎片 · 晶洞折合约 ' + whole(row.geodeValue) + ' 碎片', 'muted'),
                element('p', '预计每趟晶洞共 ' + count(row.geodes) + ' 颗 · 约 ' + time),
                element('p', [...GEODE_TIERS, '至尊'].map((name, i) => name + ' ' + count(tiers[i])).join(' · ')), breakdown];
        };
        const cacheKey = 'pokecatch-plugin.underground-plan.v10';
        const priorityKey = 'pokecatch-plugin.underground-priority';
        try {
            const prior = localStorage.getItem(priorityKey);
            priority.value = prior === 'hourly' || prior === 'time' ? 'time' : 'value';
        } catch {}
        explainMode();
        const recommendations = element('div');
        output.before(recommendations);
        const dayKey = () => {
            const {year, month, day} = parisDateParts(undergroundNow());
            return year + '-' + month + '-' + day;
        };
        let savedPlan, lastRaw, lastDay, lastBuild, lastMinute, lastFriends, lastViewKey;
        const previews = new Map();
        let assets;
        const teamsOf = save => Array.from({length:4}, (_, i) => save.eventTeams?.['under:' + i]);
        const slotsOf = save => save.under?.slots?.map(slot =>
            [slot.bay, slot.theme, slot.start, slot.end, slot.recalled, slot.team || slot.mons?.map(mon => mon.uid)]);
        function viewKey(save, day, build, minute) {
            const u = save.under;
            const roster = (save.fmt === 2 ? save.mz?.m : save.mons) || [];
            return JSON.stringify([day, build, minute, trainerKey(save), friendRevision, u.day, u.sent, u.extra, u.next, u.used,
                slotsOf(save), teamsOf(save), save.fl?.used, save.fl?.day, save.candy?.run?.mons?.map(mon => mon.src),
                save.road, save.adv?.unlocked, save.adv?.badges,
                roster.map(entry => Array.isArray(entry) ? [entry[0],entry[1],entry[2],entry[7]?.level,entry[7]?.id,entry[7]?.uid] :
                    [entry.uid,entry.id,entry.level])]);
        }
        // Keep at most four validated results in memory. Only combat, availability,
        // reward and exploration inputs matter, not every adventure tick or coin.
        async function previewKey(save, identity, friends, held) {
            const {adv, under, fl} = save;
            const roster = (save.fmt === 2 ? save.mz?.m : save.mons) || [];
            const values = [identity, held, friends, fl?.day, fl?.used, fl?.fp, save.fmt, save.mz?.r,
                under?.day, under?.used, under?.n, under?.sent, under?.extra, under?.next, under?.best, under?.top, slotsOf(save), teamsOf(save),
                save.candy?.run?.mons?.map(mon => mon.src), save.travel, save.link, adv?.unlocked, adv?.badges, adv?.gifts,
                save.wb?.live, !!save.seen?.[493], save.mega, save.team, save.road,
                Object.entries(save.dex || {}).filter(([,d]) => d).map(([id,d]) => [id,!!(Array.isArray(d) ? d[3] : d.shiny)]),
                roster.map(entry => Array.isArray(entry) ? [entry[0],entry[1],entry[2],entry[4],entry[7]] :
                    [entry.uid,entry.id,entry.level,entry.reg,entry.home,entry.rank,entry.shiny,entry.sb,entry.statMult,
                        entry.ban,entry.learn,entry.taste,entry.src,entry.underTeam,entry.nickname])];
            const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(values)));
            return Array.from(new Uint8Array(digest)).join('.');
        }
        async function battleAssets(build, native, signal) {
            if (assets?.build === build) return assets;
            return assets = await forecastAssets(build, native, output, signal);
        }
        function persistPlan() {
            try {
                if (savedPlan) sessionStorage.setItem(cacheKey, JSON.stringify(savedPlan));
                else sessionStorage.removeItem(cacheKey);
            } catch {}
        }

        function selectBays(bays) {
            if (running || !savedPlan) return;
            savedPlan.picked = [...bays];
            persistPlan();
            refreshPlan(true);
        }

        toggleAll.addEventListener('click', () => selectBays(readyRows.map(row => row.bay)));
        resetPicks.addEventListener('click', () => selectBays(savedPlan.suggested));

        function teamCard(row, simulate, available, save, otherRows, size, occupied) {
            const group = element('section', undefined, 'ug-card');
            group.dataset.bay = String(row.bay);
            const head = element('div', undefined, 'ug-head');
            const title = element('label');
            const box = element('input');
            box.type = 'checkbox';
            box.checked = savedPlan.picked.includes(row.bay);
            box.setAttribute('aria-label', '本波选择 ' + describe(row));
            box.addEventListener('change', () => {
                const selected = new Set(savedPlan.picked);
                if (box.checked) selected.add(row.bay);
                else selected.delete(row.bay);
                selectBays(selected);
            });
            group.setAttribute('data-picked', String(box.checked));
            if (!savedPlan.focus) title.append(box);
            title.append(element('strong', (row.bay + 1) + ' 号坑 · ' + UNDERGROUND_THEME_NAMES[row.theme]));
            head.append(title, simulate);
            const names = element('p', undefined, 'ug-names');
            row.team.forEach((mon, i) => {
                if (i) names.append(' · ');
                names.append(mon.name);
                if (mon.loan) names.append(element('span', '借'));
                const lock = savedPlan.locks?.find(item => item.uid === mon.uid);
                if (lock) names.append(element('span', lockKinds[lock.kind]));
            });
            const metrics = element('div', undefined, 'ug-metrics');
            const time = element('span');
            time.append(panelIcon('time'), minutesText(row.duration));
            const hourly = priority.value === 'time';
            const metric = element('span');
            metric.append(element('b', whole(hourly ? row.hourlyValue : row.shardValue)), hourly ? ' 等值/小时' : ' 碎片等值');
            metrics.append(element('span', row.from + ' → ' + row.mean.toFixed(1) + ' 层'), metric, time);
            const more = element('details');
            more.open = !!pits.querySelector('[data-bay="' + row.bay + '"] > details')?.open;
            more.append(element('summary', row.alternative ? '收益与队员详情 · 备选队对比' : '收益与队员详情'), element('p', members(row)));
            if (Array.isArray(row.themeTypes)) {
                const labels = row.themeTypes.map(key => GEODE_TYPE_NAMES[key]).filter(Boolean);
                if (labels.length) more.append(element('p', '主题属性 · ' + labels.join(' / '), 'muted'));
            }
            const guest = row.team.find(mon => mon.loan);
            if (guest) more.append(element('p', '借自 ' + guest.loan.source + ' · 今日可借 1 次 · 模拟时金币、碎片和道具 +' +
                Math.round(guest.loan.bonus * 100) + '%（已计入）', 'egg-shiny'));
            more.append(...yieldDetails(row), element('p', depths(row)), element('p', '到 150 层 ' + row.reached150 + '/' + row.trials +
                ' 次 · 到 200 层 ' + row.reached200 + '/' + row.trials + ' 次', 'muted'));
            const alt = row.alternative;
            if (alt) {
                const comparison = element('details', undefined, 'ug-compare');
                comparison.open = !!pits.querySelector('[data-bay="' + row.bay + '"] .ug-compare')?.open;
                const valid = alt.team.every(available) && !lockedElsewhere(save, {...row, team:alt.team}, size, occupied);
                const conflict = !respectsQuota([alt, ...otherRows], save);
                const delta = (value, digits = 0) => {
                    const n = Number(value.toFixed(digits));
                    return (n > 0 ? '+' : '') + n.toLocaleString('zh-CN');
                };
                const line = (label, item) => element('p', label + ' · ' + item.from + ' → ' + item.mean.toFixed(1) +
                    ' 层 · ' + minutesText(item.duration) + ' · ' + whole(item.shardValue) + ' 碎片等值 · 时均 ' + whole(item.hourlyValue));
                comparison.append(element('summary', '备选队对比 · 各验证 ' + alt.trials + ' 次'),
                    element('p', members(alt)), line('推荐', row), line('备选', alt),
                    element('p', '备选相差 ' + delta(alt.mean - row.mean, 1) + ' 层 · ' +
                        delta((alt.duration - row.duration)/60000, 1) + ' 分钟 · ' +
                        delta(alt.shardValue - row.shardValue, 1) + ' 碎片等值', 'muted'));
                if (!valid || conflict) comparison.append(element('p', !valid ? '备选成员已不可用，仅供比较。' :
                    '备选与其他坑共用成员或好友额度，仅供比较。', 'notice'));
                more.append(comparison);
            } else if (savedPlan.compared) more.append(element('p', '当前限制下没有其他经过复试的队伍。', 'muted'));
            const sendOne = element('button', '只派本坑推荐队');
            sendOne.type = 'button';
            sendOne.dataset.sendOne = String(row.bay);
            sendOne.setAttribute('aria-label', '只派本坑推荐队 · ' + describe(row));
            sendOne.addEventListener('click', () => sendSaved([row]));
            if (!savedPlan.focus) more.append(sendOne);
            group.append(head, names, metrics, more);
            return group;
        }

        function dayPlan(available, attempts, occupied, size, fragment, changed) {
            if (!savedPlan.target || !attempts.remaining || changed) return;
            const remaining = attempts.remaining - readyRows.length;
            const reserves = [];
            const save = readSave();
            for (const team of savedPlan.reserves) {
                if (reserves.length >= remaining) break;
                if (team.every(available) && respectsQuota([...readyRows, ...reserves.map(team => ({team})), {team}], save))
                    reserves.push(team);
            }
            const slots = [...occupied.values()];
            const now = undergroundNow();
            const ends = slots.map(slot => slot.recalled == null && Number.isFinite(slot.end) ? slot.end : now);
            const {suggested, waves, possible, trips} = undergroundSchedule(readyRows, reserves, priority.value,
                savedPlan.target, size, ends, now, savedPlan.resetAt, savedPlan.picked);
            const fixedBays = (savedPlan.locks || []).filter(rule => rule.kind === 'must' &&
                readyRows.some(row => row.bay === rule.bay)).map(rule => rule.bay);
            savedPlan.suggested = [...new Set([...fixedBays, ...suggested])];
            if (!savedPlan.picked) savedPlan.picked = savedPlan.suggested;
            if (!trips) return;
            const heading = '剩余 ' + attempts.remaining + ' 趟 · 已配 ' + trips + ' 队 · 后续预留 ' +
                (trips - pickedRows().length) + ' 队';
            if (trips < attempts.remaining) {
                const missing = attempts.remaining - trips;
                fragment.append(element('p', '还有 ' + missing + ' 趟未配齐，当前可用的 100 级成员不足或无法同队。', 'notice'));
            }
            if (possible < trips) {
                fragment.append(element('p', '按预计用时，重置前可能有 ' + (trips - possible) +
                    ' 趟来不及派出。尽量派满空坑，及时收队。', 'notice'));
            }
            if (!waves.length) {
                fragment.append(element('p', heading, 'muted'));
                return;
            }
            const details = element('details', undefined, 'ug-day');
            details.append(element('summary', heading), element('p',
                '后续按本屏最长用时估算，每次留 5 分钟收队。暂定成员不锁定，领完后按新洞重新配队。', 'muted'));
            for (const [i, round] of waves.entries()) {
                const time = new Date(round.at).toLocaleTimeString('zh-CN', {hour: '2-digit', minute: '2-digit', hour12: false});
                const title = '后续第 ' + (i + 1) + ' 波 · ' + round.teams.length + ' 队 · ' +
                    (round.late ? '可能跨日' : '预计 ' + time + ' 可派');
                details.append(element('strong', title, round.late ? 'notice' : ''));
                for (const team of round.teams) details.append(element('p', team.map(mon => mon.name + (mon.shiny ? ' ✦' : '') + (mon.loan ? '〔借自 ' + mon.loan.source + '〕' : '')).join('、'), 'muted'));
            }
            details.open = !!recommendations.querySelector?.('.ug-day')?.open;
            fragment.append(details);
        }

        let replanTimer;
        function trackReturns(slots, open, attempts) {
            if (savedPlan.focus || !savedPlan.target) return;
            if (slots.length && !savedPlan.waiting) {
                savedPlan.waiting = true;
                persistPlan();
            }
            if (!savedPlan.waiting || slots.length || !open.size || !attempts.remaining || running || replanTimer ||
                view.hidden || document.hidden || !view.getClientRects().length) return;
            const previous = savedPlan;
            replanTimer = setTimeout(() => {
                replanTimer = null;
                if (running || savedPlan !== previous || view.hidden || document.hidden || !view.getClientRects().length) return;
                try {
                    const save = readSave();
                    if (encounterSeed(save) !== previous.owner || gameBuild().build !== previous.build ||
                        dayKey() !== previous.day) return;
                    // Only collecting the wave starts another preview. New loan offers
                    // wait until the player explicitly requests a fresh simulation.
                    if (previous.waiting && !save.under?.slots?.length) {
                        previous.waiting = false;
                        persistPlan();
                        const pool = new Map((previous.loans?.rows || []).filter(row => !row.reason).map(row => [row.uid, row]));
                        start({previousPool: pool});
                    }
                } catch { /* Wait for the next valid save. */ }
            }, 1200);
        }

        function refreshPlan(force = false) {
            if (!force && (view.hidden || document.hidden || !view.getClientRects().length)) return;
            let updateButtons = true;
            try {
                const raw = localStorage.getItem(SAVE_KEY);
                const day = dayKey();
                const {build, problem} = gameBuild();
                if (problem) {
                    readyRows = [];
                    lastBuild = null;
                    pits.replaceChildren();
                    loanBox.replaceChildren();
                    recommendations.replaceChildren();
                    // A visible game counter can still be displayed, but cannot
                    // authorise a departure before the build is verified.
                    const live = document.querySelector('#screen-underground.active #ug-root [data-ug-sum] b')?.textContent;
                    const value = live?.match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);
                    const prefix = value && +value[1] <= +value[2] && +value[2] > 0
                        ? '游戏显示今日剩余 ' + value[1] + '/' + value[2] + ' 趟。' : '今日次数待核对。';
                    const message = prefix + problem;
                    if (board.textContent !== message) board.replaceChildren(element('p', message, 'muted'));
                    return;
                }
                const minute = Math.floor(undergroundNow() / 60000);
                if (!force && lastRaw === raw && lastDay === day && lastBuild === build && lastMinute === minute && lastFriends === friendRevision) {
                    updateButtons = false;
                    return;
                }
                lastFriends = friendRevision;
                lastMinute = minute;
                lastRaw = raw;
                lastDay = day;
                lastBuild = build;
                const save = readSave(raw);
                const key = save?.under ? viewKey(save, day, build, minute) : '';
                if (!force && key && key === lastViewKey) { updateButtons = false; return; }
                lastViewKey = key;
                readyRows = [];
                if (savedPlan && (day !== savedPlan.day || savedPlan.build !== build ||
                    !save?.trainer || encounterSeed(save) !== savedPlan.owner)) {
                    savedPlan = null;
                    loanBox.replaceChildren();
                    persistPlan();
                    recommendations.replaceChildren();
                    status.hidden = true;
                    hint();
                }
                const under = save?.under;
                const attempts = save && undergroundAttempts(save, undergroundNow(), build);
                if (!under || !attempts || (under.slots != null && !Array.isArray(under.slots))) {
                    pits.replaceChildren();
                    board.replaceChildren(element('p', '暂未读取到可用的地下通道，请先确认已解锁探险。', 'muted'));
                    loanBox.replaceChildren();
                    recommendations.replaceChildren();
                    return;
                }
                const slots = under.slots || [];
                paintLocks(save);
                const activeLocks = readLocks(save);
                if (savedPlan && locksChanged(save, savedPlan.locks)) discardLockedPlan();
                const {size, occupied} = bayLayout(under);
                const grid = document.createDocumentFragment();
                const renderGrid = () => {
                    if (force || pits.textContent !== grid.textContent) pits.replaceChildren(grid);
                };
                const shown = new Set(slots.map(slot => slot.theme));
                const open = new Map();
                let changed = false;
                for (let bay = 0; bay < size; bay++) {
                    const slot = occupied.get(bay);
                    const key = slot ? slot.theme : under.next?.[bay];
                    const name = UNDERGROUND_THEME_NAMES[key];
                    const known = name && !shown.has(key);
                    if (!slot && known) {
                        open.set(bay, key);
                        shown.add(key);
                    }
                    const state = slot ? (slot.recalled != null || slot.end <= undergroundNow() ? '待领取' : '已派遣') :
                        !known ? '待确认' : !attempts.remaining ? '次数已用完' : '空闲';
                    const cell = element('div', undefined, 'ug-empty');
                    const nameplate = element('div');
                    nameplate.append(element('strong', (bay + 1) + ' 号坑 · ' + (name || '未知')), element('span', state, 'muted'));
                    const fixed = activeLocks.filter(rule => rule.bay === bay && rule.kind === 'must').length;
                    const keeps = activeLocks.filter(rule => rule.bay === bay && rule.kind === 'keep').length;
                    if (fixed || keeps) nameplate.append(element('span', [fixed && '必带 ' + fixed, keeps && '预留 ' + keeps].filter(Boolean).join(' · '), 'egg-shiny'));
                    cell.append(nameplate);
                    if (open.has(bay) && attempts.remaining) {
                        const simulate = element('button', '单独模拟');
                        simulate.type = 'button';
                        simulate.dataset.simBay = String(bay);
                        simulate.setAttribute('aria-label', '单独模拟 ' + (bay + 1) + ' 号坑 · ' + name);
                        simulate.addEventListener('click', () => {
                            if (!running) start({focus: {bay, theme: key}, refreshLoans: true});
                        });
                        cell.append(simulate);
                    }
                    grid.append(cell);
                }
                const heading = element('div', undefined, 'ug-counts');
                const trips = element('span', '今日剩余 ');
                trips.append(element('b', attempts.remaining + '/' + attempts.limit), ' 趟');
                const free = element('span', '空闲坑位 ');
                free.append(element('b', (size - slots.length) + '/' + size));
                heading.append(trips, free);
                const desc = element('div');
                desc.append(heading);
                const ends = slots.filter(slot => slot.recalled == null && Number.isFinite(slot.end)).map(slot => slot.end);
                if (ends.length && Math.max(...ends) > undergroundNow()) {
                    const latest = new Date(Math.max(...ends)).toLocaleTimeString('zh-CN', {hour: '2-digit', minute: '2-digit', hour12: false});
                    desc.append(element('p', '在途队伍最晚约 ' + latest + ' 结束。', 'muted'));
                }
                if (open.size < size - slots.length) desc.append(element('p', '有洞名尚未确认，请打开游戏的地下通道探险页后再模拟。', 'muted'));
                if (board.textContent !== desc.textContent) board.replaceChildren(desc);
                if (!savedPlan) {
                    renderGrid();
                    return;
                }
                const focus = savedPlan.focus;
                if (focus && (open.get(focus.bay) !== focus.theme || !attempts.remaining)) {
                    renderGrid();
                    savedPlan = null;
                    persistPlan();
                    recommendations.replaceChildren();
                    loanBox.replaceChildren();
                    if (!running?.sending) {
                        output.textContent = !attempts.remaining ? '今日探险次数已用完。' :
                            '指定坑已占用或主题已变化，请重新选择空闲坑。';
                    }
                    return;
                }
                const used = under.day === day && under.used;
                const roster = new Map();
                for (const entry of (save.fmt === 2 ? save.mz?.m : save.mons) || []) {
                    const meta = Array.isArray(entry) ? entry[7] : entry;
                    if ((meta?.level ?? entry[2]) === 100) roster.set(meta?.uid ?? entry[0], meta?.id ?? entry[1]);
                }
                const busy = new Set((save.candy?.run?.mons || []).map(mon => mon.src));
                for (const slot of slots) for (const uid of slot.team ?? slot.mons?.map(mon => mon.uid) ?? []) busy.add(uid);
                const fragment = document.createDocumentFragment();
                trackReturns(slots, open, attempts);
                const available = mon => !used?.[mon.uid] && !busy.has(mon.uid) &&
                    (mon.loan ? sameLoan(save, mon.loan, day) : roster.get(mon.uid) === mon.id);
                if (savedPlan.loans) {
                    const info = {...savedPlan.loans, rows: savedPlan.loans.rows.map(row => {
                        if (used?.[row.uid] || (save.fl?.day === day && save.fl.used?.[row.uid]))
                            return {...row, used: true, reason: '今日已用'};
                        return !row.reason && !sameLoan(save, row, day) ? {...row, reason: '当前不可借'} : row;
                    })};
                    const state = element('div');
                    showLoans(state, info, true);
                    if (state.textContent !== loanBox.textContent) showLoans(loanBox, info, true);
                }
                const planned = new Set(savedPlan.plan.map(row => row.bay));
                for (const row of savedPlan.plan) {
                    if (occupied.has(row.bay)) continue;
                    if (open.get(row.bay) !== row.theme || !row.team.every(available) ||
                        !followsLocks(row, savedPlan.locks || []) || lockedElsewhere(save, row, size, occupied)) {
                        changed = true;
                        continue;
                    }
                    if (readyRows.length < attempts.remaining) readyRows.push(row);
                }
                const newHoles = !focus && [...open.keys()].some(bay => !planned.has(bay) && savedPlan.occupied?.includes(bay));
                dayPlan(available, attempts, occupied, size, fragment, changed || newHoles);
                savedPlan.picked ??= [];
                const first = pickedRows()[0];
                if (attempts.remaining && (changed || newHoles)) {
                    fragment.append(element('p', focus ? '队员已变化，请重新点该坑的「单独模拟」。' :
                        replanTimer ? '已收齐队伍，即将按新洞窟续算。' : '主题或队员已变，点「模拟本波」按当前洞窟续排。', 'notice'));
                } else if (!attempts.remaining) {
                    fragment.append(element('p', '今日探险次数已用完。', 'muted'));
                } else if (!first && slots.length && !readyRows.length) {
                    fragment.append(element('p', '本波已派出。保持此面板打开，领完后自动续算。', 'muted'));
                } else if (!running && readyRows.length) {
                    if (!focus && slots.length) fragment.append(element('p', '全部领取后，打开此面板可自动续算。', 'muted'));
                    const active = new Set(save.road || []);
                    if (pickedRows().some(row => row.team.some(mon => active.has(mon.uid)))) {
                        fragment.append(element('p', '有队员正在战斗，出发时请在游戏里确认是否让它离队。', 'notice'));
                    }
                }
                for (const row of readyRows) {
                    const cell = grid.children[row.bay];
                    const simulate = cell?.querySelector('[data-sim-bay]');
                    if (simulate) cell.replaceWith(teamCard(row, simulate, available, save,
                        readyRows.filter(other => other !== row), size, occupied));
                }
                renderGrid();
                if (force || recommendations.textContent !== fragment.textContent) recommendations.replaceChildren(fragment);
            } catch {
                readyRows = [];
                pits.replaceChildren();
                board.replaceChildren();
                recommendations.textContent = '暂时无法核对存档，请稍后再试。';
            } finally {
                if (updateButtons) updateActions();
            }
        }
        function remember(run, data) {
            const {focus, day, owner, build, locks} = run.identity;
            const save = readSave();
            if (!save?.under || gameBuild().build !== build || dayKey() !== day ||
                encounterSeed(save) !== owner || locksChanged(save, locks))
                throw Error('日期、存档、队员锁定或游戏版本已变化，请重新模拟。');
            refreshPlan(true);
            const before = savedPlan;
            const kept = run.kept;
            if (kept.length && (before !== run.previous || kept.some(row => !readyRows.includes(row))))
                throw Error('保留的队伍已变化，未替换原方案。');
            const plan = [...kept, ...data.plan];
            const attempts = undergroundAttempts(save, undergroundNow(), build);
            if (!attempts || plan.length > attempts.remaining || !respectsQuota(plan, save))
                throw Error('队员、可用次数或好友额度已变化，未替换原方案。');
            if (kept.length) {
                const order = new Map(before.plan.map((row,i) => [row.bay, i]));
                plan.sort((a,b) => (order.get(a.bay) ?? Infinity) - (order.get(b.bay) ?? Infinity));
            }
            const single = focus && !kept.length;
            const eligible = kept.length ? plan : data.results.filter(row => row.team);
            const target = !single && {
                value: eligible.reduce((sum, row) => sum + row.shardValue, 0) / eligible.length,
                duration: Math.max(...plan.map(row => row.duration)),
            };
            const initial = plan.slice(0,1).map(row => row.bay);
            const picked = kept.length ? before.picked.filter(bay => plan.some(row => row.bay === bay)) : single ? initial : null;
            if (kept.length && !before.plan.some(row => row.bay === focus.bay)) picked.push(focus.bay);
            savedPlan = {...run.identity, compared:true, focus:single ? focus : null,
                approximate:!!run.identity.approximate || !!(kept.length && before.approximate), plan, numbers:data.numbers,
                target, loans:data.loans, reserves:data.reserves || [], resetAt:data.resetAt, suggested:initial, picked};
            refreshPlan(true);
            if (!savedPlan || !plan.every(row => readyRows.includes(row))) {
                savedPlan = before;
                refreshPlan(true);
                throw Error('主题或队员在模拟期间变化，未替换原方案。');
            }
            persistPlan();
        }
        try {
            savedPlan = JSON.parse(sessionStorage.getItem(cacheKey));
            if (!savedPlan?.plan?.length || savedPlan.priority !== priority.value) savedPlan = null;
            refreshPlan(true);
        } catch { savedPlan = null; }
        priority.addEventListener('change', () => {
            explainMode();
            loanBox.replaceChildren();
            savedPlan = null;
            readyRows = [];
            status.hidden = true;
            recommendations.replaceChildren();
            refreshPlan(true);
            hint();
            try { sessionStorage.removeItem(cacheKey); } catch {}
            try { localStorage.setItem(priorityKey, priority.value); } catch {}
        });
        const visibility = new MutationObserver(() => { lastRaw = null; refreshPlan(); });
        for (const node of [view, view.closest('.feature'), view.closest('.panel')]) {
            if (node) visibility.observe(node, {attributes: true, attributeFilter: ['hidden']});
        }
        document.addEventListener('visibilitychange', () => { lastRaw = null; refreshPlan(); });
        setInterval(() => refreshPlan(), 2000);

        function members({team}) {
            return team.map(mon => `${mon.name} Lv.${mon.level}` +
                (mon.rank ? ` 阶${mon.rank}` : '') + (mon.shiny ? ' ✦' : '') + (mon.loan ? '〔借〕' : '')).join('、');
        }

        // Plans saved by 1.3.37 and partial previews lack the picker's Pokédex numbers.
        // These numbers only filter the grid. setPickerTeam still checks the exact UID.
        function savedNumbers() {
            const save = readSave();
            const numbers = Object.create(null);
            for (const entry of (save.fmt === 2 ? save.mz?.m : save.mons) || []) {
                const meta = Array.isArray(entry) ? entry[7] : entry;
                const id = meta?.id ?? entry[1];
                const uid = meta?.uid ?? entry[0];
                const mega = isMegaDexId(id);
                numbers[uid] = id < 1000 ? id : id === 90025 || id === 90125 || id === 90225 ? 25 :
                    mega ? Math.floor((id - 70000) / 10) : Math.floor(id / 100);
            }
            return numbers;
        }

        function sendSaved(rows, wave = false) {
            if (running || !rows.length || !savedPlan || rows.some(row => !readyRows.includes(row))) return;
            start({saved: {plan: rows.slice(), identity:savedPlan, wave}});
        }

        sendWave.addEventListener('click', () => sendSaved(pickedRows(), true));
        button.addEventListener('click', () => start({refreshLoans: true}));
        async function start({saved, focus, previousPool, refreshLoans = false}) {
            clearTimeout(replanTimer);
            replanTimer = null;
            if (running) {
                const message = running.checking ? '已取消核对，没有提交派遣。' :
                    running.sending ? '已停止后续派遣。已提交的队伍请在游戏内查看。' : '已停止模拟，保留仍可用的原方案。';
                finish(running);
                status.hidden = false;
                status.textContent = message;
                output.replaceChildren();
                return;
            }
            if (saved && automation.owner) {
                status.hidden = false;
                status.textContent = '请先停止其他自动任务，再派遣。';
                return;
            }
            const run = {controller: new AbortController(), sending: !!saved, feature: 'underground'};
            if (saved) automation.owner = 'underground';
            running = run;
            lockBox.open = false;
            priority.disabled = true;
            runningPreviews.add(run);
            updateActions();
            status.hidden = true;
            if (saved) {
                run.identity = saved.identity;
                if (run.identity.focus) output.replaceChildren();
                run.checking = true;
                button.textContent = '取消核对';
                status.hidden = false;
                const borrowed = saved.plan.some(row => row.team.some(mon => friendUID(mon.uid)));
                status.textContent = borrowed ? '正在核对好友借用资格…' : '正在核对模拟结果…';
                try {
                    // Acquire the UI lock before the first await. A cancelled request
                    // can finish refreshing friends but cannot send a single team.
                    if (borrowed) await ensureFriends();
                    if (running !== run) return;
                    refreshPlan(true);
                    const selected = pickedRows();
                    const checked = !saved.wave || selected.length === saved.plan.length && selected.every((row,i) => row === saved.plan[i]);
                    if (view.hidden || document.hidden || !view.getClientRects().length)
                        throw Error('派遣页已关闭。');
                    if (automation.owner !== 'underground' || savedPlan !== saved.identity || !checked ||
                        saved.plan.some(row => !readyRows.includes(row)) || !respectsQuota(saved.plan, readSave()))
                        throw Error('待派队伍或好友额度已变化，请核对最新列表。');
                    run.checking = false;
                    button.textContent = '停止后续派遣';
                    status.textContent = '正在打开地下通道…';
                    await openExpeditions(run);
                    if (running !== run) return;
                    await sendTeams(run, {plan:saved.plan, numbers:saved.identity.numbers || savedNumbers()}, status);
                } catch (error) {
                    if (running === run) status.textContent = '已停止派遣。' + error.message;
                } finally {
                    if (running === run) finish(run);
                }
                return;
            }
            refreshPlan(true);
            run.previous = savedPlan;
            run.kept = focus ? readyRows.filter(row => row.bay !== focus.bay) : [];
            scroll.scrollTop = 0;
            toolbar.after(output);
            button.textContent = '停止模拟';
            output.replaceChildren(element('p', '正在读取存档和战斗规则…', 'muted'));
            try {
                const {build, problem} = gameBuild();
                if (problem) throw Error(problem);
                const native = UNDERGROUND_TEAM_BUILDS.get(build);
                if (!native) throw Error('此游戏构建的配队模拟尚未核对。');
                if (refreshLoans) {
                    output.textContent = '正在读取好友借用名单…';
                    await ensureFriends();
                }
                if (running !== run) return;
                const raw = localStorage.getItem(SAVE_KEY);
                if (!raw) throw Error('找不到本机游戏存档。');
                const initial = JSON.parse(raw);
                const latest = loanSnapshot(initial);
                const friends = previousPool && latest ? latest.filter(card => {
                    const old = previousPool.get('f:' + card.from + ':' + card.u);
                    return old && old.since === card.since && old.id === card.id;
                }) : latest;
                const day = dayKey();
                const locks = readLocks(initial);
                run.identity = {owner: encounterSeed(initial), day, build, focus, locks, priority: priority.value,
                    occupied: initial.under?.slots?.map(slot => slot.bay) || []};
                const now = undergroundNow();
                const held = run.kept.map(row => ({bay:row.bay, theme:row.theme,
                    team:row.team.map(mon => ({uid:mon.uid, id:mon.id, since:mon.loan?.since}))}));
                if (held.length && (savedPlan !== run.previous || !respectsQuota(run.kept, initial)))
                    throw Error('其他坑的队伍或好友额度已变化，请重新核对。');
                const signature = await previewKey(initial, run.identity, friends, held);
                if (running !== run) return;
                const cached = previews.get(signature);
                let drawnAt = -Infinity;
                const receive = data => {
                    if (running !== run) return;
                    if (data.type === 'retry') {
                        output.textContent = data.message;
                        return;
                    }
                    if (data.type === 'loans') {
                        if (!savedPlan) showLoans(loanBox, data.info, true);
                        return;
                    }
                    if (data.type === 'partial') {
                        output.textContent = '正在给后续主题分配成员，模拟完成后可直接派遣。';
                        return;
                    }
                    if (data.type === 'progress') {
                        const clock = performance.now();
                        if (document.hidden || view.hidden || !view.getClientRects().length || clock - drawnAt < 85) return;
                        drawnAt = clock;
                        const name = UNDERGROUND_THEME_NAMES[data.theme];
                        const teams = data.phase === '初筛'
                            ? ` · 初筛 ${data.tested}/${data.totalTeams} 队 · ${data.step} 层出发 × ${data.screenTrials} 次`
                            : data.phase ? ` · ${data.phase} ${data.step}/${data.totalSteps}` : '';
                        const target = focus ? describe(focus) : `${name} · ${data.index + 1}/${data.total} 个主题`;
                        output.replaceChildren(element('p', `正在模拟 ${target}${teams}`, 'muted'));
                        return;
                    }
                    output.replaceChildren();
                    if (data.type === 'error') output.append(element('p', data.message, 'notice'));
                    else {
                        const {best, results, unknown, available} = data;
                        try { remember(run, data); }
                        catch (error) {
                            output.textContent = error.message;
                            finish(run);
                            return;
                        }
                        if (previews.size >= 4 && !cached) previews.delete(previews.keys().next().value);
                        previews.set(signature, {data, approximate:!!run.identity.approximate});
                        const notes = [];
                        if (cached) notes.push('条件未变，复用上次结果');
                        if (run.kept.length) notes.push('只重算 ' + (focus.bay + 1) + ' 号坑，保留其他 ' + run.kept.length + ' 队和勾选');
                        if (notes.length) {
                            status.hidden = false;
                            status.textContent = notes.join(' · ') + '。';
                        }
                        if (focus) {
                            finish(run);
                            return;
                        }
                        const comparison = element('details');
                        comparison.append(element('summary', '查看各主题单独收益（可能共用成员）'));
                        for (const item of results) {
                            field(comparison, describe(item) + '　', item.team ? depths(item) : '没有找到可上场的三人队');
                            if (item.team) comparison.append(...yieldDetails(item), element('p', members(item), 'muted'));
                        }
                        output.append(comparison);
                        const count = data.plan.length;
                        const reason = count >= results.length ? '' : count >= data.attempts ?
                            ' · 已按今日剩余次数安排' : ' · 其余主题缺少可组合的成员';
                        comparison.append(element('p', '本屏共配出 ' + count + ' 队，队员不重复' + reason +
                            '。每队验证 ' + best.trials + ' 次，已计起始层加成和跳层损失。至尊计入总数，均为平均预估，不含里程碑和重复石板兑换。', 'muted'));
                        if (unknown) output.append(element('p', `${unknown} 个空槽没有可确认的主题，未纳入本次模拟。`, 'muted'));
                    }
                    finish(run);
                };
                if (cached) {
                    run.identity.approximate = cached.approximate;
                    receive(cached.data);
                    return;
                }
                const {bundle, names} = await battleAssets(build, native, run.controller.signal);
                if (running !== run) return;
                startUndergroundPreview(run, native, bundle, {raw, now, friends, focus, names, locks, held,
                    priority:run.identity.priority}, receive);
            } catch (error) {
                if (running !== run) return;
                output.replaceChildren(element('p', error.message, 'notice'));
                finish(run);
            }
        }
    }

    function undergroundNow() {
        const clock = Number(localStorage.getItem('pokecatch.clock'));
        return Math.max(Date.now(), Number.isFinite(clock) ? clock : 0);
    }

    function undergroundAttempts(save, now, build) {
        // Older versions gave two more trips for the last bay. An unrecognised
        // version is never evidence that the old bonus applies.
        if (!VERIFIED_BUILDS.has(build)) return null;
        const under = save?.under;
        const badges = save?.adv?.badges;
        if (Array.isArray(badges) ? !badges.includes('Forêt') : !under) return null;
        const extra = under?.extra ?? 0;
        if (!isCounter(extra)) return null;
        const limits = KALOS_BUILDS.has(build) ? [8, 9, 10, 10] : [8, 9, 10, 12];
        const limit = limits[Math.min(extra, limits.length - 1)];
        const {year, month, day} = parisDateParts(now);
        const used = under?.day === `${year}-${month}-${day}` ? under.sent : 0;
        return isCounter(used) ? {limit, remaining: Math.max(0, limit - used)} : null;
    }

    function mountUnderground(view, automation) {
        view.classList.add('underground');
        const tabs = element('nav', undefined, 'ug-tabs');
        tabs.setAttribute('aria-label', '地下通道功能');
        const team = element('div', undefined, 'ug-team');
        const preview = element('div', undefined, 'ug-scroll ug-progress');
        const geode = element('div', undefined, 'ug-scroll');
        const progressBar = element('div', undefined, 'ug-progress-head');
        const attemptsText = element('span', undefined, 'muted');
        const refresh = element('button', '刷新进度', 'ug-progress-refresh');
        refresh.type = 'button';
        const output = element('div', undefined, 'output');
        attemptsText.setAttribute('role', 'status');
        progressBar.append(element('strong', '当前掉落'), attemptsText, refresh);
        preview.append(progressBar, output);
        const predict = mountGeodeForecast(geode);
        const pages = {team, progress: preview, geode};
        function selectPage(key) {
            for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.dataset.ugPage === key));
            for (const [id, page] of Object.entries(pages)) page.hidden = id !== key;
            if (key === 'progress') refresh.click();
            if (key === 'geode') predict.click();
        }
        for (const [key, text] of [['team', '配队派遣'], ['progress', '队伍进度'], ['geode', '晶洞预测']]) {
            const tab = element('button', text);
            tab.type = 'button';
            tab.dataset.ugPage = key;
            tab.addEventListener('click', () => selectPage(key));
            tabs.append(tab);
        }
        view.append(tabs, team, preview, geode);
        selectPage('team');
        mountUndergroundTeams(team, automation);

        const exact = new Intl.NumberFormat('zh-CN');
        const compact = new Intl.NumberFormat('zh-CN', {notation:'compact', maximumFractionDigits:1});
        const lootGroups = [
            ['晶洞', ['geode']], ['糖果', ['candy']], ['资源', ['shards','money']],
            ['化石', ['fossil']], ['石板', ['plate']], ['道具', ['item']],
        ];
        function progressSummary(name, progress, now, rows) {
            const {completed, floors, from, end, recalled} = progress;
            const summary = element('summary');
            const heading = element('span', undefined, 'ug-run-title');
            const day = new Date(end);
            const clock = day.toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit', hour12:false});
            const time = (day.toDateString() === new Date(now).toDateString() ? '' :
                (day.getMonth() + 1) + '/' + day.getDate() + ' ') + clock;
            const state = recalled != null ? '已召回' : end <= now ? '已结束' : time + ' 结束';
                const floorText = completed < from ? (floors < from ? '未通过起始层' : from + ' 层出发') :
                (from > 1 ? from + ' → ' : '') + completed + ' / ' + floors + ' 层';
            const status = element('span', state, recalled != null || end <= now ? 'ug-run-done' : '');
            status.title = '预计结束 ' + day.toLocaleString();
            heading.append(element('strong', name), element('span', floorText), status, panelIcon('right'));
            const track = element('span', undefined, 'ug-run-track');
            const bar = element('span');
            const length = floors - from + 1;
            const fraction = length > 0 ? Math.max(0, completed - from + 1) / length : 0;
            track.setAttribute('role', 'progressbar');
            track.setAttribute('aria-label', name + ' 探险进度');
            track.setAttribute('aria-valuenow', String(Math.round(100 * fraction)));
            track.setAttribute('aria-valuetext', '第 ' + from + ' 层出发，已通过 ' + Math.max(0, completed - from + 1) +
                ' 层，计划共 ' + Math.max(0, length) + ' 层');
            bar.style.width = (100 * fraction) + '%';
            track.append(bar);
            summary.append(heading, track);
            const metrics = element('span', undefined, 'ug-run-stats');
            const main = [['geode','晶洞'], ['shards','碎片'], ['candy','糖果'], ['money','金币']];
            if (rows.some(row => row.current && main.some(([key]) => row.category === key))) {
                for (const [key, label] of main) {
                    const n = rows.reduce((sum, row) => sum + (row.category === key ? row.current : 0), 0);
                    const stat = element('span');
                    stat.title = label + ' ' + exact.format(n);
                    stat.append(element('span', label), element('b', n >= 10000 ? compact.format(n) : exact.format(n)));
                    metrics.append(stat);
                }
            } else {
                const extras = rows.filter(row => row.current);
                const note = lootGroups.flatMap(([title, keys]) => {
                    const n = extras.reduce((sum, row) => sum + (keys.includes(row.category) ? row.current : 0), 0);
                    return n ? [title + ' × ' + n] : [];
                }).join('　') || '暂无掉落';
                metrics.append(element('span', note, 'ug-run-none'));
            }
            summary.append(metrics);
            return summary;
        }

        function showLoot(group, slot, progress, rows, name, prior) {
            const {completed, floors, from, recalled} = progress;
            const tools = element('div', undefined, 'ug-run-tools');
            const compare = element('button', '模拟召回', 'ug-compare');
            compare.type = 'button';
            compare.setAttribute('aria-expanded', 'false');
            tools.append(element('span', '第 ' + from + ' 层出发'));
            if (floors > from) tools.append(compare);
            group.append(tools);
            const guest = Array.isArray(slot.mons) && slot.mons.find(mon => mon?.lent);
            if (guest || slot.fb > 0) {
                const source = String(guest?.lent?.name || '好友').split('#')[0];
                group.append(element('p', '借用 ' + source + ' · 领取时金币、碎片和道具 +' +
                    Math.round((slot.fb || 0) * 100) + '%', 'ug-run-friend'));
            }
            const control = element('label', undefined, 'ug-floor-choice');
            const floor = element('input');
            floor.type = 'number';
            floor.min = String(from);
            floor.max = String(floors);
            floor.step = '1';
            floor.inputMode = 'numeric';
            floor.value = String(Math.min(floors, Math.max(from, completed)));
            control.append(document.createTextNode('模拟到第 '), floor, document.createTextNode(' 层召回'));
            const invalid = element('p', '请输入 ' + from + ' 至 ' + floors + ' 之间的整数。', 'notice');
            invalid.setAttribute('role', 'alert');
            control.hidden = invalid.hidden = true;
            if (floors > from) group.append(control, invalid);

            const table = element('table', undefined, 'ug-loot-table');
            table.setAttribute('aria-label', '原始掉落对比');
            const head = table.createTHead().insertRow();
            const target = element('th');
            const current = element('th', recalled != null ? '召回时' : '当前');
            head.append(element('th', name), current, target);
            const sections = [];
            for (const [title, keys] of lootGroups) {
                const items = rows.filter(row => keys.includes(row.category));
                if (!items.length) continue;
                if (keys[0] === 'geode') items.sort((a,b) => b.tier - a.tier);
                if (keys.length > 1) items.sort((a,b) => keys.indexOf(a.category) - keys.indexOf(b.category));
                const body = table.createTBody();
                const category = element('th', title);
                category.scope = 'rowgroup';
                category.className = 'ug-loot-group';
                body.insertRow().append(category);
                const cells = [];
                for (const row of items) {
                    const line = body.insertRow();
                    const label = element('th');
                    label.scope = 'row';
                    if (row.description) {
                        const info = element('details');
                        info.append(element('summary', row.label), element('span', row.description, 'muted'));
                        if (prior?.items.has(row.label)) info.open = true;
                        label.append(info);
                    } else label.textContent = row.label;
                    if (row.category === 'geode' && row.tier >= 3) label.className = 'ug-loot-rare';
                    const value = element('td', row.current ? exact.format(row.current) : '–');
                    const other = element('td');
                    line.append(label, value, other);
                    cells.push({row, line, other});
                }
                sections.push({body, category, cells});
            }
            const empty = element('p', '暂无掉落', 'muted');
            group.append(table, empty);
            function updateComparison() {
                const simulate = !control.hidden;
                const valid = !simulate || (floor.value !== '' && floor.validity.valid);
                const at = simulate ? floor.valueAsNumber : floors;
                const single = !simulate && completed === floors;
                invalid.hidden = valid;
                floor.setAttribute('aria-invalid', String(!valid));
                current.textContent = recalled != null ? '召回时' : single ? '合计' : '当前';
                target.hidden = single;
                target.textContent = simulate ? (valid ? '第 ' + at + ' 层' : '模拟') : recalled != null ? '原预计' : '全程';
                let any = false;
                for (const {body, category, cells} of sections) {
                    category.colSpan = single ? 2 : 3;
                    let visible = false;
                    for (const {row, line, other} of cells) {
                        const count = valid ? (simulate ? undergroundLootAt(row, at) : row.total) : 0;
                        other.hidden = single;
                        other.textContent = count ? exact.format(count) : '–';
                        line.hidden = !row.current && !count;
                        if (!line.hidden) visible = true;
                    }
                    body.hidden = !visible;
                    if (visible) any = true;
                }
                empty.hidden = any || !valid;
                table.hidden = !any;
            }
            compare.addEventListener('click', () => {
                control.hidden = !control.hidden;
                compare.textContent = control.hidden ? '模拟召回' : '返回全程';
                compare.setAttribute('aria-expanded', String(!control.hidden));
                updateComparison();
            });
            floor.addEventListener('input', updateComparison);
            if (prior?.simulate && floors > from) {
                floor.value = prior.value;
                control.hidden = false;
                compare.textContent = '返回全程';
                compare.setAttribute('aria-expanded', 'true');
            }
            updateComparison();
        }

        function renderSlot(slot, index, now, build, opened) {
            const bay = Number.isSafeInteger(slot?.bay) ? slot.bay : index;
            const theme = UNDERGROUND_THEME_NAMES[slot.theme] ?? String(slot.theme ?? '未知');
            const name = (bay + 1) + ' 号坑 · ' + theme;
            const group = element('details', undefined, 'ug-run');
            group.dataset.run = [bay, slot.start, slot.theme].join('/');
            const prior = opened.get(group.dataset.run);
            try {
                const progress = undergroundProgress(slot, now);
                const rows = summarizeUndergroundLoot(progress.loot, progress.floors, build, true);
                for (const row of rows) row.current = undergroundLootAt(row, progress.completed);
                group.append(progressSummary(name, progress, now, rows));
                function expand() {
                    if (!group.open || group.children.length > 1) return;
                    showLoot(group, slot, progress, rows, name, prior);
                }
                group.addEventListener('toggle', expand);
                if (prior?.open) {
                    group.open = true;
                    expand();
                }
            } catch (error) {
                group.append(element('summary', name), element('p', error.message, 'notice'));
                group.open = true;
            }
            return group;
        }

        let progressOwner;
        refresh.addEventListener('click', () => {
            const opened = new Map();
            for (const group of output.querySelectorAll('.ug-run')) {
                const choice = group.querySelector('.ug-floor-choice');
                opened.set(group.dataset.run, {
                    open: group.open,
                    simulate: !!choice && !choice.hidden,
                    value: choice?.querySelector('input')?.value,
                    items: new Set([...group.querySelectorAll('table details[open] > summary')].map(el => el.textContent)),
                });
            }
            let position = preview.scrollTop;
            attemptsText.textContent = '';
            output.replaceChildren();
            try {
                const {build, problem} = gameBuild();
                if (!build) throw new Error(problem);
                if (!['ed6f25e306', 'b2ce9ed48e', '8e590d99d0', '6e904dfeb4', '232b9ccbdc', '93f960a5ee', 'adfde98d5a', '2ad60114f3', '8ef57ae2e4', '355cbfe644', 'c6e894e455', 'f0f2fa4e23', 'f382fb907a', 'e7d3b7b937', '6cf4932077', 'd9070633e4', '79501d32e8', '95859f460f', 'fa3dcbd8be', 'f203bbb4dc', '034c45c134', 'e530fce102', 'fa7b96559e', '92755728eb', 'd20503364b', '3436114ef2', '9f43635c66', '37a8208445', '4eaade859c', 'a41f22be20', '55e31666b6', '4bd0f36131', '6b99d81123', 'a4eb46b02e', '05fe34b6d4', '19aec1c39b', '6a9833760e', '451f56eae2', '8735c5e80f', 'b695578207', '90a6c5cd92', '9b948e175f', '7b8dd08ea8', '6f2c3ea644', 'be9b7301f7', 'f357727372', '8820ddabc4', '97fdc92520', '8154cba652', 'fa3f4f3376', '73dc76a357', 'bd2af65dff', '5d38d857f1', '04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) {
                    throw new Error('此游戏构建的地下通道存档尚未核对。');
                }
                const raw = localStorage.getItem(SAVE_KEY);
                if (raw === null) throw new Error('找不到本机游戏存档。');
                const save = pcSnapshot(raw);
                const owner = trainerKey(save);
                if (!owner || owner !== progressOwner) {
                    position = 0;
                    opened.clear();
                }
                progressOwner = owner;
                const slots = save?.under?.slots;
                if (slots != null && !Array.isArray(slots)) throw new Error('地下通道槽位格式无法识别。');
                const now = undergroundNow();
                const attempts = undergroundAttempts(save, now, build);
                if (attempts) attemptsText.textContent = '今日剩余 ' + attempts.remaining + '/' + attempts.limit + ' 次';
                if (!slots?.some(Boolean)) {
                    output.append(element('p', attempts?.remaining === 0 ? '今日探险次数已用完。' :
                        '没有已出发的探险。', 'muted'));
                    return;
                }
                slots.forEach((slot, index) => {
                    if (slot) output.append(renderSlot(slot, index, now, build, opened));
                });
                output.append(element('p', '未计好友加成，石板转换和化石异色以领取为准。', 'muted'));
                preview.scrollTop = position;
            } catch (error) {
                output.append(element('p', error.message, 'notice'));
            }
        });
    }

    const isMegaDexId = id => id >= 70000 && id < 80000 && id !== 72001 && KALOS_NO_EGGS.has(id);

    const UNOWN_SHINY_BUILDS = new Set(['fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);

    // Like Game.shinyGot, a recorded form also counts for its base, but not for sibling forms.
    function shinyFamilyDex(dex, build) {
        const caught = new Set();
        for (const [key, entry] of Object.entries(dex)) {
            if (!(Array.isArray(entry) ? entry[3] : entry?.shiny)) continue;
            const id = Number(key);
            caught.add(id);
            if (isMegaDexId(id)) caught.add(Math.floor((id - 70000) / 10));
            else if (id >= 20101 && id <= 20127) {
                if (UNOWN_SHINY_BUILDS.has(build)) caught.add(201);
            } else if (id >= 10000 && id < 80000) caught.add(Math.floor(id / 100));
        }
        return caught;
    }

    function markShinyFamily(chain, caught) {
        const missing = new Set();
        // The Pokédex toggles the hero in place. Its evolution sprites and the
        // global dex filter do not indicate which variant is being viewed.
        const dexCard = chain.closest('.dexcard');
        const shiny = chain.closest('.mon-card') ? !!dexCard?.querySelector('.dc-twait') :
            !!dexCard?.querySelector('.dc-hero .dc-shiny[aria-pressed="true"]');
        const current = chain.querySelector('.evo.cur[data-evo]');
        // A Mega edge and a family-only link both use the dotted no-evo arrow.
        function evolves(arrow, target) {
            return arrow?.classList.contains('arrow') && target?.matches('.evo[data-evo]') &&
                (!arrow.classList.contains('no-evo') || isMegaDexId(Number(target.dataset.evo)));
        }
        function visit(card) {
            const id = Number(card.dataset.evo);
            if (!id) return;
            if (card !== current && !caught.has(id)) missing.add(card);
            const next = card.nextElementSibling;
            if (next?.classList.contains('evo-branches')) {
                for (const branch of next.children) follow(branch.firstElementChild);
            } else follow(next);
        }
        function follow(arrow) {
            const target = arrow?.nextElementSibling;
            if (evolves(arrow, target)) visit(target);
        }
        if (caught && current && shiny) {
            // Start at the common ancestor so a card on one branch can see the others.
            let root = current;
            while (evolves(root.previousElementSibling, root)) {
                const arrow = root.previousElementSibling;
                const parent = arrow.previousElementSibling ||
                    (arrow.parentElement.matches('.evo-branch') && arrow.parentElement.parentElement.previousElementSibling);
                if (!parent || !parent.matches('.evo[data-evo]') || !Number(parent.dataset.evo)) break;
                root = parent;
            }
            visit(root);
        }
        for (const mark of chain.querySelectorAll('.pc-shiny-missing')) {
            if (!missing.delete(mark.parentElement)) mark.remove();
        }
        for (const card of missing) {
            const mark = element('i', '×', 'pc-shiny-missing');
            mark.setAttribute('role', 'img');
            mark.setAttribute('aria-label', '异色图鉴未收集');
            card.append(mark);
        }
    }

    function mountPokemonBadges() {
        const selector = '.pc-cell[data-uid], #team-mini .slot[data-uid], #team-slots .slot[data-uid], #evt-team .slot[data-uid]';
        let underground, eventTeams;
        const tastes = new Map();
        const stats = ['atk', 'def', 'spa', 'spd', 'spe'];
        function hasTaste(taste) {
            // Match TASTES.valid on load and the detail tile's natureOf(...).up.
            if (!stats.includes(taste?.h) || !Number.isFinite(+(taste.n || 0))) return false;
            const ups = Object.keys(taste.up || {});
            return ups.length > 0 && ups.length <= 2 && ups.every(key =>
                stats.includes(key) && key !== taste.h && taste.up[key] > 0 && taste.up[key] <= 25.000001);
        }
        let showTaste = true;
        const labels = {atk:'攻击', def:'防御', spa:'特攻', spd:'特防', spe:'速度'};
        const short = {atk:'攻', def:'防', spe:'速'};
        function updateTaste(card, uid) {
            const taste = showTaste && tastes.get(uid);
            const badge = card.querySelector(':scope > .pc-taste-badge');
            if (!taste) {
                badge?.remove();
                return;
            }
            const key = JSON.stringify([uid, taste.up, taste.h]);
            if (badge?.dataset.key === key) return;
            // Leave the native level, XP, icons and battle status untouched.
            const marker = badge || element('span', '', 'pc-taste-badge');
            marker.dataset.key = key;
            const ups = stats.filter(k => taste.up[k] > 0).sort((a,b) => taste.up[b] - taste.up[a]);
            const gains = element('span', '', 'pc-taste-values');
            if (ups.length > 1) gains.classList.add(ups.every(k => !short[k]) ? 'wide' : 'double');
            for (const k of ups) {
                // A raw taste level of 25 corresponds to the 20% cap.
                const item = element('span', '', taste.up[k] >= 25 ? 'full' : 'raising');
                item.dataset.long = labels[k] + '+';
                item.dataset.short = (short[k] || labels[k]) + '+';
                gains.append(item);
            }
            const loss = element('span', labels[taste.h] + '−', 'minus');
            marker.replaceChildren(gains, loss);
            marker.title = '口味 · ' + ups.map(k=>labels[k]+'+').join(' ') + ' ' + loss.textContent;
            marker.setAttribute('aria-label', marker.title);
            marker.setAttribute('role', 'img');
            if (!badge) card.append(marker);
        }
        // The game virtualizes groups of rows. After its resize pass, restore the
        // same on-screen card, even if the change in spacing recycled the row.
        function toggleTastes(button) {
            const grid = button.closest('.evt-pick')?.querySelector('#evt-pc') ||
                button.closest('.screen')?.querySelector('#pc-grid,#pen-grid') ||
                document.querySelector('#pc-grid');
            const fill = grid?.querySelector('.vg-fill');
            const before = fill?.getBoundingClientRect();
            const local = grid?.id === 'evt-pc';
            const scroll = local ? grid : document.scrollingElement;
            const y = local ? grid.getBoundingClientRect().top : Math.max(0,button.getBoundingClientRect().bottom);
            const anchor = before?.height && before.top < y && before.bottom > y &&
                [...grid.querySelectorAll('.pc-cell[data-uid]')].find(c=>c.getBoundingClientRect().bottom > y);
            const top = anchor && anchor.getBoundingClientRect().top;
            showTaste = !showTaste;
            refresh();
            if (!anchor) return;
            const uid = anchor.dataset.uid, mode = showTaste;
            const frame = fn => requestAnimationFrame(()=>requestAnimationFrame(()=>{
                if (showTaste === mode && grid.isConnected && grid.clientWidth) fn();
            }));
            frame(()=>{
                const after = grid.querySelector('.vg-fill')?.getBoundingClientRect();
                if (!after?.height) return;
                const offset = () => {
                    const card = [...grid.querySelectorAll('.pc-cell[data-uid]')].find(c=>c.dataset.uid===uid);
                    return card && card.getBoundingClientRect().top - top;
                };
                const exact = offset();
                scroll.scrollTop += exact ?? (after.top + (top-before.top)*after.height/before.height - top);
                if (exact == null) frame(()=>{ scroll.scrollTop += offset() ?? 0; });
            });
        }
        function tasteControls() {
            for (const anchor of document.querySelectorAll('.pc-filters > :is(#pc-shiny,#evt-shiny), #ug-root .ug > .map-head > [data-ug-sum]')) {
                const bar = anchor.parentElement;
                let button = bar.querySelector(':scope > .pc-taste-toggle');
                if (!button) {
                    button = pcButton('口味', e => {
                        e.stopPropagation();
                        toggleTastes(button);
                    }, 'pc-taste-toggle');
                    button.setAttribute('aria-label', '显示口味属性');
                    bar.insertBefore(button, anchor);
                }
                if (button.getAttribute('aria-pressed') === String(showTaste)) continue;
                button.setAttribute('aria-pressed', String(showTaste));
                button.title = showTaste ? '收起口味属性' : '在卡片下方显示口味加减属性';
            }
        }
        function updateParticipation(card, uid, used) {
            const badge = card.querySelector(':scope > .pc-under-badge');
            if (!uid || !used?.[uid]) {
                badge?.remove();
                return;
            }
            if (badge) return;
            const marker = element('span', '1', 'pc-under-badge');
            marker.title = '今天已参加过地下通道';
            marker.setAttribute('aria-label', marker.title);
            card.append(marker);
        }
        let lastRaw, dex, shinyDex, modalRoot;
        const familySelector = '.mon-card .fam-sec .evo-chain, .dc-evo-nav .dexcard .evo-chain';
        function refreshFamily() {
            const chains = document.querySelectorAll(familySelector);
            if (!chains.length) return;
            try {
                readBadges();
                if (dex && !shinyDex) shinyDex = shinyFamilyDex(dex, gameBuild().build);
            } catch { shinyDex = null; }
            for (const chain of chains) markShinyFamily(chain, shinyDex);
        }
        const familyObserver = new MutationObserver(records => {
            if (records.some(record => record.type === 'attributes'
                ? record.target.matches('.dc-shiny')
                : [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1 &&
                    (node.matches('.dexcard, .fam-sec, .evo-chain, .dc-shiny') ||
                        node.querySelector('.evo-chain, .dc-shiny'))))) refreshFamily();
        });

        function readBadges() {
            const raw = localStorage.getItem(SAVE_KEY);
            if (raw === lastRaw) return;
            lastRaw = raw;
            tastes.clear();
            underground = eventTeams = dex = shinyDex = null;
            const save = pcSnapshot(raw);
            if (isObject(save?.dex) && (save.fmt == null || save.fmt === 2)) dex = save.dex;
            const locked = save?.adv?.unlocked < 66; // First Unova chapter
            underground = save?.under;
            eventTeams = save?.eventTeams;
            for (const mon of (save?.fmt === 2 ? save.mz?.m : save?.mons) ?? []) {
                const packed = Array.isArray(mon);
                const data = packed ? mon[7] : mon;
                const uid = data?.uid ?? mon?.[0];
                if (uid && !locked && hasTaste(data?.taste)) tastes.set(uid, data.taste);
            }
        }

        document.head.append(element('style', `
            button.pc-taste-toggle { display:inline-flex; align-items:center; justify-content:center; flex:none;
                cursor:pointer; touch-action:manipulation; color:#96ebc9; background:#192837; font:700 13px/1.1 system-ui,sans-serif;
                padding:0 8px; height:var(--control-h,34px); min-width:48px; box-sizing:border-box;
                border:1px solid #659a8c; border-radius:7px; white-space:nowrap; }
            button.pc-taste-toggle[aria-pressed=true] { color:#103c33; background:#96ebc9; border-color:#96ebc9; }
            button.pc-taste-toggle:focus-visible { outline:2px solid var(--yellow,#ffdf42); outline-offset:2px; }
            #ug-root button.pc-taste-toggle { height:28px; font-size:12px; min-width:40px; padding:0 6px; }
            /* VGrid measures rowGap and invalidates cached offsets when column widths change.
               A one-pixel inset triggers that measurement when toggled with the list open. */
            html.pc-tastes :is(#pc-grid,#pen-grid,#evt-pc) {
                row-gap:calc(var(--s1,4px) + 42px);
                padding-inline:calc(var(--s2,8px) + 1px);
                padding-bottom:calc(var(--s2,8px) + 42px); }
            html.pc-tastes :is(#team-slots,#team-mini,#evt-team,.ug-slots,.evt-lend-grid):has(> * > .pc-taste-badge)
                > :is(.slot,.ug-slot,.pc-cell) { margin-bottom:42px; align-self:start; }
            html.pc-tastes :is(#team-slots,#team-mini,#evt-team,.ug-slots,.evt-lend-grid)
                > :is(.slot,.ug-slot,.pc-cell):has(> .pc-taste-badge) { overflow:visible; }
            :is(.pc-cell,.slot,.ug-slot) > .pc-taste-badge {
                position:absolute; top:calc(100% + 5px); left:-2px; right:-2px; z-index:2;
                display:flex; flex-direction:column; justify-content:center; align-items:stretch;
                container:pc-taste / inline-size; height:36px; padding:1px 0; border-radius:6px;
                text-align:center; white-space:nowrap; font:500 12px/1.1 system-ui,"Microsoft YaHei",sans-serif;
                background:#0e1422; text-shadow:none; letter-spacing:normal;
                box-sizing:border-box; pointer-events:none; user-select:none; }
            html.pc-tastes :is(#pc-grid,#pen-grid,#evt-pc,.evt-lend-grid) .pc-cell { container:pc-card / inline-size; }
            @container pc-card (width < 70px) {
                html.pc-tastes :is(#pc-grid,#pen-grid,#evt-pc,.evt-lend-grid) .pc-cell > .lvl:not(.evt-stat,.evt-cd):not(:has(s)) {
                    font-size:clamp(9px,19cqi,13px); gap:1px; }
                .pc-tastes .pc-cell > .lvl > :is(.shiny-mk,.shiny-ico) { width:10px; height:10px; }
                .pc-tastes .pc-cell > .lvl > .buddy-ic { position:absolute; right:0; bottom:100%; margin:0; }
            }
            .dragging > .pc-taste-badge { visibility:hidden; }
            .pc-taste-values { display:flex; justify-content:center; gap:2px; font-size:clamp(12px,22cqi,16px);
                font-weight:750; line-height:18px; }
            .pc-taste-values .raising { color:#ff8287; }
            .pc-taste-values .full { color:#ffdc5e; }
            .pc-taste-badge .minus { color:#b8c8e2; font-size:clamp(11px,18.5cqi,14px); line-height:15px; }
            .pc-taste-values > span::before { content:attr(data-long); }
            .pc-taste-values:is(.double,.wide) { font-size:clamp(8px,16cqi,15px); }
            @container pc-taste (width < 84px) {
                .pc-taste-values.double > span::before { content:attr(data-short); }
                .pc-taste-values.double { font-size:clamp(9px,19cqi,15px); }
            }
            @container pc-taste (width < 56px) {
                .pc-taste-values:is(.double,.wide) { gap:1px; letter-spacing:-.3px; }
            }
            .dexcard .evo-chain .evo > .pc-shiny-missing { position:absolute; top:3px; right:3px;
                display:grid; place-items:center; width:17px; height:17px; z-index:3; pointer-events:none;
                font:900 18px/16px system-ui,sans-serif; border-radius:50%; color:#ff737b; background:#281921;
                box-shadow:0 0 0 1px #ff737b88; }
            .dexcard .evo-chain .evo.own > .pc-shiny-missing { right:24px; }
            .pc-under-badge { position:absolute; top:2px; right:2px; z-index:4; pointer-events:none;
                display:grid; place-items:center; width:14px; height:14px; padding:0; border-radius:50%;
                color:#352000; background:#ffda70; box-shadow:0 0 0 1px #261904;
                font:800 11px/1 system-ui,sans-serif; }
            @media (max-width:640px) { .pc-under-badge { width:12px; height:12px; font-size:10px; } }

            :is(.slot, .ug-slot) > .pc-under-badge { top:1px; right:1px; width:11px; height:11px; font-size:9px; }
        `));
        // A virtualized box recycles rows as the user scrolls. Paint new cards before
        // the next frame without re-reading a large save on every scroll event.
        function paintCards() {
            const cards = document.querySelectorAll(selector);
            const slots = document.querySelectorAll('.ug-slot.full[data-ug-slot]');
            if (!cards.length && !slots.length) return;
            let used;
            try {
                const {year, month, day} = parisDateParts(undergroundNow());
                if (underground?.day === `${year}-${month}-${day}`) used = underground.used;
            } catch {}
            for (const slot of slots) {
                const [bay, index] = slot.dataset.ugSlot.split('.');
                const uid = eventTeams?.['under:' + bay]?.[index];
                updateParticipation(slot, uid, used);
                updateTaste(slot, uid);
            }
            for (const card of cards) {
                const uid = card.dataset.uid;
                updateParticipation(card, uid, used);
                updateTaste(card, uid);
            }
        }
        function refresh() {
            if (document.hidden) return;
            const root = document.getElementById('modal-root');
            if (root !== modalRoot) {
                familyObserver.disconnect();
                if (root) familyObserver.observe(root, {childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed']});
                modalRoot = root;
            }
            refreshFamily();
            tasteControls();
            if (lastRaw !== undefined && !document.querySelector(selector + ',.ug-slot.full[data-ug-slot]')) return;
            try { readBadges(); } catch { tastes.clear(); }
            document.documentElement.classList.toggle('pc-tastes', showTaste && tastes.size > 0);
            lastPaint = Date.now();
            paintCards();
        }
        let scheduled = false, lastPaint = 0;
        const gridObserver = new MutationObserver(records=>{
            if (scheduled || document.hidden || !records.some(r => r.type === 'attributes' ||
                (r.addedNodes.length && r.target.matches?.('.vg-block,#pc-grid,#evt-pc,#pen-grid,#team-mini,#team-slots,#evt-team,.ug-slots,.evt-lend-grid')))) return;
            scheduled = true;
            requestAnimationFrame(()=>{
                scheduled = false;
                if (document.hidden) return;
                if (Date.now() - lastPaint > 1500) refresh();
                else paintCards();
            });
        });
        gridObserver.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['data-uid','data-ug-slot']});
        const mini = document.getElementById('team-mini');
        if (mini && typeof ResizeObserver === 'function') new ResizeObserver(()=>{
            if (mini.classList.contains('show')) document.getElementById('screen-team')?.style.setProperty('--mini-h',mini.offsetHeight+'px');
        }).observe(mini);
        function tick() {
            refresh();
            window.setTimeout(tick, document.hidden ? 15000 : 1500);
        }
        document.addEventListener('visibilitychange', refresh);
        tick();
    }

    function mountLauncher(host, panel, launcher, automation) {
        const key = 'pokecatch-plugin.launcher-position';
        const clamp = (n, max) => Math.max(0, Math.min(max, n));
        let position, drag, suppressClick = false;
        try {
            const saved = JSON.parse(localStorage.getItem(key));
            if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) position = saved;
        } catch {}
        function layout(pointer) {
            const viewport = window.visualViewport;
            const style = getComputedStyle(host);
            const safeTop = parseFloat(style.getPropertyValue('--safe-top')) || 0;
            const safeBottom = parseFloat(style.getPropertyValue('--safe-bottom')) || 0;
            const left = (viewport?.offsetLeft ?? 0) + 8, top = (viewport?.offsetTop ?? 0) + 8 + safeTop;
            const width = Math.max(0, (viewport?.width ?? innerWidth) - 16);
            const height = Math.max(0, (viewport?.height ?? innerHeight) - 16 - safeTop - safeBottom);
            const rect = launcher.getBoundingClientRect();
            const dx = Math.max(0, width - rect.width), dy = Math.max(0, height - rect.height);
            if (pointer) position = {
                x: clamp(pointer.clientX - drag.offsetX - left, dx) / (dx || 1),
                y: clamp(pointer.clientY - drag.offsetY - top, dy) / (dy || 1)
            };
            const avoidPicker = !position && panel.hidden && document.querySelector('#evt-pick.open .pc-elite-tools');
            const x = avoidPicker ? left : left + clamp(position ? position.x * dx : dx - 6, dx);
            const y = avoidPicker ? top : top + clamp(position ? position.y * dy : dy - 6, dy);
            Object.assign(host.style, {left: x + 'px', top: y + 'px', right: 'auto', bottom: 'auto'});
            if (panel.hidden) return;
            const above = y - top - 6, below = top + height - y - rect.height - 6;
            const panelWidth = Math.min(398, width);
            // A launcher dragged into the middle must not halve the available height.
            const floating = Math.max(above, below) < Math.min(440, height - 4);
            const panelHeight = Math.min(586, floating ? height : Math.max(above, below));
            Object.assign(panel.style, {
                width: panelWidth + 'px', left: (left + clamp(x + rect.width - panelWidth - left, width - panelWidth) - x) + 'px',
                top: floating ? (top + (height - panelHeight) / 2 - y) + 'px' : above >= below ? 'auto' : 'calc(100% + 6px)',
                bottom: floating || above < below ? 'auto' : 'calc(100% + 6px)',
                maxHeight: Math.max(0, panelHeight) + 'px'
            });
        }
        automation.launch = (text, status) => {
            if (drag || !panel.hidden || (launcher.textContent === text && launcher.dataset.status === status)) return;
            launcher.textContent = text;
            launcher.dataset.status = status;
            layout();
        };
        launcher.title = '点击展开或收起，拖动可移动位置';
        launcher.addEventListener('pointerdown', event => {
            if (!event.isPrimary || event.button !== 0) return;
            const rect = launcher.getBoundingClientRect();
            suppressClick = false;
            drag = {id: event.pointerId, x: event.clientX, y: event.clientY,
                offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top};
        });
        window.addEventListener('pointermove', event => {
            if (event.pointerId !== drag?.id) return;
            if (!suppressClick && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 6) return;
            suppressClick = true;
            layout(event);
        }, true);
        function toggle() {
            panel.hidden = !panel.hidden;
            launcher.setAttribute('aria-expanded', String(!panel.hidden));
            launcher.textContent = panel.hidden ? 'pokecatch插件' : '收起插件';
            launcher.dataset.status = '';
            automation.onPanelToggle();
            layout();
            if (!panel.hidden) panel.focus({preventScroll: true});
        }
        function finish(event) {
            if (event.pointerId !== drag?.id) return;
            drag = null;
            if (suppressClick && position) {
                try { localStorage.setItem(key, JSON.stringify(position)); } catch {}
            } else if (event.type === 'pointerup' && event.pointerType === 'touch') {
                toggle();
                suppressClick = true;
            }
        }
        window.addEventListener('pointerup', finish, true);
        window.addEventListener('pointercancel', finish, true);
        launcher.addEventListener('click', event => {
            if (suppressClick && event.detail) return;
            toggle();
        });
        panel.querySelector('[data-nav="close"]').addEventListener('click', () => {
            if (!panel.hidden) toggle();
            launcher.focus({preventScroll: true});
        });
        panel.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || event.defaultPrevented) return;
            event.stopPropagation();
            panel.querySelector('[data-nav="close"]').click();
        });
        window.addEventListener('resize', () => layout());
        window.visualViewport?.addEventListener('resize', () => layout());
        window.addEventListener('pc-elite-layout', () => layout());
        window.visualViewport?.addEventListener('scroll', () => layout());
        layout();
    }

    // Mega Stones and their sources in the Kalos release (game bundle bd2af65dff).
    const MEGA_STONES = {
        venusaurite: '妙蛙花', 'charizardite-x': '喷火龙Ｘ', 'charizardite-y': '喷火龙Ｙ',
        blastoisinite: '水箭龟', beedrillite: '大针蜂', pidgeotite: '大比鸟', alakazite: '胡地',
        slowbronite: '呆壳兽', gengarite: '耿鬼', kangaskhanite: '袋兽', pinsirite: '凯罗斯',
        gyaradosite: '暴鲤龙', aerodactylite: '化石翼龙', ampharosite: '电龙', steelixite: '大钢蛇',
        scizorite: '巨钳螳螂', heracronite: '赫拉克罗斯', houndoominite: '黑鲁加', tyranitarite: '班基拉斯',
        sceptilite: '蜥蜴王', blazikenite: '火焰鸡', swampertite: '巨沼怪', gardevoirite: '沙奈朵',
        sablenite: '勾魂眼', mawilite: '大嘴娃', aggronite: '波士可多拉', medichamite: '恰雷姆',
        manectite: '雷电兽', sharpedonite: '巨牙鲨', cameruptite: '喷火驼', altarianite: '七夕青鸟',
        banettite: '诅咒娃娃', absolite: '阿勃梭鲁', glalitite: '冰鬼护', salamencite: '暴飞龙',
        metagrossite: '巨金怪', lopunnite: '长耳兔', garchompite: '烈咬陆鲨', lucarionite: '路卡利欧',
        abomasite: '暴雪王', galladite: '艾路雷朵', audinite: '差不多娃娃',
    };
    const MEGA_ROUTES = {
        0: ['kanto', '灰色徽章'], 1: ['kanto', '蓝色徽章'], 3: ['kanto', '彩虹徽章'], 4: ['kanto', '粉红徽章'],
        15: ['johto', '昆虫徽章'], 17: ['johto', '雾徽章'], 19: ['johto', '钢铁徽章'],
        20: ['johto', '愤怒之湖'], 22: ['johto', '广播塔'], 30: ['johto', '白银山'],
        31: ['hoenn', '原石徽章'], 32: ['hoenn', '拳头徽章'], 33: ['hoenn', '发电徽章'],
        34: ['hoenn', '热量徽章'], 35: ['hoenn', '烟囱山'], 37: ['hoenn', '羽毛徽章'],
        38: ['hoenn', '送神山'], 39: ['hoenn', '心灵徽章'], 41: ['hoenn', '雨滴徽章'],
        49: ['sinnoh', '森林徽章'], 50: ['sinnoh', '遗迹徽章'], 51: ['sinnoh', '铺石徽章'],
        52: ['sinnoh', '湿地徽章'], 55: ['sinnoh', '冰河徽章'],
        85: ['kalos', '密阿雷市'], 86: ['kalos', '巴尔法姆香殿'], 89: ['kalos', '植物徽章'],
        94: ['kalos', '冰山徽章'], 95: ['kalos', '冠军之路'],
    };
    const MEGA_METHODS = {
        wild: '野怪掉落', spot: '地图问号', boss: '超级团体战', story: '剧情赠送',
        geode: '超级晶洞', rank: '提升等阶', pension: '寄养与孵蛋', tower: '对战塔', casino: '推币机',
    };
    const MEGA_WILD = {
        venusaurite: [1, '击败妙蛙种子一家', [[0, '常青森林', ['Forêt de Jade']]]],
        'charizardite-x': [1, '夜间击败小火龙一家', [[1, '3号道路', ['Route 3'], 'night'], [3, '9号道路', ['Route 9'], 'night']]],
        'charizardite-y': [1, '夜间击败小火龙一家', [[1, '3号道路', ['Route 3'], 'night'], [3, '9号道路', ['Route 9'], 'night']]],
        blastoisinite: [1, '雨天击败杰尼龟一家', [[0, '1号道路', ['Route 1'], 'rain'], [1, '金球大桥', ['Pont Pépite'], 'rain']]],
        beedrillite: [1, '白天击败独角虫一家', [[0, '常青森林', ['Forêt de Jade'], 'day']]],
        pinsirite: [5, '白天击败凯罗斯', [[17, '自然公园', ['Parc Naturel'], 'day'], [4, '狩猎地带', ['Parc Safari'], 'day']]],
        scizorite: [5, '白天击败飞天螳螂或巨钳螳螂', [[17, '自然公园', ['Parc Naturel'], 'day']]],
        heracronite: [5, '白天击败赫拉克罗斯', [[15, '33号道路', ['Route 33'], 'day'], [20, '42号道路', ['Route 42'], 'day']]],
        houndoominite: [2.5, '夜间击败戴鲁比或黑鲁加', [[22, '广播塔', ['Sous-sol', 'Tour Radio'], 'night'], [52, '214号道路／立志湖畔', ['Route 214', 'Rive du Lac Courage'], 'night']]],
        tyranitarite: [5, '击败幼基拉斯一家', [[30, '白银山', ['Mont Argenté', 'Sommet']], [94, '18号道路（夜晚）', ['Route 18'], 'night']]],
        sceptilite: [1, '击败木守宫一家', [[31, '101号道路', ['Route 101']], [37, '119号道路', ['Route 119']]]],
        blazikenite: [1, '夜间击败火稚鸡一家', [[31, '102–103号道路', ['Routes 102-103'], 'night']]],
        swampertite: [1, '雨天击败水跃鱼一家', [[31, '104号道路', ['Route 104'], 'rain']]],
        mawilite: [5, '击败大嘴娃', [[41, '觉醒祠堂', ['Grotte Origine']], [32, '石之洞窟', ['Grotte Granite']]]],
        aggronite: [1, '击败可可多拉一家', [[32, '石之洞窟', ['Grotte Granite']]]],
        lopunnite: [1, '击败卷卷耳或长耳兔', [[50, '互动广场', ['Square Paisible']], [49, '花苑花田', ['Pré de Floraville']]]],
    };
    const MEGA_REBALANCE_BUILDS = new Set(['04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const MEGA_REBALANCED_WILD_RATES = {
        pinsirite: 3, scizorite: 3, heracronite: 3, houndoominite: 1.5, tyranitarite: 3, mawilite: 3,
    };
    const MEGA_CHARIZARD_STONES = ['charizardite-x', 'charizardite-y'];
    const MEGA_SPOT_RATE = .01;
    const MEGA_DROP_SCAN_LIMIT = 5000;
    const MEGA_SPOTS = {
        gengarite: {chapter: 4, place: '宝可梦塔', area: 'Tour Pokémon', team: '耿鬼', ids: [94]},
        ampharosite: {chapter: 19, place: '浅葱灯塔', area: "Phare d'Oliville", team: '电龙', ids: [181]},
        medichamite: {chapter: 38, place: '送神山山顶', area: 'Sommet du Mont Mémoria', team: '恰雷姆', ids: [308], when: 'fog'},
        cameruptite: {chapter: 34, place: '112号道路', area: 'Route 112', team: '喷火驼', ids: [323], when: 'sun'},
        banettite: {chapter: 38, place: '送神山山顶', area: 'Sommet du Mont Mémoria', team: '诅咒娃娃', ids: [354], when: 'night'},
        galladite: {chapter: 51, place: '209号道路', area: 'Route 209', team: '艾路雷朵和沙奈朵', ids: [475, 282]},
    };
    const MEGA_SPOT_FORMS = {70941: 94, 71811: 181, 73081: 308, 73231: 323, 73541: 354, 74751: 475, 72821: 282};
    const MEGA_SPOT_WEATHER = {fog: {fog: 3, rain: 1, snow: 1}, sun: {sun: 2, rain: 1, storm: .5}};
    const MEGA_SPOT_CONDITIONS = {fog: '雾天', sun: '烈日', night: '夜间'};
    const MEGA_BOSSES = {
        slowbronite: [4, '12–13号道路', '雨天', 'rain'],
        gyaradosite: [20, '愤怒之湖', '雷雨', 'storm'],
        absolite: [37, '120号道路', '雷雨', 'storm'],
        abomasite: [55, '216／217号道路', '暴风雪', 'blizzard'],
        pidgeotite: [0, '1／2号道路', '强风', 'gale'],
        manectite: [33, '110号道路', '雷雨', 'storm'],
        altarianite: [35, '114号道路', '强风', 'gale'],
        glalitite: [38, '送神山山顶', '下雪', 'snow'],
        sharpedonite: [39, '124号道路', '雨天', 'rain'],
        lucarionite: [89, '精练之塔'],
    };
    const MEGA_HOUR = 3600000;
    const MEGA_RAID_SCAN_LIMIT = 5000;
    const MEGA_ROAM_WEATHER = {243: 'storm', 244: 'sun', 245: 'rain', 380: 'breeze', 381: 'breeze', 641: 'gale', 642: 'storm'};
    const MEGA_WINDOW_FORMAT = new Intl.DateTimeFormat('zh-CN', {
        month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    });
    const MEGA_BOSS_IDS = {
        slowbronite: 70801, gyaradosite: 71301, absolite: 73591, abomasite: 74601, pidgeotite: 70181,
        manectite: 73101, altarianite: 73341, glalitite: 73621, sharpedonite: 73191, lucarionite: 74481,
    };
    const MEGA_RAIN_CLIMATES = {
        0: {rain: 2, storm: .5}, 1: {rain: 3, storm: 1}, 31: {sun: 3, rain: 1, storm: .5},
    };
    const MEGA_LAB = {venusaurite: 1, 'charizardite-x': 4, 'charizardite-y': 4, blastoisinite: 7};
    const MEGA_STORY_BOSSES = {mawilite: [86, '串连洞', 'gem-mawile'], tyranitarite: [95, '冠军之路', 'gem-tyranitar']};
    const MEGA_GEODES = new Set(['aerodactylite', 'steelixite', 'sablenite']);
    const MEGA_RANK = new Set(['gardevoirite', 'salamencite', 'garchompite']);

    function hasMegaStone(save, key, variant) {
        const counts = save.mega?.[variant]?.[key];
        return Array.isArray(counts) && (Number(counts[0]) > 0 || Number(counts[1]) > 0);
    }

    function missingMegaStones(save) {
        return Object.entries(MEGA_STONES).map(([key, name]) => ({
            key, name, missing: ['g', 's'].filter(variant => !hasMegaStone(save, key, variant))
        })).filter(stone => stone.missing.length);
    }

    function megaLeagueDone(save) {
        return save?.adv?.unlocked > 100 || save?.adv?.badges?.includes('Maître Kalos');
    }

    function megaRaidSlot(key, slot) {
        let streak = 0;
        while (streak < 16 && specialWeatherRoll('mraid:' + key + '|' + (slot - streak)) < .075) streak++;
        return streak % 2 === 1;
    }

    function megaRoamingWeather(chapter, save, now) {
        const visit = Object.entries(save.roam?.at ?? {}).find(([id, visit]) =>
            visit?.ch === chapter && visit.until > now && !save.roam.caught?.includes(Number(id)));
        return MEGA_ROAM_WEATHER[visit?.[0]];
    }

    const ROAM_EXTENDED_RAID_BUILDS = new Set(['109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const NATURAL_RAID_BUILDS = new Set(['6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const MEGA_RAID_CLIMATES = {
        slowbronite: {rain: 3, storm: 1},
        glalitite: MEGA_SPOT_WEATHER.fog,
        sharpedonite: {rain: 3, sun: 1, storm: 1},
    };

    // Only a base event (scheduled or natural) can carry over to the following hour.
    function megaRaidBase(key, slot, save, now, build) {
        if (megaRaidSlot(key, slot)) return true;
        const climate = MEGA_RAID_CLIMATES[key];
        if (!climate || !NATURAL_RAID_BUILDS.has(build)) return false;
        const [chapter, , , weather] = MEGA_BOSSES[key];
        const at = slot === Math.floor(now / MEGA_HOUR) ? now : slot * MEGA_HOUR;
        return specialWeather({chapter, climate}, isSpecialNight(save, at), at) === weather;
    }

    function megaRaidActive(key, slot, save, now, build) {
        if (megaRaidBase(key, slot, save, now, build)) return true;
        const buff = save.buffs?.roam;
        if (!buff || !ROAM_EXTENDED_RAID_BUILDS.has(build) ||
            (buff.side === 'from' && save.link?.side === 'to')) return false;
        const end = slot * MEGA_HOUR;
        const overlaps = (start, until) => start < end && until > end - MEGA_HOUR;
        // Saves without a start time use the maximum stack of eight one-hour boosts.
        return (overlaps(buff.at ?? buff.until - 8 * MEGA_HOUR, buff.until) ||
            overlaps(buff.was?.[0], buff.was?.[1])) && megaRaidBase(key, slot - 1, save, now, build);
    }

    function megaRaidWindow(key, save, now, build) {
        const [chapter, , , weather] = MEGA_BOSSES[key];
        const slot = Math.floor(now / MEGA_HOUR);
        const active = hour => megaRaidActive(key, hour, save, now, build);
        const override = weather && megaRoamingWeather(chapter, save, now);
        let next = slot + 1;
        let until = null;
        if ((!override || weather === override) && active(slot)) {
            if (NATURAL_RAID_BUILDS.has(build)) {
                while (next <= slot + 12 && active(next)) next++;
            } else if (ROAM_EXTENDED_RAID_BUILDS.has(build) && megaRaidSlot(key, slot) && active(next)) {
                next++;
            }
            until = next * MEGA_HOUR;
        }
        const limit = slot + 24 * 30;
        while (next <= limit && !active(next)) next++;
        return {until, next: next <= limit ? next * MEGA_HOUR : null};
    }

    function megaRaidTime(save, at) {
        return (isSpecialNight(save, at) ? '夜晚 ' : '白天 ') + MEGA_WINDOW_FORMAT.format(at);
    }

    const PRE_PITY_RAIDS = new Set(['04653a29e3', '4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405']);
    const EARLY_PITY_RAIDS = new Set(['9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35']);
    const raidPity = build => MEGA_REBALANCE_BUILDS.has(build) && !PRE_PITY_RAIDS.has(build);
    const spotPity = build => raidPity(build) && !EARLY_PITY_RAIDS.has(build) && build !== '4c6da440b5';
    const chanceLabel = rate => Math.round(rate * 1000) / 10 + '%';
    function megaRaidDropRate(key, build) {
        if (key === 'lucarionite') return 1;
        return MEGA_REBALANCE_BUILDS.has(build) ? .03 : .05;
    }

    function megaRaidWins(save, key) {
        const wins = Math.max(0, Math.floor(Number(save.mega?.r?.[key]) || 0));
        return isCounter(wins) ? wins : null;
    }

    function megaRaidProgress(save, key, build) {
        const wins = megaRaidWins(save, key);
        if (wins === null) return '无法读取该首领的累计胜场。';
        let tally = `累计胜利 ${wins} 场`;
        const missing = (key === 'lucarionite' ? ['s'] : ['g', 's']).filter(variant => !hasMegaStone(save, key, variant));
        if (!missing.length) return tally + ' · 可掉落的进化石已获得';
        const boosted = raidPity(build) && key !== 'lucarionite';
        const saved = save.mega?.dry?.[key];
        const dry = {g: saved?.n ?? wins, s: saved?.s ?? Math.floor(wins * .1)};
        const chance = variant => {
            const base = megaRaidDropRate(key, build);
            if (!boosted) return base;
            const shiny = variant === 's';
            if (MEGA_PITY_V2_BUILDS.has(build)) {
                const from = shiny ? 10 : 30;
                return Math.min(1, base + Math.max(0, dry[variant] + 2 - from) * (shiny ? .01 : .005));
            }
            const step = EARLY_PITY_RAIDS.has(build) ? (shiny ? .1 : .02) : .01;
            return Math.min(1, base + Math.max(0, dry[variant] + 1 - (shiny ? 5 : 30)) * step);
        };
        if (boosted) tally += ' · ' + missing.map(v =>
            (v === 's' ? '异色' : '普通') + `累计 ${dry[v]} 胜未掉落，下次同色胜利掉率 ${chanceLabel(chance(v))}`).join(' · ');
        const {id, since} = save.trainer ?? {};
        if (!isSeedPart(since) || !isSeedPart(id) || !isCounter(wins + MEGA_RAID_SCAN_LIMIT)) {
            return tally + ' · 存档信息不足，无法预测掉落';
        }
        let forceShiny = boosted && hasMegaStone(save, key, 'g');
        if (forceShiny) tally += ' · 后续固定异色';
        const seed = `${since}:${id}|mraid:${key}|`;
        const battle = save.adv?.battle;
        const currentEnemy = battle?.megaRaid === key ? battle.enemies?.[0] : null;
        const next = new Map();
        for (let offset = 0; offset < MEGA_RAID_SCAN_LIMIT && next.size < missing.length; offset++) {
            const rollKey = seed + (wins + offset) + '|';
            const shiny = key === 'lucarionite' || (forceShiny && !(offset === 0 && currentEnemy)) ||
                (offset === 0 && currentEnemy ? Boolean(currentEnemy.shiny) : hashRoll(rollKey + '0') < .1);
            const variant = shiny ? 's' : 'g';
            if (!missing.includes(variant) || next.has(variant)) continue;
            if (hashRoll(rollKey + '1') < chance(variant)) {
                next.set(variant, offset + 1);
                if (boosted && variant === 'g') forceShiny = true;
            } else dry[variant]++;
        }
        const forecast = missing.map(variant => {
            const label = variant === 's' ? '异色' : '普通';
            const remaining = next.get(variant);
            return remaining ? `${label}预计再胜 ${remaining} 场（第 ${wins + remaining} 胜）`
                : `${label}未来 ${MEGA_RAID_SCAN_LIMIT} 胜内未预测到掉落`;
        });
        return [tally, ...forecast].join(' · ');
    }

    function queuedMegaSpot(save, key) {
        if (save.mega?.spot?.key === key) return save.mega.spot.shiny ? 's' : 'g';
        if (Object.hasOwn(save.mega?.wait ?? {}, key)) return save.mega.wait[key] ? 's' : 'g';
        return null;
    }

    function megaSpotWait(key, save, now) {
        if (queuedMegaSpot(save, key)) return '';
        const {chapter, team, ids, when} = MEGA_SPOTS[key];
        const region = MEGA_ROUTES[chapter][0];
        const link = save.link;
        const side = link?.to === region ? 'to' : 'from';
        const teamUids = new Set(link && side !== link.side ? link.stash?.team ?? [] :
            save.road?.length ? save.road : save.team);
        const roster = save.fmt === 2 ? save.mz?.m : save.mons;
        const activeIds = new Set();
        for (const mon of roster ?? []) {
            const compact = Array.isArray(mon);
            const uid = compact ? mon[7]?.uid ?? mon[0] : mon?.uid;
            if (!teamUids.has(uid)) continue;
            const id = compact ? mon[7]?.id ?? mon[1] : mon?.id;
            activeIds.add(MEGA_SPOT_FORMS[id] ?? id);
        }
        if (!ids.every(id => activeIds.has(id))) return '等待冒险队伍带上' + team;
        const night = isSpecialNight(save, now);
        if (when === 'night') return night ? '' : '等待夜间';
        if (!when) return '';
        const summitRaid = chapter === 38 && megaRaidActive('glalitite', Math.floor(now / MEGA_HOUR), save, now, gameBuild().build);
        const weather = megaRoamingWeather(chapter, save, now) ?? (summitRaid ? 'snow' :
            specialWeather({chapter, climate: MEGA_SPOT_WEATHER[when]}, night, now));
        return weather === when ? '' : '等待' + MEGA_SPOT_CONDITIONS[when];
    }

    function megaSpotBattlesLeft(key, save) {
        const battles = Math.max(0, Number(save.stats?.battles) || 0);
        const checkedAt = Number(save.mega?.qb?.[key]);
        return battles >= checkedAt ? Math.max(0, 15 - (battles - checkedAt)) : 0;
    }

    function megaWildDropRate(key, build) {
        const rebalancedRate = MEGA_REBALANCE_BUILDS.has(build) ? MEGA_REBALANCED_WILD_RATES[key] : undefined;
        return (rebalancedRate ?? MEGA_WILD[key][0]) / 100;
    }

    function megaDropProgress(save, key, kind, build) {
        const spot = kind === 'spot';
        const shared = !spot && MEGA_CHARIZARD_STONES.includes(key);
        const group = shared ? 'charizardite' : key;
        const rolls = spot ? save.mega?.q : save.mega?.n;
        const count = Math.max(0, Math.floor(Number(rolls?.[group]) || 0));
        if (!isCounter(count)) return '无法读取累计判定次数。';
        const parts = [`累计判定 ${count} 次`];
        const variantName = variant => variant === 's' ? '异色' : '普通';
        if (shared) parts.push('喷火龙Ｘ与Ｙ共用计数');
        const pending = spot ? queuedMegaSpot(save, key) : null;
        if (pending) parts.push(`${variantName(pending)}问号待拾取，拾取后才能继续判定`);
        else if (spot) {
            const battlesLeft = megaSpotBattlesLeft(key, save);
            if (battlesLeft > 0) parts.push(`距下次可判定还差 ${battlesLeft} 场战斗`);
        }
        const stones = shared ? MEGA_CHARIZARD_STONES : [key];
        const candidates = new Map();
        for (const stone of stones) {
            const missing = ['g', 's'].filter(variant =>
                !hasMegaStone(save, stone, variant) && !(stone === key && pending === variant));
            if (missing.length) candidates.set(stone, missing);
        }
        const target = candidates.get(key);
        if (!target) return parts.join(' · ');
        const {id, since} = save.trainer ?? {};
        if (!isSeedPart(since) || !isSeedPart(id) || !isCounter(count + MEGA_DROP_SCAN_LIMIT)) {
            return [...parts, '存档信息不足，无法预测掉落'].join(' · ');
        }
        const rate = spot ? MEGA_SPOT_RATE : megaWildDropRate(key, build);
        const revised = MEGA_PITY_V2_BUILDS.has(build);
        const rising = revised || (spot && spotPity(build));
        const found = stones.some(stone => hasMegaStone(save, stone, 'g') || hasMegaStone(save, stone, 's'));
        const streak = spot ? save.mega?.qd?.[key] : save.mega?.nd?.[group];
        let dry = streak ?? (pending || found ? 0 : count);
        const wildFrom = ({.01: 100, .015: 75, .03: 50})[rate] ?? Math.round(1.5 / rate);
        const from = spot ? (revised ? 35 : 31) : wildFrom;
        const chance = () => rising ? Math.min(1, rate + Math.max(0, dry + 2 - from) * .005) : rate;
        if (rising) parts.push(`连续未出 ${dry} 次 · 下次判定 ${chanceLabel(chance())}`);
        const seed = `${since}:${id}|${spot ? 'spot' : 'gem'}:${group}|`;
        const colorDraw = spot ? '1' : '2';
        const next = new Map();
        for (let offset = 0; offset < MEGA_DROP_SCAN_LIMIT && candidates.has(key); offset++) {
            const rollKey = seed + (count + offset) + '|';
            if (hashRoll(rollKey + '0') >= chance()) {
                dry++;
                continue;
            }
            dry = 0;
            const eligible = [...candidates.keys()];
            const stone = eligible[Math.floor(hashRoll(rollKey + '1') * eligible.length)];
            const remaining = candidates.get(stone);
            let [variant] = remaining;
            if (remaining.length === 2 && hashRoll(rollKey + colorDraw) < .1) variant = 's';
            if (stone === key) next.set(variant, offset + 1);
            if (remaining.length === 1) candidates.delete(stone);
            else candidates.set(stone, remaining.filter(value => value !== variant));
        }
        for (const variant of target) {
            const remaining = next.get(variant);
            parts.push(remaining ? `${variantName(variant)}预计再判定 ${remaining} 次（第 ${count + remaining} 次）`
                : `${variantName(variant)}未来 ${MEGA_DROP_SCAN_LIMIT} 次判定内未预测到`);
        }
        return parts.join(' · ');
    }

    function megaWildWait(chapter, when, save, now) {
        const night = isSpecialNight(save, now);
        if (when === 'day' && night) return '等待白天';
        if (when === 'night' && !night) return '等待夜间';
        if (when !== 'rain') return '';
        if (chapter === 0) {
            if (megaRaidActive('pidgeotite', Math.floor(now / MEGA_HOUR), save, now, gameBuild().build)) return '等待强风结束后下雨';
        }
        const weather = specialWeather({chapter, climate: MEGA_RAIN_CLIMATES[chapter]}, night, now);
        return weather === 'rain' ? '' : '等待雨天';
    }

    function lastMegaWildNode(nodes, areas) {
        return nodes.findLastIndex(node => node?.type === 'wild' && areas.includes(node.name));
    }

    function megaStoneSources(stone, save, build) {
        const {key, name, missing} = stone;
        const variantName = variant => variant === 's' ? '异色' : '普通';
        const routes = [];
        const rebalanced = MEGA_REBALANCE_BUILDS.has(build);
        const gifts = save.adv.gifts ?? {};
        const starter = Number(gifts['starter-kanto-kalos']);
        if (missing.includes('g') && MEGA_LAB[key] && !gifts['gem-kanto-kalos'] &&
            (!starter || starter === MEGA_LAB[key])) {
            routes.push({kind: 'story', text: '普通版 · 布拉塔诺博士的研究所，按关都初学者宝可梦领取',
                chapters: [[85, '研究所']]});
        }
        const wild = MEGA_WILD[key];
        if (wild) {
            routes.push({kind: 'wild', text: `${wild[1]} · ${MEGA_PITY_V2_BUILDS.has(build) ? '基础掉率' : '每次有效判定'} ${megaWildDropRate(key, build) * 100}%`, chapters: wild[2]});
        }
        const spot = MEGA_SPOTS[key];
        if (spot) {
            const queued = queuedMegaSpot(save, key);
            const text = queued && missing.includes(queued)
                ? `${spot.place}已有${variantName(queued)}进化石待拾取`
                : `队伍带${spot.team}${spot.when ? ' · ' + MEGA_SPOT_CONDITIONS[spot.when] : ''} · 在${spot.place}触发问号 · 基础概率 1%，两次判定至少隔 15 场战斗`;
            routes.push({kind: 'spot', text, chapters: [[spot.chapter, spot.place]]});
        }
        const boss = MEGA_BOSSES[key];
        if (boss && (key !== 'lucarionite' || missing.includes('s'))) {
            const text = key === 'lucarionite' ? '异色版 · 击败可尔妮的异色超级路卡利欧，必掉'
                : `在${boss[2]}且首领出现时挑战 · 胜利后同色石基础掉率 ${megaRaidDropRate(key, build) * 100}%`;
            routes.push({kind: 'boss', text, chapters: [[boss[0], boss[1]]]});
        }
        if (key === 'lucarionite' && missing.includes('g')) {
            routes.push({kind: 'story', text: '普通版 · 精练之塔剧情，战胜可尔妮后领取',
                chapters: [[89, '精练之塔']], finished: Boolean(gifts['gem-lucario'])});
        }
        const storyBoss = MEGA_STORY_BOSSES[key];
        if (storyBoss && missing.includes('g')) {
            const [chapter, place, gift] = storyBoss;
            routes.push({kind: 'story', text: `普通版 · 在${place}击败超级${name}`,
                chapters: [[chapter, place]], finished: Boolean(gifts[gift])});
        }
        if (MEGA_GEODES.has(key)) routes.push({kind: 'geode',
            text: `地下通道 150 层起掉${rebalanced ? SUPREME_GEODE_NAME : '超级晶洞'} · 通关卡洛斯联盟后，${MEGA_PITY_V2_BUILDS.has(build) ? '额外超级石基础掉率 10%，连续未出时从第 10 颗起每颗增加 2.5 个百分点' : `开洞有 ${rebalanced ? 10 : 5}% 几率额外获得一颗候选超级石`}`,
            screen: 'underground', label: '去地下通道'});
        if (MEGA_RANK.has(key)) routes.push({kind: 'rank', text: `把${name}提升到等阶Ⅴ，获得同色进化石`,
            screen: 'team', label: '去队伍／电脑'});
        if (key === 'kangaskhanite') routes.push({kind: 'pension', text: '在寄养屋孵出袋兽，获得同色进化石',
            screen: 'pension', label: '去寄养屋'});
        if (key === 'audinite') {
            const required = rebalanced ? 25 : 100;
            const progress = missing.map(variant => variantName(variant) + ' ' + (Number(save.mega?.au?.[variant === 's' ? 1 : 0]) || 0) + '/' + required);
            routes.push({kind: 'pension', text: '寄养对应颜色的差不多娃娃，等待其在寄养期间累计 ' + required + ' 次孵蛋 · ' + progress.join(' · '),
                screen: 'pension', label: '去寄养屋'});
        }
        if (key === 'metagrossite') {
            const best = Math.max(Number(save.tower?.top) || 0, Number(save.tower?.best?.floor) || 0, Number(save.tower?.prev?.floor) || 0);
            routes.push({kind: 'tower', text: '普通 165 层 · 异色 200 层 · 历史最高 ' + best + ' 层',
                screen: 'raid', sub: '[data-raid-page="tower"], #screen-raid.active [data-tw-tab="tower"]', label: '去对战塔'});
        }
        if (key === 'alakazite') routes.push({kind: 'casino', text: '游戏城推币机，收取带超级石的奖品代币',
            screen: 'casino', sub: 'button[data-cs-tab="push"]:not(.locked)', label: '去推币机'});
        return routes;
    }

    function mountMegaStones(view, automation) {
        const toolbar = element('div', undefined, 'toolbar');
        const method = element('select');
        method.setAttribute('aria-label', '按获取方式筛选');
        for (const [value, label] of [['', '全部获取方式'], ...Object.entries(MEGA_METHODS)]) {
            const option = element('option', label);
            option.value = value;
            method.append(option);
        }
        const today = element('input');
        today.type = 'checkbox';
        const todayLabel = element('label');
        todayLabel.hidden = true;
        todayLabel.append(today, ' 今日可参与');
        const wildTime = element('select');
        wildTime.hidden = true;
        wildTime.setAttribute('aria-label', '按野怪掉落时段筛选');
        for (const [value, label] of [['', '全部时段'], ['day', '白天'], ['night', '晚上']]) {
            const option = element('option', label);
            option.value = value;
            wildTime.append(option);
        }
        const reread = element('button', '重新读取存档');
        reread.type = 'button';
        const stop = element('button', '停止自动刷石');
        stop.type = 'button';
        stop.hidden = true;
        const start = element('button', '开始刷队列');
        start.type = 'button';
        start.disabled = true;
        toolbar.append(method, todayLabel, wildTime, reread);
        const queueTitle = element('p', '刷石队列 · 选择普通或异色加入，取得指定版本后切换', 'muted');
        const queueList = element('ol', undefined, 'roamer-queue');
        const queueControls = element('div', undefined, 'toolbar');
        queueControls.append(start, stop);
        const status = element('p', undefined, 'muted');
        status.setAttribute('role', 'status');
        const list = element('div');
        const todayEmpty = element('p', '今天剩余时段没有可参与的团体战。', 'muted');
        todayEmpty.hidden = true;
        const filter = element('div', undefined, 'pc-search-bar');
        const search = pcSearchBox('搜索进化石名称', filterStones);
        const missingVersion = pcSelect('按缺少的版本筛选', [['','全部版本'], ['g','缺普通'], ['s','缺异色']]);
        missingVersion.addEventListener('change', filterStones);
        filter.append(search, missingVersion);
        const empty = element('p', '没有匹配的进化石，可调整筛选。', 'muted');
        empty.hidden = true;
        view.append(toolbar, queueTitle, queueList, queueControls, status, filter, list, todayEmpty, empty);
        function filterStones() {
            const query = search.value.trim().normalize('NFKC').toLowerCase();
            const variant = missingVersion.value;
            const cards = list.querySelectorAll('details[data-stone]');
            let found = false;
            for (const card of cards) {
                card.hidden = card.dataset.outside === 'true' || !card.dataset.stone.includes(query) ||
                    (!!variant && !card.dataset.missing.includes(variant));
                if (!card.hidden) found = true;
            }
            empty.hidden = found || !cards.length || !todayEmpty.hidden;
        }

        let queue = [], prior = null;
        const raidTimes = new Map();
        const dropDetails = [];
        let farm = null;
        let resumeAt = 0;
        let lastRaw, snapshot;
        const running = () => automation.owner === 'mega';
        let done = 0;
        const taskControl = registerAutoTask(automation, 'mega', status, () => {
            const label = item => version(item.variant) + item.stone.name + '进化石';
            return {
                title: farm ? version(farm.variant) + '超级石' : '超级石获取',
                target: farm ? farm.stone.name + '进化石' : '核对队列条件',
                detail: farm ? status.textContent.replace(label(farm) + ' · ', '') : status.textContent,
                progress: [done, done + queue.length], queue: queue.map(label),
                canPause: !farm?.stopMessage,
            };
        }, {changed(paused) {
            if (!paused) resumeAt = 0;
            renderQueue();
        }});
        function read() {
            try {
                const raw = localStorage.getItem(SAVE_KEY);
                if (raw !== lastRaw) {
                    snapshot = pcSnapshot(raw);
                    lastRaw = raw;
                }
                return snapshot;
            } catch { return null; }
        }
        function mapEntry(chapter) {
            const [region] = MEGA_ROUTES[chapter];
            if (!document.querySelector('#screen-map.active')) {
                document.querySelector('#tabs button[data-screen="map"]:not(.locked)')?.click();
            }
            const currentMap = document.querySelector('#screen-map.active #map-root');
            const map = currentMap ? selectMapRegion(currentMap, region) : openMap(region)?.map;
            const row = map?.querySelector(`button.mp-row:not(.locked)[data-ch="${chapter}"]`);
            return isVisible(row) ? {map, row} : null;
        }
        function switchChapter(entry, chapter, restart) {
            entry.map.querySelector('[data-ch-tab="chapter"]:not(.on)')?.click();
            return clickChapter(entry.map, entry.row, String(chapter), restart);
        }
        function finish(message, success = false) {
            farm = null;
            if (prior) {
                const save = read();
                queue = save ? prior.filter(row => !hasMegaStone(save, row.stone.key, row.variant)) : prior;
                prior = null;
            }
            taskControl.stop(success, message);
            renderQueue();
            display();
            status.textContent = message;
        }
        function renderQueue() {
            start.disabled = running() || !queue.length;
            schedule.disabled = start.disabled;
            stop.hidden = !running();
            queueList.hidden = !queue.length;
            queueList.replaceChildren();
            queue.forEach((task, index) => {
                const current = farm?.task === task;
                const row = element('li', `${task.stone.name}进化石 · ${version(task.variant)} · ${task.label}${current ? (taskControl.paused ? ' · 已暂停' : ' · 正在刷') : ''}`);
                const up = element('button', '上移');
                up.type = 'button';
                up.disabled = !!prior || index === 0 || current || queue[index - 1] === farm?.task;
                up.addEventListener('click', () => {
                    [queue[index - 1], queue[index]] = [queue[index], queue[index - 1]];
                    renderQueue();
                });
                const remove = element('button', '移除');
                remove.type = 'button';
                remove.disabled = !!prior || current;
                remove.addEventListener('click', () => {
                    queue.splice(index, 1);
                    renderQueue();
                });
                row.append(up, remove);
                queueList.append(row);
            });
        }
        const version = variant => variant === 's' ? '异色' : '普通';
        const schedule = queueTaskButton(automation, 'mega', status, () => {
            if (!queue.length) throw Error('请先加入普通或异色石头。');
            return {
                label: queue.map(row => version(row.variant) + row.stone.name + '（' + row.label + '）').join('、'),
                config: queue.map(row => ({key:row.stone.key, variant:row.variant, chapter:row.chapter, kind:row.kind, label:row.label})),
            };
        });
        schedule.disabled = true;
        queueControls.append(schedule);
        (automation.queueHandlers ??= Object.create(null)).mega = {
            done: (config, save) => config.length && config.every(row => hasMegaStone(save, row.key, row.variant)),
            checkpoint: () => queue.map(task => ({key:task.stone.key, variant:task.variant, waitUntil:task.waitUntil})),
            waiting: () => running() && !farm && queue.length > 0,
            wait(config, save, checkpoint) {
                const list = validateStoneTasks(config, save, checkpoint);
                const now = Date.now();
                const reasons = [];
                for (const task of list) {
                    const reason = taskWait(task, save, now);
                    if (!reason) return '';
                    reasons.push(task.stone.name + reason);
                }
                return reasons.join('、');
            },
            run(config, save, checkpoint) {
                const list = validateStoneTasks(config, save, checkpoint);
                prior = queue;
                queue = list;
                startQueue();
            },
            cancel: () => finish('已停止队列刷石，游戏仍停留在当前区域。'),
        };
        function validateStoneTasks(config, save, checkpoint) {
            const {build} = gameBuild();
            if (!MEGA_ROUTE_BUILDS.has(build) || !megaLeagueDone(save)) throw Error('请确认游戏版本并通关卡洛斯联盟。');
            const stones = missingMegaStones(save);
            const list = config.filter(row => !hasMegaStone(save, row.key, row.variant)).map(row => {
                const stone = stones.find(item => item.key === row.key && item.missing.includes(row.variant));
                if (!stone || !['spot', 'wild', 'boss'].includes(row.kind) ||
                    (row.kind === 'boss' && row.key === 'lucarionite' && row.variant === 'g'))
                    throw Error('无法确认超级石目标。');
                const route = megaStoneSources(stone, save, build).find(item => item.kind === row.kind);
                const entry = route?.chapters?.find(item => item[0] === row.chapter && item[1] === row.label);
                if (!entry || entry[0] > save.adv.unlocked) throw Error(stone.name + ' · 当前地点不可用。');
                const [chapter, label, areas, when] = entry;
                return {stone, variant:row.variant, chapter, label, areas, when, kind:route.kind, waitUntil:0};
            });
            if (!list.length) throw Error('刷石目标已变化。');
            if (Array.isArray(checkpoint)) {
                // Preserve the current rotation and temporary waits without trusting stored routes.
                const order = new Map(checkpoint.map((task, i) => [task.key + ':' + task.variant, i]));
                const rank = task => order.get(task.stone.key + ':' + task.variant) ?? checkpoint.length;
                list.sort((a, b) => rank(a) - rank(b));
                for (const task of list) {
                    const until = checkpoint[rank(task)]?.waitUntil;
                    if (Number.isFinite(until) && until <= Date.now() + 60000) task.waitUntil = until;
                }
            }
            return list;
        }
        function addToQueue(stone, route, [chapter, label, areas, when], variant) {
            if (prior) { status.textContent = '任务队列执行中，停止后可修改目标。'; return; }
            const idx = queue.findIndex(task => task.stone.key === stone.key && task.variant === variant);
            if (idx >= 0 && queue[idx] === farm?.task) return;
            const task = {stone, variant, chapter, label, areas, when, kind: route.kind, waitUntil: 0};
            if (idx < 0) queue.push(task);
            else queue[idx] = task;
            renderQueue();
            if (!running()) status.textContent = `第 ${idx < 0 ? queue.length : idx + 1} 项 · ${version(variant)}${stone.name}进化石`;
        }
        function taskWait(task, save, now) {
            if (task.kind === 'boss') {
                const {until, next} = megaRaidWindow(task.stone.key, save, undergroundNow(), gameBuild().build);
                if (until && now >= task.waitUntil) return '';
                return '等待首领出现' + (next ? ' · 预计 ' + megaRaidTime(save, next) : '');
            }
            if (task.kind === 'spot') return megaSpotWait(task.stone.key, save, undergroundNow());
            return megaWildWait(task.chapter, task.when, save, now + 3500);
        }
        function selectNext(save, now) {
            for (let i = queue.length - 1; i >= 0; i--) {
                const {stone, variant} = queue[i];
                if (hasMegaStone(save, stone.key, variant)) {
                    queue.splice(i, 1);
                    done++;
                }
            }
            if (!queue.length) {
                finish('刷石队列已完成。', true);
                return;
            }
            const ready = queue.findIndex(task => !taskWait(task, save, now));
            if (ready === -1) {
                const waits = queue.map(task => `${task.stone.name}${taskWait(task, save, now)}`);
                if (automation.taskQueue?.defer?.('mega', waits.join('、'))) return;
                status.textContent = '队列等待中 · ' + waits.join('、');
                resumeAt = now + 5000;
            } else {
                queue.push(...queue.splice(0, ready));
                farm = {...queue[0], task: queue[0], next: 0, nextSave: 0, rounds: 0};
                farmStatus('准备前往获取地点');
            }
            renderQueue();
        }
        function deferFarm(now) {
            queue.push(queue.shift());
            farm = null;
            resumeAt = now;
        }
        function completeFarm(message) {
            if (farm.stopMessage) {
                finish(farm.stopMessage);
                return;
            }
            queue.shift();
            done++;
            if (!queue.length) {
                finish(message + '刷石队列已完成。', true);
                return;
            }
            farm = null;
            resumeAt = Date.now() + 600;
            display();
            renderQueue();
            status.textContent = message + '准备切换下一项。';
        }
        function farmStatus(text) {
            const message = `${version(farm.variant)}${farm.stone.name}进化石 · ${text}`;
            if (status.textContent !== message) status.textContent = message;
        }
        function tickFarm() {
            if (!running() || taskControl.paused || document.hidden) return;
            let save = read();
            if (automation.taskQueue?.guard('mega', save) === false || automation.monitor?.protect('mega',save)) return;
            const now = Date.now();
            if (!MEGA_ROUTE_BUILDS.has(gameBuild().build) || !megaLeagueDone(save)) {
                finish('已停止，无法确认游戏版本或卡洛斯联盟进度。');
                return;
            }
            if (!farm) {
                if (now >= resumeAt) selectNext(save, now);
                if (!farm) return;
            }
            if (farm.refreshRoute && now >= farm.nextSave) {
                farm.nextSave = now + 1200;
                document.querySelector('#speed-btns button.on:not(:disabled)')?.click();
                save = read();
            }
            const state = save?.adv;
            const {stone, chapter, label, areas, kind} = farm;
            if (!state) {
                finish('已停止，无法确认游戏版本或卡洛斯联盟进度。');
                return;
            }
            const isBoss = kind === 'boss';
            const inBoss = isBoss && state.zone?.mch === stone.key;
            const obtainedMessage = hasMegaStone(save, stone.key, farm.variant)
                ? `已取得${version(farm.variant)}${stone.name}进化石。` : '';
            if ((obtainedMessage || farm.stopMessage) && !inBoss) {
                completeFarm(obtainedMessage);
                return;
            }
            if ((!inBoss && state.zone) || state.event || state.tower || state.league) {
                finish('已停止，游戏已进入其他挑战。');
                return;
            }
            if (document.querySelector('#modal-root.open, .cu-veil, #enemy-slot .enemy.in-ball')) return;
            if (inBoss) {
                if (obtainedMessage || farm.stopMessage) {
                    const entry = mapEntry(chapter);
                    if (entry) {
                        entry.row.click();
                        if (switchChapter(entry, chapter, false)) completeFarm(obtainedMessage);
                    }
                } else {
                    const wins = megaRaidWins(save, stone.key);
                    if (farm.lastRaidWins !== wins) {
                        farm.lastRaidWins = wins;
                        updateMegaDetails();
                    }
                    farmStatus(wins === null ? '正在挑战超级首领' : `正在挑战超级首领 · 累计胜利 ${wins} 场`);
                }
                return;
            }
            if (taskWait(farm.task, save, now)) {
                deferFarm(now);
                return;
            }
            if (kind === 'spot' && state.chapter === chapter && Array.isArray(state.nodes)) {
                farm.refreshRoute = true;
                const gemAhead = state.nodes.some((node, index) => index >= state.node && node?.find?.gem === stone.key);
                if (gemAhead) {
                    farmStatus(`问号已出现，正在前往拾取 · ${label}`);
                    return;
                }
                if (state.nodes.length && !state.nodes.some(node => node?.name === MEGA_SPOTS[stone.key].area)) {
                    finish('已停止，这章路线里找不到所选问号地点。');
                    return;
                }
                const battlesLeft = queuedMegaSpot(save, stone.key) ? 0 : megaSpotBattlesLeft(stone.key, save);
                if (battlesLeft && state.node < state.nodes.length) {
                    farmStatus(`正在刷${label} · 距下次问号判定还差 ${battlesLeft} 场战斗`);
                    return;
                }
            }
            if (kind === 'wild' && state.chapter === chapter && Array.isArray(state.nodes)) {
                const last = lastMegaWildNode(state.nodes, areas);
                if (last < 0) {
                    finish('已停止，这章路线里找不到所选野怪区域。');
                    return;
                }
                farm.refreshRoute = state.node >= Math.max(0, last - 1);
                if (state.node <= last) {
                    farmStatus(`正在刷${label} · 已重开 ${farm.rounds} 次`);
                    return;
                }
            }
            if (state.pending || state.battle?.enemies?.some(enemy => enemy?.shiny)) return;
            if (now < farm.next) return;
            farm.next = now + (isBoss ? 10000 : 3000);
            const entry = mapEntry(chapter);
            if (!entry) {
                finish('已停止，暂时无法打开所选章节。');
                return;
            }
            if (isBoss) {
                entry.row.click();
                entry.map.querySelector('[data-ch-tab="raid"]:not(.on)')?.click();
                const fight = entry.map.querySelector(`.ch-det button[data-zone="${9000000 + MEGA_BOSS_IDS[stone.key]}"]`);
                if (isVisible(fight)) {
                    fight.click();
                    farmStatus('已进入超级首领挑战');
                    return;
                }
                farm.task.waitUntil = now + 60000;
            }
            if (!switchChapter(entry, chapter, state.chapter === chapter)) {
                finish('已停止，地图暂时无法重开所选章节。');
                return;
            }
            farm.rounds++;
            farm.refreshRoute = kind === 'spot';
            if (isBoss) deferFarm(now);
            else if (kind === 'spot') farmStatus(`正在检查${label}的问号 · 已重开 ${farm.rounds} 次`);
            else farmStatus(`正在刷${label} · 已重开 ${farm.rounds} 次`);
        }
        function startQueue() {
            if (automation.owner) {
                status.textContent = '请先停止当前的自动任务。';
                return;
            }
            if (!read()?.team?.length) {
                status.textContent = '请先配置冒险队伍。';
                return;
            }
            done = 0;
            taskControl.start();
            resumeAt = 0;
            renderQueue();
            tickFarm();
        }

        function go(route, chapter) {
            if (document.querySelector('#modal-root.open')) {
                status.textContent = '请先处理游戏弹窗，再前往获取地点。';
                return;
            }
            if (chapter != null) {
                const [region, title] = MEGA_ROUTES[chapter];
                if (!document.querySelector('#screen-adventure.active, #screen-map.active')) {
                    document.querySelector('#tabs button[data-screen="adventure"]:not(.locked)')?.click();
                }
                const currentMap = document.querySelector('#screen-map.active #map-root');
                const map = currentMap ? selectMapRegion(currentMap, region) : openMap(region)?.map;
                const row = map?.querySelector(`button.mp-row:not(.locked)[data-ch="${chapter}"]`);
                if (isVisible(row) && route.kind === 'boss') {
                    row.click();
                    status.textContent = '已打开「' + title + '」的地图详情。首领出现时，可在详情里点「挑战」。';
                } else if (isVisible(row) && clickChapter(map, row, String(chapter), false)) {
                    status.textContent = '已前往「' + title + '」。';
                } else status.textContent = '游戏地图暂时无法进入该章节。';
                return;
            }
            const tab = document.querySelector(`#tabs button[data-screen="${route.screen}"]:not(.locked)`);
            const screen = '#screen-' + route.screen + '.active';
            if (!document.querySelector(screen)) tab?.click();
            if (!document.querySelector(screen)) {
                status.textContent = '游戏尚未开放这个入口。';
                return;
            }
            if (route.sub) {
                const sub = document.querySelector(route.sub);
                if (!isVisible(sub)) {
                    status.textContent = '已打开对应页面，当前入口暂不可用。';
                    return;
                }
                sub.click();
            }
            status.textContent = '已打开对应的游戏页面。';
        }

        function display() {
            list.replaceChildren();
            raidTimes.clear();
            dropDetails.length = 0;
            todayLabel.hidden = method.value !== 'boss';
            wildTime.hidden = method.value !== 'wild';
            todayEmpty.hidden = empty.hidden = true;
            const save = read();
            if (!save?.adv) {
                status.textContent = '找不到本地冒险存档。';
                return;
            }
            const {build} = gameBuild();
            const routesVerified = MEGA_ROUTE_BUILDS.has(build);
            if (!routesVerified) {
                status.textContent = '当前构建的章节尚未核对，可查看获取条件。';
            } else if (!running()) {
                status.textContent = '';
            }
            const leagueDone = megaLeagueDone(save);
            const stones = missingMegaStones(save);
            const total = 2 * Object.keys(MEGA_STONES).length;
            const missing = stones.reduce((sum, stone) => sum + stone.missing.length, 0);
            list.append(element('p', `已获得 ${total - missing}/${total} · 缺 ${missing} 个普通或异色版本`, 'muted'));
            if (!leagueDone) list.append(element('p', '剧情赠送可随剧情领取。其余获取方式需先通过卡洛斯联盟。', 'notice'));
            const period = wildTime.hidden ? '' : wildTime.value;
            let geodeRows;
            const geodeForecast = () => geodeRows ??= predictGeodeStones(save, build);
            let visible = 0;
            for (const stone of stones) {
                let routes = megaStoneSources(stone, save, build).filter(route => !method.value || method.value === route.kind);
                if (period) {
                    routes = routes.map(route => ({
                        ...route,
                        chapters: route.chapters.filter(([, , , when]) => when === period || (when !== 'day' && when !== 'night')),
                    })).filter(route => route.chapters.length);
                }
                if (!routes.length) continue;
                visible++;
                const card = element('details', undefined, 'mega-stone');
                card.dataset.stone = (stone.name + '进化石 ' + stone.key).normalize('NFKC').toLowerCase();
                card.dataset.missing = stone.missing.join('');
                const variants = stone.missing.map(variant => variant === 's' ? '异色' : '普通').join('、');
                card.append(element('summary', `${stone.name}进化石 · 缺${variants}`));
                for (const route of routes) {
                    const note = element('p', `${MEGA_METHODS[route.kind]} · ${route.text}`, 'muted');
                    card.append(note);
                    if (route.kind === 'geode' && routesVerified)
                        showGeodeStones(card, save, build, stone.key, geodeForecast);
                    if (route.kind === 'boss' && routesVerified) {
                        const time = element('p', undefined, 'muted');
                        const progress = element('p', undefined, 'muted');
                        raidTimes.set(stone.key, {line: time, progress, card,
                            joinable: leagueDone && route.chapters[0][0] <= save.adv.unlocked});
                        card.append(time, progress);
                    }
                    if ((route.kind === 'wild' || route.kind === 'spot') && routesVerified) {
                        const progress = element('p', undefined, 'muted');
                        dropDetails.push({key: stone.key, kind: route.kind, progress});
                        card.append(progress);
                    }
                    const destinations = element('div', undefined, 'toolbar');
                    const requiresLeague = route.kind !== 'story' && !leagueDone;
                    for (const destination of route.chapters ?? [[null, route.label]]) {
                        const [chapter, label] = destination;
                        const button = element('button', chapter == null ? label : `${label} · ${MEGA_ROUTES[chapter][1]}`);
                        button.type = 'button';
                        const chapterUnavailable = chapter != null && (!routesVerified || !(chapter <= save.adv.unlocked));
                        button.disabled = Boolean(requiresLeague || route.finished || chapterUnavailable);
                        button.addEventListener('click', () => go(route, chapter));
                        destinations.append(button);
                        if (route.kind === 'wild' || route.kind === 'boss' || route.kind === 'spot') {
                            for (const variant of stone.missing) {
                                if (route.kind === 'boss' && stone.key === 'lucarionite' && variant === 'g') continue;
                                const auto = element('button', '加入队列 · ' + version(variant) +
                                    (route.chapters.length > 1 ? ' · ' + label : ''));
                                auto.type = 'button';
                                auto.disabled = button.disabled;
                                auto.addEventListener('click', () => addToQueue(stone, route, destination, variant));
                                destinations.append(auto);
                            }
                        }
                    }
                    if (route.finished) card.append(element('p', '存档记录该剧情赠礼已领取。', 'muted'));
                    card.append(destinations);
                }
                list.append(card);
            }
            if (!visible && (todayLabel.hidden || !today.checked)) {
                list.append(element('p', missing ? '这个获取方式下没有缺失的超级石。' : '普通和异色超级石均已集齐。', 'muted'));
            }
            updateMegaDetails();
        }
        function updateMegaDetails() {
            if (!raidTimes.size && !dropDetails.length && todayLabel.hidden) return filterStones();
            const save = read();
            if (!save?.adv) return;
            const {build} = gameBuild();
            const todayOnly = !todayLabel.hidden && today.checked;
            const now = undergroundNow();
            const midnight = new Date(now);
            midnight.setHours(24, 0, 0, 0);
            let available = false;
            for (const [key, {line, progress, card, joinable}] of raidTimes) {
                const {until, next} = megaRaidWindow(key, save, now, build);
                const current = until ? (isSpecialNight(save, now) ? '夜晚开放中，至 ' : '白天开放中，至 ') +
                    MEGA_WINDOW_FORMAT.format(until) + ' · ' : '';
                line.textContent = current + (next ? '下次预计 ' + megaRaidTime(save, next) : '未来 30 天暂无时段') + '（本地时间）';
                progress.textContent = megaRaidProgress(save, key, build);
                const canJoinToday = joinable && (until !== null || (next !== null && next < midnight.getTime()));
                available ||= canJoinToday;
                card.dataset.outside = String(todayOnly && !canJoinToday);
            }
            for (const {key, kind, progress} of dropDetails) {
                progress.textContent = megaDropProgress(save, key, kind, build);
            }
            todayEmpty.hidden = !todayOnly || available || !MEGA_ROUTE_BUILDS.has(build);
            filterStones();
        }
        method.addEventListener('change', display);
        today.addEventListener('change', display);
        wildTime.addEventListener('change', display);
        reread.addEventListener('click', display);
        start.addEventListener('click', startQueue);
        stop.addEventListener('click', () => {
            if (!running()) return;
            if (prior || !farm || taskControl.paused) {
                finish('已停止自动刷石。');
                return;
            }
            farm.stopMessage = '已停止自动刷石。';
            tickFarm();
        });
        document.addEventListener('visibilitychange', tickFarm);
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && !view.hidden && !view.closest('.panel')?.hidden) updateMegaDetails();
        });
        setInterval(tickFarm, 500);
        setInterval(() => {
            if (!document.hidden && !view.hidden && !view.closest('.panel')?.hidden) updateMegaDetails();
        }, 30000);
        return display;
    }

    function mountLeagueFarm(view, automation) {
        const first = 96;
        const champion = 100;
        const start = element('button', '开启刷联盟');
        const stop = element('button', '停止刷联盟');
        start.type = stop.type = 'button';
        stop.disabled = true;
        const toolbar = element('div', undefined, 'toolbar');
        toolbar.append(start, stop);
        const status = element('p', undefined, 'muted');
        status.setAttribute('role', 'status');
        view.append(element('p', '卡洛斯联盟 · 在地图界面挂机，打完冠军前的训练家就重开。若前四位还有未击败的成员，会在那一关提前重开。', 'muted'), toolbar, status);

        let rounds = 0;
        let initialEarned = 0;
        let lastRaw;
        let save;
        let retryAt = 0;
        let saveAt = 0;
        let wentToFirst = false;
        const mapRoot = () => document.querySelector('#screen-map.active #map-root');
        const active = () => automation.owner === 'league';
        const money = () => Number(save?.stats?.earned) || 0;
        let pausedEarned = 0;
        const taskControl = registerAutoTask(automation, 'league', status, () => ({
            title: '刷联盟', target: '卡洛斯联盟',
            detail: '重开 ' + rounds + ' 次 · 战斗收入 +' + Math.max(0, money() - initialEarned).toLocaleString() + ' ₽',
        }), {
            message: '游戏仍会战斗，请留在地图页，避免挑战冠军。',
            changed(paused) {
                read();
                if (paused) pausedEarned = money();
                else initialEarned += money() - pausedEarned;
            },
        });

        function read() {
            try {
                const raw = localStorage.getItem(SAVE_KEY);
                if (raw !== lastRaw) {
                    save = pcSnapshot(raw);
                    lastRaw = raw;
                }
            } catch { save = null; }
            return save?.adv;
        }
        function onMap() {
            if (!mapRoot()) document.querySelector('#tabs button[data-screen="map"]:not(.locked)')?.click();
            return mapRoot();
        }
        function restart(state) {
            const root = onMap();
            const map = root && selectMapRegion(root, 'kalos');
            const row = map?.querySelector('button.mp-row:not(.locked)[data-ch="L"]');
            if (!isVisible(row)) return false;
            const inLeague = state.chapter >= first && state.chapter <= champion;
            const selector = inLeague ? `.ch-det button[data-restart="${first}"]` : '.ch-det button[data-go="L"]';
            let button = map.querySelector(selector);
            if (!isVisible(button)) {
                row.click();
                button = map.querySelector(selector);
            }
            if (!isVisible(button)) return false;
            button.click();
            return Boolean(onMap());
        }
        function stopFarm(message) {
            taskControl.stop(false, message);
            start.disabled = false;
            stop.disabled = true;
            status.textContent = message;
        }
        function missingRequirement(state) {
            if (!MEGA_ROUTE_BUILDS.has(gameBuild().build)) return '当前游戏版本的联盟入口尚未核对。';
            if (!Number.isInteger(state?.unlocked) || state.unlocked < first) return '请先通过卡洛斯冠军之路，解锁联盟。';
            if (state.unlocked > champion || state.badges?.includes('Maître Kalos')) return '这个存档已通关卡洛斯联盟。';
            if (!save.team?.length) return '请先配置冒险队伍。';
            if (state.zone || state.tower || state.league || state.event) return '请先退出特殊挑战，回到普通冒险。';
            return '';
        }
        function tick() {
            if (!active() || taskControl.paused || document.hidden) return;
            onMap();
            const now = Date.now();
            if (now >= saveAt) {
                saveAt = now + 5000;
                // At an unbeaten leader the battle loop can pause before its next autosave.
                document.querySelector('#speed-btns button.on:not(:disabled)')?.click();
            }
            const state = read();
            if (automation.monitor?.protect('league',save)) return;
            const problem = missingRequirement(state);
            if (problem) {
                stopFarm(problem);
                return;
            }
            const inLeague = state.chapter >= first && state.chapter <= champion;
            const node = state.nodes?.[state.node];
            const gym = node?.type === 'gym' && node.gym;
            // Off the adventure screen the game waits before an unbeaten leader.
            const firstVisit = gym && state.chapter === state.unlocked && !state.badges?.includes(gym.badge)
                && !state.paidLeaders?.[`${state.chapter}:${gym.leader}`];
            const championGate = state.chapter === champion && (gym || state.battle?.kind === 'gym');
            const shouldRestart = !wentToFirst || !inLeague || (!state.battle && firstVisit) || championGate;
            if (shouldRestart && !document.querySelector('#modal-root.open, .cu-veil') && now >= retryAt) {
                retryAt = now + 4000;
                if (!restart(state)) {
                    stopFarm('无法重开卡洛斯联盟。请确认地图入口已开放后重试。');
                    return;
                }
                if (wentToFirst) rounds++;
                wentToFirst = true;
            }
            const text = `刷联盟中 · 已重开 ${rounds} 次 · 战斗收入 +${Math.max(0, money() - initialEarned).toLocaleString()} ₽`;
            if (status.textContent !== text) status.textContent = text;
        }
        start.addEventListener('click', () => {
            if (automation.owner) {
                status.textContent = '请先停止其他自动捕获任务。';
                return;
            }
            const problem = missingRequirement(read());
            if (problem || document.querySelector('#modal-root.open, .title-fx, .cu-veil')) {
                status.textContent = problem || '请先进入游戏并处理弹窗。';
                return;
            }
            if (!onMap()) {
                status.textContent = '游戏地图暂时打不开。';
                return;
            }
            rounds = retryAt = saveAt = 0;
            wentToFirst = false;
            initialEarned = money();
            taskControl.start();
            start.disabled = true;
            stop.disabled = false;
            tick();
        });
        stop.addEventListener('click', () => stopFarm('已停止，当前停留在地图。'));
        const adventure = document.getElementById('screen-adventure');
        if (adventure) {
            new MutationObserver(() => {
                if (active() && !taskControl.paused && adventure.classList.contains('active')) onMap();
            }).observe(adventure, {attributes: true, attributeFilter: ['class']});
        }
        document.addEventListener('visibilitychange', tick);
        setInterval(tick, 750);
    }

    const DEX_REGIONS = {kanto: '关都', johto: '城都', hoenn: '丰缘', sinnoh: '神奥', unova: '合众', kalos: '卡洛斯'};
    const DEX_METHODS = {
        wild: '野外捕获', static: '固定遭遇', special: '特殊获取', evolve: '进化', egg: '孵蛋',
        gift: '剧情赠送', trade: '游戏内交换', fossil: '化石复活', other: '待核对',
    };
    const DEX_BUILDS = new Map(Array.from(MEGA_ROUTE_BUILDS, build => [build, UNDERGROUND_TEAM_BUILDS.get(build)]));

    // This function runs with a detached copy of the save in a worker.
    function buildDexReport(engine, {raw, key, now, names, specialIds}) {
        const runtime = {
            Clock: {now: () => now}, dispatchEvent() {}, addEventListener() {},
        };
        const storage = {getItem: k => k === 'gachamon-save-v1' ? raw : null, setItem() {}, removeItem() {}};
        engine(runtime, text => text, () => 0, () => 0, storage,
            {documentElement: {lang: 'fr'}, querySelector: () => null}, {hostname: ''}, Math);
        const {Game: game, Adventure: adventure, STORY: story} = runtime;
        game.load();
        const save = game.S;
        if (!Number.isInteger(save.adv?.unlocked)) throw Error('本地存档还没有冒险进度。');
        const region = story.REGIONS.find(entry => entry.key === key && entry.dex);
        if (!region) throw Error('找不到该地区图鉴。');
        const ids = game.regionDexIds(region).filter(id => {
            const mon = game.DEX[id];
            return mon && !mon.legendary && !mon.mythical;
        });
        const label = id => names[id] || game.DEX[id]?.name || '#' + id;
        const missing = new Map(ids.filter(id => !save.dex?.[id]).map(id => [id, {id, name: label(id), routes: []}]));
        const catalog = (id, route) => {
            const entry = missing.get(id);
            if (!entry) return;
            const known = entry.routes.find(existing => existing.kind === route.kind &&
                existing.chapter === route.chapter && existing.area === route.area && existing.from === route.from);
            if (!known) entry.routes.push(route);
            else if (route.ready && !known.ready ||
                Boolean(route.ready) === Boolean(known.ready) && (route.odds || 0) > (known.odds || 0)) Object.assign(known, route);
        };
        const unlocked = save.adv.unlocked;
        const gifts = {...save.adv.gifts};
        const owned = new Set(game.ownedMons().map(mon => mon.id));
        const special = new Set(specialIds);
        for (const id of special) catalog(id, {kind: 'special'});
        const pension = save.pension ?? {};
        for (const egg of [...(pension.eggs ?? []), ...(pension.wait ?? [])]) {
            catalog(egg?.id, {kind: 'egg', present: true});
        }
        for (const [from, evolutions] of Object.entries(runtime.EVOLUTIONS)) {
            for (const evo of evolutions) catalog(evo.to, {
                kind: 'evolve', from: label(from), present: owned.has(Number(from)),
                level: evo.level, item: evo.item, weather: evo.weather, time: evo.time,
            });
        }
        for (const [, fossils] of Object.entries(runtime.CONFIG.UNDERGROUND?.LOOT?.FOSSILS ?? {})) {
            for (const [id] of fossils) catalog(id, {kind: 'fossil', underground: true});
        }
        for (const [chapter, info] of story.CHAPTERS.entries()) {
            if (info.league) continue;
            const areaRegion = info.reg || 'kanto';
            const place = {chapter, region: areaRegion, title: info.name, unlocked: chapter <= unlocked};
            for (const step of info.steps) {
                const route = {...place, area: step.name};
                const gift = step.gift ?? step.reward;
                for (const id of gift?.choices ?? []) catalog(id, {kind: 'gift', ...route, used: Boolean(gifts[gift.key])});
                if (step.kind === 'egg') for (const id of [].concat(step.id)) {
                    catalog(id, {kind: 'egg', ...route, used: Boolean(gifts[step.once])});
                }
                for (const item of Object.keys(step.loot ?? {})) {
                    if (item.startsWith('egg:')) catalog(Number(item.slice(4)), {kind: 'egg', ...route, used: Boolean(gifts[item])});
                }
                if (step.kind === 'trade') for (const [item, id] of step.offers ?? []) {
                    catalog(id, {kind: 'fossil', ...route, item});
                }
                if (step.kind === 'heal') for (const [from, id] of story.TOWN_TRADES?.[step.name] ?? []) {
                    catalog(id, {kind: 'trade', ...route, from: label(from)});
                }
            }
            if (!place.unlocked) continue;
            adventure.buildChapter(chapter);
            for (const node of game.S.adv.nodes ?? []) {
                if (node.type === 'static' && !node.spirit && !node.nocatch && !node.reward) {
                    catalog(node.id, {kind: 'static', ...place, area: node.name, once: node.once, ready: true});
                } else if (node.type === 'wild') {
                    for (const mon of adventure.zonePool(node, chapter, true, null, true)) {
                        // Temporary phenomena do not reliably recur after chapter restart.
                        if (node.phenom || node.roamer) continue;
                        catalog(mon.id, {
                            kind: 'wild', ...place, area: node.name, odds: mon.pct,
                            ready: Boolean(mon.on), when: mon.when,
                        });
                    }
                }
            }
        }
        const rows = Array.from(missing.values());
        for (const row of rows) row.routes.sort((a, b) => Number(Boolean(b.ready)) - Number(Boolean(a.ready))
            || (b.odds || 0) - (a.odds || 0) || Number(Boolean(b.unlocked)) - Number(Boolean(a.unlocked)));
        return {total: ids.length, rows};
    }

    function encounterEngineSource(bundle, build) {
        const engine = undergroundEngineSource(bundle);
        if (!['4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) return engine;
        // Include the chapter weather used by Mega raids in both encounter workers.
        const scope = UNDERGROUND_TEAM_BUILDS.get(build).scope;
        const first = bundle.indexOf(scope + '.MegaChapters=function');
        const last = bundle.indexOf(',' + scope + '.Sfx=new Proxy', first);
        if (first < 0 || last <= first) throw Error('无法读取章节天气规则。');
        return engine + ';\n' + bundle.slice(first, last);
    }

    function localDexMap(bundle, save, now, data = undergroundPortableData(bundle, save, now), build, forRoutes = false) {
        const {dex, forms, story, evolutions} = data;
        const fail = () => { throw Error('当前游戏的章节遭遇表无法识别，请刷新游戏后重试。'); };
        const read = marker => {
            const pos = bundle.indexOf(marker, bundle.indexOf('.CONFIG={'));
            if (pos < 0) fail();
            return data.readAt(pos + marker.length);
        };
        // Decode only data literals. References in trainer teams and loot tables are irrelevant to encounters.
        function table(start, stop) {
            const index = bundle.indexOf(start);
            const end = bundle.indexOf(stop, index);
            if (index < 0 || end < 0) fail();
            const tokens = /"(?:[^"\\]|\\.)*"|\.\.\.t\.UNOWN\.ids|[\p{L}_$][\p{L}\d_$]*\s*(?=:)|\b(?:Vd|Ol|Dl|Wd|Cl|Nl|ql|Fl|_l|au|su|jl|Bl)\b|![01]|-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gu;
            try {
                return JSON.parse(bundle.slice(index + start.length, end).replace(tokens, (part, i, source) => {
                    if (part.startsWith('"')) return part;
                    if (source[i + part.length] === ':') return JSON.stringify(part);
                    if (part === '...t.UNOWN.ids') return [201, ...Array.from({length: 27}, (_, j) => 20101 + j)].join(',');
                    if (part === '!0' || part === '!1') return String(part === '!0');
                    // Nl and Fl can refer to an egg reward or a trainer pool, depending on the build.
                    if (part === 'Nl' || part === 'Fl') return source.slice(i - 5, i) === 'pool:' ? '[]' : '{}';
                    if (part === 'Dl' || part === 'ql' || part === '_l' || part === 'jl' || part === 'Bl') return '{}';
                    if (part === 'Vd' || part === 'Ol' || part === 'Wd' || part === 'Cl' || part === 'au' || part === 'su') return '[]';
                    return String(Number(part));
                }));
            } catch { fail(); }
        }
        const chapters = table('CHAPTERS:', '},t.STORY.starterOf');
        const trades = table('TOWN_TRADES:', ',ITEM_TABLE:');
        const habitats = read('.HABITATS='), weather = read(',WEATHER:'), stages = read(',STAGE_ODDS:');
        const safari = read(',SAFARI_DAYS:'), extras = read(',ZONE_EXTRAS:');
        const forestRules = read(',CONDITIONAL_WILD:').RULES.filter(rule => rule.bg === 'forest' && !rule.area && !rule.place);
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        const homeZone = /^(Asia\/(Shanghai|Chongqing|Chungking|Harbin|Urumqi|Kashgar)|PRC)$/.test(timezone) ? 'cn' :
            /^(Asia\/(Hong_Kong|Macau|Macao|Tokyo|Seoul|Pyongyang)|Hongkong|Japan|ROK)$/.test(timezone) ? 'east' :
            /^(America\/.*|US\/.*|Canada\/.*|Brazil\/.*|Chile\/.*|Mexico\/.*|Cuba|Jamaica|Navajo|Pacific\/(Honolulu|Johnston)|Atlantic\/(Bermuda|South_Georgia|Stanley)|EST5EDT|CST6CDT|MST7MDT|PST8PDT|EST|MST|HST)$/.test(timezone) ? 'am' :
            /^(Asia\/(Ho_Chi_Minh|Saigon|Bangkok|Phnom_Penh|Vientiane|Taipei|Singapore|Kuala_Lumpur|Kuching|Jakarta|Makassar|Jayapura|Pontianak|Manila|Brunei|Dili)|ROC|Singapore|Australia\/.*|Pacific\/.*|NZ)$/.test(timezone) ? 'sea' : 'eu';
        const patterns = {cn:[[66603,66616],[66605,66619],[66615,66608]], east:[[66610],[66612],[66614]],
            am:[[66606],[66618],[66607]], sea:[[66601],[66611],[66617]], eu:[[666],[66602],[66609]]};
        const zone = Object.hasOwn(patterns, save.vivz?.z) ? save.vivz.z : homeZone;
        const vivillon = patterns[zone][0][0];
        // Evolution can renew a stale location. Resolve the same pool without editing the save.
        const vivillonGroups = patterns[zone !== homeZone && now - (save.vivz?.at || 0) >= 30 * 86400000 ? homeZone : zone];
        const daily = read(',DAILY_SPOTS:').map((rule, i) => [dailySite(['hoenn', 'sinnoh', 'honey'][i], now)[0], rule]);
        const p = parisDateParts(now);
        const safariType = safari.types[(Date.UTC(+p.year, +p.month - 1, +p.day) / 86400000) % safari.types.length];
        const date = new Date(now), hour = date.getHours();
        const seasons = ['spring','summer','autumn','winter'];
        const season = seasons[Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 259200000) % 4];
        const regions = chapters.map(c => story.REGIONS.find(r => r.key === (c.reg || 'kanto')));
        const aces = chapters.map((c, i) => c.ace ?? (regions[i].ace[0] + regions[i].ace[1] *
            chapters.slice(0, i).filter((other, j) => regions[i] === regions[j] && other.ace == null).length + (c.aceUp || 0)));
        const scenes = new Map();
        for (const match of bundle.matchAll(/\["([^"]+)"\]=\{src:"[^"]+",indoor:!([01])/g)) scenes.set(match[1], match[2] === '0');
        const climate = (step, region) => {
            const raw = typeof step.climate === 'string' ? weather.CLIMATES[step.climate] : step.climate;
            const weights = weather.REGION_WEIGHTS?.[region];
            const table = {...(raw || weather.CLIMATES[step.bg])};
            for (const name of Object.keys(table)) {
                if (weather.REGION_OFF?.[region]?.includes(name)) delete table[name];
                else table[name] *= (weights?.all?.[name] ?? 1) * (weights?.[step.bg]?.[name] ?? 1);
            }
            return table;
        };
        const climates = chapters.map((c, i) => {
            const table = {};
            for (const step of c.steps.filter(s => s.kind === 'route' && !s.indoor)) {
                for (const [name, n] of Object.entries(climate(step, regions[i].key))) table[name] = (table[name] || 0) + n;
            }
            return table;
        });
        const raidRoutes = new Map([
            ['Route 12-13','slowbronite'], ['Lac Colère','gyaradosite'], ['Route 120','absolite'],
            ['Route 216','abomasite'], ['Route 217','abomasite'], ['Route 1','pidgeotite'], ['Route 2','pidgeotite'],
            ['Route 110','manectite'], ['Route 114','altarianite'], ['Sommet du Mont Mémoria','glalitite'], ['Route 124','sharpedonite'],
        ]);
        function conditions(step, chapter) {
            const indoor = step.indoor ?? scenes.get(step.scene) ?? (chapter !== 95 && /^(cave|gym|pokecenter)/.test(step.bg) ||
                Boolean(step.areas?.some(key => key.includes('dragons-den'))));
            const forced = chapters[chapter].day && save.adv.unlocked <= chapter;
            const phase = forced ? 'day' : hour < 8 || hour >= 20 ? 'night' : hour < 10 ? 'morning' : 'day';
            const key = 'ch' + chapter, slot = Math.floor(now / weather.SLOT_MS);
            const override = chapters[chapter].weather;
            if (override && !indoor) return {indoor, phase, season, weather: Array.isArray(override) ? override[slot % override.length] : override};
            const roaming = forRoutes && !indoor && megaRoamingWeather(chapter, save, now);
            if (roaming) return {indoor, phase, season, weather: roaming};
            let count = 0, sky = null;
            while (!indoor && count < 64 && specialWeatherRoll(key + '|' + (slot - count)) < weather.CHANCE) count++;
            if (count % 2) {
                const choices = Object.entries(climates[chapter]).filter(([name]) => phase !== 'night' || !weather.TYPES[name]?.daylight);
                let roll = specialWeatherRoll(slot + '|' + key) * choices.reduce((sum,[,w]) => sum + w, 0);
                const picked = choices.find(([,w]) => (roll -= w) <= 0)?.[0];
                const local = climate(step, regions[chapter].key);
                sky = [picked, ...(weather.TRANSLATE[picked] || [])].find(name => local[name] &&
                    (phase !== 'night' || !weather.TYPES[name]?.daylight)) ?? null;
            }
            if (!forRoutes) {
                // After the Kalos League these routes only get blizzards during the Abomasnow raid.
                if (['4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build) && chapter === 55 && !indoor && megaLeagueDone(save) &&
                    (step.name === 'Route 216' || step.name === 'Route 217')) {
                    if (megaRaidActive('abomasite', slot, save, now, build)) sky = 'blizzard';
                    else if (sky === 'blizzard') sky = 'snow';
                }
            } else if (!indoor && chapter <= save.adv.unlocked && megaLeagueDone(save) && NATURAL_RAID_BUILDS.has(build)) {
                const raid = raidRoutes.get(step.name);
                const boss = raid && MEGA_BOSSES[raid];
                if (boss && boss[0] === chapter) {
                    const state = save.link ? {...save, link:{...save.link, side:regions[chapter].key === save.link.to ? 'to' : 'from'}} : save;
                    if (megaRaidActive(raid, slot, state, now, build)) sky = boss[3];
                    else if (sky === boss[3]) sky = ({storm:'rain', blizzard:'snow'})[sky] || sky;
                }
            }
            return {indoor, phase, season, weather: sky};
        }
        const previous = new Map();
        for (const [from, rules] of Object.entries(evolutions)) {
            if (!dex[from]?.baby) for (const rule of rules) previous.set(rule.to, {from: +from, level: rule.level});
        }
        function zonePool(step, chapter, evolve = true, rawPool = false) {
            const key = step.habitat || step.name + '|' + (step.areas?.join('+') || 'species');
            const habitat = habitats[key] || (step.species ? {base: Object.fromEntries(step.species.map(id => [id, 1]))} :
                step.areas?.[0] === 'bw:driftveil-drawbridge-area' ? {base: {580: 20}} : null);
            if (!habitat) return [];
            const {indoor, phase, weather: sky} = conditions(step, chapter);
            if (rawPool && !habitats[key] && step.areas?.[0] === 'bw:driftveil-drawbridge-area') {
                const boosts = weather.TYPES[sky]?.encounters || {};
                habitat.base[580] *= dex[580].types.reduce((w, type) => w * (boosts[type] ?? 1), 1);
            }
            const {base = {}, lv, allow, ...rules} = habitat;
            const active = new Set(indoor ? [] : [phase, phase === 'morning' ? 'day' : phase, sky, season]);
            const pool = {...base}, babies = new Set(allow), denied = new Set();
            const routes = chapters[chapter].steps.filter(s => s.kind === 'route');
            const index = routes.indexOf(step);
            const [low, high] = chapters[chapter].lv || [regions[chapter-1] === regions[chapter] ? aces[chapter-1] : (regions[chapter].base || 0) + 2, aces[chapter]-1];
            const split = i => Math.round(low + (high - low) * i / routes.length);
            const min = step.lv?.[0] ?? split(index);
            const max = step.lv?.[1] ?? Math.max(split(index) + 1, split(index + 1));
            const valid = id => (id >= 20101 && id <= 20127 ? 201 : forms.baseOf(id)) <= regions[chapter].dex[1];
            const level = (id, value = max) => {
                let depth = 0;
                for (let k = id; previous.has(k) && depth < 3; k = previous.get(k).from) depth++;
                return Math.min(100, value + (lv?.[id] ?? depth * 2));
            };
            const sum = weights => Object.values(weights).reduce((a, b) => a + b, 0);
            const shift = (group, id, n) => { group[id] = Math.round(((group[id] || 0) + n) * 100) / 100; };
            for (const [area, rule] of [...daily, ...Object.entries(extras)]) {
                if (area !== key && !key.startsWith(area + '|')) continue;
                const items = rule.pool || {[rule.id]: 1};
                const scale = sum(base) * rule.share / ((1 - rule.share) * sum(items));
                for (const [item, amount] of Object.entries(items)) {
                    const id = +item === 412 ? ({mountain:41201, cave:41201, town:41202}[step.bg] || 412) : +item;
                    shift(pool, id, scale * amount);
                    if (rule.babies) babies.add(id);
                }
                for (const [condition, weights] of Object.entries(rule.when || {})) {
                    rules[condition] = {...rules[condition]};
                    for (const [id, n] of Object.entries(weights)) shift(rules[condition], id, scale * n);
                }
            }
            const weights = {...pool}, required = {}, future = {}, bySeason = {}, inactive = new Set();
            // White Forest has a species list in place of a habitat table.
            if (!habitats[key] && step.species) {
                const boosts = weather.TYPES[sky]?.encounters || {};
                for (const id of Object.keys(weights)) {
                    for (const type of dex[id]?.types || []) weights[id] *= boosts[type] ?? 1;
                }
                const baseSum = sum(weights);
                const eligible = new Set([10, 13, 191, 127, 167]);
                if (rawPool) {
                    // The species list retains declaration order, even when a bonus repeats a species.
                    const rows = step.species.map(id => ({id, min, max, w: weights[id]}));
                    for (const rule of forestRules) {
                        const on = rule.when.every(t => t === phase || t === sky);
                        for (const [id, rate] of rule.add || []) if (eligible.has(id)) rows.push({id, min, max, w: on ? baseSum * rate : 0});
                    }
                    return rows;
                }
                for (const rule of forestRules) for (const [id, rate] of rule.add || []) {
                    if (!eligible.has(id)) continue;
                    if (!weights[id]) {
                        required[id] = rule.when;
                        future[id] = baseSum * rate;
                    }
                    if (rule.when.includes(phase)) weights[id] = (weights[id] || 0) + baseSum * rate;
                }
            }
            const seasonal = id => [585, 586].includes(forms.baseOf(+id));
            const timed = id => +id === 550 || +id === 55001;
            for (const [tag, changes] of Object.entries(rules)) {
                if (tag.startsWith('quest:')) {
                    if (!save.adv.gifts?.[tag.slice(6)]) for (const id of Object.keys(changes)) denied.add(id);
                    continue;
                }
                for (const [id, rate] of Object.entries(changes)) {
                    if (pool[id] > 0) {
                        if (!rate && ['day','night'].includes(tag)) {
                            required[id] = [tag === 'day' ? 'night' : 'day'];
                            future[id] = pool[id];
                        }
                    } else if (rate) {
                        (required[id] ||= []).push(tag);
                        future[id] ??= rate;
                    }
                    if (seasons.includes(tag) && rate) {
                        (bySeason[id] ||= []).push(tag);
                        future[id] = Math.max(future[id] || 0, rate);
                    }
                    if (active.has(tag) || (seasonal(id) && tag === season) || (timed(id) && tag === (phase === 'night' ? 'night' : 'day'))) {
                        weights[id] = pool[id] ? weights[id] * rate / pool[id] : rate;
                        if (!rate) inactive.add(id);
                    }
                }
            }
            for (const [id, list] of Object.entries(bySeason)) {
                required[id] = list;
                if (!list.includes(season) && (!indoor || seasonal(id))) inactive.add(id);
            }
            for (const id of inactive) weights[id] = 0;
            const rows = new Map();
            for (const item of new Set([...Object.keys(weights), ...Object.keys(required)])) {
                if (rawPool && !(weights[item] > 0)) continue;
                let id = +item;
                const mon = dex[id], w = weights[item] || 0;
                if (!mon || denied.has(item) || mon.legendary || mon.mythical || !valid(id) || mon.baby && !babies.has(id)) continue;
                if (step.name === safari.zone && !mon.types.includes(safariType)) continue;
                if (!w && (!required[item] || indoor && !seasonal(id) && !timed(id))) continue;
                while (previous.get(id)?.level > level(id)) id = previous.get(id).from;
                const old = rows.get(id), when = required[item];
                if (!old || (!old.on && w)) rows.set(id, {id, w, max: level(id), on: w > 0, when, wOn: future[item]});
                else if (w) {
                    old.w += w;
                    old.when = old.when && when ? [...new Set([...old.when, ...when])] : undefined;
                }
            }
            if (rawPool) return [...rows.values()].map(row => ({...row, min: level(row.id, min)}));
            const total = [...rows.values()].reduce((n, row) => n + row.w, 0);
            if (!total) return [];
            const live = new Map([...rows].filter(([,row]) => row.on));
            const out = [];
            const ordered = [...rows.values()].sort((a,b) => Number(b.on) - Number(a.on) || a.id - b.id);
            for (const row of ordered) {
                const ids = [row.id];
                while (evolve && ids.length < stages.length) {
                    const next = evolutions[ids.at(-1)]?.find(e => e.level && e.level <= row.max && valid(e.to));
                    if (!next) break;
                    ids.push(next.to);
                }
                const norm = stages.slice(0, ids.length).reduce((x, y) => x + y, 0), weight = row.w;
                for (const [i, id] of ids.entries()) {
                    const share = stages[i] / norm;
                    if (!row.on) {
                        if (!live.has(id) && !out.some(entry => entry.id === id)) out.push({...row, id, pct: share * row.wOn / (total + row.wOn)});
                    } else if (i === 0) row.w = weight * share;
                    else if (live.has(id)) live.get(id).w += weight * share;
                    else live.set(id, {...row, id, w: weight * share});
                }
            }
            return [...live.values()].map(row => ({...row, id: row.id === 666 ? vivillon : row.id, pct: row.w / total}))
                .concat(out).sort((a,b) => b.pct - a.pct);
        }
        return {chapters, habitats, trades, zonePool, conditions, vivillonGroups, regions, stages};
    }

    function buildLocalDexReport(bundle, input, build) {
        const save = JSON.parse(input.raw);
        if (!Number.isInteger(save?.adv?.unlocked)) throw Error('本地存档还没有冒险进度。');
        const data = undergroundPortableData(bundle, save, input.now);
        const {chapters, trades, conditions, zonePool} = localDexMap(bundle, save, input.now, data, build);
        const roster = save.fmt === 2 ? save.mz?.m : save.mons;
        const owned = [...(roster || []), ...(save.pension?.mons || []).map(entry => entry.mon)]
            .map(m => Array.isArray(m) ? {id: m[7]?.id ?? m[1]} : m).filter(Boolean);
        function nodes(chapter) {
            const result = [];
            for (const step of chapters[chapter].steps) {
                if (step.kind !== 'route' && step.kind !== 'static') continue;
                const state = conditions(step, chapter);
                if ((step.night && state.phase !== 'night') || (step.day && state.phase === 'night') ||
                    (step.tide === 'low' && Math.floor(input.now / 10800000) % 2 !== 0) ||
                    (step.once && save.adv.gifts?.[step.once])) continue;
                if (step.kind === 'route') {
                    if (step.wild) result.push({type: 'wild', name: step.name, step});
                    continue;
                }
                // Chance-based story encounters are handled by the dedicated special acquisition tab.
                if (step.chance || step.skies || step.caught?.some(id => !save.dex?.[id])) continue;
                if (step.needs && specialItemCount(save, {region: chapters[chapter].reg, item: step.needs}) < (step.needN || 1)) continue;
                result.push({...step, type: 'static'});
            }
            return result;
        }
        return buildDexReport(runtime => {
            runtime.Game = {
                S: save, DEX: data.dex, load() {}, ownedMons: () => owned,
                regionDexIds: ({dex: [start, end]}) => Array.from({length: end - start + 1}, (_, i) => start + i),
            };
            runtime.STORY = {REGIONS: data.story.REGIONS, CHAPTERS: chapters, TOWN_TRADES: trades};
            runtime.CONFIG = data.config;
            runtime.EVOLUTIONS = data.evolutions;
            if (['4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) {
                for (const id of [41201, 41202]) {
                    const mon = data.dex[id];
                    mon.name = mon.name + ' (' + mon.form + ')';
                }
            }
            runtime.Adventure = {
                buildChapter(chapter) { save.adv.nodes = nodes(chapter); },
                zonePool: (node, chapter) => zonePool(node.step, chapter),
            };
        }, input);
    }

    function mountDexCompletion(view, automation, openSpecial) {
        const toolbar = element('div', undefined, 'toolbar');
        const select = (options, label) => {
            const input = element('select');
            input.setAttribute('aria-label', label);
            for (const [value, text] of options) {
                const option = element('option', text);
                option.value = value;
                input.append(option);
            }
            return input;
        };
        const region = select(Object.entries(DEX_REGIONS), '地区');
        const method = select([['', '全部获取方式'], ...Object.entries(DEX_METHODS)], '按获取方式筛选');
        const scan = element('button', '读取图鉴');
        const batch = element('button', '刷此类可捕获项');
        const stop = element('button', '停止补图鉴');
        scan.type = batch.type = stop.type = 'button';
        batch.disabled = true;
        stop.hidden = true;
        toolbar.append(region, method, scan, batch, stop);
        const progress = element('p', undefined, 'muted');
        const status = element('p', undefined, 'muted');
        status.setAttribute('role', 'status');
        const list = element('div');
        const search = pcSearchBox('按名称或图鉴编号筛选', display);
        search.hidden = true;
        view.append(toolbar, progress, status, search, list);
        function matchesDex(row) {
            const q = search.value.trim().toLowerCase().replace(/^#/, '');
            return !q || (/^\d+$/.test(q) ? Number(q) === row.id : row.name.toLowerCase().includes(q));
        }

        let draft, readyRegion, readyOwner, readySlot, loaded, pending, farm, lastRaw, snapshot;
        const getRaw = () => localStorage.getItem(SAVE_KEY);
        const routeKinds = new Set(['wild', 'static']);
        const slots = () => Math.floor(undergroundNow() / 3600000);
        const getSave = () => {
            try {
                const raw = getRaw();
                if (raw !== lastRaw) {
                    snapshot = pcSnapshot(raw);
                    lastRaw = raw;
                }
                return snapshot;
            } catch { return null; }
        };
        const tr = key => window.I18N?.['zh-Hans']?.[key] || key;
        const itemName = key => window.I18N_DATA?.['zh-Hans']?.items?.[key] ?? UNDERGROUND_ITEM_NAMES.get(key) ?? key;
        const taskControl = registerAutoTask(automation, 'dex', status, () => {
            const remaining = farm.targets.filter(item => !snapshot?.dex?.[item.id]);
            const current = remaining.find(item => item.id === farm.targetId && item.current);
            return {
                title: '图鉴补全 · ' + DEX_REGIONS[region.value], target: current?.name || '等待可用遭遇点',
                detail: current ? tr(current.current.area) : status.textContent,
                progress: [farm.targets.length - remaining.length, farm.targets.length],
                queue: remaining.map(item => item.name),
            };
        }, {changed(paused) {
            if (paused && pending) releaseScan(pending);
            if (!paused) farm.slot = null; // Revalidate encounter availability before moving.
        }});
        function snapshotDex(targets) {
            if (readyOwner !== trainerKey(getSave())) throw Error('训练家已切换，请重新读取图鉴。');
            if (!targets.length || !readyRegion || readyRegion !== region.value || farm || pending)
                throw Error('请先读取并选择可刷的目标。');
            return {
                label: DEX_REGIONS[readyRegion] + ' · ' + DEX_METHODS[targets[0].route.kind] + ' · ' + (targets.length === 1 ? targets[0].name : targets.length + ' 只'),
                config: {region:readyRegion, targets:targets.map(({id, name, route}) =>
                    ({id, name, kind:route.kind, chapter:route.chapter, area:route.area}))},
            };
        }
        const schedule = queueTaskButton(automation, 'dex', status, () => snapshotDex(
            chooseTargets(draft.rows.filter(row => !snapshot?.dex?.[row.id]), method.value)
        ), '此类加入任务队列');
        schedule.disabled = true;
        toolbar.append(schedule);
        (automation.queueHandlers ??= Object.create(null)).dex = {
            done: (config, save) => config.targets.length && config.targets.every(item => save.dex?.[item.id]),
            waiting: () => !!farm && !pending && farm.slot === slots() && !farm.targets.some(item => item.current && !snapshot?.dex?.[item.id]),
            run(config, save) {
                if (pending || !Object.hasOwn(DEX_REGIONS, config.region) || save.adv.capture?.on === false)
                    throw Error('请先完成图鉴读取并开启自动捕捉。');
                const targets = config.targets.filter(item => !save.dex?.[item.id]).map(item => {
                    if (!Number.isSafeInteger(item.id) || !routeKinds.has(item.kind)) throw Error('无效的图鉴配置。');
                    return {id:item.id, name:item.name, route:{kind:item.kind, chapter:item.chapter, area:item.area}};
                });
                if (!targets.length) throw Error('图鉴目标已变化。');
                region.value = config.region;
                method.value = targets[0].route.kind;
                readyOwner = trainerKey(save);
                farm = {targets, slot:null, retryAt:0};
                taskControl.start();
                stop.hidden = false;
                region.disabled = scan.disabled = batch.disabled = schedule.disabled = true;
                readDex();
            },
            cancel() {
                if (pending) releaseScan(pending);
                stopFarm('已停止队列补图鉴。');
            },
        };

        function releaseScan(run) {
            runningPreviews.delete(run);
            run.controller.abort();
            clearTimeout(run.timeout);
            run.worker?.terminate();
            if (run.url) URL.revokeObjectURL(run.url);
            if (pending === run) pending = null;
        }
        async function readDex() {
            if (pending) releaseScan(pending);
            const run = {controller: new AbortController(), region: region.value, slot: slots()};
            pending = run;
            run.feature = 'dex';
            runningPreviews.add(run);
            batch.disabled = schedule.disabled = true;
            status.textContent = '正在核对本机图鉴和章节遭遇…';
            try {
                const {build} = gameBuild();
                const native = DEX_BUILDS.get(build);
                const raw = getRaw();
                if (!native) throw Error('当前游戏构建的图鉴规则尚未核对。');
                if (!raw) throw Error('找不到本地游戏存档。');
                const owner = trainerKey(pcSnapshot(raw));
                if (loaded?.build !== build) {
                    const {signal} = run.controller;
                    const {bundle, names} = await forecastAssets(build, native, status, signal);
                    if (pending !== run) return;
                    const engine = encounterEngineSource(bundle, build);
                    const worker = `onmessage=({data})=>{try{postMessage({report:(${buildDexReport})(function(${native.scope ?? 'a'},e,${native.timer},${native.interval ?? 'uo'},localStorage,document,location,Math){\n${engine}\n},data)})}catch(error){postMessage({error:error.message})}};`;
                    loaded = {build, worker, names, bundle};
                }
                if (pending !== run) return;
                const source = loaded;
                const complete = data => {
                    if (pending !== run) return;
                    releaseScan(run);
                    if (owner !== trainerKey(getSave())) {
                        draft = null;
                        stopFarm('训练家已切换，请重新读取图鉴。');
                        return;
                    }
                    if (data.error) {
                        stopFarm(data.error);
                        return;
                    }
                    readyOwner = owner;
                    draft = data.report;
                    readyRegion = run.region;
                    readySlot = run.slot;
                    status.textContent = '';
                    display();
                    if (farm) {
                        const routes = new Map(draft.rows.map(row => [row.id, row.routes]));
                        for (const target of farm.targets) {
                            const choices = routes.get(target.id) ?? [];
                            const kind = target.route.kind;
                            target.current = choices.find(route => route.ready && route.kind === kind &&
                                route.chapter === target.route.chapter && route.area === target.route.area) ??
                                choices.find(route => route.ready && route.kind === kind);
                        }
                        farm.slot = readySlot;
                        tick();
                    }
                };
                const specialIds = SPECIAL_TARGETS.map(target => target.id);
                const input = {raw, key: run.region, now: undergroundNow(), names: source.names, specialIds};
                const fallback = () => {
                    if (pending !== run) return;
                    if (!['c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) return complete({error: '浏览器无法读取图鉴规则，请更新游戏后重试。'});
                    let report;
                    try { report = buildLocalDexReport(source.bundle, input, build); }
                    catch (error) { return complete({error: error.message}); }
                    complete({report});
                };
                if (forecastWorkerBlocked || typeof Worker !== 'function') return fallback();
                try {
                    run.url = URL.createObjectURL(new Blob([source.worker], {type: 'text/javascript'}));
                    run.worker = new Worker(run.url);
                    run.worker.onerror = event => { event.preventDefault?.(); fallback(); };
                    run.worker.onmessageerror = fallback;
                    run.worker.onmessage = ({data}) => data?.report ? complete(data) : fallback();
                    run.timeout = setTimeout(fallback, 10000);
                    run.worker.postMessage(input);
                } catch { fallback(); }
            } catch (error) {
                if (pending !== run) return;
                releaseScan(run);
                stopFarm(error.message);
            }
        }
        function stopFarm(message, success = false) {
            farm = null;
            taskControl.stop(success, message);
            stop.hidden = true;
            region.disabled = false;
            scan.disabled = false;
            display();
            status.textContent = message;
        }
        function tick() {
            if (!farm || taskControl.paused || document.hidden) return;
            const save = getSave();
            if (readyOwner && trainerKey(save) !== readyOwner) {
                if (pending) releaseScan(pending);
                draft = null;
                stopFarm('训练家已切换，已停止补图鉴。');
                return;
            }
            if (automation.taskQueue?.guard('dex', save) === false || pending || automation.monitor?.protect('dex',save)) return;
            const state = save?.adv;
            if (!state || state.zone || state.event || state.league || state.tower || state.capture?.on === false) {
                stopFarm('已停止，请回到普通冒险并开启游戏的自动捕捉。');
                return;
            }
            if (gameBuild().build !== loaded?.build) {
                stopFarm('游戏版本已变化，请刷新游戏后重新读取图鉴。');
                return;
            }
            if (farm.slot !== slots()) {
                if (!pending) readDex();
                return;
            }
            const remaining = farm.targets.filter(item => !save.dex?.[item.id]);
            if (!remaining.length) {
                stopFarm('本轮目标已补齐。', true);
                return;
            }
            const target = remaining.find(item => item.current);
            if (!target) {
                if (automation.taskQueue?.defer?.('dex', '等待下个整点重查遭遇点', 3600000)) return;
                status.textContent = '剩余目标暂时没有可用的遭遇点，等待下个整点重新核对。';
                return;
            }
            if (farm.targetId !== target.id) {
                farm.targetId = target.id;
                display();
            }
            const route = target.current;
            if (document.querySelector('#modal-root.open, .cu-veil, #enemy-slot .enemy.in-ball')) return;
            if (state.chapter === route.chapter) {
                const last = (state.nodes ?? []).findLastIndex(node => node.type === route.kind && node.name === route.area &&
                    (route.kind !== 'static' || (node.id === target.id && node.once === route.once)));
                if (last < 0) {
                    stopFarm('这趟没有预期的遭遇点，请重新读取图鉴。');
                    return;
                }
                if (state.node <= last) {
                    const text = `正在补${target.name} · ${tr(route.area)}`;
                    if (status.textContent !== text) status.textContent = text;
                    return;
                }
            }
            if (state.pending || state.battle?.enemies?.some(enemy => enemy.shiny) || Date.now() < farm.retryAt) return;
            farm.retryAt = Date.now() + 3500;
            if (!goChapter(route, state.chapter === route.chapter)) stopFarm('无法进入或重开所选章节，请检查游戏地图。');
        }
        function chooseTargets(rows, kind) {
            const captured = getSave()?.dex ?? {};
            return rows.filter(row => !captured[row.id] && matchesDex(row)).flatMap(row => {
                const route = row.routes.find(route => route.kind === kind && route.ready);
                return route ? [{id: row.id, name: row.name, route}] : [];
            });
        }
        function start(targets) {
            if (!targets.length) return;
            if (automation.owner) {
                status.textContent = '请先停止当前的自动任务。';
                return;
            }
            if (readyOwner !== trainerKey(getSave()) || readySlot !== slots() || readyRegion !== region.value) {
                status.textContent = '请先重新读取本地区图鉴。';
                return;
            }
            if (!getSave()?.team?.length) {
                status.textContent = '请先配置冒险队伍。';
                return;
            }
            farm = {targets: targets.map(target => ({...target, current: target.route})), slot: readySlot, retryAt: 0};
            taskControl.start();
            stop.hidden = false;
            region.disabled = scan.disabled = batch.disabled = schedule.disabled = true;
            tick();
        }
        function hint(route) {
            const where = route.chapter == null ? '' : [DEX_REGIONS[route.region], tr(route.title), tr(route.area)].filter(Boolean).join(' · ');
            switch (route.kind) {
                case 'wild': return [where, route.ready ? `当前可遇到，约 ${Number((route.odds * 100).toFixed(2))}%` :
                    '条件未满足' + (route.when?.length ? ' · ' + route.when.map(key => WEATHER_NAMES[key] ?? {day: '白天', night: '夜间'}[key] ?? key).join('／') : '')].join(' · ');
                case 'evolve': return [route.from, route.present ? '仓库或队伍已有前置' : '', route.level ? `升到 ${route.level} 级` : '',
                    route.item ? itemName(route.item) : '', route.level || route.item ? '' : '查看游戏内的进化条件'].filter(Boolean).join(' · ');
                case 'egg': return route.present ? '存档里已有这枚蛋，去寄养屋查看' : [where, route.used ? '剧情蛋已领过' : '在此获取蛋'].join(' · ');
                case 'trade': return where + ' · 用' + route.from + '交换';
                case 'fossil': return route.underground ? '地下通道化石掉落' : where + ' · 使用' + itemName(route.item);
                case 'special': return '打开插件的「特殊获取」查看条件';
                default: return [where, route.used ? '这次剧情机会已用过' : ''].filter(Boolean).join(' · ');
            }
        }
        function display() {
            list.replaceChildren();
            progress.textContent = '';
            if (draft && readyOwner !== trainerKey(getSave())) {
                draft = null;
                status.textContent = '训练家已切换，请重新读取图鉴。';
            }
            batch.disabled = schedule.disabled = true;
            search.hidden = !draft || readyRegion !== region.value;
            if (search.hidden) return;
            const captured = getSave()?.dex ?? {};
            const rows = draft.rows.filter(row => !captured[row.id]);
            progress.textContent = `${DEX_REGIONS[readyRegion]} · 已登记 ${draft.total - rows.length}/${draft.total} · 缺 ${rows.length} 只`;
            const kind = method.value;
            const count = routeKinds.has(kind) ? chooseTargets(rows, kind).length : 0;
            batch.disabled = schedule.disabled = Boolean(farm || pending) || !count;
            batch.textContent = search.value.trim() && count ? '刷筛选结果（' + count + '）' : '刷此类可捕获项';
            let shown = 0;
            for (const row of rows) {
                if (!matchesDex(row)) continue;
                const routes = kind === 'other' ? [] : row.routes.filter(route => !kind || kind === route.kind);
                if (kind === 'other' ? row.routes.length : kind && !routes.length) continue;
                shown++;
                const card = element('details', undefined, 'mega-stone');
                card.append(element('summary', row.name));
                if (!routes.length) card.append(element('p', '暂未从本版本查到获取方式。', 'muted'));
                const counts = {};
                for (const route of routes) {
                    counts[route.kind] = (counts[route.kind] || 0) + 1;
                    if (counts[route.kind] > 3) continue;
                    const info = element('p', DEX_METHODS[route.kind] + ' · ' + hint(route), 'muted');
                    card.append(info);
                    const auto = routeKinds.has(route.kind) && route.ready;
                    const screen = route.kind === 'evolve' ? 'team' : route.present && route.kind === 'egg' ? 'pension' :
                        route.underground ? 'underground' : null;
                    if (!auto && !screen && route.kind !== 'special' && (!route.unlocked || route.used)) continue;
                    const button = element('button', auto ? '刷这只' : '前往');
                    button.type = 'button';
                    button.addEventListener('click', () => {
                        if (auto) start([{id: row.id, name: row.name, route}]);
                        else if (route.kind === 'special') openSpecial();
                        else if (screen) document.querySelector(`#tabs button[data-screen="${screen}"]:not(.locked)`)?.click();
                        else if (!goChapter(route)) status.textContent = '游戏地图暂时无法进入该章节。';
                    });
                    card.append(button);
                    if (auto) {
                        const enqueue = queueTaskButton(automation, 'dex', status, () => snapshotDex([{id:row.id, name:row.name, route}]));
                        enqueue.disabled = !!farm || !!pending;
                        card.append(enqueue);
                    }
                }
                list.append(card);
            }
            if (search.value.trim()) progress.textContent += ' · 匹配 ' + shown;
            if (!shown) list.append(element('p', !rows.length ? '已补齐本地区图鉴。' :
                search.value.trim() ? '没有匹配的缺失项，可调整筛选。' : '该方式下没有待补全的条目。', 'muted'));
        }
        scan.addEventListener('click', readDex);
        region.addEventListener('change', () => { search.value = ''; readDex(); });
        method.addEventListener('change', display);
        batch.addEventListener('click', () => start(chooseTargets(draft.rows, method.value)));
        stop.addEventListener('click', () => {
            if (pending) releaseScan(pending);
            stopFarm('已停止补图鉴。');
        });
        document.addEventListener('visibilitychange', tick);
        setInterval(tick, 750);
    }

    const ENCOUNTER_FORECAST_BUILDS = new Set(['4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const WILD_FORECAST_REGIONS = {
        kanto: [0, 1, 151], johto: [14, 152, 251], hoenn: [31, 252, 386],
        sinnoh: [48, 387, 493], unova: [66, 494, 649], kalos: [84, 650, 721],
    };
    const WILD_DEX_FORM_COUNTS = {
        172: 1, 351: 3, 386: 3, 412: 2, 413: 2, 421: 1, 422: 1, 423: 1, 479: 5, 487: 1, 492: 1, 493: 16,
        521: 1, 550: 1, 555: 1, 585: 3, 586: 3, 592: 1, 593: 1, 641: 1, 642: 1, 645: 1, 646: 2, 648: 1, 649: 4,
        666: 19, 668: 1, 669: 4, 670: 4, 671: 4, 676: 9, 678: 1, 681: 1, 710: 3, 711: 3, 720: 1,
    };
    const SLOT_STOPS = [
        'seven berry psy koki pika bar magneti berry psy koki seven pika magneti berry koki psy bar pika magneti berry',
        'bar psy seven koki berry magneti pika koki psy bar berry magneti seven pika koki psy berry magneti pika koki',
        'koki seven psy berry magneti pika bar koki psy berry magneti psy pika koki bar berry magneti psy pika koki',
    ].map(strip => strip.split(' '));
    const SLOT_LINES = [[1, 1, 1], [0, 0, 0], [2, 2, 2], [0, 1, 2], [2, 1, 0]];
    const SLOT_LINE_SETTINGS = {1: 1, 3: 2, 5: 3};
    const SLOT_PAYOUTS = {seven: 220, bar: 66, pika: 15, magneti: 12, psy: 10, koki: 8, berry: 6};
    const SLOT_NAMES = {seven: '7', bar: 'BAR', pika: '皮卡丘', magneti: '小磁怪', psy: '可达鸭', koki: '大舌贝', berry: '树果'};
    const SLOT_MULTIPLIERS = [1, 5, 10, 50, 100, 250];
    const PUSHER_REWARD_BUILDS = new Set(['4a1547283b', '327fba13ff', '221fb9ce33', '95e43dca13', '5718a4349b', 'b2c3cb2405', '9f5e9f1437', '1cf3568bf0', '5dbccb4158', '0f1c482e35', '4c6da440b5', '113c9e7aba', 'be599d53c2', '45817de6b3', 'fc5403600d', 'a67a76f50a', '0858e68d80', 'f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const PUSHER_SHORT_INTERVAL_BUILDS = new Set(['c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const PUSHER_USABLE_GEM_BUILDS = new Set(['109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);
    const PUSHER_GEM_TYPES = [
        'normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground',
        'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
    ];
    const PUSHER_GEM_WEIGHTS = [0.6, 0.28, 0.1, 0.02];
    const PUSHER_STONES = ['fire-stone', 'water-stone', 'thunder-stone', 'leaf-stone', 'moon-stone'];
    const PUSHER_REGION_STONES = {
        johto: ['sun-stone'],
        sinnoh: ['shiny-stone', 'dusk-stone', 'dawn-stone', 'ice-stone'],
    };
    const PUSHER_EVOLUTION_ITEMS = ['kings-rock', 'metal-coat', 'dragon-scale', 'prism-scale', 'deep-sea-tooth', 'deep-sea-scale'];
    const PUSHER_ITEM_NAMES = {
        'fire-stone': '火之石', 'water-stone': '水之石', 'thunder-stone': '雷之石', 'leaf-stone': '叶之石',
        'moon-stone': '月之石', 'sun-stone': '日之石', 'shiny-stone': '光之石', 'dusk-stone': '暗之石',
        'dawn-stone': '觉醒之石', 'ice-stone': '冰之石', 'kings-rock': '王者之证', 'metal-coat': '金属膜',
        'dragon-scale': '龙之鳞片', 'prism-scale': '美丽鳞片', 'deep-sea-tooth': '深海之牙', 'deep-sea-scale': '深海鳞片',
    };
    const ENCOUNTER_SCAN_LIMIT = 30000;

    function encounterSeed(save) {
        const {since, id} = save.trainer ?? {};
        if (!isSeedPart(since) || !isSeedPart(id)) throw Error('找不到有效的训练家种子。');
        return `${since}:${id}`;
    }

    function wildShinyForecast(save, region, now, build, limit = 5) {
        const [, first, last] = WILD_FORECAST_REGIONS[region];
        const dex = save.dex ?? {};
        let complete = true;
        for (let id = first; id <= last && complete; id++) {
            if (dex[id] || (id === 493 && FAIRY_ARCEUS_BUILDS.has(build) && dex[49317])) continue;
            complete = false;
            for (let form = 1; form <= (WILD_DEX_FORM_COUNTS[id] ?? 0) && !complete; form++) {
                complete = Boolean(dex[id * 100 + form]);
            }
        }
        const buff = save.buffs?.shiny;
        const boosted = buff?.key === 'starf-berry' && buff.until > now &&
            !(buff.side === 'from' && save.link?.side === 'to');
        const denominator = 2048 / (complete ? 2 : 1) / (boosted ? 2 : 1);
        const count = save.wildN ?? Math.max(0, Math.floor(Number(save.stats?.battles) || 0));
        if (!isCounter(count) || !isCounter(count + ENCOUNTER_SCAN_LIMIT)) throw Error('无法读取野外遇敌计数。');
        const seed = encounterSeed(save);
        const hits = [];
        for (let offset = 0; offset < ENCOUNTER_SCAN_LIMIT && hits.length < limit; offset++) {
            if (hashRoll(`${seed}|wild|${count + offset}|0`) < 1 / denominator) hits.push(offset + 1);
        }
        const battle = save.adv?.battle;
        const currentShiny = battle?.kind === 'wild' && isCounter(battle.wk) && battle.enemies?.some(mon => mon?.shiny);
        return {count, denominator, complete, boosted, hits, currentShiny};
    }

    // Batch both paths identically so a blocked thread can restart locally
    // from the same immutable counters without touching any casino controls.
    function slotBudget({seed, money, counts}, progress, pause) {
        if (!Number.isSafeInteger(money) || money < 0) throw Error('无法读取当前金币。');
        const units = Math.floor(money / 2500);
        const rows = [], prefix = [0], lines = 5;
        const bets = SLOT_MULTIPLIERS.filter(bet => units >= bet);
        const total = bets.reduce((n, bet) => n + Math.floor(units / bet), 0);
        let done = 0, partial = 0, offset = 0, last = -1;
        function advance() {
            const tick = pause && performance.now();
            while (rows.length < bets.length) {
                const bet = bets[rows.length];
                const spins = Math.floor(units / bet);
                const start = Number(counts[bet + 'x' + SLOT_LINE_SETTINGS[lines]] ?? 0);
                if (!Number.isSafeInteger(start) || start < 0 || !Number.isSafeInteger(start + spins))
                    throw Error('无法读取 ×' + bet + ' 的转数。');
                const limit = Math.min(spins, offset + 512);
                for (; offset < limit; offset++) {
                    partial += predictSlotSpin(seed, bet, lines, start + offset, true);
                    if (bet === 1 && offset < bets[bets.length - 1] - 1) prefix.push(partial);
                    done++;
                }
                if (offset === spins) {
                    const extra = units % bet;
                    const coins = partial + prefix[extra];
                    if (!Number.isSafeInteger(coins)) throw Error('预计游戏币超出可精确计算的范围。');
                    rows.push({lines, bet, spins, primary:partial, extra, coins});
                    offset = partial = 0;
                }
                const percent = Math.floor(done * 100 / total);
                if (percent !== last) { last = percent; progress?.(percent); }
                if (pause && performance.now() - tick > 10) return pause().then(advance);
            }
            return rows.sort((a, b) => b.coins - a.coins || (a.spins + a.extra) - (b.spins + b.extra));
        }
        return advance();
    }

    function mountSlotBudget(slots, automation) {
        const button = element('button', '按现有金币推荐倍率');
        button.type = 'button';
        const output = element('div', undefined, 'output');
        slots.append(button, output);
        let timer;
        const report = element('p', '', 'muted');
        let describeSpin;
        const taskControl = registerAutoTask(automation, 'slotPlan', report, () => describeSpin(), {
            message: '本转如已开始仍会结算，继续前不要手动旋转。',
            changed(paused) { if (!paused) describeSpin(true); },
        });
        function stop(message) {
            clearInterval(timer);
            timer = null;
            taskControl.stop(/^计划完成/.test(message), message);
            button.textContent = '按现有金币推荐倍率';
            report.textContent = message;
        }
        function execute(input, best, build, start) {
            if (timer || automation.owner) { report.textContent = '请先停止其他自动任务。'; return; }
            let done = 0, pending = 0, budget = input.money;
            let spent = input.spent;
            const total = best.spins + best.extra;
            const key = bet => bet + 'x3';
            const counts = {...input.counts};
            describeSpin = resumed => {
                if (resumed && pending) pending = Date.now();
                return {
                    title: '老虎机', target: '×' + (done < best.spins ? best.bet : 1) + ' 倍计划',
                    detail: '已结算 ' + fmt(done) + ' 转 · 剩余预算 ' + fmt(budget) + ' 金币',
                    progress: [done, total],
                };
            };
            function tick() {
                if (taskControl.paused || automation.owner !== 'slotPlan') return;
                try {
                    const root = document.querySelector('#cs-root');
                    const machine = root?.querySelector('.cs-slots');
                    const spin = machine?.querySelector('.cs-start');
                    const mult = machine?.querySelector('.cs-mult');
                    const auto = machine?.querySelector('.cs-auto');
                    if (document.hidden || !root?.querySelector('[data-cs-tab="slots"].on') || !spin?.getClientRects().length ||
                        !mult || !auto || document.querySelector('#modal-root.open, .cu-veil'))
                        return stop('已停止，请在游戏城打开老虎机并保持前台。');
                    if (auto.matches('.on,[aria-pressed="true"]')) return stop('请先关闭游戏自带的自动旋转。');
                    if (pending && Date.now() - pending > 30000) return stop('等待本转结算超时，已停止。');
                    if (pending && mult.disabled) return;
                    const save = pcSnapshot();
                    if (gameBuild().build !== build || encounterSeed(save) !== input.seed) return stop('版本或账号变化，已停止。');
                    const bet = done < best.spins ? best.bet : 1;
                    const cost = bet * 2500;
                    const current = save.casino?.n?.sq ?? {};
                    // Adventure income can change the wallet while the reels are moving.
                    const paid = Number(save.casino?.n?.spent ?? 0);
                    if (!isCounter(paid) || !isCounter(save.money)) return stop('无法核对金币或老虎机支出，已停止。');
                    const matches = delta => SLOT_MULTIPLIERS.every(b =>
                        Number(current[key(b)] ?? 0) === Number(counts[key(b)] ?? 0) + (b === bet ? delta : 0));
                    if (pending) {
                        if (matches(0) && paid === spent) return;
                        if (!matches(1)) return stop('第 ' + (done + 1) + ' 转 · ×' + bet + ' 转数或其他倍率进度变化，已停止，请重新计算。');
                        if (paid - spent !== cost) return stop('第 ' + (done + 1) + ' 转 · 预计花费 ' + fmt(cost) + '，老虎机支出变化 ' + fmt(paid - spent) + '，已停止。');
                        spent = paid;
                        counts[key(bet)] = current[key(bet)];
                        budget -= cost;
                        pending = 0;
                        done++;
                        if (done === total) return stop('计划完成 · 已转 ' + fmt(done) + ' 次，剩余 ' + fmt(save.money) + ' 金币。');
                        return;
                    }
                    if (!matches(0) || paid !== spent) return stop('老虎机转数或支出变化，请重新计算。');
                    if (automation.monitor?.protect('slotPlan',save)) return;
                    const minimum = Math.max(input.reserve || 0, automation.monitor?.gold(save) || 0);
                    if (save.money - cost < minimum) return stop('已到金币保留线，停止执行。');
                    if (budget < cost || save.money - minimum < budget - budget % 2500) return stop('金币不足以完成剩余计划，已停止，请重新计算。');
                    if (!isVisible(mult) || !isVisible(spin)) return stop('老虎机忙，请等当前转动结束再试。');
                    for (let i = 0; i < SLOT_MULTIPLIERS.length && mult.textContent.trim() !== '×' + bet; i++) mult.click();
                    if (mult.textContent.trim() !== '×' + bet || Number(machine.querySelector('.cs-betv')?.textContent.replace(/\D/g, '')) !== cost)
                        return stop('倍率或单次费用不符，已停止。');
                    start.remove();
                    pending = Date.now();
                    report.textContent = '执行中 · ×' + bet + ' · 第 ' + fmt(done + 1) + ' / ' + fmt(total) + ' 转';
                    spin.click();
                } catch (e) { stop('执行已停止 · ' + e.message); }
            }
            taskControl.start();
            button.textContent = '停止执行';
            timer = setInterval(tick, 250);
            tick();
        }

        let job;
        function finish() {
            runningPreviews.delete(button);
            clearTimeout(job?.watchdog);
            job?.worker?.terminate();
            job = null;
            button.textContent = '按现有金币推荐倍率';
        }
        const fmt = n => n.toLocaleString('zh-CN');
        const plan = row => `×${row.bet} 转 ${fmt(row.spins)} 次` + (row.extra ? `，再 ×1 转 ${row.extra} 次` : '');
        button.addEventListener('click', () => {
            if (timer) return stop('已停止，已启动的本转仍会结算。');
            report.textContent = '';
            if (job) {
                finish();
                output.textContent = '已停止计算。';
                return;
            }
            try {
                const {build, problem} = gameBuild();
                if (problem || !ENCOUNTER_FORECAST_BUILDS.has(build)) throw Error(problem || '老虎机规则尚未核对。');
                const save = pcSnapshot();
                const wallet = Math.floor(save?.money);
                const reserve = automation.monitor?.gold(save) || 0;
                const money = Math.max(0,wallet-reserve);
                if (!isCounter(wallet)) throw Error('无法读取当前金币。');
                if (money < 2500) throw Error('可用 ' + fmt(money) + ' 金币' + (reserve ? '（保留 ' + fmt(reserve) + '）' : '') + '，至少需要 2,500 金币才能转一次。');
                const input = {money, reserve, seed: encounterSeed(save), counts: save.casino?.n?.sq ?? {},
                    spent: Number(save.casino?.n?.spent ?? 0)};
                if (!isCounter(input.spent)) throw Error('无法读取老虎机累计支出。');
                const rules = {SLOT_STOPS, SLOT_LINES, SLOT_LINE_SETTINGS, SLOT_PAYOUTS, SLOT_MULTIPLIERS};
                const code = `const {SLOT_STOPS,SLOT_LINES,SLOT_LINE_SETTINGS,SLOT_PAYOUTS,SLOT_MULTIPLIERS}=${JSON.stringify(rules)};
                    ${hashRoll}
                    ${predictSlotSpin}
                    ${slotBudget}
                    onmessage=({data})=>{try{postMessage({rows:slotBudget(data,p=>postMessage({p}))})}
                    catch(e){postMessage({error:e.message})}}`;
                const current = {worker:null, local:false};
                job = current;
                runningPreviews.add(button);
                button.textContent = '停止计算';
                output.textContent = '正在比较五线模式各倍率…';
                const runLocal = async event => {
                    event?.preventDefault?.();
                    if (current !== job || current.local) return;
                    current.local = true;
                    clearTimeout(current.watchdog);
                    current.worker?.terminate();
                    current.worker = null;
                    const pause = () => new Promise((resolve, reject) => setTimeout(() => {
                        if (current !== job) reject(Error('已停止计算。'));
                        else resolve();
                    },0));
                    try {
                        await pause();
                        const rows = await slotBudget(input, p => receive({data:{p}}), pause);
                        receive({data:{rows}});
                    } catch (error) {
                        receive({data:{error:error.message}});
                    }
                };
                const receive = ({data}) => {
                    if (current !== job) return;
                    if (data.p != null) {
                        output.textContent = '正在比较五线模式各倍率 · ' + data.p + '%';
                        return;
                    }
                    finish();
                    if (data.error) { output.textContent = data.error; return; }
                    const best = data.rows[0];
                    output.replaceChildren(element('p', `推荐 ${best.lines} 条线 · ${plan(best)}`, 'egg-shiny'));
                    field(output, '预计获得　', fmt(best.coins) + ' 枚游戏币');
                    field(output, '现有金币　', fmt(wallet) + ' · 剩余 ' + fmt(reserve + money % 2500));
                    if (reserve) field(output, '保留金币　', fmt(reserve) + ' · 可用 ' + fmt(money));
                    const more = element('details');
                    more.append(element('summary', '查看全部可用组合（按游戏币排序）'));
                    for (const row of data.rows) {
                        more.append(element('p', `${row.lines} 条线 · ${plan(row)} → ${fmt(row.coins)} 枚`));
                    }
                    const start = element('button', '执行推荐 · 花费 ' + fmt(money - money % 2500) + ' 金币');
                    start.type = 'button';
                    start.onclick = () => execute(input, best, build, start);
                    output.append(start, report, more, element('p', '请先打开游戏城老虎机，关闭游戏自带自动旋转。固定五线，按原预算用 ×1 补转，挂机新增金币不追加投注。离开页面会停止。', 'muted'));
                };
                if (forecastWorkerBlocked || typeof Worker !== 'function' || money < 25000000) return runLocal();
                try {
                    const url = URL.createObjectURL(new Blob([code], {type:'text/javascript'}));
                    try { current.worker = new Worker(url); } finally { URL.revokeObjectURL(url); }
                    current.worker.onerror = current.worker.onmessageerror = runLocal;
                    const arm = () => {
                        clearTimeout(current.watchdog);
                        current.watchdog = setTimeout(runLocal, 12000);
                    };
                    current.worker.onmessage = event => {
                        if (current.local || current !== job) return;
                        if (event.data?.p != null) arm();
                        receive(event);
                    };
                    arm();
                    current.worker.postMessage(input);
                } catch { runLocal(); }
            } catch (error) {
                finish();
                output.textContent = error.message;
            }
        });
    }

    function predictSlotSpin(seed, multiplier, lineCount, count, totalOnly = false) {
        const key = seed + '|slot|' + multiplier + 'x' + SLOT_LINE_SETTINGS[lineCount] + ':' + count + '|';
        const [a,b,c] = SLOT_STOPS;
        const left = Math.floor(hashRoll(key + 0) * a.length);
        const middle = Math.floor(hashRoll(key + 1) * b.length);
        const right = Math.floor(hashRoll(key + 2) * c.length);
        const wins = totalOnly ? null : [];
        let total = 0;
        for (let i = 0; i < lineCount; i++) {
            const line = SLOT_LINES[i], first = a[(left + line[0]) % a.length];
            if (first !== b[(middle + line[1]) % b.length]) continue;
            const triple = first === c[(right + line[2]) % c.length];
            const coins = triple ? SLOT_PAYOUTS[first] : first === 'berry' ? 2 : first === 'koki' ? 1 : 0;
            if (!coins) continue;
            total += coins;
            if (wins) wins.push({symbol:first, matches:triple ? 3 : 2, coins});
        }
        const coins = total * multiplier;
        return totalOnly ? coins : {wins, coins};
    }

    function pusherStonePool(save) {
        const traveled = Array.isArray(save.travel?.to) ? save.travel.to : [];
        return PUSHER_STONES.concat(...Object.entries(PUSHER_REGION_STONES)
            .filter(([region]) => traveled.includes(region) && save.adv.unlocked >= WILD_FORECAST_REGIONS[region][0])
            .map(([, stones]) => stones));
    }

    function predictPusherDrop(seed, count, stones, rerollPoison = false) {
        const roll = draw => hashRoll(`${seed}|pushsky|${count}|${draw}`);
        let kind = roll(0) - 0.55;
        if (kind >= 0) {
            kind -= 0.3;
            if (kind < 0 && stones.length) return {item: stones[Math.floor(roll(3) * stones.length)]};
            if (kind >= 0 && kind - 0.15 < 0) {
                return {item: PUSHER_EVOLUTION_ITEMS[Math.floor(roll(3) * PUSHER_EVOLUTION_ITEMS.length)]};
            }
        }
        let tierRoll = roll(1);
        let tier = 0;
        for (; tier < PUSHER_GEM_WEIGHTS.length - 1 && (tierRoll -= PUSHER_GEM_WEIGHTS[tier]) >= 0; tier++) {}
        const type = PUSHER_GEM_TYPES[Math.floor(roll(2) * PUSHER_GEM_TYPES.length)];
        // Only poison:3 is unusable without its Arceus form. The redraw uses the original type order.
        if (rerollPoison && tier === 3 && type === 'poison') {
            const usable = PUSHER_GEM_TYPES.filter(key => key !== 'poison');
            return {type: usable[Math.floor(roll(4) * usable.length)], tier};
        }
        return {type, tier};
    }

    function goChapter(route, restart = false) {
        if (!document.querySelector('#screen-map.active')) {
            document.querySelector('#tabs button[data-screen="map"]:not(.locked)')?.click();
        }
        const root = document.querySelector('#screen-map.active #map-root');
        const map = root ? selectMapRegion(root, route.region) : openMap(route.region)?.map;
        const row = map?.querySelector(`button.mp-row:not(.locked)[data-ch="${route.chapter}"]`);
        return isVisible(row) && clickChapter(map, row, String(route.chapter), restart);
    }

    function targetWildPlan(engine, {raw, now, target, skip = -1}) {
        const a = {Clock: {now: () => now}, dispatchEvent() {}, addEventListener() {}};
        const storage = {getItem: key => key === 'gachamon-save-v1' ? raw : null, setItem() {}, removeItem() {}};
        engine(a, text => text, () => 0, () => 0, storage,
            {documentElement: {lang: 'fr'}, querySelector: () => null}, {hostname: ''}, Math);
        const {Game: game, Adventure: adventure} = a;
        game.load();
        const save = game.S;
        const {chapter, area, id, once} = target;
        if (once && !save.adv.gifts?.[once]) throw Error('请先在「特殊获取」完成该形态的首次捕捉。');
        if (!(save.adv.unlocked >= chapter)) throw Error('尚未开放目标章节。');
        if (!save.team?.length) throw Error('请先配置冒险队伍。');
        const count = game.nextWild();
        const state = {...save, adv: {...save.adv, nodes: save.adv.nodes ?? [], chapter, zone: null, event: null, league: null,
            tower: null, battle: null, pending: null}, road: null};
        return game.sandbox(state, () => {
            adventure.ensure();
            state.adv.chapter = chapter;
            adventure.buildChapter(chapter);
            game.healTeam();
            const adv = state.adv;
            const nodes = adv.nodes.filter(n => n.type === 'wild' && !n.roamer && !n.megaRaid);
            const node = nodes.find(n => n.name === area && !n.phenom && !n.roamer && !n.megaRaid);
            if (!node) throw Error('当前路线没有常规目标遭遇点，请稍后重试。');
            if (id === 132 && game.buff?.('rare')?.key === 'cheri-berry')
                throw Error('樱子果生效时不会遇到百变怪，请等待效果结束。');
            const pool = adventure.zonePool(node, chapter, true, null, true);
            if (!pool.some(row => row.id === id && row.on)) throw Error('当前遇敌池没有目标，请检查时段和天气。');
            const chance = game.shinyRate(target.region) * game.buffMult('shiny');
            const hits = [];
            const end = count + 300000;
            for (let k = Math.max(count, skip + 1); k < end && hits.length < 3; k++) {
                if (game.fixedRoll('wild', k) >= chance) continue;
                // Play the actual encounter on an isolated copy, including the chapter's mythical roll.
                Object.assign(adv, {chapter, nodes: [node], node: 0, battle: null, pending: null});
                state.wildN = k;
                const events = adventure.step();
                if (!adv.battle && events.some(e => e.type === 'heal')) {
                    adv.nodes = [node];
                    adv.node = 0;
                    adventure.step();
                }
                const battle = adv.battle;
                if (battle?.wk !== k) throw Error('无法核对野外遇敌序号，请回到普通冒险。');
                if (battle.enemies.some(mon => mon.id === id && mon.shiny)) hits.push(k);
            }
            return {hits, count, end, first: nodes.indexOf(node)};
        });
    }

    async function localTargetWildPlan(bundle, build, {raw, now, target, skip = -1}, signal) {
        const save = routeWildRegion(JSON.parse(raw), target.region);
        const {chapter, area, id, once} = target;
        if (once && !save.adv.gifts?.[once]) throw Error('请先在「特殊获取」完成该形态的首次捕捉。');
        if (!(save.adv.unlocked >= chapter)) throw Error('尚未开放目标章节。');
        if (!save.team?.length) throw Error('请先配置冒险队伍。');
        if (!['c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) throw Error('该构建尚未核对本地定向路闪。');
        const {chapters, zonePool} = localDexMap(bundle, save, now, undefined, build);
        const routes = chapters[chapter].steps.filter(step => step.kind === 'route' && step.wild);
        const index = routes.findIndex(step => step.name === area);
        if (index < 0) throw Error('当前路线没有常规目标遭遇点，请稍后重试。');
        const first = routes.slice(0, index).reduce((sum, step) => sum + step.wild, 0);
        const activeBerry = key => {
            const buff = save.buffs?.[key];
            return buff?.until > now && !(buff.side === 'from' && save.link?.side === 'to') ? buff.key : '';
        };
        const rare = activeBerry('rare');
        if (id === 132 && rare === 'cheri-berry') throw Error('樱子果生效时不会遇到百变怪，请等待效果结束。');
        const dex = activeBerry('dex') === 'enigma-berry';
        const rows = zonePool(routes[index], chapter, !!(rare || dex)).filter(row => row.on && row.w > 0);
        const goal = rows.find(row => row.id === id);
        if (!goal) throw Error('当前遇敌池没有目标，请检查时段和天气。');
        // The target is last in each active base pool, except for Munchlax after Spiritomb on honey days.
        // For berry effects the sum over evolution stages is the denominator of the species roll.
        const uncommon = new Set([185,280,281,397,400,42,93,266,267,413,416,420,421,446,404,73,224,
            279,419,441,42301,398,402,164,53,184,311,312,352,67,221,473,308,460,362,478,22,61,75,
            110,111,112,227,323,354,24,28,80,99,117,119]);
        const scarce = new Set([113,130,132,442,214,479,47904,47902,47905,47903,126,47901]);
        const region = save.mz?.r?.indexOf(target.region) ?? -1;
        const weight = row => {
            const entry = save.dex?.[row.id];
            const caught = Array.isArray(entry) ? region >= 0 && (entry[2] & (1 << region)) : entry?.regs?.[target.region];
            let w = row.w * (dex && !caught ? 3 : 1);
            if (rare === 'cheri-berry' && (scarce.has(row.id) || uncommon.has(row.id))) return 0;
            if (rare === 'bluk-berry' && uncommon.has(row.id) || rare === 'nanab-berry' && scarce.has(row.id)) w *= 2;
            return w;
        };
        const total = rows.reduce((sum, row) => sum + weight(row), 0);
        if (!weight(goal) || !(total > 0)) throw Error('当前树果会排除目标，请等待效果结束。');
        const tail = id === 442 ? rows.find(row => row.id === 446) : null;
        const upper = 1 - (tail ? weight(tail) / total : 0);
        const lower = upper - weight(goal) / total;
        const {count, denominator} = wildShinyForecast(save, target.region, now, build);
        const seed = encounterSeed(save);
        const end = count + 300000;
        if (!isCounter(end)) throw Error('无法读取野外遇敌计数。');
        const hits = [];
        let last = Date.now();
        for (let k = Math.max(count, skip + 1); k < end && hits.length < 3; k++) {
            if ((k & 2047) === 0 && Date.now() - last >= 10) {
                await new Promise(resolve => setTimeout(resolve, 0));
                last = Date.now();
            }
            if (signal?.aborted) throw Error('已停止。');
            if (hashRoll(`${seed}|wild|${k}|0`) >= 1 / denominator ||
                hashRoll(`${seed}|wildsp|${k}|0`) < .0003) continue;
            const roll = hashRoll(`${seed}|wildsp|${k}|1`);
            if (roll >= lower && roll < upper) hits.push(k);
        }
        return {hits, count, end, first};
    }

    function wildMatches(node, target) {
        return !!node && node.name === target.area && !node.phenom && !node.roamer && !node.megaRaid &&
            (!target.lv || target.lv.every((n,i)=>node.lv?.[i] === n));
    }

    // Use a single sequence for every region. Each region applies its own shiny rate.
    async function wildCollectionPlan(bundle, build, raw, now, names, signal, ids, skip = -1, preciseOnly = false) {
        const save = pcSnapshot(raw);
        if (!save?.adv || !save.dex) throw Error('未找到本地冒险存档或图鉴。');
        const got = shinyFamilyDex(save.dex,build);
        const seed = encounterSeed(save);
        const cache = {catalog:true}, catalog = new Map(), groups = [], keep = new Set();
        let count = 0;
        for (const [region,[start]] of Object.entries(WILD_FORECAST_REGIONS)) {
            if (save.adv.unlocked < start) continue;
            const rows = await localRouteWildForecast(bundle,build,{raw,now,region,k:0},signal,cache);
            const before = keep.size;
            for (const row of rows) {
                if (ids) {
                    if (row.ids.some(id=>ids.has(id) && !got.has(id) && !row.blocked.includes(id) &&
                        (!preciseOnly || row.preciseIds.has(id)))) keep.add(row.step);
                    continue;
                }
                for (const m of routeWildLabels([row],names)[0].options) {
                    const precise = row.preciseIds.has(m.id);
                    if (m.blocked || got.has(m.id) || (preciseOnly && !precise)) continue;
                    if (!catalog.has(m.id)) catalog.set(m.id,{...m,regions:new Set(),preciseRegions:new Set()});
                    const entry = catalog.get(m.id);
                    entry.regions.add(region);
                    if (precise) entry.preciseRegions.add(region);
                }
            }
            if (keep.size > before) {
                const rate = wildShinyForecast(routeWildRegion(save,region),region,now,build,0);
                count = rate.count;
                groups.push({region,rate:1/rate.denominator});
            }
        }
        if (!ids) return catalog;
        if (!groups.length) throw Error(preciseOnly ? '所选目标当前无法精准定向，请检查时段、天气或树果。' :
            '所选目标当前都无法路遇，请检查时段、天气或树果。');
        cache.catalog = false;
        cache.keep = keep;
        const adv = save.adv;
        const remaining = (adv.nodes || []).slice(adv.node + (adv.battle ? 1 : 0))
            .filter(n=>n.type==='wild' && !n.roamer && !n.megaRaid);
        const rewind = adv.battle?.kind==='wild' && adv.battle.wk===count-1 ? 1 : 0;
        let last = Date.now();
        const end = count + 300000;
        if (!isCounter(end)) throw Error('无法核对野外遇敌计数。');
        for (let k = Math.max(count,skip+1); k < end; k++) {
            if ((k & 2047) === 0 && Date.now()-last >= 10) {
                await new Promise(resolve=>setTimeout(resolve,0));
                last = Date.now();
            }
            if (signal.aborted) throw Error('已停止。');
            const roll = hashRoll(seed + '|wild|' + k + '|0');
            let best;
            for (const {region,rate} of groups) {
                if (roll >= rate) continue;
                const rows = await localRouteWildForecast(bundle,build,{raw,now,region,k},signal,cache);
                for (const row of rows) {
                    // Check the actual level roll before combining selected species or excluding blocked forms.
                    if (preciseOnly && (row.ids.length !== 1 || row.probs[0] !== 1)) continue;
                    const aligned = adv.chapter===row.chapter && wildMatches(remaining[k-count],row);
                    if (!aligned && k-count+rewind < row.first) continue;
                    let chance=0, p=0, index=-1;
                    row.ids.forEach((id,i) => {
                        if (!ids.has(id) || got.has(id) || row.blocked.includes(id)) return;
                        chance += row.probs[i];
                        if (row.probs[i]>p) { p=row.probs[i]; index=i; }
                    });
                    if (index < 0) continue;
                    if (!best || chance>best.chance || chance===best.chance && (aligned>best.aligned ||
                        aligned===best.aligned && row.first<best.row.first)) best={row,region,chance,p,index,aligned};
                }
            }
            if (!best) continue;
            const {row,region,index,p,chance} = best;
            const {area,title,options} = routeWildLabels([row],names)[0];
            const {id,name} = options[index];
            const place = DEX_REGIONS[region] + ' · ' + title + ' · ' + area;
            const target = {region,chapter:row.chapter,area:row.area,lv:row.lv,id,name,place,p,chance};
            return {target,hits:[k],count,first:row.first};
        }
        throw Error('当前条件下未来 30 万次未找到可赶到的' + (preciseOnly ? '精准' : '') + '目标，已保留未完成选择。');
    }

    function mountWildCollection(box, start, onFilterChange) {
        const root = element('div', '', 'pc-wild-multi');
        const bar = element('div', '', 'toolbar');
        const load = pcButton('读取未收集',()=>start(false,'list'),'pc-outline');
        const go = pcButton('自动连抓',()=>start(true,'auto'));
        const preview = pcButton('最近预测',()=>start(false,'preview'),'pc-outline');
        load.dataset.wildRead = '';
        go.dataset.wildRun = '';
        bar.append(load,preview,go);
        const summary = element('div','','muted');
        const body = element('div');
        const filters = element('div','','pc-search-bar');
        const region = pcSelect('按遇敌地区筛选',[['','全部地区'],['selected','只看已选'],...Object.entries(DEX_REGIONS)]);
        const search = element('input','','pc-search');
        search.type = 'search';
        search.placeholder = '名称或图鉴编号';
        search.setAttribute('aria-label',search.placeholder);
        filters.append(region,search);
        const preciseLabel = element('label','','wm-precise');
        const precise = element('input');
        precise.type = 'checkbox';
        preciseLabel.append(precise,element('span','仅显示可精准定向'));
        const hint = element('div','仅选能确定具体形态的路闪，捕捉仍可能失败。','muted');
        const actions = element('div','','toolbar');
        const list = element('div','','wm-list');
        const all = pcButton('全选筛选结果',()=>{ for (const m of shown) ids.add(m.id); render(); },'pc-outline');
        const clear = pcButton('清空已选',()=>{ ids.clear(); render(); },'pc-outline');
        actions.append(all,clear);
        body.append(filters,preciseLabel,hint,actions,list);
        root.append(bar,summary,body);
        box.append(root);
        let catalog, owner, busy, shown = [];
        const ids = new Set();
        const regionsFor = m => precise.checked ? m.preciseRegions : m.regions;
        const activeIds = () => new Set([...ids].filter(id=>regionsFor(catalog.get(id)).size));
        function update() {
            const count = activeIds().size;
            load.disabled = !!busy;
            go.disabled = !busy && !count;
            preview.disabled = !!busy || !count;
            preview.hidden = go.hidden = !busy && !catalog;
            go.textContent = busy ? '停止' : '自动连抓';
            body.hidden = !catalog || !!busy;
            hint.hidden = !precise.checked;
            summary.textContent = !catalog ? '多选未收集闪光，优先最近可达的目标。' :
                precise.checked ? '精准定向 · 已选 ' + count + ' 种 · 符合 ' +
                    [...catalog.values()].filter(m=>m.preciseRegions.size).length + ' 种' +
                    (ids.size > count ? ' · 暂不参与 ' + (ids.size-count) + ' 种' : '') :
                '已选 ' + count + ' 种 · 可路遇 ' + catalog.size + ' 种未收集闪光';
        }
        function render() {
            if (!catalog) return update();
            const q = search.value.trim().toLowerCase().replace(/^#/,'');
            const r = region.value;
            shown = [...catalog.values()].filter(m => regionsFor(m).size &&
                (!r || (r==='selected' ? ids.has(m.id) : regionsFor(m).has(r))) &&
                (!q || m.name.toLowerCase().includes(q) || m.base===+q || m.id===+q)).sort((a,b)=>a.base-b.base || a.id-b.id);
            list.replaceChildren();
            for (const m of shown) {
                const label = element('label');
                const check = element('input');
                check.type = 'checkbox';
                check.value = String(m.id);
                check.checked = ids.has(m.id);
                check.onchange = () => {
                    if (check.checked) ids.add(m.id);
                    else ids.delete(m.id);
                    if (region.value==='selected') render();
                    else update();
                };
                label.append(check,element('span',m.name));
                label.title = '#' + m.id + ' · ' + [...regionsFor(m)].map(k=>DEX_REGIONS[k]).join('、');
                list.append(label);
            }
            if (!shown.length) list.append(element('span','没有符合条件的目标。','muted'));
            all.disabled = !shown.length;
            update();
        }
        search.oninput = region.onchange = render;
        precise.onchange = () => {
            render();
            onFilterChange?.();
        };
        update();
        return {
            busy(mode) {
                busy = mode;
                root.hidden = mode === 'single';
                if (busy) update(); else render();
            },
            load(rows,seed) {
                for (const id of ids) if (owner!==seed || !rows.has(id)) ids.delete(id);
                catalog = rows;
                owner = seed;
                search.value = region.value = '';
            },
            selection(seed) {
                if (seed !== owner) throw Error('存档已切换，请重新读取未收集闪光。');
                const selected = activeIds();
                if (!selected.size) throw Error('请先勾选目标。');
                return selected;
            },
            get preciseOnly() { return precise.checked; },
            labels() { return new Map([...activeIds()].map(id=>[id,catalog.get(id)?.name])); },
            prune(got) {
                const size = catalog.size;
                for (const id of got) {
                    ids.delete(id);
                    catalog.delete(id);
                }
                if (catalog.size !== size) update();
            },
        };
    }

    function mountTargetWild(view, automation) {
        const areas = {442: 'Route 209', 479: 'Vieux Château', 47901: 'Route 227', 47902: 'Route 213',
            47903: 'Route 217', 47904: 'Les Éoliennes', 47905: 'Jardin Trophée'};
        const targets = SPECIAL_TARGETS.filter(t => areas[t.id]).map(t => ({...t, area: areas[t.id],
            once: t.once || 'spiritomb', place: t.id === 442 ? '209号道路' : t.place}));
        targets.push({id: 132, name: '百变怪', region: 'kanto', chapter: 8, area: 'Route 23', place: '关都冠军之路 · 23号道路'});
        const box = element('details');
        const select = element('select');
        select.setAttribute('aria-label', '定向闪光目标');
        for (const t of targets) select.add(new Option(t.name + ' · ' + t.place, String(t.id)));
        const read = element('button', '定向预测');
        const run = element('button', '自动获取');
        const info = element('div', '', 'output');
        const status = element('p', '', 'muted');
        info.style.whiteSpace = 'pre-line';
        const controls = element('div', undefined, 'toolbar');
        controls.append(select, read, run);
        const last = element('p', '', 'muted');
        const cardNote = element('p', '', 'muted');
        box.append(element('summary', '定向路闪'), controls, info, status, last, cardNote);
        const collection = mountWildCollection(box,start,()=>{
            info.textContent = status.textContent = last.textContent = cardNote.textContent = '';
        });
        box.append(
            element('p', '自动获取会先刷关都「灰色徽章」，遇到首个训练家就重开。剩 50 次野外判定时切回目标章节并复核。途中会确认其他闪光的捕获卡。', 'muted'),
            element('p', '百变怪需解锁关都冠军之路，花岩怪和洛托姆需先完成首次捕捉。预测未来 30 万次野外判定。请开启自动捕捉，保持游戏在前台。', 'muted'));
        view.append(box);
        let job, source, bundle, cachedBuild;
        const taskControl = registerAutoTask(automation, 'targetWild', status, () => ({
            title: '定向路闪', target: job.target.name, detail: status.textContent,
        }), {changed(paused) {
            if (!paused) job.syncAt = 0;
        }});
        function finish(message) {
            runningPreviews.delete(job);
            job?.controller.abort();
            clearTimeout(job?.timer);
            job?.worker?.terminate();
            if (job?.url) URL.revokeObjectURL(job.url);
            taskControl.stop(/^(已捕获闪光|已完成全部)/.test(message), message);
            job = null;
            controls.hidden = false;
            collection.busy(null);
            run.disabled = select.disabled = read.disabled = false;
            run.textContent = '自动获取';
            status.textContent = message;
        }
        const caught = (save, id) => (save.fmt === 2 ? save.mz.m : save.mons).filter(mon =>
            Array.isArray(mon) ? (mon[7]?.id ?? mon[1]) === id && mon[7]?.shiny : mon.id === id && mon.shiny).length;
        function slot(save, now, regionKey) {
            save = routeWildRegion(save, regionKey);
            const buffs = ['shiny','rare','dex'].map(k => {
                const b = save.buffs?.[k];
                return b?.until > now && !(b.side === 'from' && save.link?.side === 'to') ? b.key : '';
            });
            const dex = save.dex ?? {};
            const ids = Object.keys(dex);
            const region = save.mz?.r?.indexOf(regionKey) ?? -1;
            const seen = buffs[2] === 'enigma-berry' ? ids.filter(id => {
                const entry = dex[id];
                return Array.isArray(entry) ? region >= 0 && (entry[2] & (1 << region)) : entry?.regs?.[regionKey];
            }).join(',') : '';
            return [Math.floor(now / 3600000), ...buffs, ids.length, seen].join('|');
        }
        function collectionSlot(save, now) {
            return JSON.stringify([slot(save,now,'kanto'),save.link?.to && slot(save,now,save.link.to),
                save.adv.unlocked,save.adv.gifts,Object.entries(save.roam?.at || {}).filter(([,v])=>v.until>now),
                save.buffs?.dex?.until>now && Object.values(save.dex).map(d=>Array.isArray(d)?d[2]:d.regs)]);
        }
        function checkCollection(task,save) {
            if (task.snapshot===save) return;
            task.snapshot = save;
            const got = shinyFamilyDex(save.dex || {},task.build);
            collection.prune(got);
            for (const id of task.ids) if (got.has(id)) {
                task.ids.delete(id);
                task.replan = true;
                last.textContent = '闪光图鉴已登记 ' + (task.labels.get(id) || '#'+id) + ' · 剩余 ' + task.ids.size + ' 种';
            }
        }
        async function scanCollection(task,raw,save,now) {
            task.pending = true;
            status.textContent = '正在核对各地区的未收集闪光…';
            try {
                if (task.batch!=='list') {
                    checkCollection(task,save);
                    if (!task.ids.size) return finish('已完成全部所选闪光图鉴。');
                    task.replan = false;
                    task.slot = collectionSlot(save,now);
                }
                const result = await wildCollectionPlan(bundle,task.build,raw,now,task.names,task.controller.signal,task.ids,task.skip,task.preciseOnly);
                if (job!==task) return;
                if (encounterSeed(pcSnapshot())!==task.seed || gameBuild().build!==task.build) return finish('存档或版本已切换，请重新读取。');
                if (!task.ids) {
                    collection.load(result,task.seed);
                    return finish(result.size ? '仅列已开放章节中当前可捕的普通路闪。可跨地区多选。' : '当前没有可路遇的未收集闪光。');
                }
                const {target,hits,count} = result;
                const chance = task.preciseOnly ? ' · 形态确定' : target.p<1 ? ' · 形态概率 ' + +(target.p*100).toFixed(1) + '%' : '';
                const total = target.chance>target.p ? '（已选合计 ' + +(target.chance*100).toFixed(1) + '%）' : '';
                info.textContent = '最近目标　' + target.name + chance + total + '\n' + target.place + ' · 第 ' + (hits[0]-count+1) + ' 次';
                if (!task.auto) return finish('按当前条件预测最近可达目标。开启自动捕捉和闪光优先后可自动连抓。');
                task.target = target;
                task.plan = result;
                task.pending = false;
                task.syncAt = 0;
                tick();
            } catch (e) { if (job===task) finish(e.message); }
        }
        async function scanLocal(task) {
            if (job !== task || !task.pending || task.localPending) return;
            clearTimeout(task.timer);
            task.worker?.terminate();
            task.worker = null;
            task.localPending = true;
            status.textContent = '正在本地核对遇敌池和闪光序号…';
            try {
                const result = await localTargetWildPlan(bundle, task.build, task.input, task.controller.signal);
                task.localPending = false;
                if (job === task) task.accept(result);
            } catch (e) { if (job === task) finish(e.message); }
        }
        function scan(task, raw, save, now) {
            if (task.batch) return scanCollection(task,raw,save,now);
            task.pending = true;
            task.slot = slot(save, now, task.target.region);
            status.textContent = '正在核对当前遇敌池和闪光序号…';
            task.input = {raw, now, target: task.target, skip: task.skip};
            if (!task.worker) return scanLocal(task);
            task.timer = setTimeout(() => scanLocal(task), 12000);
            try { task.worker.postMessage(task.input); }
            catch { return scanLocal(task); }
        }
        async function start(auto, batch) {
            if (job) return finish('已停止。');
            if (auto && automation.owner) return finish('请先停止其他自动任务。');
            const target = batch ? {name:'未收集闪光'} : targets[select.selectedIndex];
            const task = job = {feature:'targetWild',target,auto,batch,controller:new AbortController(),pending:true,retry:0};
            controls.hidden = !!batch;
            collection.busy(batch || 'single');
            run.disabled = !!batch;
            select.disabled = read.disabled = true;
            run.textContent = batch ? '自动获取' : '停止';
            if (auto) taskControl.start();
            else runningPreviews.add(task);
            info.textContent = '';
            cardNote.textContent = last.textContent = '';
            status.textContent = '正在读取遇敌规则…';
            try {
                const {build, problem} = gameBuild();
                const owner = trainerKey(pcSnapshot());
                if (problem || !['f62bce8f30', '28dc9071b5', '21515a1bca', '784c82c0ab', 'ef06dd7a47', '4fb5e1334c', 'c76e4027d8', '242da9ca97', '4fd8e4e847', '7babe62851', 'ce35d318f3', 'c2ff35abc4', 'c278bcb03f', 'd188dcffca', '7262318498', 'a81aa0cb63', '2c1dc664ea', '992dd35961', '87a54a15f7', 'd9a7100d3f', 'bb92ef7de7', '63f32d0a32', '1c6ca6eb54', '89a670ab8f', 'd8f0c00f1d', '3e8639af06', '34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) throw Error(problem || '该构建尚未核对定向路闪。');
                task.build = build;
                if (batch) {
                    const assets = await forecastAssets(build, UNDERGROUND_TEAM_BUILDS.get(build), status, task.controller.signal);
                    if (job!==task) return;
                    task.names = assets.names;
                    bundle = assets.bundle;
                    if (cachedBuild !== build) cachedBuild = null;
                } else if (cachedBuild !== build) {
                    const native = UNDERGROUND_TEAM_BUILDS.get(build);
                    const sourceText = await publicForecastSource(build, native, status, task.controller.signal);
                    if (job !== task) return;
                    bundle = sourceText;
                    cachedBuild = build;
                    const engine = encounterEngineSource(bundle, build);
                    source = `onmessage=({data})=>{try{postMessage((${targetWildPlan})(function(${native.scope ?? 'a'},e,${native.timer},${native.interval},localStorage,document,location,Math){\n${engine}\n},data))}catch(e){postMessage({error:e.message})}}`;
                }
                if (job !== task) return;
                const raw = localStorage.getItem(SAVE_KEY);
                const save = pcSnapshot(raw);
                if (!save?.adv) throw Error('没有冒险存档。');
                if (!owner || trainerKey(save) !== owner) throw Error('存档已切换，请重新读取。');
                task.seed = encounterSeed(save);
                if (batch) {
                    if (batch!=='list') {
                        task.ids = collection.selection(task.seed);
                        task.labels = collection.labels();
                        task.preciseOnly = collection.preciseOnly;
                    }
                    return scanCollection(task,raw,save,undergroundNow());
                }
                task.initial = caught(save, target.id);
                task.accept = data => {
                    if (job !== task) return;
                    clearTimeout(task.timer);
                    try {
                        if (trainerKey(pcSnapshot()) !== owner) return finish('存档已切换，请重新读取。');
                    } catch { return finish('存档无法读取，已停止。'); }
                    if (data.error) return finish(data.error);
                    info.textContent = target.name + ' · ' + target.place + ' · ' + (data.hits.length ?
                        data.hits.map(k => '第 ' + (k - data.count + 1) + ' 次').join('、') : '未来 30 万次未命中');
                    if (!auto || !data.hits.length) return finish('按读取时的条件估算，时段、天气及树果变化会影响结果。');
                    task.plan = data;
                    task.pending = false;
                    tick();
                };
                if (!forecastWorkerBlocked && typeof Worker === 'function') {
                    try {
                        task.url = URL.createObjectURL(new Blob([source], {type:'text/javascript'}));
                        const worker = task.worker = new Worker(task.url);
                        worker.onerror = worker.onmessageerror = () => {
                            if (task.worker === worker) scanLocal(task);
                        };
                        worker.onmessage = ({data}) => {
                            if (task.worker === worker) task.accept(data);
                        };
                    } catch { task.worker = null; }
                }
                scan(task, raw, save, undergroundNow());
            } catch (e) { if (job === task) finish(e.message); }
        }
        const gray = {region:'kanto', chapter:0};
        const returnAt = 50;
        function firstTrainerReached(adv) {
            if (adv.chapter !== gray.chapter) return false;
            if (adv.battle?.kind === 'trainer') return true;
            const first = adv.nodes?.findIndex(node => node.type === 'trainer') ?? -1;
            return first >= 0 && adv.node >= first && (adv.node > first || adv.battle?.kind !== 'wild');
        }
        function move(route, restart, text) {
            if (Date.now() < job.retry) return;
            if (!goChapter(route, restart)) {
                closeMap();
                return finish('无法' + (restart ? '重开' : '进入') + (route === gray ? '灰色徽章' : '目标章节') + '，请检查地图和队伍。');
            }
            closeMap();
            job.syncAt = 0;
            job.retry = Date.now() + 1200;
            job.destination = route.chapter;
            status.textContent = text;
        }
        function tick() {
            if (!job?.auto || job.pending || taskControl.paused || document.hidden) return;
            try {
                if (automation.owner !== 'targetWild') return finish('定向获取已停止。');
                const {target, plan} = job;
                let raw, save, adv;
                function checkState() {
                    raw = localStorage.getItem(SAVE_KEY);
                    save = pcSnapshot(raw);
                    adv = save?.adv;
                    const version = gameBuild();
                    if (!adv || version.problem || version.build !== job.build || encounterSeed(save) !== job.seed)
                        throw Error('账号或版本变化，已停止。');
                    if (!job.batch && caught(save, target.id) > job.initial) throw Error('已捕获闪光' + target.name + '，已停止。');
                    if (job.batch && adv.capture?.shiny===false && ['new','missing'].includes(adv.capture.target))
                        throw Error('当前捕捉设置会跳过部分闪光，请开启闪光捕捉或选择全部捕捉。');
                    if (adv.zone || adv.event || adv.league || adv.tower || !save.team?.length || adv.capture?.on === false)
                        throw Error('已停止，请回到普通冒险并开启自动捕捉。');
                }
                checkState();
                if (automation.monitor?.protect('targetWild',save)) return;
                // An autosave can be several battles behind. Refresh before changing chapters,
                // when a trainer is near and while approaching the 50-encounter boundary.
                const hit = plan.hits[0];
                const prior = hit - (save.wildN ?? save.stats?.battles ?? 0) + 1;
                const farming = prior > returnAt && job.returnHit !== hit;
                const change = adv.chapter !== (farming ? gray.chapter : target.chapter);
                if (Date.now() >= (job.syncAt || 0) || change || firstTrainerReached(adv)) {
                    document.querySelector('#speed-btns button.on:not(:disabled)')?.click();
                    const close = prior <= returnAt + 5 || !farming || adv.chapter === gray.chapter && adv.node >= 5;
                    job.syncAt = Date.now() + (close ? 650 : 1050);
                    checkState();
                }
                const now = undergroundNow();
                const battle = adv.battle;
                if (job.batch) checkCollection(job,save);
                const card = document.querySelector('#modal-root.open .modal.dexcard-modal:not(.pl-modal)');
                const next = card?.querySelector('.modal-actions.solo > button.gold:only-child');
                const title = card?.querySelector('.dexcard .dc-head h2');
                if (title?.querySelector('.shiny-mk') && card.querySelector('.dc-hero.caught') &&
                    !card.querySelector('.dc-x,.dc-nav') && isVisible(next) && /^(继续|繼續|Continuer|Continue)$/i.test(next.textContent.trim())) {
                    const name = title.textContent.trim();
                    cardNote.textContent = '最近捕获卡 · 闪光' + name + ' · 目标 ' + target.name;
                    if (job.batch || name !== target.name) next.click();
                    else status.textContent = '目标闪光卡已弹出，等待确认入库。';
                    return;
                }
                if (job.batch && !job.ids.size) return finish('已完成全部所选闪光图鉴。');
                if (battle?.wk === hit && battle.enemies?.some(m => m.shiny && m.id === target.id)) {
                    job.seen = hit;
                    status.textContent = '已遇到闪光' + target.name + '，等待游戏捕捉。';
                    return;
                }
                if (battle?.enemies?.some(m => m.shiny) && battle.wk !== hit) {
                    status.textContent = '途中遇到其他闪光，等待捕捉 · 目标序号 ' + hit;
                    return;
                }
                if (battle?.enemies?.some(m => m.shiny) || adv.pending || document.querySelector('#modal-root.open, .cu-veil, #enemy-slot .enemy.in-ball')) {
                    status.textContent = '等待捕捉或待处理事件结束，不切换章节。';
                    return;
                }
                const count = save.wildN ?? save.stats?.battles ?? 0;
                if (!isCounter(count) || !isCounter(hit)) return finish('无法核对野外遇敌计数，已停止。');
                if (job.destination !== undefined) {
                    if (adv.chapter !== job.destination) {
                        if (Date.now() < job.retry) return;
                        return finish('未确认章节切换，已停止。请检查地图和冒险队伍。');
                    }
                    job.destination = undefined;
                }
                if (job.replan) return scan(job,raw,save,now);
                const same = adv.chapter === target.chapter;
                // Recheck the actual target-side save once after leaving Kanto, including
                // the game's possible one-count rollback for an unfinished encounter.
                const arrived = same && job.verifyTarget && (target.chapter !== gray.chapter || job.returnHit === hit);
                if (arrived) job.verifyTarget = false;
                if (count > hit || arrived || (job.batch ? collectionSlot(save,now) : slot(save, now, target.region)) !== job.slot) {
                    last.textContent = count > hit ? '上次序号 ' + hit + (job.seen === hit ? ' 已遇到，未确认入库。' : ' 已经过，未确认命中。') :
                        arrived ? '已进入目标章节，正在复核闪光序号和路线。' : '时段、树果或图鉴变化，已重新预测。';
                    return scan(job, raw, save, now);
                }
                const remaining = hit - count;
                const left = remaining + 1;
                if (left <= returnAt && job.returnHit !== hit) {
                    job.returnHit = hit;
                    // The previous farm restart must not delay the first return to the target.
                    job.retry = 0;
                }
                // Once returned for this hit, do not switch back to the farm at 51.
                if (job.returnHit !== hit) {
                    const here = adv.chapter === gray.chapter;
                    const detail = ' · 距目标还有 ' + left + ' 次野外判定';
                    job.verifyTarget = true;
                    if (!here) return move(gray, false, '前往关都 · 灰色徽章' + detail);
                    if (firstTrainerReached(adv)) return move(gray, true, '灰色徽章 · 首个训练家处重开' + detail);
                    status.textContent = '灰色徽章 · 刷进度' + detail + '，剩 50 次切回';
                    return;
                }
                const nodes = same ? adv.nodes.slice(adv.node + (battle ? 1 : 0))
                    .filter(n => n.type === 'wild' && !n.roamer && !n.megaRaid) : [];
                const aim = nodes[remaining];
                const aligned = wildMatches(aim,target);
                status.textContent = (aligned ? '路线已对齐，等待实际遭遇' : '目标章节 · 正在推进') + ' · 距目标还有 ' + left + ' 次野外判定';
                if (aligned || Date.now() < job.retry) return;
                // An interrupted wild battle returns its index to the game.
                const rewind = battle?.kind === 'wild' && battle.wk === count - 1 ? 1 : 0;
                const distance = remaining + rewind;
                if (distance < plan.first) {
                    last.textContent = '序号 ' + hit + ' 已来不及进入目标区域，改查下一次。';
                    job.skip = hit;
                    return scan(job, raw, save, now);
                }
                if (same && distance > plan.first + 1 && nodes.length > 1) return;
                if (!same && adv.chapter === gray.chapter) job.verifyTarget = true;
                return move(target, same, (same ? '正在重开' : '切回目标章节 · ') + target.place + ' · 剩 ' + left + ' 次');
            } catch (e) { finish(e.message); }
        }
        read.onclick = () => start(false);
        run.onclick = () => start(true);
        select.onchange = () => { cardNote.textContent = last.textContent = info.textContent = status.textContent = ''; };
        setInterval(tick, 350);
    }

    // Read the verified adventure module's encounter helpers in the isolated forecast worker.
    // A species/level roll is seeded. Evolution uses a separate live roll, so enumerate the stages.
    function routeWildEngineSource(bundle, build) {
        const source = encounterEngineSource(bundle, build);
        const scope = UNDERGROUND_TEAM_BUILDS.get(build)?.scope;
        const mark = scope + '.Adventure={ensure:';
        const pick = source.match(/=([\w$]+)\(([\w$]+)\(([\w$]+)\([\w$]+,[\w$]+\.chapter\),[\w$]+\.chapter\),[\w$]+\),[\w$]+\.way\?/);
        const roll = source.match(/(?:const |,)([\w$]+)=\([\w$]+,[\w$]+="wildsp"\)=>/);
        const stages = source.match(/const [\w$]+=([\w$]+)\([\w$]+,[\w$]+,[\w$]+\);return [\w$]+\([\w$]+,!0,([\w$]+)\([\w$]+\)\)\}/);
        if (!scope || source.split(mark).length !== 2 || !pick || !roll || !stages) throw Error('当前构建的普通遇敌规则需本地核对。');
        const methods = 'routeRoll:' + roll[1] + ',routePick:' + pick[1] + ',routeWeight:' + pick[2] +
            ',routePool:' + pick[3] + ',routeStages:' + stages[1] + ',routeOdds:' + stages[2];
        return source.replace(mark, () => scope + '.Adventure={' + methods + ',ensure:');
    }

    function routeWildPlan(engine, {raw, now, region, k}, cache = {}) {
        if (!cache.runtime) {
            const game = {Clock:{now:()=>now}, dispatchEvent(){}, addEventListener(){}};
            const storage = {getItem:key=>key==='gachamon-save-v1'?raw:null, setItem(){}, removeItem(){}};
            engine(game, value => value, () => 0, () => 0, storage,
                {documentElement:{lang:'fr'}, querySelector:()=>null}, {hostname:''}, Math);
            game.Game.load();
            // Only use saved, active visits. A fresh roaming draw would change the weather.
            game.Roaming = {weatherAt(chapter) {
                const roam = game.Game.S.roam;
                const id = Object.keys(roam?.at || {}).find(key => {
                    const at = roam.at[key];
                    return at?.ch === chapter && at.until > now && !roam.caught?.includes(Number(key));
                });
                return game.CONFIG.ROAMING?.WEATHER?.[id] || null;
            }};
            cache.runtime = game;
        }
        const {Game:G, STORY:T, Adventure:A, FORMS:F, DAYTIME:time, WEATHER:weather} = cache.runtime;
        const saved = G.S;
        if (!Number.isSafeInteger(k) || k < 0 || !saved.adv || !T.regionUnlocked(region, saved.adv)) return [];
        // Use chapter definitions, not a random chapter layout with temporary roaming or phenomenon slots.
        const link = saved.link && {...saved.link, side:saved.link.to === region ? 'to' : 'from'};
        const isolated = {...saved, link, adv:{...saved.adv, chapter:T.firstChapterOf(region), event:null, zone:null,
            league:null, tower:null, pending:null, battle:null, nodes:[]}, road:null};
        return G.sandbox(isolated, () => {
            const out = [];
            for (const [chapter, c] of T.CHAPTERS.entries()) {
                if (chapter > isolated.adv.unlocked || c.league || (c.reg || 'kanto') !== region) continue;
                isolated.adv.chapter = chapter;
                const steps = c.steps.filter(s => s.kind === 'route');
                const mythical = T.regionOf(chapter).mythical;
                let first = 0;
                for (const [i, step] of steps.entries()) {
                    if (!step.wild || (step.tide && (step.tide === 'low') !== T.lowTide(now)) ||
                        ((step.night || step.day) && (time.phase().key === 'night') !== !!step.night)) continue;
                    const {name,bg,scene,indoor,climate,habitat,species,areas} = step;
                    const node = {name,bg,scene,indoor,climate,habitat,species,areas,ch:chapter,type:'wild',
                        lv:step.lv || T.routeBand(chapter,i,steps.length),tides:!!(step.tide || step.tides)};
                    const item = {chapter,chapterName:c.name,area:step.name,first,ids:[],probs:[],blocked:[],forms:{}};
                    first += step.wild;
                    const random = A.routeRoll(k);
                    const myth = mythical && random() < T.MEW_CHANCE;
                    const veil = step.veil && !isolated.adv.gifts?.[step.veil.after] ? step.veil : null;
                    const weights = new Map();
                    let outcomes;
                    if (myth) outcomes = [{id:mythical.id,p:1}];
                    else {
                        const pool = A.routeWeight(A.routePool(node,chapter),chapter);
                        if (!pool.length) continue;
                        const base = A.routePick(pool,random);
                        outcomes = A.routeOdds(A.routeStages(base.id,base.level,chapter));
                    }
                    for (const entry of outcomes) {
                        if (!(entry.p > 0)) continue;
                        let id = entry.id;
                        if (!myth) {
                            id = F?.vivillonHere?.(id,k) ?? id;
                            id = F?.femaleHere?.(id,k) ?? id;
                        }
                        if (!G.DEX[id]) throw Error('未知的野外形态。');
                        weights.set(id,(weights.get(id)||0) + entry.p);
                    }
                    for (const [id,p] of weights) {
                        item.ids.push(id);
                        item.probs.push(p);
                        const mon = G.DEX[id];
                        if (G.isLegend(id) || veil?.ids?.includes(id) || veil?.types?.some(t => mon.types.includes(t)))
                            item.blocked.push(id);
                        if (mon.form) item.forms[id] = mon.form;
                    }
                    item.weather = weather?.current(node) || null;
                    out.push(item);
                }
            }
            return out;
        });
    }

    // Data-only fallback for browsers which disallow running the game engine in a Worker.
    // Each scan supplies a fresh cache shared by all regions of this snapshot.
    async function localRouteWildForecast(bundle, build, {raw, now, region, k}, signal, cache = {}) {
        if (signal?.aborted) throw signal.reason || new DOMException('已取消', 'AbortError');
        if (!Number.isSafeInteger(k) || k < 0) return [];
        if (!['443c0fff1a', 'a01ad7ce1a'].includes(build)) throw Error('当前游戏版本尚未核对普通路闪遇敌表。');
        if (!cache.routeData) {
            const save = JSON.parse(raw);
            if (!Number.isInteger(save.adv?.unlocked)) return [];
            const data = undergroundPortableData(bundle, save, now);
            const map = localDexMap(bundle, save, now, data, build, true);
            const female = new Map(data.forms.LIST.filter(f => f.female).map(f => [f.base, f.id]));
            cache.routeData = {save, data, map, female, seed:encounterSeed(save)};
        }
        const {save, data, map, female, seed} = cache.routeData;
        const {dex, evolutions, forms} = data;
        const {chapters, stages, regions, vivillonGroups} = map;
        const meta = regions.find(r => r?.key === region);
        if (!meta?.open) return [];
        const roll = (group, i = 0) => hashRoll(seed + '|' + group + '|' + k + '|' + i);
        const myth = meta.mythical && roll('wildsp') < .0003;
        const pick = roll('wildsp', meta.mythical ? 1 : 0);
        const levelRoll = roll('wildsp', meta.mythical ? 2 : 1);
        const active = family => {
            const buff = save.buffs?.[family];
            return buff?.until > now && !(buff.side === 'from' && save.link?.to === region) ? buff.key : null;
        };
        const rare = active('rare'), boostDex = active('dex') === 'enigma-berry';
        const tier = rare && (cache.routeTier ||= localExchangeEngine(bundle, raw, now, build, true));
        const regIndex = save.mz?.r?.indexOf(region) ?? -1;
        function multiplier(id) {
            const entry = save.dex?.[id];
            const got = Array.isArray(entry) ? regIndex >= 0 && (entry[2] & (1 << regIndex)) : entry?.regs?.[region];
            const factor = boostDex && !got ? 3 : 1;
            if (!tier) return factor;
            const rank = tier(id);
            if (rare === 'cheri-berry' && rank !== 0) return 0;
            if ((rare === 'bluk-berry' && rank === 1) || (rare === 'nanab-berry' && rank === 2)) return factor * 2;
            return factor;
        }
        function chances(id, level) {
            const ids = [id];
            while (ids.length < stages.length) {
                const next = evolutions[ids.at(-1)]?.find(e => e.level && e.level <= level && forms.baseOf(e.to) <= meta.dex[1]);
                if (!next) break;
                ids.push(next.to);
            }
            const total = stages.slice(0, ids.length).reduce((n, w) => n + w, 0);
            const normal = ids.map((id, i) => ({id, p:stages[i] / total}));
            if (!rare && !boostDex) return {weight:1, outcomes:normal};
            const adjusted = normal.map(({id, p}) => ({id, p:p * multiplier(id)}));
            const weight = adjusted.reduce((n, row) => n + row.p, 0);
            return {weight, outcomes:weight ? adjusted.map(({id, p}) => ({id, p:p / weight})) : normal};
        }
        function draw(step, chapter, preciseIds) {
            if (!cache.catalog && myth) return [{id:meta.mythical.id, p:1}];
            // Only share weighted pools within one snapshot (same time, buffs and dex).
            const pools = cache.pools ||= new Map();
            let pool = pools.get(step);
            if (!pool) {
                pool = map.zonePool(step, chapter, false, true);
                if (rare || boostDex) {
                    const adjusted = pool.map(r => ({...r, w:r.w * chances(r.id, r.max).weight}));
                    if (adjusted.some(r => r.w > 0)) pool = adjusted;
                }
                pools.set(step,pool);
            }
            if (!pool.length) return [];
            if (cache.catalog) {
                const ids = new Set();
                // A level range can straddle an evolution threshold. Gender and pattern are
                // resolved by the encounter counter, while the evolution stage is not.
                const add = (id, precise) => {
                    ids.add(id);
                    if (precise) preciseIds.add(id);
                };
                for (const r of pool) if (r.w > 0) {
                    for (let level = r.min; level <= r.max; level++) {
                        const possible = chances(r.id,level).outcomes.filter(o=>o.p>0);
                        const precise = possible.length === 1 && possible[0].p === 1;
                        for (const {id} of possible) {
                            if (id === 666) vivillonGroups.flat().forEach(n=>add(n,precise));
                            else add(id,precise);
                            if (female.has(id)) add(female.get(id),precise);
                        }
                    }
                }
                return [...ids].map(id=>({id,p:1}));
            }
            let target = pick * pool.reduce((n, row) => n + row.w, 0);
            const row = pool.find(r => (target -= r.w) <= 0);
            if (!row) return chances(pool[0].id, pool[0].min).outcomes;
            const level = row.min + Math.floor(levelRoll * (row.max - row.min + 1));
            return chances(row.id, level).outcomes;
        }
        const out = [];
        for (const [chapter, c] of chapters.entries()) {
            if (chapter > save.adv.unlocked || c.league || regions[chapter] !== meta) continue;
            let first = 0;
            for (const step of c.steps) {
                if (step.kind !== 'route' || !step.wild ||
                    (step.tide && (step.tide === 'low') !== (Math.floor(now / 10800000) % 2 === 0)) ||
                    ((step.day || step.night) && (map.conditions(step, chapter).phase === 'night') !== !!step.night)) continue;
                const row = {chapter, chapterName:c.name, area:step.name, first, ids:[], probs:[], blocked:[], forms:{}};
                first += step.wild;
                if (cache.keep && !cache.keep.has(step)) continue;
                if (cache.catalog) {
                    row.step = step;
                    row.preciseIds = new Set();
                } else if (cache.keep) {
                    if (c.steps.some(s=>s!==step && s.wild && s.name===step.name)) row.lv=step.lv;
                } else row.weather = map.conditions(step, chapter).weather || null;

                const veil = step.veil && !save.adv.gifts?.[step.veil.after] ? step.veil : null;
                for (const outcome of draw(step, chapter, row.preciseIds)) {
                    if (!(outcome.p > 0)) continue;
                    let id = outcome.id;
                    if (!cache.catalog && id === 666) {
                        const rate = roll('vivillon');
                        const group = vivillonGroups[rate < .6 ? 0 : rate - .6 < .3 ? 1 : 2];
                        id = group[Math.floor(roll('vivillon', 1) * group.length)];
                    }
                    if (!cache.catalog && female.has(id) && roll('female') < .5) id = female.get(id);
                    const mon = dex[id];
                    if (!mon) throw Error('无法识别路闪形态。');
                    row.ids.push(id);
                    row.probs.push(outcome.p);
                    if (mon.form) row.forms[id] = mon.form;
                    else if (id === 201 || (id >= 20101 && id <= 20127)) row.forms[id] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?'[id === 201 ? 0 : id - 20100];
                    if (mon.legendary || mon.mythical || veil?.ids?.includes(id) || veil?.types?.some(type => mon.types.includes(type))) row.blocked.push(id);
                }
                if (!row.ids.length) row.note = '暂无可核对的普通野怪';
                out.push(row);
            }
        }
        return out;
    }
    async function routeWildBatch(bundle, build, raw, now, plans, signal) {
        const native = UNDERGROUND_TEAM_BUILDS.get(build);
        if (!forecastWorkerBlocked && typeof Worker === 'function') {
            let url, worker, timer, abort;
            try {
                const engine = routeWildEngineSource(bundle, build);
                const src = 'onmessage=({data:{raw,now,plans}})=>{try{const run=' + routeWildPlan +
                    ';const engine=function(' + (native.scope ?? 'a') + ',e,' + native.timer + ',' + native.interval +
                    ',localStorage,document,location,Math){\n' + engine + '\n};const cache={};' +
                    'postMessage(plans.map(p=>run(engine,{raw,now,...p},cache)))}catch(e){postMessage(null)}}';
                url = URL.createObjectURL(new Blob([src], {type:'text/javascript'}));
                worker = new Worker(url);
                const rows = await new Promise(resolve => {
                    abort = () => resolve(null);
                    worker.onmessage = e => resolve(e.data);
                    worker.onerror = worker.onmessageerror = abort;
                    signal.addEventListener('abort', abort, {once:true});
                    timer = setTimeout(abort, 12000);
                    worker.postMessage({raw, now, plans});
                });
                if (Array.isArray(rows)) return rows;
            } catch { /* Some mobile browsers disallow blob workers. */ }
            finally {
                clearTimeout(timer);
                if (abort) signal.removeEventListener('abort', abort);
                worker?.terminate();
                if (url) URL.revokeObjectURL(url);
            }
        }
        const cache = {}, rows = [];
        for (const {region,k} of plans) {
            if (signal.aborted) throw Error('已停止读取。');
            rows.push(await localRouteWildForecast(bundle, build, {raw,now,region,k}, signal, cache));
        }
        return rows;
    }

    function routeWildRegion(save, region) {
        if (!save.link) return save;
        return {...save, link:{...save.link, side:save.link.to === region ? 'to' : 'from'}};
    }

    function routeWildLabels(rows, names) {
        const translate = key => window.I18N?.['zh-Hans']?.[key] || names.forms?.[key] || key;
        const places = new Map();
        for (const row of rows) {
            const key = row.chapter + '/' + row.area;
            places.set(key, (places.get(key) || 0) + 1);
        }
        const seen = new Map();
        return rows.map(row => {
            const key = row.chapter + '/' + row.area;
            seen.set(key, (seen.get(key) || 0) + 1);
            const area = translate(row.area) + (places.get(key)>1 ? ' · ' + seen.get(key) + '段' : '');
            const title = translate(row.chapterName);
            const options = row.ids.map((id, i) => {
                const base = id >= 10000 ? Math.floor(id / 100) : id;
                const form = translate(row.forms?.[id]);
                const name = base === 201 ? (names[201] || '未知图腾') + ' · ' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?'[id === 201 ? 0 : id - 20100] :
                    names[id] || (names[base] || '#' + base) + (form ? '（'+form+'）' : id !== base ? ' #'+id : '');
                const p = row.probs[i];
                const odds = row.ids.length > 1 ? (p<0.0005 ? '<0.1' : p>=0.9995 ? '>99.9' : +((100*p).toFixed(1))) + '%' : '';
                return {id,base,name,odds,blocked:row.blocked?.includes(id)};
            });
            return {chapter:row.chapter, title, area, options, note:row.note};
        });
    }

    function mountRouteWild(view) {
        const box = element('details', undefined, 'rw');
        const region = pcSelect('章节路闪地区', [['','全部地区'], ...Object.entries(DEX_REGIONS)]);
        const read = pcButton('读取并预测', predict);
        const bar = element('div', undefined, 'toolbar');
        bar.append(region, read);
        const filters = element('div', undefined, 'pc-search-bar');
        const query = element('input', undefined, 'pc-search');
        query.type = 'search';
        query.placeholder = '宝可梦、编号或地点';
        query.setAttribute('aria-label', query.placeholder);
        const only = element('input');
        only.type = 'checkbox';
        const label = element('label');
        label.append(only, '仅未收集');
        filters.append(query, label);
        const status = element('div', '', 'muted');
        status.setAttribute('role','status');
        const list = element('div');
        const help = element('div', '', 'muted rw-help');
        help.append(element('b','×','rw-x'), ' 闪光图鉴未解锁。按当前条件，假设下次路闪落在对应路段。百分比为进化阶段概率。只列普通野怪，临时事件可能替换路段。');
        box.append(element('summary','各章节路闪'), bar, filters, help, status, list);
        view.append(box);
        let job, report;
        filters.hidden = true;
        region.onchange = only.onchange = query.oninput = render;
        function render() {
            if (!report) return;
            const term = query.value.trim().toLowerCase();
            const number = /^#?\d+$/.test(term) ? Number(term.replace('#','')) : null;
            const open = new Set([...list.querySelectorAll('details[open]')].map(el => el.dataset.region));
            list.replaceChildren();
            let count = 0;
            const missing = new Set();
            for (const group of report.groups) {
                group.counter = null;
                if (region.value && group.region !== region.value) continue;
                const rows = group.rows.filter(row => {
                    const matchesArea = !term || (number === null && (row.area+' '+row.title).toLowerCase().includes(term));
                    return row.options.some(m => (!only.checked || !report.got.has(m.id)) &&
                        (matchesArea || (number !== null ? m.base === number || m.id === number : m.name.toLowerCase().includes(term)))) ||
                        (!row.options.length && !only.checked && matchesArea);
                });
                if (!rows.length && group.k != null) continue;
                count += rows.length;
                const section = element('details', undefined, 'rw-group');
                section.dataset.region = group.region;
                section.open = !!region.value || !!term || open.has(group.region);
                const summary = element('summary', DEX_REGIONS[group.region] + ' · ' + rows.length + ' 段');
                const counter = element('span');
                summary.append(counter);
                section.append(summary);
                list.append(section);
                group.counter = counter;
                let chapter = -1;
                for (const row of rows) {
                    if (chapter !== row.chapter) {
                        chapter = row.chapter;
                        section.append(element('div', '第 ' + (chapter - WILD_FORECAST_REGIONS[group.region][0] + 1) + ' 章 · ' + row.title, 'rw-chapter'));
                    }
                    const line = element('div', undefined, 'rw-line');
                    const options = element('div');
                    for (const m of row.options) {
                        if (only.checked && report.got.has(m.id)) continue;
                        const opt = element('div', m.name);
                        opt.title = '#' + m.id;
                        if (!report.got.has(m.id)) {
                            missing.add(m.id);
                            const x = element('b','×','rw-x');
                            x.setAttribute('aria-label','闪光图鉴未解锁');
                            opt.append(x);
                        }
                        if (m.odds) opt.append(element('span',m.odds,'muted'));
                        if (m.blocked) opt.append(element('span','不可捕','notice'));
                        options.append(opt);
                    }
                    if (row.note) options.append(element('div',row.note,'notice'));
                    line.append(element('span',row.area), options);
                    section.append(line);
                }
            }
            if (list.children.length === 1) list.firstElementChild.open = true;
            status.textContent = !list.children.length ? (region.value && !report.groups.some(g=>g.region===region.value) ?
                '该地区尚未开放。' : '没有符合条件的路段。') : count + ' 个路段 · ' + missing.size + ' 种未收集闪光';
            counters(report.count);
        }
        function counters(n) {
            for (const g of report.groups) {
                if (!g.counter) continue;
                const text = g.k == null ? '3 万次内未命中' : '第 ' + (g.k - n + 1) + ' 次 · 1/' + g.denominator;
                if (g.counter.textContent !== text) g.counter.textContent = text;
            }
        }
        function clear(message) {
            report = null;
            filters.hidden = true;
            list.replaceChildren();
            status.textContent = message;
        }
        function conditions(save, now) {
            const buffs = Object.entries(save.buffs || {}).filter(([key,b]) =>
                ['rare','shiny','dex'].includes(key) && b?.until > now);
            const roaming = Object.entries(save.roam?.at || {}).filter(([id,v]) =>
                MEGA_ROAM_WEATHER[id] && v?.until > now && !save.roam.caught?.includes(+id)).map(([id,v])=>[id,v.ch]);
            const dex = save.dex || {};
            const weight = buffs.some(([key])=>key==='dex') ? Object.entries(dex).map(([id,v]) =>
                [id, Array.isArray(v) ? v[2] : Object.keys(v?.regs || {})]) : null;
            return JSON.stringify([encounterSeed(save), save.adv.unlocked, save.link?.to, Math.floor(now/3600000),
                buffs, roaming, save.adv.gifts, weight, Object.keys(dex).length]);
        }
        function update() {
            if (!report) return;
            try {
                const save = pcSnapshot();
                const n = save.wildN ?? Math.max(0, Math.floor(Number(save.stats?.battles) || 0));
                if (conditions(save, undergroundNow()) !== report.key || !isCounter(n) || n < report.count)
                    return clear('存档或遇敌条件已变化，请重新读取。');
                if (report.groups.some(g => g.k != null && g.k < n)) return clear('已到达预测序号，请重新读取下一次路闪。');
                if (report.save !== save) {
                    report.save = save;
                    const got = shinyFamilyDex(save.dex || {},report.build);
                    if (got.size !== report.got.size || [...got].some(id=>!report.got.has(id))) {
                        report.got = got;
                        render();
                    }
                }
                report.count = n;
                counters(n);
            } catch { clear('无法核对当前存档，请重新读取。'); }
        }
        box.addEventListener('toggle', () => { if (box.open) update(); });
        setInterval(() => {
            if (report && box.open && !view.hidden && !document.hidden && !view.closest('.panel')?.hidden) update();
        }, 1200);
        async function predict() {
            if (job) { job.controller.abort(); return; }
            const task = job = {feature:'targetWild', controller:new AbortController()};
            const {signal} = task.controller;
            runningPreviews.add(task);
            clear('正在读取遇敌规则…');
            read.textContent = '停止';
            try {
                const {build} = gameBuild();
                const native = UNDERGROUND_TEAM_BUILDS.get(build);
                if (!native || !ENCOUNTER_FORECAST_BUILDS.has(build)) throw Error('当前游戏构建的路闪规则尚未核对。');
                const owner = encounterSeed(pcSnapshot() || {});
                const {bundle,names} = await forecastAssets(build, native, status, signal);
                const raw = localStorage.getItem(SAVE_KEY);
                const save = pcSnapshot(raw);
                if (!save?.adv || !Number.isInteger(save.adv.unlocked)) throw Error('未找到已解锁的冒险章节。');
                if (owner !== encounterSeed(save)) throw Error('存档已切换，请重新读取。');
                const now = undergroundNow();
                const groups = [];
                for (const [key,[first]] of Object.entries(WILD_FORECAST_REGIONS)) {
                    if (save.adv.unlocked < first) continue;
                    const {denominator,count,hits} = wildShinyForecast(routeWildRegion(save,key),key,now,build);
                    groups.push({region:key,denominator,count,k:hits.length ? count + hits[0] - 1 : null,rows:[]});
                }
                if (!groups.length) throw Error('还没有开放的冒险章节。');
                status.textContent = '正在预测各章节…';
                const plans = groups.filter(g=>g.k!=null);
                const results = await routeWildBatch(bundle,build,raw,now,plans,signal);
                if (signal.aborted) throw Error('已停止读取。');
                plans.forEach((g,i) => { g.rows = routeWildLabels(results[i],names); });
                report = {save,build,groups,count:groups[0].count,got:shinyFamilyDex(save.dex || {},build),key:conditions(save,now)};
                filters.hidden = false;
                render();
                update();
            } catch (e) { clear(signal.aborted ? '已停止读取。' : e.message); }
            finally {
                runningPreviews.delete(task);
                job = null;
                read.textContent = '读取并预测';
            }
        }
    }

    function mountEncounterForecast(view, automation) {
        const select = (options, name) => {
            const input = element('select');
            input.setAttribute('aria-label', name);
            for (const [value, label] of options) {
                const option = element('option', label);
                option.value = value;
                input.append(option);
            }
            return input;
        };
        const wild = element('details');
        const region = select([['', '当前冒险地区'], ...Object.entries(DEX_REGIONS)], '路闪预测地区');
        const slots = element('details');
        const pusher = element('details');
        const multiplier = select(SLOT_MULTIPLIERS.map(value => [value, `×${value}`]), '老虎机倍率');
        const lines = select([1, 3, 5].map(value => [value, `${value} 条中奖线${value === 5 ? '（当前）' : '（历史）'}`]), '老虎机中奖线');
        lines.value = '5';

        const wildResult = element('div', undefined, 'output');
        const slotResult = element('div', undefined, 'output');
        const pusherResult = element('div', undefined, 'output');
        const wildRead = element('button', '读取路闪预测');
        const slotRead = element('button', '读取老虎机预测');
        const pusherRead = element('button', '读取推币机预测');
        wildRead.type = slotRead.type = pusherRead.type = 'button';
        const wildControls = element('div', undefined, 'toolbar');
        const slotControls = element('div', undefined, 'toolbar');
        wildControls.append(region, wildRead);
        slotControls.append(multiplier, lines, slotRead);
        wild.append(element('summary', '路闪预测'), wildControls, wildResult);
        slots.append(element('summary', '老虎机预测'));
        mountSlotBudget(slots, automation);
        slots.append(slotControls, slotResult);
        pusher.append(element('summary', '推币机预测'), pusherRead, pusherResult);
        view.append(wild);
        mountRouteWild(view);
        mountTargetWild(view, automation);
        view.append(slots, pusher);

        function render(output, predict, builds = ENCOUNTER_FORECAST_BUILDS) {
            output.replaceChildren();
            try {
                const {build} = gameBuild();
                if (!builds.has(build)) throw Error('此游戏构建的预测规则尚未核对。');
                const save = JSON.parse(localStorage.getItem(SAVE_KEY));
                if (!save?.adv) throw Error('找不到本地冒险存档。');
                predict(save, build);
            } catch (error) {
                output.append(element('p', error.message, 'notice'));
            }
        }

        function readWild() {
            render(wildResult, (save, build) => {
                const chapter = save.adv.zone?.back ?? save.adv.event?.back ?? save.adv.chapter;
                const key = region.value || Object.keys(WILD_FORECAST_REGIONS)
                    .findLast(key => chapter >= WILD_FORECAST_REGIONS[key][0]);
                if (!key) throw Error('无法识别当前冒险地区。');
                const forecast = wildShinyForecast(routeWildRegion(save, key), key, undergroundNow(), build);
                field(wildResult, '地区与闪率　', `${DEX_REGIONS[key]} · 1/${forecast.denominator}` +
                    (forecast.complete ? ' · 地区图鉴加成' : '') + (forecast.boosted ? ' · 星桃果加成' : ''));
                field(wildResult, '已判定野外遇敌　', String(forecast.count));
                if (forecast.currentShiny) wildResult.append(element('p', '存档里的当前野外战斗已有闪光。', 'egg-shiny'));
                field(wildResult, '接下来出闪　', forecast.hits.length ? forecast.hits.map(hit => `第 ${hit} 次`).join('、') :
                    `未来 ${ENCOUNTER_SCAN_LIMIT} 次判定内未找到闪光`);
                wildResult.append(element('p', '按参与路闪判定的野外遇敌数计算。地区或树果加成变化后请重新读取。', 'muted'));
            });
        }

        function readSlots() {
            render(slotResult, save => {
                const bet = Number(multiplier.value);
                const lineCount = Number(lines.value);
                const count = Number(save.casino?.n?.sq?.[`${bet}x${SLOT_LINE_SETTINGS[lineCount]}`] ?? 0);
                if (!isCounter(count) || !isCounter(count + ENCOUNTER_SCAN_LIMIT)) throw Error('无法读取这个设置的转数。');
                const seed = encounterSeed(save);
                field(slotResult, '当前设置已转　', `${count} 次`);
                let jackpot = null;
                for (let offset = 0; offset < ENCOUNTER_SCAN_LIMIT; offset++) {
                    const spin = predictSlotSpin(seed, bet, lineCount, count + offset);
                    if (offset < 5) {
                        const wins = spin.wins.map(win => Array(win.matches).fill(SLOT_NAMES[win.symbol]).join('＋'));
                        field(slotResult, `接下来第 ${offset + 1} 转　`, spin.coins ? `${spin.coins} 枚代币 · ${wins.join('、')}` : '未中奖');
                    }
                    if (jackpot === null && spin.wins.some(win => win.symbol === 'seven')) jackpot = offset + 1;
                    if (jackpot !== null && offset >= 4) break;
                }
                field(slotResult, '下次三个 7　', jackpot === null ? `未来 ${ENCOUNTER_SCAN_LIMIT} 转内未找到` : `接下来第 ${jackpot} 转`);
                slotResult.append(element('p', '当前游戏固定五线，选择对应倍率即可。其他线数仅供查看历史转数。', 'muted'));
            });
        }

        function readPusher() {
            render(pusherResult, (save, build) => {
                const interval = PUSHER_SHORT_INTERVAL_BUILDS.has(build) ? 50 : 100;
                const seed = encounterSeed(save);
                const push = save.casino?.push;
                const count = Number(push?.k ?? 0);
                const progress = Number(push?.tb?.gg ?? 0);
                if (!isCounter(count + 4) || !isCounter(count) || !isCounter(progress) || progress >= 100) {
                    throw Error('无法读取推币机的存档进度。');
                }
                const stones = pusherStonePool(save);
                const rerollPoison = PUSHER_USABLE_GEM_BUILDS.has(build) && !ownedArceusTypes(save, build).has('poison');
                // Old saves can exceed the new threshold. The next coin triggers one drop.
                const remaining = Math.max(1, interval - progress);
                field(pusherResult, '本轮已投币　', `${Math.min(progress, interval)} / ${interval} 枚`);
                for (let offset = 0; offset < 5; offset++) {
                    const drop = predictPusherDrop(seed, count + offset, stones, rerollPoison);
                    const name = drop.item ? PUSHER_ITEM_NAMES[drop.item] : `${GEODE_TIERS[drop.tier]}宝石 · ${GEODE_TYPE_NAMES[drop.type]}属性`;
                    const coins = remaining + interval * offset;
                    field(pusherResult, `再投 ${coins} 枚　`, name);
                }
                pusherResult.append(element('p', '按最近一次存档预测普通展示柜。奖品掉上盘面后还要推进中间；胡地进化石和硬币雨另算。', 'muted'));
            }, PUSHER_REWARD_BUILDS);
        }
        wildRead.addEventListener('click', readWild);
        region.addEventListener('change', readWild);
        slotRead.addEventListener('click', readSlots);
        multiplier.addEventListener('change', readSlots);
        lines.addEventListener('change', readSlots);
        pusherRead.addEventListener('click', readPusher);
    }

    // Only load the market and settlement code from a verified public bundle, in the worker.
    const WORLD_TRADE_BUILDS = new Set(['34dfb8a4eb', '6f10b7a9e6', '033642135f', '2f61b064ef', 'fc0cd17bac', 'b82d7dc967', '6a18c941ea', '9c5cbb99cb', 'ed54d3cde5', 'a96e004254', '6e9c1d36ea', 'd2ae51c7ab', 'a209244c0e', '84d26a2ecc', '109dfe8b29', '8ac72a5812', 'b88fc5fa8a', 'b8edcb9121', '6c8ff59690', 'c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);

    // Check the same offers and settlements with Worker disabled whenever the layout changes.
    const LOCAL_WORLD_TRADE_BUILDS = new Set(['c66a5bfb29','4953f74968','dcec7d513c','69ed3ef602','9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a']);

    // This path uses only data tables from the verified release and the
    // player's snapshot. All mutations are private to this one forecast.
    function localExchangeEngine(bundle, raw, now, build, tiersOnly = false) {
        const save = JSON.parse(raw);
        if (save.fmt === 2) {
            save.mons = save.mz?.m?.map(row => Array.isArray(row) ? {
                uid: row[0], id: row[1], level: row[2], xp: row[3], reg: save.mz.r?.[row[4]], shiny: false,
                caughtAt: typeof row[0] === 'string' && /^[0-9a-z]{8}/.test(row[0]) &&
                    Number.isSafeInteger(row[6]) && Math.abs(row[6]) < 1e15 ?
                    parseInt(row[0].slice(0,8),36) + row[6] : undefined, ...row[7],
            } : row);
            for (const [id, row] of Object.entries(save.dex || {})) if (Array.isArray(row))
                save.dex[id] = {caught: row[0], firstAt: row[1], shiny: row[3], n: row[4]};
        }
        if (!Array.isArray(save.mons) || !save.trainer?.id) throw Error('等游戏保存本机训练家资料后再试。');
        save.dex ||= {};
        save.adv ||= {};
        save.team ||= [];
        // A linked region makes the game resolve the chapter map before it
        // populates the trainer board. Normalize older, pre-layout-6 snapshots.
        const layout = save.adv.layout || 1;
        if (save.link && layout < 6) {
            let chapter = save.adv.unlocked ?? 0;
            if (layout < 2 && chapter > 14) chapter--;
            if (layout < 3 && chapter > 23) chapter++;
            if (layout < 4 && (chapter > 22 || (chapter === 22 && save.adv.kept?.[22]?.includes('Admin Rocket')))) chapter++;
            save.adv.unlocked = chapter < 30 ? chapter : Math.max(30, chapter - 8);
        }
        const data = undergroundPortableData(bundle, save, now);
        const {config, dex, forms, story, evolutions, family, regionOfDex} = data;
        for (const entry of forms.LIST) {
            if (entry.form && dex[entry.id] && dex[entry.base]) dex[entry.id].name = entry.full ? entry.form :
                dex[entry.base].name + ' (' + entry.form + ')';
        }
        const unown = dex[201]?.name;
        for (let i=0; i<28; i++) {
            const entry = dex[i === 0 ? 201 : 20100+i];
            if (entry) entry.name = unown + ' ' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?'[i];
        }
        const field = (mark, start = 0) => {
            const index = bundle.indexOf(mark, start);
            if (index < 0) throw Error('交换数据不完整，请核对游戏版本。');
            return data.readAt(index + mark.length);
        };
        const start = bundle.indexOf('.CONFIG={');
        config.WORLD_TRADE = field(',WORLD_TRADE:', start);
        config.TIER_MIN = field(',TIER_MIN:', start);
        config.SOLO = field(',SOLO:', start);
        data.habitats = field('.HABITATS=');
        const names = new Map(KALOS_GEODE_REGIONS.map(row => [row.key, row.fallbackFrom]));
        story.firstChapterOf = key => names.get(key) ?? -1;
        forms.formsOf = id => [id, ...forms.LIST.filter(f => f.base === id).map(f => f.id)];
        forms.vivillonAll = () => [66603,66616,66605,66619,66615,66608,66610,66612,66614,66606,66618,66607,66601,66611,66617,666,66602,66609];
        const base = id => forms.baseOf(id) ?? id;
        const parent = {};
        for (const [from, links] of Object.entries(evolutions)) {
            for (const link of links) parent[link.to] ??= {...link, from: +from};
        }
        for (const [from, children] of Object.entries(family)) {
            for (const to of children) parent[to] ??= {from: +from, family: true};
        }
        const prior = id => {
            const from = parent[id]?.from;
            return from && dex[from] && !dex[from].baby ? from : null;
        };
        const root = id => {
            while (prior(id)) id = prior(id);
            return id;
        };
        const familyKids = id => [...(evolutions[id] || []).map(x => x.to), ...(family[id] || [])]
            .filter(n => dex[n] && root(n) === root(id));
        const common = {}, requirements = {}, strength = {}, peaks = {}, megaFloor = {};
        for (const area of Object.values(data.habitats)) {
            for (const [cond, update] of Object.entries(area)) {
                if (cond === 'lv') continue;
                if (cond.startsWith('quest:')) {
                    for (const key of Object.keys(update)) requirements[key] = cond.slice(6);
                    continue;
                }
                const rates = {...area.base, ...update};
                const sum = Object.values(rates).reduce((a,b) => a+b, 0);
                if (!sum) continue;
                for (const [key, value] of Object.entries(rates)) {
                    const id = base(+key);
                    common[id] = Math.max(common[id] || 0, value * 100 / sum);
                }
            }
        }
        const legend = id => !!(dex[id]?.legendary || dex[id]?.mythical);
        for (const mon of Object.values(dex)) {
            const id = mon.id, group = root(id);
            strength[id] = Object.values(mon.stats || {}).reduce((a,b) => a+b, 0);
            if (mon.mega && !legend(base(id))) megaFloor[base(id)] = Math.max(megaFloor[base(id)] || 0, strength[id] >= 600 ? 2 : 1);
            if (!legend(id) && !mon.mega) peaks[group] = Math.max(peaks[group] || 0, strength[id]);
        }
        const tierCache = new Map();
        const tierIndex = id => {
            if (tierCache.has(id)) return tierCache.get(id);
            const mon = dex[id];
            if (!mon) return 4;
            if (mon.mega) return legend(base(id)) ? 5 : Math.max(megaFloor[base(id)] || 1, Math.min(3,tierIndex(base(id))));
            if (base(id) !== id) return tierIndex(base(id));
            if (mon.unique) return 4;
            if (legend(id)) return 3;
            let tier;
            if (mon.baby) {
                tier = Math.min(mon.captureRate <= 45 ? 2 : mon.captureRate <= 120 ? 1 : 0,
                    ...(evolutions[id] || []).map(link => tierIndex(link.to)));
            } else {
                let weight = 0;
                for (let n=id; n; n=prior(n)) weight = Math.max(weight,common[n] || 0);
                const total = Math.max(strength[id],(peaks[root(id)] || 0)-100);
                const points = (weight >= 15 ? 0 : weight >= 5 ? 1 : 2) + (total >= 500 ? 2 : total >= 400 ? 1 : 0);
                tier = Math.max(points >= 3 ? 2 : points === 2 ? 1 : 0, config.TIER_MIN[id] || 0, megaFloor[id] || 0);
                if (prior(id)) tier = Math.max(tier, 1, Math.min(2,tierIndex(prior(id))));
            }
            tierCache.set(id,tier);
            return tier;
        };
        if (tiersOnly) return tierIndex;
        // Each bit describes eligibility on one side of an active region link.
        // These are the chapter pools for the verified build, including families.
        const sides = {
          "johto": [
            "_________________________BAABAiAABICAACACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
            "A4___P__5________hv-t_AAY-_______________fAAAAAAAAAAAAAAAAAAAAAAAAAAAAIIAAAAwXZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
          ],
          "hoenn": [
            "_________________________________________fAAAAAAAAAAAAAAAAAAAAAAAAAAAAIMAAAAwfZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
            "AAAAPA_HgB8jPsZAYAP-BNAAAAAAHMOAAYAIAQCAAg______________________DAAQAAAAAAAAgCAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
          ],
          "sinnoh": [
            "________________________________________________________________DAAQAAIMAAAAwfZPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
            "AAAADw8A4B8j_PgfAg8YWMAQAAADHAcInXMbYrBACAAAfA-AAQAzEAAMMALbjDAA8_________________BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
          ],
          "unova": [
            "__________________________________________________________________________________BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
            "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA-_________________________BAAAAAAAAAAAA"
          ],
          "kalos": [
            "____________________________________________________________________________________________________________BAAAAAAAAAAAA",
            "A4_8zP8Hmh__P_hf4nM_P_PAcAw_Hw_H_J-7_3DBhDA8gj_D-33__n_8_A4Qj_BAAgPQ4fwIG0xf8DfLAAAgx_A-8Yc4xH45_znMAH__BfAA-___________B"
          ]
        };
        const onSideWild = (id,view) => {
            if (!save.link) return true;
            const index = base(id)-1;
            const code = sides[save.link.to]?.[view === 'to' ? 1 : 0]?.[Math.floor(index / 6)];
            return !!code && !!('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'.indexOf(code) & (1 << (index%6)));
        };
        const groupOf = key => !save.link ? 'all' : (key === 'kanto2' ? 'johto' : key) === save.link.to ? 'to' : 'from';
        const normalCaught = id => save.dex[id]?.n === 1 || save.dex[base(id)]?.n === 1;
        const under = (save.under?.slots || []).flatMap(row => row?.mons || []).filter(m => m && !m.lent);
        const stock = [...save.mons, ...(save.pension?.mons || []).map(m=>m?.mon), ...under];
        const ownedNormal = new Set(stock.filter(m=>m && !m.shiny).map(m=>m.id));
        for (const [id,d] of Object.entries(save.dex)) if (d && d.n == null)
            d.n = (!d.shiny || ownedNormal.has(+id) || d.caught >= 2) ? 1 : 0;
        for (const mon of stock) if (mon?.shiny) {
            if (save.dex[mon.id]) save.dex[mon.id].shiny = 1;
            if (!mon.ot && mon.caughtAt < Date.UTC(2026,9,27)) {
                for (let edge = parent[mon.id]; edge && !edge.family; edge = parent[edge.from])
                    if (save.dex[edge.from]) save.dex[edge.from].shiny = 1;
            }
        }
        const shiny = new Set();
        for (const [key, entry] of Object.entries(save.dex)) if (entry?.shiny) {
            const id = Number(key);
            shiny.add(id);
            shiny.add(id >= 20101 && id <= 20127 ? 201 : base(id));
        }
        const rules = config.ONLINE_TRADE;
        const questTrade = (id, isShiny) => !(isShiny && rules.NO_SHINY?.includes(+id)) &&
            (!rules.QUEST.includes(+id) || (config.SOLO && save.dex[id]?.n === 1 && !config.PENSION.ONE_ONLY.includes(id)) ||
            !!(isShiny && rules.QUEST_SHINY && save.adv.gifts?.[requirements[id] || requirements[root(id)]]));
        const shinyTradeOk = id => !rules.SHINY_BASE || !prior(id);
        function roadLastUid() {
            const tower = save.adv.tower, ev = save.adv.event;
            if (tower) return null;
            let roster = save.road;
            if (!roster?.length && ev?.raid) roster = save.eventTeams?.['raid:' + ev.reg];
            if (!roster?.length) roster = save.team;
            const alive = roster.filter(uid => {
                const mon = save.mons.find(m=>m.uid===uid);
                return mon ? mon.hp !== 0 : !!ev && (String(uid).startsWith('f:') || save.raids?.allies?.some(m=>m.uid===uid));
            });
            return alive.length === 1 ? alive[0] : null;
        }
        const game = {S:save, DEX:dex, PREVO:parent, familyKids, regionOfDex,groupOf,onSideWild,tierIndex,
            normalCaught:config.WORLD_TRADE.SHINY_MYST ? undefined : normalCaught,shinyGot:id=>shiny.has(id),questTrade,shinyTradeOk,roadLastUid,load(){},
            underMons:()=>under,
            pension:()=>save.pension?.mons ? save.pension : {mons:[],eggs:[]},
            tradeBlock(m,{last}) {
                const id=m.id;
                return !dex[id] || !regionOfDex(id) || legend(id) || dex[id].unique || dex[id].mega || m.fav ||
                    !questTrade(id,m.shiny) || m.shiny && !shinyTradeOk(id) || m.uid === last ||
                    save.team.length === 1 && m.uid === save.team[0];
            },
            tradeFee:m=> Math.round(rules.FEE[Math.min(2,tierIndex(m.id))]*(m.shiny?rules.SHINY_FEE:1)),
            walletMoney:side=> !save.link || side===save.link.side || side==='all' ? save.money : save.link.stash?.money || 0,
        };
        const api = {game, config:config.WORLD_TRADE, forms, story, data, bundle, now};
        Object.assign(api,localExchangePrices(api));
        const board = localExchangeBoard(api);
        const settle = localExchangeSettlement(api);
        return runtime => {
            Object.assign(runtime,{Game:game,CONFIG:config,FORMS:forms,STORY:story,WorldTrade:{...api,board}});
            return settle;
        };
    }

    // Market snapshot. Only public data tables are decoded, no browser or save state is modified.
    function localExchangePrices({game, config, forms, story, data, bundle, now}) {
        const save = game.S;
        const dex = game.DEX;
        const base = id => forms.baseOf(id) ?? id;
        const fail = () => { throw Error('版本中的世界交换价格资料无法识别，请更新插件。'); };
        const indexOf = (key, offset) => {
            const pos = bundle.indexOf(key, offset);
            if (pos < 0) fail();
            return pos + key.length;
        };
        const start = indexOf('.WORLD_POP=', 0);
        const codeStart = indexOf('.WORLD_SHINY=', start);
        const pop = data.readAt(start);
        const demand = data.readAt(codeStart);
        const namesStart = indexOf('=["', codeStart) - 2;
        const spritesStart = indexOf('=["', namesStart + 2) - 2;
        const names = data.readAt(namesStart);
        const sprites = data.readAt(spritesStart);
        if (!names?.length || !sprites?.length || !pop || typeof demand !== 'string') fail();

        // Standard FNV-1a over the first UTF-16 unit of each character, followed by Mulberry32.
        function hash(value) {
            let word = 0x811c9dc5;
            for (const symbol of String(value)) word = Math.imul(0x01000193, symbol.charCodeAt(0) ^ word);
            return word >>> 0;
        }
        function random(seed) {
            let state = seed | 0;
            return function draw() {
                state = (state + 0x6d2b79f5) | 0;
                const a = Math.imul(state | 1, state ^ (state >>> 15));
                const b = a ^ (a + Math.imul(a | 61, a ^ (a >>> 7)));
                return ((b ^ (b >>> 14)) >>> 0) / 0x100000000;
            };
        }
        const abundance = new Map(), previous = new Map(), regular = new Map();
        for (const habitat of Object.values(data.habitats)) {
            for (const condition of new Set(['base', ...Object.keys(habitat)])) {
                if (condition === 'lv' || condition.startsWith('quest:')) continue;
                const table = {...habitat.base, ...habitat[condition]};
                const total = Object.values(table).reduce((sum,n) => sum+n,0);
                if (!(total > 0)) continue;
                for (const [key, weight] of Object.entries(table)) {
                    const id = base(Number(key));
                    if (weight > 0) abundance.set(id, Math.max(abundance.get(id) || 0, 100*weight/total));
                }
            }
        }
        for (const [key, row] of Object.entries(data.evolutions)) {
            for (const {to} of row) if (dex[to] && !previous.has(to)) previous.set(to, Number(key));
        }
        function score(species) {
            const id = base(species);
            if (!dex[id]) return 1;
            if (!regular.has(id)) {
                let root = id, changes = 0, commonness = abundance.get(id) || 1;
                while (previous.has(root)) {
                    root = previous.get(root);
                    if (!dex[root]?.baby) changes++;
                    commonness = Math.max(commonness, abundance.get(root) || 0);
                }
                const stats = Object.values(dex[id].stats).reduce((sum, num) => sum+num,0);
                const rarity = Math.sqrt(12 / Math.max(1, Math.min(40, commonness)));
                regular.set(id, stats / 450 * rarity * (1 + changes * .2) * (pop[root] ?? 1));
            }
            return regular.get(id);
        }
        function monScore(mon) {
            const values = Object.values(mon.ivs || {});
            const quality = values.length ? values.reduce((sum,n)=>sum+n,0)/(values.length*31) : .5;
            return score(mon.id) * (.9 + .2 * Math.min(100, mon.level || 1) / 100) * (.9 + .2*quality);
        }
        const newest = story.REGIONS.filter(row => row.key && row.dex && !row.wip && story.firstChapterOf(row.key)>=0).at(-1);
        const lastRegion = () => newest?.key;
        const isLast = id => game.regionOfDex(base(id)) === lastRegion();
        const released = newest?.since ? Date.parse(newest.since) : null;
        function shinyLast(time = now) {
            const age = released == null ? 0 : Math.max(0, Math.floor((time-released)/86400000));
            return 1 + ((config.SHINY_LAST || 1)-1) * .5 ** (age/(config.SHINY_LAST_HALF || Infinity));
        }
        const snapshot = now;
        let factor = shinyLast();
        function setTime(time) { now = Math.max(snapshot,time); factor = shinyLast(); }
        const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        const shiny = new Map();
        function shinyScore(species) {
            const id = base(species);
            if (!shiny.has(id)) {
                const step = alphabet.indexOf(demand[id-1] || '-');
                shiny.set(id,step < 0 ? 1 : Math.exp(step / 61 * 3.6 - 1.8));
            }
            return shiny.get(id) * (isLast(id) ? factor : 1);
        }
        function relativeValue(mon,id) {
            const given = monScore(mon)/score(mon.id), requested = monScore({id,level:mon.level})/score(id);
            return shinyScore(mon.id)/shinyScore(id) * given/requested;
        }
        function shinyDemand(mon,id) {
            const value = relativeValue(mon,id);
            return config.SHINY_DEMAND.filter(min=>value>=min).length;
        }
        function delayMin(mon,id) {
            if (mon.shiny && !shinyDemand(mon,id)) return null;
            const ratio = mon.shiny ? config.SHINY_WAIT / 1.2 / relativeValue(mon,id) :
                monScore({id,level:mon.level})/monScore(mon);
            const minutes = Math.max(config.MIN,config.BASE * ratio ** config.K);
            return !mon.shiny && minutes > config.MAX ? null : minutes;
        }
        function trainer(seed) {
            const roll = random(hash(seed));
            const name = names[Math.floor(roll()*names.length)];
            const suffix = String(Math.floor(roll()*10000)).padStart(4,'0');
            return {name:name+'#'+suffix, sprite:sprites[Math.floor(roll()*sprites.length)]};
        }
        const unlocked = Math.max(0,save.adv?.unlocked ?? 0);
        const player = save.trainer?.id || '';
        let population;
        function trainers() {
            population ??= Array.from({length:400}, (_,i) => {
                const seed = ['wt', player, i].join(':');
                const u = Math.floor((unlocked+1) * Math.sqrt(random(hash(seed))()));
                return {...trainer(seed),i,u:Math.min(unlocked,u)};
            });
            return population;
        }
        const nearby = new Map();
        function trainerFor(seed,id) {
            const chapter = Math.max(0, story.firstChapterOf(game.regionOfDex(base(id))));
            if (!nearby.has(chapter)) {
                const local = trainers().filter(npc=>npc.u>=chapter);
                nearby.set(chapter,local.length ? local : trainers());
            }
            const pool = nearby.get(chapter);
            return pool[hash(seed)%pool.length];
        }
        const moods = new Map();
        function moodLevel(time=now) {
            if (!config.SHINY_MOOD?.length) return -1;
            const hour = Math.floor(time/3600000);
            if (!moods.has(hour)) {
                const stamp = new Date(hour*3600000).toISOString().slice(0,13);
                let roll = random(hash('mood:'+hour))();
                const i = config.SHINY_GOLDEN?.includes(stamp) ? config.SHINY_MOOD.length - 1 :
                    config.SHINY_MOOD.findIndex(([weight]) => (roll -= weight) < 0);
                moods.set(hour, i<0 ? 1 : i);
            }
            return moods.get(hour);
        }
        const mood = time => config.SHINY_MOOD?.[moodLevel(time)]?.[1] ?? 1;
        const speed = time => config.SHINY_MOOD?.[moodLevel(time)]?.[2] || 1;
        const tier = id => Math.min(2,game.tierIndex(id));
        const caps = () => [2+['Maître Johto','Maître Sinnoh','Maître Kalos']
            .filter(badge=>save.adv?.badges?.includes(badge)).length,2,1];
        const calendar = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris'});
        function day() {
            const d = calendar.format(now);
            const row = save.worldReset1912 && save.worldDay?.d===d ? save.worldDay : null;
            return {d,ns:row?.ns?.slice() ?? [0,0,0],got:row?.got || 0};
        }
        function worldForm(id,seed) {
            if (id!==666) return id;
            const entries = forms.vivillonAll?.();
            return entries?.length ? entries[hash(seed)%entries.length] : id;
        }
        return {random,hash,score,shinyScore,lastRegion,trainerFor,trainer,trainers,moodLevel,mood,speed,tier,
            caps,day,worldForm,shinyDemand,isLast,setTime,delayMin,shinyLast,monScore,relativeValue};
    }

    // Generate the local forecast from an immutable stock list. Only listing
    // metadata is needed. Never construct, offer, or transfer a Pokémon.
    function localExchangeBoard(api) {
        const {game, config: cfg, forms, random, hash, score, shinyScore, trainerFor, mood,
            tier, caps, day, isLast, setTime} = api;
        const minute = 60000, trainer = game.S.trainer?.id || '';
        const base = id => forms.baseOf(id) ?? id;
        const stream = name => random(hash(name));
        // Layout 18+ adds an independent extra batch and a stable choice per species.
        const expanded = !!cfg.SHINY_MYST;
        function selectOffer(ids, key) {
            const seed = hash(key);
            let best = -1, selected;
            for (const id of ids) {
                let n = Math.imul(seed ^ Math.imul(id, 0x9e3779b1), 0x85ebca6b);
                n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
                const rank = (n ^ (n >>> 16)) >>> 0;
                if (rank > best) { best = rank; selected = id; }
            }
            return selected;
        }
        const pick = (rng, ids) => ids[Math.floor(ids.length * rng())];
        const positive = key => stream(key)() || 1e-9;
        const distance = (x,y) => Math.abs(Math.log(x / y));
        const date = value => new Date(value).toISOString();
        const firstAt = (arr, n, lo = 0, hi = arr.length) => {
            while (lo < hi) {
                const mid = (lo + hi) >>> 1;
                if (arr[mid] < n) lo = mid + 1;
                else hi = mid;
            }
            return lo;
        };
        const weights = (ids, weight) => {
            let total = 0;
            const sums = ids.map(id => total += weight(id));
            return {ids, total, draw(rng, lo = 0, stop = ids.length) {
                const offset = lo ? sums[lo - 1] : 0;
                const roll = offset + (sums[stop - 1] - offset) * rng();
                return ids[firstAt(sums, roll, lo, stop - 1)];
            }};
        };
        function nearest(ids, metric) {
            let winner, best = Infinity;
            for (const id of ids) {
                const value = metric(id);
                if (value < best) { best = value; winner = id; }
            }
            return winner;
        }
        function keepRate(x) {
            const curve = cfg.SHINY_NEW;
            if (!curve?.length) return 1;
            for (let p = 0; p < curve.length; p++) {
                const [end, value] = curve[p];
                if (x > end) continue;
                if (!p) return value;
                const [start, previous] = curve[p - 1];
                return previous + (value - previous) * (x - start) / (end - start);
            }
            return curve[curve.length - 1][1];
        }
        function initialize({regs, ok, mine, mineShiny, view}) {
            const valid = id => regs.includes(game.regionOfDex(id)) && ok(id);
            const ids = Object.keys(game.DEX).map(Number).filter(id =>
                id < 10000 && base(id) === id && valid(id) && game.tierIndex(id) <= 2);
            const ordered = ids.slice().sort((x, y) => score(y) - score(x));
            const median = ids.length ? score(ordered[(ids.length - 1) >> 1]) : 1;
            const [part, lower, upper] = cfg.HOT || [0, 0, 0];
            const top = Math.round(part * ids.length), rates = new Map();
            for (const [index,id] of ordered.entries()) rates.set(id, index < top ?
                upper - (upper - lower) * index / Math.max(1, top - 1) :
                Math.min(cfg.PER_MAX, cfg.PER_SPECIES * (median / score(id)) ** .8));
            const rate = id => rates.get(id);
            const options = new Map();
            for (const id of ids) {
                const versions = id === 666 && forms.vivillonAll ? forms.vivillonAll() : forms.formsOf(id);
                const usable = versions.filter(f => {
                    const parent = game.DEX[base(f)];
                    return game.DEX[f] && !forms.isMega(f) &&
                        !(forms.single(f) && (parent?.legendary || parent?.mythical)) && valid(f);
                });
                if (usable.length > 1) options.set(id, usable);
            }
            const seen = new Set(ids.filter(id => game.shinyGot(id)));
            const known = id => seen.has(id) || (forms.isForm(id) && game.shinyGot(id));
            const held = new Set(mine);
            const groups = [0,1,2].map(level => {
                const all = ids.filter(id => game.tierIndex(id) === level);
                const set = new Set(all);
                const owned = mine.filter(id => set.has(id));
                const tradable = mineShiny.filter(id => set.has(id) && game.shinyTradeOk(id));
                const absent = all.filter(id => !held.has(id));
                const requests = absent.length ? absent : all;
                const sorted = requests.slice().sort((x,y) => score(x) - score(y));
                const common = expanded ? [] : all.filter(id => game.normalCaught(id));
                const missing = all.filter(id => !seen.has(id));
                const ratio = all.length ? (all.length - missing.length) / all.length : 0;
                return {level, all, owned, tradable, requests: weights(requests, score), any: weights(all, score),
                    band: weights(sorted, score), prices: sorted.map(score), missing,
                    standard: !expanded && common.length && weights(common, rate),
                    shinyPool: expanded && weights(all, shinyScore),
                    both: (expanded ? all : common).filter(id => seen.has(id)),
                    chance: (cfg.SHINY_ACCEPT ?? .1) * Math.max(cfg.SHINY_FLOOR || 0, ratio), retain: keepRate(ratio)};
            });
            const supply = weights(ids, rate);
            return {groups, ids: new Set(ids), rate, supply, perMinute: supply.total / cfg.LIFE,
                options, known, held, start: view === 'all' ? 'world-' : 'world-' + view + '-',
                batches: new Map(), daily: new Map()};
        }
        // Reconstruct which shiny entries were known at the opening minute of an offer.
        const recent = expanded && Array.isArray(game.S.shinyNew) ? game.S.shinyNew.filter(Array.isArray) : [];
        function atMinute(state, at) {
            if (!recent.length) return state;
            const hidden = recent.filter(row => row[1] >= at*minute).map(row => row[0]);
            if (!hidden.length) return state;
            if (state.prior?.count === hidden.length && state.prior.multiplier === state.multiplier) return state.prior;
            const removed = new Set(hidden);
            const known = id => !removed.has(id) && state.known(id);
            const groups = state.groups.map(group => {
                const missing = group.all.filter(id => !known(id));
                const ratio = group.all.length ? (group.all.length - missing.length) / group.all.length : 0;
                return {...group, missing, lack: missing.length && weights(missing,shinyScore),
                    both: group.both.filter(known), chance: (cfg.SHINY_ACCEPT ?? .1) * Math.max(cfg.SHINY_FLOOR || 0, ratio),
                    retain: keepRate(ratio)};
            });
            return state.prior = {...state, prior:null, groups, known, count:hidden.length};
        }
        function balanced(group, id, rng) {
            const {band, prices} = group, value = score(id), family = base(id);
            const lo = firstAt(prices, value / cfg.NORMAL_BAND);
            const hi = firstAt(prices, value * cfg.NORMAL_BAND * (1 + 1e-9));
            if (hi > lo) for (let i = 0; i < 6; i++) {
                const result = band.draw(rng, lo, hi);
                if (result !== family) return result;
            }
            const edges = [lo-2,lo-1,lo,hi-1,hi,hi+1].map(n => band.ids[n]).filter(n => n && n !== family);
            return nearest(edges, n => distance(score(n),value));
        }
        function listing(id, ownerKey, offer, want, shiny, level, start, end) {
            const person = trainerFor(ownerKey, offer);
            return {id, fake: true, world: true, owner_name: person.name, owner_sprite: person.sprite,
                owner_wt: person.i, give_id: offer, give_shiny: shiny, give_lv: level, want_id: want,
                reg: game.regionOfDex(offer), from: start, expires_at: date(end)};
        }
        function create(state, at, index, offered, rng, wish, extra = false) {
            const level = game.tierIndex(offered), group = state.groups[level];
            if (offered === 666 && forms.vivillonAll) offered = pick(rng, forms.vivillonAll());
            if (!group || group.all.length < 2) return;
            const key = at + ':' + index;
            const initial = base(offered), held = group.owned.filter(id => id !== initial);
            const preferHeld = held.length && rng() < cfg.HELD;
            let ask = preferHeld ? pick(rng, held) : group.requests.draw(rng);
            for (let i = 0; i < 6 && ask === initial; i++)
                ask = (i < 3 ? group.requests : group.any).draw(rng);
            const variants = state.options.get(initial);
            let swap = false;
            if (variants) {
                const formRoll = stream('form:' + key + ':' + initial);
                if (initial !== 666 && (!wish || wish.id === initial)) offered = pick(formRoll, variants);
                swap = formRoll() < (cfg.FORM_SWAP || 0);
                if (swap) {
                    const other = variants.filter(id => id !== offered), active = other.filter(id => state.held.has(id));
                    ask = pick(formRoll, active.length && formRoll() < cfg.HELD ? active : other);
                }
            }
            if (!swap && ask === initial) return;
            const begin = at * minute + Math.floor(rng() * minute);
            const length = Math.min(cfg.LIFE_MAX, 1 - Math.log(1 - rng()) * cfg.LIFE);
            const shiny = wish ? wish.shiny : extra || rng() < cfg.BOARD_SHINY;
            const lv = 10 + Math.floor(rng() * 50);
            const tag = key + ':' + offered;
            let any = false, mystery = false, unavailable = false, duplicate = false, min = 0;
            if (!shiny && !swap && cfg.NORMAL_BAND) {
                const normal = stream('nband:' + key);
                if (preferHeld) {
                    const matching = held.filter(n => distance(score(n),score(offered)) <= Math.log(cfg.NORMAL_BAND));
                    if (matching.length) ask = pick(normal, matching);
                } else ask = balanced(group, offered, normal) ?? ask;
            }
            if (shiny) {
                any = !swap && stream('any:' + tag)() < (cfg.ANY_SHARE || 0);
                const acc = stream('sacc:' + tag), boost = mood(at * minute);
                const allowed = swap ? variants.filter(n => n !== offered && group.tradable.includes(n)) :
                    group.tradable.filter(n => base(n) !== initial);
                if (acc() < group.chance * boost && (any || allowed.length)) {
                    if (!any) ask = expanded ? selectOffer(allowed, 'own:' + key) : pick(acc, allowed);
                } else if (!swap && !wish && group.both.length > 1 &&
                    acc() < (cfg.SHINY_DUP || 0) * boost && (any || allowed.length)) {
                    if (!any) ask = expanded ? selectOffer(allowed, 'own:' + key) : pick(acc, allowed);
                    duplicate = true;
                } else {
                    unavailable = true;
                    any = false;
                    const unseen = swap && variants.filter(n => n !== offered && !state.known(n));
                    if (unseen.length) ask = pick(acc, unseen);
                    else {
                        if (group.lack) for (let n = 0; n < 6 && (!n || base(ask) === initial); n++) {
                            ask = null;
                            if (expanded) for (let attempt = 0; attempt < 40 && ask == null; attempt++) {
                                const candidate = group.shinyPool.draw(acc);
                                if (!state.known(candidate)) ask = candidate;
                            }
                            ask ??= group.lack.draw(acc);
                        }
                        if (base(ask) === initial) return;
                    }
                }
                if (!swap && !wish) {
                    mystery = !any && !duplicate && stream('myst:' + tag)() < (cfg.MYSTERY_SHARE || 0);
                    if (!mystery && !unavailable && !duplicate && group.standard && !game.normalCaught(offered)) {
                        const draw = stream('lack:' + key);
                        let alternate = group.standard.draw(draw);
                        for (let pass = 0; pass < 6 && alternate === base(ask); pass++) alternate = group.standard.draw(draw);
                        const other = (state.options.get(alternate) || []).filter(n =>
                            game.tierIndex(n) === level && game.normalCaught(n));
                        if (other.length) alternate = pick(draw,other);
                        if (any || base(alternate) !== base(ask)) offered = alternate;
                    }
                    const redirect = !unavailable && !duplicate && (mystery || !state.known(base(offered))) &&
                        (extra || stream('new:' + key)() >= group.retain);
                    if (redirect) { duplicate = true; mystery = false; }
                    if (duplicate) {
                        const both = group.both.filter(n => base(n) !== base(ask) && base(n) !== initial);
                        if (both.length) offered = expanded ? selectOffer(both, 'lack:' + key) : pick(stream('lack:' + key), both);
                        else if (redirect) return;
                    }
                }
                if (cfg.SHINY_BAND && !unavailable && !swap && !mystery) {
                    const latest = isLast(offered), price = shinyScore(offered);
                    const choices = group.tradable.filter(n => base(n) !== base(offered));
                    const metric = n => distance(price, shinyScore(n));
                    if (any) {
                        min = price / cfg.SHINY_BAND;
                        if (!latest) min = choices.length ? Math.min(min, Math.max(...choices.map(shinyScore))) : 0;
                    } else if (choices.length) {
                        const close = choices.filter(n => metric(n) <= Math.log(cfg.SHINY_BAND));
                        const roll = stream('band:' + key);
                        if (close.length) ask = expanded ? selectOffer(close, 'band:' + key) : pick(roll, close);
                        else if (!latest) ask = nearest(choices, metric);
                        else {
                            const recent = group.missing.filter(n => isLast(n) && n !== base(offered));
                            if (!recent.length) return;
                            ask = expanded ? selectOffer(recent, 'band:' + key) : pick(roll, recent);
                        }
                    }
                }
            }
            const row = listing(state.start + at + '-' + index, key + ':' + offered, offered, any ? 0 : ask,
                shiny, lv, begin, begin + length * minute);
            if (any) {
                row.have = [offered, base(offered)];
                if (min) row.min = min;
            }
            if (mystery) { row.rep = offered; row.tier = level; row.give_id = 0; }
            return row;
        }
        function daily(state, now, left) {
            const period = cfg.SHINY_DAILY;
            if (!period || day().got) return;
            const pool = trainer + ':' + state.view;
            const start = slot => (slot * period + Math.floor(positive('sure:' + pool + ':' + slot) * period / 2)) * minute;
            let slot = Math.floor(now / minute / period);
            if (start(slot) > now) slot--;
            const open = state.groups.filter(g => g.tradable.length && left(g.tradable[0]) > 0);
            const cacheKey = slot + ':' + open.map(g => g.level).join(',');
            if (state.daily.has(cacheKey)) return state.daily.get(cacheKey);
            const key = pool + ':' + slot;
            const race = (ids, tag, rate = () => 1) =>
                nearest(ids, n => -Math.log(positive(tag + ':' + key + ':' + n)) / rate(n));
            const good = [], fallback = [];
            for (const group of open) for (const id of group.missing) {
                if (!expanded && !game.normalCaught(id)) continue;
                const metric = n => distance(shinyScore(id),shinyScore(n));
                const all = group.tradable.filter(n => base(n) !== id);
                const asks = all.filter(n => metric(n) <= Math.log(cfg.SHINY_BAND || 1.8));
                if (asks.length) good.push({id, asks, level:group.level});
                else if (all.length && !isLast(id))
                    fallback.push({id, asks:[nearest(all, metric)], level:group.level});
            }
            const available = good.length ? good : fallback;
            let row;
            if (available.length) {
                const id = race(available.map(r => r.id),'sgive',state.rate);
                const offer = available.find(r => r.id === id), ask = race(offer.asks,'sask');
                const variants = (state.options.get(id) || []).filter(n =>
                    game.tierIndex(n) === offer.level && (expanded || game.normalCaught(n)));
                const give = variants.length ? race(variants, 'sform') : id;
                const lv = 10 + Math.floor(positive('slv:' + key) * 50);
                row = listing(state.start + 's' + slot + '-' + give + '-' + ask,
                    'sure:' + slot + ':' + give, give, ask, true, lv, start(slot), start(slot + 1));
            }
            state.daily.set(cacheKey, row);
            return row;
        }
        let state;
        return function board({regs,ok,view='all',mine=[],mineShiny=[],wish,now=Date.now(),left,since=-Infinity}) {
            setTime(now);
            const signature = [trainer,view,regs,mine,mineShiny].join('|');
            if (!state || state.signature !== signature) {
                state = initialize({regs,ok,mine,mineShiny,view});
                state.view = view;
                state.signature = signature;
            }
            const current = Math.floor(now / minute), result = [];
            if (!state.ids.size) return result;
            const targets = (wish || []).filter(w => state.ids.has(w.id) ||
                state.options.get(base(w.id))?.includes(w.id));
            const multiplier = api.shinyLast?.();
            if (multiplier == null || multiplier !== state.multiplier) {
                for (const group of state.groups) group.lack = group.missing.length && weights(group.missing, shinyScore);
                state.multiplier = multiplier;
            }
            // Forecast windows only consume offers created since the previous one.
            const first = Math.max(current - cfg.LIFE_MAX, Math.floor(since / minute));
            for (const at of state.batches.keys()) if (at < first) state.batches.delete(at);
            for (let at = first; at <= current; at++) {
                let batch = state.batches.get(at);
                if (!batch && at < current - 5) continue;
                const frame = atMinute(state, at);
                if (!batch) {
                    const rng = stream('world:' + at + ':' + trainer);
                    const count = Math.floor(state.perMinute) + Number(rng() < state.perMinute % 1);
                    const rows = [];
                    for (let i = 0; i < count; i++) {
                        const row = create(frame, at, i, state.supply.draw(rng), rng);
                        if (row) rows.push(row);
                    }
                    if (expanded && cfg.SHINY_MORE) {
                        const extra = stream('more:' + at + ':' + trainer);
                        const expected = state.perMinute * (cfg.BOARD_SHINY || 0) * cfg.SHINY_MORE;
                        const n = Math.floor(expected) + Number(extra() < expected % 1);
                        for (let i=0; i<n; i++) {
                            const row = create(frame, at, 'x' + i, state.supply.draw(extra), extra, null, true);
                            if (row) rows.push(row);
                        }
                    }
                    batch = {rows, wishes:new Map()};
                    state.batches.set(at,batch);
                }
                const show = row => {
                    if (row && row.from >= since && row.from <= now && Date.parse(row.expires_at) > now) result.push(row);
                };
                for (const row of batch.rows) show(row);
                for (const target of targets) {
                    const id = String(target.id) + (target.shiny ? 's' : '');
                    if (!batch.wishes.has(id)) {
                        const rng = stream('wish:' + at + '|' + id + ':' + trainer);
                        const chance = (cfg.WISH_RATE || 0) * (target.shiny ? cfg.BOARD_SHINY ?? 1 : 1);
                        batch.wishes.set(id, rng() < chance ? create(frame, at, 'w' + id, target.id, rng, target) : null);
                    }
                    show(batch.wishes.get(id));
                }
            }
            const special = daily(state, now, left ?? (id => caps()[tier(id)] - day().ns[tier(id)]));
            if (special && special.from >= since) result.push(special);
            return result;
        };
    }

    // Preview outgoing world listings by updating only worldTradeReport's private offer copy.
    function localExchangeSettlement(api) {
        const {game, story, forms} = api;
        const minute = 60000;
        // Outbound offers have separate deterministic draws from market listings.
        function listingSeed(key) {
            let value = 0x811c9dc5;
            for (const ch of key) value = Math.imul(0x01000193, value ^ ch.charCodeAt(0));
            return value >>> 0;
        }
        function tickRoll(key, index) {
            const bits = listingSeed(key + ':' + index);
            const mixed = Math.imul(0x85ebca6b, bits ^ (bits >>> 15));
            return ((mixed ^ (mixed >>> 13)) >>> 0) / 4294967296;
        }
        function scan(offer, through) {
            const {at, tx, tp, tf, tr, ta, tt, t0, sure} = offer;
            const latest = offer.expires - 5 * minute;
            const peak = tt ? at + tt * minute : Infinity;
            const guaranteed = Math.min(peak, latest);
            let tick = at;
            for (let index = 0; index < 1000; index++) {
                const delay = index === 0 && t0 ? t0 : tx;
                tick += delay * minute / (api.speed(tick) || 1);
                if (sure && tick > guaranteed) return guaranteed;
                if (tick > latest) {
                    if (through >= latest) offer.no = true;
                    break;
                }
                if (tick > through) break;
                const rate = Math.max(tp, (tf ?? tp) * Math.pow(tr ?? 0, index));
                if (tickRoll(offer.id, index) < rate * (tick > peak ? ta ?? 1 : 1)) return tick;
            }
            return null;
        }
        const mystery = api.config.SHINY_MYST;
        function poolFor(offer) {
            const family = new Set();
            const nursery = (game.S.pension?.mons || []).map(row => row?.mon);
            const own = [offer.mon, ...game.S.mons, ...nursery, ...game.underMons()];
            const base = id => forms?.baseOf?.(id) ?? id;
            for (const mon of own) {
                if (!mon?.shiny) continue;
                for (const root of new Set([mon.id, base(mon.id)])) {
                    family.add(root);
                    let node = root;
                    while (game.PREVO[node]?.from != null) {
                        node = game.PREVO[node].from;
                        family.add(node);
                    }
                    node = root;
                    for (;;) {
                        const children = game.familyKids(node);
                        if (children.length !== 1) break;
                        node = children[0];
                        family.add(node);
                    }
                }
            }
            const unavailable = species => family.has(species) || (!mystery && !game.normalCaught(species));
            const ownedTier = game.tierIndex(offer.mon.id);
            const regions = new Set(story.REGIONS.filter(r => r.open && r.dex).map(r => game.regionOfDex(r.dex[0])));
            const valid = [], preferred = [];
            for (const key of Object.keys(game.DEX)) {
                const species = Number(key);
                const entry = game.DEX[species];
                if (species >= 10000 || species === offer.mon.id || base(species) !== species ||
                    entry.legendary || entry.mythical || entry.unique || entry.mega ||
                    game.tierIndex(species) !== ownedTier || !regions.has(game.regionOfDex(species)) ||
                    !game.questTrade(species, true)) continue;
                valid.push(species);
                if (!unavailable(species)) preferred.push(species);
            }
            return {unavailable, ids: preferred.length ? preferred : valid};
        }
        function pick(offer, ids, band, key, force) {
            const [lo, hi] = mystery.BANDS[band];
            const candidates = [];
            let best, min = Infinity;
            for (const id of ids) {
                const ratio = 1 / api.relativeValue(offer.mon, id);
                if (ratio >= lo && ratio <= hi) candidates.push(id);
                if (force && ratio < min) { best = id; min = ratio; }
            }
            if (!candidates.length) return best;
            const roll = api.random(api.hash(offer.id + ':' + key))();
            return candidates[Math.floor(roll * candidates.length)];
        }
        function mystTick(offer, through, pool) {
            if (!offer.at || offer.no != null || offer.ready) return;
            const last = offer.expires - 5 * minute;
            const third = (offer.expires - offer.at) / 3;
            const band = t => Math.min(2, Math.floor((t - offer.at) / third));
            const choose = (t, b, key, force) => {
                const id = pick(offer, pool().ids, b, key, force);
                if (!id) return false;
                Object.assign(offer, {ready: Math.round(t), anyId: id, mb: b, no: false});
                return true;
            };
            let t = offer.mt || offer.at;
            for (let i = offer.mk || 0; i < 1000; i++) {
                const draw = api.random(api.hash(offer.id + ':' + i));
                const roll = draw();
                const wait = i ? mystery.EVERY[band(t)] :
                    mystery.FIRST[0] + (mystery.FIRST[1] - mystery.FIRST[0]) * draw();
                t += wait * minute / (api.speed(t) || 1);
                if (t > last) {
                    if (through >= last && !(offer.sure && choose(last, 2, 'end', true))) offer.no = true;
                    return;
                }
                if (t > through) return;
                if (roll < mystery.P[0] + mystery.P[1] * (offer.pop || 0) && choose(t, band(t), i + ':pick')) return;
                offer.mk = i + 1;
                offer.mt = t;
            }
        }
        if (mystery) api.mystTick = mystTick;
        return function settle(offer, expires) {
            let cached;
            const pool = () => cached ??= poolFor(offer);
            if (mystery && offer.myst) mystTick(offer, expires, pool);
            else if (offer.no == null && !offer.ready && offer.tx && offer.at) {
                const hit = scan(offer, expires);
                if (hit != null) {
                    offer.ready = Math.round(hit);
                    offer.no = false;
                }
            }
            if (!offer.ready || expires < offer.ready) return;
            if (offer.ask != null && offer.no == null) {
                const chance = Math.min(0.95, offer.ask * api.mood(offer.ready));
                offer.no = offer.roll >= chance;
            }
            if (!offer.no && offer.want === 0 && offer.anyId && pool().unavailable(offer.anyId)) {
                const {ids} = pool();
                const choice = mystery && offer.myst && pick(offer, ids, offer.mb || 0, 'again');
                offer.anyId = choice || ids[listingSeed(offer.id + ':again') % ids.length] || offer.anyId;
            }
        };
    }

    function worldTradeWorkerSource(source, native) {
        const section = (start, end, after = 0) => {
            const i = source.indexOf(start, after);
            const j = source.indexOf(end, i + start.length);
            if (i < 0 || j < 0) throw Error('找不到世界交换规则，请更新插件。');
            return source.slice(i, j);
        };
        // roadLastUid uses the active mode's real team, including borrowed allies.
        const scope = native.scope ?? 'a';
        const raids = section(scope + '.RAID_SWAPS=', ',' + scope + '.WorldBoss=function');
        const towers = section(scope + '.Tower=function', ',' + scope + '.BlocBoss=function');
        const loans = source.includes(scope + '.FriendLend=function')
            ? section(scope + '.FriendLend=function', ',function(){const ') : '';
        const boardSource = section(scope + '.WORLD_POP={', ',' + scope + '.MarketFx=function');
        // Recent-region shiny scores age daily. Build existing offers at snapshot time,
        // then advance the board's private clock and score cache for each forecast window.
        const tradeSymbols = {
            15: {roll: 'Pe', outs: 'J', region: 'de', any: 'ea', owned: 'ta'},
            16: {roll: 'Oe', outs: 'Z', region: 'ue', any: 'Qt', owned: 'ta'},
            17: {roll: 'Pe', outs: 'Z', region: 'de', any: 'ta', owned: 'aa'},
        }[native.tradeLayout];
        const mystery = [18, 19, 20, 21, 22, 23, 24, 25].includes(native.tradeLayout);
        const board = tradeSymbols || mystery ? `{
            let at = data.now;
            const ${native.tradeLayout === 25 ? 'zn' : native.tradeLayout === 23 ? 'Dn' : native.tradeLayout === 21 ? 'In' : [19, 20, 22, 24].includes(native.tradeLayout) ? 'Ln' : 'qn'} = {now: () => at};
            class Date extends globalThis.Date {
                constructor(...args) { super(...(args.length ? args : [at])); }
                static now() { return at; }
            }
            ${boardSource};
            const draw = t.WorldTrade.board;
            t.WorldTrade.board = options => {
                at = Math.max(data.now, options.now);
                return draw(options);
            };
        }` : boardSource;
        const post = source.indexOf('.WORLD_TRADE?.ON&&' + (['Rs', 'Es', 'Os'].includes(scope) ? 't' : scope) + '.WorldTrade');
        if (post < 0) throw Error('找不到交换结算规则。');
        const [clock, trade, resolve, roll, settle] = native.tradeLayout === 25 ? [
            'zn', 'We', 'settleWorld',
            section('he=()=>t.Clock?.steady?.()', ',B=()=>!!xt.WORLD_TRADE', post) + ',' +
                section('vt=c=>{let ie=2166136261;', 'const nt=()=>Array.isArray(A.S.worldOuts)', post),
            [
                section('const Nn=(c,ie=he())=>{ne(c,ie)', 'async function xo(', post),
                'const A=t.Game,oa=0,' + section('s=c=>A.regionOfDex(c)', ',ht=c=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('pe=()=>A.pension().mons.map(c=>c.mon)', ',ue=c=>pe().includes(c)', post) + ';',
                section('function sa(c){const ie=new Set([...A.S.mons', 'const Ia=()=>`pokecatch-trades-sp-', post),
                section('const Pa=new Map;function ha(c)', 'function en(c,ie)', post),
                'function settleWorld(c,ie){' + section('Nn(c,ie),c.want===oa&&c.anyId', 'const at=c.want===oa?c.anyId:c.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 23 ? [
            'Dn', 'Xe', 'settleWorld',
            section('he=()=>t.Clock?.steady?.()', ',U=()=>!!bt.WORLD_TRADE', post) + ',' +
                section('yt=o=>{let q=2166136261;', 'const nt=()=>Array.isArray(A.S.worldOuts)', post),
            [
                section('const ho=(o,q=he())=>{se(o,q)', 'async function Eo(', post),
                'const A=t.Game,sa=0,' + section('n=o=>A.regionOfDex(o)', ',Mt=o=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('ue=()=>A.pension().mons.map(o=>o.mon)', ',pe=o=>ue().includes(o)', post) + ';',
                section('function Kt(o){const q=new Set([...A.S.mons', 'const La=()=>`pokecatch-trades-sp-', post),
                section('const Qa=new Map;function Ba(o)', 'function vn(o,q)', post),
                'function settleWorld(o,q){' + section('ho(o,q),o.want===sa&&o.anyId', 'const xe=o.want===sa?o.anyId:o.want', post) + '}',
            ].join('\n'),
        ] : [22, 24].includes(native.tradeLayout) ? [
            'Ln', 'Xe', 'settleWorld',
            section('ge=()=>t.Clock?.steady?.()', ',U=()=>!!bt.WORLD_TRADE', post) + ',' +
                section('kt=o=>{let q=2166136261;', 'const ot=()=>Array.isArray(A.S.worldOuts)', post),
            [
                section('const ho=(o,q=ge())=>{se(o,q)', 'async function Eo(', post),
                'const A=t.Game,sa=0,' + section('n=o=>A.regionOfDex(o)', ',Mt=o=>!!t.CONFIG.SOLO', post) + ';',
                native.tradeLayout === 24
                    ? 'const ' + section('ue=()=>A.pension().mons.map(o=>o.mon)', ',pe=o=>ue().includes(o)', post) + ';'
                    : 'const ' + section('pe=()=>A.pension().mons.map(o=>o.mon)', ',ue=o=>pe().includes(o)', post) + ';',
                section(native.tradeLayout === 24 ? 'function Zt(o){const q=new Set([...A.S.mons' : 'function Kt(o){const q=new Set([...A.S.mons', 'const La=()=>`pokecatch-trades-sp-', post),
                section('const Qa=new Map;function Ba(o)', 'function vn(o,q)', post),
                'function settleWorld(o,q){' + section('ho(o,q),o.want===sa&&o.anyId', 'const xe=o.want===sa?o.anyId:o.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 21 ? [
            'In', 'zt', 'settleWorld',
            section('fe=()=>t.Clock?.steady?.()', ',G=()=>!!dt.WORLD_TRADE', post) + ',' +
                section('ht=n=>{let O=2166136261;', 'const tt=()=>Array.isArray($.S.worldOuts)', post),
            [
                section('const Os=(n,O=fe())=>{ee(n,O)', 'async function fn(', post),
                'const $=t.Game,xa=0,' + section('r=n=>$.regionOfDex(n)', ',jt=n=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('Q=()=>$.pension().mons.map(n=>n.mon)', ',He=n=>Q().includes(n)', post) + ';',
                section('function Qt(n){const O=new Set([...$.S.mons', 'const Ra=()=>`pokecatch-trades-sp-', post),
                section('const Ot=new Map;function Ke(n)', 'function ba(n,O)', post),
                'function settleWorld(n,O){' + section('Os(n,O),n.want===xa&&n.anyId', 'const ie=n.want===xa?n.anyId:n.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 20 ? [
            'Ln', 'jt', 'settleWorld',
            section('Ee=s=>{let x=2166136261;', 'const te=()=>Array.isArray(R.S.worldOuts)', post),
            [
                section('const os=(s,x=Date.now())=>{ft(s,x)', 'async function Ps(', post),
                'const R=t.Game,Xt=0,' + section('J=s=>R.regionOfDex(s)', ',At=s=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('F=()=>R.pension().mons.map(s=>s.mon)', ',pe=s=>F().includes(s)', post) + ';',
                section('function pt(s){const x=new Set([...R.S.mons', 'const Qt=()=>`pokecatch-trades-sp-', post),
                section('const xe=new Map;function Ct(s)', 'function La(s,x)', post),
                'function settleWorld(s,x){' + section('os(s,x),s.want===Xt&&s.anyId', 'const Z=s.want===Xt?s.anyId:s.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 19 ? [
            'Ln', 'Gt', 'settleWorld',
            section('$e=a=>{let i=2166136261;', 'const te=()=>Array.isArray(E.S.worldOuts)', post),
            [
                section('const ns=(a,i=Date.now())=>{ft(a,i)', 'async function Os(', post),
                'const E=t.Game,Vt=0,' + section('K=a=>E.regionOfDex(a)', ',At=a=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('q=()=>E.pension().mons.map(a=>a.mon)', ',ce=a=>q().includes(a)', post) + ';',
                section('function pt(a){const i=new Set([...E.S.mons', 'const Jt=()=>`pokecatch-trades-sp-', post),
                section('const Me=new Map;function Pt(a)', 'function Ca(a,i)', post),
                'function settleWorld(a,i){' + section('ns(a,i),a.want===Vt&&a.anyId', 'const L=a.want===Vt?a.anyId:a.want', post) + '}',
            ].join('\n'),
        ] : mystery ? [
            'qn', 'jt', 'settleWorld',
            section('Ee=a=>{let i=2166136261;', 'const J=()=>Array.isArray(E.S.worldOuts)', post),
            [
                section('const ns=(a,i=Date.now())=>{pt(a,i)', 'async function xs(', post),
                'const E=t.Game,Yt=0,' + section('Z=a=>E.regionOfDex(a)', ',At=a=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('q=()=>E.pension().mons.map(a=>a.mon)', ',le=a=>q().includes(a)', post) + ';',
                section('function ut(a){const i=new Set([...E.S.mons', 'const Jt=()=>`pokecatch-trades-sp-', post),
                section('const Me=new Map;function Ot(a)', 'function Pa(a,i)', post),
                'function settleWorld(a,i){' + section('ns(a,i),a.want===Yt&&a.anyId', 'const L=a.want===Yt?a.anyId:a.want', post) + '}',
            ].join('\n'),
        ] : tradeSymbols ? [
            'qn', 'zt', 'settleWorld',
            section(tradeSymbols.roll + '=d=>{let Le=2166136261;',
                'const ' + tradeSymbols.outs + '=()=>Array.isArray(S.S.worldOuts)', post),
            [
                section('const Pa=(d,Le=Date.now())=>{lt(d,Le)', 'async function Aa(', post),
                'const S=t.Game,' + tradeSymbols.any + '=0,' +
                    section(tradeSymbols.region + '=d=>S.regionOfDex(d)', ',Dt=d=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('W=()=>S.pension().mons.map(d=>d.mon)', ',ye=d=>W().includes(d)', post) + ';',
                section('function ' + tradeSymbols.owned + '(d){const Le=new Set([...S.S.mons', 'const Ca=()=>`pokecatch-trades-sp-', post),
                section('function Ct(d,Le){const Ut=new Set(' + tradeSymbols.owned + '(d))', 'function We(d,Le)', post),
                'function settleWorld(d,Le){' + section('Pa(d,Le),d.want===' + tradeSymbols.any + '&&d.anyId',
                    'const Ut=d.want===' + tradeSymbols.any + '?d.anyId:d.want', post) + '}',
            ].join('\n'),
        ] : (native.tradeLayout === 13 || native.tradeLayout === 14) ? [
            '_n', 'zt', 'settleWorld',
            section(native.tradeLayout === 14 ? 'Re=d=>{let Ae=2166136261;' : 'Ee=d=>{let Ae=2166136261;', 'const Z=()=>Array.isArray(x.S.worldOuts)', post),
            [
                section(native.tradeLayout === 14 ? 'const Ea=(d,Ae=Date.now())=>{ft(d,Ae)' : 'const Ea=(d,Ae=Date.now())=>{mt(d,Ae)', 'async function Ca(', post),
                'const x=t.Game,ta=0,' + section('pe=d=>x.regionOfDex(d)', ',qt=d=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('K=()=>x.pension().mons.map(d=>d.mon)', native.tradeLayout === 14 ? ',Ee=d=>K().includes(d)' : ',Pe=d=>K().includes(d)', post) + ';',
                section('function ea(d){const Ae=new Set([...x.S.mons', 'const Ta=()=>`pokecatch-trades-sp-', post),
                section('function At(d,Ae){const Xt=new Set(ea(d))', 'function We(d,Ae)', post),
                'function settleWorld(d,Ae){' + section('Ea(d,Ae),d.want===ta&&d.anyId', 'const Xt=d.want===ta?d.anyId:d.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 12 ? [
            'Fn', 'zt', 'settleWorld',
            section('Ee=d=>{let Te=2166136261;', 'const Q=()=>Array.isArray(x.S.worldOuts)', post),
            [
                section('const Ea=(d,Te=Date.now())=>{ft(d,Te)', 'async function Aa(', post),
                'const x=t.Game,ta=0,' + section('ue=d=>x.regionOfDex(d)', ',qt=d=>!!t.CONFIG.SOLO', post) + ';',
                'const ' + section('K=()=>x.pension().mons.map(d=>d.mon)', ',Pe=d=>K().includes(d)', post) + ';',
                section('function ea(d){const Te=new Set([...x.S.mons', 'const Ta=()=>`pokecatch-trades-sp-', post),
                section('function Pt(d,Te){const Xt=new Set(ea(d))', 'function Ke(d,Te)', post),
                'function settleWorld(d,Te){' + section('Ea(d,Te),d.want===ta&&d.anyId', 'const Xt=d.want===ta?d.anyId:d.want', post) + '}',
            ].join('\n'),
        ] : (native.tradeLayout === 10 || native.tradeLayout === 11) ? [
            'jn', native.tradeLayout === 11 ? 'Re' : 'qe', 'settleWorld',
            section('se=c=>{let ie=2166136261;', 'const da=()=>Array.isArray(E.S.worldOuts)', post),
            [
                section('const Gt=(c,ie=Date.now())=>{Xe(c,ie)', 'async function Xt(', post),
                'const E=a.Game,ya=0,' + section('R=c=>E.regionOfDex(c)', native.tradeLayout === 11 ? ',be=c=>!!a.CONFIG.SOLO' : ',Pe=c=>!!a.CONFIG.SOLO', post) + ';',
                'const ' + section('$e=()=>E.pension().mons.map(c=>c.mon)', ',J=c=>$e().includes(c)', post) + ';',
                section('function je(c){const ie=new Set([...E.S.mons', 'const ba=()=>`pokecatch-trades-sp-', post),
                section('function qa(c,ie){const s=new Set(je(c))', 'function fa(c,ie)', post),
                'function settleWorld(c,ie){' + section('Gt(c,ie),c.want===ya&&c.anyId', 'const s=c.want===ya?c.anyId:c.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 9 ? [
            'jn', 'Re', 'settleWorld',
            section('ie=c=>{let me=2166136261;', 'const ca=()=>Array.isArray($.S.worldOuts)', post),
            [
                section('const Bt=(c,me=Date.now())=>{Ye(c,me)', 'async function Xt(', post),
                'const $=a.Game,qa=0,' + section('F=c=>$.regionOfDex(c)', ',je=c=>!!a.CONFIG.SOLO', post) + ';',
                'const ' + section('Ee=()=>$.pension().mons.map(c=>c.mon)', ',Q=c=>Ee().includes(c)', post) + ';',
                section('function oa(c){const me=new Set([...$.S.mons', 'const Ta=()=>`pokecatch-trades-sp-', post),
                section('function Ca(c,me){const s=new Set(oa(c))', 'function ga(c,me)', post),
                'function settleWorld(c,me){' + section('Bt(c,me),c.want===qa&&c.anyId', 'const s=c.want===qa?c.anyId:c.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 8 ? [
            'jn', '$e', 'settleWorld',
            section('re=c=>{let de=2166136261;', 'const ca=()=>Array.isArray($.S.worldOuts)', post),
            [
                section('const jt=(c,de=Date.now())=>{Ye(c,de)', 'async function Zt(', post),
                'const $=a.Game,qa=0,' + section('q=c=>$.regionOfDex(c)', ',je=c=>!!a.CONFIG.SOLO', post) + ';',
                'const ' + section('Me=()=>$.pension().mons.map(c=>c.mon)', ',Q=c=>Me().includes(c)', post) + ';',
                section('function oa(c){const de=new Set([...$.S.mons', 'const $a=()=>`pokecatch-trades-sp-', post),
                section('function Ea(c,de){const s=new Set(oa(c))', 'function ga(c,de)', post),
                'function settleWorld(c,de){' + section('jt(c,de),c.want===qa&&c.anyId', 'const s=c.want===qa?c.anyId:c.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 7 ? [
            'Nn', '$e', 'settleWorld',
            section('re=c=>{let me=2166136261;', 'const ca=()=>Array.isArray(R.S.worldOuts)', post),
            [
                section('const Bt=(c,me=Date.now())=>{Ve(c,me)', 'async function Kt(', post),
                'const R=a.Game,qa=0,' + section('U=c=>R.regionOfDex(c)', ',Be=c=>!!a.CONFIG.SOLO', post) + ';',
                'const ' + section('xe=()=>R.pension().mons.map(c=>c.mon)', ',Q=c=>xe().includes(c)', post) + ';',
                section('function na(c){const me=new Set([...R.S.mons', 'const Ta=()=>`pokecatch-trades-sp-', post),
                section('function Ea(c,me){const s=new Set(na(c))', 'function fa(c,me)', post),
                'function settleWorld(c,me){' + section('Bt(c,me),c.want===qa&&c.anyId', 'const s=c.want===qa?c.anyId:c.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 6 ? [
            'jn', '$e', 'settleWorld',
            section('re=c=>{let fe=2166136261;', 'const ua=()=>Array.isArray($.S.worldOuts)', post),
            // Recheck a mystery target against the current collection at settlement.
            [
                section('const zt=(c,fe=Date.now())=>{Ye(c,fe)', 'async function Wt(', post),
                'const $=a.Game,Ra=0,' + section('U=c=>$.regionOfDex(c)', ',De=c=>!!a.CONFIG.SOLO', post) + ';',
                'const ' + section('Me=()=>$.pension().mons.map(c=>c.mon)', ',ee=c=>Me().includes(c)', post) + ';',
                section('function ra(c){const fe=new Set([...$.S.mons', 'const qa=()=>`pokecatch-trades-sp-', post),
                section('function Ea(c,fe){const s=new Set(ra(c))', 'function fa(c,fe)', post),
                'function settleWorld(c,fe){' + section('zt(c,fe),c.want===Ra&&c.anyId', 'const s=c.want===Ra?c.anyId:c.want', post) + '}',
            ].join('\n'),
        ] : native.tradeLayout === 5 ? [
            'An', 'Ce', 'Nt',
            section('re=c=>{let be=2166136261;', 'const pa=()=>Array.isArray(E.S.worldOuts)', post),
            section('const Nt=(c,be=Date.now())=>{Xe(c,be)', 'async function Wt(', post),
        ] : native.tradeLayout === 4 ? [
            'An', 'Ce', 'Nt',
            section('re=c=>{let ve=2166136261;', 'const pa=()=>Array.isArray($.S.worldOuts)', post),
            section('const Nt=(c,ve=Date.now())=>{He(c,ve)', 'async function Wt(', post),
        ] : native.tradeLayout === 3 ? [
            'Ln', 'Ee', 'Ut',
            section('ie=c=>{let ve=2166136261;', 'const ha=()=>Array.isArray(C.S.worldOuts)', post),
            section('const Ut=(c,ve=Date.now())=>{He(c,ve)', 'async function Jt(', post),
        ] : native.tradeLayout === 2 ? [
            'In', 'Ce', 'Yt',
            section('ie=c=>{let ye=2166136261;', 'const fa=()=>Array.isArray($.S.worldOuts)', post),
            section('const Yt=(c,ye=Date.now())=>{Xe(c,ye)', 'async function is(', post),
        ] : [
            'Nn', 'Le', 'qa',
            section('le=t=>{let n=2166136261;', 'const ia=()=>Array.isArray(P.S.worldOuts)', post),
            section('const qa=(t,n=Date.now())=>{ea(t,n)', 'async function Ka(', post),
        ];
        return `onmessage=({data})=>{try{
            const report=(${worldTradeReport})(function(${native.scope ?? 'a'},e,${native.timer},${native.interval},localStorage,document,location,Math){
                const ${clock}=performance;
                ${undergroundEngineSource(source)};
                ${raids};
                ${towers};
                ${loans};
                ${board};
                const ${trade}=()=>${scope}.WorldTrade,${roll}
                ${settle}
                return ${resolve};
            },data);
            postMessage({report});
        }catch(error){postMessage({error:error.message})}};`;
    }

    function worldTradeReport(engine, {raw, now, minutes, names, translations = {}}, pause) {
        const original = JSON.parse(raw);
        const id = original?.trainer?.id;
        if (!id || (original.fmt == null ? !Array.isArray(original.mons) :
            original.fmt !== 2 || !Array.isArray(original.mz?.m))) throw Error('请先进入游戏，等本机保存训练家资料后再试。');
        const runtime = {Clock: {now: () => now}, dispatchEvent() {}, addEventListener() {}};
        const storage = {getItem: key => key === 'gachamon-save-v1' ? raw : null, setItem() {}, removeItem() {}};
        const settle = engine(runtime, text => text, () => 0, () => 0, storage,
            {documentElement: {lang: 'fr'}, querySelector: () => null}, {hostname: ''}, Math);
        const {Game: game, WorldTrade: world, STORY, CONFIG, FORMS} = runtime;
        game.load();
        const save = game.S;
        if (!CONFIG.WORLD_TRADE?.ON || save.trainer?.id !== id) throw Error('世界交换未开放或本机存档无法读取。');
        const minute = 60000, hour = 60 * minute, end = now + minutes * minute;
        const date = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Paris'});
        const today = date.format(now);
        const caps = world.caps();
        const used = save.worldReset1912 && save.worldDay?.d === today ? save.worldDay.ns : [];
        const left = caps.map((cap, tier) => Math.max(0, cap - (used[tier] || 0)));
        const available = left.slice();
        const orders = [...(save.worldOuts || []), save.tradeOut].filter(t => t?.world && t.mon);
        const bases = {};
        for (const {id, base, form} of FORMS.LIST) {
            bases[id] = base;
            if (names[base] && !names[id]) names[id] = names[base] + '（' + (translations[form] || '#' + id) + '）';
        }
        const label = n => names[n] || game.DEX[n]?.name || '#' + n;
        const own = orders.map(t => {
            // Resolve a private copy through expiry, including the first tick and guaranteed acceptance.
            const offer = {...t};
            const shiny = !!t.mon.shiny;
            const tier = world.tier(t.mon.id);
            const reserved = shiny && (!t.day || t.day === today);
            if (reserved) available[tier]--;
            if (t.id && Number.isFinite(t.expires) && (game.DEX[t.want || t.anyId] || t.myst && world.mystTick)) {
                settle(offer, t.expires);
            }
            const target = offer.want || (offer.anyId && world.worldForm(offer.anyId, offer.id));
            const known = !!t.id && Number.isFinite(t.expires) && (!!game.DEX[target] || Boolean(t.myst && world.mystTick && offer.no));
            const accepted = known && !offer.no && !!offer.ready && offer.ready < t.expires;
            return {give: label(t.mon.id), get: target ? label(target) : '神秘异色', shiny, tier, reserved,
                known, accepted, at: accepted ? offer.ready : t.expires};
        }).sort((a, b) => a.at - b.at);
        let reset = Math.floor(now / hour) * hour;
        do { reset += hour; } while (date.format(reset) === today);
        const free = available.map(n => Math.max(0, n));
        const unlock = free.map(n => n ? 0 : reset);
        for (const row of own) {
            if (!row.reserved || !row.known || row.at >= reset) continue;
            const tier = row.tier;
            if (row.accepted && left[tier] > 0) {
                left[tier]--;
                continue;
            }
            // A returned offer releases its reservation without spending the daily quota.
            if (row.accepted) row.capped = true;
            if (++available[tier] === 1) unlock[tier] = Math.max(now, row.at);
        }
        const hours = Array.from({length: 25}, (_, i) => {
            const at = (Math.floor(now / hour) + i) * hour;
            return {at, level: world.moodLevel(at)};
        });
        const view = save.link?.side || 'all';
        const inView = n => !save.link || game.onSideWild(n, view);
        const regs = [...new Set(STORY.REGIONS.filter(r => r.open && r.dex).map(r => game.regionOfDex(r.dex[0])))];
        const excluded = n => game.DEX[n].legendary || game.DEX[n].mythical || game.DEX[n].unique || game.DEX[n].mega;
        const quest = n => CONFIG.SOLO && CONFIG.ONLINE_TRADE.QUEST.includes(n) &&
            !CONFIG.PENSION.ONE_ONLY?.includes(n) && save.dex[n]?.n !== 1;
        const ok = n => !excluded(n) && (game.questTrade(n, false) || quest(n)) && inView(n);
        const last = game.roadLastUid();
        const allowed = m => !save.link || game.groupOf(m.reg) === view && inView(m.id);
        const stock = save.mons.filter(m => allowed(m) && !game.tradeBlock(m, {last}));
        for (const {mon: m} of game.pension().mons) {
            if (!m.fav && !excluded(m.id) && game.questTrade(m.id, m.shiny) &&
                (!m.shiny || game.shinyTradeOk(m.id)) && allowed(m)) stock.push(m);
        }
        const byId = new Map();
        const pool = [[], [], []];
        const key = (n, shiny) => n * 2 + Number(!!shiny);
        for (const m of stock) {
            const k = key(m.id, m.shiny);
            if (byId.has(k)) continue;
            const fee = Math.round(game.tradeFee(m) / 2);
            const option = {id: m.id, fee, enough: game.walletMoney(game.groupOf(m.reg)) >= fee};
            byId.set(k, option);
            if (m.shiny) pool[world.tier(m.id)].push(option);
        }
        const shinyScore = world.shinyScore ?? world.score;
        const wish = save.tradeWish || [];
        const wishes = new Set(wish.map(w => key(w.id, w.shiny)));
        const taken = new Set((save.worldTaken || []).map(t => t.id));
        const options = {regs, view, ok, wish,
            mine: [...new Set(stock.map(m => m.id))],
            mineShiny: [...new Set(stock.filter(m => m.shiny).map(m => m.id))]};
        const mystery = Object.keys(game.DEX).map(Number).filter(n => n < 10000 && FORMS.baseOf(n) === n &&
            regs.includes(game.regionOfDex(n)) && !excluded(n) && game.questTrade(n, true) &&
            (!game.normalCaught || game.normalCaught(n)) && game.shinyTradeOk(n));
        const rows = [];
        const labels = {};
        function add(t) {
            const until = Date.parse(t.expires_at);
            if (until <= now || taken.has(t.id)) return;
            const get = t.give_id, give = t.want_id, shiny = !!t.give_shiny;
            const tier = world.tier(t.rep ?? get);
            const choices = give ? [byId.get(key(give, shiny))].filter(Boolean) :
                pool[tier].filter(m => !t.have.includes(m.id) && (!t.min || shinyScore(m.id) >= t.min));
            const offer = choices.find(m => m.enough) || choices[0];
            const at = shiny ? Math.max(t.from, unlock[tier]) : t.from;
            const reason = quest(get) ? '需完成任务' : shiny && get && game.normalCaught && !game.normalCaught(get) ? '需先捕获普通版' :
                !offer ? '没有符合条件的交换对象' :
                !get && !mystery.some(n => n !== give && game.tierIndex(n) === tier &&
                    (!save.link || game.groupOf(game.regionOfDex(n)) === game.groupOf(t.reg))) ? '没有可换入的神秘异色' :
                at >= until ? '今日该档次数已用完或已预留' : !offer.enough ? '金币不足' : '';
            const missing = !!get && !(shiny ? game.shinyGot(get) : save.dex[get]);
            const wanted = wishes.has(key(get, shiny)) || wishes.has(key(FORMS.baseOf(get), shiny));
            const send = give || offer?.id;
            if (get) labels[get] = label(get);
            if (send) labels[send] = label(send);
            rows.push({get, give, shiny, tier, from: t.from, until, at, reason, missing, wanted,
                send, count: choices.length, fee: offer?.fee, owner: t.owner_name});
        }
        // Warm up the six-minute synchronous board windows up to the snapshot.
        // From then on read every minute: offers may expire in as little as one minute.
        const since = (Math.floor(now / minute) - CONFIG.WORLD_TRADE.LIFE_MAX) * minute;
        let start = since;
        function advance() {
            const tick = pause && performance.now();
            while (start <= end) {
                const time = start <= now ? Math.min(now, start + 6 * minute - 1) : Math.min(end, start + minute - 1);
                for (const t of world.board({...options, now: time, since: start})) {
                    if (t.from >= start) add(t);
                }
                start = time + 1;
                if (pause && performance.now() - tick > 12) return pause(start).then(advance);
            }
            rows.sort((a,b) => a.from - b.from);
            return {now, end, free, caps, own, hours, rows, labels, bases, view, reset};
        }
        return advance();
    }

    // Share verified, immutable public data only. A cancelled panel must neither
    // cancel another reader nor receive updates from a later run.
    const forecastFiles = new Map();
    async function publicForecastSource(build, native, status, signal) {
        if (signal?.aborted) throw Error('已停止读取。');
        const key = build + ':' + native.hash;
        let job = forecastFiles.get(key);
        if (job?.source) return job.source;
        if (!job) {
            const controller = new AbortController();
            const listeners = new Set();
            job = {controller, listeners, message:'正在核对游戏程序…'};
            forecastFiles.set(key, job);
            const progress = {set textContent(value) {
                job.message = value;
                for (const reader of listeners) reader.status.textContent = value;
            }};
            job.promise = verifiedForecastBundle(build, native, progress, controller.signal).then(bytes => {
                if (controller.signal.aborted) throw Error('已停止读取。');
                job.source = new TextDecoder().decode(bytes);
                for (const [other, prior] of forecastFiles) {
                    if (prior !== job && prior.source) forecastFiles.delete(other);
                }
                return job.source;
            }).catch(error => {
                if (forecastFiles.get(key) === job) forecastFiles.delete(key);
                throw error;
            });
        }
        const reader = {status};
        job.listeners.add(reader);
        status.textContent = job.message;
        let cancel;
        try {
            if (!signal) return await job.promise;
            const stopped = new Promise((_, reject) => {
                cancel = () => reject(Error('已停止读取。'));
                signal.addEventListener('abort', cancel, {once:true});
            });
            return await Promise.race([job.promise, stopped]);
        } finally {
            signal?.removeEventListener('abort', cancel);
            job.listeners.delete(reader);
            if (!job.listeners.size && !job.source && forecastFiles.get(key) === job) {
                forecastFiles.delete(key);
                job.controller.abort();
            }
        }
    }

    // Names are optional. Never hold a simulation indefinitely for a translation.
    let latestForecastNames;
    async function publicForecastNames(url, signal) {
        if (signal?.aborted) return {};
        if (latestForecastNames?.url === url && latestForecastNames?.names) return latestForecastNames.names;
        const request = new AbortController();
        const stop = () => request.abort();
        signal?.addEventListener('abort', stop, {once:true});
        const timer = setTimeout(stop, 4000);
        try {
            const names = await undergroundTeamNames(url, request.signal);
            if (!request.signal.aborted && names?.[1]) latestForecastNames = {url, names};
            return names;
        } finally {
            clearTimeout(timer);
            signal?.removeEventListener('abort', stop);
        }
    }
    async function forecastAssets(build, native, status, signal) {
        const [bundle, names] = await Promise.all([
            publicForecastSource(build, native, status, signal), publicForecastNames(native.names, signal),
        ]);
        if (signal?.aborted) throw Error('已停止读取。');
        return {build, names, bundle};
    }

    // Only the verified public game file is cached. A new build must pass its own hash check.
    async function verifiedForecastBundle(build, native, status, signal) {
        if (!globalThis.crypto?.subtle) throw Error('浏览器无法校验游戏程序，请用 HTTPS 打开游戏。');
        const path = '/bundle/app.' + build + '.js';
        const key = new URL('/.pc-forecast/engine', location.origin).href;
        const cacheName = 'pc-forecast-engine-v1';
        const valid = async bytes => {
            const digest = await crypto.subtle.digest('SHA-256', bytes);
            return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') === native.hash;
        };
        const cached = async () => {
            try {
                const response = await caches.match(key, {cacheName});
                if (response) {
                    const bytes = await response.arrayBuffer();
                    if (await valid(bytes)) return bytes;
                }
            } catch { /* Private browsing may disable Cache Storage. */ }
        };
        const remember = async bytes => {
            try {
                const cache = await caches.open(cacheName);
                await cache.put(key, new Response(bytes));
            } catch { /* Storage is optional. */ }
        };
        let wait;
        const saved = await Promise.race([cached(), new Promise(resolve => { wait = setTimeout(resolve, 1500); })]);
        clearTimeout(wait);
        if (saved) return saved;

        // The game's loader can retry with ?r=… . Reuse that exact cache entry if it loaded.
        const scripts = Array.from(document.scripts).filter(s => APP_BUNDLE.exec(s.src)?.[1] === build);
        const local = new URL(path, location.origin);
        for (const script of scripts) {
            const src = new URL(script.src);
            if (src.origin === location.origin) local.search = src.search;
        }
        const attempts = [
            [local.href, '正在读取游戏程序…'],
            ['https://pokecatch-online.pages.dev' + path, '主站读取失败，正在从备用地址加载…'],
            [new URL(path, location.origin).href, '正在重新下载并校验游戏程序…'],
        ];
        const errors = [];
        for (const [index, [url, message]] of attempts.entries()) {
            if (signal?.aborted) throw Error('已停止模拟。');
            status.textContent = message;
            const controller = new AbortController();
            const stop = () => controller.abort();
            signal?.addEventListener('abort', stop, {once: true});
            const timer = setTimeout(() => controller.abort(), index === 1 ? 14000 : 9000);
            try {
                const response = await fetch(url, {
                    cache: index === 2 ? 'reload' : 'force-cache',
                    credentials: index === 1 ? 'omit' : 'same-origin',
                    referrerPolicy: 'no-referrer', signal: controller.signal,
                });
                if (!response.ok) {
                    errors.push('HTTP ' + response.status);
                    continue;
                }
                const bytes = await response.arrayBuffer();
                if (!await valid(bytes)) {
                    errors.push('版本校验不符');
                    continue;
                }
                void remember(bytes);
                return bytes;
            } catch {
                errors.push(controller.signal.aborted ? '超时' : '连接失败');
            } finally {
                signal?.removeEventListener('abort', stop);
                clearTimeout(timer);
            }
        }
        throw Error(`游戏程序 ${build} 加载失败（${errors.join('、')}）。请检查网络后重试。`);
    }

    function mountWorldTrade(view) {
        const select = (label, items) => {
            const input = element('select');
            input.setAttribute('aria-label', label);
            for (const [value, text] of items) {
                const option = element('option', text);
                option.value = value;
                input.append(option);
            }
            return input;
        };
        const toolbar = element('div', undefined, 'toolbar');
        const range = select('预测时长', [['60', '未来 1 小时'], ['180', '未来 3 小时'], ['360', '未来 6 小时']]);
        const scan = element('button', '读取并预测');
        scan.type = 'button';
        toolbar.append(scan, range);
        const status = element('p', '查看我的挂单、当前在架和即将出现的交换。只读本机存档，不会发起交换。', 'muted');
        status.setAttribute('role', 'status');
        const summary = element('div');
        const filters = element('div', undefined, 'toolbar');
        const type = select('交换类型', [['shiny', '异色'], ['normal', '普通'], ['all', '全部类型']]);
        const when = select('挂牌时间', [['future', '即将出现'], ['current', '当前在架'], ['all', '全部时段']]);
        const match = select('交换条件', [['can', '可交换'], ['new', '可换且图鉴缺少'], ['wish', '心愿单'], ['all', '全部条件']]);
        const search = element('input', undefined, 'trade-input');
        search.type = 'search';
        search.placeholder = '想换入的宝可梦名称或编号';
        search.setAttribute('aria-label', search.placeholder);
        filters.append(type, when, match, search);
        filters.hidden = true;
        const count = element('p', undefined, 'muted');
        const list = element('div');
        const more = element('button', '显示更多');
        more.type = 'button';
        more.hidden = true;
        view.append(toolbar, status, summary, filters, count, list, more);
        let report, reportOwner, loaded, matches = [], shown = 0;
        const tiers = ['常见', '少见', '稀有'];
        const moods = ['冷清', '平稳', '活跃', '火爆'];
        const pad = n => String(n).padStart(2, '0');
        const clock = (time, short = false) => {
            const d = new Date(time);
            const day = d.toDateString() === new Date(report.now).toDateString() ? '' : '次日 ';
            return day + pad(d.getHours()) + ':' + pad(d.getMinutes()) + (short ? '' : ':' + pad(d.getSeconds()));
        };

        function overview() {
            const {own, hours, free, caps, view: side} = report;
            const top = Math.max(...hours.slice(1).map(h => h.level));
            const next = hours.slice(1).find(h => h.level === top);
            const mood = element('details');
            mood.append(element('summary', `市场${moods[hours[0].level]} · 未来 24 小时最旺 ${clock(next.at, true)}（${moods[top]}）`));
            for (let i = 1; i < hours.length; i += 3) {
                mood.append(element('p', hours.slice(i, i + 3).map(h => clock(h.at, true) + ' ' + moods[h.level]).join('　'), 'muted'));
            }
            summary.append(mood, element('p', '今日异色可用 · ' + tiers.map((t, i) => t + ' ' + free[i] + '/' + caps[i]).join('　')));
            if (side !== 'all') summary.append(element('p', '按当前存档所在一侧预测。', 'muted'));
            summary.append(element('strong', own.length ? '我的交换' : '我的交换 · 挂单后可预测成交或退回时间'));
            for (const row of own) {
                const title = (row.shiny ? '异色 ' : '普通 ') + row.give + ' → ' + row.get;
                const result = !row.known ? '缺少结算信息' : clock(row.at) +
                    (row.capped ? ' 预计因次数不足退回' : row.accepted ? ' 预计成交' : ' 预计到期退回');
                summary.append(element('p', title + ' · ' + result, row.accepted && !row.capped ? '' : 'notice'));
            }
            summary.append(element('p', '异色次数已扣除当日挂单预留。以下各笔按同一份存档单独计算，成交、退回或修改心愿单后请重新预测。', 'muted'));
        }

        function page() {
            const name = n => report.labels[n] || '#' + n;
            const group = document.createDocumentFragment();
            for (const row of matches.slice(shown, shown + 20)) {
                const item = element('div', undefined, 'trade-entry');
                const kind = row.shiny ? '异色' : '普通';
                const get = row.get ? name(row.get) : '神秘异色';
                const give = row.give ? name(row.give) : row.send ? name(row.send) +
                    (row.count > 1 ? ' 等 ' + row.count + ' 种' : '') : '符合条件的同档异色';
                const head = element('p');
                head.append(element('b', kind + ' · ' + tiers[row.tier] + '　', row.shiny ? 'egg-shiny' : ''),
                    element('strong', '换入 ' + get), ' · 交出 ' + give);
                item.append(head, element('p', clock(row.from) + ' 上架 — ' + clock(row.until) + ' 下架'));
                const info = [row.wanted && '心愿单', row.missing && '图鉴缺少', row.fee != null && '手续费 ' +
                    row.fee.toLocaleString() + ' ₽', row.owner].filter(Boolean);
                item.append(element('p', info.join(' · '), 'muted'));
                if (!row.get) item.append(element('p', '确认交换时随机抽取，无法提前确定种类。', 'notice'));
                if (row.reason) item.append(element('p', row.reason, 'notice'));
                else if (row.at > row.from && row.at > Date.now()) item.append(element('p', clock(row.at) + (row.at === report.reset ? ' 次数重置后可换' : ' 挂单退回后可换'), 'notice'));
                group.append(item);
                shown++;
            }
            list.append(group);
            more.hidden = shown >= matches.length;
        }

        function filter() {
            if (!report) return;
            const query = search.value.trim().toLowerCase().replace(/^#/, '');
            const now = Math.max(report.now, Date.now());
            const category = type.value, timing = when.value, condition = match.value;
            const deadline = timing === 'current' ? now : report.end;
            const found = new Map();
            let total = 0;
            matches = report.rows.filter(row => {
                if (row.until <= now || category !== 'all' && row.shiny !== (category === 'shiny')) return false;
                if (timing !== 'all' && (row.from > now) !== (timing === 'future')) return false;
                if (query) {
                    const id = row.get;
                    if (!found.has(id)) found.set(id, String(id) === query || String(report.bases[id]) === query ||
                        (report.labels[id] || '神秘异色').toLowerCase().includes(query));
                    if (!found.get(id)) return false;
                }
                total++;
                if (condition === 'wish') return row.wanted;
                if (condition === 'all') return true;
                return !row.reason && row.at <= deadline && (condition === 'can' || row.missing);
            });
            if (when.value === 'current') matches.sort((a, b) => a.until - b.until);
            count.textContent = matches.length ? `符合条件 ${matches.length} 笔 · ` +
                (when.value === 'current' ? '按下架时间排序' : '按上架时间排序') :
                total ? `共有 ${total} 笔挂牌，切换「全部条件」查看详情。` : '没有匹配的挂牌，请调整筛选或重新预测。';
            list.replaceChildren();
            shown = 0;
            page();
        }
        for (const input of [type, when, match]) input.addEventListener('change', filter);
        search.addEventListener('input', filter);
        more.addEventListener('click', page);
        pcWhenVisible(view, () => {
            if (!report) return;
            try {
                if (reportOwner === trainerKey(pcSnapshot()) && Date.now() < report.end) {
                    if (shown <= 20) filter();
                    return;
                }
            } catch {}
            report = null;
            matches = [];
            summary.replaceChildren();
            list.replaceChildren();
            count.textContent = '';
            more.hidden = filters.hidden = true;
            status.textContent = '预测已过期或存档已切换，请重新读取。';
        });
        let current;
        scan.addEventListener('click', async () => {
            if (current) {
                current.stop();
                status.textContent = '已停止预测。';
                return;
            }
            scan.textContent = '停止预测';
            range.disabled = true;
            more.hidden = filters.hidden = true;
            report = null;
            matches = [];
            summary.replaceChildren();
            list.replaceChildren();
            count.textContent = '';
            status.textContent = '正在读取本机存档并推算挂牌…';
            const controller = new AbortController();
            const {signal} = controller;
            let url, worker, timer;
            const preview = current = {feature: 'trade', stop};
            runningPreviews.add(preview);
            // Progress from an aborted fetch must not overwrite a new run.
            const progress = {set textContent(message) {
                if (current === preview) status.textContent = message;
            }};
            function releaseWorker() {
                clearTimeout(timer);
                worker?.terminate();
                worker = null;
                if (url) URL.revokeObjectURL(url);
                url = null;
            }
            function stop() {
                if (current !== preview) return;
                current = null;
                runningPreviews.delete(preview);
                controller.abort();
                releaseWorker();
                scan.textContent = '读取并预测';
                range.disabled = false;
            }
            try {
                const {build, problem} = gameBuild();
                const native = UNDERGROUND_TEAM_BUILDS.get(build);
                if (problem || !native || !WORLD_TRADE_BUILDS.has(build)) throw Error('此版本的世界交换规则尚未核对。');
                const owner = trainerKey(pcSnapshot());
                if (!owner) throw Error('找不到本机存档，请先进入游戏。');
                if (loaded?.build !== build) {
                    const data = await forecastAssets(build, native, progress, signal);
                    if (signal.aborted) return;
                    loaded = data;
                } else if (!loaded.names?.[1]) {
                    const names = await publicForecastNames(native.names, signal);
                    if (signal.aborted) return;
                    loaded.names = names;
                }
                if (owner !== trainerKey(pcSnapshot())) throw Error('存档已切换，请重新读取。');
                status.textContent = '正在本机计算世界交换…';
                const input = {raw: localStorage.getItem(SAVE_KEY), names: {...loaded.names},
                    translations: window.I18N?.['zh-Hans'], now: Date.now(), minutes: Number(range.value)};
                const portable = LOCAL_WORLD_TRADE_BUILDS.has(build);
                let retry = forecastWorkerBlocked || typeof Worker !== 'function' || loaded.useLocal;
                let result;
                if (!retry) {
                    try {
                        loaded.blob ??= new Blob([worldTradeWorkerSource(loaded.bundle, native)], {type:'text/javascript'});
                        url = URL.createObjectURL(loaded.blob);
                        worker = new Worker(url);
                        result = await new Promise((resolve, reject) => {
                            signal.addEventListener('abort', () => reject(Error('已停止预测。')), {once:true});
                            timer = setTimeout(() => reject(Error('预测超时，请缩短预测时长重试。')),45000);
                            worker.onerror = event => {
                                event.preventDefault?.();
                                reject(Error('浏览器未能启动交换计算。'));
                            };
                            worker.onmessageerror = () => reject(Error('浏览器未能读取交换结果。'));
                            worker.onmessage = ({data}) => data?.report ? resolve(data.report) :
                                reject(Error(data?.error || '浏览器未能读取交换结果。'));
                            worker.postMessage(input);
                        });
                    } catch (error) {
                        if (signal.aborted) return;
                        if (!portable) throw error;
                        releaseWorker();
                        retry = loaded.useLocal = true;
                    }
                }
                if (retry) {
                    if (!portable) throw Error('该游戏版本暂不支持无计算线程的交换预测。');
                    let last = -1;
                    const pause = async at => {
                        const done = Math.max(0,Math.min(input.minutes,Math.floor((at - input.now)/60000)));
                        if (done !== last) {
                            last = done;
                            progress.textContent = done ? '本机预测中 · 已计算 ' + done + ' / ' + input.minutes + ' 分钟' : '正在本机核对当前挂牌…';
                        }
                        await new Promise(resolve => setTimeout(resolve,0));
                        if (signal.aborted) throw Error('已停止预测。');
                    };
                    await pause(input.now);
                    const engine = localExchangeEngine(loaded.bundle, input.raw, input.now, build);
                    result = await worldTradeReport(engine, input, pause);
                }
                if (signal.aborted) return;
                if (owner !== trainerKey(pcSnapshot()) || build !== gameBuild().build) {
                    throw Error('训练家或游戏版本已变化，请重新读取。');
                }
                reportOwner = owner;
                report = result;
                status.textContent = '本机时间 ' + clock(report.now) + ' 至 ' + clock(report.end) + ' · 仅预测，不会交换';
                overview();
                filters.hidden = false;
                filter();
            } catch (error) {
                if (!signal.aborted) status.textContent = '预测失败 · ' + error.message;
            } finally {
                stop();
            }
        });
    }

    // Only readers share this snapshot. Simulators that mutate data still receive their own copy.
    let pcLastText, pcLastSnapshot;
    function pcSnapshot(raw = localStorage.getItem(SAVE_KEY)) {
        if (raw !== pcLastText) {
            pcLastSnapshot = raw == null ? null : JSON.parse(raw);
            pcLastText = raw;
        }
        return pcLastSnapshot;
    }

    function mountRunMonitor(panel, planView, incomeView, automation) {
        const prefix = 'pokecatch-plugin.runs.v1.';
        const carryKey = prefix + 'tab';
        const settings = panel.querySelector('.plugin-settings');
        const root = panel.getRootNode();
        const names = {mega:'超级石', special:'特殊获取', roamer:'指定神兽', dex:'图鉴补全',
            league:'刷联盟', targetWild:'定向路闪', slotPlan:'老虎机', queueWait:'队列等待'};
        const fmt = n => n.toLocaleString('zh-CN');
        const el = (tag, text, cls) => element(tag, text, cls);
        const time = date => new Date(date).toLocaleString('zh-CN', {month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false});
        const load = (storage, key) => { try { return JSON.parse(storage.getItem(key)); } catch { return null; } };
        const read = () => { try { return pcSnapshot(); } catch { return null; } };
        const defaults = () => ({defaultsVersion:2, gold:0, limits:{}, notify:true, desktop:false, idle:5, heal:true});
        let prefs = defaults(), owner = '', live, carry, seenRaw, lastPulse = 0, lastSignature = '', stage = 0;
        let messageTimer, resetAt = 0, issue = '';
        const banner = el('div', undefined, 'pc-run-alert');
        banner.setAttribute('role','status');
        const bannerText = el('span');
        const dismiss = () => { banner.hidden = true; clearTimeout(messageTimer); };
        banner.append(bannerText, pcButton('×', dismiss));
        banner.lastElementChild.setAttribute('aria-label','关闭挂机提醒');
        dismiss();
        root.append(banner);
        const desktopAvailable = typeof window.Notification === 'function' && window.isSecureContext;
        function notify(text) {
            if (!prefs.notify) return;
            bannerText.textContent = text;
            banner.hidden = false;
            clearTimeout(messageTimer);
            messageTimer = setTimeout(dismiss, 10000);
            if (prefs.notify && prefs.desktop && desktopAvailable && window.Notification.permission === 'granted') {
                try {
                    const pop = new window.Notification('PokéCatch · 挂机提醒', {body:text, tag:'pc-run-status', silent:true});
                    setTimeout(() => pop.close(), 15000);
                } catch { /* The in-page message remains available. */ }
            }
        }
        function readPrefs(id) {
            const v = load(localStorage, prefix + 'prefs.' + id);
            const p = defaults();
            if (!v) return p;
            for (const k of ['notify','desktop']) if (typeof v[k] === 'boolean') p[k] = v[k];
            if (isCounter(v.gold)) p.gold = v.gold;
            // Old clients wrote both disabled defaults even for unrelated preference edits.
            if (v.defaultsVersion === 2 || v.idle !== 0 || v.heal !== false) {
                if ([0,2,5,10,15].includes(v.idle)) p.idle = v.idle;
                if (typeof v.heal === 'boolean') p.heal = v.heal;
            }
            for (const [k,n] of Object.entries(v.limits || {}))
                if (isCounter(n) && !Object.hasOwn(Object.prototype,k)) p.limits[k] = n;
            return p;
        }
        function selectOwner(save) {
            const next = trainerKey(save);
            if (!next) return '';
            if (owner !== next) {
                owner = next;
                prefs = readPrefs(owner);
                dismiss();
                issue = '';
            }
            return owner;
        }
        function history(id) {
            const list = load(localStorage, prefix + 'history.' + id);
            return Array.isArray(list) ? list.filter(row => row && typeof row.name === 'string' && Number.isFinite(row.at)).slice(0,60) : [];
        }
        function record(row, id = owner) {
            if (!id) return;
            try {
                const rows = history(id);
                rows.unshift({...row, at:Date.now()});
                localStorage.setItem(prefix + 'history.' + id, JSON.stringify(rows.slice(0,60)));
            } catch { issue = '本地空间不足，最近记录可能未保存。'; }
            if (historyOpen()) renderHistory();
        }

        // Preferences apply to the current trainer only. Editing a rule never writes to the game.
        const safeguard = el('div', undefined, 'pc-list pc-guards');
        safeguard.append(el('strong','挂机保护'));
        const threshold = pcSelect('无进展检测', [[0,'关闭'],[2,'2 分钟'],[5,'5 分钟'],[10,'10 分钟'],[15,'15 分钟']]);
        const check = label => {
            const box = el('input');
            box.type = 'checkbox';
            const line = el('label');
            line.append(box, document.createTextNode(label));
            safeguard.append(line);
            return box;
        };
        const head = el('label', '前台无进展检测','pc-run-row');
        head.append(threshold);
        safeguard.append(head);
        const heal = check('允许尝试恢复卡住的任务');
        const alerts = check('任务完成或异常时在游戏内提醒');
        const desktop = desktopAvailable ? check('同时发送桌面通知') : null;
        const guardNote = el('p','只检查前台冒险。自动恢复会核对进度、关闭已识别的结算弹窗。仍无进展时，队列可尝试刷新，15 分钟内最多一次。','muted');
        safeguard.append(guardNote);
        const resources = el('div',undefined,'pc-list pc-guards');
        const numeric = (title, initial) => {
            const box = el('input');
            box.type = 'number'; box.min = '0'; box.step = '1'; box.inputMode = 'numeric'; box.value = String(initial);
            box.setAttribute('aria-label',title);
            return box;
        };
        const gold = numeric('金币保留',0);
        const goldRow = el('label','金币保留','pc-run-row');
        goldRow.append(gold);
        const choices = el('select');
        choices.setAttribute('aria-label','选择保留道具');
        const quantity = numeric('道具保留数量',1);
        const addLine = el('div',undefined,'pc-run-row pc-add-rule');
        const rules = el('div');
        const wallet = el('p','','muted');
        const feedback = el('p','','notice');
        const amount = box => {
            const n = box.valueAsNumber;
            if (!isCounter(n)) throw Error('数量请填 0 或正整数。');
            return n;
        };
        function savePrefs(update) {
            try {
                const save = read();
                if (!owner || !save || trainerKey(save) !== owner || owner !== settings.dataset.trainer) {
                    showPrefs();
                    throw Error('训练家有变化，请核对后再设置。');
                }
                const next = readPrefs(owner);
                update(next);
                localStorage.setItem(prefix + 'prefs.' + owner, JSON.stringify(next));
                prefs = next;
                feedback.textContent = '已保存到当前训练家的本机设置。';
                syncControls(save);
                resetWatch();
                if (live && automation.owner === live.id) protect(live.id, save);
            } catch (e) {
                if (owner) syncControls(read());
                feedback.textContent = '保存失败 · ' + e.message;
            }
        }
        const add = pcButton('保留', () => savePrefs(p => {
            if (!choices.value || Object.hasOwn(Object.prototype,choices.value)) throw Error('请选择一种道具。');
            p.limits[choices.value] = amount(quantity);
        }));
        addLine.append(choices,quantity,add);
        gold.addEventListener('change', () => savePrefs(p => { p.gold = amount(gold); }));
        threshold.onchange = () => savePrefs(p => { p.idle = Number(threshold.value); });
        heal.onchange = () => savePrefs(p => { p.heal = heal.checked; });
        alerts.onchange = () => savePrefs(p => { p.notify = alerts.checked; });
        if (desktop) desktop.onchange = async () => {
            const checked = desktop.checked;
            if (checked) {
                let yes = false;
                try { yes = await window.Notification.requestPermission() === 'granted'; } catch {}
                if (!yes) { desktop.checked = false; feedback.textContent = '浏览器未授权，仍使用游戏内提醒。'; return; }
            }
            savePrefs(p => { p.desktop = checked; });
        };
        const stock = (save,key) => Number(save?.items?.[key] || 0);
        function syncControls(save) {
            threshold.value = String(prefs.idle);
            heal.checked = prefs.heal;
            heal.disabled = !prefs.idle;
            alerts.checked = prefs.notify;
            if (desktop) { desktop.disabled = !prefs.notify; desktop.checked = prefs.desktop && prefs.notify; }
            gold.value = String(prefs.gold);
            wallet.textContent = '当前钱包 ' + fmt(save?.money || 0) + ' · 可用于老虎机 ' + fmt(Math.max(0,(save?.money || 0) - prefs.gold));
            rules.replaceChildren();
            for (const [key, floor] of Object.entries(prefs.limits)) {
                const row = el('div',undefined,'pc-run-row');
                const n = stock(save,key);
                row.append(el('span',pcItem(key) + ' · 现有 ' + fmt(n) + ' / 保留 ' + fmt(floor), n <= floor ? 'notice' : ''),
                    pcButton('移除', () => savePrefs(p => { delete p.limits[key]; }), 'pc-outline'));
                rules.append(row);
            }
        }
        function showPrefs() {
            const save = read();
            const id = selectOwner(save);
            settings.dataset.trainer = id;
            feedback.textContent = id ? '' : '请先进入游戏，等存档加载后再设置。';
            safeguard.hidden = resources.hidden = !id;
            if (!id) return;
            prefs = readPrefs(id);
            const keys = [...new Set([...Object.keys(save.items || {}),...Object.keys(prefs.limits),...UNDERGROUND_ITEM_NAMES.keys(),'belue-berry'])];
            keys.sort((a,b) => +(stock(save,b)>0) - +(stock(save,a)>0) || String(pcItem(a)).localeCompare(String(pcItem(b)),'zh-CN'));
            choices.replaceChildren(...keys.map(key => new Option(pcItem(key) + ' · ' + stock(save,key),key)));
            syncControls(save);
        }
        resources.append(el('strong','资源保留'), goldRow, wallet, rules, addLine,
            el('p','金币下限用于老虎机推荐和每转复核。当前背包中指定道具达到或低于保留数时，暂停插件的自动冒险和旋转。游戏自身仍可继续消耗。','muted'));
        settings.append(safeguard, resources, feedback);
        pcWhenVisible(settings, showPrefs);
        window.addEventListener('storage', e => {
            if (owner && (e.key === prefix + 'prefs.' + owner || e.key === null)) {
                prefs = readPrefs(owner);
                if (!settings.hidden && !panel.hidden) showPrefs();
            }
        });
        function protectionReason(save = read()) {
            if (!save || !selectOwner(save)) return '';
            for (const [key, floor] of Object.entries(prefs.limits)) {
                const n = stock(save,key);
                if (!isCounter(n) || n <= floor) return pcItem(key) + '剩余 ' + n + '，已到保留线 ' + floor + '。请检查设置后继续。';
            }
            return '';
        }
        function protect(id,save = read()) {
            const task = automation.jobs[id];
            if (!task || task.paused || automation.owner !== id) return !!task?.paused;
            if (live && trainerKey(save) && live.owner !== trainerKey(save)) {
                task.toggle('训练家已变化，请停止任务。');
                return true;
            }
            if (!Object.keys(prefs.limits).length) return false;
            const reason = protectionReason(save);
            if (reason) return task.toggle(reason);
            return false;
        }

        // A task record is independent of the optional whole-session income counter.
        const journal = el('details',undefined,'pc-list pc-journal');
        const title = el('summary','挂机记录');
        const recent = el('div');
        const clear = pcButton('清空记录', () => {
            const id = trainerKey(read());
            if (!id || id !== journal.dataset.trainer) return renderHistory();
            if (Date.now() > resetAt) {
                resetAt = Date.now()+3500; clear.textContent = '确认清空';
                setTimeout(() => { if (Date.now() > resetAt) clear.textContent = '清空记录'; },3600);
                return;
            }
            try { localStorage.removeItem(prefix + 'history.' + id); issue = ''; }
            catch { issue = '无法清除本机记录。'; }
            resetAt = 0; clear.textContent = '清空记录'; renderHistory();
        },'pc-outline');
        const historyOpen = () => journal.open && !panel.hidden && !incomeView.hidden;
        const showHistory = () => {
            automation.openView(13);
            journal.open = true;
            renderHistory();
            journal.scrollIntoView?.({block:'start'});
        };
        const openSettings = () => { automation.openView('settings'); settings.scrollTop = 0; };
        const shortcuts = el('div',undefined,'toolbar');
        shortcuts.append(pcButton('挂机记录',showHistory,'pc-outline'),pcButton('挂机设置',openSettings,'pc-outline'));
        planView.append(shortcuts);
        const actions = el('div',undefined,'toolbar');
        actions.append(pcButton('挂机设置',openSettings,'pc-outline'),clear);
        journal.append(title,actions, el('p','本机最近 60 条。用时不计手动暂停，道具按任务期间存档入库量计算，可能含手动操作。','muted'),recent);
        incomeView.append(journal);
        settings.append(pcButton('查看挂机记录',showHistory,'pc-outline'));
        journal.addEventListener('toggle',()=>{if (journal.open) renderHistory();});
        pcWhenVisible(incomeView,()=>{if (journal.open) renderHistory();});
        function renderHistory() {
            const id = trainerKey(read());
            if (journal.dataset.trainer !== id) {
                resetAt = 0; clear.textContent = '清空记录';
                journal.dataset.trainer = id;
            }
            const rows = id ? history(id) : [];
            clear.disabled = !rows.length;
            if (id && live?.owner === id) rows.unshift({...live, at:live.at, ms:elapsed(live), result:live.since ? '进行中' : '已暂停'});
            recent.replaceChildren();
            if (issue) recent.append(el('p',issue,'notice'));
            if (!rows.length) recent.append(el('p',id ? '完成或停止自动任务后，记录会保留在这里。' : '等待读取本机存档。','muted'));
            for (const row of rows) {
                const block = el('div',undefined,'pc-run-entry');
                block.append(el('b',row.name),el('div',time(row.at) + ' · ' + (row.result || ''),'muted'));
                if (Number.isFinite(row.ms)) block.append(el('div',pcDuration(row.ms) + ' · 重开 ' + row.restarts + ' 次 · 战斗 ' + row.battles + ' 场'));
                const items = Object.entries(row.items || {}).filter(([,n]) => n > 0);
                if (items.length) block.append(el('div',items.map(([k,n])=>pcItem(k) + ' ×' + n).join('、'),'egg-shiny'));
                if (row.message && row.message !== row.result) block.append(el('div',row.message,'muted'));
                recent.append(block);
            }
        }
        function counters(save) {
            const s = save.stats || {};
            const items = {...s.itemIn};
            ['普通晶洞','少见晶洞','稀有晶洞','传说晶洞','至尊晶洞'].forEach((key,i)=>{
                if (s.geoIn?.[i]) items[key] = s.geoIn[i];
            });
            const stones = {};
            for (const variant of ['g','s']) {
                for (const [key,count] of Object.entries(save.mega?.[variant] || {})) {
                    if (!Array.isArray(count) || !MEGA_STONES[key]) continue;
                    stones[(variant === 's' ? '异色' : '普通') + MEGA_STONES[key] + '进化石'] = (+count[0] || 0) + (+count[1] || 0);
                }
            }
            return {battles:+s.battles || 0,items,stones};
        }
        function sample(run, save) {
            if (!run?.since || trainerKey(save) !== run.owner) return;
            const next = counters(save), prev = run.prev;
            run.prev = next;
            if (!prev) return;
            // A temporarily older snapshot must not count previously earned items again.
            next.battles = Math.max(next.battles, prev.battles);
            run.battles += next.battles - prev.battles;
            for (const [key,n] of Object.entries(prev.items)) {
                if (n > (+next.items[key] || 0)) next.items[key] = n;
            }
            function countGains(current, prior) {
                for (const [k,n] of Object.entries(current)) {
                    const gain = n - (+prior[k] || 0);
                    if (Number.isFinite(gain) && gain > 0) run.items[k] = (run.items[k] || 0) + gain;
                }
            }
            countGains(next.items, prev.items);
            // Stone balances can decrease when spent. Old handoffs stored both in items.
            countGains(next.stones, prev.stones || prev.items);
        }
        const elapsed = r => r.ms + (r.since ? Math.max(0,Date.now()-r.since) : 0);
        function endRecord(run,result,message) {
            if (!run) return;
            sample(run,read());
            record({name:run.name, result, message, ms:elapsed(run), battles:run.battles,
                restarts:run.restarts, items:run.items},run.owner);
        }
        function resetWatch() {
            lastSignature = '';
            lastPulse = Date.now();
            stage = 0;
        }
        function begin(id) {
            const save = read(), who = selectOwner(save);
            if (!who) return;
            const job = automation.jobs[id]?.read();
            const label = automation.taskQueue?.currentLabel || '';
            const name = (names[id] || id) + ' · ' + (label || job?.queue?.join('、') || job?.target || job?.title || '开始');
            const now = Date.now();
            if (carry && carry.owner === who && carry.id === id && carry.label === label && label) {
                live = carry;
                sample(live,save);
            } else {
                finishCarry('已切换','刷新后按存档继续下一个目标。');
                live = {id,owner:who,label,name:name.slice(0,300),at:now,since:now,ms:0,restarts:0,battles:0,items:{},prev:counters(save)};
            }
            carry = null; seenRaw = save;
            resetWatch();
            if (historyOpen()) renderHistory();
        }
        function finishCarry(result,message) {
            const old = carry;
            carry = null;
            if (old) endRecord(old,result,message);
        }
        function end(id,success,message) {
            if (!live || live.id !== id) return;
            const run = live;
            live = null; seenRaw = null;
            const deferred = automation.taskQueue?.deferring;
            const manual = /手动停止|^已停止[。队后，]|^已停止自动|^已停止补图鉴|^停止/.test(message || '') && !/无法|变化|异常|失败|请|未|超时/.test(message || '');
            const result = deferred ? '已顺延' : success ? '已完成' : manual ? '已停止' : '已中断';
            endRecord(run,result,deferred ? '' : message);
            if (!run.label && !deferred && (success || !manual) && run.owner === trainerKey(read()))
                notify(run.name.slice(0,52) + ' · ' + (success ? result : message || result));
        }
        function paused(id,yes,reason) {
            if (!live || live.id !== id) return;
            if (yes) {
                sample(live,read());
                live.ms = elapsed(live); live.since = 0;
                if (reason) {
                    record({name:live.name,result:'保护暂停',message:reason},live.owner);
                    notify('已暂停 · ' + reason);
                }
            } else {
                const save = read();
                if (trainerKey(save) === live.owner) live.prev = counters(save);
                live.since = Date.now();
            }
            resetWatch();
            if (historyOpen()) renderHistory();
        }
        automation.queueEvent = (kind, {label,message} = {}) => {
            try {
                if (!['skip','complete','stop','error','defer'].includes(kind)) return;
                const result = ({skip:'已跳过',complete:'全部完成',stop:'已停止',error:'已中断',defer:'等待条件'})[kind];
                const text = message || '任务队列' + result;
                if (kind !== 'defer') finishCarry(result,text);
                const previous = owner;
                const who = selectOwner(read());
                if (who && (!previous || previous === who)) record({name:label ? '任务队列 · ' + label : '任务队列',result,message:text}, who);
                if (kind === 'complete' || kind === 'error') notify(text);
            } catch { /* Never block the queue on a log or notification failure. */ }
        };
        document.addEventListener('click', e => {
            if (!live?.since || automation.owner !== live.id) return;
            if (e.target?.closest?.('button[data-restart]:not(:disabled)')) live.restarts++;
        },true);
        window.addEventListener('pagehide', event => {
            if (event.persisted) return;
            try {
                if (live && live.since && live.label && automation.taskQueue?.canReload()) {
                    sample(live,read());
                    sessionStorage.setItem(carryKey, JSON.stringify(live));
                } else if (carry && automation.taskQueue?.restoring) sessionStorage.setItem(carryKey,JSON.stringify(carry));
                else if (live) endRecord(live,'已离开','页面已关闭或刷新。');
            } catch { /* Optional history is independent of queue recovery. */ }
        });
        function recoverJournal() {
            try {
                const old = load(sessionStorage,carryKey);
                sessionStorage.removeItem(carryKey);
                if (!old?.owner || !old.since || !old.items || !old.prev || !Number.isFinite(old.ms)) return;
                if (automation.taskQueue?.restoring) carry = old;
                else endRecord(old,'已中断','未恢复上次的队列。');
            } catch {}
        }

        function inspectSlowTask(run,save) {
            const adv = save.adv;
            if (!prefs.idle || !adv || !run.since || run.id === 'slotPlan' ||
                document.hidden || automation.taskQueue?.waitingForConditions || runningPreviews.size ||
                adv.paused || adv.league || adv.zone || adv.tower || adv.event ||
                document.querySelector('.title-fx,.cu-veil,body.launching,body.titled,#screen-trade.active,#enemy-slot .enemy.in-ball') ||
                !document.querySelector(run.id === 'league' ? '#screen-map.active' : '#screen-adventure.active')) {
                resetWatch(); return;
            }
            const battle = adv.battle;
            const signature = JSON.stringify([adv.chapter,adv.node,save.stats?.battles,save.stats?.caught,save.wildN,
                battle?.turn,battle?.enemies?.map(m=>[m?.uid,m?.hp]),run.restarts]);
            const now = Date.now();
            if (signature !== lastSignature || lastPulse > now) {
                lastSignature = signature; lastPulse = now; stage = 0;
                return;
            }
            if (stage >= 2 || now - lastPulse < (stage ? 20000 : prefs.idle * 60000)) return;
            const modal = document.querySelector('#modal-root.open');
            const info = '已连续 ' + prefs.idle + ' 分钟没有战斗或章节进展';
            const warn = text => {
                stage = 2;
                record({name:run.name,result:'无进展', message:text},run.owner);
                notify(text);
            };
            if (!prefs.heal) return warn(info + '，请检查游戏界面。');
            const recap = modal?.querySelector(':scope > .modal.oc-modal > .modal-actions.solo > button.gold:only-child');
            const card = modal?.querySelector(':scope > .modal.dexcard-modal:not(.pl-modal)');
            const caught = card?.querySelector('.dc-hero.caught') && !card.querySelector('.dc-x,.dc-nav') &&
                card.querySelector('.modal-actions.solo > button.gold:only-child');
            const confirm = recap || (caught && /^(继续|繼續|Continuer|Continue)$/i.test(caught.textContent.trim()) ? caught : null);
            if (modal && !isVisible(confirm)) return warn(info + '，有弹窗需要手动处理。');
            if (!stage) {
                stage = 1;
                lastPulse = now;
                if (modal) confirm.click();
                else if (!adv.pending && !battle?.enemies?.some(m=>m?.shiny)) {
                    document.querySelector('#speed-btns button.on:not(:disabled)')?.click();
                }
                return;
            }
            if (modal || adv.pending || battle?.enemies?.some(m=>m?.shiny) || !automation.taskQueue?.canReload())
                return warn(info + '，当前状态需要手动检查。');
            const cooldownKey = prefix + 'heal.' + run.owner;
            const last = Number(load(sessionStorage,cooldownKey)) || 0;
            if (now - last < 15 * 60000) return warn('恢复后仍无进展，已限制重复刷新，请检查游戏。');
            try { sessionStorage.setItem(cooldownKey, String(now)); }
            catch { return warn('无法保存恢复状态，请手动检查游戏。'); }
            stage = 2;
            if (automation.refreshQueue?.()) record({name:run.name,result:'自动恢复',message:info + '，已尝试刷新并续跑。'},run.owner);
            else warn(info + '，当前不适合刷新，请手动检查。');
        }
        function tick() {
            if (!live?.since || document.hidden || automation.owner !== live.id) return;
            const save = read();
            if (!save || trainerKey(save) !== live.owner) { resetWatch(); return; }
            if (protect(live.id,save)) return;
            if (save !== seenRaw) {
                sample(live,save);
                seenRaw = save;
            }
            if (historyOpen()) renderHistory();
            inspectSlowTask(live,save);
        }
        automation.monitor = {
            begin(id) { try { begin(id); } catch {} },
            end(id,success,message) { try { end(id,success,message); } catch {} },
            pause(id,yes,reason) { try { paused(id,yes,reason); } catch {} },
            protect, protectionReason,
            gold(save) { return selectOwner(save) ? prefs.gold : 0; },
        };
        queueMicrotask(recoverJournal);
        document.addEventListener('visibilitychange', resetWatch);
        setInterval(tick,5000);
    }



    // Utility views share the current user's local save and never write to it.
    function pcSave() {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) throw Error('请先进入游戏并等待本机存档。');
        const save = JSON.parse(raw);
        if (!save || !trainerKey(save)) throw Error('请等待本机训练家资料保存。');
        return save;
    }
    function pcRoster(save) {
        const source = save.fmt === 2 ? save.mz?.m : save.mons;
        if (!Array.isArray(source)) throw Error('无法读取本机队员，请等游戏完成保存。');
        return source.map(m => Array.isArray(m)
            ? {uid:m[0], id:m[1], level:m[2], xp:m[3], reg:save.mz?.r?.[m[4]], ...m[7]} : m).filter(m => m?.uid && m.id);
    }
    function pcButton(text, onClick, cls) {
        const btn = element('button', text, cls);
        btn.type = 'button';
        btn.addEventListener('click', onClick);
        return btn;
    }
    function pcSelect(label, pairs) {
        const field = element('select');
        field.setAttribute('aria-label', label);
        for (const [key, name] of pairs) field.add(new Option(name, String(key)));
        return field;
    }
    function pcWhenVisible(view, handler) {
        const panel = view.closest('.panel');
        const observer = new MutationObserver(() => {
            if (!view.hidden && !panel.hidden) handler();
        });
        for (const node of [panel,view]) observer.observe(node, {attributes:true, attributeFilter:['hidden']});
    }
    function pcItem(key) {
        return window.I18N_DATA?.['zh-Hans']?.items?.[key] || UNDERGROUND_ITEM_NAMES.get(key) ||
            ({coin:'游戏币','poke-ball':'精灵球','great-ball':'超级球','ultra-ball':'高级球',
                'master-ball':'大师球','rare-candy':'神奇糖果','thunder-stone':'雷之石','water-stone':'水之石',
                'fire-stone':'火之石','leaf-stone':'叶之石','moon-stone':'月之石','sun-stone':'日之石',
                'dusk-stone':'暗之石','dawn-stone':'觉醒之石','shiny-stone':'光之石'})[key] || key;
    }
    function pcDexNumber(id) {
        return [90025,90125,90225].includes(id) ? 25 : isMegaDexId(id) ? Math.floor((id-70000)/10) :
            id>=10000 ? Math.floor(id/100) : id;
    }
    function pcName(id) {
        const names = window.I18N_DATA?.['zh-Hans']?.pokemon;
        const root = pcDexNumber(id);
        return names?.[id]?.[0] || (names?.[root]?.[0] ? (isMegaDexId(id) ? '超级' : '') + names[root][0] +
            (root === id ? '' : ' #' + id) : '#' + id);
    }
    function pcDuration(ms) {
        const seconds = Math.floor(Math.max(0, ms) / 1000);
        return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
            .map(n => String(n).padStart(2, '0')).join(':');
    }

    // The save tracks current XP, not gross XP. Count progress of retained members only.
    function pcIncomeFrame(save, build) {
        const stats = save.stats || {};
        const owned = pcRoster(save);
        const n = key => Math.max(0, Number(stats[key]) || 0);
        const items = {...stats.itemIn};
        const geo = ['普通晶洞','少见晶洞','稀有晶洞','传说晶洞','至尊晶洞'];
        for (let i=0; i<geo.length; i++) if (stats.geoIn?.[i]) items[geo[i]] = stats.geoIn[i];
        const xp = Object.create(null);
        for (const m of owned) if (m.level >= 1 && m.level <= 100 && !m.lent) {
            xp[m.uid] = [m.level, Number(m.xp)||0, Math.min(5, Math.max(0, Math.floor(+m.rank || 0)))];
        }
        const zones = [[84,'kalos'],[66,'unova'],[48,'sinnoh'],[31,'hoenn'],[14,'johto']];
        const current = save.link?.side === 'from' ? save.link.from :
            zones.find(([ch,region])=>save.adv?.unlocked >= ch && save.travel?.to?.includes(region))?.[1];
        const scale = ['kalos','unova','sinnoh'].includes(current) ? 1.35 : ['johto','hoenn'].includes(current) ? 1.25 : 1;
        return {build, scale, xp, items, earned:n('earned'), other:n('moneyIn'), caught:n('caught'), battles:n('battles'),
            shiny:n('shinyGot'), seen:n('shinyMet'), balance: (Number(save.money)||0) + (Number(save.link?.stash?.money)||0)};
    }
    function pcIncomeDiff(state, frame) {
        const prev = state.last;
        if (!prev) {state.last = frame; return;}
        if (['battles', 'caught', 'earned', 'shiny', 'seen', 'other'].some(k=>frame[k] < prev[k]) ||
            Object.entries(prev.items).some(([k,n]) => +n > (Number(frame.items[k]) || 0))) {
            throw Error('存档累计值回退，已暂停统计。核对账号或进度后再点继续。');
        }
        for (const k of ['battles', 'caught', 'earned', 'shiny', 'seen', 'other', 'balance']) state[k] += frame[k] - prev[k];
        for (const [key, value] of Object.entries(frame.items)) {
            const diff = Number(value) - (Number(prev.items[key]) || 0);
            if (diff > 0 && Number.isFinite(diff)) state.items[key] = (Number(state.items[key]) || 0) + diff;
        }
        for (const [uid,[level,xp,rank]] of Object.entries(frame.xp)) {
            const old = prev.xp[uid];
            if (!Array.isArray(old) || old[0] === 100) continue;
            if (rank !== old[2] || level < old[0]) {state.skipped++; continue;}
            let delta = xp - old[1];
            if (level !== old[0]) {
                if (!['c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(frame.build) || prev.build !== frame.build || prev.scale !== frame.scale) {
                    state.skipped++;
                    continue;
                }
                for (let lv = old[0]; lv < level; lv++) {
                    const growth = (1.328114089336069 ** (1/8)) ** Math.max(0, lv - 10);
                    delta += Math.floor(Math.floor(0.8 * Math.pow(lv, 2.4) + 10) * growth * 3 * frame.scale * 1.5 ** rank);
                }
            }
            if (delta >= 0) state.xp += delta;
            else state.skipped++;
        }
        state.last = frame;
    }
    function mountIncome(view, automation) {
        const id = 'pokecatch-plugin.income.v1';
        const bar = element('div', undefined, 'toolbar');
        const status = element('p', '', 'muted');
        const table = element('div', undefined, 'pc-gains');
        const loot = element('div', undefined, 'pc-list');
        const time = element('strong');
        const toggle = pcButton('开始统计', () => change());
        const reset = pcButton('重新统计', () => {
            if (Date.now() > confirming) {
                confirming = Date.now()+5000;
                reset.textContent = '确认重置';
                setTimeout(() => { if (Date.now() >= confirming) reset.textContent = '重新统计'; }, 5100);
                return;
            }
            confirming = 0;
            change(true);
        },'pc-outline');
        const notes = element('details');
        notes.append(element('summary','统计口径'),element('p','按本机存档的累计值计算，按统计时长折算每小时。金币收入含战斗、探险、部分游戏城奖励。其他入账另列，净变化合计两侧钱包。闪光只统计路闪遇见和捕获。道具为游戏记录的入库量，包含晶洞。','muted'),
            element('p','经验按同一成员的等级和进度差估算，可能含糖果。不计满级溢出、新入库成员的初始经验和无法核实的跨阶进度。重开统计本页点过的章节重开按钮，含插件与手动。','muted'),
            element('p','统计从点开始起计时，包括本标签页后台时间。刷新后可续算，关闭标签页结束。只在存档写入后更新。','muted'));
        bar.append(toggle, reset, time);
        view.append(bar,status,table,loot,notes);
        let state, confirming = 0, error = '', raw, saved = true;
        const amount = v=> Math.round(v).toLocaleString('zh-CN');
        try {
            const savedState = JSON.parse(sessionStorage.getItem(id));
            if (savedState?.owner && savedState.items && isCounter(savedState.xp) && Number.isFinite(savedState.elapsed)) {
                state = savedState;
            }
        } catch {}
        function persist() {
            try {sessionStorage.setItem(id, JSON.stringify(state)); saved = true;}
            catch {saved = false;}
        }
        const elapsed = () => (state?.elapsed || 0) + (state?.start ? Math.max(0, Date.now()-state.start) : 0);
        function stop() {
            state.elapsed = elapsed();
            state.start = 0;
            state.last = null;
            raw = undefined;
            persist();
        }
        function change(fresh = false) {
            error = '';
            confirming = 0;
            reset.textContent = '重新统计';
            if (state?.start && !fresh) {
                sample();
                if (state?.start) stop();
            } else {
                try {
                    const save = pcSave();
                    const owner = trainerKey(save);
                    const last = pcIncomeFrame(save, gameBuild().build);
                    if (!state || fresh || owner !== state.owner) {
                        state = {owner,elapsed:0,xp:0,skipped:0,earned:0,other:0,balance:0,shiny:0,seen:0,battles:0,caught:0,
                            restarts:0,items:Object.create(null)};
                    }
                    state.start = Date.now();
                    state.last = last;
                    raw = undefined;
                    persist();
                } catch (e) { error = e.message; }
            }
            render();
        }
        function sample() {
            if (!state) return;
            try {
                const latest = localStorage.getItem(SAVE_KEY);
                if (latest === raw) return;
                if (latest == null) throw Error('本机存档暂不可读，已暂停。');
                const save = pcSnapshot(latest);
                if (trainerKey(save) !== state.owner) {
                    state = null;
                    try {sessionStorage.removeItem(id);} catch {}
                    error = '训练家已切换，请重新开始统计。';
                    return;
                }
                if (!state.start) return;
                pcIncomeDiff(state, pcIncomeFrame(save,gameBuild().build));
                raw = latest;
                persist();
            } catch (e) { stop(); error = e.message; }
        }
        function render() {
            const ms = elapsed();
            const duration = pcDuration(ms);
            automation.incomeBadge = state?.start ? '计时 ' + duration : state ? '已暂停' : '';
            if (view.hidden || !view.getClientRects().length) return;
            time.textContent = state ? duration : '';
            toggle.textContent = !state ? '开始统计' : state.start ? '暂停统计' : '继续统计';
            reset.hidden = !state;
            status.textContent = error || (!state ? '开始后统计金币、经验、路闪、道具和章节重开。' :
                (state.start ? '统计中' : '已暂停') + (ms < 60000 ? ' · 满 1 分钟后显示时均' : ' · 时均按实际计时折算') +
                (state.skipped ? ' · ' + state.skipped + ' 次经验变化未计' : '') + (saved ? '' : ' · 存储不足，刷新可能丢失本次记录'));
            table.replaceChildren(); loot.replaceChildren();
            if (!state) return;
            const rate = value => ms < 60000 ? '—' : (value * 3600000 / ms).toLocaleString('zh-CN',{maximumFractionDigits:1});
            const add = (label,n) => table.append(element('span', label),element('b', amount(n)),element('span',rate(n)));
            table.append(element('span','本轮收益'),element('span','合计'),element('span','每小时'));
            for (const [label,k] of [['金币收入','earned'],['其他金币','other'],['金币净变化','balance'],['经验估算','xp'],['战斗','battles'],
                ['捕获','caught'],['遇到路闪','seen'],['捕获路闪','shiny'],['章节重开','restarts']]) add(label,state[k]);
            const items = Object.entries(state.items).sort((a,b)=>b[1]-a[1]);
            add('道具入库',items.reduce((n,[,v])=>n+v,0));
            if (items.length) {
                loot.append(element('strong','道具明细'));
                for (const [key,n] of items) {
                    const row = element('div',undefined,'home-line');
                    row.append(element('span',pcItem(key)),element('span',amount(n) + ' 件 · 时均 ' + rate(n)));
                    loot.append(row);
                }
            }
        }
        document.addEventListener('click', event => {
            if (!state?.start || !event.target?.closest?.('button[data-restart]:not(:disabled)')) return;
            state.restarts++;
        },true);
        const tick = () => { sample(); render(); };
        pcWhenVisible(view, tick);
        setInterval(()=>{if (!document.hidden && state?.start) tick();},5000);
        document.addEventListener('visibilitychange',()=>{ if (state?.start) { tick(); if (state) persist(); } });
        window.addEventListener('pagehide',()=>{ if (state?.start) { sample(); if (state) persist(); } });
        tick();
    }

    // Favorites save stable UIDs. Applying a team always goes through the game's own selector.
    function mountTeamShelf(view, automation) {
        const info = element('p', '', 'muted');
        const label = element('input', undefined, 'trade-input');
        label.placeholder = '阵容名称（选填）';
        label.maxLength = 32;
        label.setAttribute('aria-label','阵容名称');
        const toolbar = element('div', undefined, 'toolbar');
        const status = element('p', '', 'muted');
        status.setAttribute('role','status');
        const list = element('div');
        let translated;
        const titleOf = id => {
            const n = pcName(id);
            if (!n.startsWith('#') || !translated) return n;
            const root = pcDexNumber(id);
            const legend = {17201:'刺刺耳皮丘',64601:'暗黑酋雷姆',64602:'焰白酋雷姆',72001:'解放胡帕'};
            return legend[id] || translated[id] || (translated[root] ?
                (isMegaDexId(id) ? '超级' : '') + translated[root] + (id===root?'':' #'+id) : n);
        };
        const key = save => 'pokecatch-plugin.teams.v1.' + trainerKey(save);
        const equals = (a,b) => Array.isArray(a) && a.length === b.length && a.every((v,i)=>v===b[i]);
        const currentPicker = () => openElitePicker?.picker?.matches('#evt-pick.open') ? openElitePicker : null;
        const slots = picker => Array.from(picker.querySelectorAll('#evt-team .slot.filled[data-uid]'),slot=>slot.dataset.uid);
        const scope = picker => !picker ? 'adventure' : picker.daily ? 'daily' : 'challenge';
        const titles = {adventure:'冒险',challenge:'挑战',daily:'每日团体战'};
        const read = save => {
            const data = JSON.parse(localStorage.getItem(key(save)) || '[]');
            if (!Array.isArray(data)) throw Error('无法读取本机收藏。');
            return data.filter(row=>row && titles[row.kind] && Array.isArray(row.members) && row.members.length);
        };
        const set = (save,rows) => localStorage.setItem(key(save), JSON.stringify(rows));
        const byId = save => {
            const map = new Map(pcRoster(save).map(m=>[m.uid,m]));
            for (const c of loanSnapshot(save) || []) {
                const uid = 'f:' + c.from + ':' + c.u;
                map.set(uid, {...c,uid});
            }
            return map;
        };
        const names = row => row.members.map(m=>(m.shiny?'✦':'') + titleOf(m.id)+(friendUID(m.uid)?'（借）':'')).join(' → ');
        let shown, undo, busy = false;
        const capture = pcButton('收藏当前队伍', () => guard(()=>collect(currentPicker())));
        const revert = pcButton('还原原队', () => guard(() => {
            if (automation.owner) throw Error('请先停止自动任务再换队。');
            const picker = currentPicker();
            if (picker && picker.canUndo?.()) {
                picker.undoTeam();
                return picker.undoMessage();
            }
            if (picker || !undo) throw Error('请回到换队时的配队页。');
            const save = pcSave();
            if (trainerKey(save) !== undo.owner || !equals(save.team,undo.after)) throw Error('当前队伍已变化，已保留现有阵容。');
            swapAdventure(save, undo.prior, false);
            undo = null;
            return '已还原冒险原队。';
        }), 'pc-outline');
        toolbar.append(capture,revert,pcButton('刷新',()=>{status.textContent='';render();},'pc-outline'));
        view.append(info,label,toolbar,status,list);
        function guard(work) {
            if (busy) return;
            try { status.textContent = work() || ''; }
            catch(error) { status.textContent = error.message; }
            render();
        }
        function collect(picker) {
            const save = pcSave();
            const kind = scope(picker);
            if (picker && (picker !== currentPicker() || picker.busy())) throw Error('等待配队完成后再收藏。');
            if (!picker && document.querySelector('#evt-pick.open')) throw Error('请打开支持的挑战配队页，或先关闭当前配队页。');
            const ids = picker ? slots(picker.picker) : save.team;
            if (!ids?.length || ids.length>6 || new Set(ids).size!==ids.length) throw Error('当前没有可收藏的有效队伍。');
            if (!picker && !save.teamSets?.list?.some(s=>equals(s,ids))) throw Error('请先在游戏「队伍」页保存当前冒险队。');
            const map = byId(save);
            const members = ids.map(uid=>{
                const m = map.get(uid);
                if (!m) throw Error(friendUID(uid)?'请先在游戏好友页刷新借用名单。':'队员未在仓库中，请等待存档更新。');
                return {uid,id:m.id,shiny:!!m.shiny,...(friendUID(uid)?{since:m.since}:{})};
            });
            const rows = read(save);
            const dup = rows.findIndex(r=>r.kind===kind && equals(r.members.map(m=>m.uid),ids));
            const name = (!view.hidden && label.value.trim()) || rows[dup]?.name ||
                (picker ? titleOf(picker.id) : '冒险队') + ' · ' + titleOf(members[0].id);
            if (dup>=0) rows.splice(dup,1);
            rows.unshift({kind,name,members,at:Date.now()});
            set(save,rows);
            label.value = '';
            return '已收藏「' + name + '」，可在插件的「阵容收藏」中调用。';
        }
        // The adventure team slots are kept by the game. Never overwrite a modified preset.
        function swapAdventure(save, ids, remember) {
            const before = save.team || [];
            if (equals(before,ids)) return;
            const index = team => save.teamSets?.list?.findIndex(a=>equals(a,team)) ?? -1;
            const next = index(ids), prev = index(before);
            if (next<0 || prev<0 || !before.length) throw Error('游戏队伍槽已变化，请先在队伍页确认并重新收藏。');
            if (save.link || save.adv?.zone || save.adv?.event || save.adv?.league || save.adv?.tower)
                throw Error('请先结束特殊挑战或地区联动，再切换冒险队。');
            const slot = n=>document.querySelector('#screen-team.active #team-sets button[data-set="'+n+'"]:not(.ts-free):not(:disabled)');
            if (!slot(prev)?.classList.contains('on') || !isVisible(slot(next))) throw Error('请先打开游戏「队伍」页并确认原队已保存。');
            slot(next).click();
            if (!equals(pcSave().team, ids)) {
                if (slot(next)?.classList.contains('on')) slot(prev)?.click();
                throw Error(equals(pcSave().team,before)?'游戏未接受该队，已保留原队。':'队伍未完全切换，请检查游戏队伍页。');
            }
            if (remember) undo = {owner:trainerKey(save),prior:before,after:ids};
        }
        async function apply(row) {
            if (busy) return;
            busy = true;
            const picker = currentPicker();
            const owner = shown;
            try {
                if (row.kind!==scope(picker)) throw Error('请先打开对应的'+titles[row.kind]+'配队页。');
                if (automation.owner) throw Error('请先停止自动任务再换队。');
                const ids = row.members.map(m=>m.uid);
                if (ids.length>6 || new Set(ids).size!==ids.length) throw Error('阵容已失效，请重新收藏。');
                const guests = row.members.filter(m=>friendUID(m.uid));
                const before = picker && slots(picker.picker);
                if (guests.length) {
                    if (!picker?.allowBorrow?.()) throw Error('当前模式未允许借用好友。');
                    status.textContent = '核对好友借用资格…';
                    await ensureFriends();
                    if (lastRefreshFailed) throw Error('好友名单未能刷新，请稍后再试。');
                }
                const save = pcSave();
                if (view.hidden || view.closest('.panel').hidden || picker !== currentPicker() ||
                    owner!==trainerKey(save) || automation.owner || picker?.busy() ||
                    (guests.length && !picker?.allowBorrow?.()) || (picker && !equals(slots(picker.picker),before)))
                    throw Error('页面或阵容已变化，请重新确认。');
                if (guests.length>(picker?.daily?4:1) || (picker?.daily && ids.length-guests.length>2))
                    throw Error('阵容与当前挑战人数规则不符。');
                const map = byId(save);
                const {year,month,day} = parisDateParts(undergroundNow());
                const dayKey = [year,month,day].join('-');
                const used = save.fl?.day===dayKey ? Object.keys(save.fl.used || {}) : [];
                const perFriend = new Map();
                for (const guest of guests) {
                    const from = map.get(guest.uid)?.from;
                    const total = (perFriend.get(from) ?? used.filter(id=>id.startsWith('f:'+from+':')).length)+1;
                    if (total>3) throw Error('好友借用资格不足，当前队伍超过同一好友每日 3 只的额度。');
                    perFriend.set(from,total);
                }
                for (const m of row.members) {
                    const live = map.get(m.uid);
                    if (!live || live.id!==m.id || !!live.shiny!==m.shiny)
                        throw Error(titleOf(m.id)+' 已变化或不可用，已保留原阵容。');
                    if (friendUID(m.uid) && (m.since!==live.since ||
                        !sameLoan(save,{...live,rank:live.rank||0,taste:JSON.stringify(live.taste??null)},[year,month,day].join('-')))) {
                        throw Error('好友借用资格发生变化，请重新选择。');
                    }
                }
                if (!picker) {
                    if (document.querySelector('#evt-pick.open')) throw Error('请先关闭其他配队页。');
                    swapAdventure(save, ids, true);
                } else {
                    const numbers = Object.fromEntries(Array.from(map, ([uid,m])=>[uid,pcDexNumber(m.id)]));
                    setPickerTeam(picker.picker,ids,numbers,{verifyGuests:true});
                    picker.remember(before,ids,numbers);
                    picker.status('已上阵收藏「'+row.name+'」。');
                }
                status.textContent = '已上阵「'+row.name+'」，未开始战斗。';
            } catch(error) { status.textContent = error.message; }
            finally { busy=false; render(); }
        }
        function render() {
            list.replaceChildren();
            const picker = currentPicker();
            capture.textContent = picker?'收藏当前挑战队':'收藏当前冒险队';
            revert.hidden = !(picker ? picker.canUndo?.() : undo);
            info.textContent = picker ? '收藏或调用当前配队窗口的阵容。借用成员上阵前会重新核对。' :
                '冒险队按游戏已保存的队伍槽切换。挑战阵容请在对应的游戏配队窗口调用。';
            try {
                const save = pcSave();
                shown = trainerKey(save);
                if (undo && undo.owner!==shown) {undo=null;revert.hidden=true;}
                const rows = read(save);
                if (!rows.length) list.append(element('p','还没有收藏，选好队员后点击上方收藏。','muted'));
                for (const [i,row] of rows.entries()) {
                    const group = element('section',undefined,'pc-list');
                    const del = pcButton('删除', () => {
                        if(del.textContent==='删除') {del.textContent='确认删除';return;}
                        guard(()=>{
                            const current=pcSave(), fresh=read(current);
                            if (trainerKey(current)!==shown || fresh[i]?.at!==row.at) throw Error('收藏已变化，请重试。');
                            fresh.splice(i,1); set(current,fresh);return '已移除收藏。';
                        });
                    },'pc-outline');
                    const tools = element('div',undefined,'toolbar');
                    tools.append(pcButton('上阵',()=>apply(row)),del);
                    group.append(element('strong',titles[row.kind]+' · '+row.name),element('p',names(row),'muted'),tools);
                    list.append(group);
                }
            } catch(error){ status.textContent=error.message; }
        }
        pcWhenVisible(view,()=>{
            status.textContent='';
            render();
            if (translated || window.I18N_DATA?.['zh-Hans']?.pokemon?.[1]) return;
            const url = DEX_BUILDS.get(gameBuild().build)?.names;
            if (url) undergroundTeamNames(url).then(names=>{
                if (names[1]) {translated = names;if (!view.hidden && !busy) render();}
            }).catch(()=>{});
        });
        return collect;
    }

    function pcShinyReport(bundle, names, save, now, build) {
        if (!['c66a5bfb29', '4953f74968', 'dcec7d513c', '69ed3ef602', '9cd34683c1', 'cd5ebdd3b7', '60316f0bbb', '443c0fff1a', 'a01ad7ce1a'].includes(build)) throw Error('当前版本的进化条件尚未核对。');
        if (!Number.isInteger(save.adv?.unlocked) || !save.dex) throw Error('请先进入冒险并保存。');
        const data = undergroundPortableData(bundle, save, now);
        const {forms, dex, evolutions, story} = data;
        const {chapters, trades, conditions, zonePool, vivillonGroups} = localDexMap(bundle, save, now, data, build);
        const literal = marker => {
            const index = bundle.indexOf(marker);
            if (index < 0) throw Error('无法读取进化条件。');
            return data.readAt(index + marker.length);
        };
        const timed = literal(',TIME_EVOLUTIONS:'), flip = literal(',FLIP_EVOLUTIONS:');
        const all = pcRoster(save);
        const team = new Set([...(save.team || []), ...(save.road || [])]);
        const inParty = new Set(all.filter(m=>team.has(m.uid)).map(m=>m.id));
        const roster = all.filter(m=>m.shiny && !m.lent);
        const got = shinyFamilyDex(save.dex,build);
        const runtime = {FORMS:forms, Game:{DEX:dex}};
        const translate = value => window.I18N?.['zh-Hans']?.[value] || names.forms?.[value] || value;
        const regional = id => story.REGIONS.find(r=>id>=r.dex[0] && id<=r.dex[1]);
        const baseId = id => id>20100 && id<=20127 ? 201 : forms.baseOf(id);
        const label = id => {
            if (id>=20101 && id<=20127) return (names[201] || '未知图腾')+' · '+(id<=20125?String.fromCharCode(65+id-20100):id===20126?'!':'?');
            const full = simulationName(runtime,names,id);
            if (forms.isForm(id) && !forms.isMega(id) && !names[id] && full===dex[id]?.name && names[baseId(id)])
                return names[baseId(id)]+'（'+(translate(dex[id]?.form)||'#'+id)+'）';
            return full;
        };
        const rows = new Map();
        const make = (id,base,form) => {
            const r = regional(base);
            if (!r || !dex[id]) return;
            rows.set(id,{id,base,form,region:r.key,name:label(id),got:got.has(id),
                methods:[],ready:[],legend:!!(dex[base].legendary || dex[base].mythical)});
        };
        for (const id of Object.keys(dex).map(Number)) {
            if (regional(id)) make(id,id,false);
            else if (forms.isForm(id) || (id>=20101 && id<=20127)) make(id,baseId(id),true);
        }
        function add(id, kind, text, priority = 0) {
            const row = rows.get(+id);
            if (!row || row.got) return;
            if (!row.methods.some(v=>v.text===text)) row.methods.push({kind,text,priority});
        }
        const night = isSpecialNight(save,now);
        const chapter = chapters[save.adv.chapter];
        const current = save.adv.nodes?.[save.adv.node];
        const step = chapter?.steps.find(s=>s.name===current?.name);
        const sky = step && current?.name ? conditions(step,save.adv.chapter).weather : null;
        const busy = new Set((save.candy?.run?.mons||[]).map(m=>m.src));
        const female = new Map(forms.LIST.filter(f => f.female).map(f => [f.base, f.id]));
        const seed = (save.trainer?.since ?? '') + ':' + (save.trainer?.id ?? '');
        const heldShiny = new Set([...roster, ...(save.pension?.mons || []).map(m => m?.mon),
            ...(save.under?.slots || []).flatMap(slot => slot?.mons || []),
            ...(save.worldOuts || []).map(t => t?.mon), save.tradeOut?.mon]
            .filter(m => m?.shiny && !m.lent).map(m => m.id));
        function levelTarget(from, to, mon) {
            if (!mon || (to !== 666 && !female.has(to))) return to;
            const roll = (name, index) => hashRoll(seed + '|' + name + '|e' + mon.uid + '|' + index);
            if (to === 666) {
                const draw = roll('vivillon', 0);
                const pool = vivillonGroups[draw < .6 ? 0 : draw < .9 ? 1 : 2];
                return pool[Math.floor(roll('vivillon', 1) * pool.length)];
            }
            if (female.has(from) || dex[from].female) return to;
            return roll('female', 0) < .5 ? female.get(to) : to;
        }
        for (const [key,rules] of Object.entries(evolutions)) for (const evo of rules) {
            const from = Number(key);
            if (!dex[from]) continue;
            const copies = roster.filter(m=>m.id===from).sort((a,b)=>
                Number(!!a.rank || busy.has(a.uid)) - Number(!!b.rank || busy.has(b.uid)) || b.level-a.level);
            const targets = new Map();
            for (const copy of copies) {
                const to = evo.level ? levelTarget(from, evo.to, copy) : evo.to;
                if (!targets.has(to)) targets.set(to, copy);
            }
            if (!targets.size) targets.set(evo.to, undefined);
            for (const [to, mon] of targets) describeEvolution(from, evo, to, mon);
        }
        function describeEvolution(from, evo, to, mon) {
            const row = rows.get(to);
            if (!row) return;
            if (mon && evo.level && heldShiny.has(to)) {
                // Duplicate blocking can redirect a form, depending on the rest of the family.
                const alternatives = evo.to === 666 ? vivillonGroups.flat() :
                    female.has(evo.to) && !female.has(from) && !dex[from].female ? [evo.to, female.get(evo.to)] : [];
                for (const alt of alternatives) {
                    if (alt !== to && !heldShiny.has(alt)) add(alt, 'evolve',
                        '闪光' + label(from) + ' → Lv.' + evo.level + ' · 初选形态已持有，备选形态需在游戏中确认', 46);
                }
                if (alternatives.length) return;
            }
            if (row.got) return;
            const matches = !!mon && !mon.rank && !busy.has(mon.uid);
            const req = [], missing = [];
            const require = (text,ok) => {req.push(text);if(!ok) missing.push(text);};
            if (evo.level) require('Lv.'+evo.level,mon?.level>=evo.level);
            if (evo.item) require(pcItem(evo.item),Number(save.items?.[evo.item])>0);
            if (timed[evo.to]) require(timed[evo.to]==='night'?'夜晚':'白天',(timed[evo.to]==='night')===night);
            if (evo.party) require(label(evo.party)+'在队',inParty.has(evo.party));
            if (evo.weather) require(evo.weather.map(w=>WEATHER_NAMES[w]||w).join('或'),evo.weather.includes(sky));
            if (flip[evo.to]) require('特殊翻转操作',false);
            if (!regional(row.base)?.open) require('开启'+DEX_REGIONS[row.region],false);
            if (save.link) require('核对联动地区',false);
            if (mon && !matches) missing.push(mon.rank?'前置已升阶':'前置正被占用');
            const text = '闪光'+label(from)+(mon?' Lv.'+mon.level:'（未持有）') + ' → ' +
                (to === evo.to ? '' : label(to) + ' · ') + req.join(' · ');
            const ready = matches && !missing.length && !!(evo.level || evo.item);
            // A form also counts in the national-number view. Never mark other forms ready.
            for (const id of new Set([to,row.base])) {
                const destination = rows.get(id);
                if (!destination || destination.got) continue;
                if (ready) destination.ready.push(text);
                add(id,'evolve',text+(ready?' · 条件已满足':mon && missing.length?' · 还需 '+missing.join('、'):''),ready?100:mon?70:30);
            }
        }
        for (const target of SPECIAL_TARGETS) {
            if (!rows.get(target.id)?.got) add(target.id,'special','特殊获取 · '+target.name+(target.place?' · '+target.place:''),65);
        }
        for (const [,fossils] of Object.entries(data.config.UNDERGROUND?.LOOT?.FOSSILS || {}))
            for (const [id] of fossils) add(id,'other','地下通道 · 化石复活',44);
        for (const [ch,c] of chapters.entries()) {
            if (c.league) continue;
            const open = ch<=save.adv.unlocked && story.REGIONS.some(r=>r.key===(c.reg||'kanto') && r.open);
            for (const node of c.steps) {
                const where = [DEX_REGIONS[c.reg||'kanto'],translate(c.name),translate(node.name)].filter(Boolean).join(' · ');
                if (node.kind==='route' && (node.wild||node.species) && !node.phenom && !node.roamer) {
                    for (const entry of zonePool(node,ch)) {
                        const when = entry.when?.map(w=>WEATHER_NAMES[w] || ({day:'白天',night:'夜晚',morning:'清晨'})[w] || translate(w)).join('、');
                        const usable = open && entry.on && !(node.once && save.adv.gifts?.[node.once]);
                        const line = where+' · '+(!open ? '章节未开放' : usable ? '可遇到' : when || '需满足遭遇条件');
                        add(entry.id,'wild',line,usable?55+Math.min(8,(entry.pct||0)*10):20);
                        if (baseId(entry.id)!==entry.id) add(baseId(entry.id),'wild',line,usable?54:19);
                    }
                }
                if (node.kind==='static' && !node.nocatch && !node.reward) add(node.id,'other','固定遭遇 · '+where,31);
                if (node.kind==='egg') for (const id of [].concat(node.id)) add(id,'egg','剧情蛋 · '+where,30);
                for (const item of Object.keys(node.loot || {})) if (item.startsWith('egg:')) add(item.slice(4),'egg','蛋 · '+where,30);
                if (node.kind==='heal') for (const [from,id] of trades[node.name] || [])
                    add(id,'other','游戏内交换 · '+where+' · '+label(from),24);
            }
        }
        for (const row of rows.values()) {
            if (row.got) continue;
            if (row.legend) add(row.id,'legend','传说或幻之宝可梦 · 查看对应异色挑战或活动开放条件',52);
            if (forms.isMega(row.id)) add(row.id,'mega','闪光'+label(row.base)+' · 查看异色超级石与进化条件',75);
            else if (row.form && !row.methods.length) add(row.id,'other',label(row.base)+'的特殊形态 · 查看游戏形态条件',30);
            if (!row.methods.length) add(row.id,'other','本次未查到固定来源，请核对游戏图鉴或世界交换。');
            row.methods.sort((a,b)=>b.priority-a.priority);
        }
        return Array.from(rows.values()).sort((a,b)=>Number(!!b.ready.length)-Number(!!a.ready.length)||a.base-b.base||a.id-b.id);
    }

    function mountShinyHelper(view, openView) {
        const bar = element('div',undefined,'toolbar');
        const region = pcSelect('闪光地区',[['','全部地区'],...Object.entries(DEX_REGIONS)]);
        const read = pcButton('读取闪光图鉴',scan);
        const query = element('input',undefined,'trade-input');
        query.placeholder = '按名称或图鉴编号搜索';
        query.setAttribute('aria-label',query.placeholder);
        const category = pcSelect('图鉴统计范围',[['base','按图鉴编号'],['forms','分支与特殊形态']]);
        const kind = pcSelect('闪光获取方式',[['','全部缺失'],['ready','可直接进化'],['evolve','进化途径'],['wild','野外'],
            ['special','特殊获取'],['legend','传说与幻兽'],['mega','超级进化'],['egg','蛋'],['other','其他']]);
        const filters = element('div',undefined,'toolbar');
        const status = element('p','','muted'), total=element('p'),list=element('div');
        const more = pcButton('继续显示',()=>{limit+=35;render();},'pc-outline');
        const note = element('details');
        note.append(element('summary','如何判断'),element('p','依据闪光图鉴记录。按编号时同编号形态合并，特殊形态可单独看。可直接进化只筛当前持有的闪光前置，核对等级、升阶、道具、昼夜、队友和天气；分支按候选分别列出，不能同时消耗同一只。','muted'),
            element('p','来源列出物种的遭遇或进化途径，不保证该途径能出闪。天气、地区和背包变化后请重读。只提供建议，不消耗宝可梦或道具。','muted'));
        bar.append(region,read);filters.append(category,kind,query);
        status.textContent='读取本机闪光图鉴，查找遗漏及可进化的前置。';
        view.append(bar,status,filters,total,note,list,more);
        filters.hidden=more.hidden=note.hidden=true;
        const tr = {wild:[7,'路闪预测'],special:[3,'特殊获取'],legend:[8,'精英配队'],mega:[4,'超级石'],egg:[0,'孵蛋预测']};
        let owner,report,limit=35,cache;
        async function scan() {
            if (read.disabled) return;
            read.disabled=true;
            list.replaceChildren();total.textContent='';report=null;
            filters.hidden=more.hidden=note.hidden=true;
            status.textContent='正在读取图鉴…';
            try {
                const {build}=gameBuild(), native=DEX_BUILDS.get(build);
                if (!native) throw Error('请刷新游戏后重试，当前构建尚未核对。');
                owner=trainerKey(pcSave());
                if (cache?.build!==build) {
                    cache = await forecastAssets(build, native, status);
                }
                const save=pcSave();
                if (owner!==trainerKey(save)) throw Error('存档已切换，请重新读取。');
                report=pcShinyReport(cache.bundle,cache.names,save,undergroundNow(),build);
                status.textContent='读取于 '+new Date().toLocaleTimeString()+' · 仅统计闪光';
                filters.hidden=note.hidden=false;
                limit=35;
                render();
            } catch (e) {status.textContent=e.message;}
            finally {read.disabled=false;}
        }
        function render() {
            if (!report) return;
            const rows=report.filter(r=>r.form===(category.value==='forms') && (!region.value||r.region===region.value));
            const missing=rows.filter(r=>!r.got), ready=missing.filter(r=>r.ready.length).length;
            const search=query.value.trim().toLowerCase().replace(/^#/,'');
            const results=missing.filter(r=>(!search||r.name.toLowerCase().includes(search)||[String(r.id),String(r.base)].includes(search))&&
                (!kind.value || (kind.value==='ready'? r.ready.length : r.methods.some(m=>m.kind===kind.value))));
            total.textContent='已收集 '+(rows.length-missing.length)+' / '+rows.length+' · 缺 '+missing.length+' · 可进化 '+ready+' · 筛选 '+results.length;
            list.replaceChildren();
            if (!results.length) list.append(element('p',missing.length?'没有匹配的缺失项。':'当前范围的闪光已收集齐。','muted'));
            for (const row of results.slice(0,limit)) {
                const item=element('details',undefined,'pc-list');
                const main=row.methods.find(m=>m.kind===kind.value) || row.methods[0];
                const head=element('summary');
                head.append(element('b','#'+row.id+' '+row.name+(row.ready.length?' · 可进化':'')),
                    element('div',main.text,'muted'));
                item.append(head);
                for(const method of row.methods) if(method!==main) item.append(element('p',method.text,'muted'));
                const links=element('div',undefined,'toolbar');
                for(const key of new Set(row.methods.map(m=>m.kind))) if(tr[key]) {
                    const [i,title]=tr[key];links.append(pcButton(title,()=>openView(i),'pc-outline'));
                }
                if (links.childElementCount) item.append(links);
                list.append(item);
            }
            more.hidden=limit>=results.length;
        }
        for (const control of [category,region,kind,query]) control.addEventListener(control===query?'input':'change',()=>{limit=35;render();});
        pcWhenVisible(view,()=>{
            if (!report) return;
            try { if (owner===trainerKey(pcSave())) return; }catch {}
            report=null;list.replaceChildren();total.textContent='';
            filters.hidden=more.hidden=note.hidden=true;status.textContent='训练家已变化，请重新读取。';
        });
    }

    // All calendar computations use the same save snapshot as the rest of the plugin.
    // Local time controls weather. Paris dates control daily entry and lending limits.
    function dailyPlannerReport(save, now, build, file, cards) {
        const {year, month, day} = parisDateParts(now);
        const date = [year, month, day].join('-');
        const night = isSpecialNight(save, now);
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        const change = new Date(now);
        change.setHours(night ? (change.getHours() < 8 ? 8 : 32) : 20, 0, 0, 0);
        const hour = Math.floor(now / MEGA_HOUR);
        const time = at => [new Date(at).getHours(), new Date(at).getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
        const events = [], raids = [], conditions = [];
        const notify = (kind, key, text) => events.push({kind, key: kind + ':' + key, text});
        const phase = night ? '夜晚' : '白天';
        notify('light', change.getTime(), '已进入' + phase + '，下次切换 ' + time(change));
        const attempts = undergroundAttempts(save, now, build);
        const slots = (save.under?.slots || []).filter(Boolean);
        const idle = Math.max(0, 1 + Math.min(3, save.under?.extra || 0) - slots.length);
        const ready = slots.filter(s => s.recalled != null || (Number.isFinite(s.end) && s.end <= now));
        const ends = slots.filter(s => s.recalled == null && s.end > now).map(s => s.end);
        let trips = attempts ? '剩余 ' + attempts.remaining + '/' + attempts.limit + ' 趟 · 空闲 ' + idle + ' 坑' :
            save.adv.badges?.includes('Forêt') ? '次数待确认' : '需先获得森林徽章';
        if (ready.length) trips += ' · 待领 ' + ready.length + ' 队';
        if (ends.length) trips += ' · 下队 ' + MEGA_WINDOW_FORMAT.format(Math.min(...ends)) + ' 结束';
        for (const s of ready) notify('trip', [s.start,s.end,s.bay ?? s.slot,s.theme].join('/'),
            (UNDERGROUND_THEME_NAMES[s.theme] || '地下通道') + '队伍待领取');

        const used = new Set(Object.keys(save.fl?.day === date ? save.fl.used || {} : {}));
        const spent = new Set([...used, ...Object.keys(save.under?.day === date ? save.under.used || {} : {})]);
        for (const slot of slots) for (const uid of slot.team || slot.mons?.map(m => m.uid) || []) spent.add(uid);
        const lenders = new Map(), listed = new Set();
        for (const offer of cards || []) {
            const {from, u, name, shiny, level} = offer, uid = 'f:' + from + ':' + u;
            if (listed.has(uid)) continue;
            listed.add(uid);
            if (!lenders.has(from)) {
                const count = [...used].filter(id => id.startsWith('f:' + from + ':')).length;
                lenders.set(from, {name: name || '好友', remaining: Math.max(0, 3 - count), count: 0, shiny: 0});
            }
            const person = lenders.get(from);
            if (!spent.has(uid) && +level === 100) {
                person.count++;
                if (shiny) person.shiny++;
            }
        }
        const people = [...lenders.values()].sort((a,b) => Math.min(b.remaining,b.count) - Math.min(a.remaining,a.count));
        const available = people.reduce((total, p) => total + Math.min(p.remaining, p.count), 0);
        const loans = !cards ? '尚无名单，点击刷新好友' :
            !listed.size ? '好友未挂出可借成员' : '今日已借 ' + used.size + ' 只 · 满级候选最多 ' + available + ' 只';

        const live = save.adv.event;
        const daily = save.dayDraw?.day === date ? save.dayDraw : null;
        const activeRaid = live?.raid && live.date === date;
        const region = activeRaid ? live.reg : save.raids?.reroll?.day === date && save.raids.reroll.from === daily?.reg ?
            save.raids.reroll.to : daily?.reg;
        let draw = '进入游戏的团体战页，等今日抽签结果保存';
        if (!save.adv.badges?.includes('Maître') && !save.raids?.ignoreLock) draw = '需先通过关都联盟';
        else if (Object.hasOwn(DEX_REGIONS, region)) {
            const id = file?.day === date && file.raids?.days?.[date]?.[region];
            const label = DEX_REGIONS[region] + (id ? ' · ' + (window.I18N_DATA?.['zh-Hans']?.pokemon?.[id]?.[0] || '#' + id) : '');
            const key = region + '|' + date;
            const doneId = save.raids?.doneBoss?.[key];
            const done = save.raids?.done?.[key] && (!doneId || !id || +id === +doneId);
            draw = label + ' · ' + (done ? '已完成' : activeRaid ? '挑战中' : '未完成') +
                ' · 已投球 ' + (save.raids?.tried?.[key] || 0) + ' 次';
            if (!done && !activeRaid) notify('daily', key, '今日异色团体战 · ' + label);
        }
        const league = megaLeagueDone(save);
        let weekly = '每周二开放（巴黎时间）';
        if (!(league || save.megaRaid?.ignoreLock)) weekly = '需先通过卡洛斯联盟';
        else if (new Date(date + 'T12:00:00Z').getUTCDay() === 2) {
            const boss = LEGEND_MEGA_BUILDS.has(build) && currentMegaRaid(now)?.boss;
            const info = ({71501:[150,'超级超梦 X'],71502:[150,'超级超梦 Y'],73801:[380,'超级拉帝亚斯'],
                73811:[381,'超级拉帝欧斯'],73821:[382,'原始盖欧卡'],73831:[383,'原始固拉多'],
                73841:[384,'超级烈空坐'],77191:[719,'超级蒂安希']})[boss];
            weekly = '今日开放，等待游戏加载首领';
            if (info) {
                const state = save.elite?.[boss];
                const rank = (state?.r || state)?.t || 0;
                const need = !state?.mc?.caught && state?.got?.[1] !== 'capture' ? '普通捕获' :
                    rank < 5 ? '精英 ' + (rank + 1) + ' 阶' : state?.cx?.caught ? '' : '异色捕获';
                const owned = (save.fmt === 2 ? save.mz?.m : save.mons)?.some(m =>
                    (Array.isArray(m) ? m[7]?.id ?? m[1] : m.id) === info[0]) ||
                    save.pension?.mons?.some(m => m.mon?.id === info[0]) ||
                    slots.some(s => s.mons?.some(m => !m.lent && m.id === info[0]));
                weekly = info[1] + ' · ' + (!need ? '已完成' : owned ? need : '需拥有对应的普通形态');
                if (need && owned) notify('daily', date + ':' + boss, '传说超级团体战 · ' + weekly);
            }
        }

        let nextRaid = Infinity;
        if (league && MEGA_ROUTE_BUILDS.has(build)) {
            for (const [key,[chapter,place,weather]] of Object.entries(MEGA_BOSSES)) {
                if (!(chapter <= save.adv.unlocked)) continue;
                const {until, next} = megaRaidWindow(key, save, now, build);
                const missing = ['g','s'].filter(v => !hasMegaStone(save,key,v) && (key !== 'lucarionite' || v === 's'));
                const name = '超级' + MEGA_STONES[key];
                const due = next && next < midnight.getTime();
                if (next) nextRaid = Math.min(nextRaid, next);
                if (!until && !due) continue;
                const period = until ? '至 ' + (until >= midnight.getTime() ? '明日 ' : '') + time(until) :
                    '预计 ' + time(next) + ' 开放';
                const caption = (missing.length ? '缺' + missing.map(v => v === 's' ? '异色' : '普通').join('、') : '已集齐');
                raids.push({name, at: until ? 0 : next, when: until || next, text:
                    period + ' · ' + place + (weather ? ' · ' + weather : '') + ' · ' + caption});
                if (until && missing.length) notify('raid', key + '-' + until, name + ' · ' + place + ' · ' + period);
            }
            raids.sort((a,b) => a.at - b.at || a.when - b.when);
            for (const stone of missingMegaStones(save)) {
                const spot = MEGA_SPOTS[stone.key];
                if (spot?.when && spot.chapter <= save.adv.unlocked && !queuedMegaSpot(save,stone.key) &&
                    !megaSpotWait(stone.key, save, now)) {
                    const text = stone.name + ' · ' + spot.place + '问号 · ' + MEGA_SPOT_CONDITIONS[spot.when];
                    conditions.push({text, index:4});
                    notify('weather', stone.key + ':' + (spot.when === 'night' ? change.getTime() : hour), text);
                }
                const rainy = MEGA_WILD[stone.key]?.[2].find(([chapter,,,when]) => {
                    if (when !== 'rain' || chapter > save.adv.unlocked) return false;
                    const override = megaRoamingWeather(chapter, save, now);
                    return override ? override === 'rain' : !megaWildWait(chapter, when, save, now);
                });
                if (rainy) {
                    const text = stone.name + ' · ' + rainy[1] + '雨天野怪';
                    conditions.push({text, index:4});
                    notify('weather', stone.key + ':' + hour, text);
                }
            }
        }
        const warehouse = specialWarehouse(save);
        let desert = '仓库数据待确认';
        if (warehouse && SPECIAL_BUILDS.has(build)) {
            for (const target of SPECIAL_TARGETS) {
                if (target.id !== 637 && !target.skies && !target.timing && target.id !== 442) continue;
                const rule = specialAvailability(target, save, now, warehouse);
                if (target.id === 637) {
                    desert = rule.acquired ? '已获取' : rule.available || (rule.reason === '等待烈日' ?
                        desertForecast(target, save, now) : rule.reason);
                    if (rule.destination) notify('desert', hour, '火神蛾 · 荒野名胜区烈日 · ' + rule.available);
                } else if (rule.destination && rule.destination.spiritombStage !== 'souls') {
                    const text = target.name + ' · ' + (rule.place || target.place);
                    conditions.push({text,index:3});
                    notify('weather', target.id + ':' + (target.skies ? hour : change.getTime()), text);
                }
            }
        }
        const active = raids.filter(r => !r.at).length;
        const badge = ready.length ? ready.length + ' 队待领' : active ? active + ' 场开放' :
            conditions.length ? conditions.length + ' 项可刷' : attempts ? '余 ' + attempts.remaining + ' 趟' : '';
        return {date, phase, switchAt:time(change), trips, loans, people, draw, weekly, raids, active, league,
            nextRaid:Number.isFinite(nextRaid) ? MEGA_WINDOW_FORMAT.format(nextRaid) : '', conditions, desert, events, badge};
    }

    function mountDailyPlanner(view, automation, openView) {
        const settingsKey = 'pokecatch-plugin.daily-alerts.v1';
        const filters = {trip:'通道待领', daily:'每日与传说团战', raid:'缺石的超级团战',
            desert:'火神蛾烈日', weather:'天气与时段达标', light:'昼夜切换'};
        const prefs = {enabled:false, trip:true, daily:true, raid:true, desert:true, weather:true, light:false, desktop:false};
        const stored = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
        const saved = stored(settingsKey);
        for (const name of Object.keys(prefs)) if (typeof saved?.[name] === 'boolean') prefs[name] = saved[name];
        const style = element('style', `
            .dp-card { border-radius:12px; background:var(--card); padding:10px 12px; margin-bottom:10px; }
            .dp-row { display:flex; align-items:center; justify-content:space-between; gap:8px; }
            .dp-row > button { color:var(--mint); background:none; font-size:12px; min-height:34px; flex:none; padding:4px 9px; }
            .dp-card p { margin:4px 0; line-height:1.55; }
            .dp-card b, .dp-row strong { font-size:14px; }
            .dp-list > div { padding:7px 0; font-size:13px; }
            .dp-list > div + div { border-top:1px solid var(--line); }
            .dp-list .notice { font-weight:600; }
            .dp-list .muted { font-size:12px; line-height:1.6; }
            .dp-options { display:grid; grid-template-columns:1fr 1fr; column-gap:8px; }
            .dp-options label, .dp-enabled { display:flex; align-items:center; gap:6px; font-size:12px; cursor:pointer; min-height:34px; }
            .dp-options input, .dp-enabled input { flex:none; width:16px; height:16px; margin:0; }
            .dp-card summary { min-height:32px; line-height:32px; font-size:13px; }
            .dp-card details { margin:1px 0; }
            .dp-alert { pointer-events:none; display:flex; align-items:center; gap:8px; position:fixed; top:max(10px,env(safe-area-inset-top));
                left:50%; transform:translateX(-50%); width:max-content; max-width:calc(100vw - 42px); overflow-wrap:anywhere;
                background:#16322f; border:1px solid #63af9a; color:#e5fff6; border-radius:13px; padding:8px 10px 8px 14px;
                font:13px/1.5 "Segoe UI","Microsoft YaHei",system-ui,sans-serif; box-shadow:0 4px 16px #09141966; z-index:5; }
            .dp-alert button { pointer-events:auto; flex:none; border:0; background:transparent; padding:4px; color:#92ecc6; }
            .dp-alert svg { stroke:currentColor; width:19px; height:19px; fill:none; stroke-width:2; }
        `);
        const button = (label, action) => {
            const node = element('button', label);
            node.type = 'button';
            node.addEventListener('click', action);
            return node;
        };
        const line = (box, title, action, handler) => {
            const row = element('div', undefined, 'dp-row');
            const heading = element('strong', title);
            row.append(heading);
            if (action) row.append(button(action, handler));
            box.append(row);
            return heading;
        };
        const message = (box, cls = 'muted') => {
            const node = element('p', '', cls);
            box.append(node);
            return node;
        };
        const details = (box, title) => {
            const panel = element('details');
            const head = element('summary', title);
            const list = element('div', undefined, 'dp-list');
            panel.append(head, list);
            box.append(panel);
            return {panel, head, list};
        };
        const write = (node, text) => { if (node.textContent !== text) node.textContent = text; };
        const list = (node, rows) => {
            const stamp = JSON.stringify(rows);
            if (stamp === node._stamp) return;
            node._stamp = stamp;
            node.replaceChildren(...rows.map(([text, sub, active]) => {
                const row = element('div');
                row.append(element('span', text, active ? 'notice' : ''));
                if (sub) row.append(element('div', sub, 'muted'));
                return row;
            }));
        };
        view.append(style);
        const top = line(view, '每日待办', '重新读取', () => update(true));
        top.style.marginRight = 'auto';
        top.after(button('提醒', () => controls.scrollIntoView({block:'start'})));
        const clock = message(view);
        const warning = message(view, 'notice');
        const planner = element('div');
        view.append(planner);
        const card = () => {
            const node = element('div', undefined, 'dp-card');
            planner.append(node);
            return node;
        };
        const tasks = card();
        line(tasks, '地下通道', '看通道', () => openView(2));
        const trips = message(tasks);
        line(tasks, '好友借用');
        const loans = message(tasks);
        const refresh = button('刷新好友', async () => {
            refresh.disabled = true;
            refresh.textContent = '读取中…';
            try { await ensureFriends(); }
            finally {
                refresh.disabled = false;
                refresh.textContent = '刷新好友';
                update(true);
            }
        });
        loans.previousElementSibling.append(refresh);
        const lenders = details(tasks, '按好友查看今日额度');
        lenders.list.before(element('p', '每名好友最多借 3 只。同一只每天限借一次。候选已扣除已用和在途成员，地区限制等以配队时的核对为准。', 'muted'));
        line(tasks, '每日异色团体战');
        const draw = message(tasks);
        draw.title = '请在游戏的每日异色团体战队伍页使用一键配队。';
        line(tasks, '传说超级团体战', '去配队', () => openView(8));
        const weekly = message(tasks);
        const raids = card();
        line(raids, '今日超级团体战', '看超级石', () => openView(4));
        const raidState = message(raids), raidList = element('div', undefined, 'dp-list');
        raids.append(raidList);
        const upcoming = details(raids, '稍后开放');
        const special = card();
        line(special, '火神蛾', '特殊获取', () => openView(3));
        const desert = message(special);
        const targets = details(special, '当前满足条件的目标');
        const controls = element('div', undefined, 'dp-card');
        view.append(controls);
        const on = element('div', undefined, 'dp-row');
        on.append(element('strong', '限时提醒'));
        const options = element('div', undefined, 'dp-options');
        const choices = new Map();
        function option(name, title) {
            const label = element('label'), box = element('input');
            box.type = 'checkbox';
            box.checked = prefs[name];
            box.dataset.alert = name;
            label.append(box, title);
            choices.set(name, box);
            return label;
        }
        const master = option('enabled', '开启提醒');
        master.className = 'dp-enabled';
        on.append(master);
        controls.append(on, options);
        for (const [name, title] of Object.entries(filters)) options.append(option(name, title));
        const supportsDesktop = typeof window.Notification === 'function' && !!window.isSecureContext;
        if (supportsDesktop) options.append(option('desktop', '同时通知桌面'));
        const notice = message(controls);
        notice.textContent = '开启后，当前满足或新满足的条件每个时段提醒一次。游戏页面需保持打开，后台可能延迟。';
        const feedback = message(controls, 'notice');
        const records = details(controls, '最近提醒');
        const banner = element('div', undefined, 'dp-alert');
        banner.setAttribute('role','status');
        const bannerText = element('span');
        let timer;
        function dismiss() {
            clearTimeout(timer);
            banner.hidden = true;
            automation.reminder = '';
        }
        const close = button('', dismiss);
        close.setAttribute('aria-label', '关闭提醒');
        close.append(panelIcon('close'));
        banner.append(bannerText, close);
        dismiss();
        const root = view.getRootNode();
        (root.host ? root : document.body).append(banner);
        function syncOptions() {
            for (const [name, box] of choices) {
                box.disabled = name !== 'enabled' && !prefs.enabled;
                box.checked = prefs[name];
            }
            if (!prefs.enabled) dismiss();
        }
        syncOptions();
        controls.addEventListener('change', async event => {
            const box = event.target, name = box.dataset.alert;
            if (!choices.has(name)) return;
            feedback.textContent = '';
            if (name === 'desktop' && box.checked) {
                let allowed = false;
                try { allowed = (await window.Notification.requestPermission()) === 'granted'; } catch {}
                if (!allowed) {
                    box.checked = false;
                    feedback.textContent = '未获桌面通知权限，仍会在游戏内提醒。';
                }
            }
            prefs[name] = box.checked;
            try { localStorage.setItem(settingsKey, JSON.stringify(prefs)); }
            catch { feedback.textContent = '无法保存设置，本次页面内仍生效。'; }
            syncOptions();
            update(true);
        });

        let recordKey = '', log = [], phaseKey = '', activeAlerts = [];
        function alert(report, now, owner) {
            const key = settingsKey + '.log.' + owner;
            if (key !== recordKey) { recordKey = key; log = []; phaseKey = ''; activeAlerts = []; dismiss(); }
            const storedLog = stored(recordKey);
            if (Array.isArray(storedLog?.rows)) {
                log = storedLog.rows.filter(e => e && typeof e.text === 'string' && Number.isFinite(e.at)).slice(0, 48);
                if (Array.isArray(storedLog.active)) activeAlerts = storedLog.active;
            }
            const phase = report.events.find(e => e.kind === 'light')?.key;
            const fresh = report.events.filter(e => prefs.enabled && prefs[e.kind] && !activeAlerts.includes(e.key) &&
                !log.some(row => row.key === e.key) &&
                (e.kind !== 'light' || (phaseKey && phase !== phaseKey)));
            phaseKey = phase;
            if (fresh.length) {
                log = [...fresh.map(({key, text}) => ({key, text, at:now})), ...log].slice(0,48);
                activeAlerts = report.events.filter(e => activeAlerts.includes(e.key) || fresh.includes(e)).map(e => e.key);
                try { localStorage.setItem(recordKey, JSON.stringify({rows:log, active:activeAlerts})); }
                catch { feedback.textContent = '无法保存提醒历史，刷新页面后可能再次提醒。'; }
                bannerText.textContent = fresh[0].text + (fresh.length > 1 ? '，共 ' + fresh.length + ' 项提醒' : '');
                banner.hidden = false;
                clearTimeout(timer);
                automation.reminder = '提醒 · ' + fresh.length + ' 项';
                timer = setTimeout(dismiss, 9000);
                if (supportsDesktop && prefs.desktop && window.Notification.permission === 'granted') {
                    try {
                        const system = new window.Notification('PokéCatch · 限时提醒',
                            {body: bannerText.textContent, tag:'pokecatch-daily-alerts', silent:true});
                        setTimeout(() => system.close(), 12000);
                    } catch { feedback.textContent = '此浏览器暂不支持桌面提醒，已在页面内显示。'; }
                }
            }
            write(records.head, '最近提醒 · ' + log.length + ' 条');
            list(records.list, log.length ? log.map(item => [item.text, MEGA_WINDOW_FORMAT.format(item.at)]) : [['暂无提醒']]);
        }
        function render(r) {
            write(top, r.date + ' · ' + r.phase);
            write(clock, '每日按巴黎日期重置 · 时段为本地时间 · ' + r.switchAt + ' 切换昼夜');
            write(trips, r.trips);
            write(loans, r.loans + (lastRefreshFailed ? ' · 刷新失败，名单可能过期' : ''));
            lenders.panel.hidden = !r.people.length;
            list(lenders.list, r.people.map(p => [p.name + ' · 剩余 ' + p.remaining + '/3',
                '未占用的满级成员 ' + p.count + ' 只，含闪光 ' + p.shiny + ' 只']));
            write(draw, r.draw);
            write(weekly, r.weekly);
            write(raidState, !r.league ? '需先通过卡洛斯联盟' : r.raids.length ?
                '当前 ' + r.active + ' 场 · 今日稍后 ' + (r.raids.length - r.active) + ' 场 · 每种首领列最近时段' :
                '今日暂无剩余时段' + (r.nextRaid ? ' · 下次预计 ' + r.nextRaid : ''));
            list(raidList, r.raids.filter(x => !x.at).map(x => [x.name, x.text, true]));
            upcoming.panel.hidden = r.raids.length === r.active;
            list(upcoming.list, r.raids.filter(x => x.at).map(x => [x.name, x.text]));
            write(desert, r.desert);
            write(targets.head, '天气与时段达标 · ' + r.conditions.length + ' 项');
            list(targets.list, r.conditions.length ? r.conditions.map(c => [c.text,c.index === 3 ? '特殊获取' : '超级石获取']) :
                [['暂无符合条件的未收集目标']]);
        }
        let lastRaw, data, lastCheck = -Infinity, lastReport, seenList = -1;
        const panel = view.closest('.panel');
        const visible = () => !view.hidden && !panel?.hidden;
        function update(force = false) {
            if (document.hidden && !(supportsDesktop && prefs.desktop && prefs.enabled && window.Notification.permission === 'granted')) return;
            const open = visible();
            if (!force && !open && !prefs.enabled && (panel?.hidden || panel?.querySelector('.plugin-menu')?.hidden)) return;
            let now = Date.now();
            if (!force && now >= lastCheck && now - lastCheck < (open ? 15000 : 45000)) return;
            try {
                now = undergroundNow();
                const raw = localStorage.getItem(SAVE_KEY);
                const {build,problem} = gameBuild();
                if (problem || !raw) throw Error(problem || '未找到游戏存档，请先进入游戏。');
                const changed = raw !== lastRaw;
                if (changed) {
                    data = pcSnapshot(raw);
                    lastRaw = raw;
                }
                if (!data?.adv || !Number.isSafeInteger(data.adv.unlocked)) throw Error('等待本地冒险存档。');
                const owner = trainerKey(data);
                const file = stored('pokecatch.dayfile');
                const stamp = [build,Math.floor(now / 60000),file?.day,file?.mega?.boss].join('/');
                if (force || changed || !lastReport || seenList !== friendRevision || lastReport.stamp !== stamp) {
                    lastReport = dailyPlannerReport(data, now, build, file, loanSnapshot(data));
                    lastReport.stamp = stamp;
                    seenList = friendRevision;
                }
                automation.dailyBadge = lastReport.badge;
                planner.hidden = false;
                warning.hidden = true;
                if (open) render(lastReport);
                if (owner && (open || prefs.enabled)) alert(lastReport, now, owner);
                else if (!owner) { dismiss(); list(records.list, []); records.head.textContent = '等待训练家资料'; }
            } catch (error) {
                planner.hidden = true;
                warning.hidden = false;
                write(warning, error?.message || '暂时无法读取每日待办。');
                write(top, '每日待办');
                write(clock, '');
                automation.dailyBadge = '';
                records.panel.hidden = true;
                lastReport = null;
                dismiss();
            }
            records.panel.hidden = planner.hidden;
            lastCheck = now;
        }
        const onOpen = () => {
            if (!panel?.hidden && (visible() || !panel?.querySelector('.plugin-menu')?.hidden)) update(true);
        };
        const observer = new MutationObserver(onOpen);
        for (const node of [view,panel]) if (node) observer.observe(node, {attributes:true,attributeFilter:['hidden']});
        document.addEventListener('visibilitychange', () => { if (!document.hidden) update(true); });
        window.addEventListener('dayfile', () => update(true));
        setInterval(() => update(), 15000);
        update(true);
    }

    // Line icons are local to the shadow root and inherit the current theme.
    const PANEL_ICONS = {
        plan:'M9 5h12M9 12h12M9 19h12M3 4l1 1 2-2M3 11l1 1 2-2M3 18l1 1 2-2',
        growth:'M3 3v18h18M6 15l5-6 4 3 6-8M16 4h5v5',
        heart:'M12 21C7 17 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-5 9-10 13Z',
        compass:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M16 8l-2.5 5.5L8 16l2.5-5.5Z',
        gear:'M10 2h4l.8 2.4 2 .9 2.4-1 2 3.5-1.8 2v3.9l1.8 2-2 3.5-2.4-.9-2 1L14 22h-4l-.8-2.7-2-1-2.4.9-2-3.5 1.8-2V9.8l-1.8-2 2-3.5 2.4 1 2-.9Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
        close:'M6 6l12 12M18 6 6 18',
        right:'m9 6 6 6-6 6',
        left:'m15 6-6 6 6 6',
        arrow:'M4 12h16m-6-6 6 6-6 6',
        cave:'M2 20 6 8l6-5 6 5 4 12h-7l-1-5-2-2-2 2-1 5H2Z',
        shield:'M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6zM8 12l3 3 5-6',
        cup:'M7 3h10v6a5 5 0 0 1-10 0V3ZM7 5H3c0 4 1 6 5 6m9-6h4c0 4-1 6-5 6m-4 3v6m-5 1h10',
        target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 1v5m0 12v5M1 12h5m12 0h5m-9 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
        star:'M10 3c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9Zm9-1v6m-3-3h6',
        stone:'M3 9l4-6h10l4 6-9 12ZM3 9h18m-9 12L8 9l4-6 4 6-4 12',
        book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
        egg:'M20 14a8 8 0 0 1-16 0C4 9 9 2 12 2s8 7 8 12ZM9 10l1-1m4 7 1-1',
        game:'M6 6h12q3 0 4 10 0 5-6-1H8q-6 6-6 1Q3 6 6 6Zm0 5h4M8 9v4m8-1h.1m1.9-2h.1',
        swap:'M3 8h17l-4-4M21 16H4l4 4',
        time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    };

    function panelIcon(name) {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', PANEL_ICONS[name]);
        svg.append(path);
        return svg;
    }

    function mountNavigation(panel, views, automation, readMegaStones) {
        const groups = [
            ['探索与挑战', [[2, '地下通道', 'cave'], [8, '神兽精英配队', 'shield'], [5, '刷联盟', 'cup']]],
            ['捕获与收集', [[1, '指定神兽捕获', 'target'], [3, '特殊获取', 'star'], [4, '超级石获取', 'stone'], [6, '图鉴补全', 'book']]],
            ['预测与交换', [[0, '孵蛋预测', 'egg'], [7, '路闪与游戏城', 'game'], [9, '世界交换预测', 'swap']]],
            ['计划与记录', [[10, '任务队列', 'plan'], [11, '每日待办与提醒', 'time'], [12, '闪光图鉴助手', 'star'],
                [13, '挂机收益统计', 'growth'], [14, '阵容收藏', 'heart']]],
        ];
        const taskIndex = {queueWait:10, elite: 8, trade: 9, roamer: 1, underground: 2, special: 3, mega: 4, league: 5, dex: 6, slotPlan: 7, targetWild: 7};
        const shorts = {queueWait:'候补', elite:'配队', trade:'交换', roamer:'神兽', underground:'通道', special:'特殊获取',
            mega:'超级石', league:'刷联盟', dex:'图鉴', slotPlan:'老虎机', targetWild:'路闪'};
        const pinKey = 'pokecatch-plugin.favorites.v1';
        let pins = [2, 8, 4], editing = false, expanded = false;
        try {
            const stored = JSON.parse(localStorage.getItem(pinKey));
            if (Array.isArray(stored) && stored.every(id => isCounter(id) && id < views.length)) {
                pins = Array.from(new Set(stored)).slice(0, 3);
            }
        } catch {}
        function action(id, label, handler, cls = 'home-link') {
            const button = element('button', label, cls);
            button.type = 'button';
            button.dataset.nav = id;
            if (handler) button.addEventListener('click', handler);
            return button;
        }
        function control(id, icon, label) {
            const button = action(id, undefined, null, 'nav-icon');
            button.title = label;
            button.setAttribute('aria-label', label);
            button.append(panelIcon(icon));
            return button;
        }
        const header = element('header', undefined, 'plugin-header');
        const back = control('home', 'left', '返回功能列表');
        const logo = element('span', undefined, 'plugin-logo');
        logo.append(panelIcon('compass'));
        const title = element('h2');
        const version = (typeof GM_info !== 'undefined' && GM_info?.script?.version) || RELEASE_NOTES[0][0];
        const config = control('settings', 'gear', '设置');
        const close = control('close', 'close', '收起插件');
        header.append(back, logo, title, element('span', 'v' + version, 'plugin-version'), config, close);
        const menu = element('nav', undefined, 'plugin-menu');
        menu.setAttribute('aria-label', '插件功能');
        const settings = element('div', undefined, 'plugin-settings');
        const choices = [], badges = [], tails = [], sections = [];
        const task = element('section', undefined, 'home-job');
        const line = element('div', undefined, 'home-line');
        const state = element('span', '', 'home-state');
        const fraction = element('span');
        line.append(state, fraction);
        const center = element('div', undefined, 'home-line');
        const primary = element('div');
        const label = element('strong');
        const goal = element('div', '', 'home-sub');
        primary.append(label, goal);
        const pause = action('pause', '暂停', () => {
            const owner = automation.owner;
            if (owner && owner === task.dataset.owner) {
                const job = automation.jobs[owner];
                if (job?.read().canPause) job.toggle();
            }
            update();
        }, 'home-outlined');
        center.append(primary, pause);
        const progress = element('div', undefined, 'home-meter');
        const fill = element('span');
        progress.append(fill);
        const detail = element('div', '', 'home-sub');
        const controls = element('div', undefined, 'home-line');
        const more = action('queue', '查看队列', () => {
            queue.hidden = !queue.hidden;
            more.setAttribute('aria-expanded', String(!queue.hidden));
            more.textContent = queue.hidden ? '查看队列' : '收起队列';
        });
        const jump = action('task', '任务详情', () => {
            if (task.dataset.owner === automation.owner) show(taskIndex[automation.owner]);
            else update();
        });
        jump.append(panelIcon('right'));
        const queue = element('ol', undefined, 'home-queue');
        controls.append(more, jump);
        task.append(line, center, progress, detail, controls, queue);
        const pinHeader = element('div', undefined, 'home-line home-title');
        const edit = action('pins', '编辑', () => {
            editing = !editing;
            pinMessage.textContent = '';
            drawMenu();
            if (!editing) menu.scrollTop = 0;
        });
        pinHeader.append(element('strong', '常用功能'), edit);
        const pinMessage = element('div', '', 'home-sub');
        pinMessage.setAttribute('role', 'status');
        const favorites = element('div', undefined, 'menu-group favorites');
        const otherHead = element('div', undefined, 'home-line home-title');
        const expand = action('more', '', () => { expanded = !expanded; drawMenu(); });
        otherHead.append(element('strong', '其他功能'), expand);
        const other = element('div', undefined, 'home-other');
        const quick = element('div',undefined,'pc-quick');
        const qPlan = action('plan','任务队列',()=>show(10));
        const qDaily = action('daily','每日待办',()=>show(11));
        qPlan.prepend(panelIcon('plan')); qDaily.prepend(panelIcon('time'));
        const qCount = element('span'), qAlert = element('span');
        qPlan.append(qCount); qDaily.append(qAlert);
        quick.append(qPlan,qDaily);
        menu.append(task, quick, pinHeader, pinMessage, favorites, otherHead, other);
        const footer = element('div', undefined, 'home-under');
        const timing = element('div');
        const info = element('div', '', 'home-sub');
        timing.append(element('strong','地下通道'), info);
        const below = action('progress', '看进度', () => {
            show(2);
            views[2].querySelector('[data-ug-page="progress"]')?.click();
        }, 'home-outlined');
        footer.append(timing, below);
        function redrawPin(id) {
            if (pins.includes(id)) pins = pins.filter(i => i !== id);
            else if (pins.length < 3) pins.push(id);
            else {
                pinMessage.textContent = '最多置顶 3 项。请先点上方已置顶的功能移除。';
                menu.scrollTop = 0;
                return;
            }
            pinMessage.textContent = '';
            try { localStorage.setItem(pinKey, JSON.stringify(pins)); }
            catch { pinMessage.textContent = '本次选择仅在当前页面有效。'; }
            drawMenu();
        }
        function drawMenu() {
            edit.textContent = editing ? '完成' : '编辑';
            edit.setAttribute('aria-pressed', String(editing));
            if (!pinMessage.textContent && (editing || !pins.length)) pinMessage.textContent = editing ?
                '点已置顶项移除，点其他项添加。最多 3 项。' : '点「编辑」添加常用功能。';
            pinMessage.hidden = !pinMessage.textContent;
            favorites.replaceChildren(...pins.map(i => choices[i]));
            for (const {group, ids} of sections) {
                const items = ids.filter(id => !pins.includes(id));
                group.hidden = !items.length;
                for (const id of items) group.append(choices[id]);
            }
            expand.textContent = (expanded ? '收起' : '展开') + ' ' + (choices.length - pins.length) + ' 项';
            expand.hidden = editing;
            other.hidden = !editing && !expanded;
            expand.setAttribute('aria-expanded', String(!other.hidden));
            for (const [i, button] of choices.entries()) {
                const pinned = pins.includes(i);
                tails[i].replaceChildren(panelIcon(editing ? (pinned ? 'close' : 'star') : 'right'));
                button.setAttribute('aria-pressed', String(editing && pinned));
                if (editing) badges[i].textContent = pinned ? '已置顶' : '添加';
            }
            update();
        }
        function writeText(node, text) {
            if (node.textContent !== text) node.textContent = text;
        }
        let previousQueue;
        function updateTask(owner, job) {
            task.hidden = !owner || editing;
            if (task.hidden) return;
            if (task.dataset.owner !== owner) {
                task.dataset.owner = owner;
                queue.hidden = true;
                more.textContent = '查看队列';
                more.setAttribute('aria-expanded', 'false');
            }
            const paused = Boolean(job?.paused);
            task.classList.toggle('paused', paused);
            writeText(state, paused ? '已暂停' : owner === 'underground' ? '派遣中' : '运行中');
            writeText(label, job?.title || choices[taskIndex[owner]]?.title || '当前任务');
            writeText(goal, job?.target || '');
            writeText(detail, job?.detail || '');
            pause.hidden = !job?.canPause;
            writeText(pause, paused ? '继续' : '暂停');
            const [done, total] = job?.progress ?? [];
            progress.hidden = !(Number.isFinite(done) && Number.isFinite(total) && total > 0);
            writeText(fraction, progress.hidden ? '' : '进度 ' + done + ' / ' + total);
            if (!progress.hidden) fill.style.width = Math.max(0, Math.min(100, 100 * done / total)) + '%';
            const entries = job?.queue ?? [];
            more.hidden = !entries.length;
            if (!entries.length) queue.hidden = true;
            const signature = JSON.stringify(entries);
            if (signature !== previousQueue) {
                previousQueue = signature;
                queue.replaceChildren(...entries.map(text => element('li', text)));
            }
        }
        // Only read the local trip list when the home screen is visible.
        let lastRaw, slots, idle;
        function tripStatus() {
            let badge = '';
            try {
                const raw = localStorage.getItem(SAVE_KEY);
                if (lastRaw !== raw) {
                    const under = pcSnapshot(raw)?.under;
                    slots = under && Array.isArray(under.slots ?? []) ? (under.slots ?? []).filter(Boolean) : null;
                    idle = slots && Math.max(0, 1 + Math.min(3, isCounter(under.extra) ? under.extra : 0) - slots.length);
                    lastRaw = raw;
                }
                if (slots) {
                    const now = undergroundNow();
                    const ready = slots.filter(s => s.recalled != null || (Number.isFinite(s.end) && s.end <= now)).length;
                    const times = slots.filter(s => s.recalled == null && Number.isFinite(s.end) && s.end > now).map(s => s.end);
                    badge = idle ? idle + ' 坑空闲' : '已派满';
                    const parts = [];
                    if (ready) parts.push(ready + ' 队待领取');
                    if (times.length) {
                        const mins = Math.ceil((Math.min(...times) - now) / 60000);
                        parts.push('下队约 ' + (mins >= 60 ? Math.floor(mins / 60) + ' 小时 ' : '') +
                            (mins % 60 ? mins % 60 + ' 分钟' : '') + '后结束');
                    }
                    if (slots.length > ready + times.length) parts.push('部分进度待确认');
                    writeText(info, parts.join(' · ') || '暂无出发队伍 · ' + badge);
                    footer.hidden = editing;
                    return badge;
                }
            } catch {}
            footer.hidden = true;
            return badge;
        }
        let knownOwner = '';
        function update() {
            if (document.hidden) return;
            const owner = automation.owner;
            const home = !panel.hidden && !menu.hidden;
            const job = (home || panel.hidden) && owner ? automation.jobs[owner]?.read() : null;
            if (panel.hidden) {
                const preview = runningPreviews.values().next().value;
                const pair = job?.progress;
                const suffix = job?.paused ? '已暂停' : owner === 'underground' ? '派遣中' :
                    owner === 'queueWait' ? '等条件' : pair?.[1] > 0 ? pair[0] + '/' + pair[1] : '运行中';
                const text = owner ? (shorts[owner] || '任务') + ' · ' + suffix :
                    preview ? (shorts[preview.feature] || '插件') + ' · 模拟中' : automation.reminder || 'pokecatch插件';
                automation.launch?.(text, owner ? (job?.paused ? 'paused' : 'running') : preview ? 'working' : '');
            }
            if (!home) return;
            if (!owner) knownOwner = '';
            else if (knownOwner !== owner) { knownOwner = owner; menu.scrollTop = 0; }
            updateTask(owner, job);
            const q = automation.taskQueue?.read();
            const states = {2: tripStatus(), 10:automation.taskQueue?.restoring ? '等待续跑' : q?.count ? q.count + ' 项' : '',11:automation.dailyBadge || '',13:automation.incomeBadge};
            quick.hidden = editing || !!owner;
            writeText(qCount, states[10]);
            writeText(qAlert, automation.reminder || '');
            if (q?.running && !editing) writeText(state, (job?.paused ? '已暂停' : q.waiting ? '等条件' : '运行中') + ' · 队列剩 ' + q.count + ' 项');
            if (editing) return;
            try {
                const last = localStorage.getItem('pokecatch-plugin.last-battle');
                if (last && last.length <= 24) states[8] = '上次 ' + last;
            } catch {}
            for (const run of runningPreviews) states[taskIndex[run.feature] ?? 7] = '模拟中';
            if (owner) states[taskIndex[owner]] = job?.paused ? '已暂停' : owner === 'underground' ? '派遣中' : '运行中';
            badges.forEach((badge, i) => writeText(badge, states[i] || ''));
        }
        function show(index) {
            const home = index === 'home';
            if (editing) { editing = false; pinMessage.textContent = ''; drawMenu(); }
            menu.hidden = config.hidden = logo.hidden = !home;
            footer.hidden = true;
            settings.hidden = index !== 'settings';
            back.hidden = home;
            title.textContent = home ? 'PokéCatch' : index === 'settings' ? '设置' : choices[index].title;
            views.forEach((view, i) => {
                view.hidden = home || i !== index;
                choices[i].setAttribute('aria-pressed', String(i === index));
            });
            panel.classList.toggle('compact', !home && index !== 2);
            panel.classList.toggle('home', home);
            if (!panel.hidden) panel.focus({preventScroll: true});
            if (home) { if (automation.owner) menu.scrollTop = 0; update(); }
            if (index === 4) readMegaStones();
        }
        for (const [name, items] of groups) {
            const group = element('div', undefined, 'menu-group');
            group.append(element('h3', name));
            for (const [i, text, icon] of items) {
                const button = element('button');
                button.type = 'button';
                button.dataset.view = String(i);
                button.title = text;
                const badge = element('span', '', 'menu-badge');
                const tail = element('span', undefined, 'menu-tail');
                button.append(panelIcon(icon), element('span', text), badge, tail);
                button.addEventListener('click', () => editing ? redrawPin(i) : show(i));
                choices[i] = button;
                badges[i] = badge;
                tails[i] = tail;
                views[i].classList.add('feature');
                views[i].setAttribute('aria-label', text);
            }
            sections.push({group, ids:items.map(([i]) => i)});
            other.append(group);
        }
        config.addEventListener('click', () => show('settings'));
        back.addEventListener('click', () => show('home'));
        other.prepend(sections.at(-1).group);
        panel.append(header, menu, footer, settings, ...views);
        automation.openView = show;
        show('home');
        drawMenu();
        automation.onPanelToggle = () => {
            if (!panel.hidden && automation.jobs[automation.owner]) show('home');
            update();
        };
        document.addEventListener('visibilitychange', update);
        setInterval(() => {
            if (panel.hidden && !automation.owner && !runningPreviews.size && !automation.reminder &&
                panel.getRootNode().querySelector('.launcher')?.textContent === 'pokecatch插件') return;
            update();
        }, 1200);
        return choices;
    }

    function mount() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', mount, {once: true});
            return;
        }
        const host = element('div');
        host.id = 'pc-egg-forecast';
        if (!document.body || document.getElementById(host.id)) return;
        const root = host.attachShadow({mode: 'open'});
        const style = element('style', `
            :host { all: initial; position: fixed; right: 14px; bottom: 14px; z-index: 2147483000;
                --safe-top:env(safe-area-inset-top, 0px); --safe-bottom:env(safe-area-inset-bottom, 0px);
                display: flex; flex-direction: column; align-items: flex-end; gap: 6px;
                max-height: calc(100vh - 28px);
                max-height: calc(100dvh - 28px - env(safe-area-inset-bottom, 0px) - env(safe-area-inset-top, 0px));
                color-scheme: dark; }
            .panel { --mint:#92ecc6; --dim:#a5beba; --line:#2e4547; --card:#1b3032;
                position:absolute; display:flex; flex-direction:column; width:min(398px,calc(100vw - 16px));
                min-height:0; overflow:hidden; border:1px solid #345453; border-radius:18px; background:#132427;
                box-shadow:0 12px 34px #0008; color:#eef8f7; font:14px/1.45 "Segoe UI","Microsoft YaHei",system-ui,sans-serif;
                overflow-wrap:anywhere; }
            .panel:not(.compact) { height:586px; }
            .panel.compact > .feature, .panel.compact > .plugin-settings { flex:0 1 auto; }
            .panel, .panel * { box-sizing:border-box; min-width:0; }
            .panel svg { display:block; flex:none; width:18px; height:18px; stroke:currentColor; stroke-width:1.75;
                stroke-linecap:round; stroke-linejoin:round; fill:none; pointer-events:none; }
            .panel :is(input,button,select) { max-width:100%; accent-color:var(--mint); }
            .panel button:disabled { opacity:.5; cursor:default; }
            .panel :focus-visible { outline:2px solid var(--mint); outline-offset:-2px; }
            .toolbar { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
            .rw .toolbar { margin:6px 0 8px; }
            .rw .toolbar select { flex:1; }
            .pc-wild-multi { border-top:1px solid var(--line); padding-top:10px; margin:9px 0; }
            .pc-wild-multi .toolbar { gap:5px; margin-bottom:6px; }
            .pc-wild-multi button { font-size:12px; padding:4px 7px; }
            .wm-precise { display:flex; align-items:center; gap:7px; min-height:34px; cursor:pointer; font-size:13px; }
            .wm-precise:has(:checked) { color:var(--mint); }
            .wm-precise + .muted { margin:0 0 6px; }
            .wm-list { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4px;
                max-height:min(220px,34vh); overflow:auto; overscroll-behavior:contain; }
            .wm-list label { display:flex; align-items:center; gap:5px; min-height:36px; cursor:pointer;
                padding:4px 6px; font-size:13px; background:#132427; border-radius:6px; }
            .wm-list label:has(:checked) { color:var(--mint); background:#244846; }
            .wm-list input, .wm-precise input { flex:none; height:15px; width:15px; margin:0; }
            .rw-help { margin:6px 0; line-height:1.55; }
            .rw-x { color:#ff8186; margin:0 3px; font-size:16px; line-height:1; font-weight:800; }
            .rw-group { border-top:1px solid var(--line); font-size:13px; }
            .rw-group > summary { padding:9px 0 5px; font-weight:600; }
            .rw-group > summary span { float:right; font-size:12px; color:var(--dim); font-weight:400; }
            .rw-chapter { font-size:12px; font-weight:600; color:var(--mint); margin:6px 0 2px;
                padding:5px 7px; border-radius:5px; background:#122628; }
            .rw-line { display:grid; grid-template-columns:36% 1fr; gap:5px; padding:6px 2px; align-items:center; }
            .rw-line + .rw-line { border-top:1px solid var(--line); }
            .rw-line > span { color:var(--dim); font-size:12px; }
            .rw-line > div { text-align:right; line-height:1.7; }
            .rw-line span:is(.notice,.muted) { display:inline-block; margin-left:3px; font-size:12px; }
            button, select { font:inherit; font-size:13px; min-height:36px; padding:5px 10px; border-radius:8px; border:1px solid #476b66; }
            button { background:#92ecc6; color:#0d372e; font-weight:650; cursor:pointer; touch-action:manipulation; }
            .launcher { padding:4px 8px; font:600 12px/1.5 system-ui,sans-serif; flex:none; min-height:36px;
                color:#e5f1ee; background:#142523; touch-action:none; user-select:none; -webkit-user-select:none; }
            [hidden] { display:none !important; }
            .plugin-header, .ug-head, .ug-empty, .ug-wave, .ug-counts, .ug-metrics, .ug-picks {
                display:flex; align-items:center; justify-content:space-between; gap:6px; }
            .plugin-header { flex:none; height:56px; padding:0 11px 0 15px; gap:7px; border-bottom:1px solid var(--line); }
            .plugin-header h2 { font-size:16px; margin:0; line-height:1.2; }
            .plugin-logo:not([hidden]) + h2 { font-size:18px; letter-spacing:.35px; }
            .plugin-logo { display:inline-flex; background:var(--mint); color:#144339; border-radius:9px; padding:4px; }
            .panel .plugin-version { margin-right:auto; color:var(--dim); white-space:nowrap; font:12px/1.4 "Segoe UI",sans-serif; }
            .nav-icon, .menu-group button, .ug-tabs button, .ug-modes button, .ug-picks button, [data-sim-bay] {
                display:flex; justify-content:center; align-items:center; border:none; background:none; color:inherit; padding:0; font-weight:500; }
            .nav-icon { width:34px; height:38px; color:#bfd2d1; flex:none; }
            [data-nav=home] { width:29px; margin-left:-8px; color:var(--mint); }
            .feature, .plugin-menu, .plugin-settings, .ug-scroll { flex:1; min-height:0; overflow:auto; padding:13px 15px;
                overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:#507270 transparent; }
            .feature > :is(button,select) { margin:0 6px 7px 0; vertical-align:middle; }
            .feature > .toolbar { margin-bottom:10px; }
            .plugin-menu { padding-top:0; }
            .menu-group { --accent:var(--mint); }
            .menu-group:nth-child(2) { --accent:#ffcd84; }
            .menu-group:nth-child(3) { --accent:#a9c5ff; }
            .menu-group h3 { margin:12px 2px 5px; color:var(--dim); font-size:12px; font-weight:600; letter-spacing:.8px; }
            .menu-group button { justify-content:flex-start; width:100%; background:var(--card); gap:11px;
                min-height:40px; padding:0 11px; border-radius:0; font-size:14px; text-align:left; }
            .menu-group button:first-of-type { border-radius:11px 11px 0 0; }
            .menu-group button:last-child { border-radius:0 0 11px 11px; }
            .menu-group button + button { border-top:1px solid #284043; }
            .menu-group svg:first-child { color:var(--accent); }
            .menu-group svg:last-child { margin-left:auto; width:15px; color:#88a4a5; }
            .menu-badge { flex:none; font-size:11px; color:var(--mint); background:#234a43; padding:2px 6px; border-radius:5px; }
            .menu-badge:empty { display:none; }
            .nav-icon:hover, .ug-tabs button:hover, .menu-group button:hover, .ug-picks button:hover, [data-sim-bay]:hover { background:#284443; }
            .menu-group button:active, .nav-icon:active { background:#30534c; }
            .launcher { white-space:nowrap; max-width:calc(100vw - 20px); }
            .launcher[data-status]:not([data-status=""]) { border-radius:20px; background:#19413a; color:#adefd3; padding-inline:12px; }
            .launcher[data-status=paused] { color:#ffcf90; background:#3c3021; }
            .launcher[data-status=working] { color:#b7d3ff; background:#203249; }
            .launcher[data-status]:not([data-status=""])::before, .home-state::before {
                content:''; display:inline-block; width:7px; height:7px; border-radius:50%; background:currentColor;
                margin:0 7px 1px 0; box-shadow:0 0 0 4px #83d9bf10; }
            .panel.home { height:auto; }
            .home .plugin-menu { flex:0 1 auto; padding-bottom:10px; }
            .home .menu-group button { min-height:44px; gap:8px; }
            .home .menu-group button:only-of-type { border-radius:11px; }
            .menu-tail { flex:none; margin-left:auto; }
            .home .menu-group .menu-tail svg { color:#94afaf; }
            .home .menu-badge { flex:0 1 auto; margin-left:auto; max-width:48%; font-size:12px; color:#adc9c4;
                background:none; text-align:right; padding:0; line-height:1.4; }
            .home .menu-badge:not(:empty) + .menu-tail { margin-left:0; }
            .home-line, .home-under { display:flex; align-items:center; justify-content:space-between; gap:9px; }
            .home-title { margin:7px 1px 2px; color:var(--dim); font-size:13px; }
            .home-title strong { font-weight:600; }
            .home-link, .home-outlined { display:inline-flex; gap:4px; align-items:center; flex:none;
                color:var(--mint); background:transparent; font-weight:500; min-height:36px; }
            .home-link { padding:0 3px; border:0; font-size:12px; }
            .home-outlined { font-size:13px; font-weight:600; padding:5px 14px; }
            .home-link:hover, .home-outlined:hover { background:#ffffff10; }
            .home-link svg { width:14px; }
            .home-sub { color:#b2cbc5; font-size:12px; line-height:1.55; }
            .home-sub[role] { margin:0 0 9px; }
            .home-under { padding:10px 15px; border-top:1px solid var(--line); background:#192f31; flex:none; }
            .home-under strong { font-weight:600; font-size:14px; }
            .home-job { background:linear-gradient(115deg,#20483f,#1a3937); border:1px solid #356357;
                margin-top:14px; border-radius:12px; padding:12px 13px 4px; }
            .home-job > :first-child { font-size:12px; color:#b8d1c9; margin-bottom:8px; }
            .home-job strong { display:block; font-size:16px; line-height:1.4; margin-bottom:3px; }
            .home-job > .home-sub:not(:empty) { margin-top:7px; }
            .home-job .home-state { color:var(--mint); }
            .home-job.paused .home-state { color:#ffce86; }
            .home-job.paused > .home-sub { color:#ffdcab; }
            .home-meter { height:6px; margin:12px 0 8px; background:#0f2124; border-radius:6px; overflow:hidden; }
            .home-meter span { display:block; height:100%; background:var(--mint); border-radius:6px; }
            .home-queue { font-size:13px; margin:2px 0 8px; border-top:1px solid #41605d; padding:7px 0 0 21px; }
            .home-queue li { margin:5px 0; }
            .home-job [data-nav=task] { margin-left:auto; }
            @media(max-height:380px) { .home-under { padding-block:4px; } }
            @media(max-width:354px) {
                .home .menu-group button { padding:0 8px; gap:6px; }
                .home-job,.home-under { padding-inline:10px; }
                .home .menu-badge { max-width:41%; font-size:11px; }
            }
            .plugin-settings .hourly-refresh { padding:14px; background:var(--card); border-radius:11px; }
            .hourly-refresh input { width:17px; height:17px; flex:none; }
            .feature.underground, .ug-team { display:flex; flex-direction:column; min-height:0; padding:0; overflow:hidden; flex:1; }
            .ug-tabs, .ug-modes { display:flex; flex:none; gap:5px; }
            .ug-tabs { padding:0 13px; border-bottom:1px solid var(--line); }
            .ug-tabs button, .ug-modes button { flex:1; color:var(--dim); }
            .ug-tabs button { min-height:42px; margin-bottom:-1px; border-radius:0; border-bottom:2px solid transparent; }
            .ug-tabs button[aria-pressed=true] { color:var(--mint); font-weight:650; border-color:var(--mint); }
            .ug-team .ug-scroll { padding-top:0; }
            .ug-toolbar + .output:not(:empty) { margin:6px 0; color:var(--dim); font-size:13px; }
            .feature:not(.underground) > details { padding:5px 10px; background:var(--card); border-radius:9px; }
            .feature:not(.underground) > details > summary { padding:5px 0; }
            .plugin-settings .hourly-refresh { margin-bottom:8px; }
            .ug-toolbar { flex-wrap:nowrap; gap:8px; margin:10px 0; }
            .ug-modes { order:-1; flex:1; border-radius:9px; padding:3px; background:#0e1b1d; gap:0; }
            .ug-modes button { min-height:31px; }
            .ug-modes button[aria-pressed=true] { background:#30534c; color:#e1fff3; border-radius:6px; font-weight:600; }
            .ug-toolbar > button, .ug-card button[data-send-one] { border-color:#476b66; background:transparent; color:var(--mint); }
            .ug-counts, .ug-metrics { flex-wrap:wrap; color:var(--dim); font-size:12px; font-variant-numeric:tabular-nums; }
            .ug-counts { margin:10px 1px; }
            .ug-counts b { font-size:14px; color:#ebf7f5; margin-left:4px; }
            .ug-card, .ug-empty, .ug-forecast .output > section { background:var(--card); border-radius:12px; padding:7px 11px;
                border:1px solid #344e50; margin:7px 0; }
            .ug-empty .muted { margin-left:10px; }
            .ug-card[data-picked=true] { background:#1b3533; border-color:#64b599; }
            .ug-card label { display:inline-flex; align-items:center; gap:7px; min-height:32px; }
            .ug-card label:has(input) { cursor:pointer; }
            .ug-card input { width:16px; height:16px; margin:0; flex:none; }
            .panel [data-sim-bay], .ug-picks button { min-height:32px; padding:0 4px; color:var(--mint); font-size:12px; flex:none; }
            .panel .ug-names { margin:4px 0; color:#eaf5f2; font-size:13px; }
            .ug-names span { margin-left:3px; color:var(--mint); font-size:11px; }
            .ug-metrics { margin-top:6px; color:#c3d9d6; gap:3px; }
            .ug-metrics span:last-child { display:flex; align-items:center; gap:4px; }
            .ug-metrics b { color:#ffda94; font-size:14px; }
            .panel .ug-metrics svg { width:13px; height:13px; }
            .ug-scroll details { margin:0; font-size:13px; }
            .ug-scroll summary { display:flex; align-items:center; gap:8px; list-style:none; font-size:12px; min-height:32px; color:var(--dim); }
            .ug-scroll summary::-webkit-details-marker { display:none; }
            .ug-scroll summary::before { content:''; width:5px; height:5px; transform:rotate(45deg);
                border-right:1.5px solid; border-top:1.5px solid; margin:0 3px; flex:none; }
            .ug-scroll details[open] > summary::before { transform:rotate(135deg); }
            .ug-scroll.ug-progress { padding-block:0 10px; font-variant-numeric:tabular-nums; }
            .ug-progress-head, .ug-run-tools, .ug-run-title, .ug-floor-choice {
                display:flex; align-items:center; gap:8px; }
            .ug-progress-head { min-height:46px; font-size:13px; }
            .ug-progress-head .muted { margin-right:auto; }
            .ug-progress .ug-progress-refresh, .ug-run .ug-compare {
                min-height:34px; color:var(--mint); font-size:12px; font-weight:600; padding:3px 8px;
                border:1px solid #41635f; background:transparent; }
            .ug-progress .ug-run { background:var(--card); border:1px solid #344e50; border-radius:12px;
                margin:0 0 7px; padding:0 11px; }
            .ug-run[open] { border-color:#527b71; padding-bottom:9px; }
            .ug-run > summary { display:block; padding:10px 11px 9px; margin-inline:-11px; border-radius:11px; }
            .ug-run > summary::before { display:none; }
            .ug-run-title { line-height:20px; flex-wrap:wrap; gap:2px 7px; }
            .ug-run-title strong { color:#eef8f7; font-size:14px; }
            .ug-run-title span:nth-child(2) { margin-right:auto; }
            .panel .ug-run-title svg { width:15px; height:15px; transform:rotate(90deg); }
            .ug-run[open] > summary svg { transform:rotate(-90deg); }
            .ug-run-title .ug-run-done { color:var(--mint); }
            .ug-run-track, .ug-run-track span { display:block; height:4px; border-radius:3px; }
            .ug-run-track { margin:7px 0; background:#365153; overflow:hidden; }
            .ug-run-track span { background:#73d7b0; }
            .ug-run-stats { display:grid; grid-template-columns:1fr 1fr 1fr 1.15fr; text-align:center; }
            .ug-run-stats > span + span { border-left:1px solid #375053; }
            .ug-run-stats b { display:block; color:#edf7f4; font-size:15px; line-height:1.3; }
            .ug-run-stats > span:first-child b { color:var(--mint); }
            .ug-run-stats .ug-run-none { grid-column:1/-1; text-align:left; }
            .ug-run-tools { border-top:1px solid #375053; min-height:35px; padding-top:7px;
                justify-content:space-between; color:var(--dim); font-size:12px; }
            .ug-run-friend { font-size:12px; color:#bfdbd6; }
            .ug-floor-choice { margin-top:6px; }
            .ug-floor-choice input { color:#eef8f7; background:#112426; border:1px solid #476b66; border-radius:7px;
                min-height:36px; width:76px; padding:4px; font-size:16px; text-align:center; }
            .ug-floor-choice input[aria-invalid=true] { border-color:#ffcf90; }
            .ug-loot-table { width:100%; margin-top:8px; table-layout:fixed; border-collapse:collapse; }
            .ug-loot-table :is(th,td) { text-align:right; font-weight:500; padding:5px 2px; }
            .ug-loot-table th:first-child { width:44%; text-align:left; }
            .ug-loot-table thead { position:sticky; top:0; z-index:1; background:var(--card); box-shadow:0 1px #375053; }
            .ug-loot-table thead th { font-size:12px; color:var(--dim); border-bottom:1px solid #375053; }
            .ug-loot-table th.ug-loot-group { color:var(--mint); font-size:12px; padding-top:9px; }
            .ug-loot-table tbody + tbody .ug-loot-group { border-top:1px solid #375053; }
            .ug-loot-table td:last-child { color:#bfd4d3; }
            .ug-loot-table td:nth-child(2) { font-weight:650; }
            .ug-loot-table .ug-loot-rare { color:#ffda94; }
            .ug-loot-table th:has(details) { padding-block:0; }
            .ug-loot-table summary { color:inherit; font-size:13px; gap:4px; }
            .ug-loot-table summary::before { order:1; color:var(--dim); }
            .ug-loot-table .muted { display:block; padding-bottom:6px; line-height:1.5; }
            @media(max-width:350px) {
                .ug-progress .ug-run { padding-inline:8px; }
                .ug-run > summary { margin-inline:-8px; padding-inline:8px; }
                .ug-run-title { gap:2px 5px; }
                .ug-run-title strong { font-size:13px; }
                .ug-run-stats b { font-size:14px; }
                .ug-loot-table td { font-size:12px; }
            }
            .ug-picks { justify-content:flex-end; }
            .ug-wave { flex:none; min-height:66px; padding:6px 15px; background:#192f31; border-top:1px solid var(--line); }
            .ug-wave p { margin:0; }
            .ug-wave .muted { display:block; }
            .ug-wave button { display:flex; align-items:center; justify-content:center; gap:6px; min-height:40px; min-width:120px; font-size:14px; }
            @media(max-width:350px) {
                .plugin-header { padding:0 7px 0 12px; gap:5px; }
                .plugin-header h2 { font-size:15px; }
                .feature:not(.underground), .ug-scroll, .plugin-menu { padding-inline:10px; }
                .menu-group button { gap:7px; }
                .ug-card, .ug-empty { padding:6px 8px; }
                .ug-metrics { font-size:11px; }
                .ug-modes button { font-size:12px; }
                .ug-wave { padding-inline:9px; }
            }
            @media(max-height:480px) {
                .plugin-header { height:42px; }
                .ug-tabs button { min-height:34px; }
                .ug-wave { min-height:50px; padding-block:3px; }
            }
            .mega-stone { padding: 5px 0; border-bottom: 1px solid #41605d; }
            .mega-stone .toolbar { margin-bottom: 7px; }
            .mega-stone button:disabled { cursor: default; opacity: .5; }
            .pc-search-bar { display:flex; align-items:center; gap:8px; margin:8px 0; }
            .pc-search-bar label { display:flex; align-items:center; min-height:36px; gap:4px; font-size:12px; cursor:pointer; }
            .pc-search-bar label, .pc-search-bar select { flex:none; }
            .pc-search { width:100%; min-height:36px; padding:6px 9px; border:1px solid #476b66;
                background:#0f1e20; border-radius:9px; color:inherit; font:inherit; font-size:13px; }
            .pc-search::placeholder { color:var(--dim); }
            .hourly-refresh { display:flex; align-items:center; gap:6px; margin-bottom:8px; cursor:pointer; }
            .roamer-settings { display: flex; align-items: end; flex-wrap: wrap; gap: 8px; }
            .roamer-settings label { display: grid; gap: 3px; min-width: 0; }
            .roamer-settings select { max-width: 100%; }
            .roamer-queue { margin: 6px 0; padding-inline-start: 24px; }
            .roamer-queue button { margin-inline-start: 6px; }
            .special-target { display: flex; align-items: center; justify-content: space-between; gap: 8px;
                padding: 6px 0; border-bottom: 1px solid #41605d; overflow-wrap: anywhere; }
            .special-target button { flex-shrink: 0; }
            select { color: #e5f1ee; background: #213a36; }
            p { margin: 6px 0; }
            details { margin: 6px 0; }
            summary { cursor: pointer; color: #a9ecce; }
            .muted { color: #b4cbc3; font-size: 12px; }
            .notice { color: #ffcf90; }
            .egg-list { display: flex; flex-wrap: wrap; gap: 4px 7px; margin-top: 3px; }
            .egg-item { border: 1px solid #41605d; border-radius: 5px; padding: 0 4px; }
            .egg-shiny { color: #ffdf88; font-weight: 700; }
            .series { overflow-wrap: anywhere; }
            .trade-input { box-sizing: border-box; width: 100%; padding: 6px 8px; font: inherit;
                background: #213a36; border: 1px solid #539087; border-radius: 6px; color: #e5f1ee; }
            .trade-entry { border-top: 1px solid #41605d; padding: 6px 0; overflow-wrap: anywhere; }
            .trade-entry p { margin: 1px 0; }
            .trade-entry strong { color: #a9ecce; }
            .pc-quick { display:flex; gap:8px; margin-top:12px; }
            .pc-quick button { justify-content:center; min-height:39px; font-size:13px; font-weight:600;
                padding:4px; background:#1c3836; flex:1; gap:6px; }
            .pc-quick button:hover { background:#274e48; }
            .pc-quick button span { color:#e9d390; font-size:11px; }
            .pc-quick button span:empty { display:none; }
            .pc-quick svg { width:16px; }
            .pc-outline { color:var(--mint); background:transparent; }
            .pc-list { padding:9px 10px; background:var(--card); border:1px solid var(--line); margin:8px 0; border-radius:10px; }
            .pc-list summary { min-height:35px; }
            .pc-gains:not(:empty) { display:grid; grid-template-columns:auto 1fr 1fr; text-align:right; gap:0 7px;
                padding:6px 12px; border-radius:12px; font-size:13px; background:var(--card); font-variant-numeric:tabular-nums; }
            .pc-gains > * { padding:7px 0; border-bottom:1px solid var(--line); }
            .pc-gains > :nth-child(3n+1) { text-align:left; }
            .pc-gains > :nth-child(3n), .pc-gains > :nth-child(-n+3) {color:var(--dim)}
            .pc-gains b {color:var(--mint)}
            .pc-gains > :nth-last-child(-n+3) {border-bottom:none}
            .pc-guards label { display:flex; align-items:center; min-height:38px; gap:8px; }
            .pc-guards input[type=checkbox] { width:17px; height:17px; margin:0; flex:none; }
            .pc-guards p { margin:5px 0; }
            .pc-run-row { display:flex; justify-content:space-between; align-items:center; gap:6px; margin:7px 0; }
            .pc-run-row input[type=number] { width:48%; min-height:36px; font:inherit; border:1px solid #476b66;
                background:#102427; color:#effff9; border-radius:8px; padding:4px 7px; }
            .pc-add-rule select { flex:1; padding-inline:5px; }
            .pc-add-rule input[type=number] { width:22%; }
            .pc-run-row button { flex:none; }
            .pc-run-entry { padding:10px 0; border-top:1px solid var(--line); font-size:13px; line-height:1.6; }
            .pc-run-entry > div { margin-top:2px; }
            .pc-journal > summary { font-weight:650; cursor:pointer; padding:6px 0; }
            .pc-journal { margin-top:0; }
            .pc-run-alert { position:fixed; left:50%; transform:translateX(-50%); top:max(10px,env(safe-area-inset-top));
                display:flex; align-items:center; gap:8px; padding:7px 7px 7px 13px; width:max-content; box-sizing:border-box;
                max-width:calc(100vw - 20px); border:1px solid #69baa8; border-radius:12px; color:#eafff8; background:#173333;
                box-shadow:0 8px 30px #0007; pointer-events:none; font:14px/1.5 system-ui,sans-serif; z-index:6; overflow-wrap:anywhere; }
            .pc-run-alert button { flex:none; color:#92ecc6; background:transparent; border:none; pointer-events:auto; font-size:18px; }
            .feature > .trade-input { margin-bottom:9px; }
        `);
        const panel = element('section', undefined, 'panel');
        panel.id = 'forecast-panel';
        panel.setAttribute('aria-label', 'pokecatch插件');
        panel.hidden = true;
        panel.tabIndex = -1;
        const launcher = element('button', 'pokecatch插件', 'launcher');
        launcher.type = 'button';
        launcher.setAttribute('aria-controls', panel.id);
        launcher.setAttribute('aria-expanded', 'false');
        const toolbar = element('div', undefined, 'toolbar');
        const button = element('button', '获取预测');
        button.type = 'button';
        const range = element('select');
        range.setAttribute('aria-label', '预测范围');
        for (const size of SCAN_OPTIONS) {
            const option = element('option', `未来 ${size} 枚`);
            option.value = size;
            range.append(option);
        }
        range.value = '2000';
        toolbar.append(button, range);
        const output = element('div', undefined, 'output');
        output.setAttribute('role', 'status');
        output.append(element('p', '点击后读取本机最近一次游戏存档。', 'muted'));
        const eggView = element('section');
        eggView.append(toolbar, output);
        const roamerView = element('section');
        const undergroundView = element('section');
        const specialView = element('section');
        const megaView = element('section');
        const leagueView = element('section');
        const dexView = element('section');
        const automation = {owner: null, jobs: Object.create(null)};
        const readMegaStones = mountMegaStones(megaView, automation);
        const encounterView = element('section');
        const eliteView = element('section');
        const tradeView = element('section');
        const [planView,dailyView,shinyView,incomeView,shelfView] = Array.from({length:5},()=>element('section'));
        const views = [eggView, roamerView, undergroundView, specialView, megaView, leagueView, dexView, encounterView, eliteView, tradeView,
            planView,dailyView,shinyView,incomeView,shelfView];
        const choices = mountNavigation(panel, views, automation, readMegaStones);
        root.append(style, panel, launcher);
        document.body.append(host);
        mountMegaRewardDismissal();
        mountRoamer(roamerView, automation);
        mountUnderground(undergroundView, automation);
        mountSpecial(specialView, automation);
        mountLeagueFarm(leagueView, automation);
        mountDexCompletion(dexView, automation, () => choices[3].click());
        mountEncounterForecast(encounterView, automation);
        mountEliteSimulation(eliteView);
        mountWorldTrade(tradeView);
        mountBattleLog();
        mountElitePicker();

        mountLauncher(host, panel, launcher, automation);
        mountTaskQueue(planView, automation);
        mountRunMonitor(panel, planView, incomeView, automation);
        mountUpdateReentry(panel, automation);
        mountDailyPlanner(dailyView, automation, automation.openView);
        mountShinyHelper(shinyView, automation.openView);
        mountIncome(incomeView, automation);
        mountTeamShelf(shelfView, automation);
        openTeamShelf = () => {
            if (panel.hidden) launcher.click();
            automation.openView(14);
        };
        mountPokemonBadges();

        button.addEventListener('click', () => {
            button.disabled = true;
            const status = element('div');
            try {
                const {build, problem, maxQueuedBerries} = gameBuild();
                const snapshot = inspectSave(localStorage.getItem(SAVE_KEY), build);
                renderSnapshot(status, snapshot, problem ? null : build);
                if (problem) throw Error(problem);
                const limit = Number(range.value);
                if (!SCAN_OPTIONS.includes(limit)) throw Error('预测范围无法识别。');
                let forecastOutput = status;
                if (SERVER_EGG_BUILDS.has(build)) {
                    const notice = LOCAL_HATCH_DEFAULT_BUILDS.has(build)
                        ? '本构建默认在本地孵化。若启用服务器开蛋，单凭本机存档无法确定闪光结果，以开蛋时的确认为准。'
                        : '绑定游戏账号后，开蛋时由服务器确认闪光。未来哪一枚会闪，单凭本机存档无法确定。';
                    status.append(element('p', notice, 'notice'));
                    forecastOutput = element('details');
                    forecastOutput.append(element('summary', '查看按本地孵化规则推算的结果'));
                    status.append(forecastOutput);
                }
                renderForecast(forecastOutput, snapshot, predict(snapshot, limit, maxQueuedBerries), limit);
                status.append(element('p', `依据：本机游戏存档 · 原生蛋序号与随机规则 · 构建 ${build}`, 'muted'));
            } catch (error) {
                const message = error?.name === 'SecurityError' ? '浏览器禁止访问本机存档。' :
                    (error?.message || '本地数据无法读取。');
                status.append(element('p', `无法确认：${message}`, 'notice'));
            } finally {
                status.append(element('p', `读取于 ${new Date().toLocaleTimeString()} · 结果不会自动更新`, 'muted'));
                output.replaceChildren(status);
                button.disabled = false;
            }
        });
    }

    try { observeFriends(); } catch { /* A locked fetch must not block the panel. */ }
    mount();
})();
