# Simplified Chinese Localization Changes

- Baseline: `132c00a5c5fb70204c70d7f83bbedba9516aff95`
- Updated: `Steam Beta build 27136843`
- Source: `text/events.csv` (`KEY`, `en`, `zh-cn`)
- JSON-style Unicode escapes were decoded before comparison.
- Zero-width characters were removed before comparison.

## Summary

- Added: 530
- Changed: 1355
- Removed: 0

## Added

| Key | English | 简体中文 |
| --- | --- | --- |
| `BUTCHQUEST_FAIL_BANNER` | Job Failed! | 活儿干砸了！ |
| `BUTCHQUEST_FURNITURE_REWARD` | You received {furniture}! | 你获得了{furniture}！ |
| `BUTCHQUEST_SCORELINE_BESTSTREAK` | Best Streak: {score} | 连胜纪录：{score} |
| `BUTCHQUEST_SCORELINE_CURRENTSTREAK` | Current Streak: {score} | 当前连胜：{score} |
| `BUTCHQUEST_SCORELINE_TOTALLOSSES` | Total Losses: {score} | 败局总计：{score} |
| `BUTCHQUEST_SCORELINE_TOTALWINS` | Total Wins: {score} | 胜局总计：{score} |
| `BUTCHQUEST_SUCCESS_BANNER` | Job Complete! | 活儿干完了！ |
| `BUTTON_BUTCHJOB_LABEL` | Butch Job | 布奇的活儿 |
| `CAT_DEFEAT_PHRASES1_ONE_CAT_BUTCHQUEST_1` | Butch eagerly awaited the return of {Catname} | 布奇眼巴巴等着{Catname}回来 |
| `CAT_DEFEAT_PHRASES1_PLURAL_TEAM_BUTCHQUEST_1` | Butch eagerly awaited the return of {Teamname} | 布奇眼巴巴等着{Teamname}回来 |
| `CAT_DEFEAT_PHRASES1_SINGLULAR_TEAM_BUTCHQUEST_1` | Butch eagerly awaited the return of {Teamname} | 布奇眼巴巴等着{Teamname}回来 |
| `CAT_DEFEAT_PHRASES2_ONE_CAT_BUTCHQUEST_1` | But {he} didn't return. | {he}却没能回来。 |
| `CAT_DEFEAT_PHRASES2_PLURAL_TEAM_BUTCHQUEST_1` | But you returned empty-handed. | 你却空手而归。 |
| `CAT_DEFEAT_PHRASES2_PLURAL_TEAM_BUTCHQUEST_2` | But they didn't return. | 他们却没能回来。 |
| `CAT_DEFEAT_PHRASES2_SINGLULAR_TEAM_BUTCHQUEST_1` | But you returned empty-handed. | 你却空手而归。 |
| `CAT_DEFEAT_PHRASES2_SINGLULAR_TEAM_BUTCHQUEST_2` | But they didn't return. | 他们却没能回来。 |
| `ENTITY_BUTCHFAMILIAR_NAME` | Butch | 布奇 |
| `ENTITY_GUPPYFAMILIAR_DESC` | Guppy! | 嗝屁猫！ |
| `ENTITY_GUPPYFAMILIAR_NAME` | Guppy | 嗝屁猫 |
| `ERRORMESSAGE_CONTROLCONFLICT_BOTH` | New control options have been added that conflict with your existing bindings.<br>Bindings have been reset to default. | 新加的键位和你现有的键位冲突。<br>键位已恢复为默认设置。 |
| `ERRORMESSAGE_CONTROLCONFLICT_GAMEPAD` | New gamepad control options have been added that conflict with your existing gamepad bindings.<br>Gamepad bindings have been reset to default. | 新加的手柄操作跟你现有的键位冲突。<br>手柄键位已恢复为默认设置。 |
| `ERRORMESSAGE_CONTROLCONFLICT_KEYBOARD` | New keyboard control options have been added that conflict with your existing keyboard bindings.<br>Keyboard bindings have been reset to default. | 新加的键盘键位跟你现有的键位冲突。<br>键盘键位已恢复为默认设置。 |
| `EVENT_TRAGEDY_REW42` | {Catname} stumbles into a pile of cobwebs! The sticky strands cover {his} body making movement nearly impossible! | {Catname}一个踉跄，撞进一团蜘蛛网！黏糊糊的蛛丝缠了满身，{he}几乎动弹不了！ |
| `EVENT_TRAGEDY_REW43` | A fight breaks out amongst the team. Cuts and bruises litter their bodies. Can't we all just get along? | 队里的猫打了起来，身上全是伤口和淤青。就不能好好相处吗？ |
| `EVENT_TRAGEDY_REW44` | A black cat wanders in front of {catname}. Frozen in {his} tracks, a shiver runs down {his} spine. | 一只黑猫从{catname}眼前晃过，{he}顿时僵在原地，背上一阵发凉。 |
| `EVENT_TRAGEDY_REW45` | {Catname} feels a sharp pain behind {his} eyes as the room starts to spin.<br>Disoriented and confused, {he} stumbles forward. | {Catname}眼窝深处一阵刺痛，只觉得天旋地转。<br>{he}晕头转向之间，跌跌撞撞地往前去了。 |
| `EVENT_TRAGEDY_REW45_N` | {Catname} feels a sharp pain behind their eyes as the room starts to spin.<br>Disoriented and confused, they stumble forward. | {Catname}眼窝深处一阵刺痛，只觉得天旋地转。<br>彵晕头转向之间，跌跌撞撞地往前去了。 |
| `EVENT_TRAGEDY_REW46` | {Catname} drops to the floor with a whimper. {He} feels like {he's} barely holding on to life.<br>This adventure has sure taken its toll on {him}. | {Catname}呜咽一声，倒在地上，觉得自己只剩一口气了。<br>这趟冒险把{him}折腾得不轻。 |
| `EVENT_TRAGEDY_REW46_N` | {Catname} drops to the floor with a whimper. They feel like they're barely holding on to life.<br>This adventure has sure taken its toll on them. | {Catname}呜咽一声，倒在地上，觉得自己只剩一口气了。<br>这趟冒险把彵折腾得不轻。 |
| `FURNITURE_DESC_SPECIAL_ANGRYFACE` | House Bosses will arrive faster. | 家园头目会提前来到。 |
| `FURNITURE_DESC_SPECIAL_BIRTHCONTROL` | Breeding won't create kittens. | 猫咪交配不会生出小猫。 |
| `FURNITURE_DESC_SPECIAL_BOTTLECAP` | Removes the birth rate cap in this room. | 取消这个房间的生育率上限。 |
| `FURNITURE_DESC_SPECIAL_LITTERBOX` | A place for cats to poop. | 可以给猫咪拉屎用。 |
| `FURNITURE_DESC_SPECIAL_SEAHORSE` | Gay couples can have kittens. | 同性猫咪也能生小猫。 |
| `FURNITURE_DESC_SPECIAL_SEXED` | Cats will avoid incest. | 猫咪会避免乱伦。 |
| `FURNITURE_DESC_SPECIAL_STEVEN` | All cats left in this room disappear at the end of the day. | 一天结束时，留在这个房间的猫都会消失。 |
| `FURNITURE_DESC_SPECIAL_STOPSIGN` | Cats will stay still. | 猫咪会待在原地不动。 |
| `FURNITURE_DESC_SPECIAL_SUPERDISEASE` | Strays have a chance to have disorders. | 流浪猫有几率自带毛病。 |
| `FURNITURE_DESC_SPECIAL_VACANCYSIGN` | There's a chance to get additional strays each day. | 每天都有几率多来几只流浪猫。 |
| `FURNITURE_DESC_SPECIAL_WEATHERVANE` | Increases the chance of weather occuring. | 天气出现的几率提升。 |
| `FURNITURE_NAME_SPECIAL_ANGRYFACE` | Angry Face | 生气的脸 |
| `FURNITURE_NAME_SPECIAL_BIRTHCONTROL` | Birth Control | 避孕 |
| `FURNITURE_NAME_SPECIAL_BOTTLECAP` | Bottle Cap | 瓶盖 |
| `FURNITURE_NAME_SPECIAL_LITTERBOX` | Litter Box | 猫砂箱子 |
| `FURNITURE_NAME_SPECIAL_SEAHORSE` | Seahorse | 海马 |
| `FURNITURE_NAME_SPECIAL_SEXED` | Sex Ed Book | 性教育书 |
| `FURNITURE_NAME_SPECIAL_STEVEN` | Steven | 史蒂文 |
| `FURNITURE_NAME_SPECIAL_STOPSIGN` | Stop Sign | 停车标牌 |
| `FURNITURE_NAME_SPECIAL_SUPERDISEASE` | Super Disease | 超级病 |
| `FURNITURE_NAME_SPECIAL_VACANCYSIGN` | Vacancy Sign | 空房标牌 |
| `FURNITURE_NAME_SPECIAL_WEATHERVANE` | Weather Vane | 风向标 |
| `ITEM_BUTCHERAMULET_DESC` | You can heal over your max HP.<br>Excess HP is lost between battles. | 生命恢复可以超出上限。<br>超出上限的生命会在战斗结束后消失。 |
| `ITEM_BUTCHERAMULET_NAME` | Butcher's Amulet | 屠户护符 |
| `ITEM_BUTCHERPOPPET_DESC` | Use: Take 2 damage.<br>Summon a Rot Fly. | 使用：受到2点伤害。<br>召唤1个腐烂苍蝇。 |
| `ITEM_BUTCHERPOPPET_NAME` | Butcher's Poppet | 屠户魔偶 |
| `ITEM_BUTCHSBLADE_DESC` | Use: A straight ranged attack that inflicts Bruise 2 and Bleed 3. | 使用：直线远程攻击，施加2层【瘀伤】和3层【出血】。 |
| `ITEM_BUTCHSBLADE_NAME` | Butch's Blade | 布奇的刀 |
| `ITEM_BUTCHSDNA_DESC` | Summon a Butch at the start of each battle. | 每场战斗开始时，召唤1个布奇。 |
| `ITEM_BUTCHSDNA_NAME` | Butch's DNA | 布奇的DNA |
| `ITEM_BUTCHSDOLL_NAME` | Butch's Doll | 布奇的娃娃 |
| `ITEM_BUTCHSKITTEN_DESC` | Use: Consume an adjacent enemy unit. Can't consume bosses or large units. | 使用：吃掉前后左右相邻的1个敌方单位。头目和大型单位不能吃。 |
| `ITEM_BUTCHSKITTEN_NAME` | Butch's Kitten | 布奇的小猫 |
| `ITEM_BUTCHSMASK_DESC` | Backstabs trigger the Poison, Bleed, and Burn effects on a unit. | 背刺会触发目标身上的【中毒】、【出血】和【灼烧】效果。 |
| `ITEM_BUTCHSMASK_NAME` | Butch's Mask | 布奇的蒙面 |
| `ITEM_BUTCHSMUSTACHE_DESC` | Inflict Bruise on all enemies at the start of each battle. | 每场战斗开始时，对所有敌人施加【瘀伤】。 |
| `ITEM_BUTCHSMUSTACHE_NAME` | Butch's Mustache | 布奇的小胡子 |
| `ITEM_BUTCHSTSHIRT_DESC` | When a unit damages you, counter-attack dealing 1 damage and inflicting Bruise. | 有单位伤害你时，反击，造成1点伤害，同时施加【瘀伤】。 |
| `ITEM_BUTCHSTSHIRT_NAME` | Butch's T-Shirt | 布奇的T恤 |
| `ITEM_BUTCHSUNDIES_DESC` | This cat always levels up, and can level up even if it was downed. +3 level up Rerolls. | 每次都是这个猫升级，就算倒地也能升级。升级时重掷次数+3。 |
| `ITEM_BUTCHSUNDIES_NAME` | Butch's Undies | 布奇的内内 |
| `ITEM_CLERICAMULET_DESC` | When you pick up a non-coin pickup, allies gain the same effects. | 如果你捡起的物品不是钱，友方就获得同样的效果。 |
| `ITEM_CLERICAMULET_NAME` | Cleric's Amulet | 牧师护符 |
| `ITEM_CLERICPOPPET_DESC` | Use: Jump to an open tile next to an ally. | 使用：跳到友方旁边的空方格。 |
| `ITEM_CLERICPOPPET_NAME` | Cleric's Poppet | 牧师魔偶 |
| `ITEM_COLLARLESSAMULET_DESC` | Actions with a once per battle restriction can be cast once per turn instead. | 如果一个行动原本每场战斗可以用1次，现在改为每个回合能用1次。 |
| `ITEM_COLLARLESSAMULET_NAME` | Empty Amulet | 空白护符 |
| `ITEM_COLLARLESSPOPPET_DESC` | Use: Exchange your movement action for an additional basic attack, and vice versa. | 使用：将移动行动换成额外的普通攻击，或将普通攻击换成额外的移动行动。 |
| `ITEM_COLLARLESSPOPPET_NAME` | Blank Poppet | 空白魔偶 |
| `ITEM_CUREDISORDER_DESC` | Use to immediately remove one disorder on a cat. | 猫咪用了之后，立刻治好一项目毛病。 |
| `ITEM_CUREDISORDER_NAME` | Apple Cider Vinegar &amp; Honey | 苹果醋加蜂蜜 |
| `ITEM_CUREPARASITES_DESC` | Use to immediately make all parasites attached to a cat removable. | 猫咪用了之后，身上所有寄生虫立刻变成可以移除的状态。 |
| `ITEM_CUREPARASITES_NAME` | Ivermectin | 伊维菌素 |
| `ITEM_DRUIDAMULET_DESC` | Familiars you spawn attack a random enemy within their range when they are spawned. | 你召唤的跟班在生成时会随机攻击范围内的1个敌人。 |
| `ITEM_DRUIDAMULET_NAME` | Druid's Amulet | 德鲁伊护符 |
| `ITEM_DRUIDPOPPET_DESC` | Use: Teleport an ally to you. | 使用：把1个友方传送到你身边。 |
| `ITEM_DRUIDPOPPET_NAME` | Druid's Poppet | 德鲁伊魔偶 |
| `ITEM_FIGHTERAMULET_DESC` | Your spells cost 3 mana to cast, but each can only be cast once per turn. | 你的法术耗费3点魔能，但每个法术每个回合只能施放1次。 |
| `ITEM_FIGHTERAMULET_NAME` | Fighter's Amulet | 战士护符 |
| `ITEM_FIGHTERPOPPET_DESC` | Use: Take damage equal to your [img:int].<br>The next spell you cast this turn is free. | 使用：你有多少[img:int]，就受到多少伤害。<br>你这个回合下一次施放法术免费。 |
| `ITEM_FIGHTERPOPPET_NAME` | Fighter's Poppet | 战士魔偶 |
| `ITEM_HUNTERAMULET_DESC` | The first time you kill a unit each turn, gain 5 mana. | 每个回合你第一次击杀单位时，获得5点魔能。 |
| `ITEM_HUNTERAMULET_NAME` | Hunter's Amulet | 猎手护符 |
| `ITEM_HUNTERPOPPET_DESC` | Use: Collect an adjacent pickup and gain +1 Bonus Attack instead of its normal effects. | 使用：捡起前后左右相邻的1件可以捡起的物品，不会触发它的原有效果，而是获得1次奖励攻击。 |
| `ITEM_HUNTERPOPPET_NAME` | Hunter's Poppet | 猎手魔偶 |
| `ITEM_JESTERAMULET_NAME` | Jester's Amulet | 小丑护符 |
| `ITEM_JESTERPOPPET_DESC` | Use: Deals a random amount of damage. Requires line of sight. | 使用：造成伤害，数值随机。需要有视线。 |
| `ITEM_JESTERPOPPET_NAME` | Jester's Poppet | 小丑魔偶 |
| `ITEM_MAGEAMULET_DESC` | When you end your turn, if you cast exactly 1 spell, double cast your next spell. | 你的回合结束时，如果这个回合施放了刚好1个法术，那么下面1个法术会施放2次。 |
| `ITEM_MAGEAMULET_NAME` | Mage's Amulet | 法师护符 |
| `ITEM_MAGEPOPPET_DESC` | Use: Teleport diagonally any distance. | 使用：沿对角线传送，距离不限。 |
| `ITEM_MAGEPOPPET_NAME` | Mage's Poppet | 法师魔偶 |
| `ITEM_MONKAMULET_DESC` | When you deal damage to another unit, gain +1 [img:str] and +2 [img:dex] until the end of the turn. | 你对另一个单位造成伤害后，这个回合结束之前，[img:str]+1，[img:dex]+2。 |
| `ITEM_MONKAMULET_NAME` | Monk's Amulet | 武僧护符 |
| `ITEM_MONKPOPPET_DESC` | Use: Jump to a tile. Bounce off any unit you land on, damaging it. | 使用：跳到其他方格。如果落点有单位，那么被它弹开，但对它造成伤害。 |
| `ITEM_MONKPOPPET_NAME` | Monk's Poppet | 武僧魔偶 |
| `ITEM_NECROMANCERAMULET_DESC` | Your basic attack deals 0 damage but its status and hit effects are tripled. | 你的普通攻击造成0点伤害，但它施加的状态和命中效果增强2倍。 |
| `ITEM_NECROMANCERAMULET_NAME` | Necromancer's Amulet | 死灵法师的护符 |
| `ITEM_NECROMANCERPOPPET_DESC` | Use: Destroy an adjacent body. The next spell you cast costs 0 mana. | 使用：摧毁前后左右相邻的1具尸体。你接下来施放的1个法术耗费0点魔能。 |
| `ITEM_NECROMANCERPOPPET_NAME` | Necromancer's Poppet | 死灵法师魔偶 |
| `ITEM_PSYCHICAMULET_DESC` | After every sixth spell you cast, gain All Stats Up and +1 Magic Damage. | 每当你施放了6次法术，所有属性提升，同时魔法伤害+1。 |
| `ITEM_PSYCHICAMULET_NAME` | Psychic's Amulet | 灵能护符 |
| `ITEM_PSYCHICPOPPET_DESC` | Use: Push a unit within your line of sight away from you 10 tiles. | 使用：把你视线内的1个单位推开10格。 |
| `ITEM_PSYCHICPOPPET_NAME` | Psychic's Poppet | 灵能士魔偶 |
| `ITEM_STRAYANALGLAND_DESC` | When you take damage, spawn a Charmed Dip.<br>While downed, spawn a Charmed Dip at the end of each round. | 受到伤害时，产生1个【洗脑】的小粪。<br>倒地期间，每轮结束时产生1个【洗脑】的小粪。 |
| `ITEM_STRAYANALGLAND_NAME` | Stray Anal Gland | 流浪猫的肛门腺 |
| `ITEM_STRAYBLADDER_DESC` | Use: Infinite ranged attack that deals 1 damage. | 使用：远程攻击，范围无限，造成1点伤害。 |
| `ITEM_STRAYBLADDER_NAME` | Stray Bladder | 流浪猫的膀胱 |
| `ITEM_STRAYCOLLAR_DESC` | While you're downed, you have a 50% chance to revive with 1 HP at the end of each round and cure a random injury. | 倒地期间，每轮结束都有50%的几率以1点生命复活，同时随机治好1处伤残。 |
| `ITEM_STRAYCOLLAR_NAME` | Stray Collar | 流浪猫的项圈 |
| `ITEM_STRAYEYEBALL_DESC` | You can see EVERYTHING. Line of sight restrictions are ignored. | 你能看到一切，无视所有视线限制。 |
| `ITEM_STRAYEYEBALL_NAME` | Stray Eyeball | 流浪猫的眼球 |
| `ITEM_STRAYHAIRBALL_DESC` | Each time you take damage gain Poisonous 1. | 每次受到伤害时，获得1层【带毒】。 |
| `ITEM_STRAYHAIRBALL_NAME` | Stray Hairball | 流浪猫的毛球 |
| `ITEM_STRAYHEAD_DESC` | Use: Spawn 2 Charmed Flies. Gain +1 use whenever a familiar dies.<br>Allied flies stay with you between battles. | 使用：产生2个【洗脑】的苍蝇。每当有跟班死亡，使用次数就+1。<br>友方苍蝇会跟着你参加后面的战斗。 |
| `ITEM_STRAYHEAD_NAME` | Stray Head | 流浪猫的头 |
| `ITEM_STRAYPAW_DESC` | Use: Permanently lose -1 [img:con] and gain +10 [img:shield] | 使用：[img:con]永久-1，同时[img:shield]+10。 |
| `ITEM_STRAYPAW_NAME` | Stray Paw | 流浪猫的爪子 |
| `ITEM_STRAYTAIL_DESC` | Start each battle with -7 [img:lck]. | 每场战斗开始时，[img:lck]-7。 |
| `ITEM_STRAYTAIL_NAME` | Stray Tail | 流浪猫的尾巴 |
| `ITEM_STRAY_DESC` | Use: Spawn a Guppy familiar.<br>[s:.7](Usable once per battle.)[/s] | 使用：产生1个跟班嗝屁猫。<br>[s:.7]（每场战斗可以用1次）[/s] |
| `ITEM_STRAY_NAME` | Stray | 流浪猫 |
| `ITEM_TANKAMULET_DESC` | Your movement action is a jump. Landing on a unit deals damage and displaces it. | 你的移动行动变成跳跃。落在单位身上会造成伤害并把它挤开。 |
| `ITEM_TANKAMULET_NAME` | Tank's Amulet | 坦克护符 |
| `ITEM_TANKPOPPET_DESC` | Use: Throw an adjacent unit to an open tile. | 使用：把前后左右相邻的1个单位扔到空格。 |
| `ITEM_TANKPOPPET_NAME` | Tank's Poppet | 坦克魔偶 |
| `ITEM_THIEFAMULET_DESC` | When you collect a coin pickup, refresh your movement action.<br>1-2 extra coins spawn in each battle. | 你捡起钱时，你的移动行动刷新。<br>每场战斗会额外出现1到2块钱。 |
| `ITEM_THIEFAMULET_NAME` | Thief's Amulet | 盗贼护符 |
| `ITEM_THIEFPOPPET_DESC` | Use: Spawn 2-3 coins on random tiles. | 使用：随机在方格上生成2到3块钱。 |
| `ITEM_THIEFPOPPET_NAME` | Thief's Poppet | 盗贼魔偶 |
| `ITEM_TINKERERAMULET_DESC` | Your other equipment passive effects are doubled. | 你其他装备的被动效果翻倍。 |
| `ITEM_TINKERERAMULET_NAME` | Tinkerer's Amulet | 工匠护符 |
| `ITEM_TINKERERPOPPET_DESC` | Use: Fully heal a familiar and give it All Stats Up. | 使用：令1个跟班完全恢复生命，同时令它所有属性提升。 |
| `ITEM_TINKERERPOPPET_NAME` | Tinkerer's Poppet | 工匠魔偶 |
| `LEVELUP_CURE_DISORDER` | Select a disorder to remove | 选择要治好哪个毛病 |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_1` | [m:paranoid]Yeah yeah,<br>you got a streak of three...<br>Now quiet down... | [m:paranoid]行行，<br>三连胜了……<br>说话声音小点儿…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_10` | [m:happy]Now we can live on the lam together!<br>[s:1.3]Twin scumbags![/s] | [m:happy]以后咱俩就能一起东躲西藏了！<br>[s:1.3]人渣双胞胎！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_11` | [m:veryhappy][s:1.3]The Scumbag Twins![/s] | [m:veryhappy][s:1.3]人渣双胞胎！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_12` | [m:spacedout][s:.7]Scumbag Twins...[/s] | [m:spacedout][s:.7]人渣双胞胎……[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_13` | [s:.5]Twins...[/s] | [s:.5]双胞胎……[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_14` | [m:veryangry]Shhhh!<br>QUIET DOWN! | [m:veryangry]嘘——！<br>小点儿声！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_15` | [m:scared]I think a gang stalker is listening to us via the chip in your head... | [m:scared]我怀疑有个人就在用装你脑袋里的芯片偷听咱俩说话…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_16` | Just walk backwards and mumble.  That rewinds the tape... | 你一边倒着走，一边嘴里嘟囔，就能把录音倒回去…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_17` | [m:paranoid].... | [m:paranoid]…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_2` | [m:whispering]... | [m:whispering]…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_3` | You ever feel like you're being watched? | 你有没有感觉有人在盯着你？ |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_4` | [m:default]Well chances are you are having that feeling because you're being gang stalked. | [m:default]嗯，你有这种感觉，多半是因为有人在组团跟踪你。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_5` | You have been chosen by an unnamed organization to be followed, watched and harassed in very minor ways. | 有个无名组织盯上你了，派人跟踪你、监视你，还时不时给你找点小麻烦。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_6` | [m:questioning]Their goal you ask? | [m:questioning]你问他们图什么？ |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_7` | [m:angry]To make you look insane!!<br>Its happened to me too.  Why do you think I wear this mask? | [m:angry]就是要让别人觉得你疯了！！<br>我以前也遇到过。你以为我为什么蒙着脸？ |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_8` | [m:happy]But guess what? | [m:happy]不过你猜怎么着？ |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK3_9` | [m:veryhappy]I MADE YOU ONE TOO! | [m:veryhappy][s:1.3]我给你也做了一个！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_1` | [m:happy]A streak of five to the Throbbing Domain!?<br>Now we are talkin'! | [m:happy]搏动之地那条线连赢了五次？！<br>有两下子！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_2` | [m:default]Great work kid... | [m:default]菜鸡，表现得不错…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_3` | [m:grossedout]But for the love of God,<br>put a shirt on! | [m:grossedout]不过算我求你了，<br>套件衣服吧！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_4` | [m:pondering]You can't be roaming the streets with those things flapping in the wind... | [m:pondering]你不能迎着风把那两坨东西甩来甩去，满大街乱晃…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_5` | [m:happy]Here, you can have one of mine. | [m:happy]来，我这件衣服你穿着。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_6` | [m:questioning]Now it's going to be tight, but at least stick one of your udders in it... | [m:questioning]你穿着有点紧，不过起码能把一边的奶子塞进去…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_7` | [m:scared]*shudders* | [m:scared]*哆嗦* |
| `NPC_BUTCH_BUTCHQUESTS_ACT1STREAK5_8` | [m:paranoid]You look great... | [m:paranoid]真好看…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_1` | [m:shocked]A STREAK OF THREE TO THE RIFT!? | [m:shocked][s:1.3]裂隙路线三连胜？！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_10` | [m:winking]How do you think I got so popular? | [m:winking]你以为我为什么这么招人喜欢？ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_11` | [m:veryhappy]HONK HONK! | [m:veryhappy]嘀嘀——！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_2` | [m:happy]Jesus Christ lady!<br>I'm impressed! | [m:happy]耶稣基督啊！<br>大姐，我真是没想到！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_3` | [m:questioning]Now that I know you can hold your own, it's time to make sure you look the part. | [m:questioning]现在知道你有两把刷子了，就得给你设计个合适的形象了。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_4` | [m:happy]Check this out... | [m:happy]你看这个…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_5` | It's a Mustache! | 小胡子！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_6` | [m:veryhappy]Not only is this thing stylish, it's also functional! | [m:veryhappy]这玩意儿不光好看，还实用！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_7` | [m:happy]It acts like tiny handlebars on your face! | [m:happy]贴在脸上就跟一对小车把似的！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_8` | People will be begging you for rides all over town! | 满大街的人看见了，都得求你让他们坐你脸上骑两下！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK3_9` | [m:veryhappy]VROOM VROOM! | [m:veryhappy]轰轰——！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_1` | [m:veryhappy]Hell yes!<br>Now we are getting somewhere! | [m:veryhappy]太他妈好了！<br>有点眉目了！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_10` | [m:happy]Oh, he's so handsome too! | [m:happy]哎呀，他长得还特别帅！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_11` | [m:veryhappy]Big strong arms for stabbing! | [m:veryhappy]胳膊又粗又有劲，适合捅人！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_12` | [m:sad]... | [m:sad]…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_13` | [m:angry]Goddamnit...<br>MAN UP BUTCH! | [m:angry]他妈的……<br>[s:1.3]布奇，爷们点儿！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_14` | [m:angry]GAAAHHHH!!! | [m:angry][s:1.3]呃啊——！！！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_15` | [m:veryangry]When I find out who my father is, I swear to God I'm going to smash his head in with a tire iron! | [m:veryangry]等我知道我爸是谁了，我他妈绝对拎条换轮胎的撬棍砸烂他的脑袋！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_16` | [m:default]but I digress... | [m:default]扯远了…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_17` | [m:happy]Here! | [m:happy]来！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_18` | You deserve this, kid!<br>And nothing will change that! | 菜鸡，这是你应得的！<br>这一点永远不会变！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_2` | [m:happy]A streak of five!<br>Super proud of you, buddy! | [m:happy]五连胜啊！<br>姐们儿，真替你高兴！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_3` | To celebrate this achievement, I share with you... | 干成了这么大的事儿，得庆祝庆祝，送你样东西…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_4` | [m:winking]MY BLADE! | [m:winking][s:1.3]我的刀！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_5` | [m:pondering]When I was 11 my father gave me this blade as a reward for killing my first transient! | [m:pondering]我十一岁那年第一次杀流浪汉，我爸奖励了我这个！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_6` | [m:happy]He bent down,<br>kissed my forehead and said... | [m:happy]他弯下腰，<br>亲了一下我额头，说…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_7` | [m:spacedout]"You deserve this my son, I love you and nothing you can do will ever change that." | [m:spacedout]“儿子，这是你应得的。爸爸爱你，不管你干什么，爸爸都会爱你。” |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_8` | [m:sad]... | [m:sad]…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT2STREAK5_9` | Well I mean...<br>That's what he tells me in my dreams anyway... | 反正……<br>他在梦里是这么说的…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_1` | [m:happy]Ok, guess what?! | [m:happy]好，告诉你个好消息！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_10` | [m:angry]THAT'S MY BUSINESS, PUNK! | [m:angry][s:1.3]烂人，跟你没关系！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_11` | [m:pondering]Ok, since we are buddies now I'll tell ya... | [m:pondering]行吧，咱俩现在也算是好伙计了，就告诉你吧…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_12` | [m:happy]Tina isn't dead! | [m:happy]泰娜没死！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_13` | How crazy is that, right!? | 离谱吧？！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_14` | [m:grossedout]She's all weird and blobby now, and even bigger somehow. | [m:grossedout]她现在怪模怪样，跟坨烂泥一样，不知道怎么回事，个头比以前更大了。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_15` | [m:paranoid]Must be some serious chubby chasers around these parts if that beast is getting knocked up... | [m:paranoid]连这个怪物都能被搞成大肚子，这一带肯定是有谁就喜欢大胖妞这种类型…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_16` | [m:happy]Anyway have fun with WE-NA! | [m:happy]不说那些了，带着[s:1.3]小鸡纳好好玩去吧！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_2` | For streaking the Infinite three times in a row... | 为了奖励你无限世界这条线拿下三连胜…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_3` | [m:winking]I give to you... | [m:winking]我要送你…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_4` | [m:veryhappy]ONE OF TINA'S KITTENS! | [m:veryhappy][s:1.3]泰娜的猫崽子！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_5` | [m:happy]He's so damn cute and chunky!<br>I named him WE-NA! | [m:happy]肥嘟嘟，多他妈可爱！<br>给他起了个名字，叫[s:1.3]“鸡纳”！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_6` | [m:whispering]Because he looks like his mom, but he has a wiener. | [m:whispering]因为他长得像他妈，就是多了个小鸡鸡。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_7` | [m:questioning]Get it? | [m:questioning]懂了吧？ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_8` | [m:happy]Don't forget to feed him! WE-NA gets hangry fast! | [m:happy]别忘了喂他！[s:1.3]小鸡纳肚子饿了就发脾气！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK3_9` | [m:questioning]Oh... How did I get him? | [m:questioning]哦……你问我怎么弄到他的？ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_1` | [m:happy]Well well well... | [m:happy]哟哟哟…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_10` | [m:paranoid]Right? I mean, surely we can't be best buds or whatever.  That's stupid! | [m:paranoid]对吧？咱俩肯定不是什么好伙计，开玩笑！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_11` | [m:sad]stupid and dumb... | [m:sad]什么蠢叉玩笑…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_12` | ... | …… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_13` | [m:angry]Listen, I don't need friends! | [m:angry]我就告诉你，我不需要朋友！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_14` | [m:veryangry]All friends do is leave you high and dry when you need them the most! | [m:veryangry]朋友只会在你最需要他们的时候，把你撇在一边！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_15` | [m:angry]You don't wanna get mixed up with a guy like me, I'm a loner.... a rebel! | [m:angry]建议你别跟我这种人混在一起。我喜欢独来独往……天生不服管！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_16` | [m:paranoid]So get outta here kid! | [m:paranoid]行了，菜鸡，走吧！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_17` | [m:happy]Oh before I forget, take this to remember me by! | [m:happy]哦，差点忘了，这个给你，留着当个念想！ |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_18` | [m:winking]I made it myself. | [m:winking]我亲手做的。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_2` | [m:winking]The student becomes the master... | [m:winking]徒弟都能当师父了啊…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_3` | [m:paranoid]Normally I'd probably cut your throat at this point and take credit for your success... | [m:paranoid]要是换了平时，我可能已经抹了你脖子，把功劳全揽到自己头上了…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_4` | [m:sad]But I dunno... [m:happy]I'm honestly pretty proud of you. | [m:sad]不过，怎么说呢……[m:happy]我其实挺替你高兴的。 |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_5` | I've grown quite fond of you over our time together.  It's almost like we are pals or something... | 咱俩打交道到现在，感觉你这家伙人还不错，感觉咱俩跟好朋友似的…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_6` | [m:veryhappy]heh... | [m:veryhappy]嘿…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_7` | [m:angry]HA! | [m:angry][s:1.3]哈！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_8` | [m:confused]Us? Pals? What am I saying?  Friends are for losers... | [m:confused]咱俩？好朋友？我说什么呢？  废物才会交朋友…… |
| `NPC_BUTCH_BUTCHQUESTS_ACT3STREAK5_9` | [m:angry]A "Lone Wolf" doesn't get that title because he has buddies! | [m:angry]独狼要是有朋友，还能叫“独狼”吗？！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_1` | [m:idle]Not too bad,<br>not too bad... | [m:idle]不错，<br>还不错…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_10` | [m:default]... | [m:default]…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_11` | [m:winking]Give it a lick... | [m:winking]舔一下…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_2` | [m:pondering]I'm thinking this reward feels fitting... | [m:pondering]我感觉这个东西给你正合适…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_3` | [m:default]It's a hairball,<br>but this isn't some normal hairball...<br>[m:shocked]This one is MAGIC! | [m:default]是个毛球，<br>不是普通的毛球……<br>[m:shocked]它有[s:1.3]魔法！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_4` | [m:happy]Go ahead give it a lick and tell me how you feel. | [m:happy]先来舔一口，然后说说什么感觉。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_5` | [m:bored]... | [m:bored]…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_6` | [m:veryhappy]SIKE!! | [m:veryhappy]骗你哒！！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_7` | [m:happy]That's no hairball!<br>It's just some old merkin<br>I found behind Pinky Winkies! | [m:happy]就不是毛球！<br>是团旧的假阴毛，<br>我在丁莱士后边捡的！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_8` | [m:veryhappy]Hahahaha! | [m:veryhappy]哈哈哈哈！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATBONEYARD_9` | [m:happy][s:.7]Heh,[/s]<br>Eh, ok ok. Here.<br>Now THIS is the real magic hairball! | [m:happy][s:.7]嘿嘿，[/s]<br>行了行了，这个拿着，<br>这一个是真的魔法毛球！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_1` | [m:default]Well look at you!<br>All the way past the Caves huh? | [m:default]唷，可以啊！<br>连山洞都闯过去了？ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_2` | [m:whispering][s:.7]amateur[/s] | [m:whispering][s:.7]菜鸟。[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_3` | [m:pondering]Now about that compensation. | [m:pondering]来，之前说过给你报酬。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_4` | [m:default]Listen, I've been holding on to this little good luck charm for a while now, so take care of it. | [m:default]是这样，这个小护身符跟着我有一阵子了，你可得好好爱惜。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_5` | [m:paranoid]It's an old, dead cat's tail, I think... | [m:paranoid]好像是个死了的老猫尾巴…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_6` | [m:questioning]I actually found it in your basement ages ago.  Look familiar? | [m:questioning]老早之前在你们家地下室捡的，看着眼熟吗？ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_7` | [m:winking]Eh whatever.<br>Finders keepers, losers weepers right? | [m:winking]嗐，无所谓了。<br>谁捡着归谁，谁丢了怪谁，对吧？ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCAVES_8` | [m:happy]Nice doing business with ya! | [m:happy]跟你合作真痛快！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_1` | [m:default]Nice work, kid. | [m:default]菜鸡，干得漂亮。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_10` | [m:veryhappy]HAW HAW! | [m:veryhappy][s:1.3]哈哈哈！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_11` | [m:happy]heh... | [m:happy]咳…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_12` | [m:sad]Take the eyeball! | [m:sad]这个眼珠子给你了！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_2` | I got something for ya... | 奖励你个东西…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_3` | [m:happy]A cat's eyeball! | [m:happy]猫眼珠子！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_4` | [m:angry]Probably fell out of a cat that had a damn staring problem... | [m:angry]八成是哪个成天爱盯人的猫掉的…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_5` | [m:veryangry]I HATE WHEN CATS LOOK AT ME! | [m:veryangry][s:1.3]我就烦猫盯着我看！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_6` | [m:angry]What are they looking at me for anyway!?<br>What are they seeing!?[m:sad]<br>My scars? | [m:angry]看我干什么？！<br>有什么好看的？！[m:sad]<br>看我脸上的疤吗？ |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_7` | [m:pondering]Well I've had this one for as long as I can remember... | [m:pondering]这一道，打我记事的时候就有了…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_8` | [m:happy]I used to joke with people and say... | [m:happy]以前还跟人开玩笑说…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATCORE_9` | [m:winking]"That's where my extra head was attached!" | [m:winking]“我原来还有个脑袋，就长在这儿！” |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_1` | [m:happy]Hey... guess what? | [m:happy]嘿……猜猜怎么着？ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_10` | [m:paranoid]! | [m:paranoid]！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_11` | [m:winking]That's all bullshit though, I'm the one breaking into those houses... | [m:winking]不过都是扯淡，入室偷药的其实是我…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_12` | [m:whispering]But don't tell anyone! | [m:whispering]不许告诉别人啊！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_13` | [m:default]I'm using all the estrogen I find for a special project of mine... | [m:default]我弄到了那些雌激素，全都给我那个特别计划用了…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_14` | [m:veryhappy]I call it...<br>Project Bitch! | [m:veryhappy]我起了个名字，叫……<br>“布奇变婊”计划！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_2` | [m:whispering]I got a little head last night back behind your house... | [m:whispering]昨天晚上在你家后边找了张小嘴爽了一回…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_3` | [m:happy]And today I'm giving it to you! | [m:happy]今天把它送给你！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_4` | [m:default]It's a tuxedo cat's head... | [m:default]是只黑白猫的脑袋…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_5` | [m:scared]Around these parts those cats are considered cursed! | [m:scared]我们这儿都说这种猫不吉利！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_6` | [m:shocked]There is this wild rumor that a black and white cat haunts this town! | [m:shocked]最近有个很邪乎的说法，说县里有只黑白猫在作祟！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_7` | [m:scared]Creeping into old people's houses and stealing their pills! | [m:scared]悄悄溜进老头老太的家里边，偷他们的药！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_8` | [m:shocked]They even say he spanks the naughty old people! | [m:shocked]还有的说，要是哪家老年人太调皮，他还会打他们屁股！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATFUTURE_9` | TO DEATH!! | [s:1.3]活活打死！！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_1` | [m:happy]Wow, what an achievement! Time for a super awesome reward! | [m:happy]哇，太厉害了！这次得奖励你个超级棒的东西！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_2` | [m:veryhappy]A DEAD CAT! | [m:veryhappy][s:1.3]死猫一只！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_3` | [m:bored]Now I know at this point you've seen 1000's of dead cats... | [m:bored]我知道你现在肯定都见过几千只死猫了…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_4` | [m:pondering]But this one's special.  Some say it's the first cat that ever died! | [m:pondering]但这只不一样，有人说它是世界上死掉的第一只猫！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_5` | [m:angry]But those people are idiots... How the hell could this be the first cat that ever died? | [m:angry]不过那些人没脑子……怎么可能是世界上死掉的第一只猫？ |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_6` | [m:questioning]It's not even that old! Whatever, it's very stiff though... | [m:questioning]看着岁数也没多大！管它呢，反正硬梆梆的…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_7` | [m:pondering]You can kinda toss it like a frisbee. | [m:pondering]能当飞盘扔着玩。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATINFINITE_8` | [m:veryhappy]Here, catch! | [m:veryhappy]来，接着！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_1` | [m:default]Back from the Moon I see... | [m:default]从月球回来了啊…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_10` | Yadda yadda, all that weird shit you'd assume, so on and so forth. | 吧啦吧啦，反正就那些奇奇怪怪的玩法，你也能猜到，差不多就是这样。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_11` | ... | …… |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_12` | [m:angry]What?! | [m:angry]怎么啦？！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_2` | [m:happy]Well you earned this... | [m:happy]行，那给你这个…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_3` | It's a collar. | 一个项圈。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_4` | [m:default]You put it on to signify that I own you. | [m:default]你戴上就表示归我了…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_5` | [m:questioning]You are my willing slave to do with as I please... | [m:questioning]心甘情愿做我的奴隶，任我支配…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_6` | [m:pondering]Et cetera,<br>et cetera ... | [m:pondering]什么之类的…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_7` | [m:happy]See, I'm what you might call a sicko, and us sickos do stuff like this. | [m:happy]我呢，类似于你们说的变态，变态就爱干这种事儿。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_8` | [m:veryhappy]I'M JUST JOSHING YOU DUDE! [m:winking]<br>The collar is for your cat. | [m:veryhappy]朋友，逗你玩呢！[m:winking]<br>项圈是给你家猫的。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATMOON_9` | [m:default]You put it on a cat to show that they are your willing slave... | [m:default]给猫戴上，就表示它心甘情愿做你的奴隶…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_1` | [m:default]To celebrate your recent success I've decided to pass on one of my luckiest charms to you. | [m:default]你这次表现可以，我在我最灵的几个护身符里挑了一个，送你。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_10` | [m:angry]You weren't planning on killing him were you?<br>Because I called it! | [m:angry]你没打算杀他吧？<br>先说好，他这条命是我的！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_11` | [m:veryangry]YOU GOT THAT!?<br>NO ONE KILLS THE OLD MAN BUT ME! | [m:veryangry][s:1.3]听见没有？！[/s]<br>[s:1.3]老东西必须死在我手上！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_12` | [m:angry]... | [m:angry]…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_13` | [m:veryangry]LEAVE! | [m:veryangry][s:1.3]给我滚！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_2` | [m:happy]It's a Stray Paw! | [m:happy]是个流浪猫的爪子！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_3` | [m:default]I was snooping around your basement a while back and found it in a pile of old kids clothes. | [m:default]我之前在你家地下室乱翻，从一堆旧童装里翻出来的这个。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_4` | [m:pondering]Well I actually found 4 of them, but I sold the others to that stupid doctor... | [m:pondering]其实翻出来了四个，另外三个都卖给那个傻叉医生了…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_5` | [m:angry]God, that guy's voice!<br>UGH! | [m:angry]上帝啊，那家伙说话的那个声音！<br>呃啊！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_6` | I dunno what it is about it...<br>[m:sad]It just brings me to a place of utter helplessness... | 我也说不清楚怎么回事儿……<br>[m:sad]只要听见他说话，我就有种非常无助的感觉…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_7` | [m:veryangry]Then I get so mad I just want to cut his freaking head off! | [m:veryangry]然后就恼得恨不得能把他那个脑袋剁下来！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_8` | [m:angry]... | [m:angry]…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATPAST_9` | [m:questioning]You know I'm planning on killing him, right? | [m:questioning]现在知道我打算要他命了吧？ |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_1` | [m:shocked]Jesus Christ!<br>Look behind you!<br>You dropped something... | [m:shocked]耶稣基督啊！<br>看你身后！<br>有东西掉了…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_2` | [m:shocked][s:1.3]Is that your asshole!?[/s]<br>Did your brownie button just fall off as you waddled over here!? | [m:shocked][s:1.3]是你屁眼儿吗？！[/s]<br>我看你过来的时候屁股一扭一扭的，把菊花都扭掉了？！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_3` | [m:scared][s:.7]How does this even happen?[/s] Somebody help! This thing's mean bean machine has gone haywire! | [m:scared][s:.7]菊花也能扭掉吗？[/s]快来人啊！这家伙拉㞎㞎的玩意儿坏啦！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_4` | [m:bored]... | [m:bored]…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_5` | [m:happy]HA! Gotcha!<br>That's not your butthole, it's mine! | [m:happy]哈！吓着你啦！<br>那个屁眼儿不是你的，是我的！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_6` | [m:default]Well mine as in I own it... | [m:default]我意思是，那东西归我…… |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_7` | [m:pondering]Well I DID own it,<br>It's yours now! | [m:pondering]之前归我，<br>现在归你啦！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_8` | [m:default]Technically this thing is a cat's anal gland.  It's compacted, so careful when you handle it. | [m:default]准确说，这是猫的肛门腺，里面堵得结结实实，拿的时候小心点。 |
| `NPC_BUTCH_BUTCHQUESTS_BEATRIFT_9` | [m:happy]Nice doing business with ya! | [m:happy]跟你合作真痛快！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATTHROBBINGDOMAIN_1` | [m:shocked]You killed the king!? | [m:shocked]你把那个国王给杀了？！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATTHROBBINGDOMAIN_2` | [m:winking]Well that warrants a reward fit for one! | [m:winking]那得给你个合适的奖励！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATTHROBBINGDOMAIN_3` | [m:happy]TA DA!<br>It's a cat bladder! | [m:happy][s:1.3]铛铛！[/s]<br>猫膀胱一个！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATTHROBBINGDOMAIN_4` | [m:whispering]You can put your piss in it! | [m:whispering]可以盛尿喔！ |
| `NPC_BUTCH_BUTCHQUESTS_BEATTHROBBINGDOMAIN_5` | [m:default]... | [m:default]…… |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_1` | Ok listen,<br>I got a job for ya... | 那什么，<br>我这儿有活儿给你干…… |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_10` | [m:mocking]Real men just act on impulse! [m:angry]Going down in a flurry of fists and feces! | [m:mocking]真男人想到什么就干什么！[m:angry]就算倒下，也要倒得轰轰烈烈，拳头舞起来，大便溅起来！ |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_11` | [m:default]Now let me make myself clear,<br>these cats are mine! | [m:default]先把话说清楚，<br>这些猫都是我的！ |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_12` | [m:mocking]So the loot they come back with is also mine! | [m:mocking]所以它们带回来的东西也归我！ |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_13` | [m:pondering]You'll be compensated for your time of course. | [m:pondering]当然了，不可能让你白忙活。 |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_14` | [m:angry]But what's mine,<br>IS MINE! | [m:angry]但该是我的东西<br>就是我的！ |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_15` | [m:veryangry]NOW TAKE THESE TRASH CATS AND GO! | [m:veryangry][s:1.3]带着这几个小破猫，去吧！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_2` | [m:winking] A "Butch Job" so to speak... | [m:winking]是个口头交代的活儿…… |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_3` | [m:whispering]B Job for short... | [m:whispering]所以是个“口活儿”…… |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_4` | [m:happy]This job pays out with some sweet goodies,<br>[m:angry]so take it seriously! | [m:happy]办成了，好东西少不了你的，<br>[m:angry]认真点儿，当个事儿办！ |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_5` | [m:questioning]What I need you to do is simple...<br>just take strays I give you on adventures. | [m:questioning]其实很简单……<br>我给你几个流浪猫，你带它们去冒险。 |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_6` | [m:angry]WITHOUT PLANNING AHEAD! | [m:angry][s:1.3]不许事先做准备！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_7` | No breeding,<br>no fancy toys<br>or inbred monster freaks! | 不配猫，<br>不用花里胡哨的玩具，<br>也没有近亲配出来的那些怪物！ |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_8` | [m:veryangry]And definitely no<br>weiner boy,<br>dress wearing,<br>nancy boy nonsense! | [m:veryangry]肯定也不许搞<br>软蛋、<br>穿裙子、<br>娘娘腔什么的那一套！ |
| `NPC_BUTCH_BUTCHQUESTS_INTRODUCTION_9` | [m:angry]Planning ahead is for losers! | [m:angry]废物才会提前准备！ |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_1` | [m:questioning]Hey, um...<br>Have you ever heard of streaks? | [m:questioning]诶，呃……<br>你能一口气连干好几次吗？ |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_10` | Good luck! | 加油吧！ |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_2` | [m:shocked]! | [m:shocked]！ |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_3` | [m:veryangry]NO! NOT THE ONES IN YOUR PANTIES YOU NASTY OLD BAT! | [m:veryangry][s:1.3]不是跟人干！你个老不正经的！[/s] |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_4` | [m:angry]Streaks! | [m:angry]我说的是连胜！ |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_5` | [m:paranoid]<br>A continuous, unbroken sequence of consecutive goals! | [m:paranoid]<br>就是连着赢，每次出去都能胜利归来，中间一次都不断！ |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_6` | [m:winking]If you wanna impress me, try getting a streak of three in any act. | [m:winking]想让我刮目相看，就随便挑一幕，拿个三连胜。 |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_7` | [m:whispering]But if you want me to take my shirt off... try a streak of five... | [m:whispering]要是想让我脱上衣……那得五连胜…… |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_8` | [m:pondering]I got some other goodies waiting here for you too... | [m:pondering]我这儿还留了别的好东西给你…… |
| `NPC_BUTCH_BUTCHQUESTS_STREAKSINTRO_9` | [m:winking]Like some nice, clean, XXXXXL undies... | [m:winking]比如干干净净的XXXXXL码大裤衩…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_1` | [m:happy]Ok I gotta admit, you are killing it with my cats... | [m:happy]行，不得不说啊，你带着我这几只猫，活儿干得是真漂亮…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_10` | Because you are so utterly alone and all that... | 毕竟你那么孤独，身边什么人都没有…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_11` | [m:angry]... | [m:angry]…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_12` | [m:veryangry]If you don't like it you can just throw it away then! Why are you just standing there staring at me!? | [m:veryangry]不喜欢的话，就扔了啊！站在这儿瞪我干什么？！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_13` | [m:angry]Take your baby toy and piss off you freakin' lard ball! | [m:angry]你个死肥猪，带着你的宝宝玩具给我滚！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_2` | [m:winking]So, I've been kinda working on something for ya. | [m:winking]所以呢，我这阵子忙着给你做了样东西。 |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_3` | [m:paranoid]It's not very good but like, I made it myself, so that's gotta count for something right? | [m:paranoid]做工不怎么样，但是亲手做的，也能算份心意吧？ |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_4` | [m:pondering]It's a tiny doll, or whatever... | [m:pondering]是个小娃娃什么的…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_5` | [m:paranoid]It kinda looks like me, actually... Weird. | [m:paranoid]长得还有点像我……怪了。 |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_6` | [m:happy]Anyway,<br>I want you to have it! | [m:happy]反正呢，<br>想把它送给你！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_7` | [m:angry]But don't get it twisted! | [m:angry]不过你别想歪了！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_8` | [m:paranoid]This isn't some kinda heartwarming memento you can carry to remind you of me or nothin'! | [m:paranoid]不是什么暖心的小纪念品！不是要让你成天带着，然后看见它就想起来我，没那回事！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING1_9` | I just thought you might like to have a tiny me with you to give a little hug when you are lonely is all... | 我就是觉得，你可能想带个小一号的我在身边，孤独的时候能抱一抱，没别的意思…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_1` | [m:default]And with that,<br>Our time together ends... | [m:default]行了，<br>咱俩的交情就到这儿吧…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_10` | We are born alone and we die alone! Don't get it confused! | 出生的时候孤零零，死的时候也孤零零！不要有什么幻想！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_11` | [m:default]If you don't trust anyone, no one will ever let you down! | [m:default]谁都不要信，就永远不会有人让你失望！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_12` | [m:sad]... | [m:sad]…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_13` | [m:happy]But you did good out there! | [m:happy]不过你干得漂亮！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_14` | [m:paranoid]I'm proud of you... | [m:paranoid]我替你高兴…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_15` | [m:paranoid]... | [m:paranoid]…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_16` | [m:happy]Now take this and get outta here! | [m:happy]带着这个滚吧！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_2` | [m:happy]It's been nice doing business with you, watching you grow into a stone faced villain has been quite fulfilling. | [m:happy]跟你打交道挺开心，眼看着你变成了成天板着脸的恶人，我很有成就感。 |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_3` | [m:paranoid]You know, it's almost like you are my son in a way... | [m:paranoid]我跟你说，有时候都感觉你是我儿子…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_4` | [m:pondering]My giant, fat, dead, female son... | [m:pondering]大个子，一身肥肉，死了，还是个女的…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_5` | [m:questioning]Well listen up, because I'm going to leave you with a bit of advice my father wasn't ever able to give me... | [m:questioning]有些道理我爸之前没机会跟我说，我今天教给你，听好了…… |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_6` | [m:angry]People are animals, kid! | [m:angry]人也是动物！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_7` | They may act like they aren't, but when it comes down to it, everyone is only out for themselves! | 他们装得人模人样，真到了紧要关头，还不是只想着自己！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_8` | [m:paranoid]The only difference between humans and animals is animals won't lie and try and tell you they aren't animals! | [m:paranoid]人跟动物唯一的区别，是动物不会撒谎，说自己不是动物！ |
| `NPC_BUTCH_BUTCHQUEST_ENDING2_9` | [m:angry]Skinwalking wolves!<br>All of them! | [m:angry]一群披着人皮的狼！<br>全都是！ |
| `NPC_BUTCH_FAILJOB_A_1` | [m:happy]Hey loser! | [m:happy]诶，废物！ |
| `NPC_BUTCH_FAILJOB_A_2` | [m:paranoid]It's cool that I call you loser, right? I mean, at this point we are pretty close... | [m:paranoid]叫你废物，不介意吧？咱俩现在都这么熟了…… |
| `NPC_BUTCH_FAILJOB_A_3` | [m:questioning]People who are friendly rib each other with swear words and slurs, it's just what we do! | [m:questioning]交情好的人之间都会互相损，什么脏话、难听的话，随便说！咱们一直不都是这样！ |
| `NPC_BUTCH_FAILJOB_A_4` | [m:pondering]Right? | [m:pondering]对吧？ |
| `NPC_BUTCH_FAILJOB_A_5` | [m:paranoid]I mean if I'm overstepping, let me know but like, if you just stop losing you'd probably hear the word loser a lot less... | [m:paranoid]哪句话要是说过头了，你就告诉我。不过你要是别一个劲儿输，估计我也不会动不动就叫你“废物”…… |
| `NPC_BUTCH_FAILJOB_A_6` | [m:mocking]YOU FAT OLD BITCH! | [m:mocking][s:1.3]你个肥猪老贱人！[/s] |
| `NPC_BUTCH_FAILJOB_A_7` | [m:winking]Haha, jk buddy! | [m:winking]哈哈，姐们儿，说着玩的！ |
| `NPC_BUTCH_FAILJOB_B_1` | [m:bored]Uh oh,<br>someone made an oopsie! | [m:bored]哎哟，<br>有人失误了！ |
| `NPC_BUTCH_FAILJOB_B_2` | [m:pondering]I wonder at what point does your empathy kick in and you start feeling bad for sending kittens to the slaughter over and over again. | [m:pondering]你一回又一回带着小猫去送命，我就好奇了，你什么时候才会良心发现，知道愧疚？ |
| `NPC_BUTCH_FAILJOB_B_3` | ... | …… |
| `NPC_BUTCH_FAILJOB_B_4` | [m:paranoid]No reaction huh?<br>[m:happy]A true psycho! | [m:paranoid]一点反应都没有？<br>[m:happy]你真的是个变态！ |
| `NPC_BUTCH_FAILJOB_B_5` | Well you have my respect, buddy!<br>Don't let the world guilt you into feeling feelings! | 行，姐们儿，佩服你！<br>就不要因为什么良心不良心的动感情！ |
| `NPC_BUTCH_FAILJOB_B_6` | [m:veryangry]Feelings suck! | [m:veryangry]动感情是真麻烦！ |
| `NPC_BUTCH_FAILJOB_B_7` | [m:angry]If you want my advice just take all those feelings... | [m:angry]要我说，你就把那些感情全都…… |
| `NPC_BUTCH_FAILJOB_B_8` | Smash them down into a hard blunt object and use them to bash the hell out of someone that looks like your father! | 压成梆梆硬的一块，找个长得像你爸的人，抡起来往死里砸！ |
| `NPC_BUTCH_FAILJOB_C_1` | [m:paranoid]So you screwed up again, huh? | [m:paranoid]又搞砸了呵？ |
| `NPC_BUTCH_FAILJOB_C_2` | [m:questioning]Listen, I know I've given you a lot of tips over our time together but I'll give you one more. | [m:questioning]那什么，咱俩认识到现在，我知道我给你支过不少招。今天再给你支一招。 |
| `NPC_BUTCH_FAILJOB_C_3` | [m:bored]Stop trying and give up. | [m:bored]别试了，放弃吧。 |
| `NPC_BUTCH_FAILJOB_C_4` | [m:winking]... | [m:winking]…… |
| `NPC_BUTCH_FAILJOB_D_1` | [m:mocking]Well if it isn't the giant dummy! | [m:mocking]哟，这不是大傻子吗！ |
| `NPC_BUTCH_FAILJOB_D_2` | [m:angry]Waddling its way back to daddy with pockets as empty as their skull! | [m:angry]一晃一晃地回来找爸爸啦，口袋空得跟脑袋一样！ |
| `NPC_BUTCH_FAILJOB_D_3` | [m:veryangry]DO YOUR GODDAMN JOB! | [m:veryangry][s:1.3]你他妈给我把活儿干好啊！[/s] |
| `NPC_BUTCH_FAILJOB_D_4` | [m:paranoid]Ugh... sorry I'm a bit off today.  Shortly before you showed up this giant blob murdered 4 of my cats and tried to talk to me... | [m:paranoid]唉……不好意思，我今天不太爽。你过来之前，有一大坨东西刚杀了我四只猫，还想跟我说话…… |
| `NPC_BUTCH_FAILJOB_D_5` | [m:veryangry]NO WAIT!<br>THAT'S HAPPENING NOW! | [m:veryangry][s:1.3]不是，等一下！[/s]<br>[s:1.3]我说的就是你！[/s] |
| `NPC_BUTCH_FAILJOB_D_6` | [m:angry]GO AWAY! | [m:angry][s:1.3]给我滚！[/s] |
| `NPC_BUTCH_FAILJOB_E_1` | [m:pondering]Mmmm hmm... Hey listen. | [m:pondering]嗯唔……诶，那什么。 |
| `NPC_BUTCH_FAILJOB_E_2` | [m:paranoid]If your plan is to kill my cats four at a time, just let me know and we could have a stomping party together... | [m:paranoid]你要是打算一次弄死我四只猫，直接跟我说，咱俩可以一起踩个痛快…… |
| `NPC_BUTCH_FAILJOB_E_3` | [m:angry]I'm not some voyeur you freaking sicko! | [m:angry]我没有在旁边偷窥的癖好，你个死变态！ |
| `NPC_BUTCH_FAILJOB_E_4` | [m:veryangry]STOP KILLING CATS WITHOUT ME! | [m:veryangry][s:1.3]不要再背着我害猫！[/s] |
| `NPC_BUTCH_JOBWIN_A_1` | [m:questioning]Got lucky, huh? | [m:questioning]哟，这次走运了呵？ |
| `NPC_BUTCH_JOBWIN_A_10` | [m:questioning]What is wrong with you? That's a classic funny visual... | [m:questioning]你什么情况？那个场面多经典，想想都觉得搞笑…… |
| `NPC_BUTCH_JOBWIN_A_11` | [m:winking]and the fact she's dead just makes it more funny... | [m:winking]再想想她已经死了，就更搞笑了…… |
| `NPC_BUTCH_JOBWIN_A_12` | [m:bored]... | [m:bored]…… |
| `NPC_BUTCH_JOBWIN_A_13` | [m:default]Dude, whatever.<br>Here take this and leave. | [m:default]算了。<br>朋友，拿着这个走吧。 |
| `NPC_BUTCH_JOBWIN_A_2` | [m:happy]Yeah me too! | [m:happy]我也走运了！ |
| `NPC_BUTCH_JOBWIN_A_3` | [m:winking]Your mom dropped by when you were gone... | [m:winking]你妈过来了一趟…… |
| `NPC_BUTCH_JOBWIN_A_4` | [m:veryhappy]HA! | [m:veryhappy][s:1.3]哈！[/s] |
| `NPC_BUTCH_JOBWIN_A_5` | [m:paranoid]... | [m:paranoid]…… |
| `NPC_BUTCH_JOBWIN_A_6` | [m:angry]God you have a terrible sense of humor, or maybe you are deaf... | [m:angry]上帝啊，你是一点幽默感都没有，还是耳朵聋了…… |
| `NPC_BUTCH_JOBWIN_A_7` | [m:veryangry]I HAD SEX WITH YOUR PRUNE OF A MOTHER! | [m:veryangry][s:1.3]我跟你妈上床了！皱巴得跟梅干一样！[/s] |
| `NPC_BUTCH_JOBWIN_A_8` | [m:bored]... | [m:bored]…… |
| `NPC_BUTCH_JOBWIN_A_9` | [m:paranoid]Why aren't you laughing?  Can you not picture us nude doing the deed? | [m:paranoid]怎么不笑啊？想象不出我们俩脱光了干那事儿是什么样子？ |
| `NPC_BUTCH_JOBWIN_B_1` | [m:shocked]Wow! I didn't think you had it in you. | [m:shocked]哇！没想到你有点儿本事。 |
| `NPC_BUTCH_JOBWIN_B_2` | [m:paranoid]Your skills are growing... I fear one day I'll need to kill you to assert dominance... | [m:paranoid]越来越厉害了啊……我现在担心哪天得要了你的命，大家才能明白谁是老大…… |
| `NPC_BUTCH_JOBWIN_B_3` | [m:idle]But that day is months away so just relax and enjoy the time you have left! | [m:idle]不过现在说那些还早，少说还得几个月。放轻松，好好享受这段时间吧！ |
| `NPC_BUTCH_JOBWIN_B_4` | [m:happy]Here is what I owe you.<br>[m:winking]Don't spend it all in one place! | [m:happy]喏，说好的报酬。<br>[m:winking]别一下子全花完了啊！ |
| `NPC_BUTCH_JOBWIN_C_1` | [m:paranoid]Interesting tactics, kid. Sometimes brute force is the way to go. | [m:paranoid]菜鸡，你这个办法有意思，有时候硬来就对了。 |
| `NPC_BUTCH_JOBWIN_C_2` | [m:default]Here is what I owe you, but I got another job for ya... | [m:default]喏，说好的报酬。不过还有个活儿给你…… |
| `NPC_BUTCH_JOBWIN_C_3` | [m:paranoid]Do you have any idea where that doctor is these days? | [m:paranoid]知道那个医生最近去哪儿了吗？ |
| `NPC_BUTCH_JOBWIN_C_4` | [m:pondering]He's not in his lab... | [m:pondering]实验室没他人影…… |
| `NPC_BUTCH_JOBWIN_C_5` | [m:questioning]I was going to merk him yesterday but when I showed up, he was gone. | [m:questioning]本来昨天想过去宰了他，到了才发现他不在那儿。 |
| `NPC_BUTCH_JOBWIN_C_6` | [m:paranoid]Just an empty lab full of the ugliest cats you've ever seen! | [m:paranoid]实验室一个人都没有，就一屋子丑猫，你这辈子都没见过那么丑的猫！ |
| `NPC_BUTCH_JOBWIN_C_7` | [m:sad]... | [m:sad]…… |
| `NPC_BUTCH_JOBWIN_C_8` | [m:default]Anyway, let me know if you see him again. | [m:default]反正，要是再见着他，记得跟我说一声。 |
| `NPC_BUTCH_JOBWIN_D_1` | [m:shocked]Hey uh, something freaking weird just happened while you were gone... | [m:shocked]诶，呃，你不在的时候，出了件特别邪门的事儿…… |
| `NPC_BUTCH_JOBWIN_D_10` | [m:scared]... | [m:scared]…… |
| `NPC_BUTCH_JOBWIN_D_2` | [m:paranoid]I tracked down that doctor and just when I got the garrote wire around his neck... | [m:paranoid]那个医生我找到了，刚把钢丝绕在他脖子上…… |
| `NPC_BUTCH_JOBWIN_D_3` | [m:shocked]another one of him started beating the hell out of me! | [m:shocked]又冲出来一个他，打了我个半死！ |
| `NPC_BUTCH_JOBWIN_D_4` | [m:scared]HE HAS A TWIN!<br>Isn't that wild!? | [m:scared][s:1.3]他们是双胞胎！[/s]<br>扯淡吧？！ |
| `NPC_BUTCH_JOBWIN_D_5` | [m:pondering]I wonder if that's somehow tied to his twin experiments... | [m:pondering]不知道跟他那些双胞胎实验有没有关系…… |
| `NPC_BUTCH_JOBWIN_D_6` | [m:paranoid]Anyway I just kinda stood there, shocked and they both ran away together down an alleyway. | [m:paranoid]反正我就愣住了，站那儿眼睁睁看着他俩一起跑进巷子了。 |
| `NPC_BUTCH_JOBWIN_D_7` | [m:scared]so im super spooked right now... | [m:scared]我现在心里还直发毛…… |
| `NPC_BUTCH_JOBWIN_D_8` | [m:default]Oh you are waiting to get paid huh? Sure yeah whatever... | [m:default]哦，等着拿报酬呢？嗯，行，行吧…… |
| `NPC_BUTCH_JOBWIN_D_9` | here... | 给…… |
| `NPC_BUTCH_JOBWIN_E_1` | [m:grossedout]Man I think I'm coming down with something... | [m:grossedout]啊呀，感觉我好像病了…… |
| `NPC_BUTCH_JOBWIN_E_2` | [m:paranoid]Sometimes I think this mask doesn't work... | [m:paranoid]有时候真觉得这个蒙面没有用…… |
| `NPC_BUTCH_JOBWIN_E_3` | [m:sad]*sniffle* | [m:sad]*吸鼻子* |
| `NPC_BUTCH_JOBWIN_E_4` | [m:paranoid]Anyway, here's your compensation... See ya. | [m:paranoid]不说那些了，报酬给你……回见。 |
| `NPC_BUTCH_JOBWIN_F_1` | [m:happy]Wow you really killed it out there! | [m:happy]嚯，你这趟杀疯啦！ |
| `NPC_BUTCH_JOBWIN_F_10` | [m:winking]INFINITE BEDPAN LOOP! | [m:winking][s:1.3]便盆就能无限进货啦！[/s] |
| `NPC_BUTCH_JOBWIN_F_2` | [m:pondering]You know what I like about killing stuff? | [m:pondering]知道杀起来最过瘾的是什么吗？ |
| `NPC_BUTCH_JOBWIN_F_3` | [m:veryhappy]The power! | [m:veryhappy]那种生杀予夺的感觉！ |
| `NPC_BUTCH_JOBWIN_F_4` | [m:paranoid]Oh, and the fact that when you kill something you automatically gain everything they own! | [m:paranoid]哦对，还有，宰了谁，谁的东西就全归你！ |
| `NPC_BUTCH_JOBWIN_F_5` | [m:happy]Do you have any idea how many bedpans and walkers I have at this point!? | [m:happy]知道我现在攒了多少便盆和助行架了吗？！ |
| `NPC_BUTCH_JOBWIN_F_6` | [m:pondering]I should open a store... | [m:pondering]我该开家店…… |
| `NPC_BUTCH_JOBWIN_F_7` | [m:happy]"Butch's shop for the old and bewildered" | [m:happy]“布奇糊涂老人用品店” |
| `NPC_BUTCH_JOBWIN_F_8` | [m:paranoid]... | [m:paranoid]…… |
| `NPC_BUTCH_JOBWIN_F_9` | [m:whispering]The shop is also a trap! | [m:whispering]然后是家黑店！ |
| `NPC_BUTCH_JOBWIN_G_1` | [m:angry]Christ kid, you stink! | [m:angry]基督啊，你怎么那么臭！ |
| `NPC_BUTCH_JOBWIN_G_2` | [m:grossedout]Not like "stink" as in "suck", but stink as in you reek... | [m:grossedout]不是说你打得臭，是你自己臭得熏人…… |
| `NPC_BUTCH_JOBWIN_G_3` | You smell like fish heads and beef tallow... | 一股鱼头和牛油的味儿…… |
| `NPC_BUTCH_JOBWIN_G_4` | [m:default]Here, wait a second I'll hose you down... | [m:default]过来，等一下，我拿水管给你冲冲…… |
| `NPC_BUTCH_JOBWIN_G_5` | [m:paranoid]... | [m:paranoid]…… |
| `NPC_BUTCH_JOBWIN_G_6` | [m:happy]Eh whatever, you still smell like a winner to me buddy! | [m:happy]嗐，无所谓了，怎么样我都能闻出你身上赢家的味儿！ |
| `NPC_BUTCH_JOBWIN_H_1` | [m:happy]The winning continues! | [m:happy]又赢啦！ |
| `NPC_BUTCH_JOBWIN_H_2` | [m:paranoid]Man, I can't believe I was actually planning on killing you last week... | [m:paranoid]啊呀，真的是，我上个礼拜居然还打算把你杀了…… |
| `NPC_BUTCH_JOBWIN_H_3` | [m:questioning]What an idiot move that would have been... | [m:questioning]真要是杀了，我就成傻叉了…… |
| `NPC_BUTCH_JOBWIN_H_4` | [m:happy]I'll save your murder for the next time you fail! | [m:happy]还是等你下次搞砸了再动手吧！ |
| `NPC_BUTCH_JOBWIN_H_5` | [m:winking]Haw haw! | [m:winking]哇哈哈！ |
| `NPC_BUTCH_STREAKFAIL_A_1` | [m:shocked]STREAK BROKEN!? | [m:shocked][s:1.3]连胜断了？！[/s] |
| `NPC_BUTCH_STREAKFAIL_A_2` | [m:sad]Honestly it's not a huge deal, it's whatever. | [m:sad]其实，也没什么大不了，无所谓。 |
| `NPC_BUTCH_STREAKFAIL_A_3` | [m:paranoid]Don't beat yourself up about it, performance anxiety happens to the best of us! | [m:paranoid]不用怪自己，谁都有紧张到发挥失常的时候！ |
| `NPC_BUTCH_STREAKFAIL_A_4` | One minute you're in the zone pumpin' away [m:spacedout]and suddenly a foggy memory from your childhood appears! | 上一秒干得正起劲，[m:spacedout]下一秒，就突然模模糊糊冒出来一段小时候的记忆！ |
| `NPC_BUTCH_STREAKFAIL_A_5` | The silhouette of your father! [m:scared]There is something in his hand, something sharp! | 是你爸的影子！[m:scared]他手上拿了把刀！ |
| `NPC_BUTCH_STREAKFAIL_A_6` | Fear washes over you as you drop to the floor, [m:sad]your lover groans with disappointment... no call the next day. | 你吓得瘫在了地上，[m:sad]对方失望地叹了口气……第二天连电话都没打。 |
| `NPC_BUTCH_STREAKFAIL_A_7` | [m:paranoid]Just a flaccid man, with a flaccid heart... | [m:paranoid]男人蔫了，心也蔫了…… |
| `NPC_BUTCH_STREAKFAIL_B_1` | [m:paranoid]Well there goes your streak, I was really rooting for you too! | [m:paranoid]连胜没了，我还那么努力给你加油来着！ |
| `NPC_BUTCH_STREAKFAIL_B_10` | [m:shocked]... | [m:shocked]…… |
| `NPC_BUTCH_STREAKFAIL_B_11` | [m:veryangry]I HATE YOU! | [m:veryangry][s:1.3]我讨厌你！[/s] |
| `NPC_BUTCH_STREAKFAIL_B_2` | [m:questioning]People who are friendly root for one another on occasion, so that's what I'm doing. | [m:questioning]交情好的人之间偶尔也会互相打打气嘛。 |
| `NPC_BUTCH_STREAKFAIL_B_3` | [m:pondering]... | [m:pondering]…… |
| `NPC_BUTCH_STREAKFAIL_B_4` | Do you think like, maybe after all this cat stuff is finished maybe... | 你说等猫的这些事儿忙活完了，咱们能不能找个时间…… |
| `NPC_BUTCH_STREAKFAIL_B_5` | [m:happy]Heh, nevermind... | [m:happy]咳，算了，当我没说…… |
| `NPC_BUTCH_STREAKFAIL_B_6` | [m:angry]*stupid, stupid, emotional idiot!* | [m:angry]*蠢货，大蠢货，自作多情！* |
| `NPC_BUTCH_STREAKFAIL_B_7` | [m:shocked]... | [m:shocked]…… |
| `NPC_BUTCH_STREAKFAIL_B_8` | [m:veryangry]I WAS TALKING ABOUT YOU! | [m:veryangry][s:1.3]我说你呢！[/s] |
| `NPC_BUTCH_STREAKFAIL_B_9` | [m:angry]*shut up, shut up, you are making it worse* | [m:angry]*别说了，越描越黑* |
| `NPC_BUTCH_STREAKFAIL_C_1` | [m:paranoid]Hey buddy, we all make mistakes... | [m:paranoid]姐们儿，是人就会犯错…… |
| `NPC_BUTCH_STREAKFAIL_C_2` | [m:happy]Like your mom making you for instance! | [m:happy]比如你妈让你来到了这个世界！ |
| `NPC_BUTCH_STREAKFAIL_C_3` | [m:winking]HA! | [m:winking][s:1.3]哈！[/s] |
| `NPC_BUTCH_STREAKFAIL_C_4` | [m:paranoid]But seriously... do you ever feel like you are a mistake? | [m:paranoid]不过说真的……你有没有过“自己就是个错误”这种感觉？ |
| `NPC_BUTCH_STREAKFAIL_C_5` | [m:sad]Like just a sub-human monster that will never fit in because whoever made you fucked up... | [m:sad]就是，成了个不算人的怪物，去哪儿都格格不入，就因为生你的人当初他妈的玩砸了…… |
| `NPC_BUTCH_STREAKFAIL_C_6` | Ugh, I hate feelings... | 唉呃，我最烦感情这个东西…… |
| `NPC_BUTCH_STREAKFAIL_C_7` | [m:angry]Thoughts too! I hate those! | [m:angry]还有脑子里的念头！也不喜欢！ |
| `NPC_BUTCH_STREAKFAIL_C_8` | [m:pondering]What was I saying? Oh yeah, you broke your streak... | [m:pondering]刚才说什么来着？哦对，你连胜断了…… |
| `NPC_BUTCH_STREAKFAIL_C_9` | [m:happy]So what?  Pffft, pick yourself up and move on! | [m:happy]那怎么了？ 嘁，爬起来接着干！ |
| `NPC_BUTCH_STREAKFAIL_D_1` | [m:paranoid]Man, losing a streak like that must feel horrible... | [m:paranoid]啊呀，连胜就这么断了，肯定想死的心都有了…… |
| `NPC_BUTCH_STREAKFAIL_D_2` | [m:questioning]I can't say I've ever felt that way.  I've always been a winner... | [m:questioning]我是没体验过那种感觉，毕竟我都没败过…… |
| `NPC_BUTCH_STREAKFAIL_D_3` | [m:happy]I've got a bag full to the brim with trophies to prove it! | [m:happy]我奖杯装了满满一口袋！ |
| `NPC_BUTCH_STREAKFAIL_D_4` | [m:pondering]MVP, 1st place, World's Best Uncle... etc. | [m:pondering]最佳选手、冠军、全球最好的叔叔……多着呢。 |
| `NPC_BUTCH_STREAKFAIL_D_5` | [m:winking]Hell, I've even got a glass eye and a pacemaker! | [m:winking]嗐，我连假眼珠和心脏起搏器都有！ |
| `NPC_BUTCH_STREAKFAIL_D_6` | [m:happy]Yup, I'm a winner to my core! | [m:happy]嗯，我就是个不败之身！ |
| `NPC_BUTCH_STREAKFAIL_E_1` | [m:paranoid]Damn kid, you break streaks like I break hearts... | [m:paranoid]我靠，菜鸡，你怎么动不动连胜就断了，跟我动不动就让人心碎一样…… |
| `NPC_BUTCH_STREAKFAIL_E_2` | [m:mocking]Yeah, it's true, you could say I'm a bit of a Don Juan with the Boon County population. | [m:mocking]确实，我也算得上是布恩县的唐璜了。 |
| `NPC_BUTCH_STREAKFAIL_E_3` | [m:pondering]And you know what they say about Latin lovers, right? | [m:pondering]你知道他们都是怎么说拉美人谈恋爱的吧？ |
| `NPC_BUTCH_STREAKFAIL_E_4` | [m:shocked]Racist stuff! | [m:shocked]各种种族歧视！ |
| `NPC_BUTCH_STREAKFAIL_E_5` | [m:paranoid]... | [m:paranoid]…… |
| `NPC_BUTCH_STREAKFAIL_E_6` | [m:default]Anyway, better luck next time! | [m:default]不说那些了，祝你下次好运！ |
| `NPC_BUTCH_STREAKFAIL_F_1` | [m:shocked]What are you doing!? | [m:shocked]你干什么呐？！ |
| `NPC_BUTCH_STREAKFAIL_F_2` | [m:paranoid]Why did you go and break your streak!? | [m:paranoid]好好的连胜，怎么让你给断了？！ |
| `NPC_BUTCH_STREAKFAIL_F_3` | [m:questioning]I got a tip for ya,<br>so open those ears! | [m:questioning]我给你支一招，<br>竖起耳朵听好了！ |
| `NPC_BUTCH_STREAKFAIL_F_4` | When in doubt, [m:veryhappy]<br>CHEAT! | 拿不准怎么办的话，[m:veryhappy]<br>就[s:1.3]作弊！[/s] |
| `NPC_BUTCH_STREAKFAIL_F_5` | [m:paranoid]Buy a gun or something,<br>I dunno. | [m:paranoid]买把枪什么的，<br>自己决定。 |
| `NPC_BUTCH_STREAKFAIL_F_6` | [m:happy]Rules are like jaws, they were meant to be broken! | [m:happy]规则跟脑袋一样，都是等着打破的！ |
| `NPC_TINK_TINK_MAXQ1_1` | [m:veryangry]STOP BLACKMAILING ME! | [m:veryangry][s:1.3]不要再敲诈我啦！[/s] |
| `NPC_TINK_TINK_MAXQ2_1` | [m:paranoid]Why are you extorting me!? What did I ever do to you!? | [m:paranoid]为什么一直勒索我？！我怎么得罪你了？！ |
| `NPC_TINK_TINK_MAXQ3_1` | [m:veryangry]STOP SENDING ME CATS, YOU BITCH! | [m:veryangry][s:1.3]贱人，不要再送猫过来啦！[/s] |
| `NPC_TINK_TINK_MAXQ4_1` | [m:scared]NOT AGAIN! WHY!? | [m:scared][s:1.3]不要送啦！干什么啊？！[/s] |
| `NPC_TINK_TINK_MAXQ5_1` | [m:sad]Please! No more! I can't keep doing this! | [m:sad]求求你了！别送了！我不行了！ |
| `NPC_TRACY_SHOP_WELCOME_VET_A_1` | [m:happy]Regretting your life choices huh? [m:angry]GOOD![m:default] | [m:happy]后悔选了这条路啊？[m:angry]那就好！[m:default] |
| `NPC_TRACY_SHOP_WELCOME_VET_B_1` | [m:default]Listen, don't assume that just because I'm selling this stuff I'm a<br>"Disease shamer"... | [m:default]那什么，别看我卖这些东西，就觉得我在搞什么<br>“疾病歧视”…… |
| `NPC_TRACY_SHOP_WELCOME_VET_C_1` | [m:default]Oh look, it appears you have some humanity left in you... | [m:default]哟，看样子你还有点人性嘛…… |
| `NPC_TRACY_SHOP_WELCOME_VET_D_1` | [m:default]Just so you know, I don't approve of the removal of parasites...<br>[m:veryangry]SQUATTERS RIGHTS I SAY![m:default] | [m:default]先说一声，我不赞成清理寄生虫……<br>[m:veryangry][s:1.3]住进来了就有居住权！[/s][m:default] |
| `NPC_TRACY_SHOP_WELCOME_VET_E_1` | [m:shocked]Oh quick, let's buy some factory made creams and lotions to fill our loved ones with carcinogens and make [m:angry]the mega corporations stranglehold on society that much stronger! | [m:shocked]哦，快去买点工厂生产的药膏和乳液，给咱们的宝贝灌一肚子致癌物，好让[m:angry]那些大公司把整个社会的脖子掐得再紧一点！ |
| `NPC_TRACY_SHOP_WELCOME_VET_E_2` | [m:mocking]WHAT A GOOD CONSUMER YOU ARE![m:default] | [m:mocking][s:1.3]你真是模范消费者！[/s][m:default] |
| `OBJECT_CATBOMB_NAME` | Cat Bomb | 猫咪炸弹 |
| `SETBONUS_BUTCH_DESC` | Your basic attack inflicts Bruise 1. | 你的普通攻击会施加1层【瘀伤】。 |
| `SETBONUS_BUTCH_NAME` | Butch | 布奇 |
| `SETBONUS_GUPPY_DESC` | You will live forever... | 你将长生不死…… |
| `SETBONUS_GUPPY_NAME` | Guppy | 嗝屁猫 |
| `SETTINGS_CONTROLBINDING_GAMESPEEDDOWN` | Combat Speed- | 战斗速度- |
| `SETTINGS_CONTROLBINDING_GAMESPEEDUP` | Combat Speed+ | 战斗速度+ |

## Changed

| Key | English | 原简体中文 | 新简体中文 |
| --- | --- | --- | --- |
| `ABILITY_100HANDSLAP2_DESC` | A ten-hit multi-strike melee attack with Knockback 10 at the end of the combo. Each hit has a 10% chance to inflict Bruise. The final hit deals extra damage. | 近身10段攻击，最后1段击退10格。每段攻击有10%的几率施加【瘀伤】。最后1击伤害增加。 | 近身10段攻击，最后1段击退10格。每段攻击有10%的几率造成【瘀伤】。最后1击伤害增加。 |
| `ABILITY_ABSORB2_DESC` | Spend all of your mana and heal that much HP. Excess healing is converted into [img:shield]. | 耗费自身所有魔能，恢复等量的生命。溢出的恢复会转化为[img:shield]。 | 耗费自身所有魔能，恢复等量的生命。溢出的恢复会转化为 [img:shield]。 |
| `ABILITY_ADOUBMENT2_DESC` | Heal or revive a unit and remove its debuffs. That unit gets +1 to 3 random stats and becomes the Alpha.<br>If there is an Alpha, this spell has infinite range and must target it. | 治疗或复活1个单位，同时清除它的减益。这个单位随机3项属性+1，同时成为头猫。<br>如果场上已有头猫，那么这个法术范围无限，必须以它为目标。 | 治疗或复活1个单位，同时清除它的减益。这个单位属性随机提升3次，每次有1项+1，同时成为头猫。<br>如果场上已有头猫，那么这个法术范围无限，必须以它为目标。 |
| `ABILITY_AIRBURST2_DESC` | A large burst of air that knocks back units diagonally from the target. | 气更足，把目标方格的单位沿对角线方向击退。 | 气更足，把目标方格斜角方向的单位向外击退。 |
| `ABILITY_AIRBURST_DESC` | A burst of air that knocks back units diagonally from the target. | 一股气，把目标方格的单位沿对角线方向击退。 | 一股气，把目标方格斜角方向的单位向外击退。 |
| `ABILITY_ALTERDNA2_DESC` | Spend all your mana. Give a unit within your line of sight a random stat up for every 2 mana spent (rounded up). Give enemies random stat downs instead. | 耗尽你所有魔能。每耗费2点魔能，就令你视线内1个单位随机1项属性提升1次（次数向上取整）。如果是敌人，那么改为随机1项属性降低1次。 | 选择你视线内的1个单位。耗尽你所有魔能，每耗费2点魔能，就令这个单位的属性随机提升1次（次数向上取整），每次有1项+1。如果是敌人，那么改为属性随机降低1次，每次有1项-1。 |
| `ABILITY_ALTERDNA_DESC` | Spend all your mana. Give a unit within your line of sight a random stat up for every 3 mana spent (rounded up). Give enemies random stat downs instead. | 耗尽你所有魔能。每耗费3点魔能，就令你视线内1个单位随机1项属性提升1次（次数向上取整）。如果是敌人，那么改为随机1项属性降低1次。 | 选择你视线内的1个单位。耗尽你所有魔能，每耗费3点魔能，就令这个单位的属性随机提升1次（次数向上取整），每次有1项+1。如果是敌人，那么改为属性随机降低1次，每次有1项-1。 |
| `ABILITY_ANCESTRALRECALL_NAME` | Ancestral Recall | 先祖回忆 | 先人的召还 |
| `ABILITY_ANCHOR2_DESC` | Gain +4 Brace until the next time you move.<br>Bonus Passive: Knockback immunity. | 只要你还没移动，就【招架】+4。<br>奖励被动：你免疫击退。 | 你下次移动之前，【招架】+4。<br>奖励被动：你免疫击退。 |
| `ABILITY_ANCHOR_DESC` | Gain +4 Brace until the next time you move. | 只要你还没移动，就【招架】+4。 | 你下次移动之前，【招架】+4。 |
| `ABILITY_ANOINT2_DESC` | Give +2 Diminishing Health Regeneration and +1 to 2 random stats to any unit. | 令场上任一单位获得2层递减的生命自然恢复，同时随机2项属性+1。 | 令任一单位获得2层递减的生命自然恢复，同时随机提升2次属性，每次有1项+1。 |
| `ABILITY_ANTLERSWIPE_DESC` | Toss a unit up to four tiles away. Inflict Bruise on it and any unit it lands on. | 把1个单位掀飞，最远飞4格。对它和它砸到的单位施加【瘀伤】。 | 把1个单位掀飞，最远飞4格。对它和它砸到的单位造成【瘀伤】。 |
| `ABILITY_ASSBLAST_NAME` | Ass Blast | 屁股冲击 | 放屁冲击 |
| `ABILITY_ASSERTDOMINANCE2_DESC` | A weak melee attack. If this kills anything, you become the Alpha and gain +2 [img:str]. If you are the Alpha, this spell deals 5 additional damage and inflicts Bruise. | 近身攻击，威力较小。如果击杀目标，那么你成为“头猫”，同时[img:str]+2。如果你已经是头猫，那么这个法术造成5点额外伤害，同时施加【瘀伤】。 | 近身攻击，威力较小。如果击杀目标，那么你成为“头猫”，同时 [img:str]+2。如果你已经是头猫，那么这个法术造成5点额外伤害，同时造成【瘀伤】。 |
| `ABILITY_ASSERTDOMINANCE_DESC` | A weak melee attack. If this kills anything, you become the Alpha. If you are the Alpha, this spell deals 5 additional damage and inflicts Bruise. | 近身攻击，威力较小。如果击杀目标，那么你成为“头猫”。如果你已经是头猫，那么这个法术造成5点额外伤害，同时施加【瘀伤】。 | 近身攻击，威力较小。如果击杀目标，那么你成为“头猫”。如果你已经是头猫，那么这个法术造成5点额外伤害，同时造成【瘀伤】。 |
| `ABILITY_ASTEROID2_DESC` | Make an asteroid fall onto a tile within your line of sight. The asteroid deals damage, bruises and leaves a boulder. | 令1颗陨石落在你视线内的1个方格。陨石会造成伤害、施加【瘀伤】，同时留下1块巨石。 | 令1颗小行星落在你视线内的1个方格。小行星会造成伤害、造成【瘀伤】，同时留下1块巨石。 |
| `ABILITY_ASTEROID_DESC` | Make an asteroid fall onto a tile within your line of sight. The asteroid deals damage and leaves a rock. | 令1颗陨石落在你视线内的1个方格。陨石会造成伤害，同时留下1块石头。 | 令1颗小行星落在你视线内的1个方格。小行星会造成伤害，同时留下1块石头。 |
| `ABILITY_AWAKEN2_DESC` | Revive a body to 1 HP. Give that unit +1 [img:divineshield] and All Stats Up. | 令1具尸体以1点生命复活。令它[img:divineshield]+1，同时所有属性提升。 | 令1具尸体以1点生命复活。令它 [img:divineshield]+1，同时所有属性提升。 |
| `ABILITY_BACKBREAKER2_DESC` | A melee attack that Immobilizes and gives -2 [img:spd]. | 近身攻击，会施加【移动受限】，同时令目标[img:spd]-2。 | 近身攻击，会造成【移动受限】，同时令目标 [img:spd]-2。 |
| `ABILITY_BACKBREAKER_DESC` | A melee attack that Immobilizes. | 近身攻击，会施加【移动受限】。 | 近身攻击，会造成【移动受限】。 |
| `ABILITY_BADGAS2_DESC` | Fart on a unit, inflicting Poison 3 and propelling yourself ten tiles. Units in your path get trampled over. | 对1个单位放屁，施加3层【中毒】，同时把自己推进10格。挡住你的单位会被你横冲直撞碾过去。 | 对1个单位放屁，造成3层【中毒】，同时把自己推进10格。挡住你的单位会被你横冲直撞碾过去。 |
| `ABILITY_BADGAS_DESC` | Fart on a unit, inflicting Poison 3 and propelling yourself 3 tiles. | 对1个单位放屁，施加3层【中毒】，同时把自己推进3格。 | 对1个单位放屁，造成3层【中毒】，同时把自己推进3格。 |
| `ABILITY_BAITTRAP2_DESC` | Set a bait trap that attracts enemies and inflicts Poison and Slow when eaten. | 设置1个诱饵陷阱，会吸引敌人，被吃掉时会施加【中毒】和【迟缓】。 | 设置1个诱饵陷阱，会吸引敌人，被吃掉时会造成【中毒】和【迟缓】。 |
| `ABILITY_BARFBALL2_DESC` | A ranged attack that deals damage equal to half your [img:con], rounded up.<br>[s:.7](This spell costs less.)[/s] | 远程攻击，伤害等于自身[img:con]的一半（向上取整）。<br>[s:.7]（这个法术耗费减少）[/s] | 远程攻击，伤害等于自身 [img:con]的一半（向上取整）。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_BARFBALL_DESC` | A ranged attack that deals damage equal to half your [img:con], rounded up. | 远程攻击，伤害等于自身[img:con]的一半（向上取整）。 | 远程攻击，伤害等于自身 [img:con]的一半（向上取整）。 |
| `ABILITY_BASICMAGICMISSILE_DESC` | Shoot an infinite-range projectile that can't miss.<br>[s:.7](This attack's damage scales with your [img:int])[/s] | 发射1个射程无限的投射物，不会落空。<br>[s:.7]（这次攻击的伤害随你的[img:int]变化）[/s] | 发射1个范围无限的投射物，不会落空。<br>[s:.7]（这次攻击的伤害随你的 [img:int]变化）[/s] |
| `ABILITY_BBQ2_DESC` | Spawn a big cooked meat pickup. | 生成1个可以捡起的大份熟肉。 | 生成1份可以捡起的大份熟肉。 |
| `ABILITY_BBQ_DESC` | Spawn a cooked meat pickup. | 生成1个可以捡起的熟肉。 | 生成1份可以捡起的熟肉。 |
| `ABILITY_BECOMEENTROPY2_DESC` | Vaporize everything on a tile within your line of sight. Against a boss, this deals 25 damage and inflicts Stun instead. | 汽化视线之内1个方格上的所有东西。如果方格上有头目，那么改为对其造成25点伤害，同时施加【眩晕】。 | 汽化视线之内1个方格上的所有东西。如果方格上有头目，那么改为对其造成25点伤害，同时造成【眩晕】。 |
| `ABILITY_BECOMEENTROPY_DESC` | Vaporize everything on a tile within your line of sight. Against a boss, this deals 10 damage and inflicts Stun instead. | 汽化视线之内1个方格上的所有东西。如果方格上有头目，那么改为对其造成10点伤害，同时施加【眩晕】。 | 汽化视线之内1个方格上的所有东西。如果方格上有头目，那么改为对其造成10点伤害，同时造成【眩晕】。 |
| `ABILITY_BERSERKERDASH_DESC` | A short range dash attack. | 突进攻击，距离较短。 | 突进攻击，范围较小。 |
| `ABILITY_BESTOWWISDOM2_DESC` | Give +1 [img:int] and +2 mana to a unit. | 令1个单位[img:int]+1、魔能+2。 | 令1个单位 [img:int]+1、魔能+2。 |
| `ABILITY_BESTOWWISDOM_DESC` | Give +1 [img:int] to a unit. | 令1个单位[img:int]+1。 | 令1个单位 [img:int]+1。 |
| `ABILITY_BLINDINGFLASH2_DESC` | Inflict Blind 2 on each enemy within five tiles of you in your line of sight. | 对你视线内距你5格之内的所有敌人施加2层【瞎眼】。 | 对你视线内距你5格之内的所有敌人造成2层【瞎眼】。 |
| `ABILITY_BLINDINGFLASH_DESC` | Inflict Blind 2 on each unit near you in your line of sight. | 对你视线内附近的所有单位施加2层【瞎眼】。 | 对你视线内附近的所有单位造成2层【瞎眼】。 |
| `ABILITY_BLINDINGLIGHT2_DESC` | Inflict Blind 2 on each unit in a larger area. | 对更大1片区域内的所有单位施加2层【瞎眼】。 | 对更大1片区域内的所有单位造成2层【瞎眼】。 |
| `ABILITY_BLINDINGLIGHT_DESC` | Inflict Blind 1 on each unit in an area. | 对1片区域所有单位施加1层【瞎眼】。 | 对1片区域所有单位造成1层【瞎眼】。 |
| `ABILITY_BLIZZARD2_DESC` | Deal more ice damage in a wide line with Knockback 10 that inflicts Freeze. | 对较宽的一条直线造成更高的冰冻伤害，击退10格，并【冻住】目标。 | 对较宽的一条直线造成更高的冰系伤害，击退10格，并【冻住】目标。 |
| `ABILITY_BLIZZARD_DESC` | Deal ice damage in a wide line with Knockback 1 that inflicts Freeze. | 对较宽的一条直线造成冰冻伤害，击退1格，【冻住】目标。 | 对较宽的一条直线造成冰系伤害，击退1格，【冻住】目标。 |
| `ABILITY_BLOODGEYSER2_DESC` | Take damage equal to half of your max HP, then deal that much damage and inflict Fear 2 on units in an area. | 受到伤害，数值等于自身生命上限的一半。然后受到了多少伤害，就对1片区域的单位造成多少伤害，同时施加2层【害怕】。 | 受到伤害，数值等于自身生命上限的一半。然后受到了多少伤害，就对1片区域的单位造成多少伤害，同时造成2层【害怕】。 |
| `ABILITY_BLOODGEYSER_DESC` | Take damage equal to half of your max HP, then deal that much damage and inflict Fear 2 on another unit. | 受到伤害，数值等于自身生命上限的一半。受到了多少伤害，就对另外1个单位造成多少伤害，同时施加2层【害怕】。 | 受到伤害，数值等于自身生命上限的一半。受到了多少伤害，就对另外1个单位造成多少伤害，同时造成2层【害怕】。 |
| `ABILITY_BLOODLETTING2_DESC` | Remove all status effects from another unit, then inflict Bleed 5 on it.<br>[s:.7](This spell costs less.)[/s] | 清除另外1个单位的所有状态效果，然后对它施加5层【出血】。<br>[s:.7]（这个法术耗费减少。）[/s] | 清除另外1个单位的所有状态效果，然后对它造成5层【出血】。<br>[s:.7]（这个法术耗费减少。）[/s] |
| `ABILITY_BLOODLETTING_DESC` | Remove all status effects from another unit, then inflict Bleed 5 on it. | 清除另外1个单位的所有状态效果，然后对它施加5层【出血】。 | 清除另外1个单位的所有状态效果，然后对它造成5层【出血】。 |
| `ABILITY_BLOODZERK2_DESC` | Drop to 1 HP.<br>Damage you deal to bleeding units has Lifesteal.<br>This spell becomes Lacerate+.<br>[s:.7](This spell costs 0 mana.)[/s] | 生命降到1点。<br>你对【出血】单位造成的伤害会【吸血】。<br>这个法术变成【撕裂+】。<br>[s:.7]（这个法术耗费0魔能。）[/s] | 生命降到1点。<br>你对【出血】单位造成的伤害会【吸血】。<br>这个法术变成【撕裂+】。<br>[s:.7]（这个法术耗费0点魔能。）[/s] |
| `ABILITY_BLOW2_DESC` | Blow units in a larger cone back 1 tile. | 把更大1片扇形区域内的单位吹退1格。 | 把更大1片扇形区域的单位吹退1格。 |
| `ABILITY_BODYGUARD2_DESC` | The next time an ally is targeted by an enemy, switch places with that ally and gain +4 [img:shield]. | 下一次有友方被敌人选为目标时，跟这个友方交换位置，同时[img:shield]+4。 | 下一次有友方被敌人选为目标时，跟这个友方交换位置，同时 [img:shield]+4。 |
| `ABILITY_BODYSLAM2_DESC` | Jump to a tile within range 2. Damage both yourself and units you land on equal to 25% of your current HP. This attack inflicts Bruise and has a chance to Stun. | 跳进方圆2格之内的一个方格。你和砸到的单位都会受到伤害，数值等于你当前生命的25%。这次攻击会施加【瘀伤】，还有一定几率造成【眩晕】。 | 跳进方圆2格之内的一个方格。你和砸到的单位都会受到伤害，数值等于你当前生命的25%。这次攻击会造成【瘀伤】，还有一定几率造成【眩晕】。 |
| `ABILITY_BOLT2_DESC` | A stronger lightning bolt that has a 50% chance to Stun. | 更强的一道闪电，有50%的几率施加【眩晕】。 | 更强的一道闪电，有50%的几率造成【眩晕】。 |
| `ABILITY_BOLT_DESC` | A lightning bolt that has a 25% chance to Stun. | 一道闪电，有25%的几率施加【眩晕】。 | 一道闪电，有25%的几率造成【眩晕】。 |
| `ABILITY_BOOSTBACKSTAB2_DESC` | Until end of turn, your backstabs do +75% more damage, ignore shield, and inflict Bleed and Poison. | 这个回合结束之前，你的背刺伤害+75%，无视护盾，而且施加【出血】和【中毒】。 | 这个回合结束之前，你的背刺伤害+75%，无视护盾，而且造成【出血】和【中毒】。 |
| `ABILITY_BOOSTER2_DESC` | Heal a unit at range. Excess healing is converted to an equal amount of random stat ups. | 远程治疗1个单位。如果治疗效果有溢出，那么溢出了多少，属性就随机提升多少次。 | 远程治疗1个单位。如果治疗效果有溢出，那么溢出了多少，属性就随机提升多少次，每次有1项+1。 |
| `ABILITY_BOOSTER_DESC` | Heal an adjacent unit. Excess healing is converted to an equal amount of random stat ups. | 治疗前后左右相邻的1个单位。如果治疗效果有溢出，那么溢出了多少，属性就随机提升多少次。 | 治疗前后左右相邻的1个单位。如果治疗效果有溢出，那么溢出了多少，属性就随机提升多少次，每次有1项+1。 |
| `ABILITY_BOWL2_DESC` | Roll the bowling ball cat. If it hits something, deal 15 damage and inflict Bruise in a large cone with knockback. | 打出保龄球猫。如果撞到什么，那么在1大片扇形区域造成15点伤害和击退，同时施加【瘀伤】。 | 打出保龄球猫。如果撞到什么，那么在1大片扇形区域造成15点伤害和击退，同时造成【瘀伤】。 |
| `ABILITY_BOWLOVER2_DESC` | Trample over two tiles diagonally with a 10% chance to inflict Stun. | 沿对角线横冲直撞2格，有10%的几率施加【眩晕】。 | 沿对角线横冲直撞2格，有10%的几率造成【眩晕】。 |
| `ABILITY_BREAKINGPOINT2_DESC` | Deal damage, knockback, and knockback damage equal to your [img:str].<br>Reduce this spell's mana cost by 2 each time you take damage.<br>[s:.7](Castable once per turn.)[/s] | 造成伤害、击退和击退伤害，你[img:str]的数值是多少，这次法术的伤害、击退和击退伤害就是多少。<br>每当你受到伤害，这个法术的魔能耗费就-2。<br>[s:.7]（每个回合可以施放1次）[/s] | 造成伤害和击退，这次法术的伤害、击退距离和击退伤害数值等于你的 [img:str]。<br>每当你受到伤害，这个法术的魔能耗费就-2。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_BREAKINGPOINT_DESC` | Deal damage, knockback, and knockback damage equal to your [img:str].<br>Reduce this spell's mana cost by 1 each time you take damage.<br>[s:.7](Castable once per turn.)[/s] | 造成伤害、击退和击退伤害，你[img:str]的数值是多少，这次法术的伤害、击退和击退伤害就是多少。<br>每当你受到伤害，这个法术的魔能耗费就-1。<br>[s:.7]（每个回合可以施放1次）[/s] | 造成伤害和击退，这次法术的伤害、击退距离和击退伤害数值等于你的 [img:str]。<br>每当你受到伤害，这个法术的魔能耗费就-1。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_BRUISE2_DESC` | Your basic attack inflicts Bruise until the end of the turn. | 回合结束之前，你的普通攻击会施加【瘀伤】。 | 回合结束之前，你的普通攻击会造成【瘀伤】。 |
| `ABILITY_BRUISE_DESC` | Your basic attack inflicts Bruise until the end of the turn.<br>[s:.7](Castable once per turn.)[/s] | 回合结束之前，你的普通攻击会施加【瘀伤】。<br>[s:.7]（每个回合可以施放1次）[/s] | 回合结束之前，你的普通攻击会造成【瘀伤】。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_BUILDTURRET2_DESC` | Summon a rocket turret. | 召唤1个火箭炮塔。 | 召唤1个火箭炮台。 |
| `ABILITY_BUILDTURRET_DESC` | Summon a turret. | 召唤1个炮塔。 | 召唤1个炮台。 |
| `ABILITY_BUILDTURRET_NAME` | Build Turret | 搭建炮塔 | 搭建炮台 |
| `ABILITY_BURGEONINGBARRIER2_DESC` | Gain {v0} [img:shield]. Increase this spell's [img:shield] by 3 at the end of each turn.<br>[s:.7](Castable once per battle.)[/s] | [img:shield]+{v0}。每个回合结束时，这个法术的[img:shield]+3。<br>[s:.7]（每场战斗可以施放1次）[/s] | [img:shield]+{v0}。每个回合结束时，这个法术的 [img:shield]+3。<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_BURGEONINGBARRIER_DESC` | Gain {v0} [img:shield]. Increase this spell's [img:shield] by 2 at the end of each turn.<br>[s:.7](Castable once per battle.)[/s] | [img:shield]+{v0}。每个回合结束时，这个法术的[img:shield]+2。<br>[s:.7]（每场战斗可以施放1次）[/s] | [img:shield]+{v0}。每个回合结束时，这个法术的 [img:shield]+2。<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_BURP2_DESC` | Inflict Rot 2 and Poison 2 on a unit and it moves away from you. | 对1个单位施加2层【腐烂】和2层【中毒】，它会远离你。 | 对1个单位造成2层【腐烂】和2层【中毒】，它会远离你。 |
| `ABILITY_BURP_DESC` | Inflict Rot on a unit and it moves away from you. | 对1个单位施加【腐烂】，它会远离你。 | 对1个单位造成【腐烂】，它会远离你。 |
| `ABILITY_BURST2_DESC` | Fire a magical blast.<br>[s:.7](This spell costs 0 mana. Castable once per battle.)[/s] | 发射1次魔法冲击。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次）[/s] | 发射1次魔法冲击。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次）[/s] |
| `ABILITY_CARRIONSHOT2_DESC` | Deal 2 damage and inflict Leech 2.<br>[s:.7]This spell is stronger and castable while you're downed.[/s] | 造成2点伤害，同时施加2层【水蛭】。<br>[s:.7]这个法术效果增强，而且在你倒地期间也能施放。[/s] | 造成2点伤害，同时施加2层【水蛭】。<br>[s:.7]你倒地期间，这个法术也能施放，而且效果增强。[/s] |
| `ABILITY_CARRIONSHOT_DESC` | Deal 1 damage and inflict Leech 1.<br>[s:.7]This spell is stronger and castable while you're downed.[/s] | 造成1点伤害，同时施加1层【水蛭】。<br>[s:.7]这个法术效果增强，而且在你倒地期间也能施放。[/s] | 造成1点伤害，同时施加1层【水蛭】。<br>[s:.7]你倒地期间，这个法术也能施放，而且效果增强。[/s] |
| `ABILITY_CATAPULT2_DESC` | Get flung to a tile and deal damage to anything you land on.<br>This doesn't use up your movement action. | 把自己甩到其他方格，同时对你砸到的东西造成伤害。<br>这个能力不会耗费你的移动行动。 | 被甩到其他方格，同时对你砸到的东西造成伤害。<br>这个能力不会耗费你的移动行动。 |
| `ABILITY_CATAPULT_DESC` | Get flung to a tile and deal damage to anything you land on.<br>This doesn't use up your movement action. | 把自己甩到其他方格，同时对你砸到的东西造成伤害。<br>这个能力不会耗费你的移动行动。 | 被甩到其他方格，同时对你砸到的东西造成伤害。<br>这个能力不会耗费你的移动行动。 |
| `ABILITY_CHACHASLIDE2_DESC` | Deal 10 Knockback to all units in a random direction. Allies gain +3 temporary Thorns and are immune to Thorns, tile and Knockback damage during this effect. | 随机把所有单位朝1个方向击退10格。友方临时【尖刺】+3，同时免疫【尖刺】伤害、方格伤害和击退伤害。 | 把所有单位分别朝随机方向击退10格。友方临时【尖刺】+3，在这个效果生效期间，免疫【尖刺】伤害、方格伤害和击退伤害。 |
| `ABILITY_CHACHASLIDE_DESC` | Deal 10 Knockback to all units in a random direction. Allies are immune to Thorns, tile and Knockback damage during this effect. | 随机把所有单位朝1个方向击退10格。友方在此期间免疫【尖刺】伤害、方格伤害和击退伤害。 | 把所有单位分别朝随机方向击退10格。友方在此期间免疫【尖刺】伤害、方格伤害和击退伤害。 |
| `ABILITY_CHAOSSWAP2_DESC` | Swap positions with a random unit. If that unit was an enemy, you inflict Confusion on it. | 随机跟1个单位交换位置。如果这个单位是敌人，那么对它施加【混乱】。 | 随机跟1个单位交换位置。如果这个单位是敌人，那么对它造成【混乱】。 |
| `ABILITY_CHARMTRAP2_DESC` | Spawn a trap that deals damage and inflicts Charm 1.<br>[s:.7](This spell costs less.)[/s] | 生成1个陷阱，可以造成伤害、施加1层【洗脑】。<br>[s:.7]（这个法术耗费减少）[/s] | 生成1个陷阱，可以造成伤害、造成1层【洗脑】。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_CHARMTRAP_DESC` | Spawn a trap that deals damage and inflicts Charm 1. | 生成1个陷阱，可以造成伤害、施加1层【洗脑】。 | 生成1个陷阱，可以造成伤害、造成1层【洗脑】。 |
| `ABILITY_CHEERLEAD2_DESC` | Make a target unit The Alpha.<br>PASSIVE: The first spell the Alpha casts each turn is cast twice.<br>[s:.7](This spell costs less.)[/s] | 令1个目标单位成为头猫。<br>被动：头猫每个回合第一次施放法术会施放两次。<br>[s:.7]（这个法术耗费减少）[/s] | 令1个目标单位成为头猫。<br>被动：头猫每个回合第一次施放法术会施放2次。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_CHEERLEAD_DESC` | Make a target unit The Alpha.<br>PASSIVE: The first spell the Alpha casts each turn is cast twice. | 令1个目标单位变成头猫。<br>被动：头猫每个回合第一次施放法术会施放两次。 | 令1个目标单位变成头猫。<br>被动：头猫每个回合第一次施放法术会施放2次。 |
| `ABILITY_CHEW2_DESC` | A melee attack with Lifesteal that inflicts Bleed 2 and ignores shield. | 近身攻击，带【吸血】，会施加2层【出血】，而且无视护盾。 | 近身攻击，带【吸血】，会造成2层【出血】，而且无视护盾。 |
| `ABILITY_CHILL2_DESC` | Inflict Slow on units in an area. | 对1片区域的单位施加【迟缓】。 | 对1片区域的单位造成【迟缓】。 |
| `ABILITY_CHILL_DESC` | Inflict Slow on a unit. | 对1个单位施加【迟缓】。 | 对1个单位造成【迟缓】。 |
| `ABILITY_CHOMP2_DESC` | A wide melee attack with Life Steal. If used on an ally, gain +1[img:str]. If used on a pickup, gain double that pickup's effects. | 范围更宽的近身攻击，带【吸血】。如果目标是友方，那么你[img:str]+1；如果目标是可以捡起的物品，那么这件物品的效果增强1倍。 | 范围更宽的近身攻击，带【吸血】。如果目标是友方，那么你 [img:str]+1；如果目标是可以捡起的物品，那么获得这件物品的双倍效果。 |
| `ABILITY_CHOMP_DESC` | A melee attack with Life Steal. If used on an ally, gain +1[img:str]. If used on a pickup, gain double that pickup's effects. | 近身攻击，带【吸血】。如果目标是友方，那么你[img:str]+1，如果目标是可以捡起的物品，那么这件物品的效果增强1倍。 | 近身攻击，带【吸血】。如果目标是友方，那么你 [img:str]+1，如果目标是可以捡起的物品，那么获得这件物品的双倍效果。 |
| `ABILITY_CHONKWALK2_DESC` | Deal 5 damage to yourself. Refresh your movement action.<br>PASSIVE: You have Trample. | 受到5点伤害。令你的移动行动刷新。<br>被动：你拥有横冲直撞。 | 对自己造成5点伤害。令你的移动行动刷新。<br>被动：你拥有横冲直撞。 |
| `ABILITY_CIRCLEOFPROTECTION2_DESC` | Give +1 [img:divineshield] and +1 Health Regeneration to each unit within 2 tiles of you.<br>[s:.7](This spell costs less.)[/s] | 令你周围2格之内的每个单位[img:divineshield]+1、生命自然恢复+1。<br>[s:.7]（这个法术耗费减少）[/s] | 令你周围2格之内的每个单位 [img:divineshield]+1、生命自然恢复+1。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_CIRCLEOFPROTECTION_DESC` | Give +1 [img:divineshield] to each unit within 2 tiles of you. | 令你周围2格之内的每个单位[img:divineshield]+1。 | 令你周围2格之内的每个单位 [img:divineshield]+1。 |
| `ABILITY_CLAP2_DESC` | Knock 2 enemies in front of you together with +2 knockback damage. | 击退你前方的2个敌人，令他们撞在一起，本次击退伤害+2。 | 击退你前方的2个敌人，令它们撞在一起，本次击退伤害+2。 |
| `ABILITY_CLAP_DESC` | Knock 2 enemies in front of you together. | 击退你前方的2个敌人，令他们撞在一起。 | 击退你前方的2个敌人，令它们撞在一起。 |
| `ABILITY_COFFINFLOP2_DESC` | Jump to an open tile in range 3.<br>[s:.7]This spell is stronger and castable while you're downed. When downed you can land on units anywhere dealing damage and inflicting Madness 2. [/s] | 跳到方圆3格之内的1个空格。<br>[s:.7]这个法术效果增强，而且你倒地期间也能施放。你倒地的时候，可以砸在场上任一位置的单位身上，造成伤害，同时施加2层【癫狂】。[/s] | 跳到方圆3格之内的1个空格。<br>[s:.7]你倒地期间，这个法术也能施放，而且效果增强。你倒地的时候，可以砸在场上任一位置的单位身上，造成伤害，同时造成2层【癫狂】。[/s] |
| `ABILITY_COFFINFLOP_DESC` | Jump to an open tile in range 2.<br>[s:.7]This spell is stronger and castable while you're downed. When downed you can land on units dealing damage and inflicting Madness. [/s] | 跳到方圆2格之内的1个空格。<br>[s:.7]这个法术效果增强，而且你倒地期间也能施放。你倒地的时候，可以砸在单位身上，造成伤害，同时施加【癫狂】。[/s] | 跳到方圆2格之内的1个空格。<br>[s:.7]你倒地期间，这个法术也能施放，而且效果增强。你倒地的时候，可以砸在单位身上，造成伤害，同时造成【癫狂】。[/s] |
| `ABILITY_COINTOSS2_DESC` | Throw a coin at infinite range with +50% crit chance that ignores shield.<br>RELOAD: Collect a coin.<br>[s:.7]This spell costs more mana each additional time you use it on the same turn.[/s] | 扔出1块钱，射程无限，无视护盾，暴击几率+50%。<br>冷却结束：捡1块钱。<br>[s:.7]这个法术同一回合每多用1次，魔能耗费就会增加一次。[/s] | 扔出1块钱，范围无限，无视护盾，暴击几率+50%。<br>冷却结束：捡1块钱。<br>[s:.7]这个法术同一回合每多用1次，魔能耗费就会增加一次。[/s] |
| `ABILITY_COLDSHOULDER2_DESC` | Deal 1 ice damage and inflict Slow 1 at infinite range.<br>[s:.7](This spell costs less.)[/s] | 造成1点冰冻伤害，施加1层【迟缓】，范围无限。<br>[s:.7]（这个法术耗费减少）[/s] | 造成1点冰系伤害，造成1层【迟缓】，范围无限。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_COLDSHOULDER_DESC` | Deal 1 ice damage and inflict Slow 1 at infinite range. | 造成1点冰冻伤害，施加1层【迟缓】，范围无限。 | 造成1点冰系伤害，造成1层【迟缓】，范围无限。 |
| `ABILITY_CONFUSION2_DESC` | Inflict Confusion 4 on units in an area. | 对1片区域的单位施加4层【混乱】。 | 对1片区域的单位造成4层【混乱】。 |
| `ABILITY_CONFUSION_DESC` | Inflict Confusion 2 on a unit. | 对1个单位施加2层【混乱】。 | 对1个单位造成2层【混乱】。 |
| `ABILITY_CONTAMINATE2_DESC` | Collect a pickup in range 5. Instead of that pickup's normal effects, add Poison 1 to your weapon for the rest of the battle. | 捡起方圆5格之内的1件可以捡起的物品。不会获得这件物品的正常效果，改为令你的武器在本场战斗期间获得1层【中毒】。 | 捡起方圆5格之内的1件可以捡起的物品。不会获得这件物品的正常效果，改为令你的武器在本场战斗可以造成1层【中毒】。 |
| `ABILITY_CONTAMINATE_DESC` | Collect an adjacent pickup. Instead of that pickup's normal effects, add Poison 1 to your weapon for the rest of the battle. | 捡起前后左右相邻的1件可以捡起的物品。不会获得这件物品的正常效果，改为令你的武器在本场战斗期间获得1层【中毒】。 | 捡起前后左右相邻的1件可以捡起的物品。不会获得这件物品的正常效果，改为令你的武器在本场战斗可以造成1层【中毒】。 |
| `ABILITY_CONTROLAIR2_DESC` | Blow a unit ten tiles away from you. This doesn't deal Knockback damage.<br>[s:.7](This spell costs less and has infinite range.)[/s] | 把1个单位吹到10格之外的地方。这个法术不造成击退伤害。<br>[s:.7]（这个法术耗费减少，范围无限）[/s] | 把1个单位向远离你的方向吹退10格。这个法术不造成击退伤害。<br>[s:.7]（这个法术耗费减少，范围无限）[/s] |
| `ABILITY_CONTROLAIR_DESC` | Blow a unit ten tiles away from you. This doesn't deal Knockback damage. | 把1个单位吹到10格之外的地方。这个法术不造成击退伤害。 | 把1个单位向远离你的方向吹退10格。这个法术不造成击退伤害。 |
| `ABILITY_CONVERT2_DESC` | Inflict Charm 2 on an adjacent unit. Non-boss enemies with less than 25% health join your party. | 对前后左右相邻的1个单位施加2层【洗脑】。如果对方是生命少于25%的敌人，但不是头目，那么加入你的队伍。 | 对前后左右相邻的1个单位造成2层【洗脑】。如果对方是生命少于25%的敌人，但不是头目，那么加入你的队伍。 |
| `ABILITY_CONVERT_DESC` | Inflict Charm 2 on an adjacent unit. | 对前后左右相邻的1个单位施加2层【洗脑】。 | 对前后左右相邻的1个单位造成2层【洗脑】。 |
| `ABILITY_COPYCAT2_DESC` | This spell is an upgraded copy of the most recent spell an allied cat cast. | 这个法术会复制友方猫咪最近的前一个法术，而且是强化版本。 | 这个法术会变成友方猫咪最近的前一个法术，而且是强化版本。 |
| `ABILITY_COPYCAT_DESC` | This spell is a copy of the most recent spell an allied cat cast. | 这个法术会复制友方猫咪施放的前一个法术。 | 这个法术会变成友方猫咪施放的前一个法术。 |
| `ABILITY_CRAFTARROW2_DESC` | Collect all pickups within two tiles of you. Gain +1 Bonus Attack for each pickup instead of their normal effects.<br>[s:.7](This spell costs 1 mana.)[/s] | 捡起你周围2格之内的所有可以捡起的物品，不会触发它们的原有效果。每捡起1件，就获得1次奖励攻击。<br>[s:.7]（这个法术的魔能耗费为1。）[/s] | 捡起你周围2格之内的所有可以捡起的物品，不会触发它们的原有效果。每捡起1件，就获得1次奖励攻击。<br>[s:.7]（这个法术耗费1点魔能。）[/s] |
| `ABILITY_CRESHENDO2_DESC` | This spell gains +1 damage, range and area, and -1 mana cost each time you cast a spell.<br>This spell loses half its boosts after you cast it. | 你每施放一个法术，这个法术就伤害+1、范围+1、效果区域+1、魔能耗费-1。<br>这个法术施放之后，加成会减半。 | 你每施放一个法术，这个法术就伤害+1、范围+1、效果区域面积+1、魔能耗费-1。<br>这个法术施放之后，加成会减半。 |
| `ABILITY_CRESHENDO_DESC` | This spell gains +1 damage, range and area, and -1 mana cost each time you cast a spell.<br>This spell resets after you cast it. | 你每施放一个法术，这个法术就伤害+1、范围+1、效果区域+1、魔能耗费-1。<br>这个法术施放之后，加成会重置。 | 你每施放一个法术，这个法术就伤害+1、范围+1、效果区域面积+1、魔能耗费-1。<br>这个法术施放之后，加成会重置。 |
| `ABILITY_CRUSADE2_DESC` | You and your allies move toward the nearest enemy and gain +1 [img:str]. | 你和友方会朝距离最近的敌人移动，而且[img:str]+1。 | 你和友方会朝距离最近的敌人移动，而且 [img:str]+1。 |
| `ABILITY_CRUSHINATOR2_DESC` | This spell only damages Shield. Cleave and inflict Stun on units with Shield. Deals 10 Knockback to units without Shield. | 这个法术只会伤害护盾。狠剁有护盾的单位，同时施加【眩晕】；把没有护盾的单位击退10格。 | 这个法术只会伤害护盾。狠剁有护盾的单位，同时造成【眩晕】；把没有护盾的单位击退10格。 |
| `ABILITY_CRUSHINATOR_DESC` | This spell only damages Shield. Cleave and inflict Stun on units with Shield. Deals 3 Knockback to units without Shield. | 这个法术只会伤害护盾。狠剁有护盾的单位，同时施加【眩晕】；把没有护盾的单位击退3格。 | 这个法术只会伤害护盾。狠剁有护盾的单位，同时造成【眩晕】；把没有护盾的单位击退3格。 |
| `ABILITY_CRYOHEAL2_DESC` | Heal and inflict Freeze 1 on any unit.<br>[s:.7](This spell costs less.)[/s] | 治疗场上任意1个单位，同时施加1层【冻住】。<br>[s:.7]（这个法术耗费减少）[/s] | 治疗场上任意1个单位，同时造成1层【冻住】。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_CRYOHEAL_DESC` | Heal and inflict Freeze 1 on a unit in range 3. | 治疗方圆3格之内的1个单位，同时对它施加1层【冻住】。 | 治疗方圆3格之内的1个单位，同时对它造成1层【冻住】。 |
| `ABILITY_CUPIDSARROW2_DESC` | A shot that damages and inflicts Charm 2.<br>[s:.7](This spell costs less.)[/s] | 射箭，造成伤害，同时施加2层【洗脑】。<br>[s:.7]（这个法术耗费减少）[/s] | 射箭，造成伤害，同时造成2层【洗脑】。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_CUPIDSARROW_DESC` | A shot that damages and inflicts Charm. | 射箭，造成伤害，同时施加【洗脑】。 | 射箭，造成伤害，同时造成【洗脑】。 |
| `ABILITY_CURSE2_DESC` | Give a unit -4 [img:lck].<br>[s:.7](This spell has increased range)[/s] | 令1个单位[img:lck]-4。<br>[s:.7]（这个法术范围扩大）[/s] | 令1个单位 [img:lck]-4。<br>[s:.7]（这个法术范围扩大）[/s] |
| `ABILITY_CURSE_DESC` | Give a unit -4 [img:lck]. | 令1个单位[img:lck]-4。 | 令1个单位 [img:lck]-4。 |
| `ABILITY_DARKRITUAL2_DESC` | Destroy an adjacent body. The next 2 spells you cast cost 0 mana. | 摧毁前后左右相邻的1具尸体。你接下来施放的2个法术耗费0魔能。 | 摧毁前后左右相邻的1具尸体。你接下来施放的2个法术耗费0点魔能。 |
| `ABILITY_DARKRITUAL_DESC` | Destroy an adjacent body. The next spell you cast costs 0 mana. | 摧毁前后左右相邻的1具尸体。你接下来施放的1个法术耗费0魔能。 | 摧毁前后左右相邻的1具尸体。你接下来施放的1个法术耗费0点魔能。 |
| `ABILITY_DARKSTEP2_DESC` | Teleport to a tile. If you teleport into a unit you both take 5 damage, then inflict Fear on it. | 传送到一个方格。如果那个方格有单位，那么你们各受5点伤害，然后对它施加【害怕】。 | 传送到一个方格。如果那个方格有单位，那么你们各受5点伤害，然后对它造成【害怕】。 |
| `ABILITY_DEATHMETAL2_DESC` | A song that explodes a random enemy. If this hits a boss, it instead inflicts Fear. Inflict Madness on each other enemy. | 唱一首歌，随机引爆1个敌人。如果目标是头目，那么改为对它施加【害怕】。对其他所有敌人施加【癫狂】。 | 唱一首歌，随机引爆1个敌人。如果目标是头目，那么改为对它造成【害怕】。对其他所有敌人造成【癫狂】。 |
| `ABILITY_DEATHMETAL_DESC` | A song that explodes a random enemy. If this hits a boss, it instead inflicts Fear. | 唱一首歌，随机引爆1个敌人。如果目标是头目，那么改为对它施加【害怕】。 | 唱一首歌，随机引爆1个敌人。如果目标是头目，那么改为对它造成【害怕】。 |
| `ABILITY_DEATHWIND2_DESC` | Blow wind that inflicts Poison 4 in a cone. The cone is larger the less health you have.<br>[s:.7](This spell costs less.)[/s] | 刮起一阵风，在一片扇形区域施加4层【中毒】。你生命越低，扇形区域越大。<br>[s:.7]（这个法术耗费减少）[/s] | 刮起一阵风，在一片扇形区域造成4层【中毒】。你生命越低，扇形区域越大。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_DEATHWIND_DESC` | Blow wind that inflicts Poison 4 in a cone. The cone is larger the less health you have. | 刮起一阵风，在一片扇形区域施加4层【中毒】。你生命越低，扇形区域越大。 | 刮起一阵风，在一片扇形区域造成4层【中毒】。你生命越低，扇形区域越大。 |
| `ABILITY_DEBONE2_DESC` | Deal damage, inflict Weakness and Immobile on an adjacent unit. If you have no weapon, equip a bone. | 对前后左右相邻的1个单位造成伤害，施加【虚弱】和【移动受限】。如果你没有武器，那么装备一根骨头。 | 对前后左右相邻的1个单位造成伤害，造成【虚弱】和【移动受限】。如果你没有武器，那么装备一根骨头。 |
| `ABILITY_DEBONE_DESC` | Deal damage and inflict Weakness on an adjacent unit. If you have no weapon, equip a bone. | 对前后左右相邻的1个单位造成伤害，同时施加【虚弱】。如果你没有武器，那么装备一根骨头。 | 对前后左右相邻的1个单位造成伤害，同时造成【虚弱】。如果你没有武器，那么装备一根骨头。 |
| `ABILITY_DECLAW2_DESC` | A 2-hit melee attack that inflicts -1 Damage and Bleed. | 2段近身攻击，令目标伤害-1，同时施加【出血】。 | 2段近身攻击，分别令目标伤害-1，同时造成【出血】。 |
| `ABILITY_DECLAW_DESC` | A melee attack that inflicts -1 Damage and Bleed. | 近身攻击，令目标伤害-1，同时施加【出血】。 | 近身攻击，令目标伤害-1，同时造成【出血】。 |
| `ABILITY_DEEPDIVE2_DESC` | Become downed. You don't get injured. At the end of the next round, you're revived with 50% HP, 20 [img:shield], 2 [img:divineshield], and All Stats Up 2. | 倒地，不会落下伤残。下一轮结束时，你会以50%的生命复活，获得20点[img:shield]、2点[img:divineshield]，同时所有属性提升2。 | 倒地，不会落下伤残。下一轮结束时，你会以50%的生命复活，获得20点 [img:shield]、2点 [img:divineshield]，同时所有属性提升2。 |
| `ABILITY_DEEPDIVE_DESC` | Become downed. You don't get injured. At the end of the next round, you're revived with 1 HP, 15 [img:shield], and All Stats Up. | 倒地，不会落下伤残。下一轮结束时，你会以1点生命复活，获得15点[img:shield]，同时所有属性提升。 | 倒地，不会落下伤残。下一轮结束时，你会以1点生命复活，获得15点 [img:shield]，同时所有属性提升。 |
| `ABILITY_DEXTEROUSHIT2_DESC` | A melee attack that deals damage equal to half your [img:dex], rounded up.<br>[s:.7](This spell costs less.)[/s] | 近身攻击，伤害等于自身[img:dex]的一半（向上取整）。<br>[s:.7]（这个法术耗费减少）[/s] | 近身攻击，伤害等于自身 [img:dex]的一半（向上取整）。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_DEXTEROUSHIT_DESC` | A melee attack that deals damage equal to half your [img:dex], rounded up. | 近身攻击，伤害等于自身[img:dex]的一半（向上取整）。 | 近身攻击，伤害等于自身 [img:dex]的一半（向上取整）。 |
| `ABILITY_DISCHARGE2_DESC` | Spend all of your mana, then deal that much electric damage to an adjacent unit with a 10% Stun chance for each point of mana spent. | 耗费你的所有魔能，然后对前后左右相邻的1个单位造成等量的电系伤害。每耗费1点魔能，这次伤害施加【眩晕】的几率就增加10%。 | 耗费你的所有魔能，然后对前后左右相邻的1个单位造成等量的电系伤害。每耗费1点魔能，这次伤害造成【眩晕】的几率就增加10%。 |
| `ABILITY_DISTRACT2_DESC` | Make any unit look away from you. This has a 33% chance to inflict Confusion. | 令场上任一单位背对你。有33%的几率施加【混乱】。 | 令场上任一单位背对你。有33%的几率造成【混乱】。 |
| `ABILITY_DIVINEGIFT2_DESC` | Gain All Stats Up and +1 [img:divineshield]. This spell costs 1 mana less for each HP you healed other units this turn.<br>[s:.7](Castable once per turn.)[/s] | 所有属性提升，同时[img:divineshield]+1。自身这个回合已经给其他单位恢复了几点生命，这个法术的魔能耗费就减少几点。<br>[s:.7]（每个回合可以施放1次）[/s] | 所有属性提升，同时 [img:divineshield]+1。自身这个回合已经给其他单位恢复了几点生命，这个法术的魔能耗费就减少几点。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_DIVINEPROTECTION2_DESC` | Give a unit anywhere +1 [img:divineshield] and +2 Kinetic Spikes. That unit becomes the Alpha.<br>If there is an Alpha, this spell costs less and must target it. | 令场上任意位置的1个单位[img:divineshield]+1、【动能尖刺】+2。这个单位成为头猫。<br>如果场上已有头猫，那么这个法术耗费减少，而且必须以它为目标。 | 令场上任意位置的1个单位 [img:divineshield]+1、【动能尖刺】+2。这个单位成为头猫。<br>如果场上已有头猫，那么这个法术耗费减少，而且必须以它为目标。 |
| `ABILITY_DIVINEPROTECTION_DESC` | Give a unit +1 [img:divineshield] and +1 Kinetic Spikes. That unit becomes the Alpha.<br>If there is an Alpha, this spell costs less and must target it. | 令1个单位[img:divineshield]+1、【动能尖刺】+1。这个单位成为头猫。<br>如果场上已有头猫，这个法术耗费减少，而且必须以它为目标。 | 令1个单位 [img:divineshield]+1、【动能尖刺】+1。这个单位成为头猫。<br>如果场上已有头猫，这个法术耗费减少，而且必须以它为目标。 |
| `ABILITY_DONATEBLOOD2_DESC` | Heal all units in an area 5 HP, then take 10 damage.<br>[s:.7]Castable while you're downed. If you do, take no damage and give what you heal All Stats Up.[/s] | 令1片区域所有单位恢复5点生命，然后自己受到10点伤害。<br>[s:.7]你倒地期间也能施放。如果倒地期间施放，那么你不会受到伤害，而且你治疗的目标所有属性提升。[/s] | 令1片区域所有单位恢复5点生命，然后自己受到10点伤害。<br>[s:.7]你在倒地期间也能施放。如果倒地期间施放，那么你不会受到伤害，而且你治疗的目标所有属性提升。[/s] |
| `ABILITY_DONATEBLOOD_DESC` | Heal a unit 5 HP, then take 10 damage.<br>[s:.7]Castable while you're downed. If you do, take no damage and give what you heal All Stats Up.[/s] | 令1个单位恢复5点生命，然后自己受到10点伤害。<br>[s:.7]你倒地期间也能施放。如果倒地期间施放，那么你不会受到伤害，而且你治疗的目标所有属性提升。[/s] | 令1个单位恢复5点生命，然后自己受到10点伤害。<br>[s:.7]你在倒地期间也能施放。如果倒地期间施放，那么你不会受到伤害，而且你治疗的目标所有属性提升。[/s] |
| `ABILITY_DOUBLEDRAGON2_DESC` | Summon a 1 HP illusion of yourself on any tile that mimics your basic attack, but in the opposite direction of you. It dies at the end of your turn. | 在场上任意方格召唤一个幻象，只有1点生命，它会模仿你的普通攻击，但方向和你相反。你的回合结束时，它会消失。 | 在场上任一方格召唤自身的1个幻象，只有1点生命，它会模仿你的普通攻击，但方向和你相反。你的回合结束时，它会消失。 |
| `ABILITY_DOUBLEDRAGON_DESC` | Summon a 1 HP illusion of yourself within three tiles that mimics your basic attack, but in the opposite direction of you. It dies at the end of your turn. | 在方圆3格之内召唤1个幻象，只有1点生命，它会模仿你的普通攻击，但方向跟你相反。你的回合结束时，它会消失。 | 在方圆3格之内召唤自身的1个幻象，只有1点生命，它会模仿你的普通攻击，但方向跟你相反。你的回合结束时，它会消失。 |
| `ABILITY_DRAGONPUNCH2_DESC` | A strong magic damage melee attack with knockback 10 that inflicts Confusion. | 近身攻击，造成大量魔法伤害，击退10格，同时施加【混乱】。 | 近身攻击，造成大量魔法伤害，击退10格，同时造成【混乱】。 |
| `ABILITY_DRAGONPUNCH_DESC` | A magic damage melee attack with knockback 3 that inflicts Confusion. | 近身攻击，造成魔法伤害，击退3格，同时施加【混乱】。 | 近身攻击，造成魔法伤害，击退3格，同时造成【混乱】。 |
| `ABILITY_DUMP2_DESC` | Spawn a poop on an adjacent tile. Inflict Poison 3 and a 15% chance to Stun if you poop on a unit. | 在前后左右相邻的1个方格生成一坨屎。如果拉在单位身上，那么施加3层【中毒】，同时有15%的几率造成【眩晕】。 | 在前后左右相邻的1个方格生成一坨屎。如果拉在单位身上，那么造成3层【中毒】，同时有15%的几率造成【眩晕】。 |
| `ABILITY_EARTHQUAKE2_DESC` | Deal more damage in a cone with a 20% chance to Petrify. Has a chance to spawn rocks.<br>[s:.7](This spell spawns rocks.)[/s] | 在一片扇形区域造成更多伤害，有20%的几率施加【石化】。有一定的几率生成石头。<br>[s:.7]（这个法术会生成石头。）[/s] | 在一片扇形区域造成更多伤害，有20%的几率造成【石化】。有一定的几率生成石头。<br>[s:.7]（这个法术会生成石头。）[/s] |
| `ABILITY_EARTHQUAKE_DESC` | Deal damage in a cone with a 10% chance to Petrify. Has a chance to spawn rocks.<br>[s:.7](This spell spawns rocks.)[/s] | 在一片扇形区域造成伤害，有10%的几率施加【石化】。有一定的几率生成石头。<br>[s:.7]（这个法术会生成石头。）[/s] | 在一片扇形区域造成伤害，有10%的几率造成【石化】。有一定的几率生成石头。<br>[s:.7]（这个法术会生成石头。）[/s] |
| `ABILITY_EATROCK_DESC` | Eat a rock to gain +5 [img:shield] and +1 [img:str]. | 吃掉1块石头，[img:shield]+5，同时[img:str]+1。 | 吃掉1块石头，[img:shield]+5，同时 [img:str]+1。 |
| `ABILITY_ECHO2_DESC` | Teleport to the last tile you targeted with an ability. Displace and damage any units on that tile. | 你上一次能力的目标是哪个方格，就传送到哪个方格。挤开这个方格上的单位，对它造成伤害。 | 你最近一次用能力选中过哪个方格，就传送到哪个方格。挤开这个方格上的单位，对它造成伤害。 |
| `ABILITY_ECHO_DESC` | Teleport to the last tile you targeted with an ability if it's empty. | 如果你上一次能力的目标是空方格，那么就传送过去。 | 如果你最近一次用能力选中的方格现在是空的，那么就传送过去。 |
| `ABILITY_EGGSACTRAP2_DESC` | Spawn a spider egg trap that deals damage and inflicts Infested 4. | 生成1个蜘蛛卵陷阱，可以造成伤害，同时施加4层【滋生】。 | 生成1个蜘蛛卵陷阱，可以造成伤害，同时造成4层【滋生】。 |
| `ABILITY_EGGSACTRAP_DESC` | Spawn a spider egg trap that inflicts Infested 4. | 生成1个蜘蛛卵陷阱，可以施加4层【滋生】。 | 生成1个蜘蛛卵陷阱，可以造成4层【滋生】。 |
| `ABILITY_ENERGYBLAST2_DESC` | A high damage spell that hits a single target and deals extra damage equal to your [img:int]. | 高伤害法术，可以命中单个目标，并额外造成等同于自身[img:int]的伤害。 | 高伤害法术，可以命中单个目标，并额外造成等同于自身 [img:int]的伤害。 |
| `ABILITY_ENRAGE2_DESC` | Give a unit on any tile +4 [img:str] and Confusion 2. | 令场上任一方格的1个单位[img:str]+4、获得2层【混乱】。 | 令场上任一方格的1个单位 [img:str]+4、获得2层【混乱】。 |
| `ABILITY_ENRAGE_DESC` | Give a unit +4 [img:str] and Confusion 2. | 令1个单位[img:str]+4、获得2层【混乱】。 | 令1个单位 [img:str]+4、获得2层【混乱】。 |
| `ABILITY_ENTANGLE2_DESC` | Entangle units in an area and spawn bramble tiles. | 纠缠1片区域的单位，同时生成灌木方格。 | 缠住1片区域的单位，同时生成灌木方格。 |
| `ABILITY_ENTANGLE_DESC` | Entangle units in an area. | 纠缠1片区域的单位。 | 缠住1片区域的单位。 |
| `ABILITY_EVILINCARNATE2_DESC` | Inflict Fear 1 and Weakness 2 on all enemies. | 对所有敌人施加1层【害怕】和2层【虚弱】。 | 对所有敌人造成1层【害怕】和2层【虚弱】。 |
| `ABILITY_EVILINCARNATE_DESC` | Inflict Fear on all enemies. | 对所有敌人施加【害怕】。 | 对所有敌人造成【害怕】。 |
| `ABILITY_EXPLOSIVESHOT_DESC` | Lob a puke projectile that does splash damage to neighboring units. | 抛射，吐出一团东西，对前后左右相邻的单位造成溅射伤害。 | 抛射，吐出一团东西，对落点前后左右相邻的单位造成溅射伤害。 |
| `ABILITY_EYEFORANEYE2_DESC` | A melee attack that inflicts Blind 5, Bleed 1, and Madness 1. | 近身攻击，施加5层【瞎眼】、1层【出血】和1层【癫狂】。 | 近身攻击，造成5层【瞎眼】、1层【出血】和1层【癫狂】。 |
| `ABILITY_EYEFORANEYE_DESC` | A melee attack that inflicts Blind 5 and Bleed 1. | 近身攻击，施加5层【瞎眼】和1层【出血】。 | 近身攻击，造成5层【瞎眼】和1层【出血】。 |
| `ABILITY_FABRICATE2_DESC` | Give an ally in range 3 a temporary copy of your weapon, if they don't have a weapon.<br>[s:.7](This spell costs less.)[/s] | 如果方圆3格之内有友方没有武器，那么临时产生你武器的一件复制品，给这个友方。<br>[s:.7]（这个法术耗费减少）[/s] | 如果方圆3格之内有友方没有武器，那么制作你武器的一件临时复制品，给这个友方。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_FABRICATE_DESC` | Give an ally in range 3 a temporary copy of your weapon, if they don't have a weapon. | 如果方圆3格之内有友方没有武器，那么临时产生你武器的一件复制品，给这个友方。 | 如果方圆3格之内有友方没有武器，那么制作你武器的一件临时复制品，给这个友方。 |
| `ABILITY_FASTFORWARD2_DESC` | Every ally that hasn't taken their turn yet takes their turn right after yours. Those units get +4 temporary [img:spd]. You go first next round. | 友方只要这一轮还没行动过，就会在你之后立刻行动。这些单位临时[img:spd]+4。你下一轮先行动。 | 友方只要这一轮还没行动过，就会在你之后立刻行动。这些单位临时 [img:spd]+4。你下一轮先行动。 |
| `ABILITY_FERALMELEE_DESC` | A melee attack.<br>[s:.7](This spell costs 0 mana. Castable once per turn.)[/s] | 近身攻击。<br>[s:.7]（这个法术耗费0魔能。每个回合可以施放1次）[/s] | 近身攻击。<br>[s:.7]（这个法术耗费0点魔能。每个回合可以施放1次）[/s] |
| `ABILITY_FINISHER2_DESC` | Dash forward three tiles and attack. This deals 2 damage for each action you've taken this turn.<br>[s:.7](This spell costs 0 mana. Castable once per turn.)[/s] | 向前突进3格，攻击。自身这个回合每行动过1次，这个法术就多造成2点伤害。<br>[s:.7]（这个法术耗费0魔能。每个回合可以施放1次）[/s] | 向前突进3格，攻击。这个法术的伤害数值等于自身这个回合的行动次数乘以2。<br>[s:.7]（这个法术耗费0点魔能。每个回合可以施放1次）[/s] |
| `ABILITY_FINISHER_DESC` | Dash forward three tiles and attack. This deals 2 damage for each action you've taken this turn.<br>[s:.7](Castable once per turn.)[/s] | 向前突进3格，攻击。自身这个回合每行动过1次，这个法术就多造成2点伤害。<br>[s:.7]（每个回合可以施放1次）[/s] | 向前突进3格，攻击。这个法术的伤害数值等于自身这个回合的行动次数乘以2。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_FIREBLAST2_DESC` | A more damaging fireblast that inflicts Burn 3 in an area. | 火焰冲击，伤害提升，在1片区域施加3层【灼烧】。 | 火焰冲击，伤害提升，在1片区域造成3层【灼烧】。 |
| `ABILITY_FIREBLAST_DESC` | A fireblast that inflicts Burn 2 in an area. | 火焰冲击，在1片区域施加2层【灼烧】。 | 火焰冲击，在1片区域造成2层【灼烧】。 |
| `ABILITY_FIREBOLT2_DESC` | Cast a fire/electric spell that inflicts Burn 2 and has a 30% chance to inflict Stun in an X shaped area. | 施放火/电法术，在一片叉形区域施加2层【灼烧】，同时有30%的几率施加【眩晕】。 | 施放火/电法术，在一片叉形区域造成2层【灼烧】，同时有30%的几率造成【眩晕】。 |
| `ABILITY_FIREBOLT_DESC` | Cast a fire/electric spell that inflicts Burn 1 and has a 15% chance to inflict Stun in an X shaped area. | 施放火/电法术，在一片叉形区域施加1层【灼烧】，同时有15%的几率施加【眩晕】。 | 施放火/电法术，在一片叉形区域造成1层【灼烧】，同时有15%的几率造成【眩晕】。 |
| `ABILITY_FIREFART2_DESC` | Inflict Poison 2 and Burn 2 in a small cone. | 在1小片扇形区域施加2层【中毒】和2层【灼烧】。 | 在1小片扇形区域造成2层【中毒】和2层【灼烧】。 |
| `ABILITY_FIREFART_DESC` | Inflict Poison 2 and Burn 2 on a unit in melee range. | 对近身范围的1个单位施加2层【中毒】和2层【灼烧】。 | 对近身范围的1个单位造成2层【中毒】和2层【灼烧】。 |
| `ABILITY_FIREPUNCH2_DESC` | A melee attack that inflicts more Burn the more [img:str] you have. | 近身攻击，你的[img:str]越高，施加的【灼烧】越多。 | 近身攻击，你的 [img:str]越高，造成的【灼烧】越多。 |
| `ABILITY_FIREPUNCH_DESC` | A melee attack that inflicts Burn 3. | 近身攻击，施加3层【灼烧】。 | 近身攻击，造成3层【灼烧】。 |
| `ABILITY_FIRESHOT2_DESC` | Shoot a projectile with infinite range that inflicts Burn 4 and lights fires. | 射出1发投射物，射程无限，施加4层【灼烧】，还会点火。 | 射出1发投射物，范围无限，造成4层【灼烧】，还会点火。 |
| `ABILITY_FIRESHOT_DESC` | Shoot a projectile that inflicts Burn 2 and lights fires. | 射出1发投射物，施加2层【灼烧】，还会点火。 | 射出1发投射物，造成2层【灼烧】，还会点火。 |
| `ABILITY_FIRESURGE2_DESC` | A fire spell that increases its range, area, damage, and Burn by 1 every turn. Starts stronger. | 火系法术，每个回合范围、区域面积、伤害和【灼烧】层数都会+1。初始更强。 | 火系法术，每个回合范围、效果区域面积、伤害和【灼烧】层数都会+1。初始更强。 |
| `ABILITY_FIRESURGE_DESC` | A fire spell that increases its range, area, damage, and Burn by 1 every turn. | 火系法术，每个回合范围、区域面积、伤害和【灼烧】层数都会+1。 | 火系法术，每个回合范围、效果区域面积、伤害和【灼烧】层数都会+1。 |
| `ABILITY_FISSURE2_DESC` | Pull all units in a wide line towards the center of that line. This has a 15% chance to Petrify and spawns rocks. | 把一条宽直线上的所有单位拉向直线的中间。这个法术有15%的几率施加【石化】，同时生成石头。 | 把宽直线区域两侧的单位拉向中间。这个法术有15%的几率造成【石化】，同时生成石头。 |
| `ABILITY_FISSURE_DESC` | Pull all units in a wide line towards the center of that line. This has a 10% chance to Petrify. | 把一条宽直线上的所有单位拉向直线的中间。这个法术有10%的几率施加【石化】。 | 把宽直线区域两侧的单位拉向中间。这个法术有10%的几率造成【石化】。 |
| `ABILITY_FLAMETHROWER_DESC` | Shoot a flame that inflicts Burn. | 喷出火焰，施加【灼烧】。 | 喷出火焰，造成【灼烧】。 |
| `ABILITY_FLASHFORWARD2_DESC` | Teleport to any tile. At the end of your turn, teleport back to your original tile and deal 10 damage to any unit you teleport into.<br>[s:.7](This spell costs less.)[/s] | 传送到场上任意方格。在你的回合结束时，传送回原来的位置，同时对那个方格上的单位造成10点伤害。<br>[s:.7]（这个法术耗费减少）[/s] | 传送到场上任一方格。在你的回合结束时，传送回原来的位置，同时对那个方格上的单位造成10点伤害。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_FLASHFORWARD_DESC` | Teleport to any tile. At the end of your turn, teleport back to your original tile and deal 10 damage to any unit you teleport into. | 传送到场上任意方格。在你的回合结束时，传送回原来的位置，同时对那个方格上的单位造成10点伤害。 | 传送到场上任一方格。在你的回合结束时，传送回原来的位置，同时对那个方格上的单位造成10点伤害。 |
| `ABILITY_FLATLINE2_DESC` | Down yourself. You don't get injured. Spawn a shadow copy of yourself with full mana that fades after its first turn.<br>[s:.7]The copy can't cast this ability or give extra turns to units.[/s]<br>[s:.7](This spell costs 0 mana.)[/s] | 令自己倒地。不会落下伤残。生成你的1个影子分身，会在它第一个回合后消失。<br>[s:.7]分身不能施放这个法术，也不能赋予单位额外回合。[/s]<br>[s:.7]（这个法术耗费0魔能。）[/s] | 令自己倒地。不会落下伤残。生成你的1个影子分身，这个分身满魔能，会在它第一个回合结束后消失。<br>[s:.7]分身不能施放这个法术，也不能赋予单位额外回合。[/s]<br>[s:.7]（这个法术耗费0点魔能。）[/s] |
| `ABILITY_FLATLINE_DESC` | Down yourself. You don't get injured. Spawn a shadow copy of yourself that fades after its first turn.<br>[s:.7]The copy can't cast this ability or give extra turns to units.[/s] | 令自己倒地。不会落下伤残。生成你的1个影子分身，会在它第一个回合后消失。<br>[s:.7]分身不能施放这个法术，也不能赋予单位额外回合。[/s] | 令自己倒地。不会落下伤残。生成你的1个影子分身，会在它第一个回合结束后消失。<br>[s:.7]分身不能施放这个法术，也不能赋予单位额外回合。[/s] |
| `ABILITY_FLEXOFF2_DESC` | You and each allied cat gain +2 [img:shield], +2 temporary Brace, and knockback adjacent units 2 tiles. | 你和友方所有猫[img:shield]+2、临时【招架】+2，同时把前后左右相邻的单位击退2格。 | 你和友方所有猫 [img:shield]+2、临时【招架】+2，同时把前后左右相邻的单位击退2格。 |
| `ABILITY_FLEXOFF_DESC` | You and each allied cat gain +2 [img:shield] and knockback adjacent units 2 tiles. | 你和友方所有猫[img:shield]+2，同时把前后左右相邻的单位击退2格。 | 你和友方所有猫 [img:shield]+2，同时把前后左右相邻的单位击退2格。 |
| `ABILITY_FLICKER2_DESC` | Teleport two tiles away. Displace any units you teleport into and inflict them with Confusion 2 and Blind 2. | 传送到2格远的位置。会把目标方格的单位挤开，同时对它施加2层【混乱】和2层【瞎眼】。 | 传送到2格远的位置。会把目标方格的单位挤开，同时对它造成2层【混乱】和2层【瞎眼】。 |
| `ABILITY_FLIP2_DESC` | Turn a unit within your line of sight 180 degrees. Inflict Confusion 2 and Magic Weakness 1 on that unit. | 令你视线内1个单位转身。对它施加2层【混乱】和1层【魔法克制】。 | 令你视线内1个单位转身。对它造成2层【混乱】和1层【魔法克制】。 |
| `ABILITY_FLIPFLOP2_DESC` | Jump up to 4 tiles away, damage units you land on, then gain -1 [img:spd].<br>If your [img:spd] is 0, this has increased range and damage.<br>[s:.7](This spell's mana cost is equal to your [img:spd].<br>At 0 [img:spd], this spell is Castable once per turn.)[/s] | 跳跃，最远4格，对你砸到的单位造成伤害，然后[img:spd]-1。<br>如果你的[img:spd]是0，那么这个法术的范围和伤害提高。<br>[s:.7]（这个法术的魔能耗费跟你的[img:spd]相等。<br>[img:spd]为0时，这个法术每个回合可以施放1次）[/s] | 跳跃，最远4格，对你砸到的单位造成伤害，然后[img:spd]-1。<br>如果你的 [img:spd]是0，那么这个法术的范围和伤害提高。<br>[s:.7]（这个法术的魔能耗费跟你的 [img:spd]相等。<br>[img:spd]为0时，这个法术每个回合可以施放1次）[/s] |
| `ABILITY_FLIPFLOP_DESC` | Jump up to 3 tiles away, damage units you land on, then gain -1 [img:spd].<br>[s:.7](This spell's mana cost is equal to your [img:spd].<br>At 0 [img:spd], this spell is Castable once per turn.)[/s] | 跳跃，最远3格，对你砸到的单位造成伤害，然后[img:spd]-1。<br>[s:.7]（这个法术的魔能耗费跟你的[img:spd]相等。<br>[img:spd]为0时，这个法术每个回合可以施放1次）[/s] | 跳跃，最远3格，对你砸到的单位造成伤害，然后[img:spd]-1。<br>[s:.7]（这个法术的魔能耗费跟你的 [img:spd]相等。<br>[img:spd]为0时，这个法术每个回合可以施放1次）[/s] |
| `ABILITY_FLIP_DESC` | Turn a unit within your line of sight 180 degrees. Inflict Confusion 1 on that unit. | 令你视线内1个单位转身。对它施加1层【混乱】。 | 令你视线内1个单位转身。对它造成1层【混乱】。 |
| `ABILITY_FORBIDDENFAMINE2_DESC` | Inflict Leech 2, Weakness 5, Poison 5, and Madness 2 on all enemies.<br>There are permanent consequences for casting this spell… but maybe not for you. <br>[s:.7](Castable once per battle.)[/s] | 对所有敌人施加2层【水蛭】、5层【虚弱】、2层【中毒】和2层【癫狂】。<br>施放这个法术会造成永久的后果……但或许不会影响你。<br>[s:.7]（每场战斗可以施放1次。）[/s] | 对所有敌人造成2层【水蛭】、5层【虚弱】、2层【中毒】和2层【癫狂】。<br>施放这个法术会造成永久的后果……但或许不会影响你。<br>[s:.7]（每场战斗可以施放1次。）[/s] |
| `ABILITY_FORBIDDENFAMINE_DESC` | Inflict Weakness 5, Poison 2, and Madness 2 on all enemies.<br>There are permanent consequences for casting this spell… but maybe not for you. <br>[s:.7](Castable once per battle.)[/s] | 对所有敌人施加5层【虚弱】、2层【中毒】和2层【癫狂】。<br>施放这个法术会造成永久的后果……但或许不会影响你。<br>[s:.7]（每场战斗可以施放1次。）[/s] | 对所有敌人造成5层【虚弱】、2层【中毒】和2层【癫狂】。<br>施放这个法术会造成永久的后果……但或许不会影响你。<br>[s:.7]（每场战斗可以施放1次。）[/s] |
| `ABILITY_FORBIDDENFLAME2_DESC` | Heavily damage and inflict Burn 10 on all enemies and light the map on fire. There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 对所有敌人造成大量伤害、施加10层【灼烧】，同时点燃整张地图。施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 对所有敌人造成大量伤害、造成10层【灼烧】，同时点燃整张地图。施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORBIDDENFLAME_DESC` | Damage and inflict Burn 7 on all enemies and light the map on fire. There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 对所有敌人造成伤害、施加7层【灼烧】，同时点燃整张地图。施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 对所有敌人造成伤害、造成7层【灼烧】，同时点燃整张地图。施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORBIDDENFLOOD2_DESC` | Knock back and damage all enemies, heal all allies, then flood the entire map. There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 击退并伤害所有敌人，治疗所有友方，然后淹没整张地图。施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 击退并伤害所有敌人，治疗所有友方，然后淹没整张地图。施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORBIDDENFLOOD_DESC` | Knock back and damage all enemies, then flood the entire map. There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 击退并伤害所有敌人，然后淹没整张地图。施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 击退并伤害所有敌人，然后淹没整张地图。施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORBIDDENFROST2_DESC` | Apply Freeze 2 to each unit except for yourself and 1 other chosen unit.<br>Deal 15 Damage to enemies and fully heal each ally.<br>There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 除自身和你选定的另外1个单位之外，对所有单位施加2层【冻住】。<br>对敌人造成15点伤害，同时令每个友方完全恢复生命。<br>施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 除自身和你选定的另外1个单位之外，对所有单位造成2层【冻住】。<br>对敌人造成15点伤害，同时令每个友方完全恢复生命。<br>施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORBIDDENFROST_DESC` | Apply Freeze 2 to each unit except for yourself and 1 other chosen unit.<br>Deal 10 Damage to enemies and heal each ally 10 HP.<br>There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 除自身和你选定的另外1个单位之外，对所有单位施加2层【冻住】。<br>对敌人造成10点伤害，同时令每个友方恢复10点生命。<br>施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 除自身和你选定的另外1个单位之外，对所有单位造成2层【冻住】。<br>对敌人造成10点伤害，同时令每个友方恢复10点生命。<br>施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORBIDDENFULMINATION2_DESC` | Strike all enemies with lightning, inflicting Stun 2. There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 降下闪电，击中所有敌人，施加2层【眩晕】。施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 降下闪电，击中所有敌人，造成2层【眩晕】。施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORBIDDENFULMINATION_DESC` | Strike all enemies with lightning, inflicting Stun. There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per battle.)[/s] | 降下闪电，击中所有敌人，施加【眩晕】。施放这个法术会有永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] | 降下闪电，击中所有敌人，造成【眩晕】。施放这个法术会造成永久的后果……<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_FORCEFEED2_DESC` | Heal a unit within range and give that unit +1 [img:con] and -1 [img:spd]. | 治疗范围内的1个单位，同时令这个单位[img:con]+1、[img:spd]-1。 | 治疗范围内的1个单位，同时令这个单位 [img:con]+1、[img:spd]-1。 |
| `ABILITY_FORCEFEED_DESC` | Heal an adjacent unit and give that unit +1 [img:con] and -1 [img:spd]. | 治疗前后左右相邻的1个单位，同时令这个单位[img:con]+1、[img:spd]-1。 | 治疗前后左右相邻的1个单位，同时令这个单位 [img:con]+1、[img:spd]-1。 |
| `ABILITY_FORRBIDDENFART2_DESC` | Damage, Inflict Poison 6 and Knock Up nearby units in a larger area.<br>There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per turn.)[/s] | 对附近更大一片区域的单位造成伤害，施加6层【中毒】，把他们崩飞。<br>施放这个法术会造成永久的后果……<br>[s:.7]（每个回合可以施放1次）[/s] | 对附近更大一片区域的单位造成伤害，造成6层【中毒】，把他们崩飞。<br>施放这个法术会造成永久的后果……<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_FORRBIDDENFART_DESC` | Damage, Inflict Poison 4 and Knock Up nearby units.<br>There will be permanent consequences for casting this spell…<br>[s:.7](Castable once per turn.)[/s] | 对附近的单位造成伤害，施加4层【中毒】，把他们崩飞。<br>施放这个法术会造成永久的后果……<br>[s:.7]（每个回合可以施放1次）[/s] | 对附近的单位造成伤害，造成4层【中毒】，把他们崩飞。<br>施放这个法术会造成永久的后果……<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_FREEZERBURN2_DESC` | Cast a fire/ice spell that inflicts Burn 3, Slow 3 and Knockback 3 on all units around you in a larger area. | 施放火/冰法术：对自身周围更大1片区域的所有单位施加3层【灼烧】、3层【迟缓】和击退3格。 | 施放火/冰法术：对自身周围更大1片区域的所有单位造成3层【灼烧】、3层【迟缓】和击退3格。 |
| `ABILITY_FREEZERBURN_DESC` | Cast a fire/ice spell that inflicts Burn 2, Slow 2 and Knockback 2 on all units around you. | 施放火/冰法术，对自身周围所有单位施加2层【灼烧】、2层【迟缓】和击退2格。 | 施放火/冰法术，对自身周围所有单位造成2层【灼烧】、2层【迟缓】和击退2格。 |
| `ABILITY_FRESHOFFTHEFORGE2_DESC` | Give +7 [img:shield] and Burn 3 to yourself or an adjacent unit. | 令自己或前后左右相邻的1个单位获得[img:shield]+7、获得3层【灼烧】。 | 令自己或前后左右相邻的1个单位获得 [img:shield]+7、获得3层【灼烧】。 |
| `ABILITY_FULLFORCE2_DESC` | Deal damage equal to your [img:con] and inflict Stun and Bruise 4. Also stuns yourself. | 你有多少[img:con]，就造成多少伤害，同时施加【眩晕】和4层【瘀伤】。也会令自己【眩晕】。 | 你有多少 [img:con]，就造成多少伤害，同时造成【眩晕】和4层【瘀伤】。也会令自己【眩晕】。 |
| `ABILITY_FULLFORCE_DESC` | Deal damage equal to your [img:con] and inflict Stun. Also stuns yourself. | 你有多少[img:con]，就造成多少伤害，同时施加【眩晕】。也会令自己【眩晕】。 | 你有多少 [img:con]，就造成多少伤害，同时造成【眩晕】。也会令自己【眩晕】。 |
| `ABILITY_GANGUP2_DESC` | Toss a unit to an empty tile within 6 tiles of you and inflict Bruise, then your allies attack it if they can. | 把1个单位扔到周围6格之内的空格，同时对它施加【瘀伤】，然后你的友方如果能攻击它，就发动攻击。 | 把1个单位扔到周围6格之内的空格，同时对它造成【瘀伤】，然后你的友方如果能攻击它，就发动攻击。 |
| `ABILITY_GASSYASSBLAST2_DESC` | Knock back all adjacent units 3 tiles and inflict Poison 1. | 击退前后左右相邻的所有单位3格，同时施加1层【中毒】。 | 击退前后左右相邻的所有单位3格，同时造成1层【中毒】。 |
| `ABILITY_GLARE2_DESC` | Inflict Madness and Confusion on a unit in your line of sight. | 对视线内的1个单位施加【癫狂】和【混乱】。 | 对视线内的1个单位造成【癫狂】和【混乱】。 |
| `ABILITY_GLARE_DESC` | Inflict Madness on a unit in your line of sight. | 对视线内的1个单位施加【癫狂】。 | 对视线内的1个单位造成【癫狂】。 |
| `ABILITY_GOLIMP2_DESC` | Until your next turn, you won't get injured if you're downed.<br>When downed, inflict Confusion 10 on the unit that downed you. | 你下个回合之前，你倒地不会落下伤残。<br>倒地时，对击倒你的单位施加10层【混乱】。 | 你下个回合之前，你倒地不会落下伤残。<br>倒地时，对击倒你的单位造成10层【混乱】。 |
| `ABILITY_GORE2_DESC` | Dash 10 tiles, damage, inflict Bruise and throw what you hit towards your original tile. | 突进10个方格，造成伤害、施加【瘀伤】，同时把你撞到的东西扔向你本来所在的方格。 | 突进10个方格，造成伤害、造成【瘀伤】，同时把你撞到的东西扔向你本来所在的方格。 |
| `ABILITY_GORE_DESC` | Dash 3 tiles, damage, inflict Bruise and throw what you hit towards your original tile. | 突进3个方格，造成伤害、施加【瘀伤】，同时把你撞到的东西扔向你本来所在的方格。 | 突进3个方格，造成伤害、造成【瘀伤】，同时把你撞到的东西扔向你本来所在的方格。 |
| `ABILITY_GRAB2_DESC` | Pull a unit within 4 tiles towards you, knocking it into you and inflicting Grappled. | 把周围4格之内的1个单位拉到自己身边，令它撞在你身上，同时对它施加【被擒】。 | 把周围4格之内的1个单位拉到自己身边，令它撞在你身上，同时对它造成【被擒】。 |
| `ABILITY_GRAPPLE2_DESC` | Immobilize an adjacent unit for as long as you remain adjacent.<br>[s:.7](This spell costs less.)[/s] | 只要你还在某个单位前后左右相邻的方格，就令这个单位【移动受限】。<br>[s:.7]（这个法术耗费减少）[/s] | 令前后左右相邻的1个单位【移动受限】，效果持续到你们不再相邻。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_GRAPPLE_DESC` | Immobilize an adjacent unit for as long as you remain adjacent. | 只要你还在某个单位前后左右相邻的方格，就令这个单位【移动受限】。 | 令前后左右相邻的1个单位【移动受限】，效果持续到你们不再相邻。 |
| `ABILITY_GRAVITYBLAST2_DESC` | Deal 10 Knockback to adjacent units. If you cast this from full mana, the units take 10 damage on collision and get stunned. | 把前后左右相邻的单位击退10格。如果你这时是满魔能，那么被击退的单位发生碰撞时会受到10点伤害并被【眩晕】。 | 把前后左右相邻的单位击退10格。如果你施放这个法术之前是满魔能，那么被击退的单位发生碰撞时会受到10点伤害并被【眩晕】。 |
| `ABILITY_GRAVITYBLAST_DESC` | Deal 10 Knockback to adjacent units. If you cast this from full mana, the units take 10 damage on collision. | 把前后左右相邻的单位击退10格。如果你这时是满魔能，那么被击退的单位发生碰撞时会受到10点伤害。 | 把前后左右相邻的单位击退10格。如果你施放这个法术之前是满魔能，那么被击退的单位发生碰撞时会受到10点伤害。 |
| `ABILITY_GRAVITYWAVE2_DESC` | Deal damage with Knockback 4, Chain Knockback and inflict Bruise 1 in a cone. | 在1片扇形区域造成伤害，击退4格，而且连锁击退，同时施加1层【瘀伤】。 | 在1片扇形区域造成伤害，击退4格，而且连锁击退，同时造成1层【瘀伤】。 |
| `ABILITY_GRILL_DESC` | Light a fire under a food pickup on any tile. | 在场上任一方格1份可以捡起的食物下方生火。 | 选择场上任一可以捡起的食物，在它下方生火。 |
| `ABILITY_HADOKEN2_DESC` | Shoot a high damage energy blast in a straight line. | 直线发射1次高伤害的冲击。 | 直线发射1次高伤害的能量冲击。 |
| `ABILITY_HALLUCINATE2_DESC` | Spawn a friendly illusion of a random unit that fades away after one turn. The illusion gets +4 [img:spd] and +2 Damage. | 随机生成1个单位的幻象，这个幻象会是友方，1回合之后消散。这个幻象[img:spd]+4、伤害+2。 | 随机生成1个单位的幻象，这个幻象会是友方，1回合之后消散。这个幻象 [img:spd]+4、伤害+2。 |
| `ABILITY_HASTE2_DESC` | Give units in an area +10 [img:spd] until the end of their next turns. | 令1片区域的单位[img:spd]+10，持续到他们各自下个回合结束。 | 令1片区域的单位[img:spd]+10，持续到它们各自下个回合结束。 |
| `ABILITY_HAUNT_DESC` | Damage any unit and inflict Fear.<br>[s:.7]Castable while downed.[/s] | 对场上任一单位造成伤害、施加【害怕】。<br>[s:.7]倒地期间也能施放。[/s] | 对场上任一单位造成伤害、造成【害怕】。<br>[s:.7]倒地期间也能施放。[/s] |
| `ABILITY_HEADBASH_DESC` | Dash forward one tile, then attack. This attack deals Knockback and has a chance to inflict Stun. | 向前突进1格，然后攻击。这次攻击可以击退，而且有几率施加【眩晕】。 | 向前突进1格，然后攻击。这次攻击可以击退，而且有几率造成【眩晕】。 |
| `ABILITY_HEADBUTT2_DESC` | A melee attack that inflicts Stun.<br>[s:.7](This spell costs less.)[/s] | 近身攻击，施加【眩晕】。<br>[s:.7]（这个法术耗费减少）[/s] | 近身攻击，造成【眩晕】。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_HEADBUTT_DESC` | A melee attack that inflicts Stun. | 近身攻击，施加【眩晕】。 | 近身攻击，造成【眩晕】。 |
| `ABILITY_HERETICMARK2_DESC` | Inflict Ostracized 4 on a unit. | 对1个单位施加4层【孤立】。 | 对1个单位造成4层【孤立】。 |
| `ABILITY_HERETICMARK_DESC` | Inflict Ostracized 2 on a unit. | 对1个单位施加2层【孤立】。 | 对1个单位造成2层【孤立】。 |
| `ABILITY_HOGRUSH2_DESC` | Trample over to a tile with meat on it and Cleave all units in your way. | 横冲直撞，冲到一块有肉的方格上，同时对撞开的所有单位发动狠剁。 | 横冲直撞，冲到一块有肉的方格上，同时对撞到的所有单位发动狠剁。 |
| `ABILITY_HOOKBIND2_DESC` | Melee attack that immobilizes and inflicts Bleed 2. | 近身攻击，施加【移动受限】和2层【出血】。 | 近身攻击，造成【移动受限】和2层【出血】。 |
| `ABILITY_HOOKBIND_DESC` | Melee attack that immobilizes. | 近身攻击，施加【移动受限】。 | 近身攻击，造成【移动受限】。 |
| `ABILITY_HOPNBLOCK2_DESC` | Jump to any tile, then gain +2 [img:shield] for each enemy adjacent to the tile you land on. | 跳到场上任一方格上，然后前后左右每有1个敌人相邻，就[img:shield]+2。 | 跳到场上任一方格上，然后前后左右每有1个敌人相邻，就 [img:shield]+2。 |
| `ABILITY_HOPNBLOCK_DESC` | Jump to a tile, then gain +2 [img:shield] for each enemy adjacent to the tile you land on. | 跳到一个方格上，然后前后左右每有1个敌人相邻，就[img:shield]+2。 | 跳到一个方格上，然后前后左右每有1个敌人相邻，就 [img:shield]+2。 |
| `ABILITY_HOSEOFF2_DESC` | Spray a unit with water, cleansing its debuffs and making a puddle.<br>[s:.7](This spell costs 0 mana. Castable once per battle.)[/s] | 用水喷1个单位，清除它的减益，留下1片水洼。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次）[/s] | 用水喷1个单位，清除它的减益，留下1片水洼。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次）[/s] |
| `ABILITY_HURL2_DESC` | Toss an adjacent unit at a random enemy.<br>[s:.7](This spell costs less.)[/s] | 把前后左右相邻的1个单位随机砸向1个单位。<br>[s:.7]（这个法术耗费减少）[/s] | 把前后左右相邻的1个单位随机砸向1个敌人。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_HURL_DESC` | Toss an adjacent unit at a random enemy. | 把前后左右相邻的1个单位随机砸向1个单位。 | 把前后左右相邻的1个单位随机砸向1个敌人。 |
| `ABILITY_HUSH2_DESC` | Inflict Sleep 1 on a unit in range 4. | 对方圆4格之内1个单位施加1层【睡着】。 | 对方圆4格之内1个单位造成1层【睡着】。 |
| `ABILITY_HUSH_DESC` | Inflict Sleep 1 on an adjacent unit. | 对前后左右相邻的1个单位施加1层【睡着】。 | 对前后左右相邻的1个单位造成1层【睡着】。 |
| `ABILITY_ICEPUNCH2_DESC` | A much stronger melee attack that inflicts Freeze. | 近身攻击，威力增强，施加【冻住】。 | 近身攻击，威力增强，造成【冻住】。 |
| `ABILITY_ICEPUNCH_DESC` | A melee attack that inflicts Freeze. | 近身攻击，施加【冻住】。 | 近身攻击，造成【冻住】。 |
| `ABILITY_ICICLETASER2_DESC` | Shoot 2 ice/electric bolts in a straight line. They inflict Slow 2, have a 25% chance to Stun and a 25% chance to Freeze. | 直线发射2道冰/电霹雳。施加2层【迟缓】，同时有25%的几率【眩晕】、25%的几率【冻住】。 | 直线发射2道冰/电霹雳。每道造成2层【迟缓】，同时有25%的几率【眩晕】、25%的几率【冻住】。 |
| `ABILITY_ICICLETASER_DESC` | Shoot an ice/electric bolt in a straight line. It inflicts Slow 2, has a 25% chance to Stun and a 25% chance to Freeze. | 直线发射1道冰/电霹雳。施加2层【迟缓】，同时有25%的几率【眩晕】、25%的几率【冻住】。 | 直线发射1道冰/电霹雳。造成2层【迟缓】，同时有25%的几率【眩晕】、25%的几率【冻住】。 |
| `ABILITY_IMPROVE2_DESC` | You or an adjacent unit gain +1 to 2 random stats. | 你或前后左右相邻的1个单位随机有2项属性+1。 | 你或前后左右相邻的1个单位属性随机提升2次，每次有1项+1。 |
| `ABILITY_INCREASEGRAVITY2_DESC` | Inflict Slow 1 on each unit in an area around a tile within your line of sight. If you cast this from full mana, instead inflict Immobilize 1 and deal 6 damage. | 对你视线内1个方格周围1片区域的每个单位施加1层【迟缓】。如果你这时是满魔能，那么改为施加1层【移动受限】，同时造成6点伤害。 | 对你视线内1个方格周围1片区域的每个单位造成1层【迟缓】。如果你施放这个法术之前是满魔能，那么改为造成1层【移动受限】，同时造成6点伤害。 |
| `ABILITY_INCREASEGRAVITY_DESC` | Inflict Slow 1 on a unit within your line of sight. If you cast this from full mana, instead inflict Immobilize 1 and deal 6 damage. | 对你视线内的1个单位施加1层【迟缓】。如果你这时是满魔能，那么改为施加1层【移动受限】，同时造成6点伤害。 | 对你视线内的1个单位造成1层【迟缓】。如果你施放这个法术之前是满魔能，那么改为造成1层【移动受限】，同时造成6点伤害。 |
| `ABILITY_INFERNO2_DESC` | Deal more fire damage and inflict Burn 10 to all units in a large circle around you. | 对你周围一大片圆形区域的所有单位造成更高的火系伤害，同时施加10层【灼烧】。 | 对你周围一大片圆形区域的所有单位造成更高的火系伤害，同时造成10层【灼烧】。 |
| `ABILITY_INFERNO_DESC` | Deal fire damage and inflict Burn 8 to all units in a large circle around you. | 对你周围一大片圆形区域的所有单位造成火系伤害，同时施加8层【灼烧】。 | 对你周围一大片圆形区域的所有单位造成火系伤害，同时造成8层【灼烧】。 |
| `ABILITY_INFEST2_DESC` | Toss a spider egg that deals low damage and inflicts Infested 2. | 扔出1枚蜘蛛卵，可以造成较低的伤害，同时施加2层【滋生】。 | 扔出1枚蜘蛛卵，可以造成较低的伤害，同时造成2层【滋生】。 |
| `ABILITY_INFEST_DESC` | Toss a spider egg that deals low damage and inflicts Infested. | 扔出1枚蜘蛛卵，可以造成较低的伤害，同时施加【滋生】。 | 扔出1枚蜘蛛卵，可以造成较低的伤害，同时造成【滋生】。 |
| `ABILITY_INFILTRATE2_DESC` | Dig to any open tile.<br>[s:.7](Castable once per battle. This spell costs 0 mana.)[/s] | 挖地移动到场上任一空方格。<br>[s:.7]（每场战斗可以施放1次。这个法术耗费0魔能）[/s] | 挖地移动到场上任一空方格。<br>[s:.7]（每场战斗可以施放1次。这个法术耗费0点魔能）[/s] |
| `ABILITY_INSPIRATIONALSONG2_DESC` | Heal all allies and give them +2 Temporary Damage. | 治疗所有友方，同时令他们【临时伤害】+2。 | 治疗所有友方，同时令它们【临时伤害】+2。 |
| `ABILITY_INSPIRATIONALSONG_DESC` | Heal all allies and give them +1 Temporary Damage. | 治疗所有友方，同时令他们【临时伤害】+1。 | 治疗所有友方，同时令它们【临时伤害】+1。 |
| `ABILITY_INSTANTBARRIER2_DESC` | Gain +6 [img:shield].<br>This spell's mana cost is equal to your current [img:shield]. | [img:shield]+6。<br>你现在有多少[img:shield]，这个法术就消耗多少魔能。 | [img:shield]+6。<br>你现在有多少 [img:shield]，这个法术就消耗多少魔能。 |
| `ABILITY_INSTANTBARRIER_DESC` | Gain +6 [img:shield].<br>Castable only if you have no [img:shield]. | [img:shield]+6。<br>只在你没有[img:shield]的时候可以施放。 | [img:shield]+6。<br>只在你没有 [img:shield]的时候可以施放。 |
| `ABILITY_INTERCHANGE2_DESC` | Exchange your movement action for an additional basic attack, and vice versa.<br>[s:.7](This spell costs 0 mana the first time you cast it each turn.)[/s] | 将移动行动换成额外的普通攻击，或将普通攻击换成额外的移动行动。<br>[s:.7]（每个回合第一次施放时，这个法术耗费0魔能）[/s] | 将移动行动换成额外的普通攻击，或将普通攻击换成额外的移动行动。<br>[s:.7]（每个回合第一次施放时，这个法术耗费0点魔能）[/s] |
| `ABILITY_INTIMIDATE2_DESC` | Inflict Fear on a unit up to five tiles away. | 对方圆5格之内的1个单位施加【害怕】。 | 对方圆5格之内的1个单位造成【害怕】。 |
| `ABILITY_INTIMIDATE_DESC` | Inflict Fear on an adjacent unit. | 对前后左右相邻的1个单位施加【害怕】。 | 对前后左右相邻的1个单位造成【害怕】。 |
| `ABILITY_INVERT2_DESC` | Swap a unit's highest and lowest stats.<br>[s:.7](Ties are chosen at random)[/s] | 令1个单位最强和最弱的属性数值对调。<br>[s:.7]（如果数值相同，就随机选择）[/s] | 令1个单位最强和最弱的属性数值对调。<br>[s:.7]（如果最高或最低的属性不止一个，就随机选择）[/s] |
| `ABILITY_INVERT_DESC` | Swap your highest and lowest stats.<br>[s:.7](Ties are chosen at random)[/s] | 自身最强和最弱的属性数值对调。<br>[s:.7]（如果数值相同，就随机选择）[/s] | 自身最强和最弱的属性数值对调。<br>[s:.7]（如果最高或最低的属性不止一个，就随机选择）[/s] |
| `ABILITY_IRONHEAD2_DESC` | Dash forward up to 10 tiles, gain +4 [img:shield] then knock back adjacent units with +5 knockback damage. | 向前突进，最远10格，[img:shield]+4，然后对前后左右相邻的单位造成伤害，同时击退，而且击退伤害+5。 | 向前突进，最远10格，[img:shield]+4，然后击退前后左右相邻的单位，而且本次击退伤害+5。 |
| `ABILITY_IRONHEAD_DESC` | Dash forward up to 3 tiles, gain +4 [img:shield] then knock back adjacent units. | 向前突进，最远3格，[img:shield]+4，然后对前后左右相邻的单位造成伤害，同时击退。 | 向前突进，最远3格，[img:shield]+4，然后击退前后左右相邻的单位。 |
| `ABILITY_JITTER2_DESC` | Inflict Confusion 1 on each unit within 3 tiles of you. | 对3格之内的每个单位施加1层【混乱】。 | 对3格之内的每个单位造成1层【混乱】。 |
| `ABILITY_JITTER_DESC` | Inflict Confusion 1 on each adjacent unit. | 对前后左右相邻的每个单位施加1层【混乱】。 | 对前后左右相邻的每个单位造成1层【混乱】。 |
| `ABILITY_JUICED2_DESC` | Your movement range is doubled and you get +4 [img:str] until the end of the turn. | 这个回合结束之前，你的移动范围扩大1倍，同时[img:str]+4。 | 这个回合结束之前，你的移动范围扩大1倍，同时 [img:str]+4。 |
| `ABILITY_KAMEHAMEHA_DESC` | Fire a magic blast at a unit within 5 tiles. Requires line of sight.<br>[s:.7](Castable once per battle. If all your armor slots are empty, castable once per turn.)[/s] | 对5格之内的1个单位发射魔法冲击，需要对方在视线内。<br>[s:.7]（每场战斗可以施放1次。如果防具栏位全空，那么每个回合可以施放1次）[/s] | 对5格之内的1个单位发射魔法冲击，需要有视线。<br>[s:.7]（每场战斗可以施放1次。如果防具栏位全空，那么每个回合可以施放1次）[/s] |
| `ABILITY_KIBURST2_DESC` | Deal 2 damage and knockback adjacent units 2 tiles. Gain +2 [img:shield]. | 对前后左右相邻的单位造成2点伤害并击退2格，同时[img:shield]+2。 | 对前后左右相邻的单位造成2点伤害并击退2格，同时 [img:shield]+2。 |
| `ABILITY_KIBURST_DESC` | Deal 1 damage and knockback adjacent units. Gain +1 [img:shield]. | 对前后左右相邻的单位造成1点伤害并击退，同时[img:shield]+1。 | 对前后左右相邻的单位造成1点伤害并击退，同时 [img:shield]+1。 |
| `ABILITY_LACERATE2_DESC` | A stronger melee attack that inflicts Bleed 2. | 近身攻击，威力增强，施加2层【出血】。 | 近身攻击，威力增强，造成2层【出血】。 |
| `ABILITY_LACERATE_DESC` | A melee attack that inflicts Bleed 2. | 近身攻击，施加2层【出血】。 | 近身攻击，造成2层【出血】。 |
| `ABILITY_LEAP2_DESC` | Jump to an open tile within range, then damage and inflict Bruise on all adjacent units. | 跳到范围之内的一个空格，然后伤害前后左右相邻的所有单位，而且施加【瘀伤】。 | 跳到范围之内的一个空格，然后伤害前后左右相邻的所有单位，而且造成【瘀伤】。 |
| `ABILITY_LEAP_DESC` | Jump to an open tile within range, then inflict Bruise on all adjacent units. | 跳到范围之内的一个空格，然后对前后左右相邻的所有单位施加【瘀伤】。 | 跳到范围之内的一个空格，然后对前后左右相邻的所有单位造成【瘀伤】。 |
| `ABILITY_LEECHES2_DESC` | Inflict Leech 1 and Mana Leech 1 on a unit. | 对1个单位施加1层【水蛭】和1层【魔能吸取】。 | 对1个单位造成1层【水蛭】和1层【魔能水蛭】。 |
| `ABILITY_LEECHES_DESC` | Inflict Leech 1 on a unit. | 对1个单位施加1层【水蛭】。 | 对1个单位造成1层【水蛭】。 |
| `ABILITY_LIFEDRAIN2_DESC` | Drain 2 HP at melee range.<br>[s:.7]This spell is much stronger and castable while you're downed. If this kills a unit, revive with max hp.[/s] | 在近身范围吸取2点生命。<br>[s:.7]这个法术效果大大增强，而且在你倒地期间也能施放。如果这个法术击杀单位，那么你满生命复活。[/s] | 在近身范围吸取2点生命。<br>[s:.7]你倒地期间，这个法术也能施放，而且效果大大增强。如果这个法术击杀单位，那么你满生命复活。[/s] |
| `ABILITY_LIFEDRAIN_DESC` | Drain 2 HP at melee range.<br>[s:.7]This spell is much stronger and castable while you're downed. If this kills a unit, revive with 50% hp.[/s] | 在近身范围吸取2点生命。<br>[s:.7]这个法术效果大大增强，而且在你倒地期间也能施放。如果这个法术击杀单位，那么你以50%的生命复活。[/s] | 在近身范围吸取2点生命。<br>[s:.7]你倒地期间，这个法术也能施放，而且效果大大增强。如果这个法术击杀单位，那么你以50%的生命复活。[/s] |
| `ABILITY_LODGEHOOK2_DESC` | Inflict Bleed 10, Immobilize 2, and Bruise 2 on an adjacent unit. You can't use your weapon for the rest of the battle.<br>[s:.7](Castable once per battle.)[/s] | 对前后左右相邻的1个单位施加10层【出血】、2层【移动受限】和2层【瘀伤】。你本场战斗期间不能使用武器。<br>[s:.7]（每场战斗可以施放1次）[/s] | 对前后左右相邻的1个单位造成10层【出血】、2层【移动受限】和2层【瘀伤】。你本场战斗期间不能使用武器。<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_LODGEHOOK_DESC` | Inflict Bleed 10 on an adjacent unit. You can't use your weapon for the rest of the battle.<br>[s:.7](Castable once per battle.)[/s] | 对前后左右相邻的1个单位施加10层【出血】。你本场战斗期间不能使用武器。<br>[s:.7]（每场战斗可以施放1次）[/s] | 对前后左右相邻的1个单位造成10层【出血】。你本场战斗期间不能使用武器。<br>[s:.7]（每场战斗可以施放1次）[/s] |
| `ABILITY_LUCKYPENNY2_DESC` | Collect a pickup within four tiles of you. Gain +2 [img:lck] instead of its normal effects. | 捡起你方圆4格之内的1件可以捡起的物品，不会触发它的原有效果，而是改为[img:lck]+2。 | 捡起你方圆4格之内的1件可以捡起的物品，不会触发它的原有效果，而是改为 [img:lck]+2。 |
| `ABILITY_LUCKYPENNY_DESC` | Collect an adjacent pickup and gain +2 [img:lck] instead of its normal effects. | 捡起前后左右相邻的1件可以捡起的物品，不会触发它的原有效果，而是改为[img:lck]+2。 | 捡起前后左右相邻的1件可以捡起的物品，不会触发它的原有效果，而是改为 [img:lck]+2。 |
| `ABILITY_LULLABY2_DESC` | Inflicts Sleep on units in an area.<br>[s:.7](This spell costs less and has increased range.)[/s] | 对1片区域的单位施加【睡着】。<br>[s:.7]（这个法术耗费减少，而且范围扩大。）[/s] | 对1片区域的单位造成【睡着】。<br>[s:.7]（这个法术耗费减少，而且范围扩大。）[/s] |
| `ABILITY_LULLABY_DESC` | Inflicts Sleep on units in an area. | 对1片区域的单位施加【睡着】。 | 对1片区域的单位造成【睡着】。 |
| `ABILITY_LUNGE2_DESC` | Dash forward one tile, attack with Knockback and inflict Stun.<br>This spell uses up your movement action. | 向前突进1格，攻击，会击退，同时施加【眩晕】。<br>这个法术会耗尽你的移动行动。 | 向前突进1格，攻击，会击退，同时造成【眩晕】。<br>这个法术会耗尽你的移动行动。 |
| `ABILITY_MAGICMISSILE_DESC` | Shoot an infinite-range projectile that can't miss. | 发射1发射程无限的投射物，不会落空。 | 发射1发范围无限的投射物，不会落空。 |
| `ABILITY_MAGNIFY2_DESC` | Your basic attack gains +2 range and +1 area until the end of the turn.<br>[s:.7](This spell costs less.)[/s] | 回合结束之前，你普通攻击的范围+2、区域+1。<br>[s:.7]（这个法术耗费减少）[/s] | 回合结束之前，你普通攻击的范围+2、区域面积+1。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_MAGNIFY_DESC` | Your basic attack gains +1 range and area until the end of the turn. | 回合结束之前，你普通攻击的范围+1、区域+1。 | 回合结束之前，你普通攻击的范围+1、区域面积+1。 |
| `ABILITY_MALAISE2_DESC` | Inflict Weakness and Poison on units in an area. | 对1片区域的单位施加【虚弱】和【中毒】。 | 对1片区域的单位造成【虚弱】和【中毒】。 |
| `ABILITY_MALAISE_DESC` | Inflict Weakness on units in an area. | 对1片区域的单位施加【虚弱】。 | 对1片区域的单位造成【虚弱】。 |
| `ABILITY_MASSMANALEECH2_DESC` | Inflict Mana Leech 2 and Weakness 2 on all units within 5 tiles of you. | 对周围5格之内的所有单位施加2层【魔能吸取】和2层【虚弱】。 | 对周围5格之内的所有单位造成2层【魔能水蛭】和2层【虚弱】。 |
| `ABILITY_MASSMANALEECH_DESC` | Inflict Mana Leech 2 and Weakness 2 on all units within 3 tiles of you. | 对周围3格之内的所有单位施加2层【魔能吸取】和2层【虚弱】。 | 对周围3格之内的所有单位造成2层【魔能水蛭】和2层【虚弱】。 |
| `ABILITY_MASSPSYCHOSIS2_DESC` | Inflict Madness on all enemies.<br>[s:.7](This spell costs less.)[/s] | 对所有敌人施加【癫狂】。<br>[s:.7]（这个法术耗费减少。）[/s] | 对所有敌人造成【癫狂】。<br>[s:.7]（这个法术耗费减少。）[/s] |
| `ABILITY_MASSPSYCHOSIS_DESC` | Inflict Madness on all enemies. | 对所有敌人施加【癫狂】。 | 对所有敌人造成【癫狂】。 |
| `ABILITY_MECHSUIT2_DESC` | Summon a mech suit that can be piloted.<br>[s:.7](Costs 0 mana. Castable once per battle.)[/s] | 召唤1台可以驾驶的机甲。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次。）[/s] | 召唤1台可以驾驶的机甲。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次。）[/s] |
| `ABILITY_MEDUSA2_DESC` | Inflict Petrify on all units in your line of sight.<br>[s:.7](This spell costs less.)[/s] | 对你视线内的所有单位施加【石化】。<br>[s:.7]（这个法术耗费减少）[/s] | 对你视线内的所有单位造成【石化】。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_MEDUSA_DESC` | Inflict Petrify on all units in your line of sight. | 对你视线内的所有单位施加【石化】。 | 对你视线内的所有单位造成【石化】。 |
| `ABILITY_METEORSLAM2_DESC` | Jump up to 5 tiles.<br>Damage, knockback, and inflict Burn 3 on the unit you land on and all adjacent units. | 跳跃，最远5格。<br>对砸到的单位和前后左右相邻的所有单位造成伤害、击退，同时施加3层【灼烧】。 | 跳跃，最远5格。<br>对砸到的单位和前后左右相邻的所有单位造成伤害、击退，同时造成3层【灼烧】。 |
| `ABILITY_METEORSLAM_DESC` | Jump up to 2 tiles.<br>Damage, knockback, and inflict Burn 3 on the unit you land on and all adjacent units.<br>[s:.7](Adjacent units take half damage.)[/s] | 跳跃，最远2格。<br>对砸到的单位和前后左右相邻的所有单位造成伤害、击退，同时施加3层【灼烧】。<br>[s:.7]（前后左右相邻的单位只受到一半的伤害。）[/s] | 跳跃，最远2格。<br>对砸到的单位和前后左右相邻的所有单位造成伤害、击退，同时造成3层【灼烧】。<br>[s:.7]（前后左右相邻的单位只受到一半的伤害。）[/s] |
| `ABILITY_MINDBLAST2_DESC` | Push away each unit near a target area. This inflicts Madness and has a small chance to inflict Stun. | 推开目标区域附近的所有单位。施加【癫狂】，还有较小几率施加【眩晕】。 | 推开目标区域附近的所有单位。造成【癫狂】，还有较小几率造成【眩晕】。 |
| `ABILITY_MINDBLAST_DESC` | Push away each unit near you. This inflicts Madness and has a small chance to inflict Stun. | 推开你附近的所有单位。施加【癫狂】，还有较小几率施加【眩晕】。 | 推开你附近的所有单位。造成【癫狂】，还有较小几率造成【眩晕】。 |
| `ABILITY_MINDCRACK2_DESC` | Inflict Magic Weakness 2 and Confusion 1 on all non-allied units in your line of sight. | 对你视线内所有非友方的单位施加2层【魔法克制】和1层【混乱】。 | 对你视线内所有非友方的单位造成2层【魔法克制】和1层【混乱】。 |
| `ABILITY_MINDCRACK_DESC` | Inflict Magic Weakness 2 on all units in your line of sight. | 对你视线内的所有单位施加2层【魔法克制】。 | 对你视线内的所有单位造成2层【魔法克制】。 |
| `ABILITY_MINIHOOK2_DESC` | Pull a unit towards you. Deal 1 damage and inflict 1 Bleed on them. | 把1个单位拉到自己身边。造成1点伤害，同时施加1层【出血】。 | 把1个单位拉到自己身边。造成1点伤害，同时造成1层【出血】。 |
| `ABILITY_MOREANGRIER2_DESC` | Lose all of your mana and gain that much [img:str], [img:dex], and [img:spd] until the end of the turn. | 失去所有魔能。失去多少魔能，这个回合结束之前，[img:str]、[img:dex]和[img:spd]就提升多少。 | 失去所有魔能。失去多少魔能，这个回合结束之前，[img:str]、[img:dex]和 [img:spd]就提升多少。 |
| `ABILITY_MUSCLEMEMORY2_DESC` | A melee attack that deals 8 damage and inflicts Bruise.<br>[s:.7](This spell's damage is reduced by 1 and mana cost is reduced by 2 each time it's cast.)[/s] | 近身攻击，造成8点伤害，同时施加【瘀伤】。<br>[s:.7]（这个法术每次施放，伤害-1、魔能耗费-2。）[/s] | 近身攻击，造成8点伤害，同时造成【瘀伤】。<br>[s:.7]（这个法术每次施放，伤害-1、魔能耗费-2。）[/s] |
| `ABILITY_MUTILATE2_DESC` | Attack 3-10 times for 1 damage each. These attacks inflict Bleed. | 攻击3到10次，每次造成1点伤害。这些攻击会施加【出血】。 | 攻击3到10次，每次造成1点伤害。这些攻击会造成【出血】。 |
| `ABILITY_MUTILATE_DESC` | Attack 3-5 times for 1 damage each. These attacks inflict Bleed. | 攻击3到5次，每次造成1点伤害。这些攻击会施加【出血】。 | 攻击3到5次，每次造成1点伤害。这些攻击会造成【出血】。 |
| `ABILITY_NAILFLURRY2_DESC` | Throw 10 1-damage nails that ignore shield. Throw extra nails equal to your [img:dex]. | 扔出10根钉子，每根造成1点伤害，而且无视护盾。你的[img:dex]是多少，就再扔出多少根钉子。 | 扔出10根钉子，每根造成1点伤害，而且无视护盾。你的 [img:dex]是多少，就再扔出多少根钉子。 |
| `ABILITY_NEEDLESHOT2_DESC` | Shoot a needle that deals damage, gives Thorns, and ignores shield. This deals extra damage to enemies and gives extra Thorns to allies. | 射出1根针，可以造成伤害、施加【尖刺】、无视护盾。这次攻击会对敌人造成额外伤害，对友方施加额外的【尖刺】。 | 射出1根针，可以造成伤害、造成【尖刺】、无视护盾。这次攻击会对敌人造成额外伤害，对友方造成额外的【尖刺】。 |
| `ABILITY_NEEDLESHOT_DESC` | Shoot a needle that deals damage, gives Thorns, and ignores shield. | 射出1根针，可以造成伤害、施加【尖刺】、无视护盾。 | 射出1根针，可以造成伤害、造成【尖刺】、无视护盾。 |
| `ABILITY_NIGHTSHADE2_DESC` | Inflict Poison 4 on an adjacent unit.<br>[s:.7](This spell costs less.)[/s] | 对前后左右相邻的1个单位施加4层【中毒】。<br>[s:.7]（这个法术耗费减少）[/s] | 对前后左右相邻的1个单位造成4层【中毒】。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_NIGHTSHADE_DESC` | Inflict Poison 4 on an adjacent unit. | 对前后左右相邻的1个单位施加4层【中毒】。 | 对前后左右相邻的1个单位造成4层【中毒】。 |
| `ABILITY_NIP2_DESC` | Deal 1 damage and inflict Bruise on a unit. | 对1个单位造成1点伤害、施加【瘀伤】。 | 对1个单位造成1点伤害、造成【瘀伤】。 |
| `ABILITY_NIP_DESC` | Inflict Bruise on a unit. | 对1个单位施加【瘀伤】。 | 对1个单位造成【瘀伤】。 |
| `ABILITY_NIRVANA2_DESC` | Gain +1 [img:int] and +2 [img:shield].<br>If you have 7 or more [img:shield], this spell costs 1 mana less. | [img:int]+1、[img:shield]+2。<br>如果你的[img:shield]不少于7，那么这个法术魔能耗费-1。 | [img:int]+1、 [img:shield]+2。<br>如果你的 [img:shield]不少于7，那么这个法术魔能耗费-1。 |
| `ABILITY_NIRVANA_DESC` | Gain +1 [img:int] and +1 [img:shield].<br>If you have 7 or more [img:shield], this spell costs 1 mana less. | [img:int]+1、[img:shield]+1。<br>如果你的[img:shield]不少于7，那么这个法术魔能耗费-1。 | [img:int]+1、 [img:shield]+1。<br>如果你的 [img:shield]不少于7，那么这个法术魔能耗费-1。 |
| `ABILITY_NUDGE2_DESC` | Push a unit back 10 tiles.<br>[s:.7](This spell costs 0 mana the first time it's used each turn.)[/s] | 把1个单位推后10格。<br>[s:.7]（这个法术每个回合第一次使用耗费0魔能）[/s] | 把1个单位推后10格。<br>[s:.7]（这个法术每个回合第一次使用耗费0点魔能）[/s] |
| `ABILITY_NUDGE_DESC` | Push a unit back 1 tile.<br>[s:.7](This spell costs 0 mana the first time it's used each turn.)[/s] | 把1个单位推后1格。<br>[s:.7]（这个法术每个回合第一次使用耗费0魔能）[/s] | 把1个单位推后1格。<br>[s:.7]（这个法术每个回合第一次使用耗费0点魔能）[/s] |
| `ABILITY_OCULARPATDOWN2_DESC` | Inflict Marked 3 and Magic Weakness 3 on a unit. | 对1个单位施加3层【标记】和3层【魔法克制】。 | 对1个单位造成3层【标记】和3层【魔法克制】。 |
| `ABILITY_OCULARPATDOWN_DESC` | Inflict Marked and Magic Weakness 1 on a unit. | 对1个单位施加1层【标记】和1层【魔法克制】。 | 对1个单位造成1层【标记】和1层【魔法克制】。 |
| `ABILITY_ONETWOPUNCH2_DESC` | A melee attack that hits thrice! Each punch inflicts Bruise 1. | 近身攻击，连打三拳！每拳都会施加1层【瘀伤】。 | 近身攻击，连打三拳！每拳都会造成1层【瘀伤】。 |
| `ABILITY_ONETWOPUNCH_DESC` | A melee attack that hits twice. Each punch inflicts Bruise 1. | 近身攻击，连打两拳！每拳都会施加1层【瘀伤】。 | 近身攻击，连打两拳！每拳都会造成1层【瘀伤】。 |
| `ABILITY_PATHOFTHEFIGHTER_DESC` | Your [img:int] becomes 0 until the end of the battle, then this spell becomes a random Fighter spell permanently. | 战斗结束前，你的[img:int]变为0；随后这个法术会随机变成战士的法术，永久改变。 | 战斗结束前，你的 [img:int]变为0，然后这个法术随机变成战士的法术，永久改变。 |
| `ABILITY_PATHOFTHEJESTER2_DESC` | Gain 10 random stat ups, then transform this spell into a random upgraded class spell permanently. | 属性随机提升10次，然后这个法术随机变成某个职业的强化版本法术，永久改变。 | 属性随机提升10次，每次有1项+1，然后这个法术随机变成某个职业的强化版本法术，永久改变。 |
| `ABILITY_PATHOFTHEJESTER_DESC` | Gain 10 random stat ups and 5 random stat downs, then transform this spell into a random class spell permanently. | 属性随机提升10次，随机降低5次，然后这个法术随机变成某个职业的法术，永久改变。 | 属性随机提升10次，每次有1项+1，随机降低5次，每次有1项-1，然后这个法术随机变成某个职业的法术，永久改变。 |
| `ABILITY_PATHOFTHENECROMANCER2_DESC` | Transform this spell into a random Necromancer spell permanently. | 把这个法术随机变成死灵法师的一个法术，永久改变。 | 把这个法术随机变成死灵法师某个法术的强化版本，永久改变。 |
| `ABILITY_PAWBREAKER2_DESC` | A huge punch that inflicts Bruise and Stun, and breaks your paw... (You get -1 [img:str] permanently.) | 一记巨拳，施加【瘀伤】和【眩晕】。会把你的爪子打坏……（你[img:str]永久-1。） | 一记巨拳，造成【瘀伤】和【眩晕】。会把你的爪子打坏……（你 [img:str]永久-1。） |
| `ABILITY_PAWBREAKER_DESC` | A huge punch that breaks your paw... (You get -1 [img:str] permanently.) | 一记巨拳。会把你的爪子打坏……（你[img:str]永久-1。） | 一记巨拳。会把你的爪子打坏……（你 [img:str]永久-1。） |
| `ABILITY_PERFECTFORM2_DESC` | Gain +1 [img:shield] and heal 1 HP for each empty armor slot you have, then switch stances. | 每有1个防具栏位空着，就[img:shield]+1，同时恢复1点生命，然后切换架势。 | 每有1个防具栏位空着，就 [img:shield]+1，同时恢复1点生命，然后切换架势。 |
| `ABILITY_PERFECTFORM_DESC` | Gain +1 [img:shield] for each empty armor slot you have, then switch stances. | 每有1个防具栏位空着，就[img:shield]+1，然后切换架势。 | 每有1个防具栏位空着，就 [img:shield]+1，然后切换架势。 |
| `ABILITY_PHEROMONES2_DESC` | Inflict Charm on a unit. It takes an extra turn immediately. | 对1个单位施加【洗脑】。它会立刻获得1个额外回合。 | 对1个单位造成【洗脑】。它会立刻获得1个额外回合。 |
| `ABILITY_PHEROMONES_DESC` | Inflict Charm on a unit. If it's an enemy, it takes an extra turn immediately. | 对1个单位施加【洗脑】。它如果是敌人，那么立刻获得1个额外回合。 | 对1个单位造成【洗脑】。它如果是敌人，那么立刻获得1个额外回合。 |
| `ABILITY_PIERCESHOT2_DESC` | Throw an infinite range nail that passes through units and ignores shield. | 扔出1根钉子，射程无限，可以穿透单位，而且无视护盾。 | 扔出1根钉子，范围无限，可以穿透单位，而且无视护盾。 |
| `ABILITY_PLANTFEET2_DESC` | Gain +6 [img:shield] and -1 [img:spd].<br>If you are at 0 [img:spd], instead cleanse all of your debuffs and gain All Stats Up.<br>[s:.7](Castable once per turn.)[/s] | [img:shield]+6、[img:spd]-1。<br>如果你[img:spd]是0，那么改为清除你所有减益，同时所有属性提升。<br>[s:.7]（每个回合可以施放1次）[/s] | [img:shield]+6、[img:spd]-1。<br>如果你 [img:spd]是0，那么改为清除你所有减益，同时所有属性提升。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_PLANTFEET_DESC` | Gain +5 [img:shield] and -1 [img:spd]. <br>If you are at 0 [img:spd], instead cleanse all of your debuffs.<br>[s:.7](Castable once per turn.)[/s] | [img:shield]+5、[img:spd]-1。<br>如果你[img:spd]是0，那么改为清除你所有减益。<br>[s:.7]（每个回合可以施放1次）[/s] | [img:shield]+5、 [img:spd]-1。<br>如果你 [img:spd]是0，那么改为清除你所有减益。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_POCKETSAND2_DESC` | Inflict Blind 2 on all units in a larger cone. | 对更大1片扇形区域的所有单位施加2层【瞎眼】。 | 对更大1片扇形区域的所有单位造成2层【瞎眼】。 |
| `ABILITY_POCKETSAND_DESC` | Inflict Blind on all units in a small cone. | 对1小片扇形区域的所有单位施加【瞎眼】。 | 对1小片扇形区域的所有单位造成【瞎眼】。 |
| `ABILITY_POGO2_DESC` | Jump to a tile. Bounce off any unit you land on, damaging and Bruising that unit. | 跳到其他方格。如果落点有单位，那么被它弹开，但对它造成伤害，同时施加【瘀伤】。 | 跳到其他方格。如果落点有单位，那么被它弹开，但对它造成伤害，同时造成【瘀伤】。 |
| `ABILITY_POISONDIP2_DESC` | Spend all your mana. For every 3 mana spent, your basic attack inflicts +1 Poison.<br>[s:.7](Castable once per battle.)[/s] | 消耗你的所有魔能。每消耗3点魔能，你的普通攻击就额外施加1层【中毒】。<br>[s:.7]（每场战斗可以施放1次。）[/s] | 消耗你的所有魔能。每消耗3点魔能，你的普通攻击就额外造成1层【中毒】。<br>[s:.7]（每场战斗可以施放1次。）[/s] |
| `ABILITY_POISONDIP_DESC` | Spend all your mana. For every 5 mana spent, your basic attack inflicts +1 Poison.<br>[s:.7](Castable once per battle.)[/s] | 消耗你的所有魔能。每消耗5点魔能，你的普通攻击就额外施加1层【中毒】。<br>[s:.7]（每场战斗可以施放1次。）[/s] | 消耗你的所有魔能。每消耗5点魔能，你的普通攻击就额外造成1层【中毒】。<br>[s:.7]（每场战斗可以施放1次。）[/s] |
| `ABILITY_POISONGAS2_DESC` | Inflict Poison 4 on all units adjacent to you (even diagonally). | 对前后左右以及斜向相邻的所有单位施加4层【中毒】。 | 对前后左右以及斜向相邻的所有单位造成4层【中毒】。 |
| `ABILITY_POISONGAS_DESC` | Inflict Poison 2 on all units adjacent to you. | 对前后左右相邻的所有单位施加2层【中毒】。 | 对前后左右相邻的所有单位造成2层【中毒】。 |
| `ABILITY_POISONNAIL2_DESC` | Throw 2 nails that inflict Poison and ignore shield. | 扔出2根钉子，无视护盾，同时施加【中毒】。 | 扔出2根钉子，无视护盾，同时造成【中毒】。 |
| `ABILITY_POISONNAIL_DESC` | Throw a nail that inflicts Poison and ignores shield. | 扔出1根钉子，无视护盾，同时施加【中毒】。 | 扔出1根钉子，无视护盾，同时造成【中毒】。 |
| `ABILITY_PORCUPINE2_DESC` | Gain +2 temporary Brace and +2 temporary Thorns until your next turn. Also reflect the next projectile you're hit by. | 你下个回合之前，临时【招架】和临时【尖刺】分别+2。还会反弹下一次命中你的投射物。 | 你下个回合之前，临时【招架】+2、临时【尖刺】+2。还会反弹下一次命中你的投射物。 |
| `ABILITY_PORCUPINE_DESC` | Gain +2 temporary Brace and +2 temporary Thorns until your next turn. | 你下个回合之前，临时【招架】和临时【尖刺】分别+2。 | 你下个回合之前，临时【招架】+2、临时【尖刺】+2。 |
| `ABILITY_PRAY2_DESC` | Give allies +5 [img:lck] and enemies -5 [img:lck] until the end of their next turns, in an area. | 令1片区域的友方[img:lck]+5、敌人[img:lck]-5，效果持续到他们各自下个回合结束。 | 令1片区域的友方 [img:lck]+5、敌人 [img:lck]-5，效果持续到它们各自下个回合结束。 |
| `ABILITY_PRAY_DESC` | Give a unit +5 [img:lck] until the end of its next turn. | 令另外1个单位[img:lck]+5，效果持续到它下个回合结束。 | 令1个单位 [img:lck]+5，效果持续到它下个回合结束。 |
| `ABILITY_PROLIFERATE2_DESC` | Double a unit's Poison, Bleed, and Burn.<br>[s:.7](This spell costs 0 mana. Castable once per battle.)[/s] | 令1个单位【中毒】、【出血】、【灼烧】的层数增加1倍。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次）[/s] | 令1个单位【中毒】、【出血】、【灼烧】的层数增加1倍。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次）[/s] |
| `ABILITY_PROLIFERATE_NAME` | Proliferate | 倍增 | 增殖 |
| `ABILITY_PROPELL2_DESC` | Dash forward one tile and attack, twice! | 向前突进1格，然后攻击。两次！ | 向前突进1格，然后攻击。然后再来一次！ |
| `ABILITY_PROTECTION2_DESC` | Give familiars in a large area +1 [img:divineshield]. | 令1大片区域的跟班[img:divineshield]+1。 | 令1大片区域的跟班 [img:divineshield]+1。 |
| `ABILITY_PROTECTION_DESC` | Give a familiar +1 [img:divineshield]. | 令1个跟班[img:divineshield]+1。 | 令1个跟班 [img:divineshield]+1。 |
| `ABILITY_PSYCHICCHOKE2_DESC` | Deal damage to and inflict Bruise on a unit within your line of sight. This damage counts as physical damage and scales with [img:str]. | 对你视线内的1个单位造成伤害和【瘀伤】。这次伤害视为物理伤害，而且数值随[img:str]增加。 | 对你视线内的1个单位造成伤害和【瘀伤】。这次伤害视为物理伤害，而且数值随 [img:str]增加。 |
| `ABILITY_PUMMEL2_DESC` | A melee attack that does 4 more damage each time you use it on the same turn. This attack inflicts all status effects your basic attack does.<br>[s:.7](This spell costs less.)[/s] | 近身攻击，同一回合每用一次，这个能力伤害就多4点。你普通攻击能施加的状态效果，这个攻击都会施加。<br>[s:.7]（这个法术耗费减少）[/s] | 近身攻击，同一回合每用一次，这个攻击伤害就多4点。你普通攻击能施加的状态效果，这个攻击都会施加。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_PURGE2_DESC` | Puke on a tile in range. You get -1 [img:con] and +2 [img:spd]. | 朝范围内的1个方格呕吐。你[img:con]-1、[img:spd]+2。 | 朝范围内的1个方格呕吐。你 [img:con]-1、[img:spd]+2。 |
| `ABILITY_PURGE_DESC` | Puke on the tile in front of you. You get -1 [img:con] and +2 [img:spd]. | 朝你眼前的方格呕吐。你[img:con]-1、[img:spd]+2。 | 朝你眼前的方格呕吐。你 [img:con]-1、[img:spd]+2。 |
| `ABILITY_PURGE_NAME` | Purge | 催吐 | 驱散 |
| `ABILITY_PUSHTHROUGH2_DESC` | Trample over 4 tiles in a straight line destroying any inanimate objects and inflicting Bruise 1 on units you trample. | 沿直线横冲直撞4格，摧毁路上所有无生命的物体，同时对你撞到的单位施加1层【瘀伤】。 | 沿直线横冲直撞4格，摧毁路上所有无生命的物体，同时对你撞到的单位造成1层【瘀伤】。 |
| `ABILITY_RALLYCHARGE2_DESC` | Dash forward, heal a unit and give it 3 random stat ups. | 向前突进，治疗1个单位，同时令它的属性随机提升3次。 | 向前突进，治疗1个单位，同时令它的属性随机提升3次，每次有1项+1。 |
| `ABILITY_RANDOMIZE_DESC` | Spawn a random tile in range 5. | 在场上任一位置随机生成1种方格。 | 在方圆5格之内随机生成1种方格。 |
| `ABILITY_REBIRTH_DESC` | Teleport into a body, destroying it to heal 4 HP, gain +1 [img:int] and +1 [img:con]. | 传送到1具尸体所在的方格，把它摧毁，恢复4点生命，同时[img:int]+1、[img:con]+1。 | 传送到1具尸体所在的方格，把它摧毁，恢复4点生命，同时 [img:int]+1、[img:con]+1。 |
| `ABILITY_REDUCE2_DESC` | Gain +20% dodge chance, +4 [img:spd], and -2 Damage.<br>[s:.7](This spell costs 0 mana. Castable once per battle.)[/s] | 闪避几率+20%，[img:spd]+4，伤害-2。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次）[/s] | 闪避几率+20%，[img:spd]+4，伤害-2。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次）[/s] |
| `ABILITY_REFLUX2_DESC` | Take 2 damage and gain Burn 2, then fire a projectile that spawns a lava tile at long range. | 受到2点伤害，同时获得2层【灼烧】，然后射出1发投射物，在距离远的地方生成1个熔岩方格。 | 受到2点伤害，同时获得2层【灼烧】，然后射出1发投射物，在距离远的地方生成1个岩浆方格。 |
| `ABILITY_REFLUX_DESC` | Take 2 damage and gain Burn 2, then fire a projectile that spawns a lava tile at short range. | 受到2点伤害，同时获得2层【灼烧】，然后射出1发投射物，在距离较近的地方生成1个熔岩方格。 | 受到2点伤害，同时获得2层【灼烧】，然后射出1发投射物，在距离较近的地方生成1个岩浆方格。 |
| `ABILITY_REHOOK2_DESC` | Refresh your weapon and movement action. | 令你的武器能力和移动行动刷新。 | 令你的武器行动和移动行动刷新。 |
| `ABILITY_REPAIRARMOR2_DESC` | Lose all [img:shield], then give [img:shield] equal to your equipment's starting [img:shield] to yourself or another ally. | 失去所有[img:shield]，然后你的装备有多少初始[img:shield]，就令自己或1个友方获得多少[img:shield]。 | 失去所有 [img:shield]，然后你的装备有多少初始 [img:shield]，就令自己或1个友方获得多少 [img:shield]。 |
| `ABILITY_REPAIRARMOR_DESC` | Lose all [img:shield], then gain [img:shield] equal to your equipment's starting [img:shield]. | 失去所有[img:shield]，然后你的装备有多少初始[img:shield]，就获得多少[img:shield]。 | 失去所有 [img:shield]，然后你的装备有多少初始 [img:shield]，就获得多少 [img:shield]。 |
| `ABILITY_REPLICATE2_DESC` | The next spell you or another unit casts is cast twice. | 你或另外1个单位下一次施放法术会施放两次。 | 你或另外1个单位下一次施放法术会施放2次。 |
| `ABILITY_REPLICATE_DESC` | The next spell you cast is cast twice. | 你下一次施放法术会施放两次。 | 你下一次施放法术会施放2次。 |
| `ABILITY_RESET2_DESC` | Revive all bodies, fully heal all units, and clear all status effects.<br>Castable while you're downed. It costs 0 mana if you're downed.<br>[s:.7](This spell can be cast only once per battle.)[/s] | 复活所有尸体，令所有单位生命回满，同时清除所有状态效果。<br>你在倒地期间也能施放。如果你倒地了，那么这个法术耗费0魔能。<br>[s:.7]（一场战斗只能施放一次。）[/s] | 复活所有尸体，令所有单位生命回满，同时清除所有状态效果。<br>你在倒地期间也能施放。如果你倒地了，那么这个法术耗费0点魔能。<br>[s:.7]（一场战斗只能施放一次。）[/s] |
| `ABILITY_REVERBERATE2_DESC` | Gain +8 [img:shield] and knock back adjacent units two tiles. This spell costs 3 mana less and grants 1 extra [img:shield] for each action you've taken this turn.<br>[s:.7](Castable once per turn.)[/s] | [img:shield]+8，同时把前后左右相邻的单位击退2格。自身这个回合每行动过1次，这个法术魔能耗费就减少3点，同时[img:shield]+1。<br>[s:.7]（每个回合可以施放1次）[/s] | [img:shield]+8，同时把前后左右相邻的单位击退2格。自身这个回合每行动过1次，这个法术魔能耗费就减少3点，同时 [img:shield]+1。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_REVIVE2_DESC` | Revive a body to 100% HP and cure one of its injuries. If it was an enemy, it gets charmed. | 令1具尸体以100%的生命复活，而且治好它1层伤残。它如果是敌人，会被【洗脑】。 | 令1具尸体以100%的生命复活，而且治好它1处伤残。它如果是敌人，会被【洗脑】。 |
| `ABILITY_REVIVE_DESC` | Revive a body to 50% HP and cure one of its injuries. | 令1具尸体以50%的生命复活，而且治好它1层伤残。 | 令1具尸体以50%的生命复活，而且治好它1处伤残。 |
| `ABILITY_ROCKTOSS2_DESC` | Throw a rock with a 33% chance to Stun. | 扔出1块石头，有33%的几率施加【眩晕】。 | 扔出1块石头，有33%的几率造成【眩晕】。 |
| `ABILITY_ROCKTOSS_DESC` | Throw a rock with a 10% chance to Stun. | 扔出1块石头，有10%的几率施加【眩晕】。 | 扔出1块石头，有10%的几率造成【眩晕】。 |
| `ABILITY_RUSSIANSHORTHAIRROULETTE_NAME` | Russian Shorthair Roulette | 俄罗斯短尾轮盘 | 俄罗斯短毛轮盘 |
| `ABILITY_SAFETYDANCE2_DESC` | Give all allies +2 [img:shield]. | 令所有友方[img:shield]+2。 | 令所有友方 [img:shield]+2。 |
| `ABILITY_SAFETYDANCE_DESC` | Give all allies +1 [img:shield]. | 令所有友方[img:shield]+1。 | 令所有友方 [img:shield]+1。 |
| `ABILITY_SANDSTORM2_DESC` | Start a sandstorm.<br>(Sandstorm deals 1 damage to all units at the end of round.)<br>If a sandstorm was already active, increase its damage by 1.<br>[s:.7](This spell costs 0 mana the first time you cast it each turn.)[/s] | 扬起沙暴。<br>（沙暴在一轮结束时对所有单位造成1点伤害。）<br>如果场上已有沙暴，那么改为令它伤害+1。<br>[s:.7]（这个法术每个回合第一次施放时，耗费0魔能）[/s] | 扬起沙尘暴。<br>（沙尘暴在一轮结束时对所有单位造成1点伤害。）<br>如果场上已有沙尘暴，那么改为令它伤害+1。<br>[s:.7]（这个法术每个回合第一次施放时，耗费0点魔能）[/s] |
| `ABILITY_SCARE2_DESC` | Teleport in front of an enemy then inflict Knockback 4 and Fear on each adjacent unit. | 传送到1个敌人正前方，然后把前后左右相邻的所有单位击退4格，同时施加【害怕】。 | 传送到1个敌人正前方，然后把前后左右相邻的所有单位击退4格，同时造成【害怕】。 |
| `ABILITY_SCOUTME2_DESC` | Until next turn, allied cats gain a bonus ability that can let you shoot a tile of their choice.<br>[s:.7](Castable once per turn. This spell costs 0 mana.)[/s] | 你下个回合之前，友方猫咪获得1个奖励能力，令你可以向它们选择的方格射箭。<br>[s:.7]（每个回合可以施放1次。这个法术耗费0魔能。）[/s] | 你下个回合之前，友方猫咪获得1个奖励能力，令你可以向它们选择的方格射箭。<br>[s:.7]（每个回合可以施放1次。这个法术耗费0点魔能。）[/s] |
| `ABILITY_SEANCE2_DESC` | Spawn a ghost Familiar that fades after its second turn.<br>[s:.7]Castable while you're downed. If you do, spawn a shadow copy of yourself instead.[/s] | 生成1个鬼魂跟班，会在它的第二个回合后消失。<br>[s:.7]你倒地期间也能施放。如果倒地期间施放，改为生成你的1个影子分身。[/s] | 生成1个鬼魂跟班，会在它的第二个回合后消失。<br>[s:.7]你在倒地期间也能施放。如果倒地期间施放，改为生成你的1个影子分身。[/s] |
| `ABILITY_SEANCE_DESC` | Spawn a ghost Familiar that fades after its first turn.<br>[s:.7]Castable while you're downed. If you do, spawn a shadow copy of yourself instead.[/s] | 生成1个鬼魂跟班，会在它的第一个回合后消失。<br>[s:.7]你倒地期间也能施放。如果倒地期间施放，改为生成你的1个影子分身。[/s] | 生成1个鬼魂跟班，会在它的第一个回合后消失。<br>[s:.7]你在倒地期间也能施放。如果倒地期间施放，改为生成你的1个影子分身。[/s] |
| `ABILITY_SECONDWIND2_DESC` | Refresh your basic attack, movement, weapon, and trinket action.<br>[s:.7](This spell costs 0 mana. Castable once per battle.)[/s] | 刷新自己的普通攻击、移动、武器和小玩意儿行动。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次）[/s] | 刷新自己的普通攻击、移动、武器和小玩意儿行动。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次）[/s] |
| `ABILITY_SEVERARTERY2_DESC` | A weak melee attack. If this crits inflict Bleed 5 and you gain All Stats Up. | 近身攻击，威力较小。如果暴击，那么施加5层【出血】，同时所有属性提升。 | 近身攻击，威力较小。如果暴击，那么造成5层【出血】，同时所有属性提升。 |
| `ABILITY_SEVERARTERY_DESC` | A weak melee attack. If this crits, inflict Bleed 5. | 近身攻击，威力较小。如果暴击，那么施加5层【出血】。 | 近身攻击，威力较小。如果暴击，那么造成5层【出血】。 |
| `ABILITY_SHARDS2_DESC` | Shoot a projectile that spawns glass in an area and inflicts Bleed 2. | 射出1发投射物，会在1片区域生成玻璃，同时施加2层【出血】。 | 射出1发投射物，会在1片区域生成玻璃，同时造成2层【出血】。 |
| `ABILITY_SHARPENCLAWS2_DESC` | Gain +1 [img:str].<br>Bonus Passive: Your basic attack inflicts Bleed. | [img:str]+1。<br>奖励被动：你的普通攻击会施加【出血】。 | [img:str]+1。<br>奖励被动：你的普通攻击会造成【出血】。 |
| `ABILITY_SHARPNAIL2_DESC` | Throw 2 nails that inflict Bleed and ignore shield. | 扔出2根钉子，无视护盾，同时施加【出血】。 | 扔出2根钉子，无视护盾，同时造成【出血】。 |
| `ABILITY_SHARPNAIL_DESC` | Throw a nail that inflicts Bleed and ignores shield. | 扔出1根钉子，无视护盾，同时施加【出血】。 | 扔出1根钉子，无视护盾，同时造成【出血】。 |
| `ABILITY_SHATTER2_DESC` | A spell that instantly kills frozen units in an area. If used on a boss, it instead removes Frozen to deal 15 damage and inflict Slow 2. | 法术，瞬间击杀1片区域内【冻住】的单位。如果命中头目，那么改为移除【冻住】，造成15点伤害，同时施加2层【迟缓】。 | 法术，瞬间击杀1片区域内【冻住】的单位。如果命中头目，那么改为移除【冻住】，造成15点伤害，同时造成2层【迟缓】。 |
| `ABILITY_SHATTER_DESC` | A melee attack that instantly kills frozen units. If used on a boss, it instead removes Frozen to deal 15 damage and inflict Slow 2. | 近身攻击，瞬间击杀【冻住】的单位。如果单位是头目，那么改为移除【冻住】，造成15点伤害，施加2层【迟缓】。 | 近身攻击，瞬间击杀【冻住】的单位。如果单位是头目，那么改为移除【冻住】，造成15点伤害，造成2层【迟缓】。 |
| `ABILITY_SHEDSCRAP2_DESC` | Lose 1 [img:shield]. Spawn a junk pile in range 2. | 失去1点[img:shield]。在方圆2格之内生成1堆废品。 | 失去1点 [img:shield]。在方圆2格之内生成1堆废品。 |
| `ABILITY_SHEDSCRAP_DESC` | Lose 1 [img:shield]. Spawn a junk pile. | 失去1点[img:shield]。生成1堆废品。 | 失去1点 [img:shield]。生成1堆废品。 |
| `ABILITY_SHIFT_DESC` | Swap positions with an adjacent unit.<br>[s:.7](Castable once per turn.)[/s] | 跟前后左右相邻的1个单位交换位置。[s:.7]（每个回合可以施放1次）[/s] | 跟前后左右相邻的1个单位交换位置。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_SHOCKTHERAPY2_DESC` | Deal 1 electric damage to yourself or a unit in range 5. Cleanse debuffs from that unit, give it a random stat up, and a 25% chance to be Stunned. | 对自己或方圆5格之内的1个单位造成1点电系伤害。清除它的减益，令它的属性随机提升1次，同时有25%的几率令它【眩晕】。 | 对自己或方圆5格之内的1个单位造成1点电系伤害。清除它的减益，令它随机1项属性+1，同时有25%的几率令它【眩晕】。 |
| `ABILITY_SHOCKTHERAPY_DESC` | Deal 1 electric damage to yourself or an adjacent unit. Cleanse debuffs from that unit, give it a random stat up, and a 25% chance to be Stunned. | 对自己或前后左右相邻的1个单位造成1点电系伤害。清除这个单位的减益，令它的属性随机提升1次，同时有25%的几率令它【眩晕】。 | 对自己或前后左右相邻的1个单位造成1点电系伤害。清除这个单位的减益，令它随机1项属性+1，同时有25%的几率令它【眩晕】。 |
| `ABILITY_SHRED2_DESC` | Attack five times with damage that scales with [img:str]. These attacks inflict all status effects your basic attack does. | 攻击5次，伤害随[img:str]提高。你普通攻击能施加的所有状态效果，这几次攻击都会施加。 | 攻击5次，伤害随 [img:str]提高。你普通攻击能施加的所有状态效果，这几次攻击也会施加。 |
| `ABILITY_SHRIEK2_DESC` | Inflict Fear 1, Confusion 2, Madness 2 and drain 2 HP from units within a cone. | 对1片扇形区域的单位施加1层【害怕】、2层【混乱】、2层【癫狂】，同时吸取它们2点生命。 | 对1片扇形区域的单位造成1层【害怕】、2层【混乱】、2层【癫狂】，同时吸取它们2点生命。 |
| `ABILITY_SHRIEK_DESC` | Inflict Fear 1, Confusion 2, and Madness 2 on units within a cone. | 对1片扇形区域的单位施加1层【害怕】、2层【混乱】、2层【癫狂】。 | 对1片扇形区域的单位造成1层【害怕】、2层【混乱】、2层【癫狂】。 |
| `ABILITY_SHRUGITOFF2_DESC` | Heal yourself HP equal to half your [img:str], rounded up.<br>[s:.7](This spell costs less.)[/s] | 恢复生命，恢复数值等于自身[img:str]的一半（向上取整）。<br>[s:.7]（这个法术耗费减少）[/s] | 恢复生命，恢复数值等于自身 [img:str]的一半（向上取整）。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_SHRUGITOFF_DESC` | Heal yourself HP equal to half your [img:str], rounded up. | 恢复生命，恢复数值等于自身[img:str]的一半（向上取整）。 | 恢复生命，恢复数值等于自身 [img:str]的一半（向上取整）。 |
| `ABILITY_SIDESLASH2_DESC` | An attack that hits a half circle around you and inflicts Bruise. | 攻击你周围的半圆区域，同时施加【瘀伤】。 | 攻击你周围的半圆区域，同时造成【瘀伤】。 |
| `ABILITY_SIDESTEP2_DESC` | Move one tile and gain +1 [img:shield].<br>This spell costs 0 mana the first time you cast it each turn. | 移动1格，同时[img:shield]+1。<br>这个法术每个回合第一次施放时，魔能耗费为0。 | 移动1格，同时 [img:shield]+1。<br>这个法术每个回合第一次施放时，魔能耗费为0。 |
| `ABILITY_SIDESTEP_DESC` | Move one tile and gain +1 [img:shield]. | 移动1格，同时[img:shield]+1。 | 移动1格，同时 [img:shield]+1。 |
| `ABILITY_SKULLBASH2_DESC` | A range 4 dash attack that inflicts Stun and knockback. Has a 50% chance to stun yourself. | 突进攻击，距离为4。施加【眩晕】，击退，有50%的几率令自己【眩晕】。 | 突进攻击，距离为4。造成【眩晕】，击退，有50%的几率令自己【眩晕】。 |
| `ABILITY_SKULLBASH_DESC` | A range 1 dash attack that inflicts Stun and knockback. Also stuns yourself. | 突进攻击，距离为1。施加【眩晕】，击退，也会令自己【眩晕】。 | 突进攻击，距离为1。造成【眩晕】，击退，也会令自己【眩晕】。 |
| `ABILITY_SLEEPERHOLD2_DESC` | Inflict Sleep and Bruise on an adjacent unit. | 对前后左右相邻的1个单位施加【睡着】和【瘀伤】。 | 对前后左右相邻的1个单位造成【睡着】和【瘀伤】。 |
| `ABILITY_SLEEPERHOLD_DESC` | Inflict Sleep on an adjacent unit. | 对前后左右相邻的1个单位施加【睡着】。 | 对前后左右相邻的1个单位造成【睡着】。 |
| `ABILITY_SLEEPPOWDER_DESC` | Inflict Sleep on a unit. | 对1个单位施加【睡着】。 | 对1个单位造成【睡着】。 |
| `ABILITY_SLOPTHEPIGS2_DESC` | Each familiar in an area gains All Stats Up and heals 4 HP. Other units in the area gain +1 [img:con] and heal 2 HP.<br>[s:.7](This spell costs less.)[/s] | 1片区域的每个跟班所有属性提升、恢复4点生命。这片区域的其他单位[img:con]+1、恢复2点生命。<br>[s:.7]（这个法术耗费减少）[/s] | 1片区域的每个跟班所有属性提升、恢复4点生命。这片区域的其他单位 [img:con]+1、恢复2点生命。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_SLOPTHEPIGS_DESC` | Each familiar in an area gains All Stats Up and heals 4 HP. Other units in the area gain +1 [img:con] and heal 2 HP. | 1片区域的每个跟班所有属性提升、恢复4点生命。这片区域的其他单位[img:con]+1、恢复2点生命。 | 1片区域的每个跟班所有属性提升、恢复4点生命。这片区域的其他单位 [img:con]+1、恢复2点生命。 |
| `ABILITY_SMACK_DESC` | A weak melee attack. | 较弱的近身攻击。 | 近身攻击，威力较小。 |
| `ABILITY_SMOLDER2_DESC` | Inflict Burn 1 and +1 [img:spd] to any unit.<br>[s:.7](This spell costs less.)[/s] | 对场上任意1个单位施加1层【灼烧】，同时令它[img:spd]+1。<br>[s:.7]（这个法术耗费减少）[/s] | 对场上任意1个单位造成1层【灼烧】，同时令它 [img:spd]+1。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_SMOLDER_DESC` | Inflict Burn 1 and +1 [img:spd] to a unit in range. | 对范围内1个单位施加1层【灼烧】，同时令它[img:spd]+1。 | 对范围内1个单位造成1层【灼烧】，同时令它 [img:spd]+1。 |
| `ABILITY_SNACK2_DESC` | Heal yourself or another unit 1 HP. 50% chance to also give +1 [img:con]. | 令自己或另外1个单位恢复1点生命。有50%的几率令这个单位[img:con]+1。 | 令自己或另外1个单位恢复1点生命。有50%的几率令这个单位 [img:con]+1。 |
| `ABILITY_SOOTHINGSHOT2_DESC` | A ranged shot that heals and inflicts Charmed 2.<br>Against allies this cleanses debuffs and inflicts Charmed 1 instead. | 远程射箭，可以治疗，同时施加2层【洗脑】。<br>如果目标是友方，那么改为清除减益，同时施加1层【洗脑】。 | 远程射箭，可以治疗，同时造成2层【洗脑】。<br>如果目标是友方，那么改为清除减益，同时造成1层【洗脑】。 |
| `ABILITY_SOOTHINGSHOT_DESC` | A ranged shot that heals and inflicts Charmed 1. | 远程射箭，可以治疗，同时施加1层【洗脑】。 | 远程射箭，可以治疗，同时造成1层【洗脑】。 |
| `ABILITY_SOULLINK2_DESC` | Inflict Soul Link on units in a large area. | 对更大1片区域的单位施加【灵魂链接】。 | 对更大1片区域的单位造成【灵魂链接】。 |
| `ABILITY_SOULLINK_DESC` | Inflict Soul Link on units in an area. | 对1片区域的单位施加【灵魂链接】。 | 对1片区域的单位造成【灵魂链接】。 |
| `ABILITY_SOULTRANSFER2_DESC` | Give a unit +1 [img:con] and heal it 4 HP. You gain -1 [img:con] and lose 4 health.<br>This spell can revive units. If the unit revived was an enemy it gets charmed for the battle. | 令1个单位[img:con]+1、恢复4点生命。你[img:con]-1、失去4点生命。<br>这个法术可以复活单位。如果复活的是敌人，那么它本场战斗期间会被【洗脑】。 | 令1个单位 [img:con]+1、恢复4点生命。你 [img:con]-1、失去4点生命。<br>这个法术可以复活单位。如果复活的是敌人，那么它本场战斗期间会被【洗脑】。 |
| `ABILITY_SOULTRANSFER_DESC` | Give a unit +1 [img:con] and heal it 4 HP. You gain -1 [img:con] and lose 4 health. | 令1个单位[img:con]+1、恢复4点生命。你[img:con]-1、失去4点生命。 | 令1个单位 [img:con]+1、恢复4点生命。你 [img:con]-1、失去4点生命。 |
| `ABILITY_SPIDEREGG2_DESC` | Deal 1 damage and inflict Infested 1 on any unit. | 对场上任一单位造成1点伤害、施加1层【滋生】。 | 对场上任一单位造成1点伤害、造成1层【滋生】。 |
| `ABILITY_SPIDEREGG_DESC` | Inflict Infested 1 on a unit in range 3. | 对方圆3格之内的1个单位施加1层【滋生】。 | 对方圆3格之内的1个单位造成1层【滋生】。 |
| `ABILITY_SPLITTHEATOM2_DESC` | Deal 50 damage to and inflict Burn 10 on all enemies. You can pay for this spell over multiple turns.<br>This spell absorbs the mana you spend casting other spells.<br>[s:.7](This spell's mana cost can't be modified.)[/s] | 对所有敌人造成50点伤害，同时施加10层【灼烧】。这个法术的魔能耗费可以分摊到多个回合。<br>这个法术会吸收你其他法术耗费的魔能。<br>[s:.7]（这个法术的魔能耗费不会改变。）[/s] | 对所有敌人造成50点伤害，同时造成10层【灼烧】。这个法术的魔能耗费可以分摊到多个回合。<br>这个法术会吸收你其他法术耗费的魔能。<br>[s:.7]（这个法术的魔能耗费不会被其他效果改变。）[/s] |
| `ABILITY_SPLITTHEATOM_DESC` | Deal 50 damage to and inflict Burn 10 on all enemies. You can pay for this spell over multiple turns.<br>[s:.7](This spell's mana cost can't be modified.)[/s] | 对所有敌人造成50点伤害，同时施加10层【灼烧】。这个法术的魔能耗费可以分摊到多个回合。<br>[s:.7]（这个法术的魔能耗费不会改变。）[/s] | 对所有敌人造成50点伤害，同时造成10层【灼烧】。这个法术的魔能耗费可以分摊到多个回合。<br>[s:.7]（这个法术的魔能耗费不会被其他效果改变。）[/s] |
| `ABILITY_SPOOK_DESC` | Deal damage to any unit. This has a 25% chance to inflict Fear.<br>[s:.7]Castable while downed.[/s] | 对场上任一单位造成伤害，有25%的几率施加【害怕】。<br>[s:.7]倒地期间也能施放。[/s] | 对场上任一单位造成伤害，有25%的几率造成【害怕】。<br>[s:.7]倒地期间也能施放。[/s] |
| `ABILITY_STAKEOUT2_DESC` | End your turn. On your next turn, your ranged abilities deal double damage.<br>[s:.7](Costs 0 mana. Castable only if you haven't taken any other actions this turn other than your movement action.)[/s] | 结束你的回合。你下个回合远程能力的伤害增大1倍。<br>[s:.7]（这个法术耗费0魔能。如果这个回合用过移动之外的其他行动，那么就不能施放。）[/s] | 结束你的回合。你下个回合远程能力的伤害增大1倍。<br>[s:.7]（这个法术耗费0点魔能。如果这个回合用过移动之外的其他行动，那么就不能施放。）[/s] |
| `ABILITY_STALK2_DESC` | Target any enemy. Teleport behind it at the start of your next turn.<br>[s:.7](Castable once per turn. Costs 0 mana.)[/s] | 指定场上任一敌人。你下个回合开始时，传送到它身后。<br>[s:.7]（每个回合可以施放1次。这个法术耗费0魔能。）[/s] | 指定场上任一敌人。你下个回合开始时，传送到它身后。<br>[s:.7]（每个回合可以施放1次。这个法术耗费0点魔能。）[/s] |
| `ABILITY_STASIS2_DESC` | Inflict Freeze 1, Blind 2, and Confusion 2 on a unit within your line of sight. | 对你视线内1个单位施加1层【冻住】、2层【瞎眼】和2层【混乱】。 | 对你视线内1个单位造成1层【冻住】、2层【瞎眼】和2层【混乱】。 |
| `ABILITY_STASIS_DESC` | Inflict Freeze on a unit within your line of sight. | 对你视线内1个单位施加【冻住】。 | 对你视线内1个单位造成【冻住】。 |
| `ABILITY_STEALKIDNEY2_DESC` | A melee attack with increased critical hit chance that inflicts Bleed and Bruise 1. If this crits and your trinket slot is empty, gain a kidney, then inflict Bleed 1. | 近身攻击，暴击几率提高，施加【出血】和1层【瘀伤】。如果暴击，而且你的小玩意儿栏位是空的，那么获得1颗肾，然后施加1层【出血】。 | 近身攻击，暴击几率提高，造成【出血】和1层【瘀伤】。如果暴击，而且你的小玩意儿栏位是空的，那么获得1颗肾，然后造成1层【出血】。 |
| `ABILITY_STEALKIDNEY_DESC` | A melee attack with increased critical hit chance. If this crits and your trinket slot is empty, gain a kidney, then inflict Bleed 1. | 近身攻击，暴击几率提高。如果暴击，而且你的小玩意儿栏位是空的，那么获得1颗肾，然后施加1层【出血】。 | 近身攻击，暴击几率提高。如果暴击，而且你的小玩意儿栏位是空的，那么获得1颗肾，然后造成1层【出血】。 |
| `ABILITY_STEALLUCK2_DESC` | A weak melee attack that inflicts -1 [img:lck] and you gain +1 [img:lck]. | 近身攻击，威力比较弱，令目标[img:lck]-1，你[img:lck]+1。 | 近身攻击，威力比较弱，令目标 [img:lck]-1，你 [img:lck]+1。 |
| `ABILITY_STEALLUCK_DESC` | A weak melee attack. If this crits, inflict -1 [img:lck] and you gain +1 [img:lck]. | 近身攻击，威力比较弱。如果暴击，那么令目标[img:lck]-1，你[img:lck]+1。 | 近身攻击，威力比较弱。如果暴击，那么令目标 [img:lck]-1，你 [img:lck]+1。 |
| `ABILITY_STEELSKIN2_DESC` | Gain +99 Brace until your next turn, then disable this spell until you take a total of 15 damage. | 你下个回合之前，【招架】+99，然后这个法术会被禁用，直到你累计受到15点伤害。 | 【招架】+99（持续到你下个回合开始），然后这个法术会被禁用，直到你累计受到15点伤害。 |
| `ABILITY_STEELSKIN_DESC` | Gain +99 Brace until your next turn, then disable this spell until you take a total of 25 damage. | 你下个回合之前，【招架】+99，然后这个法术会被禁用，直到你累计受到25点伤害。 | 【招架】+99（持续到你下个回合开始），然后这个法术会被禁用，直到你累计受到25点伤害。 |
| `ABILITY_STONEBREATH2_DESC` | Inflict Petrify and Knockback on the first unit in a line.<br>[s:.7](This spell costs less.)[/s] | 对1条直线上的第一个单位施加【石化】，而且击退。<br>[s:.7]（这个法术耗费减少）[/s] | 对1条直线上的第一个单位造成【石化】，而且击退。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_STONEBREATH_DESC` | Inflict Petrify on the first unit in a line. | 对1条直线上的第一个单位施加【石化】。 | 对1条直线上的第一个单位造成【石化】。 |
| `ABILITY_STONEFISTS2_DESC` | Convert your [img:shield] to [img:str] and [img:dex] for the rest of the battle. | 本场战斗期间，你的[img:shield]转化为[img:str]和[img:dex]。 | 本场战斗期间，你的 [img:shield]转化为 [img:str]和 [img:dex]。 |
| `ABILITY_STONEFISTS_DESC` | Gain [img:str] and [img:dex] equal to your [img:shield] until the end of your turn. | 你的回合结束之前，[img:str]和[img:dex]提升，幅度等于自身[img:shield]的数值。 | 你的回合结束之前，[img:str]和 [img:dex]提升，幅度等于自身 [img:shield]的数值。 |
| `ABILITY_STOOPZERK2_DESC` | Your [img:int] becomes 0. You can attack an extra time each turn for the rest of the battle.<br>This ability becomes MORE ANGRIER!!!+ | 你的[img:int]变成0。本场战斗期间，你每个回合可以额外攻击1次。<br>这个法术变成【更更加生气！！！+】。 | 你的 [img:int]变成0。本场战斗期间，你每个回合可以额外攻击1次。<br>这个法术变成【更更加生气！！！+】。 |
| `ABILITY_STOOPZERK_DESC` | Your [img:int] becomes 0. You can attack an extra time each turn for the rest of the battle.<br>This ability becomes MORE ANGRIER!!! | 你的[img:int]变成0。本场战斗期间，你每个回合可以额外攻击1次。<br>这个法术变成【更更加生气！！！】。 | 你的 [img:int]变成0。本场战斗期间，你每个回合可以额外攻击1次。<br>这个法术变成【更更加生气！！！】。 |
| `ABILITY_SUCKERPUNCH2_DESC` | The next time an enemy moves through an adjacent tile, cancel its movement and attack it.<br>Bonus Passive: While it's not your turn, your basic attack inflicts Bruise 2. | 下一次有敌人经过你前后左右相邻的方格时，打断它的移动，同时发动攻击。<br>奖励被动：不是你的回合期间，你的普通攻击会施加2层【瘀伤】。 | 下一次有敌人经过你前后左右相邻的方格时，打断它的移动，同时发动攻击。<br>奖励被动：在你的回合之外，你的普通攻击会造成2层【瘀伤】。 |
| `ABILITY_SUDDENAFFLICTION2_DESC` | Trigger the Poison, Bleed, and Burn effects on a unit. If that unit isn't Poisoned, Bleeding, or Burning, they gain 1 of each. | 触发1个单位的【中毒】、【出血】和【灼烧】效果。如果该单位三种状态都没有，则各获得1层。 | 触发1个单位的【中毒】、【出血】和【灼烧】效果。如果这个单位没有【中毒】、【出血】或【灼烧】，就获得1层。 |
| `ABILITY_SUGGESTION2_DESC` | Cause enemies in a target area within your line of sight to each attack another enemy if they can. | 如果你视线内目标区域的敌人可以攻击另一个敌人，那么就令他们全部进行攻击。 | 如果你视线内目标区域的敌人可以攻击另一个敌人，那么就令它们全部进行攻击。 |
| `ABILITY_SUMMONBEAR2_DESC` | Summon a furious bear!<br>(It has Fury Swipes.) | 召唤1个暴怒的熊！<br>（它会【乱抓】。） | 召唤1个暴怒的熊！<br>（它会【疯狂乱抓】。） |
| `ABILITY_SUMMONSQUIRREL2_DESC` | Summon a squirrel to any tile. | 在场上任意方格召唤1个松鼠。 | 在场上任一方格召唤1个松鼠。 |
| `ABILITY_SUMMONTURTLE2_DESC` | Summon a turtle to any tile in range 6. | 在方圆6格之内任意方格召唤1个乌龟。 | 在方圆6格之内任一方格召唤1个乌龟。 |
| `ABILITY_SUNBURN2_DESC` | Inflict Burn 1 and Blind 1 in an area at infinite range. | 对1片区域施加1层【灼烧】和1层【瞎眼】，范围无限。 | 对1片区域造成1层【灼烧】和1层【瞎眼】，范围无限。 |
| `ABILITY_SUNBURN_DESC` | Inflicts Burn 1 and Blind 1 at infinite range. | 施加1层【灼烧】和1层【瞎眼】，范围无限。 | 造成1层【灼烧】和1层【瞎眼】，范围无限。 |
| `ABILITY_SUPLEX2_DESC` | Grab a unit in front of you and slam it into the tile behind you, inflicting Bruise 3 and Immobile. | 抓住前方的1个单位，把它摔到身后的方格，施加【移动受限】和3层【瘀伤】。 | 抓住前方的1个单位，把它摔到身后的方格，造成【移动受限】和3层【瘀伤】。 |
| `ABILITY_SUPPER_DESC` | Heal 15 HP and gain -2 [img:spd].<br>[s:.7](Castable once per battle.)[/s] | 恢复15点生命，同时[img:spd]-2。<br>[s:.7]（每场战斗可以施放1次。）[/s] | 恢复15点生命，同时 [img:spd]-2。<br>[s:.7]（每场战斗可以施放1次。）[/s] |
| `ABILITY_SUPPRESS2_DESC` | Chuck a rock at a unit, inflicting Stun on that unit.<br>[s:.7](This spell costs 0 mana. Castable once per battle.)[/s] | 朝1个单位扔石头，令它【眩晕】。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次）[/s] | 朝1个单位扔石头，令它【眩晕】。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次）[/s] |
| `ABILITY_TAINTEDOFFERING2_DESC` | Jump to any open tile and fall asleep. While asleep, inflict Rot 2 and Poison 2 on units that contact you. | 跳到场上任一空格，然后入睡。【睡着】的时候，接触到你的单位会获得2层【腐烂】和2层【中毒】。 | 跳到场上任一空格，然后入睡。【睡着】的时候，单位接触你时，会获得2层【腐烂】和2层【中毒】。 |
| `ABILITY_TAINTEDOFFERING_DESC` | Jump to any open tile and fall asleep. While asleep, inflict Rot 1 and Poison 1 on units that contact you. | 跳到场上任一空格，然后入睡。【睡着】的时候，接触到你的单位会获得1层【腐烂】和1层【中毒】。 | 跳到场上任一空格，然后入睡。【睡着】的时候，单位接触你时，会获得1层【腐烂】和1层【中毒】。 |
| `ABILITY_TEASE2_DESC` | Inflict Madness 1 on a unit. It immediately attacks a unit if it can. | 对1个单位施加1层【癫狂】。如果它能攻击，那么立刻攻击1个单位。 | 对1个单位造成1层【癫狂】。如果它能攻击，那么立刻攻击1个单位。 |
| `ABILITY_TEASE_DESC` | Inflict Madness 1 on a unit. | 对1个单位施加1层【癫狂】。 | 对1个单位造成1层【癫狂】。 |
| `ABILITY_TESLACOIL2_DESC` | Spawn a tesla coil in range 7 that shoots lightning bolts at random units with a small chance to inflict Stun. | 在7格之内生成一座特斯拉线圈，会随机向单位射出闪电，有较小的几率施加【眩晕】。 | 在7格之内生成一座特斯拉线圈，会随机向单位射出闪电，有较小的几率造成【眩晕】。 |
| `ABILITY_TESLACOIL_DESC` | Spawn a tesla coil that shoots lightning bolts at random units with a small chance to inflict Stun. | 生成一座特斯拉线圈，会随机向单位射出闪电，有较小的几率施加【眩晕】。 | 生成一座特斯拉线圈，会随机向单位射出闪电，有较小的几率造成【眩晕】。 |
| `ABILITY_THIEFSWAP2_DESC` | Swap positions with any unit. Swap back at the end of your turn. If the unit was an enemy, inflict Confusion 1.<br>[s:.7](Castable once per turn.)[/s] | 跟场上任一单位交换位置，在你的回合结束时换回去。如果交换的目标是敌人，那么对它施加1层【混乱】。<br>[s:.7]（每个回合可以施放1次）[/s] | 跟场上任一单位交换位置，在你的回合结束时换回去。如果交换的目标是敌人，那么对它造成1层【混乱】。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `ABILITY_THINKDEEP2_DESC` | Restore all of your mana and fall asleep.<br>[s:.7](Castable once per turn. This spell costs 0 mana.)[/s] | 令你恢复所有魔能，然后入睡。<br>[s:.7]（每个回合可以施放1次。这个法术耗费0魔能。）[/s] | 令你恢复所有魔能，然后入睡。<br>[s:.7]（每个回合可以施放1次。这个法术耗费0点魔能。）[/s] |
| `ABILITY_THINKTOOHARD2_DESC` | Take damage equal to your [img:int], then your [img:int] becomes 0.<br>The next spell you cast this turn is free. | 你有多少[img:int]，就受到多少伤害，然后你的[img:int]变成0。<br>你这个回合下一次施放法术免费。 | 你有多少 [img:int]，就受到多少伤害，然后你的 [img:int]变成0。<br>你这个回合下一次施放法术免费。 |
| `ABILITY_THINKTOOHARD_DESC` | Take damage equal to your [img:int].<br>The next spell you cast this turn is free. | 你有多少[img:int]，就受到多少伤害。<br>你这个回合下一次施放法术免费。 | 你有多少 [img:int]，就受到多少伤害。<br>你这个回合下一次施放法术免费。 |
| `ABILITY_THROWSCRAP2_DESC` | Give +3 [img:shield] to units in an area and spawn scrap pickups on the empty tiles in that area. | 令1片区域之内的单位[img:shield]+3，同时在这片范围的空格生成可以捡起的边角料。 | 令1片区域之内的单位 [img:shield]+3，同时在这片区域的空格生成可以捡起的边角料。 |
| `ABILITY_THROWSCRAP_DESC` | Give +3 [img:shield] to a unit or spawn a scrap pickup on an empty tile. | 令1个单位[img:shield]+3，或者在1个空格生成1份可以捡起的边角料。 | 令1个单位 [img:shield]+3，或者在1个空格生成1份可以捡起的边角料。 |
| `ABILITY_THUNDERBURST2_DESC` | Shoot stronger lightning bolts in eight directions with a 100% chance to Stun. | 向八个方向射出更强的闪电，有100%的几率施加【眩晕】。 | 向八个方向射出更强的闪电，有100%的几率造成【眩晕】。 |
| `ABILITY_THUNDERBURST_DESC` | Shoot lightning bolts in eight directions with a 50% chance to Stun. | 向八个方向射出闪电，有50%的几率施加【眩晕】。 | 向八个方向射出闪电，有50%的几率造成【眩晕】。 |
| `ABILITY_THUNDERPUNCH2_DESC` | A melee attack that inflicts Stun. | 近身攻击，施加【眩晕】。 | 近身攻击，造成【眩晕】。 |
| `ABILITY_THUNDERPUNCH_DESC` | A melee attack that has a 25% chance to inflict Stun. | 近身攻击，有25%的几率施加【眩晕】。 | 近身攻击，有25%的几率造成【眩晕】。 |
| `ABILITY_TOAST2_DESC` | Inflict Burn 1 on a unit in range 5. | 对方圆5格之内的1个单位施加1层【灼烧】。 | 对方圆5格之内的1个单位造成1层【灼烧】。 |
| `ABILITY_TOAST_DESC` | Inflict Burn 1 on an adjacent unit. | 对前后左右相邻的1个单位施加1层【灼烧】。 | 对前后左右相邻的1个单位造成1层【灼烧】。 |
| `ABILITY_TRADELIFE2_DESC` | Swap HP with any ally.<br>[s:.7]Castable while you're downed. If this spell downs you or the ally, neither are injured.[/s] | 与场上任一友方对调生命。<br>[s:.7]你倒地期间也能施放。即使这个法术令你或友方倒地，你们也不会落下伤残。[/s] | 与场上任一友方对调生命。<br>[s:.7]你在倒地期间也能施放。即使这个法术令你或友方倒地，你们也不会落下伤残。[/s] |
| `ABILITY_TRADELIFE_DESC` | Swap HP with an ally in range 3.<br>[s:.7]Castable while you're downed. If this spell downs you or the ally, neither are injured.[/s] | 跟方圆3格之内1个友方对调生命。<br>[s:.7]你倒地期间也能施放。即使这个法术令你或友方倒地，你们也不会落下伤残。[/s] | 跟方圆3格之内1个友方对调生命。<br>[s:.7]你在倒地期间也能施放。即使这个法术令你或友方倒地，你们也不会落下伤残。[/s] |
| `ABILITY_TRAMPLEDASH2_DESC` | Dash forward with Trample, then spawn a rock. Deals more damage and has a 20% chance to inflict Stun. | 向前横冲直撞突进，然后生成1块石头。造成更多伤害，同时有20%的几率施加【眩晕】。 | 向前横冲直撞突进，然后生成1块石头。造成更多伤害，同时有20%的几率造成【眩晕】。 |
| `ABILITY_TRANSCEND2_DESC` | Cleanse your debuffs and gain +1 [img:shield]. At the end of each round, automatically cast this spell for free. | 清除自身减益，同时[img:shield]+1。每轮结束时，这个法术会免费自动施放。 | 清除自身减益，同时 [img:shield]+1。每轮结束时，这个法术会免费自动施放。 |
| `ABILITY_TRANSCEND_DESC` | Cleanse your debuffs and gain +1 [img:shield]. | 清除自身减益，同时[img:shield]+1。 | 清除自身减益，同时 [img:shield]+1。 |
| `ABILITY_TRIATTACK2_DESC` | A Fire / Ice / Electric spell that inflicts Burn 1, Slow 1, and has a 5% chance to inflict Stun in an area. | 火冰电法术，在1片区域施加1层【灼烧】、1层【迟缓】，有5%的几率施加【眩晕】。 | 火冰电法术，在1片区域造成1层【灼烧】、1层【迟缓】，有5%的几率造成【眩晕】。 |
| `ABILITY_TRIATTACK_DESC` | A Fire / Ice / Electric spell that inflicts Burn 1, Slow 1, and has a 5% chance to inflict Stun. | 火冰电法术，施加1层【灼烧】、1层【迟缓】，有5%的几率施加【眩晕】。 | 火冰电法术，造成1层【灼烧】、1层【迟缓】，有5%的几率造成【眩晕】。 |
| `ABILITY_TURNFOE2_DESC` | Force a nearby unit to move away from you. If it was an enemy, inflict Madness 1 and Confusion 1. | 强迫附近1个单位远离你。如果它是敌人，那么施加1层【癫狂】和1层【混乱】。 | 强迫附近1个单位远离你。如果它是敌人，那么造成1层【癫狂】和1层【混乱】。 |
| `ABILITY_UNBRIDLEDHITS2_DESC` | A weak melee attack that hits two extra times for each empty armor slot you have. | 较弱的近身攻击。自身每有1个防具栏位空着，这个攻击就会额外命中2次。 | 近身攻击，威力较小。自身每有1个防具栏位空着，这个攻击就会额外命中2次。 |
| `ABILITY_UNBRIDLEDHITS_DESC` | A weak melee attack that hits an extra time for each empty armor slot you have. | 较弱的近身攻击。自身每有1个防具栏位空着，这个攻击就会额外命中1次。 | 近身攻击，威力较小。自身每有1个防具栏位空着，这个攻击就会额外命中1次。 |
| `ABILITY_UNIMPEDEDLUNGE2_DESC` | Dash forward X spaces, gain +X [img:shield], deal X damage, and deal X knockback.<br>X is equal to twice the number of empty armor slots you have. | 向前突进，[img:shield]增加，造成伤害和击退。<br>突击的距离、[img:shield]的增加、伤害和击退力度都等于自身空防具栏位的数量乘以二。 | 向前突进，[img:shield]增加，造成伤害和击退。<br>突进的距离、[img:shield]的增加、伤害和击退力度都等于自身空防具栏位的数量乘以2。 |
| `ABILITY_UNIMPEDEDLUNGE_DESC` | Dash forward X spaces, gain +X [img:shield], deal X damage, and deal X knockback.<br>X is equal to the number of empty armor slots you have plus one. | 向前突进，[img:shield]增加，造成伤害和击退。<br>突击的距离、[img:shield]的增加、伤害和击退力度都等于自身空防具栏位的数量+1。 | 向前突进，[img:shield]增加，造成伤害和击退。<br>突进的距离、[img:shield]的增加、伤害和击退力度都等于自身空防具栏位的数量+1。 |
| `ABILITY_UNLOCK_MEDIC` | Clerics can now learn "Ethereal" | 牧师可以学“灵体”了！ | 牧师可以学“虚灵”了！ |
| `ABILITY_VACUUM2_DESC` | Teleport all enemies within a large area as close to the center of that area as possible and inflict Confusion on those units. | 把更大1片区域之内的所有敌人尽可能传送到区域中心的附近，同时对它们施加【混乱】。 | 把更大1片区域之内的所有敌人尽可能传送到区域中心的附近，同时对它们造成【混乱】。 |
| `ABILITY_VENOMBARRAGE2_DESC` | Throw 2 nails that inflict Poison 1 and ignore shield at each enemy in your line of sight. | 对你视线内的每个敌人分别扔出2根钉子，这种钉子无视护盾而且施加1层【中毒】。 | 对你视线内的每个敌人分别扔出2根钉子，这种钉子无视护盾而且造成1层【中毒】。 |
| `ABILITY_VENOMBARRAGE_DESC` | Throw a nail that inflicts Poison 1 and ignores shield at each enemy in your line of sight. | 对你视线内的每个敌人分别扔出1根钉子，这种钉子无视护盾而且施加1层【中毒】。 | 对你视线内的每个敌人分别扔出1根钉子，这种钉子无视护盾而且造成1层【中毒】。 |
| `ABILITY_VOLTTACKLE2_DESC` | Teleport to anything that's electrically conductive. Displace units you teleport onto and deal electric damage to them with a 50% chance to inflict Stun. | 传送到场上任一导电的目标上。挤开这个方格上的单位，同时对它造成电系伤害，有50%的几率施加【眩晕】。 | 传送到场上任一导电的目标上。挤开这个方格上的单位，同时对它造成电系伤害，有50%的几率造成【眩晕】。 |
| `ABILITY_WALLOFFIRE2_DESC` | A fire spell that damages, inflicts Burn 3 and spawns fires in a perpendicular line. | 火系法术，造成伤害，施加3层【灼烧】，同时在与施放方向垂直的1条直线上生成火焰。 | 火系法术，造成伤害，造成3层【灼烧】，同时在与施放方向垂直的1条直线上生成火焰。 |
| `ABILITY_WALLOFFIRE_DESC` | A fire spell that inflicts Burn 1 and spawns fires in a perpendicular line. | 火系法术，施加1层【灼烧】，同时在与施放方向垂直的1条直线上生成火焰。 | 火系法术，造成1层【灼烧】，同时在与施放方向垂直的1条直线上生成火焰。 |
| `ABILITY_WATERSPHERE2_DESC` | Create a larger whirlpool that spins units and inflicts Confusion on them. | 制造1个更大的漩涡，导致单位打转，同时施加【混乱】。 | 制造1个更大的漩涡，导致单位打转，同时造成【混乱】。 |
| `ABILITY_WATERSPHERE_DESC` | Create a whirlpool that spins units and inflicts Confusion on them. | 制造1个漩涡，导致单位打转，同时施加【混乱】。 | 制造1个漩涡，导致单位打转，同时造成【混乱】。 |
| `ABILITY_WAYOFTHEHARE2_DESC` | For the rest of the battle, you can move an extra time each turn.<br>[s:.7](This spell costs less.)[/s] | 本场战斗期间，你每个回合获得1次奖励移动。<br>[s:.7]（这个法术耗费减少）[/s] | 本场战斗期间，你每个回合可以额外移动1次。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_WAYOFTHEHARE_DESC` | For the rest of the battle, you can move an extra time each turn. | 本场战斗期间，你每个回合获得1次奖励移动。 | 本场战斗期间，你每个回合可以额外移动1次。 |
| `ABILITY_WAYOFTHEOWL2_DESC` | For the rest of the battle, the first spell you cast each turn is cast twice.<br>[s:.7](This spell costs less.)[/s] | 本场战斗期间，你每个回合第一次施放法术会施放两次。<br>[s:.7]（这个法术耗费减少）[/s] | 本场战斗期间，你每个回合第一次施放法术会施放2次。<br>[s:.7]（这个法术耗费减少）[/s] |
| `ABILITY_WAYOFTHEOWL_DESC` | For the rest of the battle, the first spell you cast each turn is cast twice. | 本场战斗期间，你每个回合第一次施放法术会施放两次。 | 本场战斗期间，你每个回合第一次施放法术会施放2次。 |
| `ABILITY_WEAKENINGNAIL2_DESC` | Throw 2 nails that inflict Weakness and ignore shield. | 扔出2根钉子，无视护盾，同时施加【虚弱】。 | 扔出2根钉子，无视护盾，同时造成【虚弱】。 |
| `ABILITY_WEAKENINGNAIL_DESC` | Throw a nail that inflicts Weakness and ignores shield. | 扔出1根钉子，无视护盾，同时施加【虚弱】。 | 扔出1根钉子，无视护盾，同时造成【虚弱】。 |
| `ABILITY_WEAREONE2_DESC` | Inflict Soul Link on yourself and every enemy. Gain +2 [img:con] and heal 8 HP. | 对你自己和每个敌人施加【灵魂链接】。[img:con]+2，同时恢复8点生命。 | 对你自己和每个敌人造成【灵魂链接】。[img:con]+2，同时恢复8点生命。 |
| `ABILITY_WEAREONE_DESC` | Inflict Soul Link on yourself and every enemy. | 对你自己和每个敌人施加【灵魂链接】。 | 对你自己和每个敌人造成【灵魂链接】。 |
| `ABILITY_WEARETHECHAMPIONS2_DESC` | Each familiar gains All Stats Up 2 and heals to full.<br>[s:.7](This spell costs 0 mana. Castable once per battle.)[/s] | 每个跟班所有属性提升2，同时生命回满。<br>[s:.7]（这个法术耗费0魔能。每场战斗可以施放1次）[/s] | 每个跟班所有属性提升2，同时生命回满。<br>[s:.7]（这个法术耗费0点魔能。每场战斗可以施放1次）[/s] |
| `ABILITY_WEWILLROCKYOU2_DESC` | Inflict Petrify on a familiar and give it +6 [img:shield] and +2 Thorns. | 对1个跟班施加【石化】，同时令它[img:shield]+6、【尖刺】+2。 | 对1个跟班造成【石化】，同时令它 [img:shield]+6、【尖刺】+2。 |
| `ABILITY_WEWILLROCKYOU_DESC` | Inflict Petrify on a familiar and give it +6 [img:shield]. | 对1个跟班施加【石化】，同时令它[img:shield]+6。 | 对1个跟班造成【石化】，同时令它 [img:shield]+6。 |
| `ABILITY_WHISPER2_DESC` | Inflict Fear 1 and Madness 2 on a unit in range 4. | 对方圆4格之内的1个单位施加1层【害怕】和2层【癫狂】。 | 对方圆4格之内的1个单位造成1层【害怕】和2层【癫狂】。 |
| `ABILITY_WHISPER_DESC` | Inflict Fear and Madness on an adjacent unit. | 对前后左右相邻的1个单位施加【害怕】和【癫狂】。 | 对前后左右相邻的1个单位造成【害怕】和【癫狂】。 |
| `ABILITY_WOLFCLAWS2_DESC` | A 2-hit melee attack that inflicts bleed. | 2段近身攻击，会施加【出血】。 | 2段近身攻击，会造成【出血】。 |
| `ABILITY_WOLFPOUNCE2_DESC` | Jump on a unit, damaging, displacing and inflicting Bleed 1 to it. | 扑向1个单位，造成伤害，同时把它挤开，施加1层【出血】。 | 扑向1个单位，造成伤害，同时把它挤开，造成1层【出血】。 |
| `ABILITY_WRATHOFGOD2_DESC` | Deal holy damage and inflict Blind to all enemies. This vaporizes units it kills. | 对你周围的敌人造成神圣伤害，而且令他们【瞎眼】。这个法术击杀的单位会被汽化。 | 对所有敌人造成神圣伤害，而且令它们【瞎眼】。这个法术击杀的单位会被汽化。 |
| `ABILITY_WRATHOFGOD_DESC` | Deal holy damage and inflict Blind to everything except for a safe circle around you. This vaporizes units it kills. | 对全场单位造成神圣伤害，而且令他们【瞎眼】，你周围安全圈内的单位除外。这个法术击杀的单位会汽化。 | 对全场单位造成神圣伤害，而且令它们【瞎眼】，你周围安全圈内的单位除外。这个法术击杀的单位会汽化。 |
| `ABLITY_BRACE2_DESC` | Gain +1 temporary Brace and +1 temporary Thorns until your next turn. | 你下个回合之前，临时【招架】+1，临时【尖刺】+1。 | 你下个回合之前，临时【招架】+1、临时【尖刺】+1。 |
| `ARMOR_BEANPARASITE_DESC` | Confusion 5. | 99层【混乱】。 | 5层【混乱】。 |
| `ARMOR_BEEPIS_DESC` | Your passives are duplicated during battle.<br>Your spells cost +2 mana and can only be used once per turn. | 战斗期间，你的被动会成对出现。<br>你法术的魔能耗费+2，而且每个回合只能用一次。 | 战斗期间，你的被动能力都会复制一份。<br>你法术的魔能耗费+2，而且每个法术每回合只能用1次。 |
| `ARMOR_BIRDPOOPHAT_DESC` | +50% chance for an extra bird to spawn at the start of each battle. | 每场战斗开始时，额外出现1只鸟的几率+50%。 | 每场战斗开始时，额外出现1个鸟的几率+50%。 |
| `ARMOR_BLESSEDHALO_DESC` | 50% chance to gain +1 [img:divineshield] when you take damage. | 你受到伤害时，有50%的几率[img:divineshield]+1。 | 你受到伤害时，有50%的几率 [img:divineshield]+1。 |
| `ARMOR_BONESARMOR_DESC` | Breaks when [img:shield] is depleted.<br>When it breaks, gain +1 [img:dex] and +3 Health Regen for the rest of the battle. | [img:shield]耗尽时会损坏。<br>损坏时，本场战斗期间[img:dex]+1、生命自然恢复+3。 | [img:shield]耗尽时，这个东西会损坏。<br>损坏时，本场战斗期间 [img:dex]+1、生命自然恢复+3。 |
| `ARMOR_BONESHAT_DESC` | Breaks when [img:shield] is depleted.<br>When it breaks, gain +1 [img:int] and +3 Health Regen for the rest of the battle. | [img:shield]耗尽时会损坏。<br>损坏时，本场战斗期间[img:int]+1、生命自然恢复+3。 | [img:shield]耗尽时，这个东西会损坏。<br>损坏时，本场战斗期间 [img:int]+1、生命自然恢复+3。 |
| `ARMOR_BONESMASK_DESC` | Breaks when [img:shield] is depleted.<br>When it breaks, gain +1 [img:str] and +3 Health Regen for the rest of the battle. | [img:shield]耗尽时会损坏。<br>损坏时，本场战斗期间[img:str]+1、生命自然恢复+3。 | [img:shield]耗尽时，这个东西会损坏。<br>损坏时，本场战斗期间 [img:str]+1、生命自然恢复+3。 |
| `ARMOR_BRICKHAT_DESC` | Inflict Bruise 1 on units that contact you. | 单位接触你时会获得1层【瘀伤】。 | 单位接触你时，会获得1层【瘀伤】。 |
| `ARMOR_BRICKMASK_DESC` | Inflict Bruise 1 on units that contact you. | 单位接触你时会获得1层【瘀伤】。 | 单位接触你时，会获得1层【瘀伤】。 |
| `ARMOR_BRICKNECKLACE_DESC` | Inflict Bruise 1 on units that contact you. | 单位接触你时会获得1层【瘀伤】。 | 单位接触你时，会获得1层【瘀伤】。 |
| `ARMOR_CALLUS_DESC` | Permanently gain +2 [img:shield] each time you end a battle with 1 or more [img:shield]. | 每场战斗结束时，如果你的[img:shield]不少于1，那么永久[img:shield]+2。 | 每场战斗结束时，如果你的 [img:shield]不少于1，那么永久 [img:shield]+2。 |
| `ARMOR_CLOWNMAKEUP_DESC` | Triple the effects of your Head armor. | 你头部防护的效果增强2倍。 | 你头部防具的效果增强2倍。 |
| `ARMOR_CONJOINEDAMEOBA_DESC` | Brace 2. +2 Health Regen. Units that contact you are knocked back 2 tiles.<br>20% chance to spawn a Charmed Ameoba at the end of the turn. | 2层【招架】，生命自然恢复+2。单位接触你时会被击退2格。<br>回合结束时，有20%的几率生成1个【洗脑】的变形虫。 | 2层【招架】，生命自然恢复+2。单位接触你时，会被击退2格。<br>回合结束时，有20%的几率生成1个【洗脑】的变形虫。 |
| `ARMOR_CORDYCEPS_DESC` | 30% chance to gain +2 [img:spd] and become AI controlled at the start of your turn. | 你的回合开始时，有30%的几率[img:spd]+2，同时变成AI控制。 | 你的回合开始时，有30%的几率 [img:spd]+2，同时变成AI控制。 |
| `ARMOR_CYBORGARMOR_DESC` | +10% Crit Chance. | 暴击几率+10% | 暴击几率+10%。 |
| `ARMOR_DEATHMASK_DESC` | Get downed at the start of each battle, then revive at the end of the first round with full HP and +2 [img:shield]. | 你会每场战斗开始时倒地，然后在第一轮结束时以满生命复活，同时[img:shield]+2。 | 你会每场战斗开始时倒地，然后在第一轮结束时以满生命复活，同时 [img:shield]+2。 |
| `ARMOR_DINOHAT_DESC` | Allies gain +1 [img:str] at the start of each battle. | 每场战斗开始时，友方[img:str]+1。 | 每场战斗开始时，友方 [img:str]+1。 |
| `ARMOR_DINOMASK_DESC` | Allies gain +1 [img:con] at the start of each battle. | 每场战斗开始时，友方[img:con]+1。 | 每场战斗开始时，友方 [img:con]+1。 |
| `ARMOR_DINONECKLACE_DESC` | Allies gain +1 [img:spd] at the start of each battle. | 每场战斗开始时，友方[img:spd]+1。 | 每场战斗开始时，友方 [img:spd]+1。 |
| `ARMOR_DRYBONEHAT_DESC` | +1 Thorns.<br>Inflict Bruise 1 on units that contact you. | 【尖刺】+1。<br>单位接触你时会获得1层【瘀伤】。 | 【尖刺】+1。<br>单位接触你时，会获得1层【瘀伤】。 |
| `ARMOR_DRYBONEMASK_DESC` | +1 Thorns.<br>Inflict Bruise 1 on units that contact you. | 【尖刺】+1。<br>单位接触你时会获得1层【瘀伤】。 | 【尖刺】+1。<br>单位接触你时，会获得1层【瘀伤】。 |
| `ARMOR_DRYBONENECKLACE_DESC` | +1 Thorns.<br>Inflict Bruise 1 on units that contact you. | 【尖刺】+1。<br>单位接触你时会获得1层【瘀伤】。 | 【尖刺】+1。<br>单位接触你时，会获得1层【瘀伤】。 |
| `ARMOR_ELITEHAT_NAME` | Elite Alloy Hat | 精英合金帽子 | 精英合金头盔 |
| `ARMOR_ELITEMASK_NAME` | Elite Alloy Mask | 精英合金面具 | 精英合金面罩 |
| `ARMOR_ENERGYTRANSMITTER_DESC` | All allies gain +2 [img:spd]. | 所有友方[img:spd]+2。 | 所有友方 [img:spd]+2。 |
| `ARMOR_ETHEREALRINGS_DESC` | Kinetic Spikes 3. Emit 3 Sparkles when you use your basic attack. | 3点【动能尖刺】。你使用普通攻击时会放出3道【闪光】。 | 3点【动能尖刺】。你使用普通攻击时，会放出3道【闪光】。 |
| `ARMOR_FACEGRUB_DESC` | When your [img:shield] is depleted, this transforms into a Maggot familiar. | 你的[img:shield]耗尽时，它会变成1个蛆跟班。 | 你的 [img:shield]耗尽时，它会变成1个蛆跟班。 |
| `ARMOR_FANNYPACK_DESC` | Spawn 1-2 extra pickups at the start of each battle.<br>After you collect your 3rd pickup, you can move an extra time each turn. | 每场战斗开始时，额外生成1-2个可以捡起的物品。<br>你捡起了3个物品之后，每个回合获得1次奖励移动。 | 每场战斗开始时，额外生成1-2个可以捡起的物品。<br>你捡起了3个物品之后，每个回合可以额外移动1次。 |
| `ARMOR_FEEBIS_DESC` | Your spells cost -2 mana and the first one you cast each turn is double cast.<br>Your basic attack is Poke and your movement range is 1. | 你法术的魔能耗费-2，而且你每个回合第一次施放的法术会施放两次。<br>你的普通攻击变成“我戳”，移动范围变成1。 | 你法术的魔能耗费-2，而且你每个回合第一次施放的法术会施放2次。<br>你的普通攻击变成“我戳”，移动范围变成1。 |
| `ARMOR_FRIENDLYAMOEBA_DESC` | Brace 1, +2 Health Regen, Shield 3. Units that contact you get knocked back 1. | 1层【招架】，生命自然恢复+2，3层护盾。单位接触你时会被击退1格。 | 1层【招架】，生命自然恢复+2，3层护盾。单位接触你时，会被击退1格。 |
| `ARMOR_FROZENHAT_DESC` | Your basic attack inflicts Slow and has a +10% chance to Freeze units. Units that contact you gain Slow and have a 10% chance to become Frozen. | 你的普通攻击会施加【迟缓】，而且【冻住】目标的几率+10%。单位接触你时会获得【迟缓】，而且有10%的几率被【冻住】。 | 你的普通攻击会施加【迟缓】，而且【冻住】目标的几率+10%。单位接触你时，会获得【迟缓】，而且有10%的几率被【冻住】。 |
| `ARMOR_FROZENMASK_DESC` | Your basic attack inflicts Slow and has a +10% chance to Freeze units. Units that contact you gain Slow and have a 10% chance to become Frozen. | 你的普通攻击会施加【迟缓】，而且【冻住】目标的几率+10%。单位接触你时会获得【迟缓】，而且有10%的几率被【冻住】。 | 你的普通攻击会施加【迟缓】，而且【冻住】目标的几率+10%。单位接触你时，会获得【迟缓】，而且有10%的几率被【冻住】。 |
| `ARMOR_FROZENNECKLACE_DESC` | Your basic attack inflicts Slow and has a +10% chance to Freeze units. Units that contact you gain Slow and have a 10% chance to become Frozen. | 你的普通攻击会施加【迟缓】，而且【冻住】目标的几率+10%。单位接触你时会获得【迟缓】，而且有10%的几率被【冻住】。 | 你的普通攻击会施加【迟缓】，而且【冻住】目标的几率+10%。单位接触你时，会获得【迟缓】，而且有10%的几率被【冻住】。 |
| `ARMOR_GOBBLER_DESC` | Units that contact you are knocked back 2 tiles. | 单位接触你时会被击退2格。 | 单位接触你时，会被击退2格。 |
| `ARMOR_HAPPYHELMET_DESC` | Fragile. Gain Psychosis when this breaks. | 易损。这个头盔损坏时，你获得【思觉失调】。 | 易损。这个头盔损坏时，你获得【精神错乱】。 |
| `ARMOR_HEADGRUB_DESC` | When your [img:shield] is depleted, this transforms into a Maggot familiar. | 你的[img:shield]耗尽时，它会变成1个蛆跟班。 | 你的 [img:shield]耗尽时，它会变成1个蛆跟班。 |
| `ARMOR_HEADSPRING_DESC` | Units that contact you are knocked back 10 tiles. | 单位接触你时会被击退10格。 | 单位接触你时，会被击退10格。 |
| `ARMOR_HEALINGGAUZE_DESC` | You have +3 Health Regen as long as you have [img:shield]. | 只要你还有[img:shield]，生命自然恢复+3。 | 只要你还有 [img:shield]，生命自然恢复+3。 |
| `ARMOR_HOCKEYMASK_NAME` | Hockey Mask | 曲棍球面罩 | 冰球面罩 |
| `ARMOR_HOLYTEARS_DESC` | Allies gain 2 [img:divineshield] when you are downed.<br>Your spells cost -1 mana. | 你倒地时，友方[img:divineshield]+2。<br>你法术的魔能耗费-1。 | 你倒地时，友方 [img:divineshield]+2。<br>你法术的魔能耗费-1。 |
| `ARMOR_HORSEBLINDERS_DESC` | Your abilities have 100% accuracy and +50% Crit Chance.<br>You are unable to hit any unit that isn't in a straight line directly in front of you. | 你技能的准度是100%，同时暴击几率+50%。<br>你只能命中正前方的单位。 | 你能力的准度是100%，同时暴击几率+50%。<br>你只能命中正前方的单位。 |
| `ARMOR_HUMANFLESHARMOR_DESC` | Units that contact or attack you have a +25% chance to be Feared.<br>Spawn a food pickup at the start of each battle. | 单位接触或攻击你时，【害怕】的几率+25%。<br>每场战斗开始时，生成1个可以捡起的食物。 | 单位接触或攻击你时，【害怕】的几率+25%。<br>每场战斗开始时，生成1份可以捡起的食物。 |
| `ARMOR_HUMANFLESHHAT_DESC` | Your crit hits inflict Fear.<br>Spawn a food pickup at the start of each battle. | 你的暴击会施加【害怕】。<br>每场战斗开始时，生成1个可以捡起的食物。 | 你的暴击会施加【害怕】。<br>每场战斗开始时，生成1份可以捡起的食物。 |
| `ARMOR_HUMANFLESHMASK_DESC` | Your basic attack has a +25% chance to inflict Fear.<br>Spawn a food pickup at the start of each battle. | 你的普通攻击施加【害怕】的几率+25%。<br>每场战斗开始时，生成1个可以捡起的食物。 | 你的普通攻击施加【害怕】的几率+25%。<br>每场战斗开始时，生成1份可以捡起的食物。 |
| `ARMOR_JANKHAT_NAME` | Jank Alloy Hat | 劣质合金帽子 | 劣质合金头盔 |
| `ARMOR_JANKMASK_NAME` | Jank Alloy Mask | 劣质合金面具 | 劣质合金面罩 |
| `ARMOR_LILTUMOR_DESC` | At the end of each battle, gain -1 to three random stats, then gain a mutation. | 每场战斗结束时，随机3项属性分别-1，然后获得1项突变。 | 每场战斗结束时，随机降低3次属性，每次有1项-1，然后获得1项突变。 |
| `ARMOR_MAGNETO_DESC` | When you end your movement, pull all adjacent pickups towards you.<br>When you gain coins, gain that much [img:shield]. | 你结束移动时，把前后左右相邻的可以捡起的物品吸过来。<br>你获得钱时，获得等量的[img:shield]。 | 你结束移动时，把前后左右相邻的可以捡起的物品吸过来。<br>你获得钱时，获得等量的 [img:shield]。 |
| `ARMOR_MALARIA_DESC` | At the end of each battle, all your [img:con] is permanently reduced by 1.<br>Spawn 2 Charmed Fly Swarms when you're downed.<br>If your [img:con] is 0 or less, start each battle downed.<br>You can no longer level up. | 每场战斗结束时，你的[img:con]永久-1。<br>你倒地时，生成2群【洗脑】的苍蝇。<br>如果你的[img:con]不高于0，那么你每场战斗开始时都会倒地。 | 每场战斗结束时，你的 [img:con]永久-1。<br>你倒地时，生成2群【洗脑】的苍蝇。<br>如果你的 [img:con]不高于0，那么你每场战斗开始时都会倒地。<br>你不能升级了。 |
| `ARMOR_MANGYWIG_DESC` | Spawn a Spiderling for every 4 [img:lck] you have at the start of each battle. | 每场战斗开始时，你每有4点[img:lck]，就生成1个小蜘蛛。 | 每场战斗开始时，你每有4点 [img:lck]，就生成1个小蜘蛛。 |
| `ARMOR_MARKIV_DESC` | After every fourth spell you cast, gain +2 [img:int]. | 你每施法4次，就[img:int]+2。 | 你每施法4次，就 [img:int]+2。 |
| `ARMOR_MOLTENHAT_DESC` | Start with Burn 2. Your basic attack inflicts Burn 1. Inflict Burn 1 on units that contact you. | 每场战斗开始时，自带2层【灼烧】。你的普通攻击会施加1层【灼烧】。单位接触你时会获得1层【灼烧】。 | 每场战斗开始时，自带2层【灼烧】。你的普通攻击会施加1层【灼烧】。单位接触你时，会获得1层【灼烧】。 |
| `ARMOR_MOLTENMASK_DESC` | Start with Burn 2. Your basic attack inflicts Burn 1. Inflict Burn 1 on units that contact you. | 每场战斗开始时，自带2层【灼烧】。你的普通攻击会施加1层【灼烧】。单位接触你时会获得1层【灼烧】。 | 每场战斗开始时，自带2层【灼烧】。你的普通攻击会施加1层【灼烧】。单位接触你时，会获得1层【灼烧】。 |
| `ARMOR_MOLTENNECKLACE_DESC` | Start with Burn 2. Your basic attack inflicts Burn 1. Inflict Burn 1 on units that contact you. | 每场战斗开始时，自带2层【灼烧】。你的普通攻击会施加1层【灼烧】。单位接触你时会获得1层【灼烧】。 | 每场战斗开始时，自带2层【灼烧】。你的普通攻击会施加1层【灼烧】。单位接触你时，会获得1层【灼烧】。 |
| `ARMOR_NAEGLERIAFOWLERI_DESC` | Brace {aux}.<br>Gain -1 [img:int] at the end of each battle, permanently.<br>This gains +2 [img:shield] and +1 Brace at the end of each battle. <br>If your [img:int] is 0 or less, you are uncontrollable. | {aux}层【招架】。<br>每场战斗结束时，永久[img:int]-1。<br>每场战斗结束时，这个东西[img:shield]+2、【招架】+1。<br>如果你的[img:int]不高于0，那么你不受控制。 | {aux}层【招架】。<br>每场战斗结束时，永久 [img:int]-1。<br>每场战斗结束时，这个东西 [img:shield]+2、【招架】+1。<br>如果你的 [img:int]不高于0，那么你不受控制。 |
| `ARMOR_NECKGRUB_DESC` | When your [img:shield] is depleted, this transforms into a Maggot familiar. | 你的[img:shield]耗尽时，它会变成1个蛆跟班。 | 你的 [img:shield]耗尽时，它会变成1个蛆跟班。 |
| `ARMOR_NUKE_DESC` | Take it to The Infinite and wait for the signal from Dr. Beanies to set it off.<br>+2 Brace. If this cat dies, it explodes and damages everything for 50.<br>Bonus Ability: Trigger the Nuke. | 把它带到无限世界，等待比尼斯博士的信号引爆。<br>【招架】+2。如果这个猫死了，那么它会爆炸，同时对全场造成50点伤害。<br>奖励能力：引爆核弹。 | 把它带到无限世界，等待比尼斯博士的信号引爆。<br>【招架】+2。如果这个猫死了，那么核弹会爆炸，对全场造成50点伤害。<br>奖励能力：引爆核弹。 |
| `ARMOR_PEACESYMBOL_DESC` | If you end your turn without dealing damage, gain +1 [img:divineshield]. | 如果你在自己的回合没造成伤害，那么[img:divineshield]+1。 | 你的回合结束时，如果你在这个回合没造成伤害，那么 [img:divineshield]+1。 |
| `ARMOR_PRAYERBEADS_DESC` | Each time you take damage, gain +3 Brace until your next turn.<br>[s:.7](This counts as an empty armor slot.)[/s] | 每当你受到伤害时，你下个回合之前，你的招架+3。<br>[s:.7]（这个栏位算作空的）[/s] | 每当你受到伤害时，你下个回合之前，你的【招架】+3。<br>[s:.7]（这个栏位算作空的）[/s] |
| `ARMOR_PYROPHINASTOENAIL_DESC` | Fire Immunity. | 免疫火烧。 | 免疫火焰。 |
| `ARMOR_RADGLASSES_DESC` | Your explosions deal +1 damage and have +1 area. | 你爆炸的伤害+1、区域+1。 | 你爆炸的伤害+1、区域面积+1。 |
| `ARMOR_REDACTED_FIXED_DESC` | Your [img:cha] is equal to your highest other stat. | 你[img:cha]的数值等于其他属性最高的那一项。 | 你 [img:cha]的数值等于其他属性最高的那一项。 |
| `ARMOR_RINGOFMUSHROOMS_DESC` | All of your area abilities gain +1 area. | 你所有区域能力的区域+1。 | 你所有区域能力的效果面积+1。 |
| `ARMOR_RISINGSUNBANDANA_DESC` | While at 5 or less health, you have +3 Damage and can move an extra time each turn. | 你生命不大于5时，你的伤害+3，而且每个回合获得1次奖励移动。 | 你生命不大于5时，你的伤害+3，而且每个回合可以额外移动1次。 |
| `ARMOR_RUBBERARMOR_DESC` | Units that contact you are knocked back 2 tiles. | 单位接触你时会被击退2格。 | 单位接触你时，会被击退2格。 |
| `ARMOR_RUBBERHAT_DESC` | Units that contact you are knocked back 2 tiles. | 单位接触你时会被击退2格。 | 单位接触你时，会被击退2格。 |
| `ARMOR_RUBBERMASK_DESC` | Units that contact you are knocked back 2 tiles. | 单位接触你时会被击退2格。 | 单位接触你时，会被击退2格。 |
| `ARMOR_RUFFLE_DESC` | Triple the effects of your Face armor. | 你脸部防护的效果增强2倍。 | 你脸部防具的效果增强2倍。 |
| `ARMOR_SCARF_DESC` | Ice immunity. | 免疫冰冻。 | 免疫冰霜。 |
| `ARMOR_SLIMYHAT_DESC` | +15% chance to catch projectiles. Inflict Immobile 1 on units that contact you. | 接住投射物的几率+15%。单位接触你时会获得1层【移动受限】。 | 接住投射物的几率+15%。单位接触你时，会获得1层【移动受限】。 |
| `ARMOR_SLIMYMASK_DESC` | +15% chance to catch projectiles. Inflict Immobile 1 on units that contact you. | 接住投射物的几率+15%。单位接触你时会获得1层【移动受限】。 | 接住投射物的几率+15%。单位接触你时，会获得1层【移动受限】。 |
| `ARMOR_SLIMYNECKLACE_DESC` | +15% chance to catch projectiles. Inflict Immobile 1 on units that contact you. | 接住投射物的几率+15%。单位接触你时会获得1层【移动受限】。 | 接住投射物的几率+15%。单位接触你时，会获得1层【移动受限】。 |
| `ARMOR_SNAKESKINHAT_DESC` | Spawn a Charmed Rattlesnek at the start of each battle. | 每场战斗开始时，生成1条【洗脑】的响尾蛇。 | 每场战斗开始时，生成1条【洗脑】的响尾虫它。 |
| `ARMOR_STEVENHAT2_DESC` | Each time you cast a spell, gain +1 range and +1 reach until the end of the turn. | 你每次施放法术时，范围+1、距离+1，持续到回合结束。 | 你每次施放法术时，范围+1、近身距离+1，持续到回合结束。 |
| `ARMOR_STEVENMASK1_DESC` | Your musical abilities are always double cast. | 你的音乐能力一定二次施放。 | 你的音乐能力一定施放2次。 |
| `ARMOR_STEVENSFARTFACE_DESC` | At the end of your turn, inflict Poison 1 on all units. Repeat for each turn you've taken this battle. | 你的回合结束时，对所有单位施加1层【中毒】。本场战斗期间，你行动过几回合，就再施加几次。 | 你的回合结束时，对所有单位施加1层【中毒】。本场战斗期间，你行动过几回合，就施加几次。 |
| `ARMOR_STEVENSGOBBLER_DESC` | Units that contact you get knocked back. Knockback you deal is increased by 10 and inflicts Bruise 1. | 单位接触你时会被击退。你造成的击退+10，同时施加1层【瘀伤】。 | 单位接触你时，会被击退。你造成的击退+10，同时施加1层【瘀伤】。 |
| `ARMOR_SUPERHEROMASK_DESC` | +1 Damage. Your basic attack knocks units into the air, lobbing them back 3 tiles. | 伤害+1。你的普通攻击会把单位击飞，令它落到后方3格之外的位置。 | 伤害+1。你的普通攻击会把单位击飞，令它落到后方3格远的位置。 |
| `ARMOR_THERELIC_DESC` | When you lose [img:divineshield], emit a Sparkle for every point of damage blocked. | 你失去[img:divineshield]时，挡住几点伤害，就放出几道【闪光】。 | 你失去 [img:divineshield]时，挡住几点伤害，就放出几道【闪光】。 |
| `ARMOR_TINYPLANET_DESC` | Your basic attack pulls units towards you.<br>Inflict Bruise on units who contact you. | 你的普通攻击会把单位拉到身边。<br>单位接触你时会获得【瘀伤】。 | 你的普通攻击会把单位拉到身边。<br>单位接触你时，会获得【瘀伤】。 |
| `ARMOR_TOPHAT_DESC` | Start with a bomb if you have no weapon equipped.<br>Your explosions have +1 area. | 如果你没装备武器，那么每场战斗开始时，自带1枚炸弹。<br>你的爆炸区域+1。 | 如果你没装备武器，那么每场战斗开始时，自带1枚炸弹。<br>你爆炸的区域面积+1。 |
| `ARMOR_TOXICCANISTER_DESC` | Inflict Poison 1 on all units at the start of the battle.<br>Your basic attack inflicts Poison 1.<br>Inflict Poison 1 on units that contact you. | 战斗开始时，对所有单位施加1层【中毒】。<br>你的普通攻击施加1层【中毒】。<br>单位接触你时会获得1层【中毒】。 | 战斗开始时，对所有单位施加1层【中毒】。<br>你的普通攻击施加1层【中毒】。<br>单位接触你时，会获得1层【中毒】。 |
| `ARMOR_TWOOFSPADES_DESC` | Double cast spells that cost 1 or 2 mana. | 耗费1点或2点的法术会二次施放。 | 耗费1点或2点魔能的法术会施放2次。 |
| `BOSS_GUILLOTINA_3_QUOTE_2` | [a:shake]*squeching and gurgling*[/a] | [a:shake]*吱嘎、咕噜*[/s] | [a:shake]*吱嘎、咕噜*[/a] |
| `BOSS_GUILLOTINA_3_QUOTE_3` | [a:shake]*stomach growling*[/a] | [a:shake]*肚子震天响*[/s] | [a:shake]*肚子震天响*[/a] |
| `BOSS_ZARATANA_QUOTE_2` | [a:shake]GRUNT, SNORT[/s] | [a:shake]咕哝，哼哧[/s] | [a:shake]咕哝，哼哧[/a] |
| `CAT_CLASS_JESTER_DESC` | You can be anything! Jesters have no limits! | 你的潜力无限！小丑的职业没有限制！ | 你的潜力无限！小丑没有限制！ |
| `CAT_CLASS_NECROMANCER_DESC` | Rise from the dead! Necromancers are great at playing with corpses and leeching life from enemies! Necromancers also remain elligible for level up when downed! | 死了也能爬起来！死灵法师擅长操纵死尸，还能摄取敌人的生命！ | 死了也能爬起来！死灵法师擅长操纵死尸，还能摄取敌人的生命！死灵法师就算倒地也可以升级！ |
| `CAT_CLASS_TINKERER_DESC` | A crafty inventor! Tinkerers are great at crafting temporary weapons and using all sorts of crazy gadgets! | 发明家，心灵手巧！工匠擅长做临时用的武器，还擅长用各种稀奇古怪的小玩意！ | 发明家，心灵手巧！工匠擅长做临时用的武器，还擅长用各种稀奇古怪的装置！ |
| `CAT_EMBARK_QUOTES_MEDIC_11` | The path of the righteous man is beset on all sides by the<br>inequities of the selfish, and the tyranny of evil men. | 义人之路四面受困：尽是卑鄙小人之恶与邪恶暴政之祸。 | 正义之士的道路，周围皆是自私之人<br>与邪恶之徒的恶行。 |
| `CONTROL_BINDING_MOUSEWHEELX` | Mouse Wheel | 鼠标滑轮 | 鼠标滚轮 |
| `CONTROL_BINDING_MOUSEWHEELY` | Mouse Wheel | 鼠标滑轮 | 鼠标滚轮 |
| `CREDITS_LOCALIZATION_JAPANESE` | Japanese:<br>Nana Itoh<br>MinomaruZ<br>Shu Miyasaka<br>On Takahashi | 日文：<br>Nana Itoh<br>MinomaruZ<br>Shu Miyasaka<br>On Takahashi | 日本語：<br>Nana Itoh<br>MinomaruZ<br>Shu Miyasaka<br>On Takahashi |
| `CREDITS_LOCALIZATION_KOREAN` | Korean: <br>WhiteBearPooh | 韩文：<br>WhiteBearPooh | 한국어：<br>WhiteBearPooh |
| `CREDITS_LOCALIZATION_RUSSIAN` | Russian: <br>Alexander Preymak <br>Arina Bedrina | 俄文：<br>Alexander Preymak <br>Arina Bedrina | Русский：<br>Alexander Preymak <br>Arina Bedrina |
| `CUTSCENE_TERMINATOR_2` | The C-1000 is on the prowl! | C-1000在行动！ | C-1000正在搜寻目标！ |
| `CUTSCENE_TERMINATOR_2_REMATCH` | The C-1000 is on the prowl! | C-1000在行动！ | C-1000正在搜寻目标！ |
| `DISORDER_BADGAS_DESC` | On the first round, take your turn last. At the start of that turn, do a Mega Fart attack that inflicts Poison 2. | 每场战斗第一轮，你会最后行动。你那次行动之前会进行一次超级屁攻击，施加2层【中毒】。 | 每场战斗第一轮，你会最后行动。你那次行动会首先进行一次超级屁攻击，施加2层【中毒】。 |
| `DISORDER_CANCER_DESC` | At the end of each battle, lose 3 random stats permanently and gain a random mutation. | 每场战斗结束时，随机永久失去3点属性，同时随机获得1项突变。 | 每场战斗结束时，属性随机永久扣减3次，每次有1项-1，同时随机获得1项突变。 |
| `DISORDER_COMMONCOLD_DESC` | Start each battle with All Stats Down. 30% chance of recovering at the end of each battle. Contagious. | 战斗开始时，所有属性下降。每轮结束时，有30%的几率痊愈。可以传染。 | 战斗开始时，所有属性下降。每场战斗结束时，有30%的几率痊愈。可以传染。 |
| `DISORDER_COVID_DESC` | Start each battle with All Stats Down, Poison 1, and Weakness 1.<br>Your basic attack inflicts Poison 1 and Weakness 1.<br>15% chance of recovering at the end of each battle. Contagious. | 战斗开始时，所有属性下降，获得1层【中毒】和1层【虚弱】。<br>你普通攻击会施加1层【中毒】和1层【虚弱】。<br>每轮结束时，有15%的几率痊愈。可以传染。 | 战斗开始时，所有属性下降，获得1层【中毒】和1层【虚弱】。<br>你普通攻击会施加1层【中毒】和1层【虚弱】。<br>每场战斗结束时，有15%的几率痊愈。可以传染。 |
| `DISORDER_DEJAVU_NAME` | Deja Vu | 既视感 | 似曾相识 |
| `DISORDER_DIABETES_DESC` | When you end your turn, if you haven't eaten food, gain All Stats Down and Confusion 1. Each time you eat food, cleanse all your debuffs and gain +1 [img:int]. | 你的回合结束时，如果没有吃过食物，那么所有属性下降，同时获得1层【混乱】。你每次吃食物时，清除自身所有减益，同时[img:int]+1。 | 你的回合结束时，如果没有吃过食物，那么所有属性下降，同时获得1层【混乱】。你每次吃食物时，清除自身所有减益，同时 [img:int]+1。 |
| `DISORDER_EBOLA_DESC` | Start each battle with Bleed 3. Your basic attack inflicts Bleed 2.<br>5% chance of recovering at the end of each battle. Contagious. | 每场战斗开始时，自带3层【出血】。你的普通攻击会施加2层【出血】。<br>每轮结束时，有5%的几率痊愈。可以传染。 | 每场战斗开始时，自带3层【出血】。你的普通攻击会施加2层【出血】。<br>每场战斗结束时，有5%的几率痊愈。可以传染。 |
| `DISORDER_ELEPHANTIASIS_DESC` | At the end of each battle, gain -1 [img:spd] and +2 starting [img:shield] permanently. After 8 battles, gain Trample. | 每场战斗结束时，永久[img:spd]-1，开场[img:shield]+2。8场战斗之后，获得横冲直撞。 | 每场战斗结束时，永久 [img:spd]-1，开场[img:shield]+2。8场战斗之后，获得横冲直撞。 |
| `DISORDER_FELINEAIDS_DESC` | Your basic attack inflicts Poison 3 and Weakness 1.<br>Inflict Poison 3 and Weakness 1 on units that contact you.<br>Gain -1 [img:con] at the end of each battle permanently. | 你的普通攻击会施加3层【中毒】和1层【虚弱】。<br>接触你的单位会获得3层【中毒】和1层【虚弱】。<br>每场战斗结束时，永久[img:con]-1，[img:spd]-1。 | 你的普通攻击会施加3层【中毒】和1层【虚弱】。<br>接触你的单位会获得3层【中毒】和1层【虚弱】。<br>每场战斗结束时，永久 [img:con]-1。 |
| `DISORDER_INFESTATION_DESC` | At the end of your turn, you have a 50% chance to spawn a Maggot Familiar and 15% chance to spawn an enemy Flea. | 你的回合开始时，有50%的几率生成1个蛆跟班，15%的几率生成1个敌方跳蚤。 | 你的回合结束时，有50%的几率生成1个蛆跟班，15%的几率生成1个敌方跳蚤。 |
| `DISORDER_INSOMNIA_DESC` | You can't fall asleep.<br>You can move an extra time each turn. Exhaustion sets in on round 3. | 你不能入睡。<br>你每个回合获得1次奖励移动。第3轮开始逐渐【累瘫】。 | 你不能入睡。<br>你每个回合可以额外移动1次。第3轮开始逐渐【累瘫】。 |
| `DISORDER_INTESTINALPROLAPSE_DESC` | You receive double damage from behind.<br>Intestines are added to your inventory. | 你受到的身后伤害增大1倍。 | 你受到的身后伤害增大1倍。<br>你的背包里多了肠子。 |
| `DISORDER_KAMIKAZE_DESC` | You explode when you are downed.<br>+20% Crit Chance. | 你倒地时会爆炸。 | 你倒地时会爆炸。<br>暴击几率+20%。 |
| `DISORDER_POX_DESC` | 10% chance to skip your turn to scratch yourself. Your basic attack has a 50% chance to inflict Poison 1. 5% chance of recovering at the end of each battle. Contagious. | 有10%的几率因为抓痒跳过回合。你的普通攻击有50%的几率施加1层【中毒】。每轮结束时，有5%的几率痊愈。可以传染。 | 有10%的几率因为抓痒跳过回合。你的普通攻击有50%的几率施加1层【中毒】。每场战斗结束时，有5%的几率痊愈。可以传染。 |
| `DISORDER_PSYCHOSIS_DESC` | You have madness while at half or less health. | 你第一个回合之后，永久【癫狂】。 | 你生命少于等于一半时，会【癫狂】。 |
| `DISORDER_PUNCTUREDEYE_DESC` | +10% miss chance.<br>You can't equip face armor. Gain an eyeball trinket. | 落空几率+10%。<br>你不能装备脸部防具，获得1个眼球小玩意儿 | 落空几率+10%。<br>你不能装备脸部防具，获得1个眼球小玩意儿。 |
| `DISORDER_RABIES_DESC` | Your basic attack is a melee attack. You can't equip face armor.<br>After each battle, gain +2 [img:str] and -1 [img:int].<br>If your [img:int] is 0 or less, you have Madness.<br>You can no longer level up. | 你的普通攻击变成近身攻击，你不能装备脸部防具。<br>每场战斗之后，[img:str]+2、[img:int]-1。<br>如果你的[img:int]不高于0，那么获得【癫狂】。 | 你的普通攻击变成近身攻击，你不能装备脸部防具。<br>每场战斗之后，[img:str]+2、[img:int]-1。<br>如果你的 [img:int]不高于0，那么获得【癫狂】。<br>你不能升级了。 |
| `DISORDER_SEVEREDTHUMB_DESC` | You can't equip weapons. Spawn a Food pickup at the start of each battle. | 你不能装备武器。每场战斗开始时，生成1份可以捡起的食物 | 你不能装备武器。每场战斗开始时，生成1份可以捡起的食物。 |
| `DISORDER_SINGLETON_DESC` | Your max HP and mana are reduced to 1.<br>Damage you take is reduced to 1.<br>Your spells cost 1 mana.<br>You only need 1 piece of equipment to get set bonuses. | 你的生命上限和魔能上限都变成1。<br>你受到的伤害减为1。<br>你的法术耗费1点魔能。 | 你的生命上限和魔能上限都变成1。<br>你受到的伤害减为1。<br>你的法术耗费1点魔能。<br>你只需要1件装备就能享受套装加成。 |
| `DISORDER_SLEEPPARALYSIS_DESC` | When you fall asleep, a Sleep Paralysis Demon with Madness spawns! You can't wake up until it's killed.<br>Learn the spell Rest (if you have a free spell slot). | 你入睡时，会生成1个【癫狂】的梦魇！这个梦魇击杀之前，你会始终处于【睡着】状态。<br>学会法术【睡觉】。（前提是还有空闲的法术栏位） | 你入睡时，会生成1个【癫狂】的梦魇！这个梦魇被击杀之前，你无法醒来。<br>你如果还有空闲的法术栏位，学会法术“睡觉”。 |
| `DISORDER_THEFLU_DESC` | Start each battle with Slow 5 and Weakness 5.<br>Your basic attack inflicts Slow 1 and Weakness 1.<br>20% chance of recovering at the end of each battle. Contagious. | 战斗开始时，获得5层【迟缓】和5层【虚弱】。<br>你普通攻击会施加1层【迟缓】和1层【虚弱】。<br>每轮结束时，有20%的几率痊愈。可以传染。 | 战斗开始时，获得5层【迟缓】和5层【虚弱】。<br>你普通攻击会施加1层【迟缓】和1层【虚弱】。<br>每场战斗结束时，有20%的几率痊愈。可以传染。 |
| `DISORDER_THESHINING_DESC` | Your attacks can't miss.<br>+15% dodge chance and +15% chance to gain Fear at the start of each turn. | 你的攻击不会落空。<br>每个回合开始时，闪避几率+15%，【害怕】的几率+15%。 | 你的攻击不会落空。<br>闪避几率+15%；每个回合开始时，获得【害怕】的几率+15%。 |
| `EABILITY_BRAINMISSLE_DESC` | Shoot an infinite-range projectile that can't miss. | 发射1发射程无限的投射物，不会落空。 | 发射1发范围无限的投射物，不会落空。 |
| `EABILITY_FLESHLAD_UPPERCUT_DESC` | Punch a unit, knocking it back 3 tiles and inflicting Bruise.<br>[s:.7](Castable once per turn.)[/s] | 拳打1个单位，把对方击退3格，同时造成瘀伤。<br>[s:.7]（每个回合可以施放1次）[/s] | 拳打1个单位，把对方击退3格，同时造成【瘀伤】。<br>[s:.7]（每个回合可以施放1次）[/s] |
| `EABILITY_LASAGNEFLOPPEN_NAME` | Lasagnefloppen | 拉扎涅弗洛彭 | 千层面扑砸 |
| `EABILITY_SPITLAVA_NAME` | Spit Lava | 吐熔岩 | 吐岩浆 |
| `ENEMY_ALBINOTOMTOM_DESC` | Its wide melee attacks have Knockback 2. | 近身范围攻击可以击退2格。 | 近身横扫攻击，可以击退2格。 |
| `ENEMY_ANKYLOSAURUS_DESC` | Has a wide melee attack with Knockback 10 and a chance to inflict Stun.<br>Does a spin attack when it takes damage. | 近身范围攻击，击退10格，有一定几率施加【眩晕】。<br>受到伤害时会旋转攻击。 | 近身横扫攻击，击退10格，有一定几率施加【眩晕】。<br>受到伤害时会旋转攻击。 |
| `ENEMY_BABYDEATHWORM_DESC` | Dash attacks units that end their movement in line with it.<br>Can't dash backwards! | 如果有单位停在它所在的直线上，它会突进攻击。<br>不能倒退突进！ | 如果有单位在它所在的直线上结束移动，它会突进攻击。<br>不能倒退突进！ |
| `ENEMY_BABYSHARK_DESC` | Its bite inflicts Bleed but does no damage.<br>Takes bonus turns for each bleeding unit.<br>Focuses on bleeding units. | 它会施加【出血】，但不造成伤害。<br>场上每有1个单位【出血】，就会获得奖励回合。<br>专门攻击【出血】的单位。 | 它会施加【出血】，但不造成伤害。<br>场上每有1个单位【出血】，它就会1个获得奖励回合。<br>优先攻击【出血】的单位。 |
| `ENEMY_BRUTE_DESC` | Throws rocks that have a chance inflict Stun when at range.<br>Will uppercut units above 50% health.<br>Will instantly kill units below 50% health.<br>Immune to Fire. | 会扔石头，如果是远距离命中，那么有一定几率施加【眩晕】。<br>会对生命高于50%的单位使用上勾拳。<br>会秒杀生命低于50%的单位。<br>免疫火焰。 | 距离较远时会扔石头，命中后有一定几率施加【眩晕】。<br>会对生命高于50%的单位使用上勾拳。<br>会秒杀生命低于50%的单位。<br>免疫火焰。 |
| `ENEMY_BUNGACHAMP_DESC` | One of Lord Bunga's top guys! | 邦加大人的强力干将！ | 邦加领主的强力干将！ |
| `ENEMY_CANCERCAT_DESC` | Its melee attack causes cats it hits to lose 1 [img:con] and has a chance to give them cancer.<br>Explodes after 3 turns. | 近身攻击命中时会令目标永久[img:con]-1，同时有一定几率令其得癌症。<br>3回合之后会爆炸。 | 近身攻击命中猫咪时，会令它 [img:con]-1，同时有一定几率令它得癌症。<br>3回合之后会爆炸。 |
| `ENEMY_CARNIBULB_DESC` | Will instantly kill anything it can reach.<br>Has +1 movement range for each Sprout.<br>Summons a Sprout at the end of its turn. | 它不论能接触到什么，都会立刻杀死。<br>场上有几棵嫩芽，它的移动范围就加几。<br>它在回合结束时，召唤1棵嫩芽。 | 它只要接触到了一个单位，就会立刻杀死。<br>场上有几棵嫩芽，它的移动范围就加几。<br>它在回合结束时，召唤1棵嫩芽。 |
| `ENEMY_CAVEMANCHIEF_DESC` | Its melee attack inflicts Stun.<br>Goes for killing blows against enemies with 10 or fewer HP.<br>Buffs its humanoid allies.<br>Hates Cats! | 近身攻击会施加【眩晕】。<br>攻击生命不多于10的敌人时，会下死手。<br>会强化人形友方。<br>讨厌猫！ | 近身攻击会施加【眩晕】。<br>攻击生命不多于10的敌人时，会下死手。<br>会强化类人友方。<br>讨厌猫！ |
| `ENEMY_CHERUBIUM_DESC` | Gives its allies [img:divineshield].<br>Primes an area attack when damaged.<br>Immune to Holy. Gains All Stats Up when struck with Holy Element. | 令友方获得[img:divineshield]。<br>受到伤害时会准备区域攻击。<br>免疫神圣元素。被神圣元素命中时，所有属性提升。 | 令友方获得 [img:divineshield]。<br>受到伤害时会准备区域攻击。<br>免疫神圣元素。被神圣元素命中时，所有属性提升。 |
| `ENEMY_CULTISTMUTANT_DESC` | Does a wide melee attack that knocks units into the air.<br>Spawns a Tumor when it dies.<br>Brace 2. | 会用近身范围攻击把单位打到空中。<br>死亡时会生成1个肿瘤。<br>2层【招架】。 | 会用近身横扫攻击把单位打到空中。<br>死亡时会生成1个肿瘤。<br>2层【招架】。 |
| `ENEMY_DADDYSHARK_DESC` | Will instantly kill anything it can reach!<br>Takes bonus turns for each bleeding unit.<br>Focuses on bleeding units. | 它不论能接触到什么，都会立刻杀死！<br>场上每有1个单位【出血】，就会获得奖励回合。<br>专门攻击【出血】的单位。 | 它只要接触到了一个单位，就会立刻杀死！<br>场上每有1个单位【出血】，它就获得1个奖励回合。<br>优先攻击【出血】的单位。 |
| `ENEMY_DEATHWORM_DESC` | Digs underground after its dash attack.<br>Will eat any unit that ends movement on top of it while it's underground. | 突进攻击之后会钻到地下。<br>它在地下时，单位只要停在它的正上方，就会被吃掉。 | 突进攻击之后会钻到地下。<br>它在地下时，只要有单位在它的正上方结束移动，就会被吃掉。 |
| `ENEMY_FATMAN_DESC` | Melee attacker with Knockback.<br>Reflects projectiles. Units that contact it get knocked back.<br>Trample. | 近身攻击单位，能够击退。<br>可以反弹投射物。不论是谁，接触到它都会被击退。<br>横冲直撞。 | 近身攻击单位，能够击退。<br>可以反弹投射物。不论是谁，接触到它都会被击退。<br>【横冲直撞】。 |
| `ENEMY_FRODROCKSNOW_DESC` | Has a wide melee attack with Knockback and a chance to stun.<br>Can throw rocks. | 近身范围攻击带击退，有一定几率造成【眩晕】。<br>能扔石头。 | 近身横扫攻击带击退，有一定几率造成【眩晕】。<br>能扔石头。 |
| `ENEMY_GATEKEEPER_DESC` | Goes after the cat with the lowest max health.<br>Sucks the soul out of its target, instantly killing it and permanently lowering their [img:con] by 2.<br>Summons Skeletons.<br>Undead. | 会追赶生命上限最低的猫。<br>会吸走目标的灵魂，直接秒杀，同时令其永久[img:con]-2。<br>会召唤骷髅。<br>亡灵。 | 会追赶生命上限最低的猫。<br>会吸走目标的灵魂，直接秒杀，同时令其永久 [img:con]-2。<br>会召唤骷髅。<br>亡灵。 |
| `ENEMY_GEIN_DESC` | Hooks and pulls units that end their movement in range, inflicting Bleed.<br>Does a melee spin attack that spawns meat.<br>Seeks meat pickups.<br>Trample. | 如果有单位停在自己的范围内，就会将其勾住拉过来，施加【出血】。<br>近身旋转攻击会产生肉。<br>会去捡肉。<br>横冲直撞。 | 如果有单位在它的范围内结束移动，它就会把单位勾住拉过来，施加【出血】。<br>近身旋转攻击会产生肉。<br>会去捡肉。<br>横冲直撞。 |
| `ENEMY_HITLERCLONE_DESC` | Has a multi-hit melee attack. Follows orders. | 多段近身攻击。遵从命令。 | 有多段近身攻击。遵从命令。 |
| `ENEMY_HOTPOKER_DESC` | Has 2 melee attacks, one with Immobilize, the other with Burn that knocks a unit in the direction it's facing.<br>Can give its allies extra turns.<br>Immune to Fire. | 有2种近身攻击：一种带【移动受限】，另一种带【灼烧】，还能把单位朝它自己面朝的方向推开。<br>能令友方获得额外回合。<br>免疫火焰。 | 有2种近身攻击：一种带【限制移动】，另一种带【灼烧】，还能把单位朝它自己面朝的方向推开。<br>能令友方获得额外回合。<br>免疫火焰。 |
| `ENEMY_HUSK_DESC` | Has a multi-hit melee attack. Turns into an Edema when killed. | 多段近身攻击。被击杀时会变成水肿。 | 有多段近身攻击。被击杀时会变成水肿。 |
| `ENEMY_INFESTED_DESC` | Its ranged attack has a chance to break equipment and attach a parasite.<br>Spawns a Gamete when killed. | 远程攻击有一定几率损坏目标装备，同时附上寄生体。<br>被击杀时会生成配子。 | 远程攻击有一定几率损坏目标装备，同时附上寄生虫。<br>被击杀时会生成配子。 |
| `ENEMY_KATZEBOT_DESC` | Melee attacker. Focuses its lowest health enemy. Will Suplex others out of the way. | 近身攻击单位。专门攻击生命最少的敌人。会把其他敌人背摔到一边。 | 近身攻击单位。优先攻击生命最少的敌人。会把挡路的其他敌人背摔到一边。 |
| `ENEMY_LOANSHARK_DESC` | Its bite inflicts Bleed.<br>Takes bonus turns for each bleeding unit.<br>Focuses on bleeding units. | 会施加【出血】。<br>场上每有1个【出血】单位，就会获得奖励回合。<br>专门攻击【出血】的单位。 | 咬中会施加【出血】。<br>场上每有1个【出血】单位，就会获得奖励回合。<br>优先攻击【出血】的单位。 |
| `ENEMY_LOVEBOT_DESC` | Heals and gives +1 [img:spd] to its allies. Its heal can grant an extra turn if healed over max. | 会治疗友方，同时令友方[img:spd]+1。它的治疗如果令目标生命超过上限，那么令目标获得1个额外回合。 | 会治疗友方，同时令友方 [img:spd]+1。它的治疗如果令目标生命超过上限，那么令目标获得1个额外回合。 |
| `ENEMY_MEGAFETUS_DESC` | Performs a spin attack.<br>Will try to counterattack with its left arm when hit. | 会进行旋转攻击。<br>被命中时，会用左手反击。 | 会进行旋转攻击。<br>被命中时，会用左臂反击。 |
| `ENEMY_MEGAMUTANT_DESC` | Melee attacks adjacent units with Knockback 10 at the start of its turn.<br>Performs a straight, long-range quake attack.<br>Can grab and instakill units if it can reach them.<br>Gains +99 Brace until its next turn when damaged. | 它在回合开始时，会对前后左右相邻的单位进行带10点击退的近身攻击。<br>会进行1次远距离直线震荡攻击。<br>只要是够得到的单位，就会抓住秒杀。<br>受到伤害后，在它下个回合开始之前，招架+99。 | 它在回合开始时，会对前后左右相邻的单位进行带10格击退的近身攻击。<br>会进行1次远距离直线震荡攻击。<br>只要是够得到的单位，就会抓住秒杀。<br>受到伤害后，在它下个回合开始之前，【招架】+99。 |
| `ENEMY_MEGASAUCER_DESC` | Performs a random action on its turn.<br>Has a dash attack that inflicts Stun.<br>Has a charge up laser attack that instakills.<br>Has the ability to summon B-Probers.<br>Explodes when killed. | 每个回合随机行动1次。<br>有突进攻击，会施加【眩晕】。<br>有【蓄能】激光，会秒杀目标。<br>能召唤小绿人。<br>被击杀时会爆炸。 | 每个回合随机行动1次。<br>有突进攻击，会施加【眩晕】。<br>发动激光攻击之前需要准备，激光可以秒杀目标。<br>能召唤小绿人。<br>被击杀时会爆炸。 |
| `ENEMY_MOONHAND_DESC` | Will grab units that end movement directly in front of it.<br>Attack it to turn it away from you.<br>Attacking it from behind will force it to dash attack or drop what its holding. | 会抓住停在自己正前方的单位。<br>攻击这个单位，令它背对自己。<br>如果身后受到攻击，会被迫突进攻击，或丢掉手里的东西。 | 会抓住在自己正前方结束移动的单位。<br>攻击这个单位，令它背对自己。<br>如果身后受到攻击，会被迫突进攻击，或丢掉手里的东西。 |
| `ENEMY_ORGANZODIAC_NAME` | {organname} | {organname} | [f:NPCFont_OrganGrinder]{organname}[/f] |
| `ENEMY_ROBOCAT_DESC` | Its wide melee attacks have Knockback 10. | 近身范围攻击，击退10格。 | 近身横扫攻击，可以击退10格。 |
| `ENEMY_SAUCIE_DESC` | Fires energy shots in an X shape.<br>Can inflict Marked on enemies or gain [img:divineshield].<br>Explodes when killed. | 会以叉形发射能量。<br>能对敌人施加【标记】，或获得[img:divineshield]。<br>被击杀时会爆炸。 | 会以叉形发射能量。<br>能对敌人施加【标记】，或获得 [img:divineshield]。<br>被击杀时会爆炸。 |
| `ENEMY_SHARKY_DESC` | Its bite inflicts Bleed.<br>Takes bonus turns for each bleeding unit.<br>Focuses on bleeding units. | 会施加【出血】。<br>场上每有1个【出血】单位，就会获得奖励回合。<br>专门攻击【出血】的单位。 | 咬中会施加【出血】。<br>场上每有1个【出血】单位，就会获得奖励回合。<br>优先攻击【出血】的单位。 |
| `ENEMY_SLAG_DESC` | Does a ranged area attack. Spawns Edemas when damaged by a melee attack and Fly Swarms when damaged by a ranged attack. | 会进行远程区域攻击。被近身攻击命中时，会生成水肿；被远程攻击命中时，会产生一群苍蝇。 | 会进行远程区域攻击。被近身攻击伤害时，会生成水肿；被远程攻击伤害时，会产生一群苍蝇。 |
| `ENEMY_SPUNCAT_DESC` | Has a random class basic attack that inflicts a randomly assigned debuff. | 会随机使用某个职业的普通攻击，同时随机施加1个减益。 | 会随机获得某个职业的普通攻击，这个普通攻击会随机获得1个减益。 |
| `ENEMY_STACYNO_DESC` | Its melee attack inflicts Charm.<br>Can heal and grant All Stats Up to its allies. | 近身攻击会施加【洗脑】。<br>能治疗友方，同时令对方所有属性提升。 | 近身攻击会施加【洗脑】。<br>能治疗友方，同时令友方所有属性提升。 |
| `ENEMY_TENTICKLES_DESC` | Can attack any tile adjacent to water.<br>Teleports through water tiles. | 可以攻击跟水前后左右相邻的任意方格。<br>能在水方格之间传送。 | 可以攻击跟水前后左右相邻的任一方格。<br>能在水方格之间传送。 |
| `ENEMY_THROBSERVANT_DESC` | Ranged attacker that has a chance to destroy equipment and attach a parasite. Spawns Maggots. | 远程攻击单位，有一定几率摧毁装备，同时附上寄生体。会产生蛆。 | 远程攻击单位，有一定几率摧毁装备，同时附上寄生虫。会产生蛆。 |
| `ENEMY_TINYTUMOR_DESC` | Its melee attack causes cats it hits to lose 1 [img:con] permanently and has a chance to give them cancer. | 近身攻击打中的猫永久[img:con]-1，而且有一定几率令它得癌症。 | 近身攻击打中的猫永久 [img:con]-1，而且有一定几率令它得癌症。 |
| `ENEMY_TRACY_DESC` | Performs a spin attack.<br>Will try to counterattack with her left arm when hit. | 会进行旋转攻击。<br>被命中时，会用左手反击。 | 会进行旋转攻击。<br>被命中时，会用左臂反击。 |
| `ENEMY_WHISPERER_DESC` | Its ranged attack inflicts Bruise and -2 [img:spd] to enemies, and Brace and +2 [img:spd] to allies.<br>Its melee attack inflicts Charm. | 远程攻击会施加【瘀伤】，令敌人[img:spd]-2，令友方获得【招架】和[img:spd]+2。<br>近身攻击会施加【洗脑】。 | 远程攻击会施加【瘀伤】，令敌人 [img:spd]-2，令友方获得【招架】和 [img:spd]+2。<br>近身攻击会施加【洗脑】。 |
| `ENEMY_WHITERABBIT_NAME` | White Rabbit | 白兔 | 白兔子 |
| `ENEMY_YBLASTER_DESC` | Shoots at units that cross its path.<br>Gains +1 Damage at the end of its turn.<br>Moves away when in danger. | 如果有单位从它前后左右走过，它会射击。<br>它在回合结束时，伤害+1。<br>陷入危险时会拉开距离。 | 它会朝经过的单位射击。<br>它在回合结束时，伤害+1。<br>陷入危险时会拉开距离。 |
| `ENEMY_ZODIAC_DESC` | Will shoot at anything that moves!<br>Limited ammo. | 只要是会动的，他看见就会开枪！<br>子弹有限。 | 他只要看见有东西动，就会开枪！<br>子弹有限。 |
| `ENEMY_ZOMBIECAT_DESC` | Eats corpses and becomes stronger!<br>Taking damage weakens it and spawns poison food.<br>Undead. | 会吃尸体变强！<br>它受到伤害会变弱，同时生成有毒食物。<br>亡灵。 | 会吃尸体变强！<br>它受到伤害会变弱，同时生成有毒的食物。<br>亡灵。 |
| `ERRORMESSAGE_OUTDATED_SAVE` | This save file was last saved with a more recent version of the game ({version_file}). Loading it on this version ({version_current}) may cause unexpected issues.<br>Do you still want to attempt to load it? | 这个存档上次保存用的是{version_file}版本的游戏，比现在这个版本（{version_current}）更新。这个版本加载这个存档，有可能出现意外问题。<br>还是想加载吗？ | 这个存档上次保存时，游戏版本是{version_file}，比现在的版本（{version_current}）更新。加载这个存档可能会出问题。<br>还是想加载吗？ |
| `EVENT_ALARGEPOOP_REW8` | {catname} eagerly gobbles down large bites of the poop.<br><br>{His} insides swell and groan as {his} stomach reacts to the foul meal! | {catname}迫不及待地大口大口吃着大便。<br><br>{His}的胃开始有了反应，肚子搅动、胀了起来！ | {catname}迫不及待地大口大口吃着大便。<br><br>{His}胃里开始有了反应，肚子搅动、胀了起来！ |
| `EVENT_BAPHOMET_REW3` | [b]"HA HA HA."[/b]<br><br>Why did we do that exactly? | “哈，哈，哈。”<br><br>我们为什么这样来着？ | [b]“哈，哈，哈。”[/b]<br><br>我们为什么这样来着？ |
| `EVENT_BARBEDWIREFENCE_REW3` | {catname} tries to cut through the sharp wires, but gets tangled in the wire as it digs into {his} skin! | {catname}想划开锋利的铁丝，却被缠住了，铁丝勒进了{his}的肉！ | {catname}想划开锋利的铁丝，却被缠住了，铁丝勒进了{his}肉！ |
| `EVENT_BARBEDWIREFENCE_REW5_N` | {catname} tries to squeeze through the sharp barbed wire. They squirm their way through, although not unscathed. | {catname}想从带刺的铁丝间隙钻过去，费劲扭着身子才挤了进去，但身上没少挂彩 | {catname}想从带刺的铁丝间隙钻过去，费劲扭着身子才挤了进去，但身上没少挂彩。 |
| `EVENT_BEARTRAP_REW6` | {catname} skirts around the trap, and finds a release button on the other side! | {catname}绕开捕兽夹，发现另外一头有个施放按钮！ | {catname}绕开捕兽夹，发现另外一头有个解除按钮！ |
| `EVENT_BOTTLEOFVIPERBOOZE_REW3` | {catname} takes a gulp of the liquid and immediately begins convulsing as poison ravages {his} body. | {catname}猛灌了一大口，然后立刻开始抽搐，毒素疯狂破坏{his}的身体。 | {catname}猛灌了一大口，然后立刻开始抽搐，毒素疯狂破坏{his}身体。 |
| `EVENT_BROKENTV_REW1_N` | {catname} punches the screen, smashing the fragile glass.<br><br>They wince as the glass scratches them, but manages to pull out a sharp chunk of the display. | {catname}抬爪砸向屏幕，砸碎了玻璃。<br><br>彵划得龇牙咧嘴，但还是从屏幕上抠下了一块锋利的碎玻璃。 | {catname}抬爪砸向屏幕，砸碎了玻璃。<br><br>彵被划得龇牙咧嘴，但还是从屏幕上抠下了一块锋利的碎玻璃。 |
| `EVENT_BUTCHTUTORIAL_QUES` | Butch blocks your path!<br><br>Should you use brawn [img:str]<br>or brains [img:int] to get past him?<br><br>Check your stats<br>to see the odds of success! | 布奇拦在了你面前！<br><br>你是该用蛮力[img:str]硬闯，<br>还是用脑子[img:int]想办法过去？<br><br>先看一眼自己的属性，<br>心里有点数再下手！ | 布奇拦在了你面前！<br><br>你是该用蛮力 [img:str]硬闯，<br>还是用脑子 [img:int]想办法过去？<br><br>先看一眼自己的属性，<br>心里有点数再下手！ |
| `EVENT_BUTCHTUTORIAL_REW2` | {catname} points cleverly behind Butch, distracting him.<br><br>[i]"Well hello mr. fancy pants! You're lucky your [img:int] is so high or you'd be chewin' rocks!"[/i] | {catname}机灵地指了指布奇身后，转移了他的注意。<br><br>“小家伙挺聪明啊！要不是你[img:int]这么高，现在就让你在地上数牙了！” | {catname}机灵地指了指布奇身后，转移了他的注意。<br><br>“小家伙挺聪明啊！要不是你 [img:int]这么高，现在就让你在地上数牙了！” |
| `EVENT_CATSINHEAT_ALT_REW5_B_F` |  | 最糟糕的情况发生了……<br><br>{catname}变成了{his}自己的曾曾外祖母！<br><br>时间悖论追上了{catname}，先天缺陷把{him}的身体折腾得残破不堪！ | 最糟糕的情况出现了……<br><br>{catname}变成了自己的曾曾外祖母！<br><br>时间悖论追上了{catname}，先天缺陷把{him}的身体折腾得残破不堪！ |
| `EVENT_CATSINHEAT_ALT_REW5_B_M` |  | 最糟糕的情况发生了……<br><br>{catname}变成了{his}自己的曾曾祖父！<br><br>时间悖论追上了{catname}，先天缺陷把{him}的身体折腾得残破不堪！ | 最糟糕的情况出现了……<br><br>{catname}变成了自己的曾曾祖父！<br><br>时间悖论追上了{catname}，先天缺陷把{him}的身体折腾得残破不堪！ |
| `EVENT_CATSINHEAT_ALT_REW5_B_N` |  | 最糟糕的情况发生了……<br><br>{catname}变成了{his}自己的曾曾祖辈！<br><br>时间悖论追上了{catname}，先天缺陷把{him}的身体折腾得残破不堪！ | 最糟糕的情况出现了……<br><br>{catname}变成了自己的曾曾祖辈！<br><br>时间悖论追上了{catname}，先天缺陷把{him}的身体折腾得残破不堪！ |
| `EVENT_FROZENHUMANOID_NAME` | Frozen Humanoid | 冰封的人形 | 冰封的类人 |
| `EVENT_FRUITBASKET_REW1` | Warm juice from the fruit runs down {catname}'s chin as {he} devours the delicious fruit. | {catname}大口大口啃着美味的水果，温热的汁水留着满下巴都是。 | {catname}大口大口啃着美味的水果，温热的汁水流得满下巴都是。 |
| `EVENT_FRUITBASKET_REW12` | {catname} picks up one of the strange fruits, and it rots in {his} paws!<br><br>{catname} jumps back in fear as the whole basket begins to rapidly decompose! | {catname}拿起了一颗奇怪的水果，结果它直接烂在在爪子里了！<br><br>整篮水果也开始飞快腐烂，吓得{catname}猛地跳开了！ | {catname}拿起了一颗奇怪的水果，结果它直接烂在爪子上了！<br><br>整篮水果也开始飞快腐烂，吓得{catname}猛地跳开了！ |
| `EVENT_FRUITBASKET_REW1_N` | Warm juice from the fruit runs down {catname}'s chin as they devour the delicious fruit. | {catname}大口大口啃着美味的水果，温热的汁水留着满下巴都是。 | {catname}大口大口啃着美味的水果，温热的汁水流得满下巴都是。 |
| `EVENT_GIANTSLEEPINGSHARK_REW6` | {catname} runs past the shark and finds {himself} overlooking the next battle, giving the party the opportunity to ambush! | {catname}从鲨鱼旁边溜过去，正好瞧见了下一场战斗的场面，给了队伍发起伏击的机会！ | {catname}从鲨鱼旁边跑了过去，刚好发现了个好地方，能够看清下一场战斗的位置，让队伍有了先下手的机会！ |
| `EVENT_GRATINGINTHEFLOOR_REW1` | {catname} breaks the hatch open, and sneaks inside... {catname} leads the cats through a secret entrance to the next area, giving them the element of surprise! | {catname}砸开格栅，悄悄进去了……{catname}领着其他猫，钻过暗道，没想到进了下一个区域！ | {catname}砸开格栅，悄悄进去了……{catname}领着其他猫，钻进暗道，得到了偷袭的机会！ |
| `EVENT_HAPPENING_ERUPTION_REW` | Hot lava flows from a huge mound not far away! Molten debris flies through the air and dark clouds billow forth from the Earth's maw! | 不远处，一座巨大的土包涌出了熔岩！灼热的岩浆四处飞溅，大地张开巨大的裂口，冒出了滚滚的黑烟！ | 不远处，一座巨大的土包涌出了岩浆！灼热的岩浆四处飞溅，大地张开巨大的裂口，冒出了滚滚的黑烟！ |
| `EVENT_HOLEINTHEEARTH_THROW_ANSW` | Throw in a random item | 随便丢件东西下去 | 随机丢一件东西下去 |
| `EVENT_HUMANSKIN_REW9` | {catname} walks around the strange husk but doesn't see anything worth taking. | {catname}绕着那快古怪的皮转了一圈，没看到什么值得拿走的东西。 | {catname}绕着那块古怪的皮转了一圈，没看到什么值得拿走的东西。 |
| `EVENT_JACK_NOTENOUGHMONEY` | [i]"You don't even have enough for that!<br><br>Nona says it's mean to get my hopes up."[/i] | “你都没多少钱给我！<br><br>阿婆说，这样骗人可不好。” | “你钱都没带够！<br><br>阿婆说，这样骗人可不好。” |
| `EVENT_LOCKET_REW8` | As {catname} inspects the locket, a small shard of the metal breaks off into the flesh of {his} paw!<br><br>{catname} tries to pull it out but it is stuck fast. | {catname}来回观察吊坠，一小片金属扎进了{his}的爪子！<br><br>{catname}想把它抠出来，可是卡得死死的，怎么都抠不出来。 | {catname}来回观察吊坠，一小片金属扎进了{his}爪子！<br><br>{catname}想把它抠出来，可是卡得死死的，怎么都抠不出来。 |
| `EVENT_MONKEYPAW_WISH1_REW` | {catname} feels {his} body swell as {he} grows larger and larger... So big {he} can barely move! | {catname}感觉身体开始膨胀，大了一圈一圈……大到{he}都快动不了了！ | {catname}感觉身体开始膨胀，大了一圈又一圈……大到{he}都快动不了了！ |
| `EVENT_MONKEYPAW_WISH1_REW_N` | {catname} feels their body swell as they grow larger and larger... So big they can barely move! | {catname}感觉身体开始膨胀，大了一圈一圈……大到彵都快动不了了！ | {catname}感觉身体开始膨胀，大了一圈又一圈……大到彵都快动不了了！ |
| `EVENT_MONKEYPAW_WISH2_REW` | {catname} feels {his} skin and organs begin to boil as {his} dna is scrambles into horrific concoctions! | {catname}感觉自己的皮肤和内脏像沸水一样滚了起来，{his}的基因被重新组装成了一副可怕的样子！ | {catname}感觉自己的皮肤和内脏像沸水一样滚了起来，{his}基因被重新组装成了一副可怕的样子！ |
| `EVENT_MYSTERIOUSCAVE_REW2` | {catname} hears a familiar voice echoing through the cave as {he} enters, a calming influence as {he} navigates deeper into the cave... | {catname}刚一进去，就听见洞里回荡着一个熟悉的声音。听着这声音，{he}莫名安下心来，继续往洞走去…… | {catname}刚一进去，就听见洞里回荡着一个熟悉的声音。听着这声音，{he}莫名安下心来，继续往洞里走去…… |
| `EVENT_MYSTERIOUSCRATER_REW4` | As {catname} descends into the crater, {he} is attacked by a giant Amoeba and a swarm of its babies! | {catname}正往坑里下，冷不防被一只巨型变形虫和一群幼虫们围攻了！ | {catname}正往坑里下，冷不防被一只巨型变形虫和一群小变形虫围攻了！ |
| `EVENT_MYSTERIOUSJAR_REW1_CATERPILLAR` | It's a caterpillar! | 是条毛毛虫！ | 是个毛毛虫！ |
| `EVENT_MYSTERIOUSJAR_REW1_CROW` | It's a crow! | 是只乌鸦！ | 是个乌鸦！ |
| `EVENT_MYSTERIOUSJAR_REW1_SNAKE` | It's a snake! | 是条蛇！ | 是个蛇！ |
| `EVENT_MYSTERIOUSJAR_REW1_SQUIRREL` | It's a squirrel! | 是只松鼠！ | 是个松鼠！ |
| `EVENT_MYSTERIOUSJAR_REW1_TOAD` | It's a toad! | 是只蟾蜍！ | 是个蛤蟆！ |
| `EVENT_MYSTERIOUSJAR_REW1_TURTLE` | It's a turtle! | 是只乌龟！ | 是个乌龟！ |
| `EVENT_MYSTERIOUSMACHINE_BAD_NAME` | Mysterious Machine is working bad | 神秘机器运转异常 | 神秘的机器运转异常 |
| `EVENT_MYSTERIOUSMACHINE_GOOD_NAME` | Mysterious Machine is working good | 神秘机器运转正常 | 神秘的机器运转正常 |
| `EVENT_MYSTERIOUSMACHINE_NAME` | Mysterious Machine | 神秘机器 | 神秘的机器 |
| `EVENT_OLDCAN_REW4` | {catname} pauses briefly after opening the can before tossing it down.<br><br>{His} senses feel dulled as the warm liquid begins to foam in {his} mouth. {catname} lets out a loud burp. | {catname}打开易拉罐后停了一下，接着仰头把里面的东西灌了下去。<br><br>{His}的感觉渐渐发钝，温热的液体在{his}嘴里开始出现泡沫。{catname}打了个响嗝。 | {catname}打开易拉罐后停了一下，接着仰头把里面的东西灌了下去。<br><br>{His}感觉渐渐迟钝，温热的液体在{his}嘴里开始出现泡沫。{catname}打了个响嗝。 |
| `EVENT_PILLBOTTLE_REW3` | {catname} opens the bottle and finds a strange looking pill inside.<br><br>Without hesitating {he} swallows it. {catname} feels an odd sensation...<br><br>{catname} got two random bad statuses! | {catname}打开瓶子，里面是一颗药，看着很奇怪。<br><br>{he}想都没想就吞了下去。{catname}身上有种奇怪的感觉……<br><br>{catname}获得了两个负面状态！ | {catname}打开瓶子，里面是一颗药，看着很奇怪。<br><br>{he}想都没想就吞了下去。{catname}身上有种奇怪的感觉……<br><br>{catname}随机获得了两个负面状态！ |
| `EVENT_SMALLBIRD_REW7` | Attempting to charm the little bird, {catname} holds out a few coins in his paw.<br><br>The bird snatches them away before {he} can react! | {catname}想哄住小鸟，伸出爪子，爪上有几块钱。<br><br>可鸟儿一下子就把钱叼走了，{he}都没反应过来，！ | {catname}想哄住小鸟，伸出爪子，爪上有几块钱。<br><br>可鸟儿一下子就把钱叼走了，{he}都没反应过来！ |
| `EVENT_SNEAKBY_ANSW` | Sneak by | 悄悄溜走 | 悄悄溜过去 |
| `EVENT_STEVENFETUS_QUES` | A small fetus floats before {catname} with an inquisitive look on its face.<br><br>Its inky black figure feels familiar somehow, but {catname} can't remember why. | 一个小胚胎飘在{catname}眼前，一脸好奇。<br><br>{catname}觉得那黑乎乎的身影莫名亲切，却想不明白为什么。 | 一个小胚胎飘在{catname}眼前，一脸好奇。<br><br>{catname}觉得那黑乎乎的身影莫名眼熟，却想不起来在哪里见过。 |
| `EVENT_STRANGEFLOWERS_REW7` | When the delicate petals are bruised and cut, a powerful fragrance fills {his} lungs.<br><br>{catname} blinks, then stumbles back as a wave of drowsiness overtakes {him}... | 娇嫩的花瓣被撕得粉碎，浓郁的香气灌进了{his}的肺。<br><br>{catname}眨了眨眼，只觉得困意像浪一样涌了上来，一个趔趄仰了过去…… | 娇嫩的花瓣被撕得粉碎，浓郁的香气灌进了{his}肺里。<br><br>{catname}眨了眨眼，只觉得困意像浪一样涌了上来，一个趔趄仰了过去…… |
| `EVENT_STRANGEFLOWERS_REW8` | As {catname} lashes out at the plant, it strikes back!<br><br>A thorny stem wraps around {his} outstretched arm and {he} jumps back, howling in pain. | {catname}朝那株怪花扑了过去，结果它竟然还手！<br><br>带刺的花茎缠上{his}的胳膊，扎得猫惨叫一声猛地跳开了。 | {catname}朝那株怪花扑了过去，结果它竟然还手！<br><br>带刺的花茎缠上{his}胳膊，扎得猫惨叫一声猛地跳开了。 |
| `EVENT_STRAYCAT_ALT_REW6` | The stray puts up little fight and crumples to the ground dead.<br><br>Looking down at the corpse, {catname} has a brief moment of recognition, then {his} eyes glaze over.<br><br>{catname} has killed their own great grandfather! {He} feels {his} existence fading... | 那只流浪猫几乎没怎么反抗，就软倒在地上断了气。<br><br>{catname}低头看着尸体，突然认出了那是谁，{his}眼神瞬间呆滞。<br><br>{catname}竟然杀了自己的老祖宗！{He}感觉自己正在一点点消失…… | 那只流浪猫几乎没怎么反抗，就软倒在地上断了气。<br><br>{catname}低头看着尸体，突然认出了那是谁，{his}眼神瞬间呆滞。<br><br>{catname}竟然杀了自己的曾祖父！{He}感觉自己正在一点点消失…… |
| `EVENT_STRAYCAT_ALT_REW6_N` | The stray puts up little fight and crumples to the ground dead.<br><br>Looking down at the corpse, {catname} has a brief moment of recognition, then their eyes glaze over.<br><br>{catname} has killed their own great grandfather! They feel their existence fading... | 那只流浪猫几乎没怎么反抗，就软倒在地上断了气。<br><br>{catname}低头看着尸体，突然认出了那是谁，彵的眼神瞬间呆滞。<br><br>{catname}竟然杀了自己的老祖宗！彵感觉自己正在一点点消失…… | 那只流浪猫几乎没怎么反抗，就软倒在地上断了气。<br><br>{catname}低头看着尸体，突然认出了那是谁，彵的眼神瞬间呆滞。<br><br>{catname}竟然杀了自己的曾祖父！彵感觉自己正在一点点消失…… |
| `EVENT_TALLGRASS_REW6` | As {he} carefully chews the tender blades, the grass begins spreading around {him}, engulfing the party in fragrant flowers! | {he}细细嚼着嫩草，草丛开始向四面蔓延，让所有猫置身于芬芳的花海，！ | {he}细细嚼着嫩草，草丛开始向四面蔓延，让所有猫置身于芬芳的花海！ |
| `EVENT_TRACY_REW16` | [i]"Uh… Here. Have these."[/i] | “呃……来，这几个给你！” | “呃……来，这几个给你。” |
| `EVENT_TRACY_REW2` | {catname} gets a random stat down… Temporarily. | {catname}有一项属性被削弱了……只是暂时的。 | {catname}随机有一项属性变弱了……只是暂时的。 |
| `EVENT_TRACY_REW3B` | [i]"Here, have some food."[/i] | <b>“来，吃点儿东西。”</b> | [b]“来，吃点儿东西。”[/b] |
| `EVENT_TRACY_REW4` | {catname} gets a random stat up… Temporarily. | {catname}有一项属性变强了……只是暂时的。 | {catname}随机有一项属性变强了……只是暂时的。 |
| `EVENT_WALLOFCATS_NAME` | Wall of cats | 猫尸墙 | 猫墙 |
| `EVENT_WATCHINGEYEBALLS_REW7` | The cats look directly at the eyes, no one wanting to move first. Their eyes begin to water in pain as they resist the urge to blink.<br><br>No one says anything but together the cats all turn and run in terror! | 猫咪们直直看着那些“眼珠子”，谁也不敢先动，强忍着不眨眼，眼睛疼得直流泪。<br><br>谁也没说什么，但几只不约而同转身就跑，一个个都吓得不轻 | 猫咪们直直看着那些“眼珠子”，谁也不敢先动，强忍着不眨眼，眼睛疼得直流泪。<br><br>谁也没说什么，但几只不约而同转身就跑，一个个都吓得不轻。 |
| `EVENT_WEIRDEGG_QUES_N` | {catname} finds a strange egg. It is larger than any normal egg they have seen before.<br><br>It appears to be quivering slightly, although that might be an illusion. | {catname}发现了一颗奇怪的蛋，比彵没见过这么大的蛋。<br><br>那颗蛋好像在微微发颤，不过也可能是彵眼花了。 | {catname}发现了一颗奇怪的蛋，彵没见过这么大的蛋。<br><br>那颗蛋好像在微微发颤，不过也可能是彵眼花了。 |
| `EVENT_WHEEZIES_ANSW` | Wheezies | 蔫蔫 | 病病 |
| `FAMILIAR_FLESHLAD_DESC` | Gains an extra attack per turn each time it takes damage.<br>Gains Speed at the end of its turn. | 每受到一次伤害，一回合内的攻击次数就会+1。<br>它的回合结束时，速度+1。 | 每受到一次伤害，每回合的攻击次数就会+1。<br>它的回合结束时，速度+1。 |
| `FAVOR_GRINDER_UPGRADE` | Recovers more stuff from lost runs. | 冒险失败时，能留住更多东西。 | 冒险失败时，能帮你找回更多东西。 |
| `FURNITURE_DESC_SMALL_KNOCKER` |  | 牛顿摆 |  |
| `FURNITURE_NAME_OBJECT_BOOKS1` | Books A | 几本书 ·一 | 几本书·一 |
| `FURNITURE_NAME_OBJECT_BOOKS2` | Books B | 几本书 ·二 | 几本书·二 |
| `FURNITURE_NAME_OBJECT_BOOKS3` | Books C | 几本书 ·三 | 几本书·三 |
| `FURNITURE_NAME_OBJECT_BOOKS4` | Books D | 几本书 ·四 | 几本书·四 |
| `FURNITURE_NAME_OBJECT_CATTREE1` | Cat Tree A | 猫爬架 ·一 | 猫爬架·一 |
| `FURNITURE_NAME_OBJECT_CATTREE2` | Cat Tree B | 猫爬架 ·二 | 猫爬架·二 |
| `FURNITURE_NAME_OBJECT_CATTREE3` | Cat Tree C | 猫爬架 ·三 | 猫爬架·三 |
| `FURNITURE_NAME_OBJECT_CRATE` | Crate | 板条箱 | 木箱 |
| `FURNITURE_NAME_OBJECT_ELECTRONICS_MICROWAVE` | Microwave A | 微波炉 ·一 | 微波炉·一 |
| `FURNITURE_NAME_OBJECT_ELECTRONICS_MICROWAVE2` | Microwave B | 微波炉 ·二 | 微波炉·二 |
| `FURNITURE_NAME_OBJECT_ELECTRONICS_MICROWAVE3` | Microwave C | 微波炉 ·三 | 微波炉·三 |
| `FURNITURE_NAME_OBJECT_JAR_HEAD1` | Head In Jar A | 罐中的头 ·一 | 罐中的头·一 |
| `FURNITURE_NAME_OBJECT_JAR_HEAD2` | Head In Jar B | 罐中的头 ·二 | 罐中的头·二 |
| `FURNITURE_NAME_OBJECT_STATUE_BUDDAH` | Laughing Buddha Statue | 弥勒佛像 | 笑面佛像 |
| `FURNITURE_NAME_SET_ANGELIC_TABLE` | Angelic Table A | 天使桌子 ·一 | 天使桌子·一 |
| `FURNITURE_NAME_SET_ANGELIC_TABLE2` | Angelic Table B | 天使桌子 ·二 | 天使桌子·二 |
| `FURNITURE_NAME_SET_CAT_TABLE` | Cat Table A | 猫咪桌子 ·一 | 猫咪桌子·一 |
| `FURNITURE_NAME_SET_CAT_TABLE2` | Cat Table B | 猫咪桌子 ·二 | 猫咪桌子·二 |
| `FURNITURE_NAME_SET_CRYSTAL_DRESSER` | Crystal Dresser A | 水晶斗柜 ·一 | 水晶斗柜·一 |
| `FURNITURE_NAME_SET_CRYSTAL_DRESSER2` | Crystal Dresser B | 水晶斗柜 ·二 | 水晶斗柜·二 |
| `FURNITURE_NAME_SET_CUTE_SIDETABLE` | Cute Side Table A | 可爱边几 ·一 | 可爱边几·一 |
| `FURNITURE_NAME_SET_CUTE_SIDETABLE2` | Cute Side Table B | 可爱边几 ·二 | 可爱边几·二 |
| `FURNITURE_NAME_SET_ELEGANT_DRESSER` | Elegant Dresser A | 典雅斗柜 ·一 | 典雅斗柜·一 |
| `FURNITURE_NAME_SET_ELEGANT_DRESSER2` | Elegant Dresser B | 典雅斗柜 ·二 | 典雅斗柜·二 |
| `FURNITURE_NAME_SET_ELEGANT_SIDETABLE` | Elegant Side Table A | 典雅边几 ·一 | 典雅边几·一 |
| `FURNITURE_NAME_SET_ELEGANT_SIDETABLE2` | Elegant Side Table B | 典雅边几 ·二 | 典雅边几·二 |
| `FURNITURE_NAME_SET_GUTS_LAMP` | Guts Lamp A | 内脏灯 ·一 | 内脏灯·一 |
| `FURNITURE_NAME_SET_GUTS_LAMP2` | Guts Lamp B | 内脏灯 ·二 | 内脏灯·二 |
| `FURNITURE_NAME_SET_GUTS_SIDETABLE` | Guts Side Table A | 内脏边几 ·一 | 内脏边几·一 |
| `FURNITURE_NAME_SET_GUTS_SIDETABLE2` | Guts Side Table B | 内脏边几 ·二 | 内脏边几·二 |
| `FURNITURE_NAME_SET_MONSTER_SUSPENDEDSHELF` | Suspended Monster Shelf A | 怪物悬空置物架 ·一 | 怪物悬空置物架·一 |
| `FURNITURE_NAME_SET_MONSTER_SUSPENDEDSHELF2` | Suspended Monster Shelf B | 怪物悬空置物架 ·二 | 怪物悬空置物架·二 |
| `FURNITURE_NAME_SET_MONSTER_TABLE` | Monster Table A | 怪物桌子 ·一 | 怪物桌子·一 |
| `FURNITURE_NAME_SET_MONSTER_TABLE2` | Monster Table B | 怪物桌子 ·二 | 怪物桌子·二 |
| `FURNITURE_NAME_SET_MUSHROOM_STOOL` | Mushroom Stool A | 蘑菇凳子 ·一 | 蘑菇凳子·一 |
| `FURNITURE_NAME_SET_MUSHROOM_STOOL2` | Mushroom Stool B | 蘑菇凳子 ·二 | 蘑菇凳子·二 |
| `FURNITURE_NAME_SET_MUSHROOM_STOOL3` | Mushroom Stool C | 蘑菇凳子 ·三 | 蘑菇凳子·三 |
| `FURNITURE_NAME_SET_MUSHROOM_SUSPENDEDSHELF` | Suspended Mushroom Shelf A | 蘑菇悬空置物架 ·一 | 蘑菇悬空置物架·一 |
| `FURNITURE_NAME_SET_MUSHROOM_SUSPENDEDSHELF2` | Suspended Mushroom Shelf B | 蘑菇悬空置物架 ·二 | 蘑菇悬空置物架·二 |
| `FURNITURE_NAME_SET_MUSHROOM_TABLE` | Mushroom Table B | 蘑菇桌子 ·二 | 蘑菇桌子·二 |
| `FURNITURE_NAME_SET_MUSHROOM_TABLE1` | Mushroom Table A | 蘑菇桌子 ·一 | 蘑菇桌子·一 |
| `FURNITURE_NAME_SET_RUSTIC_SHELF` | Suspended Rustic Shelf A | 乡村风悬空置物架 ·一 | 乡村风悬空置物架·一 |
| `FURNITURE_NAME_SET_RUSTIC_SUSPENDEDSHELF` | Suspended Rustic Shelf B | 乡村风悬空置物架 ·二 | 乡村风悬空置物架·二 |
| `FURNITURE_NAME_SET_WOODEN_SHELF` | Wooden Shelf A | 木头置物架 ·一 | 木头置物架·一 |
| `FURNITURE_NAME_SET_WOODEN_SHELF2` | Wooden Shelf B | 木头置物架 ·二 | 木头置物架·二 |
| `FURNITURE_NAME_SMALL_JAR_DISEASES` | Jar of Diseases | 一罐疾病 | 一罐病菌 |
| `FURNITURE_NAME_WALLMOUNTED_MASK_HOCKY` | Hockey Mask | 曲棍球面罩 | 冰球面罩 |
| `FURNITURE_NAME_WALLMOUNTED_PICTURE_KEITH` | Framed Keith Haring | 凯斯·哈林 | 凯斯·哈林风格挂画 |
| `HOUSE_CAT_INFO_CON_DESC` | Constitution affects max health and post-combat regen. | 体质影响生命上限和生命在战场之外的自然恢复。 | 体质影响生命上限，也影响生命在战斗结束之后的自然恢复。 |
| `HOUSE_CAT_INFO_INT_DESC` | Intelligence affects mana regen. | 智力影响魔能的自然恢复。 | 智力影响魔能自然恢复。 |
| `HOUSE_INTERSTITIAL_BREED_PG` | {Catname1} {gendericon1} got together with {Catname2} {gendericon2}... | {Catname1}{gendericon1}想和{Catname2}{gendericon2}干一场…… | {Catname1}{gendericon1}和{Catname2}{gendericon2}凑在了一起…… |
| `HOUSE_INTERSTITIAL_FIGHT` | {Catname1} started a fight with {Catname2}! | {Catname1}和{Catname2}打起来了！ | {Catname1}挑衅{Catname2}，两只猫打起来了！ |
| `HOUSE_TRASH_SUBTITLE` | (will be emptied at <br>the end of the day) | （会在一天结束时清空） | （会在一天结束清空） |
| `ITEM_22RIFLE_DESC` | Use: Fire a shot anywhere. | 使用：向你视线之内的任意位置开枪。 | 使用：向任意位置开枪。 |
| `ITEM_BIBLE_DESC` | Use: Cleanse one stack of a random debuff from a unit at melee range. <br>Passive: Your heals heal for 1 extra. | 使用：随机清除近身范围1个单位身上的1层减益。<br>被动：你的治疗效果+1。 | 使用：清除近身范围1个单位身上的1层减益，清除的减益随机。<br>被动：你的治疗效果+1。 |
| `ITEM_BIRDFEED_DESC` | +50% chance for an extra bird to spawn at the start of each battle. | 每场战斗开始时，额外生成1个鸟的几率+50%。 | 每场战斗开始时，额外出现1个鸟的几率+50%。 |
| `ITEM_BLACKSHARD_DESC` | Use: Absorb a unit with {aux} or less health to power this item up.<br>Transforms after 20 absorptions.<br>[s:.7](Saves its power across multiple runs.)[/s]<br>[s:.7](Usable once per battle.)[/s] | 使用：吸收生命不高于{aux}的1个单位，来给这个物品【蓄能】。<br>吸收20次后会变形。<br>[s:.7]（它的能量不会因为冒险结束而消失）[/s]<br>[s:.7]（每场战斗可以用1次）[/s] | 使用：吸收生命不高于{aux}的1个单位，来给这个物品积蓄能量。<br>吸收20次后会变形。<br>[s:.7]（它的能量不会因为冒险结束而消失）[/s]<br>[s:.7]（每场战斗可以用1次）[/s] |
| `ITEM_BLOODYBAGOFGLASS_NAME` | Bloody Bag of Glass | 带血的一袋玻璃 | 带血的一袋玻璃碴 |
| `ITEM_BROKENMIRROR_NAME` | Broken Mirror | 碎镜子 | 破镜子 |
| `ITEM_BUBBLEBOY_FIXED_DESC` | Use: Throw a bubble with Wind and Water Element that inflicts Confusion. | 使用：投掷一个带风系和水元素的泡泡，对目标施加【混乱】。 | 使用：投掷一个带风元素和水元素的泡泡，对目标施加【混乱】。 |
| `ITEM_BURNINGCOAL_DESC` | Use: A lobbed attack that inflicts Burn 2 and +2 [img:spd].<br>Passive: Gain Burn 1 and +2 [img:spd] at the start of each turn. | 使用：抛射攻击，施加2层【灼烧】，同时[img:spd]+2。<br>被动：每个回合开始时，你获得1层【灼烧】，[img:spd]+2。 | 使用：抛射攻击，施加2层【灼烧】，同时 [img:spd]+2。<br>被动：每个回合开始时，你获得1层【灼烧】，[img:spd]+2。 |
| `ITEM_CANCER_DESC` | At the end of each battle, gain -1 to three random stats, then gain a mutation. | 每场战斗结束时，随机3项属性分别-1，然后获得1项突变。 | 每场战斗结束时，随机降低3次属性，每次有1项-1，然后获得1项突变。 |
| `ITEM_CHARONSOBAL_DESC` | +6 corpse health. Spawn a Charmed Reaper when you are downed. | 尸体耐久+6。你倒地时，生成1个【洗脑】的死神。 | 尸体耐久+6。你倒地时，生成1个【洗脑】的讨命鬼。 |
| `ITEM_CHILDSSKULL_DESC` | Your basic attack is a weak tear shot. You can use your basic attack 3 extra times each turn. | 你的普通攻击变成1滴很弱的眼泪。你每个回合可以额外使用1次普通攻击。 | 你的普通攻击变成1滴很弱的眼泪。你每个回合可以额外使用3次普通攻击。 |
| `ITEM_CURSEDHAIRBALL_DESC` | Your basic attack inflicts Poison 2. Start each battle with Poison 1. | 你的普通攻击施加2层【中毒】。每场战斗开始时，自带3层【中毒】。 | 你的普通攻击施加2层【中毒】。每场战斗开始时，自带1层【中毒】。 |
| `ITEM_EMPTYHAND_DESC` | Use: Gain +3 [img:shield] for each empty armor slot you have.<br>When this breaks, gain +1 [img:con] permanently. | 使用：你每有1个防具栏位是空的，就[img:shield]+3。<br>这件物品损坏时，[img:con]永久+1。 | 使用：你每有1个防具栏位是空的，就 [img:shield]+3。<br>这件物品损坏时， [img:con]永久+1。 |
| `ITEM_FEATHER_DESC` | Take your turn earlier. | 你的行动次序提前。 | 你的回合提前。 |
| `ITEM_FURNITUREBOX_DESC` | Breaks when [img:shield] is depleted.<br>Becomes a random piece of furniture when you return home. | [img:shield]耗尽时，这个会损坏。<br>回到家里时，会随机变成1件家具。 | [img:shield]耗尽时，这个东西会损坏。<br>回到家里时，会随机变成1件家具。 |
| `ITEM_FURNITUREBOX_RARE_DESC` | Breaks when [img:shield] is depleted.<br>Becomes a random piece of rare furniture when you return home. | [img:shield]耗尽时，这个会损坏。<br>回到家里时，会随机变成1件稀有的家具。 | [img:shield]耗尽时，这个东西会损坏。<br>回到家里时，会随机变成1件稀有的家具。 |
| `ITEM_GNARLEDCLAW_NAME` | Gnarled Claw | 粗糙的爪子 | 扭曲的爪子 |
| `ITEM_HEAVYMACE_DESC` | Use: A melee attack with Knockback 2 that deals damage equal to your [img:str].<br>Cleaves and deals double damage to units with [img:shield]. | 使用：近身攻击，击退2格，伤害数值等于自身的[img:str]。<br>狠剁，对有[img:shield]的单位伤害增大1倍。 | 使用：近身攻击，击退2格，伤害数值等于自身的 [img:str]。<br>如果目标有 [img:shield]，就狠剁，造成双倍伤害。 |
| `ITEM_JITTE_DESC` | Use: A melee attack that deals damage equal to half your [img:str] rounded up, inflicts Weakness 1, and gives you +1 [img:str] and +1 HP on hit. | 使用：近身攻击，造成的伤害等于自身[img:str]的一半（向上取整），施加1层【虚弱】。命中时，你[img:str]+1，恢复1点生命。 | 使用：近身攻击，造成的伤害等于自身 [img:str]的一半（向上取整），施加1层【虚弱】。命中时，你 [img:str]+1，恢复1点生命。 |
| `ITEM_KNIGHT_DESC` | Use: Jump in an L shape. | 使用：按“日”字的对角线斜跳两格。 | 使用：按“日”字的对角线斜跳。 |
| `ITEM_LEARNABILITY_DESC` | Use to immediately teach a cat the active ability: {str_aux_active_name} | 可以用来立刻教会猫咪这个主动能力：{str_aux_active_name}<br><br>{str_aux_active_desc} | 可以用来立刻教会猫咪主动能力“{str_aux_active_name}” |
| `ITEM_LEARNDISORDER_DESC` | Use to immediately give a cat the disorder: {str_aux_passive_name} | 可以用来让猫咪立刻获得这个毛病：{str_aux_passive_name}<br><br>{str_aux_passive_desc} | 可以用来让猫咪立刻获得这个毛病“{str_aux_passive_name}” |
| `ITEM_LEARNPASSIVE_DESC` | Use to immediately teach a cat the passive ability: {str_aux_passive_name} | 可以用来立刻教会猫咪这个被动能力：{str_aux_passive_name}<br><br>{str_aux_passive_desc} | 可以用来立刻教会猫咪这个被动能力“{str_aux_passive_name}” |
| `ITEM_MINIJETPACK_DESC` | Use: Fly to a random tile within a target area. If you land on a unit, explode dealing 5 damage in an area (including to yourself). | 使用：随机飞到目标区域内的一格。如果落在单位身上，那么爆炸，对1片区域（包括你自己）造成5点伤害。 | 使用：随机飞到目标区域内的1个方格。如果落到单位身上，那么爆炸，对自己和1片区域内的单位造成5点伤害。 |
| `ITEM_MISSINGNIPPLE_NAME` | Missing Nipple | 奶头 | 少了的奶头 |
| `ITEM_NAILBOARD_DESC` | Use: A wide melee attack. | 使用：近身范围攻击。 | 使用：近身横扫攻击。 |
| `ITEM_NUCLEARKNIFE_GLOWING_NAME` | Nuclear Knife (Glowing) | 核能小刀（发光） | 核能匕首（发光） |
| `ITEM_PETRIFIEDPOOP_DESC` | Familiars you spawn gain +2 [img:shield]. | 你召唤的跟班[img:shield]+2。 | 你召唤的跟班 [img:shield]+2。 |
| `ITEM_PRAYERCARD_DESC` | 33% chance to gain +1 [img:divineshield] each time you take damage. | 你每次受到伤害时，有33%的几率[img:divineshield]+1。 | 你每次受到伤害时，有33%的几率 [img:divineshield]+1。 |
| `ITEM_PURPLEDRINK_DESC` | Use: Heal 2 HP, gain 2 mana and +1 [img:shield].<br>[s:.7](Usable once per battle.)[/s] | 使用：恢复2点生命，魔能+2，同时[img:shield]+1。<br>[s:.7]（每场战斗可以用1次）[/s] | 使用：恢复2点生命，魔能+2，同时 [img:shield]+1。<br>[s:.7]（每场战斗可以用1次）[/s] |
| `ITEM_PUZZLEBOX_NAME` | Puzzle Box | 魔方盒子 | 机关魔盒 |
| `ITEM_RAZORBLADE_DESC` | Use: Take 5 damage and gain +2 [img:str] and +2 [img:dex]. | 使用：受到5点伤害，同时[img:str]+2、[img:dex]+2。 | 使用：受到5点伤害，同时 [img:str]+2、[img:dex]+2。 |
| `ITEM_REDPILL_DESC` | Use: 50% chance to get Chungus (+4 [img:con]), otherwise take 8 damage. | 使用：有50%的几率获得大春哥（[img:con]+4），不然就受到8点伤害。 | 使用：有50%的几率获得大春哥（ [img:con]+4），不然就受到8点伤害。 |
| `ITEM_ROUNDWORM_DESC` | Units that contact you get knocked back 5 tiles. | 单位接触你时会被击退5格。 | 单位接触你时，会被击退5格。 |
| `ITEM_RUBBERCEMENT_DESC` | Your projectiles bounce to another enemy within 2 tiles. | 你的投射物会弹到2格之内的另一个敌人身上。 | 你的投射物命中之后会弹向2格之内的另一个敌人身上。 |
| `ITEM_SACREDHEART_DESC` | +1 Damage. Emit 2 Sparkles when you use your basic attack. | 伤害+1。你使用普通攻击时会放出2道【闪光】。 | 伤害+1。你使用普通攻击时，会放出2道【闪光】。 |
| `ITEM_SIGNALAMPLIFIER_DESC` | Place it on a floating head inside The Rift.<br>Spawn a random robot miniboss with Madness at the end of the first round.<br>Use: Energize all robots and give yourself All Stats Up. | 把它放到裂隙里面一个浮空的头上。<br>第一轮结束时，随机生成1个【癫狂】的机器人小头目。<br>使用：给所有机器人供能，同时令你所有属性提升。 | 把它放到裂隙里面一个浮空的头上。<br>第一轮结束时，随机生成1个【癫狂】的机器人小头目。<br>使用：给所有机器人充电，同时令你所有属性提升。 |
| `ITEM_SKULLOFGLORG_DESC` | Your spells cost -1 mana for each parasite you have equipped. | 你装备了几个寄生体，你法术的魔能耗费就减几。 | 你装备了几个寄生虫，你法术的魔能耗费就减几。 |
| `ITEM_SNAKEEYES_DESC` | While you are at exactly 2 HP, you have +222 [img:lck] | 你的生命刚好是2时，你[img:lck]+222。 | 你的生命刚好是2时，你 [img:lck]+222。 |
| `ITEM_SOULCLAW_NAME` | Soul Claw | 灵魂爪 | 魂爪 |
| `ITEM_SOULDAGGERCHARGED_DESC` | Use: A melee attack with Lifesteal. If this weapon damages an allied cat, gain one of their spells at random in your bonus ability slot.<br>Loses its charge at the end of the battle. | 使用：近身攻击，附带【吸血】。如果这个武器伤害到友方猫咪，那么你的奖励能力会随机获得对方的1个法术。<br>本场战斗结束时，失去蓄能。 | 使用：近身攻击，附带【吸血】。如果这个武器伤害到友方猫咪，那么你的奖励能力栏位会随机获得对方的1个法术。<br>本场战斗结束时，失去蓄能。 |
| `ITEM_SOULDAGGER_DESC` | Use: A melee attack. If this weapon damages an allied cat, gain one of their spells at random in your bonus ability slot.<br>If this weapon downs an ally it becomes Charged for the rest of the battle. | 使用：近身攻击。如果这个武器伤害到友方猫咪，那么你的奖励能力会随机获得对方的1个法术。<br>如果这个武器击倒友方，那么本场战斗期间它会处于【蓄能】状态。 | 使用：近身攻击。如果这个武器伤害到友方猫咪，那么你的奖励能力栏位会随机获得对方的1个法术。<br>如果这个武器击倒友方，那么本场战斗期间它会处于【蓄能】状态。 |
| `ITEM_SOULJAR_DESC` | When your body is destroyed, this item is recovered and permanently gains the ability to summon a ghost copy of you. | 你的尸体摧毁时，这个物品会被回收，同时永久获得召唤自己幽灵复制体的能力。 | 你的尸体摧毁时，这个物品会被回收，同时永久获得召唤你的幽灵复制体的能力。 |
| `ITEM_SPEAROFDESTINY_DESC` | Use: A melee attack with +1 reach that penetrates through units.<br>RELOAD: Gain holy shield or get hit by a Holy Element spell. | 使用：近身攻击，近身距离+1，可以贯穿。<br>冷却结束：捡起一个祝福，或被神圣系法术击中。 | 使用：近身攻击，近身距离+1，可以贯穿。<br>冷却结束：获得圣盾，或被神圣系法术击中。 |
| `ITEM_STEVENMARROW_DESC` | Any [img:shield] you gain is increased by 4. | 你每次获得[img:shield]时，额外获得4点。 | 你每次获得 [img:shield]时，额外获得4点。 |
| `ITEM_STRANGEMARBLE_DESC` | Your basic attack inflicts Mana Leech 1. | 你的普通攻击会施加1层【魔能吸取】。 | 你的普通攻击会施加1层【魔能水蛭】。 |
| `ITEM_TEXTBOOK_DESC` | Use: Gain +1 [img:int] for the rest of the battle. | 使用：本场战斗期间[img:int]+1。 | 使用：本场战斗期间 [img:int]+1。 |
| `ITEM_THEPACT_DESC` | Use: Permanently lose 1 [img:con] to gain +1 [img:str], +2 [img:dex] and +2 [img:spd] for the rest of the battle. | 使用：永久失去1点[img:con]，换来本场战斗期间[img:str]+1、[img:dex]+2、[img:spd]+2。 | 使用：永久失去1点 [img:con]，换来本场战斗期间 [img:str]+1、[img:dex]+2、[img:spd]+2。 |
| `ITEM_THROBBINGGRISTLE_DESC` | Take it to the Wall of Flesh in the Caves.<br>All units die when they get downed.<br>Use: A melee attack that turns things it kills into Meat. | 把它带到山洞的血肉之墙。<br>所有单位倒地就会死亡。<br>使用：近身攻击，被它击杀的东西会变成肉。 | 把它带到山洞的血肉墙。<br>所有单位倒地就会死亡。<br>使用：近身攻击，被它击杀的东西会变成肉。 |
| `ITEM_TRACTORBEAM_DESC` | Use: Pull a unit within 3 tiles all the way towards you. Requires line of sight. | 使用：把3格之内的1个单位拉到自己身边。需要它在你的视线内。 | 使用：把3格之内的1个单位拉到自己身边。需要有视线。 |
| `ITEM_UNSTABLEDNA_DESC` | Use: Gain 6 random stat ups and 3 random stat downs, then gain 3 Mutations at the end of combat. | 使用：属性随机提升6次，随机降低3次，然后在战斗结束时获得3项突变。 | 使用：属性随机提升6次，每次有1项+1，随机降低3次，每次有1项-1，然后在战斗结束时获得3项突变。 |
| `ITEM_URANIUMROD_DESC` | Use: A melee attack that inflicts -1 [img:con], Poison 2 and Weakness 1.<br>At the end of each battle, if you are downed, gain a random mutation. | 使用：近身攻击，施加[img:con]-1、2层【中毒】和1层【虚弱】。<br>每场战斗结束时，如果你倒地了，那么随机获得1项突变。 | 使用：近身攻击，施加 [img:con]-1、2层【中毒】和1层【虚弱】。<br>每场战斗结束时，如果你倒地了，那么随机获得1项突变。 |
| `KEYWORD_ALPHA_DESC_STACKLESS` | No effects on its own. Only one unit can be The Alpha. Certain spells and abilities provide bonuses for The Alpha. | 本身没有效果。每个队伍只能有1个头猫。头猫有些法术和能力会获得加成。 | 本身没有效果。头猫只能有1个。头猫有些法术和能力会获得加成。 |
| `KEYWORD_BLESSINGOFPEACE_DESC` | Gain +{stacks} [img:divineshield] at the end of your turn. Lose this when you deal damage. | 在你的回合结束时[img:divineshield]+{stacks}。如果你造成伤害，那么失去这个效果。 | 在你的回合结束时 [img:divineshield]+{stacks}。如果你造成伤害，那么失去这个效果。 |
| `KEYWORD_BLESSINGOFPEACE_DESC_STACKLESS` | Gain [img:divineshield] at the end of your turn. Lose this when you deal damage. | 在你的回合结束时获得[img:divineshield]。如果你造成伤害，那么失去这个效果。 | 在你的回合结束时获得 [img:divineshield]。如果你造成伤害，那么失去这个效果。 |
| `KEYWORD_BLIND_DESC_STACKLESS` | 30% miss chance for the next turn. | 下个回合落空几率增加30%。 | 下个回合有30%的几率落空。 |
| `KEYWORD_BONUSKNOCKBACK_DESC` | Knockback you inflict is increased by {stacks}. | 你造成的击退距离增加{stacks}。 | 你造成的击退增加{stacks}。 |
| `KEYWORD_BONUSMOVE_DESC` | An extra basic move that is saved across turns if unused. | 基础移动可以额外使用1次，这个次数可以保留到后面的回合。 | 基础移动可以额外用1次，如果没有使用，这个次数可以保留到后面的回合。 |
| `KEYWORD_BONUSMOVE_DESC_STACKS` | {stacks} extra basic moves that are saved across turns if unused. | 基础移动可以额外使用{stacks}次，这个次数可以保留到后面的回合。 | 基础移动可以额外用{stacks}次，如果没有用完，次数可以保留到后面的回合。 |
| `KEYWORD_BONUSRANGE_NAME` | Bonus Range | 距离加成 | 范围加成 |
| `KEYWORD_BOUNTY_DESC` | Takes 25% extra damage. If killed, gain {stacks} coins. | 所受伤害增加25%。如果被击杀，获得{stacks}块钱。 | 所受伤害增加25%。击杀这个单位可以获得{stacks}块钱。 |
| `KEYWORD_BOUNTY_DESC_STACKLESS` | Takes 25% extra damage. If killed, gain coins. | 所受伤害增加25%。如果被击杀，获得钱。 | 所受伤害增加25%。击杀这个单位可以获得钱。 |
| `KEYWORD_BRACE_DESC` | Takes {stacks} less damage from all sources. | 不论所受伤害来自哪里，全部减少{stacks}。 | 所受伤害不论来自哪里，全部减少{stacks}。 |
| `KEYWORD_CHILDHOLY_DESC` | Counts down every time it gets hit. At 0, unleash the holy beams. | 每次受到攻击，倒数一次。倒数归零时，放出圣光束。 | 每次被击中，倒数一次。倒数归零时，放出圣光束。 |
| `KEYWORD_CHILDPULSE_DESC` | Counts down every time it gets hit. At 0, releases a pulse. | 每次受到攻击，倒数一次。倒数归零时，放出脉冲。 | 每次被击中，倒数一次。倒数归零时，放出脉冲。 |
| `KEYWORD_CHILDWRATH_DESC` | Counts down every time it gets hit. At 0, unleash a wrath of holy light. | 每次受到攻击，倒数一次。倒数归零时，放出圣光之怒。 | 每次被击中，倒数一次。倒数归零时，放出圣光之怒。 |
| `KEYWORD_CONDOWN_DESC` | Constitution decreased by {absstacks}.<br>Constitution affects max health and post-battle health regen. | 体质下降{absstacks}。<br>体质影响生命上限和生命在战场之外的自然恢复。 | 体质下降{absstacks}。<br>体质影响生命上限，也影响生命在战斗结束之后的自然恢复。 |
| `KEYWORD_CONUP_DESC` | Constitution increased by {stacks}.<br>Constitution affects max health and post-battle health regen. | 体质提升{stacks}。<br>体质影响生命上限和生命在战场之外的自然恢复。 | 体质提升{stacks}。<br>体质影响生命上限，也影响生命在战斗结束之后的自然恢复。 |
| `KEYWORD_DIMINISHREGEN_DESC` | Regen {stacks} health at the end of its turn, then decreases Health Regen by 1. | 回合结束时，自然恢复{stacks}点生命，然后生命自然恢复幅度-1。 | 自己的回合结束时，自然恢复{stacks}点生命，然后生命自然恢复幅度-1。 |
| `KEYWORD_DIMINISHREGEN_DESC_STACKLESS` | Regen health at the end of its turn, then decreases Health Regen by 1. | 回合结束时，恢复生命，然后生命自然恢复幅度-1。 | 自己的回合结束时，恢复生命，然后生命自然恢复幅度-1。 |
| `KEYWORD_DIVINESHIELD_DESC` | Blocks an entire instance of incoming damage. | 完全挡住1段伤害，伤害来源不限。 | 可以完全挡住1段伤害。 |
| `KEYWORD_DOUBLERANGEDDMG_DESC` | All ranged physical attacks and abilities deal double damage. | 远程的物理攻击和能力伤害全部增大1倍。 | 所有远程的物理攻击和能力的伤害全部增大1倍。 |
| `KEYWORD_ELITE_ABSORBANT_DESC` | Drains all unused mana from units when they end their turn, and deals damage to them equal to the amount of mana drained. | 其他单位结束回合时，只要它们还有魔能，就全部吸走。吸取了多少魔能，就分别对它们造成多少伤害。 | 其他单位结束回合时，只要它们还有魔能，就全部吸走。吸了它们多少魔能，就分别对它们造成多少伤害。 |
| `KEYWORD_ELITE_BOSSFLAMING_DESC` | Immune to Burn. Leaves a trail of fire. Applies Burn 1 to attackers. | 免疫火焰。移动时身后留下火焰。受到攻击时令对方获得1层【灼烧】。 | 免疫灼烧。移动时身后留下火焰。受到攻击时令对方获得1层【灼烧】。 |
| `KEYWORD_ELITE_BOSSSHIELDED1_DESC` | At the start of each round, if it has less than 4 [img:shield], set [img:shield] to 4. -20% max health. | 每轮开始时，如果[img:shield]层数少于4，那么[img:shield]数量变成4。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于4，那么 [img:shield]数量变成4。生命上限-20%。 |
| `KEYWORD_ELITE_BOSSSHIELDED2_DESC` | At the start of each round, if it has less than 8 [img:shield], set [img:shield] to 8. -20% max health. | 每轮开始时，如果[img:shield]层数少于8，那么[img:shield]数量变成8。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于8，那么 [img:shield]数量变成8。生命上限-20%。 |
| `KEYWORD_ELITE_BOSSSHIELDED3_DESC` | At the start of each round, if it has less than 12 [img:shield], set [img:shield] to 12. -20% max health. | 每轮开始时，如果[img:shield]层数少于12，那么[img:shield]数量变成12。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于12，那么 [img:shield]数量变成12。生命上限-20%。 |
| `KEYWORD_ELITE_BOSSSHIELDED4_DESC` | At the start of each round, if it has less than 16 [img:shield], set [img:shield] to 16. -20% max health. | 每轮开始时，如果[img:shield]层数少于16，那么[img:shield]数量变成16。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于16，那么 [img:shield]数量变成16。生命上限-20%。 |
| `KEYWORD_ELITE_CREEPY_DESC` | Basic attack inflicts Poison. Leaves a trail of creep. | 普通攻击会施加【中毒】。移动时身后留下粘液。 | 普通攻击会施加【中毒】。移动时身后留下黏液。 |
| `KEYWORD_ELITE_CREEPY_NAME` | Elite Buff: Creepy | 精英增益：粘液 | 精英增益：黏液 |
| `KEYWORD_ELITE_EVOLVING_DESC` | At the end of each round, gain a random Elite Buff. | 每轮次结束时，随机获得1项精英增益。 | 每轮结束时，随机获得1项精英增益。 |
| `KEYWORD_ELITE_FLAMING_DESC` | Immune to Burn. Leaves a trail of fire. | 免疫火焰。移动时身后留下火焰。 | 免疫灼烧。移动时身后留下火焰。 |
| `KEYWORD_ELITE_HEALTHY_DESC` | +3 Health Regen. +20 unfilled max health. | 生命自然恢复+3。生命上限+20（生命不补满）。 | 生命自然恢复+3。生命上限+20（当前生命不变）。 |
| `KEYWORD_ELITE_PROTECTED_DESC` | At the end of each turn, set [img:divineshield] to 1 if it had no [img:divineshield]. -20% max health. | 每个回合结束时，如果没有[img:divineshield]，那么[img:divineshield]数量变成1。生命上限-20%。 | 每个回合结束时，如果没有 [img:divineshield]，那么 [img:divineshield]数量变成1。生命上限-20%。 |
| `KEYWORD_ELITE_SHIELDED1_DESC` | At the start of each round, if it has less than 3 [img:shield], set [img:shield] to 3. -20% max health. | 每轮开始时，如果[img:shield]层数少于3，那么[img:shield]数量变成3。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于3，那么 [img:shield]数量变成3。生命上限-20%。 |
| `KEYWORD_ELITE_SHIELDED2_DESC` | At the start of each round, if it has less than 5 [img:shield], set [img:shield] to 5. -20% max health. | 每轮开始时，如果[img:shield]层数少于5，那么[img:shield]数量变成5。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于5，那么 [img:shield]数量变成5。生命上限-20%。 |
| `KEYWORD_ELITE_SHIELDED3_DESC` | At the start of each round, if it has less than 7 [img:shield], set [img:shield] to 7. -20% max health. | 每轮开始时，如果[img:shield]层数少于7，那么[img:shield]数量变成7。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于7，那么 [img:shield]数量变成7。生命上限-20%。 |
| `KEYWORD_ELITE_SHIELDED4_DESC` | At the start of each round, if it has less than 9 [img:shield], set [img:shield] to 9. -20% max health. | 每轮开始时，如果[img:shield]层数少于9，那么[img:shield]数量变成9。生命上限-20%。 | 每轮开始时，如果 [img:shield]层数少于9，那么 [img:shield]数量变成9。生命上限-20%。 |
| `KEYWORD_ELITE_SUBUNDYING_DESC` | Revives to 50% health at the end of the round. | 一轮结束时，复活，获得50%的生命。 | 一轮结束时，以50%的生命复活。 |
| `KEYWORD_ELITE_UNDYING_DESC` | Revives to 50% health at the end of the round. +2 Corpse Health. | 一轮结束时，复活，获得50%的生命。尸体耐久+2。 | 一轮结束时，以50%的生命复活。尸体耐久+2。 |
| `KEYWORD_ENERGIZED_DESC` | Takes an extra turn. Cannot be Energized again until after that turn ends. | 获得1个额外回合，那个回合结束之前不能再次活力迸发。 | 获得1个额外回合，那个回合结束之前不能再次充电。 |
| `KEYWORD_ENERGIZED_NAME` | Energized | 活力迸发 | 充电了 |
| `KEYWORD_EXHAUSTION_DESC` | Takes {stacks} unblockable damage at the start of its turn, then increase Exhaustion by 1. Whenever it would gain mana or health, gain {stacks} less mana or health. Combat regen disabled. Cannot be removed. It's time to finish the fight. | 自己回合开始时受到挡不住的{stacks}点伤害，然后累瘫层数+1。每次魔能或生命增加时，增加幅度缩小{stacks}，战斗期间不能自然恢复。这个效果不能移除。该结束战斗了。 | 自己的回合开始时，受到挡不住的{stacks}点伤害，然后【累瘫】层数+1。每次魔能或生命增加时，增加的幅度缩小都{stacks}，战斗结束时不能自然恢复。这个效果不能移除。该结束战斗了。 |
| `KEYWORD_EXHAUSTION_DESC_STACKLESS` | Takes unblockable damage at the start of its turn, then increase Exhaustion by 1. Decreases mana and health gain. Combat regen disabled. | 自己回合开始时受到挡不住的伤害，然后累瘫层数+1。魔能和生命增加幅度缩小，战斗期间不能自然恢复。 | 自己的回合开始时，受到挡不住的伤害，然后【累瘫】层数+1。魔能和生命的增加幅度缩小，战斗结束时不能自然恢复。 |
| `KEYWORD_MANALEECHES_DESC_STACKLESS` | Drains mana from the leeched unit at the end of your turn. | 你的回合结束时，从有水蛭的单位身上吸取魔能。 | 你的回合结束时，从有【魔能水蛭】的单位身上吸取魔能。 |
| `KEYWORD_MUTED_DESC_STACKLESS` | Disables a random spell until the applier is killed. | 只要施加这个效果的单位没死，你就会随机有法术不能施放。 | 只要施加这个效果的单位没死，你就会随机有1个法术不能施放。 |
| `KEYWORD_POISONOUS_DESC` | Inflicts Poison {stacks} to units that contact you. | 接触到你的单位会获得{stacks}层【中毒】。 | 单位接触你时，会获得{stacks}层【中毒】。 |
| `KEYWORD_POISONOUS_DESC_STACKLESS` | Inflicts Poison to units that contact you. | 接触到你的单位会获得【中毒】。 | 单位接触你时，会获得【中毒】。 |
| `KEYWORD_POISONOUS_NAME` | Poisonous | 有毒 | 带毒 |
| `KEYWORD_QUIVERED_DESC` | {stacks} extra basic attacks that are saved across turns if unused. | 普通攻击可以额外使用{stacks}次，次数可以保留到后面的回合。 | 普通攻击可以额外用{stacks}次。如果没有使用，次数可以保留到后面的回合。 |
| `KEYWORD_QUIVERED_DESC_STACKLESS` | An extra basic attack that is saved across turns if unused. | 普通攻击可以额外使用1次，次数可以保留到后面的回合。 | 普通攻击可以额外用1次。如果没有使用，次数可以保留到后面的回合。 |
| `KEYWORD_REFLECT_DESC` | Reflects the next {stacks} projectiles you are hit with back at the attacker. | 接下来击中你的{stacks}个投射物会被反弹回去。 | 接下来击中你的{stacks}个投射物会反弹向攻击者。 |
| `KEYWORD_REFLECT_DESC_STACKLESS` | Reflect the next projectile you're hit with back at the attacker. | 下一个击中你的投射物会被反弹回去。 | 下一个击中你的投射物会反弹向攻击者。 |
| `KEYWORD_ROT_DESC` | Hatches a Fly at the end of its turn. Damage from worms and bugs always crits against this. | 自己回合结束时孵出1个苍蝇。肉虫和昆虫对存在这个减益的目标造成伤害时，一定暴击。 | 自己回合结束时，孵出1个苍蝇。肉虫和昆虫对存在这个减益的目标造成伤害时，一定暴击。 |
| `KEYWORD_SCRAMBLED_DESC` | Abilities are scrambled, temporarily. | 能力暂时打乱。 | 能力暂时会随机变成其他能力。 |
| `KEYWORD_SLOW_DESC` | Movement range is reduced to 2 for the next {stacks} turns. Takes its turn later. | 接下来{stacks}个回合，移动范围缩短到2。行动次序延后。 | 接下来{stacks}个回合，移动范围缩小到2。回合延后。 |
| `KEYWORD_SLOW_DESC_STACKLESS` | Movement range is reduced to 2. Takes its turn later. | 移动范围缩短到2。回合延后。 | 移动范围缩小到2。回合延后。 |
| `KEYWORD_SOULLINK_DESC` | Whenever a soul linked character loses health, all soul linked characters lose that health as well. | 只要存在【灵魂链接】的角色失去生命，所有存在【灵魂链接】的角色都会失去等量生命。 | 每当存在【灵魂链接】的角色失去生命，所有存在【灵魂链接】的其他角色都会失去等量生命。 |
| `KEYWORD_TECH_DESC` | Increases the quality of the next item you craft or the next familiar you spawn.<br>Up to 3 Tech can be used at a time. | 你下一次制作的道具或召唤的跟班品质提升。<br>一次最多可以使用3点【科技】。 | 你下一次制作的物品或召唤的跟班品质提升。<br>一次最多可以使用3点【科技】。 |
| `KEYWORD_TEMPINITDOWN_DESC` | You take your turn later in the round. | 你在这一轮的回合延后。 | 你在一轮之中的回合延后。 |
| `KEYWORD_TEMPINIT_DESC` | You take your turn earlier in the round. | 你在这一轮的回合提前。 | 你在一轮之中的回合提前。 |
| `KEYWORD_TOR_BOUNCE_DESC` | Imbues its owner with the ability to repel attackers. | 令主人能够挡开攻击者。 | 有单位攻击主人时，主人可以把它弹开。 |
| `KEYWORD_TOR_FIRE_NAME` | Brimstone Rune | 硫磺符文 | 硫磺火符文 |
| `KEYWORD_WEAKNESS_DESC_STACKLESS` | -2 [img:dex], -2 [img:str], -2 [img:spd], temporarily. | 暂时[img:dex]-2、[img:str]-2、[img:spd]-2。 | 暂时 [img:dex]-2、[img:str]-2、[img:spd]-2。 |
| `KEYWORD_WPOISONLACE_DESC_STACKLESS` | Your weapon inflicts Poison. | 你的武器会施加中毒。 | 你的武器会施加【中毒】。 |
| `LEVELUP_CHOICE_STATS_CHA` | [img:cha]Charisma[img:cha]<br>affects max mana and starting mana | [img:cha]魅力[img:cha]<br>影响魔能上限和开场魔能 | [img:cha]魅力 [img:cha]<br>影响魔能上限和开场魔能 |
| `LEVELUP_CHOICE_STATS_CON` | [img:con]Constitution[img:con]<br>affects max health and post-combat regen | [img:con]体质[img:con]<br>影响生命上限和战场之外的生命自然恢复 | [img:con]体质 [img:con]<br>影响生命上限，也影响生命在战斗结束之后的自然恢复 |
| `LEVELUP_CHOICE_STATS_DEX` | [img:dex]Dexterity[img:dex]<br>affects ranged attack and ranged ability damage | [img:dex]灵巧[img:dex]<br>影响远程攻击和远程能力的伤害 | [img:dex]灵巧 [img:dex]<br>影响远程攻击和远程能力的伤害 |
| `LEVELUP_CHOICE_STATS_INT` | [img:int]Intelligence[img:int]<br>affects mana regen | [img:int]智力[img:int]<br>影响魔能的自然恢复 | [img:int]智力 [img:int]<br>影响魔能自然恢复 |
| `LEVELUP_CHOICE_STATS_LCK` | [img:lck]Luck[img:lck]<br>affects base crit chance and all randomness | [img:lck]运气[img:lck]<br>影响基础的暴击几率和所有随机结果 | [img:lck]运气 [img:lck]<br>影响基础的暴击几率和所有随机结果 |
| `LEVELUP_CHOICE_STATS_SPD` | [img:spd]Speed[img:spd]<br>affects turn order and movement range | [img:spd]速度[img:spd]<br>影响回合次序和移动范围 | [img:spd]速度 [img:spd]<br>影响回合次序和移动范围 |
| `LEVELUP_CHOICE_STATS_STR` | [img:str]Strength[img:str]<br>affects melee attack and melee ability damage | [img:str]力量[img:str]<br>影响普通近身攻击和近身能力的伤害 | [img:str]力量 [img:str]<br>影响近身攻击和近身能力的伤害 |
| `LEVELUP_PROMPT_ACTIVE` | Choose an active ability to learn: | 选择要学哪个能力： | 选择要学哪个主动能力： |
| `LEVELUP_PROMPT_PASSIVE` | Choose a passive ability to learn: | 选择要学哪个被动： | 选择要学哪个被动能力： |
| `MUTATION_EARS_325_DESC` | If you're wet, gain +1 Charge and +1 [img:shield] at the end of your turn. | 潮湿的时候，你在回合结束时【蓄能】和[img:shield]各+1。 | 潮湿的时候，你在回合结束时【蓄能】和 [img:shield]各+1。 |
| `MUTATION_EARS_330_DESC` | Thorns 1. 10% chance to inflict Immobile on units that contact you. | 1层【尖刺】。单位接触到你时，有10%的几率移动受限。 | 1层【尖刺】。单位接触到你时，有10%的几率【移动受限】。 |
| `MUTATION_EARS_334_DESC` | Spawn 1-3 more coins/scrap around the map on random tiles at the start of each battle. | 每场战斗开始时，场景内随机多产生1-3个硬币/边角料。 | 每场战斗开始时，场上多产生1-3个硬币/边角料，位置随机。 |
| `MUTATION_EARS_338_DESC` | Your basic attack has a 15% chance to inflict Freeze. | 你的普通攻击有15%的几率施加【冻住】。 | 你的普通攻击有15%的几率【冻住】目标。 |
| `MUTATION_EYEBROWS_307_DESC` | +1 Mana Regeneration. +1 Health Regeneration. | 魔能自动恢复+1，生命自然恢复+1。 | 魔能自然恢复+1，生命自然恢复+1。 |
| `MUTATION_EYES_317_DESC` | Gain a random stat up at the end of each turn. | 每个回合结束时，随机有1项属性提升。 | 每个回合结束时，随机有1项属性+1。 |
| `MUTATION_HEAD_316_DESC` | When you take damage from an attack, gain a random buff. | 你受到攻击所造成的伤害时，随机获得1个增益。 | 因攻击受到伤害时，随机获得1个增益。 |
| `MUTATION_HEAD_753_DESC` | You are immune to ice. | 你免疫冰冻。 | 你免疫冰霜。 |
| `MUTATION_LEGS_315_DESC` | Ice immunity. | 免疫冰冻。 | 免疫冰霜。 |
| `MUTATION_LEGS_321_DESC` | Moving through water tiles costs 0 movement. | 走水方格不耗费移动次数。 | 走水方格不耗费移动点数。 |
| `MUTATION_LEGS_327_DESC` | Gain 2 random stat ups and 1 random stat down at the end of each turn. | 每个回合结束时，随机有2项属性提升、1项属性降低。 | 每个回合结束时，属性随机提升2次，每次有1项+1；同时随机1项属性-1。 |
| `MUTATION_MOUTH_705_DESC` | Your basic attack can be used two extra times each turn but is replaced with a 1-damage spit attack. | 你的普通攻击每个回合可以额外用2次，但会换成1点伤害的吐口水攻击。 | 你的普通攻击换成1点伤害的吐口水攻击，每个回合可以额外用2次。 |
| `MUTATION_MOUTH_750_DESC` | Your basic attack destroys inanimate objects and turns tiles into dirt. | 你的普通攻击会摧毁物体，还会把方格变成泥土。 | 你的普通攻击会摧毁无生命的物体，还会把方格变成泥土。 |
| `MUTATION_MOUTH_755_DESC` | Ice Immunity. | 免疫冰冻。 | 免疫冰霜。 |
| `MUTATION_TAIL_322_DESC` | Gain +1 [img:spd] each turn. | 每个回合[img:spd]+1。 | 每个回合 [img:spd]+1。 |
| `MUTATION_TEXTURE_303_DESC` | Start each battle with a random stat up. | 每场战斗开始时，随机1项属性提升。 | 每场战斗开始时，随机1项属性+1。 |
| `NPC_BEANIES_BEANIESQUEST_COMPLETE_AIRHORN_8` | [m:happy]Anyway, I'm having a very hard time hearing you right now because I've been working on a NEW air horn. | [m:happy]我现在听不太清你说啥，在研究新的气喇叭。 | [m:happy]我现在听不太清你说啥，我在研究新的气喇叭。 |
| `NPC_BEANIES_BEANIESQUEST_COMPLETE_DISEASEJAR_4` | [m:winking]and a little jar of diseases just for you! | [m:winking]另外送你一小罐病菌，专门给你的！ | [m:winking]另外送你一罐子病菌，专门给你的！ |
| `NPC_BEANIES_BEANIESQUEST_COMPLETE_EXPERIMENTALTREATMENT_1` | [m:shocked]The Experimental Treatment did what!? | [m:shocked]你说什么效果？！ | [m:shocked]你说实验性疗法有什么效果？！ |
| `NPC_BEANIES_BEANIESQUEST_COMPLETE_EXPERIMENTALTREATMENT_3` | [m:pondering]Now if we just copy down your findings into my handy dandy palm pilot... | [m:pondering]我现在把你的发现写进我这个趁手好用的掌上电脑…… | [m:pondering]只要把你发现的东西记到我这个趁手好用的掌上电脑上…… |
| `NPC_BEANIES_BEANIESQUEST_COMPLETE_FIGLEAF_2` | [m:happy]Haha, just giving you a hard time! | [m:happy]哈哈，逗你玩呢！ | [m:happy]哈哈，逗你玩呢！就想让你难受！ |
| `NPC_BEANIES_BEANIESQUEST_COMPLETE_FIGLEAF_3` | [m:winking]Walking around like that, I assume everyone in town is having a hard time, if you get what I mean! | [m:winking]就那个样子到处乱晃，我估计大家是不是都立起来了，懂我什么意思吧！ | [m:winking]你那个样子到处乱晃，我估计不少人都憋得难受，懂我什么意思吧！ |
| `NPC_BEANIES_BEANIESQUEST_FAIL_AIRHORN_7` | [m:pondering]We also have this other rule "First, do no harm". | [m:pondering]我们还有条规则：“首先，不要伤害。” | [m:pondering]我们还有条规矩：“首先，不要伤害。” |
| `NPC_BEANIES_BEANIESQUEST_FAIL_CHADIMPLANT_2` | [m:scared]GODDAMNIT! HOW AM I SUPOSED TO PAY RENT WITH A FACE LIKE THIS!? | [m:scared]我特马的！我这张脸长成这样，还怎么面对房东啊？！ | [m:scared]我特马的！我脸成了这样，还拿什么付房租啊？！ |
| `NPC_BEANIES_BEANIESQUEST_FAIL_CHADIMPLANT_6` | [m:veryangry]You ruined my invention, ruined my looks, and ruined my chances in manipulating an elderly man into coitus in exchange for rent! | [m:veryangry]你毁了我的发明，毁了我的形象，还毁了我的大好机会，我现在没法用交媾来抵老男人的房租了！ | [m:veryangry]你毁了我的发明，毁了我的形象，还坏了我的好事，我现在没法用交媾来抵老男人的房租了！ |
| `NPC_BEANIES_BEANIESQUEST_FAIL_FARTFACE_4` | [m:angry]I'm a scientist doing real science stuff, not some street walker with a fart fetish! | [m:angry]我是搞正经科学的科研人士，不是什么痴迷臭屁的站街的！ | [m:angry]我是科学家，搞的是正经科研，不是痴迷臭屁、站街接客的！ |
| `NPC_BEANIES_BEANIESQUEST_FAIL_NDEDEVICE_3` | [m:angry]How am i supposed to kill God with your dumb ass just screwing around being extra large!? | [m:angry]你个蠢猪大屁股晃啊晃，就知道乱搞一气，怎么叫我指望你能帮忙去干掉上帝？！ | [m:angry]你个大屁股蠢猪，就知道乱搞一气，怎么叫我能指望你去帮忙干掉上帝？！ |
| `NPC_BEANIES_BEANIESQUEST_FAIL_PARTIALLOBOTOMY_2` | [m:questioning]Did you do the swirly thing with it so the frontal lobe gets all scrambled up? | [m:questioning]插进去有没有搅一搅？那样才能完全破坏前额叶。 | [m:questioning]插进去有没有搅一搅？那样才能让前额叶碎得像炒鸡蛋一样。 |
| `NPC_BEANIES_BEANIESQUEST_FAIL_THEIOU_5` | But bring the body back here so we can fake my death again... | 尸体务必带回来，我们好再给我制造一次死亡现场…… | 尸体务必带回来，好帮我再诈死一回…… |
| `NPC_BEANIES_BEANIESQUEST_FAIL_ULTRAVISION3000_4` | [m:veryangry]GET THE HELL OUT OF HERE! | [m:veryangry]你特马给我出去！ | [m:veryangry]给我滚出去！ |
| `NPC_BEANIES_BEANIESQUEST_INTRO_ANGRYFACE_3` | [m:default]I drew an angry face on it, so obviously it will turn the cat that wears it into a total psycho. | [m:default]我在上面画了张生气的脸，所以猫戴上了应该就会变成彻彻底底的疯子。 | [m:default]我在上面画了张生气的脸，猫要是戴上了，还不得彻底疯掉？ |
| `NPC_BEANIES_BEANIESQUEST_INTRO_CHADIMPLANT_8` | [m:questioning]Looking this good does have its downsides though.  You will become functionally brain dead. | [m:questioning]不过变这么帅是有代价的，你会变成功能性的脑死亡。 | [m:questioning]不过变这么帅是有代价的，你植入之后，基本就算是脑死亡了。 |
| `NPC_BEANIES_BEANIESQUEST_INTRO_EXPERIMENTALTREATMENT_4` | [m:veryhappy]Inject that concoction into the cat of your choosing and lord only knows what will happen! | [m:veryhappy]挑一个猫，用这个东西给猫打一针，上帝知道会有什么效果！ | [m:veryhappy]挑个猫打一针，上帝知道会有什么效果！ |
| `NPC_BEANIES_BEANIESQUEST_INTRO_MYSTERIOUSGLASSES_4` | [m:shocked]Imagine trying to skin the roof of somethings mouth when you're basically blind! | [m:shocked]你可以想象一下，基本上什么都看不见的时候，去刮什么东西的上腭，就那种感觉！ | [m:shocked]你可以想象一下，基本上什么都看不见的时候，去刮什么东西上腭的皮，就那种感觉！ |
| `NPC_BEANIES_BEANIESQUEST_INTRO_PARTYDETONATOR_9` | [m:default]Bring the party all the way through {questdestination} then come back for some cake! | [m:default]带着队伍打进{questdestination}，一路派对开到底，然后回来吃蛋糕！ | [m:default]派对一路开到底，打通了{questdestination}，然后回来吃蛋糕！ |
| `NPC_BEANIES_BEANIESQUEST_INTRO_PRINCESSHAT_4` | [m:default]Pop that thing on someone's head and they instantly start acting like a helpless woman! | [m:default]这个东西扣谁头上，谁就会立刻变成可怜的女人一样！ | [m:default]这个东西扣谁头上，谁就会立马变成可怜女人！ |
| `NPC_BEANIES_BEANIESQUEST_INTRO_REALITYSCRAMBLER_2` | [m:shocked]But i ended up creating something that scrambles time and space... | [m:shocked]结果做出来的东西能搅乱时空…… | [m:shocked]结果做出来的东西连时空都搅烂了…… |
| `NPC_BEANIES_BEANIESQUEST_INTRO_REALITYSCRAMBLER_3` | [m:winking]It still scrambles eggs, but they aren't actually eggs after you scramble them. | [m:winking]倒也还是能炒蛋，只不过炒完以后就不是蛋了。 | [m:winking]蛋倒也还是能炒，只是炒完以后就不是蛋了。 |
| `NPC_BEANIES_BEANIESQUEST_INTRO_REALITYSCRAMBLER_4` | [m:questioning]They look more like a ball of hair and cysts... | [m:questioning]变成更像毛团和囊肿之类的东西…… | [m:questioning]变成了类似毛团和囊肿之类的东西…… |
| `NPC_BEANIES_BEANIESQUEST_INTRO_REDACTED_7` | [m:veryhappy]Poof! Gone! You'll never be able to see or hear them again! | [m:veryhappy]噗得一下就没了！就再也看不见、听不见他们了！ | [m:veryhappy]噗的一下就没了！就再也看不见、听不见了！ |
| `NPC_BEANIES_BEANIESQUEST_INTRO_ULTRAVISION3000_6` | [m:happy]You put this visor over your eyes and you can see forever! | [m:happy]这个眼镜往头上一戴，就能一路看到时间尽头！ | [m:happy]这个眼镜往头上一戴，想看多远看多远！ |
| `NPC_BEANIES_BEANIES_BOMBQUEST_3_6` | [m:bored]Bombageddon?<br>the Backdoor Boom Boom?...<br>eh.. | [m:bored]炸弹吉多顿？<br>后门嗵嗵嗵？……<br>哎…… | [m:bored]叫末日炸弹？<br>还是菊部爆破？……<br>哎…… |
| `NPC_BEANIES_BEANIES_BOMBQUEST_3_7` | [m:default]Whatever.  I'll come up with the name later... | [m:default]算了，名字我后面再想…… | [m:default]算了，名字后面再想…… |
| `NPC_BEANIES_BEANIES_BOMBQUEST_3_9` | [m:winking]I'll chime in and do this little action hero one liner I've prepared. | [m:winking]我就可以插一句嘴，说出我准备好的动作英雄式霸气台词。 | [m:winking]我就出来亮个相，学动作片主角说句霸气的，词我都想好了。 |
| `NPC_BEANIES_BEANIES_BOMBQUEST_FAIL_JAROFCHAOS_7` | [m:confused]You got my brain all focused on that damn purple drank! | [m:confused]你弄得我满脑子特么都是那个紫水饮料！ | [m:confused]你弄得我满脑子特么都是那个紫色药水！ |
| `NPC_BEANIES_BEANIES_HITLER3_DEFEAT_10` | [m:happy]What is the Infinite you ask? Well that is for me to know, and for you to find out! | [m:happy]你问无限是什么？我知道答案，但你需要自己去解答！ | [m:happy]你问无限世界是什么？我知道答案，但你需要自己去解答！ |
| `NPC_BEANIES_BEANIES_HITLER3_DEFEAT_9` | [m:veryhappy]Revealing...<br>THE INFINITE!!!!! | [m:veryhappy]进而揭示……<br>无限！！！！！！ | [m:veryhappy]进而打开……<br>无限世界！！！！！！ |
| `NPC_BEANIES_BEANIES_QUESTS_INTRO_1` | [m:happy]Ok, check this out..<br>While I was condensing that cat you sent into grease...<br>I had this amazing idea! | [m:happy]行，我跟你说啊……<br>你送来的那个猫，我为了浓缩成油脂，费了不少工夫……<br>就是那个时候，我想到个绝妙的点子！ | [m:happy]行，我跟你说啊……<br>我当时正在用你送来的那个猫熬油呢……<br>然后突然就想到个绝妙的点子！ |
| `NPC_BEANIES_BEANIES_TIMEMACHINE_2_6` | [m:default]But i digress.<br>I see you have a cooler with the still beating heart of our lord and savior, super meat ball. | [m:default]说远了。<br>我看你拿了个冷藏箱，里面有颗还在跳的心脏，那是我们的主与救主“超级肉肉球球”的心脏。 | [m:default]说远了。<br>我看你拿了个冷藏箱，里面有颗还在跳的心脏，那是我们的主与救主、“超级肉肉球球”的心脏。 |
| `NPC_BEANIES_ENDING_5` | You I could live without... but what about me!? | 我没你也能活……但要是没有我呢？！ | 没了你，我也能活……但要是没了我呢？！ |
| `NPC_BUTCH_BUTCH_TIPS_CHARISMA_1` | [m:default][img:cha] doesn't only affect your max mana. | [m:default][img:cha]不光影响你魔能的上限。 | [m:default][img:cha]不光影响你的魔能上限。 |
| `NPC_BUTCH_BUTCH_TIPS_CHARISMA_2` | Your [img:cha] number is literally how much mana your cat starts battle with. | 猫[img:cha]的数值是多少，战斗开局就有多少魔能。 | 猫 [img:cha]的数值是多少，战斗开局就有多少魔能。 |
| `NPC_BUTCH_BUTCH_TIPS_INTELLIGENCE_4` | [m:default]Always check your [img:int] and the mana costs of your abilities when you level up and make sure you can cast them! | [m:default]每次升级，都别忘了看看猫的[img:int]，还有能力的魔能耗费，免得选了个法术，结果放不出来！ | [m:default]每次升级，都别忘了看看猫的 [img:int]，还有能力的魔能耗费，免得选了个法术，结果放不出来！ |
| `NPC_BUTCH_BUTCH_TIPS_ITEMS_2` | Moving an item that gives +1 [img:int] could enable someone to cast a big spell every turn! | 猫换上一件[img:int]+1的装备，说不定就能每回合都能放强力法术！ | 猫换上一件 [img:int]+1的装备，说不定每回合都能放强力法术！ |
| `NPC_BUTCH_BUTCH_TIPS_TURNORDER_1` | [m:angry]Turn order matters! | [m:angry]行动次序很重要！ | [m:angry]回合次序很重要！ |
| `NPC_BUTCH_CLASS_UNLOCK_MONK_6` | [m:happy]The Monk is right up your alley! | [m:happy]武僧绝对适合你的路子！ | [m:happy]武僧绝对对你的路子！ |
| `NPC_BUTCH_CLASS_UNLOCK_MONK_7` | [m:whispering][s:.6]...yeah, right next to their fist probably.[/s] | [m:whispering][s:.6]……嗯，上了路可能就该吃他拳头了。[/s] | [m:whispering][s:.6]……嗯，上了路可能就能吃拳头了。[/s] |
| `NPC_BUTCH_CLASS_UNLOCK_THIEF_6` | [m:whispering]Just hope the girls don't find out! | [m:whispering]只要那些女孩没发现就行！ | [m:whispering]只要妞们没发现就行！ |
| `NPC_BUTCH_UNKNOWN_1` | You appear to have unlocked something, but I don't have dialog for it. Congrats. Also fix this. | 你好像解锁什么了，可我没有对应的台词。恭喜了，另外处理一下这个。 | 你好像解锁什么了，但我没有对应的台词。恭喜了，另外处理一下这个。 |
| `NPC_BUTCH_UPGRADE_STORAGE_7_7` | [m:angry]I think I'll go murder that doctor guy... There is something about that dude. | [m:angry]我可能要去宰了那个博士……那家伙有些地方不对劲。 | [m:angry]我可能要去宰了那个医生……那家伙有些地方不对劲。 |
| `NPC_FRANK_ALSO_1` | Also... | [s:.8]还有……[/s] | 另外…… |
| `NPC_FRANK_FRANK_CAVES_INTRO_3` | [m:happy]But don't worry, we got so smart and builded a new Frank out of the old one! | [s:.8][m:happy]不过别怕，我们变得很聪明，用原来的弗兰克造了个新的弗兰克！[/s] | [m:happy][s:.8]不过别怕，我们变得很聪明，用原来的弗兰克造了个新的弗兰克！[/s] |
| `NPC_FRANK_FRANK_CAVES_INTRO_8` | [m:happy]Frank can't dance like old Frank can... but look again! | [s:.8][m:happy]新的弗兰克没有原来的弗兰克跳得好……但你再看！[/s] | [m:happy][s:.8]新的弗兰克没有原来的弗兰克跳得好……但你再看！[/s] |
| `NPC_FRANK_FRANK_ENDING_10` | [m:shocked]!!! | [s:.8][m:shocked]！！！[/s] | [m:shocked]！！！ |
| `NPC_FRANK_FRANK_ENDING_12` | [m:happy]Frank gotted our wish!<br>A mommy AND not being dead! | [s:.8][m:happy]弗兰克愿望成真啦！<br>有妈咪了。而且！他也没死！[/s] | [m:happy][s:.8]弗兰克愿望成真啦！<br>有妈咪了。而且！没死！[/s] |
| `NPC_FRANK_FRANK_ENDING_14` | [m:happy]Make sure you keep visiting Frank, mommy. | [s:.8][m:happy]妈咪，记得经常看弗兰克喔。[/s] | [m:happy][s:.8]妈咪，记得经常看弗兰克喔。[/s] |
| `NPC_FRANK_FRANK_ENDING_3` | [m:happy]This one is more better than the old one too! | [s:.8][m:happy]这个比原来的更要还好！[/s] | [m:happy][s:.8]这个比原来的更要还好！[/s] |
| `NPC_FRANK_FRANK_MAX1_6` | [m:happy]It's a bit little stinky but still the best one I gots! | [s:.8][m:happy]有点点臭，但这个最痒！[/s] | [s:.8][m:happy]有一点点臭，但弗兰克最喜欢这个！[/s] |
| `NPC_FRANK_FRANK_MAX4_4` | [m:whispering][s:.5]It's from that secret spot...[/s] | [s:.8][m:whispering][s:.5]是个秘密位置……[/s] | [m:whispering][s:.5]是个秘密位置……[/s] |
| `NPC_FRANK_FRANK_MAX4_6` | [m:happy]That's a hint that only you and Frank can know about! | [s:.8][m:happy]这个提示只有你和弗兰克知道！[/s] | [m:happy][s:.8]这个提示只有你和弗兰克知道！[/s] |
| `NPC_FRANK_FRANK_MAX5_1` | [m:happy]LOOK AT THIS ONE! | [s:.8][m:happy]看看这个！[/s] | [m:happy][s:.8]看看这个！[/s] |
| `NPC_FRANK_FRANK_MAX5_2` | [m:veryhappy]ANOTHER ITCHY!<br>And Frank was finding it in Frank's brown town! | [s:.8][m:veryhappy]另外一个痒痒！<br>而且是弗兰克在弗兰克的棕色小镇找到的！[/s] | [m:veryhappy][s:.8]又一个痒痒！<br>是弗兰克在弗兰克的㞎㞎窝里找到的！[/s] |
| `NPC_FRANK_FRANK_MAX5_3` | [m:winking]Extra sticky just the way you is liking it! | [s:.8][m:winking]特别黏糊糊，刚好是你喜欢的那样！[/s] | [m:winking][s:.8]特别黏糊糊，刚好是你喜欢的那样！[/s] |
| `NPC_FRANK_FRANK_MAX5_4` | [m:happy]Here take it!<br>We gots lots more! | [s:.8][m:happy]给你吧！<br>我们还有好多！[/s] | [m:happy][s:.8]给你吧！<br>我们还有好多！[/s] |
| `NPC_FRANK_FRANK_MAX5_7` | [m:happy]See you next times! | [s:.8][m:happy]下次见！[/s] | [m:happy][s:.8]下次见！[/s] |
| `NPC_FRANK_FRANK_TERMINATOR2_14` | [m:sad]... | [s:.8][m:sad]……[/s] | [m:sad]…… |
| `NPC_FRANK_HOUSE_UPGRADE_MEDIUMHOUSE_7` | ... | [s:.8]……[/s] | …… |
| `NPC_FRANK_UNKNOWN_1` | You appear to have unlocked something, but I don't have dialog for it. Congrats. Also fix this. | [s:.8]你好像解锁什么了，可我没有对应的台词。恭喜了，另外处理一下这个。[/s] | 你好像解锁什么了，但我没有对应的台词。恭喜了，另外处理一下这个。 |
| `NPC_FRANK_UNPROMPTED_A_3` | [m:sad][s:.6]*cough cough*[/s] | [s:.8][m:sad][s:.6]*咳嗽*[/s] | [m:sad][s:.5]*咳嗽*[/s] |
| `NPC_JACK_JACK_BEGIN_ACCEPTING_CATS_1` | [m:happy]Oh hey, it's you!<br>I was just telling my Nona about you! | [s:.8][m:happy]哦，是你呀！<br>刚刚还在跟阿婆说你！[/s] | [m:happy][s:.8]哦，是你呀！<br>刚刚还在跟阿婆说你！[/s] |
| `NPC_JACK_JACK_BEGIN_ACCEPTING_CATS_11` | [m:spacedout]... | [s:.8][m:spacedout]……[/s] | [m:spacedout]…… |
| `NPC_JACK_JACK_BEGIN_ACCEPTING_CATS_15` | [m:happy]I'll tell you why later, it's a secret I just made up! | [s:.8][m:happy]以后再告诉你为什么，是个秘密，我刚刚编的！[/s] | [m:happy][s:.8]以后再告诉你为什么，是个秘密，我刚刚编的！[/s] |
| `NPC_JACK_JACK_BEGIN_ACCEPTING_CATS_6` | [m:happy]But I'm workin' on getting her out! | [s:.8][m:happy]我正在想办法救她出来！[/s] | [m:happy][s:.8]我正在想办法救她出来！[/s] |
| `NPC_JACK_JACK_BEGIN_ACCEPTING_CATS_8` | [m:happy]And buy a rocket to the moon! | [s:.8][m:happy]还能买架火箭去月球！[/s] | [m:happy][s:.8]还能买架火箭去月球！[/s] |
| `NPC_JACK_JACK_DESERT_INTRO_1` | [m:happy]You are gonna go to the desert!? Wowza! The desert is the baddest! | [s:.8][m:happy]你要去沙漠？！哇噻！沙漠那边超级刺激！[/s] | [m:happy][s:.8]你要去沙漠？！哇噻！沙漠那边超级刺激！[/s] |
| `NPC_JACK_JACK_DESERT_INTRO_10` | [m:happy]It's called a water bed for a reason, silly! | [s:.8][m:happy]所以叫水床嘛！[/s] | [m:happy][s:.8]所以叫水床嘛！[/s] |
| `NPC_JACK_JACK_DESERT_INTRO_8` | [m:happy]Or at least get wet! | [s:.8][m:happy]或者起码把自己身上弄湿！[/s] | [m:happy][s:.8]或者起码把自己身上弄湿！[/s] |
| `NPC_JACK_JACK_GAINALTFURNITURE_4` | [m:veryhappy]This is so rare you don't even know! Gotta be worth like 10 hundred cans! | [s:.8][m:veryhappy]你都不知道这个东西有多稀有！能值10百个易拉罐！[/s] | [s:.8][m:veryhappy]你都不知道这个东西有多稀有！能值十百个易拉罐！[/s] |
| `NPC_JACK_JACK_GAINALTFURNITURE_5` | [m:happy]Good work finding that! Seriously, I only seen like 7 of those things in like ever! | [s:.8][m:happy]你能找到这个，太厉害了！我这辈子好像才见过七个！[/s] | [m:happy][s:.8]你能找到这个，太厉害了！我这辈子好像才见过七个！[/s] |
| `NPC_JACK_JACK_GAINALTFURNITURE_8` | [m:happy]Go find more!<br>You'll look so cool! | [s:.8][m:happy]再去找！<br>你会变得超级酷！[/s] | [m:happy][s:.8]再去找！<br>你会变得超级酷！[/s] |
| `NPC_JACK_JACK_MAX1_3` | [m:happy]We'll stay on the lookout.  Maybe you'll see something he touched in the shop soon! | [s:.8][m:happy]我们会多留心的，你说不定这两天就会在店里看到它碰过的东西！[/s] | [m:happy][s:.8]我们会多留心的，你说不定这两天就会在店里看到它碰过的东西！[/s] |
| `NPC_JACK_JACK_MAX2_1` | [m:happy]All these kitties you are sending is making the Nona Cat happy! | [s:.8][m:happy]你送来了那些猫，阿婆猫好开心！[/s] | [m:happy][s:.8]你送来了那些猫，阿婆猫好开心！[/s] |
| `NPC_JACK_JACK_MAX3_3` | [m:happy]I spooked Nona once so bad. She just went to sleep, she was so scared! | [s:.8][m:happy]我有次把阿婆吓得够呛，吓得她直接睡过去了！[/s] | [m:happy][s:.8]我有次把阿婆吓得够呛，吓得她直接睡过去了！[/s] |
| `NPC_JACK_JACK_MAX4_3` | [m:happy]Then he went meowing around the room touching stuff! | [s:.8][m:happy]然后他就喵喵叫，在房间里碰这碰那！[/s] | [m:happy][s:.8]然后他就喵喵叫，在房间里碰这碰那！[/s] |
| `NPC_JACK_JACK_MAX5_1` | [m:happy]So me and the Nona cat are friends now! | [s:.8][m:happy]我跟阿婆猫交朋友了！[/s] | [m:happy][s:.8]我跟阿婆猫交朋友了！[/s] |
| `NPC_JACK_JACK_MAX_INTRO_2` | [m:shocked]There are like 81 hundred things up here now! It's crazy! | [s:.8][m:shocked]这上边现在有差不多81百个东西了！难以置信！[/s] | [s:.8][m:shocked]这上边东西特别多，有八十一个一百！太多啦！[/s] |
| `NPC_JACK_JACK_MAX_INTRO_3` | [m:paranoid]... | [s:.8][m:paranoid]……[/s] | [m:paranoid]…… |
| `NPC_JACK_JACK_MAX_INTRO_5` | [m:happy]Oh wow, Nona says something special might happen if you keep sending me those bent fluffies! | [s:.8][m:happy]哇，阿婆说你如果继续送我那些歪七扭八的毛球，有可能发生不一般的事情！[/s] | [m:happy][s:.8]哇，阿婆说你如果继续送我那些歪七扭八的毛球，有可能发生不一般的事情！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE1_1` | [m:happy]Oh hey! | [s:.8][m:happy]诶！[/s] | [m:happy][s:.8]诶！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE1_11` | [m:happy]Send me more of those broken kitties! | [s:.8][m:happy]再有残废小猫，就继续送过来！[/s] | [m:happy][s:.8]再有残废小猫，就继续送过来！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE1_3` | [m:happy]I bet you could buy all her treasures in no time! | [s:.8][m:happy]肯定要不了几天就能买光她的宝贝！[/s] | [m:happy][s:.8]肯定要不了几天就能买光她的宝贝！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE1_7` | [m:happy]Well that's what I'm doing to those cats you'd send me! | [s:.8][m:happy]你给我的猫，我就是把它们的骨头全都弄断了！[/s] | [m:happy][s:.8]你给我的猫，我就是把它们的骨头全都弄断了！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE2_5` | [m:happy]Yeah, I bet if I had a whole army of those guys I could save my Nona so fast, fires would happen! | [s:.8][m:happy]对！我要是能有一支喵喵大军，那救阿婆肯定超级快，快到起火！[/s] | [m:happy][s:.8]对！我要是能有一支喵喵大军，那救阿婆肯定超级快，快到起火！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE2_7` | [m:angry]NO NONA! | [s:.8][m:angry]没有啊，阿婆![/s] | [s:.8][m:angry]没有啊，阿婆！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE3_10` | [m:happy]LOL | [s:.8][m:happy]笑死了[/s] | [m:happy][s:.8]笑死了[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE3_6` | [m:happy]Don't worry though, I'm still kicking the walls and pulling her arms! | [s:.8][m:happy]不过放心，我还在踹墙、拉她胳膊！[/s] | [m:happy][s:.8]不过放心，我还在踹墙、拉她胳膊！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE4_11` | [m:happy]Anyway, keep sending me kitties and I'll give you goodies! | [s:.8][m:happy]总而言之，继续送我小猫，我就给你好东西！[/s] | [m:happy][s:.8]总而言之，继续送我小猫，我就给你好东西！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE4_8` | [m:happy]That's my new mystery to solve! | [s:.8][m:happy]我要去破解这个新的谜团！[/s] | [m:happy][s:.8]我要去破解这个新的谜团！[/s] |
| `NPC_JACK_JACK_SHOPUPGRADE4_9` | [m:default]Nona is old news, and I don't even know how to read the newspaper! | [s:.8][m:default]阿婆已经是旧新闻了，而且我都看不懂报纸！[/s] | [s:.8][m:default]阿婆的事情已经是旧新闻了，再说了，我都看不懂报纸！[/s] |
| `NPC_JACK_JACK_ZARA_7` | [m:happy]Really twist his arm when you do it too! | [s:.8][m:happy]顺便再使劲儿拧他的胳膊！[/s] | [m:happy][s:.8]顺便再使劲儿拧他的胳膊！[/s] |
| `NPC_JACK_PURCHASE_ITEM_1` | [m:happy]Oh cool, money! | [s:.8][m:happy]好诶，赚钱啦！[/s] | [m:happy][s:.8]好诶，赚钱啦！[/s] |
| `NPC_JACK_UNKNOWN_1` | You appear to have unlocked something, but I don't have dialog for it. Congrats. Also fix this. | [s:.8]你好像解锁什么了，可我没有对应的台词。恭喜了，另外处理一下这个。[/s] | 你好像解锁什么了，但我没有对应的台词。恭喜了，另外处理一下这个。 |
| `NPC_MAP_TOOLTIP_JACK` | Wants cats with injuries. | 只要有伤的猫。 | 只要落下伤残的猫。 |
| `NPC_MAP_TOOLTIP_NEXTREWARD` | Next Reward: {reward} | 下一项奖励：<br>{reward} | 下一项奖励：{reward} |
| `NPC_ORGANGRINDER_ORGAN_INTRO_10` | [m:shocked]"{organname}?" [m:happy]Wow, I like that name. [m:veryhappy]Actually I think that's my name too! | [m:shocked]“[f:NPCFont_OrganGrinder]{organname}[/f]?”[m:happy]嚯，这个名字不错。[m:veryhappy]我可能也是叫这个！ | [m:shocked]“[f:NPCFont_OrganGrinder]{organname}[/f]？”[m:happy]嚯，这个名字不错。[m:veryhappy]我可能也是叫这个！ |
| `NPC_ORGANGRINDER_ORGAN_INTRO_16` | Anyway, if you notice anyone following you around grinding their teeth, it's just me. | 不说那些了，回头要是看见后边跟了个咬牙切齿的人，放心，那就是我。 | 对了，回头要是发现身后跟了个人，还把牙齿咬得咯吱吱响，放心，那人是我。 |
| `NPC_ORGANGRINDER_ORGAN_MAX4_3` | [m:happy]Shove that inside something and call me in the morning! | [m:happy]找个什么地方把它塞进去，早上再打给我！ | [m:happy]找个什么地方扎一针，明天早上再联系我！ |
| `NPC_ORGANGRINDER_ORGAN_THROBBINGDOMAIN_INTRO_3` | [m:angry]Do you have any clue how many corpses I had to eviscerate to build that wall of flesh? | [m:angry]知道我为了垒那面血肉之墙剖了多少尸体吗？！ | [m:angry]知道我为了垒那面血肉墙剖了多少尸体吗？！ |
| `NPC_ORGANGRINDER_ORGAN_TINA3_10` | [m:confused][s:.6]3. Hot fudge.[/s] | [m:confused][s:.6][f:NPCFont_OrganGrinder]3.[/f] 热咖喱酱。[/s] | [m:confused][s:.6][f:NPCFont_OrganGrinder]3.[/f]热咖喱酱。[/s] |
| `NPC_ORGANGRINDER_ORGAN_TINA3_11` | [s:.5][a:wave]3. Long walks on the beach.[/s][/a] | [s:.5][a:wave][f:NPCFont_OrganGrinder]3.[/f] 海边漫步。[/s][/a] | [s:.5][a:wave][f:NPCFont_OrganGrinder]3.[/f]海边漫步。[/s][/a] |
| `NPC_ORGANGRINDER_ORGAN_TINA3_12` | [m:bored][a:wave][s:.4]3. Blondes.[/s][/a] | [m:bored][a:wave][s:.4][f:NPCFont_OrganGrinder]3.[/f] 金发妞。[/s][/a] | [m:bored][a:wave][s:.4][f:NPCFont_OrganGrinder]3.[/f]金发妞。[/s][/a] |
| `NPC_ORGANGRINDER_ORGAN_TINA3_9` | [m:pondering][s:.8]3. Lasers.[/s] | [m:pondering][s:.8][f:NPCFont_OrganGrinder]3.[/f]  激光。[/s] | [m:pondering][s:.8][f:NPCFont_OrganGrinder]3.[/f]激光。[/s] |
| `NPC_ORGANGRINDER_ORGAN_UNLOCK_3` | [m:shocked]No wait, you are the cat lady? The one who keeps leaving me all those limp tasties! | [m:shocked]不对，等等，你是那个猫女士？以前是不是经常给我留那些面乎乎的好吃的？ | [m:shocked]不对，等等，你是养了一群猫的那个女人？以前是不是经常给我留那些软塌塌的好吃的？ |
| `NPC_ORGANGRINDER_ORGAN_UNLOCK_4` | [m:happy]Hey! I was just talking to someone who looked like you! Weird... | [m:happy]诶！我刚才见了个人，跟你长得一模一样！真是怪了…… | [m:happy]诶！我刚才看见个人，跟你长得一模一样！真是怪了…… |
| `NPC_ORGANGRINDER_ORGAN_UNLOCK_6` | [m:winking]The more corpses I collect, the juicier I become! | [m:winking]我捡的死猫越多，就越有料！ | [m:winking]我捡的死猫越多，我的汁水就越多！ |
| `NPC_ORGANGRINDER_ORGAN_UPGRADE1_3` | [m:questioning]I'm like the tin man from that movie The Wizard! But instead of oil i need plasma... to play video games!! | [m:questioning]我跟《奥兹巫师》的铁皮人一样！但他需要的是油，我需要液……晶屏幕打游戏！！ | [m:questioning]我跟《奥兹巫师》的铁皮人一样！但他缺的是油，我缺的是液……晶屏幕打游戏！！ |
| `NPC_ORGANGRINDER_ORGAN_UPGRADE2_4` | [m:pondering]Maybe next time when my lips aren't so scabby we can do a french kiss?... it's just an idea. | [m:pondering]要不等我嘴上没这么多痂了，我们下次试一试法式湿吻？……我就随便一说。 | [m:pondering]要不等我嘴上没这么多痂了，我们下次试一试舌吻？……我就随便一说。 |
| `NPC_ORGANGRINDER_ORGAN_UPGRADE6_6` | [m:scared]A baby! A baby boy that was 2 babies in one! | [m:scared]有个婴儿！是个男孩儿，身体里塞了两个婴儿！ | [m:scared]有个婴儿！是个男孩儿，是两个小孩长在一起了！ |
| `NPC_ORGANGRINDER_SHOP_TOOLTIP` | {name}.<br>{desc} | {name}。<br>{desc} | [s:.8]{name}。<br>{desc}[/s] |
| `NPC_ORGANGRINDER_UNKNOWN_1` | You appear to have unlocked something, but I don't have dialog for it. Congrats. Also fix this. | 你好像解锁什么了，可我没有对应的台词。恭喜了，另外处理一下这个。 | 你好像解锁什么了，但我没有对应的台词。恭喜了，另外处理一下这个。 |
| `NPC_POPUP_BEANIES_VSCREATOR1_7` | [m:veryangry]"And for 35 long years I've tried to bring her back, rebuilding her from her original DNA 100 times over!" | [m:veryangry]“35年来，我一直想让她活过来，用她原来的基因来来回回重构了一百次！” | [m:veryangry]“三十五年了，我一直想让她回来，用她原来的基因来来回回造了她一百次！” |
| `NPC_POPUP_BEANIES_VSCREATOR3_4` | [m:veryangry]Did all that deja vu cause too much damage to your brain? | [m:veryangry]你不是因为那些既视感，大脑损伤太严重？ | [m:veryangry]既视感是不是把你的脑子弄坏了？ |
| `NPC_POPUP_BEANIES_VSCREATORINTRO_7` | [m:happy]It's simple, bring this narcissist down to his primordial form and I'll pop back in and help you arm the nuke. | [m:happy]很简单，把这个自恋狂打回元初形态，我就回来帮你启动核弹。 | [m:happy]很简单，把这个自恋狂打回元初形态，我就回来帮你解除核弹保险。 |
| `NPC_POPUP_BOSS_FIGHT_INTRO_2` | [m:happy]I trained Pebbles here myself.<br>[a:shake]He's about to rock your world.[/a] | [m:happy]这个石头是我亲手练出来的。<br>[a:shake]他马上就让你明白什么叫以卵击石。[/a] | [m:happy]这个石头是我亲手练出来的。<br>[a:shake]马上就让你见识见识什么叫以卵击石。[/a] |
| `NPC_POPUP_BOSS_FIGHT_ROUND2_3` | The turn order is usually the same every round. So pay attention to it!<br>Or don't. | 行动次序一般来说每轮都一样，所以多注意！<br>注不注意随你。 | 回合次序一般来说每轮都一样，所以多注意！<br>注不注意随你。 |
| `NPC_POPUP_FIRST_HOUSE_BOSS_TOMORROW_6` | [m:bored][s:.7]Sadly...[/s] | [m:bored][s:.7]可惜了…… | [m:bored][s:.7]可惜了……[/s] |
| `NPC_POPUP_HOUSE_INTRO_3` | [m:default]You've no doubt heard about me around town...<br>[m:happy]And yes, all the rumors are true! | [m:default]我知道，你必然在城里听过我的大名……<br>[m:happy]而且对，那些传闻都是真的！ | [m:default]你肯定在县里听过我的大名……<br>[m:happy]对，那些传闻都是真的！ |
| `NPC_POPUP_HOUSE_INTRO_7` | [m:veryhappy]God I'm so bad.<br>[m:default]Anyway, you can call me [b][s:1.2]Tink[/s][/b]. | [m:veryhappy]上帝啊，我怎么能这样。<br>[m:default]不说那些了，反正以后叫我[b][s:1.2]汀可[/s][/b]就行。 | [m:veryhappy]上帝啊，我怎么能这样。<br>[m:default]不说那些了，叫我[b][s:1.2]汀可[/s][/b]就好。 |
| `NPC_POPUP_HOUSE_PIPE_12` | [m:happy]But really we love to build! So if you gonna wanna have more house made, just ask Frank. | [s:.8][m:happy]但我们真的喜欢盖房子！你要是还想盖房子，就找弗兰克。[/s] | [m:happy][s:.8]但我们真的喜欢盖房子！你要是还想盖房子，就找弗兰克。[/s] |
| `NPC_POPUP_HOUSE_PIPE_13` | [m:default]Frank do need<br>to be paid though,<br>[s:.8]we don't work for<br>kisses no more.[/s]<br>[s:.7]No... Frank wants friends.[/s] | [s:.8][m:default]但弗兰克<br>也得收钱，[/s]<br>[s:.6]我们不能再为<br>亲亲白干活。[/s]<br>[s:.5]不行……弗兰克想交朋友。[/s] | [s:.8][m:default]可弗兰克<br>也得收钱呀，[/s]<br>[s:.6]现在光给亲亲，<br>我们可不干活了。[/s]<br>[s:.5]不行……弗兰克想交朋友。[/s] |
| `NPC_POPUP_HOUSE_PIPE_14` | [m:happy][a:shake][s:1.4]Cat friends![/s][/a] | [s:.8][m:happy][a:shake][s:1.4]想要猫猫朋友！[/s][/a][/s] | [m:happy][s:.8][a:shake][s:1.4]想要猫猫朋友！[/s][/a][/s] |
| `NPC_POPUP_HOUSE_PIPE_3` | [m:bored]The rain man sees what we be doing<br>[s:.8]and he tells on us.[/s] | [s:.8][m:bored]下雨的人能看见我们在干什么，[/s]<br>[s:.6]然后就去告密。[/s] | [s:.8][m:bored]下雨的人能看见我们在干什么，[/s]<br>[s:.6]然后就去告状。[/s] |
| `NPC_POPUP_HOUSE_PIPE_5` | [m:happy]We are Frank and we live under your house! | [s:.8][m:happy]我们是弗兰克，住在你家下面！[/s] | [m:happy][s:.8]我们是弗兰克，住在你家下面！[/s] |
| `NPC_POPUP_MELEE_CAT_SPIT_2` | You now have enough mana to cast your spell, [b]Spit[/b]. | 你的魔能现在够放法术[b]我啐[/b]了。 | 你的魔能现在够放法术[b]“我啐”[/b]了。 |
| `NPC_POPUP_MELEE_CAT_SPIT_3` | [m:pointleft]Select [b]Spit[/b], and aim it at the enemy! | [m:pointleft]选[b]我啐[/b]，然后对准敌人！ | [m:pointleft]选[b]“我啐”[/b]，然后对准敌人！ |
| `NPC_POPUP_MELEE_CAT_SPIT_FAIL_ALLY_2` | [m:default]Good thing you still have enough mana to cast [b]Spit[/b] again. | [m:default]幸好你的魔能还够再[b]我啐[/b]一次。 | [m:default]幸好你的魔能还够再[b]“我啐”[/b]一次。 |
| `NPC_POPUP_MELEE_CAT_SPIT_FAIL_ALLY_3` | You can cast spells as many times per turn as you want, as long as you have the mana. | 你只要还有魔能，法术一回合想放几次都行。 | 只要还有魔能，法术一回合想放几次都行。 |
| `NPC_POPUP_MELEE_CAT_SPIT_FAIL_ALLY_4` | So [b]Spit[/b] again! | 再[b]我啐[/b]一次！ | 再[b]啐[/b]一次！ |
| `NPC_POPUP_MELEE_CAT_SPIT_FAIL_MISS_3` | You can cast spells as many times per turn as you want, as long as you have the mana. | 你只要还有魔能，法术一回合想放几次都行。 | 只要还有魔能，法术一回合想放几次都行。 |
| `NPC_POPUP_MELEE_CAT_SPIT_FAIL_RAT_2` | [m:default]Good thing you still have enough mana to cast [b]Spit[/b] again. | [m:default]幸好你的魔能还够再[b]我啐[/b]一次。 | [m:default]幸好你的魔能还够再[b]“我啐”[/b]一次。 |
| `NPC_POPUP_MELEE_CAT_SPIT_FAIL_RAT_3` | You can cast spells as many times per turn as you want, as long as you have the mana. | 你只要还有魔能，法术一回合想放几次都行。 | 只要还有魔能，法术一回合想放几次都行。 |
| `NPC_POPUP_MELEE_CAT_SPIT_FAIL_RAT_4` | So [b]Spit[/b] again! | 再[b]我啐[/b]一次！ | 再[b]啐[/b]它一次！ |
| `NPC_POPUP_MELEE_CAT_SPIT_SUCCESS_2` | [m:default]You actually still have enough mana to cast [b]Spit[/b] again. | [m:default]你的魔能其实还能再[b]我啐[/b]一次。 | [m:default]你的魔能其实还能再[b]“我啐”[/b]一次。 |
| `NPC_POPUP_MELEE_CAT_SPIT_SUCCESS_3` | You can cast spells as many times per turn as you want, as long as you have the [b]mana[/b]. | 你只要还有[b]魔能[/b]，法术一回合想放几次都行。 | 只要还有[b]魔能[/b]，法术一回合想放几次都行。 |
| `NPC_POPUP_MELEE_OUT_OF_ACTIONS_4` | [m:default]You gain [b]mana[/b] at the end of your turn equal to your [img:int].<br>There's nothing left to do, so end your turn. | [m:default]每个回合结束时，你有多少[img:int]，就会获得多少[b]魔能[/b]。<br>现在没什么能干的了，结束回合吧。 | [m:default]每个回合结束时，你有多少 [img:int]，就会获得多少[b]魔能[/b]。<br>现在没什么能干的了，结束回合吧。 |
| `NPC_POPUP_RANGED_CAT_EARLY_ATTACK2_RAT_1` | [m:sad]OK well, you just wasted your attack. That rat was already dead. You sure desecrated its body though. | [m:sad]行吧，你把攻击浪费了。那个老鼠刚才就已经死了，你倒是毁辱了它的遗体。 | [m:sad]行吧，你把攻击浪费了。那个老鼠刚才就已经死了，你倒是连它尸体都不放过。 |
| `NPC_POPUP_STEVEN_SAVESCUM_100_1` | i | 我 | i |
| `NPC_POPUP_STEVEN_SAVESCUM_100_2` | am | 是 | am |
| `NPC_POPUP_STEVEN_SAVESCUM_100_3` | error | 错误 | error |
| `NPC_POPUP_STEVEN_SAVESCUM_4ALT2_2` | We don't need to do this whole song and dance every damn time! | 不用每次都又唱又跳地来这一套！ | 不用每次都折腾这么一大圈！ |
| `NPC_POPUP_STEVEN_SAVESCUM_4ALT3_4` | [m:veryhappy]IT'S STEVEN'S TURN! | [m:veryhappy]该史蒂文上了！[/s] | [m:veryhappy]该史蒂文上啦！ |
| `NPC_POPUP_STEVEN_SAVESCUM_HOUSEBOSS_100_1` | i | 我 | i |
| `NPC_POPUP_STEVEN_SAVESCUM_HOUSEBOSS_100_2` | am | 是 | am |
| `NPC_POPUP_STEVEN_SAVESCUM_HOUSEBOSS_100_3` | error | 错误 | error |
| `NPC_POPUP_STEVEN_SAVESCUM_HOUSEBOSS_2_1` | [m:veryangry][s:1.2]CHEATER! [a:shake]FCUKING[/a] CHEATER![/s] | [m:veryangry][s:1.5]赖、皮！[a:shake]淦你妈的[/a]赖皮鬼！[/s] | [m:veryangry][s:1.5]赖、皮！赖皮鬼！[/s] |
| `NPC_POPUP_STEVEN_SAVESCUM_INTRO_HOUSEBOSS_15` | [m:veryangry][s:1.5]SO STOP SAVE SCUMMING![/s] | [m:veryangry][s:1.7]所以别再刷存档了！！[/s] | [m:veryangry][s:1.7]所以别再回档耍赖了！！[/s] |
| `NPC_POPUP_STEVEN_SAVESCUM_INTRO_HOUSEBOSS_3` | [m:default]But from here on out you're probably going to remember me as that Mr. Resetti guy. | [m:default]不过从现在开始，我可能要变成你的“电源叔叔”了。 | [b][m:default]不过从现在开始，我可能要变成你的“电源叔叔”了。[/b] |
| `NPC_POPUP_STEVEN_SAVESCUM_INTRO_HOUSEBOSS_5` | [m:happy]Yeah, I'm here because I can see you are [a:shake]fcuking[/a] with the game save. | [m:happy]对，我冒出来是因为看见你[a:shake]他妈乱搞[/a]存档。 | [m:happy]对，我冒出来就是因为看见你[a:shake]他妈乱搞[/a]存档。 |
| `NPC_STEVEN_STEVEN_INTRODUCTION_13` | [m:winking]You can also resummon old house bosses too! | [m:winking]还能把之前房子的头目再召唤出来！ | [m:winking]还能把之前打过的家园头目再召唤出来！ |
| `NPC_STEVEN_STEVEN_POSTENDGAME_1` | [m:shocked]NO ONE EXPECTS THE STEVEN ENDING! | [m:shocked][s:1.5]谁都没想到有史蒂文结局！[/s] | [m:shocked][s:1.5]谁都没想到，还有个史蒂文结局！[/s] |
| `NPC_STEVEN_STEVEN_UNLOCK_ACT2_IMPOSSIBLE_4` | [m:veryhappy]HA! Gotcha, bitch! | [m:veryhappy]哈！贱人，想歪了吧！ | [m:veryhappy]哈！想歪了吧，贱人！ |
| `NPC_STEVEN_STEVEN_UNLOCK_ACT3_HARD_4` | [m:shocked]! | [m:shocked]！ | [s:.8][m:shocked]！[/s] |
| `NPC_STEVEN_STEVEN_UNLOCK_ACT3_HARD_8` | [m:shocked]! | [m:shocked]！ | [s:.8][m:shocked]！[/s] |
| `NPC_STEVEN_UNKNOWN_1` | You appear to have unlocked something, but I don't have dialog for it. Congrats. Also fix this. | 你好像解锁什么了，可我没有对应的台词。恭喜了，另外处理一下这个。 | 你好像解锁什么了，但我没有对应的台词。恭喜了，另外处理一下这个。 |
| `NPC_TINK_ALSO_1` | Also... | 还有…… | 另外…… |
| `NPC_TINK_TINK_BASESTATS_8` | [m:pondering]Bonus stats are modifiers.  Kittens wont inherit these at all... they are just, you know... | [m:pondering]额外属性是调整因子，小猫崽子完全不会遗传……这些属性都是，就是…… | [m:pondering]属性上那些加加减减的，都是后天的，小猫崽子不会遗传……那些加减号都是…… |
| `NPC_TINK_TINK_BEGIN_ACCEPTING_CATS_10` | What's this about you and me being pipe buddies? | 我跟你怎么成管子基友了？什么情况？ | 我跟你怎么成管子搭子了？什么情况？ |
| `NPC_TINK_TINK_MAX2_5` | [m:sad]But I guess lingerie is off the table tonight... | [m:sad]晚上的内衣也不用想了…… | [m:sad]晚上的情趣内衣也不用想了…… |
| `NPC_TINK_TINK_MAX4_10` | [m:veryangry]YOUR TIME IS COMING! WATCH YOUR BACK! | [m:veryangry]你活不长了！给我小心点！ | [m:veryangry]有你倒霉的时候！给我小心点儿！ |
| `NPC_TINK_TINK_RELATIONSHIPS_13` | [m:veryangry]DIE OF A HEART ATTACK ON TOP OF THEIR WIFE!<br>KILLING THEM BOTH! | [m:veryangry]心脏病发作，死的压在自己老婆身上！<br>两个人一块去死！ | [m:veryangry]心脏病发作，死的时候压在自己老婆身上！<br>两个人一块去死！ |
| `NPC_TINK_TINK_RELATIONSHIPS_19` | [m:shocked]Anyway, I gotta use the little girl's room... | [m:shocked]好了，我得去补个妆了…… | [m:shocked]好了，人家得去补个妆了…… |
| `NPC_TINK_TINK_SEXUALITY_6` | [m:pondering]Pan, Demi, Poly, Andro, Auto, Feebis, Beepis, Gyne, Mono, Gray, Cetero, Multi or even Curious! | [m:pondering]泛性恋、半性恋、多性恋、男性恋、自性恋、菲比斯、比皮斯、女性恋、单性恋、灰色性向、超性恋、多元性向甚至是好奇！ | [m:pondering]泛性恋、半性恋、多性恋、男性恋、自性恋、菲比斯、比皮斯、女性恋、单性恋、灰色性向、超性恋、多元性向，连还在探索的都看得出来！ |
| `NPC_TINK_TINK_TERMINATOR_13` | [m:happy]My double life would have so many twists and turns, your nipples would turn purple... | [m:happy]我的双面生活肯定天天狗血不断，跌宕起伏到你乳头发紫…… | [m:happy]我的双面人生肯定天天狗血不断，跌宕起伏到听得你奶头都发紫…… |
| `NPC_TINK_TINK_TERMINATOR_2` | But this big nude cat with multiple guns and an Austrian accent came by my place last night. | 我这边昨天夜里来了只猫，大块头，什么都没穿，扛着几把枪，说话有奥地利的口音。 | 我这边昨天夜里来了只猫，大块头，什么都没穿，带着几把枪，说话有奥地利的口音。 |
| `NPC_TINK_TINK_TERMINATOR_5` | [m:shocked]Then he just started pop locking.  Like busting out the robot right there in front of me. | [m:shocked]然后就跳起来机械锁舞了，当着我的面就跳起来了。 | [m:shocked]然后就在我眼前跳起来机械舞了，动作一卡一卡的。 |
| `NPC_TINK_TINK_TIPS_BASESTATS_3` | [m:mocking]Ignore any bonus modifiers, base stats are the only stat that matters for breeding! | [m:mocking]额外的调整因子都不用看，培育只看基础属性！ | [m:mocking]属性后面的加加减减都不用看，培育只需要看基础属性！ |
| `NPC_TINK_TINK_TIPS_MULTICLASSING_4` | [m:scared]I realize how nerdy that just sounded...<br>Sorry, my ex was a<br>"dungeon master". | [m:scared]我刚才说的太专业了……<br>对不起，因为我有个前任是<br>“地下城主”。 | [m:scared]我刚才说的太专业了……<br>都怪我有个前任是<br>“地下城主”。 |
| `NPC_TINK_TINK_TIPS_MUTATION_4` | [m:happy]Need an extra hand around the house? Maybe you can grow one!? | [m:happy]家里想再有个谁来搭把手？你自己说不定就能让猫长出来一只手？！ | [m:happy]家里想再有个谁来搭把手？你自己说不定就能让猫长出手来？！ |
| `NPC_TINK_UNKNOWN_1` | You appear to have unlocked something, but I don't have dialog for it. Congrats. Also fix this. | 你好像解锁什么了，可我没有对应的台词。恭喜了，另外处理一下这个。 | 你好像解锁什么了，但我没有对应的台词。恭喜了，另外处理一下这个。 |
| `NPC_TINK_UNPROMPTED_I_1` | [m:angry]Oh it's you. Let's cut to it, I'm in a mood today... | [m:angry]哦，是你啊。我们开门见山，我今天心情不好…… | [m:angry]哦，是你啊。我今天没心情绕弯子，我们有话直说…… |
| `NPC_TRACY_SHOP_TOOLTIP` | {name}.<br>{desc} | {name}。<br>{desc} | [s:.8]{name}。<br>{desc}[/s] |
| `NPC_TRACY_SHOP_WELCOME_CAVES_2` | Wanna buy something? All proceeds go to exploited animals. | 买点什么？所有收益都会捐给受剥削的小动物。 | 买点什么？本店所有收入都会用来帮助受剥削的动物。 |
| `NPC_TRACY_SHOP_WELCOME_THEEND_1` | Oh my God! A friend!? | 我的上帝啊！朋友来了！？ | 我的上帝啊！有朋友来了！？ |
| `NPC_TRACY_TRACY_BLANKCOLLAR1_6` | [m:angry]So I assume they have value to fellow Nazis like yourself! | [m:angry]你同为纳粹，应该会觉得这种东西有价值！ | [m:angry]我看你跟他一样，也是纳粹，那你肯定用得上！ |
| `NPC_TRACY_TRACY_FOODSTORAGE3_10` | [m:angry]Oh, am I supposed to work for you now? It's my job to find write-offs for capitalist gains? | [m:angry]噢，我现在还得给你干活吗？我的工作内容也包括帮资本家想办法冲账避税吗？ | [m:angry]噢，我现在还得给你干活吗？还要帮资本家想办法冲账避税吗？ |
| `NPC_TRACY_TRACY_FOODSTORAGE4_9` | [m:veryangry][a:shake]"AN ANIMAL CAN'T BE OWNED!"[/a]<br>I'd yell as I start going to town on 'em all! | [m:veryangry][a:shake]“动物不是财产！”[/a]<br>我就一边喊这个，一边办了他们一家人！ | [m:veryangry][a:shake]“动物不是财产！”[/a]<br>我就一边喊着这个，一边办了他们一家人！ |
| `NPC_TRACY_TRACY_FOODSTORAGE6_2` | [m:questioning]Are you some kind of prepper? What's the deal with the food lockers? | [m:questioning]你是什么有备一族吗？买这么多食物柜子干什么？ | [m:questioning]你这是在囤物资，准备迎接末日吗？买这么多冷柜干什么？ |
| `NPC_TRACY_TRACY_FOODSTORAGE8_8` | [m:angry]And I don't care if he chewed off his own hand and nubbed the lock through the bars 'till it unlatched! | [m:angry]我管他是不是咬断了自己的手，再拿手穿到栏杆外边把锁捅开的！ | [m:angry]我管他是不是咬断了自己的手，再拿那截手穿到栏杆外边把锁捅开的！ |
| `NPC_TRACY_TRACY_FOODSTORAGE9_3` | [m:pondering]Will I too become an old spinster cat hoarding maniac... | [m:pondering]我也会变成失心疯的老处女，成天没了命地养猫吗…… | [m:pondering]我也会变成没结过婚的疯老太婆吗，成天没了命地养猫…… |
| `NPC_TRACY_TRACY_IDOL1_3` | [b]If you purchased "Scratch scratch" in the last 6 years and suffered a stroke, heart attack, rectal cancer or scabies, | [b]如果您过去6年购买过“扒拉扒拉”，而且因此中风发作、心梗发作或者罹患直肠癌或疥疮， | [b]如果您过去6年购买过“扒拉扒拉”，而且中风发作、心梗发作或者罹患直肠癌或疥疮， |
| `NPC_TRACY_TRACY_IDOL1_4` | [b]P Mart would like to deliver a deep heartfelt apology.  And to show we care, we offer all patrons 10% off select litter products for the rest of the month![/b] | [b]喵尔玛在此致以最深切的歉意。为了表达我们对所有顾客的关心，指定猫砂产品本月将全场9折！[/b] | [b]喵尔玛在此向您致以诚挚的歉意。为表关怀，即日起至本月底，所有顾客购买指定猫砂产品均可享9折优惠！[/b] |
| `NPC_TRACY_TRACY_IDOL2_5` | [m:angry]Some indigenous religion is getting exploited here... | [m:angry]这个肯定是剥削了哪个原住民的宗教…… | [m:angry]肯定有人在拿某个原住民族的信仰牟利…… |
| `NPC_TRACY_TRACY_IDOL4_5` | [m:default]Don't you remember that episode of that show where the kids found an idol... | [m:default]你不记得那个电视剧有一集吗，就是几个孩子捡到一个雕像…… | [m:default]你不记得那个电视剧有一集吗，就是几个孩子捡到个雕像…… |
| `NPC_TRACY_TRACY_IDOL5_1` | [m:happy][b]P Mart wants to dispel the rumors that the tainted meat found in the storage lockers behind Pinky Winkies was in any way associated with this<br>P Mart chain. | [m:happy][b]丁莱士门店后面储物柜发现受污染的肉类，近期有谣言称与本<br>喵尔玛连锁店<br>存在关联。 | [m:happy][b]丁莱士门店后面储物柜发现受污染的肉类，近期有谣言称与本<br>喵尔玛连锁店存在关联。我公司在此郑重声明，请勿相信此类谣言。 |
| `NPC_TRACY_TRACY_IDOL6_7` | [m:pondering]Plenty of people in prominent job fields are psychos... like CEOs for example. | [m:pondering]有头有脸的行业很多人都是精神病……比如那些总裁。 | [m:pondering]很多重要岗位的人都是精神病……比如那些总裁。 |
| `NPC_TRACY_TRACY_IDOL7_14` | WHY ARE YOU LOOKING AT ME LIKE THAT? I SWEAR TO GOD I'LL QUIT! | 这个表情看着我是什么意思？我对上帝发誓，我过两天就辞职！ | 这个表情看着我是什么意思？我对上帝发誓，我真的会辞职！ |
| `NPC_TRACY_TRACY_IDOL7_16` | [m:questioning]No, tomorrow. Tomorrow I'll quit... and this store will crumble along with everyone in it! | [m:questioning]不要过两天，明天，我明天就辞职……然后这家店连人带店就都得垮了！ | [m:questioning]明天，我明天就辞职……然后这家店连人带店就都得垮了！ |
| `NPC_TRACY_TRACY_IDOL7_7` | [m:happy]That was just one of the many thoughtful and incredibly well written zingers my letter featured. | [m:happy]这只是信上众多的金句之一，句句写得都用心，都是经过了我的推敲…… | [m:happy]这只是信上众多的金句之一，句句写得都用心，都是经过了我的…… |
| `NPC_TRACY_TRACY_INTRODUCTION_13` | [m:shocked]! | [m:shocked]！ | [s:.8][m:shocked]！[/s] |
| `NPC_TRACY_TRACY_INTRODUCTION_17` | Welcome to P Mart, where our love for your pets is never ending... | 欢迎光临喵尔玛，我们全方位无止境关爱您的宠物…… | 欢迎光临喵尔玛，我们对您家宠物的关爱永无止境…… |
| `NPC_TRACY_TRACY_INTRODUCTION_20` | Every donation of a cat age 5 or older will go directly to the expansion of this location. | 我们收到的所有5岁及以上的猫，都会直接用于扩大品牌的经营规模。 | 我们收到的所有年满5岁的猫，都会直接用于本店扩建。 |
| `NPC_TRACY_TRACY_INTRODUCTION_4` | [m:default]I assume you identify as a "pet lover" by how you carry yourself? | [m:default]看你这副样子，我猜你觉得自己是“爱宠人士”咯？ | [m:default]看你这个派头，我猜你的自我认同应该是“爱宠人士”咯？ |
| `NPC_TRACY_TRACY_KAIJUFIGHT_7` | [m:veryangry]And my landlord can go to hell if he thinks I'm paying for the last 7 days! | [m:veryangry]我这7天的房租，房东要是想让我白交，那他就可以去死了！ | [m:veryangry]我这七天的房租，房东要是想让我白交，那他就可以去死了！ |
| `NPC_TRACY_TRACY_MAX_INTRO_3` | [m:default]Management has informed me that from here on out, you'll only be gaining items from... | [m:default]管理层通知我，从现在开始，你的物品获取渠道将限定为…… | [m:default]管理层通知我，从现在开始，以后你要领取会员奖励，就只能通过…… |
| `NPC_TRACY_UNKNOWN_1` | You appear to have unlocked something, but I don't have dialog for it. Congrats. Also fix this. | 你好像解锁什么了，可我没有对应的台词。恭喜了，另外处理一下这个。 | 你好像解锁什么了，但我没有对应的台词。恭喜了，另外处理一下这个。 |
| `NPC_TRACY_UNPROMPTED_1` | [m:happy]Welcome to P Mart,<br>where our love for your pets is never ending... | [m:happy]欢迎光临喵尔玛，<br>我们对你家孩子的爱永无止境…… | [m:happy]欢迎光临喵尔玛，<br>我们对您家宠物的爱永无止境…… |
| `OBJECT_GROUNDEDSPEAR_NAME` | Spear | 标枪 | 长矛 |
| `OBJECT_HARPOONTRAP_DESC` | Harpoons units that end movement in front of it. | 会叉住停在正前方的单位。 | 会叉住在正前方结束移动的单位。 |
| `OBJECT_MINIVOLCANO_DESC` | Spawns lava rocks when attacked. | 受到攻击时会产生熔岩石头。 | 受到攻击时会产生岩浆石头。 |
| `OBJECT_POOP_NAME` | Poop | 便便 | 㞎㞎 |
| `PASSIVE_ALMSFORTHEPOOR2_DESC` | When you gain coins, you gain +1 [img:divineshield] and all allies heal HP and gain [img:lck] equal to the number of coins gained. | 你获得钱时，你自己[img:divineshield]+1，同时所有友方恢复生命、[img:lck]提升，幅度都等于本次所获钱的数量。 | 你获得钱时，你自己 [img:divineshield]+1，同时所有友方恢复生命、[img:lck]提升，幅度都等于本次所获钱的数量。 |
| `PASSIVE_ALMSFORTHEPOOR_DESC` | When you gain coins, all allies heal +1 HP and gain +1 [img:lck]. | 你获得钱时，所有友方恢复1点生命，而且[img:lck]+1。 | 你获得钱时，所有友方恢复1点生命，而且 [img:lck]+1。 |
| `PASSIVE_AMPLIFY2_DESC` | +1 Magic Damage for every 3 [img:cha] you have. | 每有3点[img:cha]，魔法伤害就+1。 | 每有3点 [img:cha]，魔法伤害就+1。 |
| `PASSIVE_BACKSTABBER2_DESC` | Your backstabs are always critical.<br>When you land a critical hit, gain a random stat up. | 你的背刺一定暴击。<br>你每次暴击时，随机1种属性提升。 | 你的背刺一定暴击。<br>你每次暴击时，随机1项属性+1。 |
| `PASSIVE_BECKON2_DESC` | Your basic attack has +4 Knockback and Chain Knockback. | 你普通攻击的击退距离+4，而且可以连锁击退 | 你普通攻击的击退+4，而且可以连锁击退 |
| `PASSIVE_BECKON_DESC` | Your basic attack has +4 Knockback. | 你普通攻击的击退距离+4。 | 你普通攻击的击退+4。 |
| `PASSIVE_BLESSED2_DESC` | +3 Health Regeneration Gain +1 to 3 random stats at the start of each turn. | 生命自然恢复+3。每个回合开始时，随机3项属性分别+1。 | 生命自然恢复+3。每个回合开始时，属性随机提升3次，每次有1项+1。 |
| `PASSIVE_BLESSED_DESC` | Gain +1 to 2 random stats at the start of each turn. | 每个回合开始时，随机2项属性分别+1。 | 每个回合开始时，属性随机提升2次，每次有1项+1。 |
| `PASSIVE_BLESSINGOFHOLYFIRE2_DESC` | Holy-element spells deal triple damage to enemies instead of healing and inflict Burn 3. <br>This blessing is lost when you kill a unit. | 神圣系法术不再治疗，而是对敌人造成三倍伤害、施加3层【灼烧】。<br>你击杀单位时会失去这个福佑。 | 神圣系法术不会治疗敌人，而是对敌人造成三倍伤害、施加3层【灼烧】。<br>你击杀单位时会失去这个福佑。 |
| `PASSIVE_BLESSINGOFSPIRIT2_DESC` | When you end your turn, you and all allies heal 3 HP, gain 3 mana and gain +1 to 3 random stats. This blessing is lost when you cast a spell. | 你的回合结束时，你和所有友方恢复3点生命和3点魔能，随机3项属性+1。你施放法术会失去这个福佑。 | 你的回合结束时，你和所有友方恢复3点生命和3点魔能，属性随机提升3次，每次有1项+1。你施放法术会失去这个福佑。 |
| `PASSIVE_BRAINGEYSER2_DESC` | When you gain excess mana, emit that many Sparkles and remove all your debuffs. | 你的魔能超出上限时，放出【闪光】，数量等于超出上限的魔能，同时清除自身所有减益 | 你的魔能超出上限时，放出【闪光】，数量等于超出上限的魔能，同时清除自身所有减益。 |
| `PASSIVE_BRICKSKIN2_DESC` | Any [img:shield] you gain is increased by 2. | 每当你获得[img:shield]，[img:shield]额外+2。 | 每当你获得 [img:shield]， 额外获得2点。 |
| `PASSIVE_BRICKSKIN_DESC` | Any [img:shield] you gain is increased by 2. | 每当你获得[img:shield]，[img:shield]额外+2。 | 每当你获得 [img:shield]， 额外获得2点。 |
| `PASSIVE_BUDDYSYSTEM2_DESC` | When you lose [img:divineshield], all your familiars gain +1 [img:divineshield]. When your crow loses [img:divineshield], gain +1 [img:divineshield]. | 你失去[img:divineshield]时，你所有跟班[img:divineshield]+1。你的乌鸦失去[img:divineshield]时，你[img:divineshield]+1。 | 你失去 [img:divineshield]时，你所有跟班 [img:divineshield]+1。你的乌鸦失去 [img:divineshield]时，你 [img:divineshield]+1。 |
| `PASSIVE_BUDDYSYSTEM_DESC` | When you lose [img:divineshield], your crow gains +1 [img:divineshield]. When your crow loses [img:divineshield], gain +1 [img:divineshield]. | 你失去[img:divineshield]时，你的乌鸦[img:divineshield]+1。你的乌鸦失去[img:divineshield]时，你[img:divineshield]+1。 | 你失去 [img:divineshield]时，你的乌鸦 [img:divineshield]+1。你的乌鸦失去 [img:divineshield]时，你 [img:divineshield]+1。 |
| `PASSIVE_CAREFUL2_DESC` | Damage you deal to other allies is reduced to 0. You cannot inflict debuffs on other allies.<br>You are careful in many other ways too. | 你对友方造成的伤害变成0。你也不会对友方施加减益。<br>而且你其他很多事情也都很小心。 | 你对其他友方造成的伤害变成0。你也不会对友方施加减益。<br>而且你其他很多事情也都很小心。 |
| `PASSIVE_CAREFUL_DESC` | Damage you deal to other allies is reduced to 0. | 你对友方造成的伤害变成0。 | 你对其他友方造成的伤害变成0。 |
| `PASSIVE_CHAINKNOCKBACK2_DESC` | Your basic attack gains +1 Knockback.<br>All knockback you deal is increased by 2 and deals +1 extra damage.<br>Units you knockback will Knockback other units further. | 你普通攻击的击退距离+1。<br>你造成的所有击退距离+2，同时伤害+1。<br>你击退的单位也会击退其他单位，而且击退得更远。 | 你普通攻击的击退+1。<br>你造成的所有击退+2，同时击退伤害+1。<br>你击退的单位也会击退其他单位，而且击退得更远。 |
| `PASSIVE_CHAINKNOCKBACK_DESC` | Your basic attack gains +1 Knockback.<br>Units you knockback will Knockback other units. | 你普通攻击的击退距离+1。<br>你击退的单位也会击退其他单位。 | 你普通攻击的击退+1。<br>你击退的单位也会击退其他单位。 |
| `PASSIVE_CHARGEUP2_DESC` | If you end your turn with 0 mana, gain +1 Magic Damage and the next spell you cast is free. | 你的回合结束时，如果你的魔能是0，那么魔法伤害+1，而且下一次施放的法术不耗费魔能 | 你的回合结束时，如果你的魔能是0，那么魔法伤害+1，而且下一次施放的法术不耗费魔能。 |
| `PASSIVE_CRITICAL2_DESC` | Your critical hits deal +100% more damage and inflict Bleed and Weakness 1.  Gain +1 [img:lck] whenever you make a critical hit. | 你的暴击伤害+100%，同时会造成1层【出血】和1层【虚弱】。你只要暴击，就[img:lck]+1。 | 你的暴击伤害+100%，同时会造成1层【出血】和1层【虚弱】。你只要暴击，就 [img:lck]+1。 |
| `PASSIVE_CRITICAL_DESC` | Your critical hits deal +100% more damage. Gain +1 [img:lck] whenever you make a critical hit. | 你的暴击伤害+100%。你只要暴击，就[img:lck]+1。 | 你的暴击伤害+100%。你只要暴击，就 [img:lck]+1。 |
| `PASSIVE_DAUNT2_DESC` | Small enemies won't attack you.<br>Inflict Fear 1 on units that contact or attack you. | 小型敌人不会攻击你。<br>攻击或接触到你的单位会获得1层【害怕】。 | 小型敌人不会攻击你。<br>单位攻击或接触你时，会获得1层【害怕】。 |
| `PASSIVE_DEATHSDOOR2_DESC` | While you're at 5 or fewer HP, your spells cost 1 mana, but can only be cast once per turn. | 你生命不多于5点时，你的所有法术耗费1点魔能，但每个回合只能施放1次。 | 你生命不多于5点时，你的所有法术魔能耗费为1，但每个法术每回合只能施放1次。 |
| `PASSIVE_DEATHSDOOR_DESC` | While you're at 1 HP, your spells cost 1 mana, but can only be cast once per turn. | 你生命只剩1点时，你的所有法术耗费1点魔能，但每个回合只能施放1次。 | 你生命只剩1点时，你的所有法术魔能耗费为1，但每个法术每回合只能施放1次。 |
| `PASSIVE_DIRTYCLAWS2_DESC` | Your basic attack inflicts Poison 1 and Bleed 1. <br>Your physical attacks on Poisoned or Bleeding units inflict +1 Poison and/or Bleed. | 你的普通攻击会施加1层【中毒】和1层【出血】。<br>如果敌人已经【中毒】或者【出血】，你的物理攻击会令其【中毒】+1和/或【出血】+1。 | 你的普通攻击会施加1层【中毒】和1层【出血】。<br>如果单位已经【中毒】或者【出血】，你的物理攻击会令其【中毒】+1和/或【出血】+1。 |
| `PASSIVE_DIRTYCLAWS_DESC` | Your physical attacks on Poisoned or Bleeding units inflict +1 Poison and/or Bleed. | 如果敌人已经【中毒】或者【出血】，你的物理攻击会令其【中毒】+1和/或【出血】+1。 | 如果单位已经【中毒】或者【出血】，你的物理攻击会令其【中毒】+1和/或【出血】+1。 |
| `PASSIVE_DOUBLETHROW2_DESC` | Your basic attack hits thrice for 1/3rd damage. | 你的普通攻击会打3下，每下只有1/3伤害。 | 你的普通攻击会打3下，每下只有1/3的伤害。 |
| `PASSIVE_DOUBLETHROW_DESC` | Your basic attack hits twice for half damage. | 你的普通攻击会打2下，每下只有1/2伤害。 | 你的普通攻击会打2下，每下只有1/2的伤害。 |
| `PASSIVE_DUMBMUSCLE2_DESC` | Lose 2 [img:int] each time you take damage.<br>If you have 4 or less [img:int], gain +2 [img:str] and your basic attack inflicts Bruise. At 0 [img:int], gain +100% critical hit chance. At -10 [img:int], you can use your basic move and attack an additional time each turn. | 你每次受到伤害时，[img:int]-2。<br>如果你的[img:int]小于等于4，那么[img:str]+2，而且普通攻击会施加【瘀伤】。[img:int]为0时，暴击几率+100%。[img:int]为-10时，你每个回合可以额外使用1次基础移动和1次攻击。 | 你每次受到伤害时， [img:int]-2。<br>如果你的 [img:int]小于等于4，那么 [img:str]+2，而且普通攻击会施加【瘀伤】。 [img:int]为0时，暴击几率+100%。 [img:int]为-10时，你每个回合可以额外使用1次基础移动和1次普通攻击。 |
| `PASSIVE_DUMBMUSCLE_DESC` | Lose 1 [img:int] each time you take damage.<br>If you have 4 or less [img:int], gain +2 [img:str] and your basic attack inflicts Bruise. at 0 [img:int], gain +100% critical hit chance. | 你每次受到伤害时，[img:int]-1。<br>如果你的[img:int]小于等于4，那么[img:str]+2，而且普通攻击会施加【瘀伤】。[img:int]为0时，暴击几率+100%。 | 你每次受到伤害时， [img:int]-1。<br>如果你的 [img:int]小于等于4，那么 [img:str]+2，而且普通攻击会施加【瘀伤】。 [img:int]为0时，暴击几率+100%。 |
| `PASSIVE_ENERGYFISTS2_DESC` | Emit two Sparkles when you use your basic attack. | 你使用普通攻击时，会发出2道【闪光】。 | 你使用普通攻击时，会放出2道【闪光】。 |
| `PASSIVE_ENERGYFISTS_DESC` | Emit a Sparkle when you use your basic attack. | 你使用普通攻击时，会发出1道【闪光】。 | 你使用普通攻击时，会放出1道【闪光】。 |
| `PASSIVE_ENERGYSTORM2_DESC` | The first spell and every 3rd spell you cast is cast twice. | 第1个法术施放两次。另外，3个法术为一个周期，每个周期第3个法术施放两次 | 第1个法术施放2次。另外，3个法术为一个周期，每个周期第3个法术也会施放2次。 |
| `PASSIVE_ENERGYSTORM_DESC` | Every 3rd spell you cast in a turn is cast twice. | 一个回合之内，3个法术为一个周期，每个周期的第3个法术施放两次 | 一个回合之内，3个法术为一个周期，每个周期的第3个法术施放2次。 |
| `PASSIVE_ETANK2_DESC` | Start each battle with +50 unfilled max health. | 每场战斗开始时，生命上限+50（生命不补满）。 | 每场战斗开始时，生命上限+50（当前生命不变）。 |
| `PASSIVE_ETANK_DESC` | Start each battle with +20 unfilled max health. | 每场战斗开始时，生命上限+20（生命不补满）。 | 每场战斗开始时，生命上限+20（当前生命不变）。 |
| `PASSIVE_ETERNALHEALTH2_DESC` | Suffer only Jinxed when downed. When your party wins a battle, if you were downed, heal to full.<br>Your body is indestructible.<br>When you're downed, allies get +1 [img:lck] and +1 random stat up for each Jinxed injury you have. | 你倒地时只会获得“触霉头了”。队伍取得胜利时，如果你倒地了，那么生命回满。你的尸体不能摧毁。你倒地时，自身每有1个“触霉头”，友方就[img:lck]+1。 | 你倒地时只会获得“触霉头了”。队伍取得胜利时，如果你倒地了，那么生命回满。<br>你的尸体无法摧毁。<br>你倒地时，自身每有1处“触霉头”，友方就 [img:lck]+1，而且随机1项属性+1。 |
| `PASSIVE_ETERNALHEALTH_DESC` | Suffer only Jinxed when downed. When your party wins a battle, if you were downed, heal to full.<br>When you're downed, allies get +1 [img:lck] for each Jinxed injury you have. | 你倒地时只会获得“触霉头了”。队伍取得胜利时，如果你处于倒地状态，那么生命回满。 | 你倒地时只会获得“触霉头了”。队伍取得胜利时，如果你处于倒地状态，那么生命回满。<br>你倒地时，自身每有1处“触霉头”，友方就 [img:lck]+1。 |
| `PASSIVE_FIGHTME2_DESC` | You have +3 [img:str] and +2 Brace for each enemy adjacent to you. | 前后左右每有1个敌方和你相邻，就[img:str]+3，【招架】+2。 | 前后左右每有1个敌方和你相邻，就 [img:str]+3，【招架】+2。 |
| `PASSIVE_FIGHTME_DESC` | You have +2 [img:str] and +1 Brace for each enemy adjacent to you. | 前后左右每有1个敌方和你相邻，就[img:str]+2，【招架】+1。 | 前后左右每有1个敌方和你相邻，就 [img:str]+2，【招架】+1。 |
| `PASSIVE_FIREASPECT2_DESC` | Fire immunity.<br>Inflict Burn 3 on units that contact you.<br>Your Fire element damage is increased by 2 and inflicts +3 Burn. | 免疫火烧。<br>接触你的单位会获得3层【灼烧】。<br>你造成的火系伤害+2，同时额外施加3层【灼烧】 | 免疫火焰。<br>接触你的单位会获得3层【灼烧】。<br>你造成的火系伤害+2，同时额外施加3层【灼烧】。 |
| `PASSIVE_FIREASPECT_DESC` | Fire immunity.<br>Inflict Burn 1 on units that contact you.<br>Your Fire element damage is increased by 1 and inflicts +1 Burn. | 免疫火烧。<br>接触你的单位会获得1层【灼烧】。<br>你造成的火系伤害+1，同时额外施加1层【灼烧】 | 免疫火焰。<br>接触你的单位会获得1层【灼烧】。<br>你造成的火系伤害+1，同时额外施加1层【灼烧】。 |
| `PASSIVE_FLIPACOIN2_DESC` | When you gain a coin, you have a 50% chance to spawn 2 coins on random tiles and a 50% chance to gain +2 [img:spd], +2 [img:lck] and +2 [img:dex]. | 你获得钱时，有50%的几率随机在2个方格分别生成1块钱，有50%的几率[img:spd]+2、[img:lck]+2、[img:dex]+2。 | 你获得钱时，有50%的几率随机在2个方格分别生成1块钱，有50%的几率 [img:spd]+2、[img:lck]+2、[img:dex]+2。 |
| `PASSIVE_FLIPACOIN_DESC` | When you gain a coin, you have a 50% chance to spawn a coin on a random tile and a 50% chance to gain +2 [img:spd] and +2 [img:lck]. | 你获得钱时，有50%的几率随机在1个方格生成1块钱，有50%的几率[img:spd]+2、[img:lck]+2。 | 你获得钱时，有50%的几率随机在1个方格生成1块钱，有50%的几率 [img:spd]+2、[img:lck]+2。 |
| `PASSIVE_FOUR2_DESC` | When you end your turn with exactly 4 mana or HP, gain +1 [img:int], +1 Magic Damage, +1 Kinetic Spikes, and +1 Holy Shield. | 你的回合结束时，如果魔能或生命刚好是4点，那么[img:int]+1、魔法伤害+1、【动能尖刺】+1、【圣盾】+1。 | 你的回合结束时，如果魔能或生命刚好是4点，那么 [img:int]+1、魔法伤害+1、【动能尖刺】+1、【圣盾】+1。 |
| `PASSIVE_FOUR_DESC` | When you end your turn with exactly 4 mana or HP, gain +1 [img:int] and +1 Magic Damage. | 你的回合结束时，如果魔能或生命刚好是4点，那么[img:int]+1、魔法伤害+1 | 你的回合结束时，如果魔能或生命刚好是4点，那么 [img:int]+1、魔法伤害+1。 |
| `PASSIVE_FULLPOWER2_DESC` | While at full mana, your basic attack deals triple damage and has +3 Knockback.<br>Bonus Ability: Grow Head. | 魔能全满时，你的普通攻击会造成3倍伤害，同时击退距离+3。<br>奖励能力：长脑袋。 | 魔能全满时，你的普通攻击会造成3倍伤害，同时击退+3。<br>奖励能力：长脑袋。 |
| `PASSIVE_FULLPOWER_DESC` | While at full mana, your basic attack deals triple damage and has +3 Knockback. | 魔能全满时，你的普通攻击会造成3倍伤害，同时击退距离+3。 | 魔能全满时，你的普通攻击会造成3倍伤害，同时击退+3。 |
| `PASSIVE_HACK2_DESC` | Your basic attack is always critical against enemies with [img:shield].<br>Your basic attack's critical hits remove buffs from units.<br>Your critical hits deal +100% damage. | 如果敌人有[img:shield]，你对它进行普通攻击一定暴击。<br>你的普通攻击暴击会移除单位身上的增益。<br>你的暴击伤害+100%。 | 如果敌人有 [img:shield]，你对它进行普通攻击一定暴击。<br>你的普通攻击暴击会移除单位身上的增益。<br>你的暴击伤害+100%。 |
| `PASSIVE_HACK_DESC` | Your basic attack is always critical against enemies with [img:shield].<br>Your basic attack's critical hits remove buffs from units. | 如果敌人有[img:shield]，你对它进行普通攻击一定暴击。<br>你的普通攻击暴击会移除单位身上的增益。 | 如果敌人有 [img:shield]，你对它进行普通攻击一定暴击。<br>你的普通攻击暴击会移除单位身上的增益。 |
| `PASSIVE_HARDEN2_DESC` | When you gain [img:shield], also gain temporary Brace 1.<br>Gain +1 [img:shield] when you hit a unit with your basic attack. | 你获得[img:shield]时，同时获得1层临时【招架】。<br>你的普通攻击命中单位时，[img:shield]+1。 | 你获得 [img:shield]时，同时获得1层临时【招架】。<br>你的普通攻击命中单位时， [img:shield]+1。 |
| `PASSIVE_HARDEN_DESC` | When you gain [img:shield], also gain temporary Brace 1. | 你获得[img:shield]时，同时获得1层临时【招架】。 | 你获得 [img:shield]时，同时获得1层临时【招架】。 |
| `PASSIVE_HEAVYHANDED2_DESC` | +3 Knockback Damage.<br>Your basic attack gains +3 Knockback. | 击退伤害+3。<br>你普通攻击的击退距离+3。 | 击退伤害+3。<br>你普通攻击的击退+3。 |
| `PASSIVE_HOMERUN2_DESC` | Knockback you deal is increased by 10 and inflicts Bruise 1. | 你造成的击退距离+10，而且施加1层【瘀伤】。 | 你造成的击退+10，而且施加1层【瘀伤】。 |
| `PASSIVE_HOMERUN_DESC` | Knockback you deal is increased by 10. | 你造成的击退距离+10。 | 你造成的击退+10。 |
| `PASSIVE_HOST2_DESC` | Start each battle with 3 tiny spider familiars. A spider webber parasite is added to your inventory. You can unequip parasites freely. | 每场战斗开始时，自带2个小小蜘蛛跟班。背包会多1个寄生体“织网蛛”。寄生体可以自由取下。 | 每场战斗开始时，自带3个小小蜘蛛跟班。背包会多1个寄生虫“织网蛛”。寄生虫可以自由取下。 |
| `PASSIVE_HOST_DESC` | Start each battle with 2 tiny spider familiars. A spider egg parasite is added to your inventory. You can unequip parasites freely. | 每场战斗开始时，自带2个小小蜘蛛跟班。背包会多1个寄生体“蜘蛛卵”。寄生体可以自由取下。 | 每场战斗开始时，自带2个小小蜘蛛跟班。背包会多1个寄生虫“蜘蛛卵”。寄生虫可以自由取下。 |
| `PASSIVE_ICEASPECT2_DESC` | +2 Brace. Ice immunity. You can damage frozen units.<br>Units that contact you take 3 Ice Damage, Slow 2, and have a 15% chance to Freeze. | 【招架】+2。免疫冰冻。你可以伤害【冻住】的单位。<br>接触你的单位受到3点冰冻伤害，获得2层【迟缓】，同时有15%的几率被【冻住】 | 【招架】+2。免疫冰霜。你可以伤害【冻住】的单位。<br>接触你的单位受到3点冰系伤害，获得2层【迟缓】，同时有15%的几率被【冻住】。 |
| `PASSIVE_ICEASPECT_DESC` | Ice immunity. You can damage frozen units.<br>Units that contact you take 1 Ice Damage, Slow 2, and have a 5% chance to Freeze. | 免疫冰冻。你可以伤害【冻住】的单位。<br>接触你的单位受到1点冰冻伤害，获得2层【迟缓】，同时有5%的几率被【冻住】 | 免疫冰霜。你可以伤害【冻住】的单位。<br>接触你的单位受到1点冰系伤害，获得2层【迟缓】，同时有5%的几率被【冻住】。 |
| `PASSIVE_ICEPAWS2_DESC` | Your basic attack deals Ice Damage, inflicts Slow 5, and has a 50% chance to Freeze. You can damage frozen units. | 你的普通攻击会造成冰冻伤害，施加5层【迟缓】，同时有50%的几率【冻住】目标。你可以对冻住的单位造成伤害。 | 你的普通攻击会造成冰系伤害，施加5层【迟缓】，同时有50%的几率【冻住】目标。你可以对【冻住】的单位造成伤害。 |
| `PASSIVE_ICEPAWS_DESC` | Your basic attack deals Ice Damage, inflicts Slow 2, and has a 20% chance to Freeze. You can damage frozen units. | 你的普通攻击会造成冰冻伤害，施加2层【迟缓】，同时有20%的几率【冻住】目标。你可以对冻住的单位造成伤害。 | 你的普通攻击会造成冰系伤害，施加2层【迟缓】，同时有20%的几率【冻住】目标。你可以对【冻住】的单位造成伤害。 |
| `PASSIVE_IMMORTALLEECHES2_DESC` | When a unit you inflicted Leeches on dies or loses its leeches, your next basic attack inflicts that many additional leeches.<br>Your basic attack inflicts +1 leech. | 你施加过水蛭的单位死亡或失去水蛭时，你下一次普通攻击会额外施加等量的水蛭。<br>你普通攻击额外施加1层水蛭。 | 你施加过【水蛭】的单位死亡或失去水蛭时，你下一次普通攻击会额外施加等量的水蛭。<br>你普通攻击额外施加1层【水蛭】。 |
| `PASSIVE_IMMORTALLEECHES_DESC` | When a unit you inflicted Leeches on dies or loses its leeches, your next basic attack inflicts that many additional leeches. | 你施加过水蛭的单位死亡或失去水蛭时，你下一次普通攻击会额外施加等量的水蛭。 | 你施加过【水蛭】的单位死亡或失去水蛭时，你下一次普通攻击会额外施加等量的水蛭。 |
| `PASSIVE_JAGGEDEDGE2_DESC` | When you lose [img:shield], gain that many Thorns. | 你失去[img:shield]时，失去多少，就获得多少【尖刺】。 | 你失去 [img:shield]时，失去多少，就获得多少【尖刺】。 |
| `PASSIVE_JAGGEDEDGE_DESC` | When you lose [img:shield], gain +1 Thorns. | 你失去[img:shield]时，【尖刺】+1。 | 你失去 [img:shield]时，【尖刺】+1。 |
| `PASSIVE_JETFISTS2_DESC` | Your melee attacks and abilities blow wind through the tiles they hit in a large cone. | 你的近身攻击和能力会掀起一阵风，刮过命中的大片扇形区域。 | 你的近身攻击和能力会掀起一阵风，吹过命中的方格，波及大片扇形区域。 |
| `PASSIVE_LATEBLOOMER_NAME` | Late Bloomer | 大器晚成 | 大花晚开 |
| `PASSIVE_LIKEAFISH2_DESC` | Water tiles don't slow you down.<br>Gain +1 Holy Shield at the end of the turn if you're wet and have no Holy Shield.  Gain +1 Health Regeneration.<br>Familiars you spawn also have this passive. | 你在水格移动不会额外消耗移动次数。<br>如果你身上潮湿而且没有圣盾，那么回合结束时圣盾+1。生命自然恢复+1。<br>你召唤的跟班也拥有这个被动。 | 你穿过水方格不会额外消耗移动。<br>如果你身上潮湿而且没有圣盾，那么回合结束时圣盾+1。生命自然恢复+1。<br>你召唤的跟班也拥有这个被动。 |
| `PASSIVE_LIKEAFISH_DESC` | Water tiles don't slow you down.<br>Gain +1 Holy Shield at the end of the turn if you're wet and have no Holy Shield.<br>Familiars you spawn also have this passive. | 你在水格移动不会额外消耗移动次数。<br>如果你身上潮湿而且没有圣盾，那么回合结束时圣盾+1。<br>你召唤的跟班也拥有这个被动。 | 你穿过水方格不会额外消耗移动。<br>如果你身上潮湿而且没有圣盾，那么回合结束时圣盾+1。<br>你召唤的跟班也拥有这个被动。 |
| `PASSIVE_LOVESONG2_DESC` | Your basic action has +2 area, and heals 2 additional HP. The Damage your basic action grants lasts until the end of the battle. | 你基础行动的区域+2，同时可以额外恢复2点生命。你基础行动提供的伤害加成会持续到战斗结束。 | 你基础行动的区域面积+2，同时可以额外恢复2点生命。你基础行动提供的伤害加成会持续到战斗结束。 |
| `PASSIVE_LOVESONG_DESC` | Your basic action has +2 area, and heals 1 additional HP. | 你基础行动的区域+2，同时可以额外恢复1点生命。 | 你基础行动的区域面积+2，同时可以额外恢复1点生命。 |
| `PASSIVE_LUCKDRAIN2_DESC` | Gain +1 [img:lck] whenever a unit is downed.<br>Gain an extra +2 [img:lck] whenever YOU down a unit. | 每次有单位倒地，就[img:lck]+1。<br>如果是你击倒的，那么[img:lck]额外+2。 | 每次有单位倒地，就 [img:lck]+1。<br>如果是你击倒的，那么 [img:lck]额外+2。 |
| `PASSIVE_LUCKDRAIN_DESC` | Gain +1 [img:lck] whenever a unit is downed. | 每次有单位倒地，就[img:lck]+1。 | 每次有单位倒地，就 [img:lck]+1。 |
| `PASSIVE_LUCKSWING2_DESC` | +50% critical hit chance but +25% chance to miss. | 暴击几率+50%，但有25%的几率落空。 | 暴击几率+50%，但落空几率+25%。 |
| `PASSIVE_LUCKSWING_DESC` | +50% critical hit chance but +25% chance to miss. | 暴击几率+50%，但有25%的几率落空。 | 暴击几率+50%，但落空几率+25%。 |
| `PASSIVE_MADVISAGE2_DESC` | All injuries you get are Disfigured.<br>Units that contact or attack you get Madness.<br>While at full mana, your basic attack inflicts Madness.<br>While at 0 [img:cha] you can attack 2 additional times each turn. | 你获得的所有伤残都会是毁容。<br>攻击或接触你的单位会获得【癫狂】。<br>魔能全满时，你的普通攻击会施加【癫狂】。<br>你的[img:cha]为0时，每个回合获得2次奖励攻击。 | 你获得的所有伤残都会是毁容。<br>攻击或接触你的单位会获得【癫狂】。<br>魔能全满时，你的普通攻击会施加【癫狂】。<br>你的 [img:cha]为0时，每个回合获得2次奖励攻击。 |
| `PASSIVE_MADVISAGE_DESC` | All injuries you get are Disfigured.<br>While at full mana, your basic action inflicts Madness.<br>While you have 0 or less [img:cha] you can attack an additional time each turn. | 你获得的所有伤残都会是毁容。<br>魔能全满时，你的基础行动会施加【癫狂】。<br>你的[img:cha]不高于0时，每个回合获得1次奖励攻击。 | 你获得的所有伤残都会是毁容。<br>魔能全满时，你的基础行动会施加【癫狂】。<br>你的 [img:cha]不高于0时，每个回合获得1次奖励攻击。 |
| `PASSIVE_MAGICGURU2_DESC` | Your allies have +1 Mana Regeneration. When an ally spends 7+ mana to cast a spell, they gain All Stats Up. When you spend mana, each ally gains +1 mana. | 你的友方魔能自然恢复+1。如果友方施放了魔能耗费不低于7的法术，那么它所有属性提升。你耗费魔能时，每个友方魔能+1。 | 你的友方魔能自然恢复+1。如果友方单次施放法术消耗了不少于7点的魔能，那么它所有属性提升。你耗费魔能时，每个友方魔能+1。 |
| `PASSIVE_MAGICGURU_DESC` | Your allies have +1 Mana Regeneration. When an ally spends 7+ mana to cast a spell, they gain All Stats Up. | 你的友方魔能自然恢复+1。如果友方施放了魔能耗费不低于7的法术，那么它所有属性提升。 | 你的友方魔能自然恢复+1。如果友方单次施放法术消耗了不少于7点的魔能，那么它所有属性提升。 |
| `PASSIVE_MANGE2_DESC` | Inflict 1 Poison, Bleed, Bruise, Weakness, and Leech on units that contact you. | 接触到你的单位会获得1层【中毒】、1层【出血】、1层【瘀伤】、1层【虚弱】、1层【水蛭】。 | 单位接触你时，会获得1层【中毒】、1层【出血】、1层【瘀伤】、1层【虚弱】、1层【水蛭】。 |
| `PASSIVE_MANGE_DESC` | Inflict Poison 1 on units that contact you. | 接触到你的单位会获得1层【中毒】。 | 单位接触你时，会获得1层【中毒】。 |
| `PASSIVE_MASOCHIST_DESC` | When you take damage, gain +1 [img:str], [img:con], or [img:spd] at random. | 你受到伤害时，[img:str]、[img:con]或[img:spd]随机1项+1。 | 你受到伤害时，[img:str]、[img:con]或 [img:spd]随机1项+1。 |
| `PASSIVE_MINDTEMPEST2_DESC` | After every sixth spell you cast, gain All Stats Up, +1 Magic Damage, and reduce the cost of your spells by 1 mana. | 6个法术一个周期，每个周期当你施放第6个法术时，所有属性提升、魔法伤害+1，同时你法术的魔能耗费-1。 | 每当你施放了6次法术，所有属性提升、魔法伤害+1，同时你法术的魔能耗费-1。 |
| `PASSIVE_MINDTEMPEST_DESC` | After every sixth spell you cast, gain All Stats Up and +1 Magic Damage. | 6个法术一个周期，每个周期当你施放第6个法术时，所有属性提升，同时魔法伤害+1。 | 每当你施放了6次法术，所有属性提升，同时魔法伤害+1。 |
| `PASSIVE_MOSTVALUABLECAT2_DESC` | You start the battle as the Alpha.<br>Whenever you or an ally downs another unit, they become the Alpha.<br>If you're the Alpha, take an extra turn at the end of each round. | 你战斗开场是头猫。<br>每当你或友方击倒单位，就会成为头猫。<br>如果你是头猫，那么每轮结束时获得1个额外回合。 | 你战斗开场是头猫。<br>每当你或友方击倒其他单位，就会成为头猫。<br>如果你是头猫，那么每轮结束时获得1个额外回合。 |
| `PASSIVE_MOSTVALUABLECAT_DESC` | When you or an ally downs another unit, they become the Alpha.<br>If you're the Alpha, take an extra turn at the end of each round. | 你或友方击倒单位，就会成为头猫。<br>如果你是头猫，那么每轮结束时获得1个额外回合。 | 你或友方击倒其他单位时，就会成为头猫。<br>如果你是头猫，那么每轮结束时获得1个额外回合。 |
| `PASSIVE_NAPALM2_DESC` | Your explosions inflict Burn 6 and light tiles on fire.<br>+3 Blast Resistance. | 你的爆炸会施加6层灼烧，同时点燃方格。<br>冲击抗性+3。 | 你的爆炸会施加6层【灼烧】，同时点燃方格。<br>冲击抗性+3。 |
| `PASSIVE_NAPALM_DESC` | Your explosions inflict Burn 3 and light tiles on fire.<br>+2 Blast Resistance. | 你的爆炸会施加3层灼烧，同时点燃方格。<br>冲击抗性+2。 | 你的爆炸会施加3层【灼烧】，同时点燃方格。<br>冲击抗性+2。 |
| `PASSIVE_NEVERFULL_DESC` | You can heal over your max HP.<br>Excess HP is lost between battles. | 生命恢复可以超出上限。<br>超出上限的生命会在战斗结束时消失。 | 生命恢复可以超出上限。<br>超出上限的生命会在战斗结束后消失。 |
| `PASSIVE_NUMBINGLEECHES2_DESC` | Your basic attack deals 0 damage, but its status and hit effects are tripled.<br>Your basic attack inflicts Mana Leech. | 你的普通攻击造成0点伤害，但它施加的状态和命中效果增强2倍。<br>你的普通攻击会施加【魔能吸取】。 | 你的普通攻击造成0点伤害，但它施加的状态和命中效果增强2倍。<br>你的普通攻击会施加【魔能水蛭】。 |
| `PASSIVE_OMNISCIENCE2_DESC` | You can see EVERYTHING. Line of sight restrictions are ignored. | 你能看到一切，无视所有视线限制 | 你能看到一切，无视所有视线限制。 |
| `PASSIVE_OMNISCIENCE_DESC` | You can see EVERYTHING. Line of sight restrictions are ignored. | 你能看到一切，无视所有视线限制 | 你能看到一切，无视所有视线限制。 |
| `PASSIVE_OVERFLOW2_DESC` | While at full mana, gain +3 Brace and Teleportation. Your mana is uncapped. | 魔能全满时，【招架】+2，同时可以传送。你的魔能没有上限。 | 魔能达到或超过上限数值时，【招架】+3，同时可以传送。你的魔能没有上限。 |
| `PASSIVE_OVERFLOW_DESC` | While at full mana, gain +2 Brace and Flying Movement. Your mana is uncapped. | 魔能全满时，【招架】+2，同时可以飞行移动。你的魔能没有上限。 | 魔能达到或超过上限数值时，【招架】+2，同时可以飞行移动。你的魔能没有上限。 |
| `PASSIVE_PATHFINDER2_DESC` | Grass tiles are free to move through for you and familiars you spawn. Gain +1 HP when moving through grass tiles. Plant grass as you walk. | 你和你召唤的跟班在草地的移动不会迟缓。穿过草方格时，生命+1。你走到哪里，草就长到哪里。 | 你和你召唤的跟班穿过草地不消耗移动。穿过草方格时，生命+1。你们走到哪里，草就长到哪里。 |
| `PASSIVE_PATHFINDER_DESC` | Grass tiles are free to move through for you and familiars you spawn. Plant grass as you walk. | 你和你召唤的跟班在草地的移动不会迟缓。你走到哪里，草就长到哪里。 | 你和你召唤的跟班穿过草地不消耗移动。你们走到哪里，草就长到哪里。 |
| `PASSIVE_PATIENCE_DESC` | If you end your turn without taking any actions, gain an extra turn at the end of the round. You don't regenerate mana on your main turn if you pass it. | 如果你不行动直接结束回合，那么可以在一轮结束时获得1个额外回合。如果你跳过原始回合，那么额外回合魔能不会自然恢复。 | 如果你不行动直接结束回合，那么可以在一轮结束时获得1个额外回合。跳过的这个回合结束时，你的魔能不会自然恢复。 |
| `PASSIVE_PAWMISSILE2_DESC` | Your basic attack is Magic Missile.<br>(its damage scales with [img:int]).<br>Emit 4 Sparkles when you use your basic attack. | 你的普通攻击变成【魔法飞弹】。<br>（伤害随[img:int]变化）<br>你使用普通攻击时，会发出4道【闪光】。 | 你的普通攻击变成【魔法飞弹】。<br>（伤害随 [img:int]变化）<br>你使用普通攻击时，会放出4道【闪光】。 |
| `PASSIVE_PAWMISSILE_DESC` | Your basic attack is Magic Missile.<br>(its damage scales with [img:int]). | 你的普通攻击变成【魔法飞弹】。<br>（伤害随[img:int]变化） | 你的普通攻击变成【魔法飞弹】。<br>（伤害随 [img:int]变化） |
| `PASSIVE_PLOW2_DESC` | When you knock back a unit, leave a rock where that unit was.<br>All damage you deal has +1 Knockback. | 你击退单位时，在它原来的位置留下1块石头。<br>你造成的所有伤害击退距离+1。 | 你击退单位时，在它原来的位置留下1块石头。<br>你造成的所有伤害击退+1。 |
| `PASSIVE_PSIONICREPEL2_DESC` | Units that attack or contact you get knocked back 10 tiles and are Immobilized. | 攻击或接触你的单位会被击退10格，而且无法移动。 | 攻击或接触你的单位会被击退10格，而且【移动受限】。 |
| `PASSIVE_RAPGOD2_DESC` | Your basic action also gives temporary +4 [img:spd], enemies gain Confusion 2 instead. | 你的基础行动还会令[img:spd]临时+4；如果目标是敌人，则改为令其获得2层【混乱】。 | 你的基础行动还会令 [img:spd]临时+4；如果目标是敌人，则改为令其获得2层【混乱】。 |
| `PASSIVE_RAPGOD_DESC` | Your basic action also gives temporary +4 [img:spd]. | 你的基础行动还会令[img:spd]临时+4。 | 你的基础行动还会令 [img:spd]临时+4。 |
| `PASSIVE_REACTIVEARMOR2_DESC` | When you take damage, craft a Tinkerer weapon or armor piece and equip it in an empty slot and gain +1 [img:shield]. | 你受到伤害时，制作1件工匠武器或防具，然后装备到空的栏位，同时[img:shield]+1。 | 你受到伤害时，制作1件工匠武器或防具，然后装备到空的栏位，同时 [img:shield]+1。 |
| `PASSIVE_RESONANCE2_DESC` | When you cast a spell gain +1 Magic Damage and +1 Damage for the rest of the turn. | 施放法术之后，这个回合魔法伤害+1、伤害+1 | 施放法术之后，这个回合魔法伤害+1、伤害+1。 |
| `PASSIVE_RESONANCE_DESC` | When you cast a spell gain +1 Magic Damage for the rest of the turn. | 施放法术之后，这个回合魔法伤害+1 | 施放法术之后，这个回合魔法伤害+1。 |
| `PASSIVE_RUBBERARROWS_DESC` | Your projectiles bounce to another enemy within 3 tiles. | 你的投射物命中之后会弹到3格之内另一个敌人身上。 | 你的投射物命中之后会弹向3格之内另一个敌人身上。 |
| `PASSIVE_RUNNINGJAB2_DESC` | When you end your movement, automatically use your basic attack if an enemy is in range. You can move an extra time each turn. | 你结束移动时，如果范围内有敌人，会自动进行1次普通攻击。每个回合获得1次奖励移动。 | 你结束移动时，如果范围内有敌人，会自动进行1次普通攻击。每个回合可以额外移动1次。 |
| `PASSIVE_SCHADENFREUDE2_DESC` | All of your stats are increased by 2 for each disorder your party has. | 队里成员每有1种毛病，你的属性就分别+2。 | 队里成员每有1个毛病，你的属性就分别+2。 |
| `PASSIVE_SCHADENFREUDE_DESC` | Your [img:str] and [img:con] are increased by 2 for each disorder your party has. | 队里成员每有1种毛病，你的[img:str]和[img:con]就分别+2。 | 队里成员每有1个毛病，你的 [img:str]和 [img:con]就分别+2。 |
| `PASSIVE_SCRAPPER2_DESC` | Find an extra item at the end of each battle.<br>When you use up a consumable or trinket, equip a new consumable from your inventory if you have any. | 每场战斗结束时，额外获得1件物品。<br>你用光1个消耗品或小玩意儿时，如果背包里还有消耗品，就自动再装备1个。 | 每场战斗结束时，额外获得1件物品。<br>你用光1个消耗品或小玩意儿时，如果背包还有消耗品，就自动再装备1个。 |
| `PASSIVE_SCRAPPER_DESC` | Find an extra consumable item at the end of each battle.<br>When you use up a consumable or trinket, equip a new consumable from your inventory if you have any. | 每场战斗结束时，额外获得1个消耗品。<br>你用光1个消耗品或小玩意儿时，如果背包里还有消耗品，就自动再装备1个。 | 每场战斗结束时，额外获得1个消耗品。<br>你用光1个消耗品或小玩意儿时，如果背包还有消耗品，就自动再装备1个。 |
| `PASSIVE_SELFASSURED_DESC` | Gain a random stat up whenever you down a unit. | 你每次击倒1个单位时，随机有1项属性提升。 | 你每次击倒1个单位时，随机有1项属性+1。 |
| `PASSIVE_SHIV2_DESC` | Your basic attack has +3 damage, +50% critical chance, and inflicts Bleed 2 when attacking a unit in melee range. | 你对近身范围的单位发动普通攻击时，伤害+2、暴击几率+50%，同时施加2层【出血】。 | 你对近身范围的单位发动普通攻击时，伤害+3、暴击几率+50%，同时施加2层【出血】。 |
| `PASSIVE_SHOVINGMATCH2_DESC` | When you knock a unit into an ally, or knock an ally into an enemy, that ally uses their basic attack on the other unit.<br>Your basic attack has +2 Knockback. You deal no damage to allies. | 你把单位撞到友方身上或把友方撞到敌人身上时，这个友方会对那个单位使用普通攻击。<br>你普通攻击的击退距离+2。你对友方不会造成伤害。 | 你把单位撞到友方身上或把友方撞到敌人身上时，这个友方会对那个单位使用普通攻击。<br>你普通攻击的击退+2。你对友方不会造成伤害。 |
| `PASSIVE_SHOVINGMATCH_DESC` | When you knock a unit into an ally, or knock an ally into an enemy, that ally uses their basic attack on the other unit.<br>Your basic attack has +1 Knockback. | 你把单位撞到友方身上或把友方撞到敌人身上时，这个友方会对那个单位使用普通攻击。<br>你普通攻击的击退距离+1。 | 你把单位撞到友方身上或把友方撞到敌人身上时，这个友方会对那个单位使用普通攻击。<br>你普通攻击的击退+1。 |
| `PASSIVE_SHRAPNEL2_TINKERER_DESC` | When you break an item, gain +2 Thorns and +3 [img:shield]. | 你有物品损坏时，【尖刺】+2，同时[img:shield]+3。 | 你有物品损坏时，【尖刺】+2，同时 [img:shield]+3。 |
| `PASSIVE_SLACKOFF2_DESC` | If you end your turn with unused movement actions, gain +2 [img:con], 8 HP and 5 mana. | 回合结束时，如果你还有移动行动没有用，那么[img:con]+2，同时恢复8点生命和5点魔能。 | 回合结束时，如果你还有移动行动没有用，那么 [img:con]+2，同时恢复8点生命和5点魔能。 |
| `PASSIVE_SLOWANDSTEADY2_DESC` | Gain -2 [img:spd], +1 Range, +1 [img:str], and +1 [img:int] at the end of each turn. If your [img:spd] is 0, you can attack an extra time each turn. | 每个回合结束时，[img:spd]-2，范围+1，[img:str]+1，[img:int]+1。如果你的[img:spd]为0，那么每个回合获得1次奖励攻击。 | 每个回合结束时，[img:spd]-2，范围+1，[img:str]+1，[img:int]+1。如果你的 [img:spd]为0，那么每个回合可以额外攻击1次。 |
| `PASSIVE_SLOWANDSTEADY_DESC` | Gain -2 [img:spd] and +1 Range at the end of each turn. If your [img:spd] is 0, you can attack an extra time each turn. | 每个回合结束时，[img:spd]-2，范围+1。如果你的[img:spd]为0，那么每个回合获得1次奖励攻击。 | 每个回合结束时，[img:spd]-2，范围+1。如果你的 [img:spd]为0，那么每个回合可以额外攻击1次。 |
| `PASSIVE_SNIPER_NAME` | Sniper | 狙击手 | 狙击 |
| `PASSIVE_SOULSHATTER2_DESC` | When you kill a unit, deal 2 damage to all enemies. | 你击杀单位时，对所有敌人造成2点伤害 | 你击杀单位时，对所有敌人造成2点伤害。 |
| `PASSIVE_SOULSHATTER_DESC` | When you kill a unit, deal 1 damage to all enemies. | 你击杀单位时，对所有敌人造成1点伤害 | 你击杀单位时，对所有敌人造成1点伤害。 |
| `PASSIVE_SPLITSHOT2_DESC` | Your basic attack has +2 area but deals 50% less damage. | 你普通攻击的区域+2，但伤害降低50%。 | 你普通攻击的区域面积+2，但伤害降低50%。 |
| `PASSIVE_SPLITSHOT_DESC` | Your basic attack has +1 area but deals 50% less damage. | 你普通攻击的区域+1，但伤害降低50%。 | 你普通攻击的区域面积+1，但伤害降低50%。 |
| `PASSIVE_SPREADTHEPAIN2_DESC` | Deal 2 extra damage with 100% crit chance the first time you damage each unit each turn. | 每个回合对1个单位第一次造成伤害时，伤害额外+2，而且暴击几率100%。 | 每个回合对各个单位第一次造成伤害时，伤害额外+2，而且暴击几率100%。 |
| `PASSIVE_SPREADTHEPAIN_DESC` | Deal 2 extra damage the first time you damage each unit each turn. | 每个回合对1个单位第一次造成伤害时，伤害额外+2。 | 每个回合对各个单位第一次造成伤害时，伤害额外+2。 |
| `PASSIVE_STRENGTHINNUMBERS2_DESC` | You and your familiars have +1 Damage for each other familiar you have. | 你每多1个跟班，你和你的跟班就伤害+1。 | 你每有1个跟班，你和你的其他跟班就伤害+1。 |
| `PASSIVE_STRENGTHINNUMBERS_DESC` | Your familiars have +1 Damage for each other familiar you have. | 你每多1个跟班，你的跟班就伤害+1。 | 你每有1个跟班，你的其他跟班就伤害+1。 |
| `PASSIVE_SUICIDESQUAD2_DESC` | Your controllable familiars gain Self Destruct+ as their bonus ability. | 你控制的跟班获得奖励能力【自毁+】。 | 你可以控制的跟班获得奖励能力【自毁+】。 |
| `PASSIVE_SUICIDESQUAD_DESC` | Your controllable familiars gain Self Destruct as their bonus ability. | 你控制的跟班获得奖励能力【自毁】。 | 你可以控制的跟班获得奖励能力【自毁】。 |
| `PASSIVE_SUPERSTITION2_DESC` | Your basic attack inflicts -1[img:lck] and has a 15% chance to inflict Fear.<br>When a unit damages you, inflict -1[img:lck] and a 15% to Fear on it. | 你的普通攻击会施加“[img:lck]-1”，同时有15%的几率施加【害怕】。<br>有单位伤害你时，对它施加“[img:lck]-1”，同时有15%的几率施加【害怕】。 | 你的普通攻击会施加“ [img:lck]-1”，同时有15%的几率施加【害怕】。<br>有单位伤害你时，对它施加“ [img:lck]-1”，同时有15%的几率施加【害怕】。 |
| `PASSIVE_SUPERSTITION_DESC` | Your basic attack inflicts -1[img:lck]. <br>When a unit damages you, inflict -1[img:lck] on it. | 你的普通攻击会施加“[img:lck]-1”。<br>有单位伤害你时，对它施加“[img:lck]-1”。 | 你的普通攻击会施加“ [img:lck]-1”。<br>有单位伤害你时，对它施加“ [img:lck]-1”。 |
| `PASSIVE_SWIFTLOOTER2_DESC` | When you collect a coin pickup, refresh your movement action and gain +1 [img:dex] and +1 [img:spd].<br>2-3 extra coins spawn in each battle. | 你捡起钱时，你的移动行动刷新，同时[img:dex]+1、[img:spd]+1。<br>每场战斗会额外生成2–3块钱。 | 你捡起钱时，你的移动行动刷新，同时 [img:dex]+1、[img:spd]+1。<br>每场战斗会额外生成2–3块钱。 |
| `PASSIVE_SWIFTLOOTER_DESC` | When you collect a coin pickup, refresh your movement action.<br>1-2 extra coins spawn in each battle. | 你捡起钱时，你的移动行动刷新。<br>每场战斗会额外生成1–2块钱。 | 你捡起钱时，你的移动行动刷新。<br>每场战斗会额外出现1到2块钱。 |
| `PASSIVE_TAINTEDMOTHER2_DESC` | Your familiars and units you charm gain +4 [img:spd] and inflict Poison and Bleed.<br>Start each battle with 4 fly familiars. | 你的跟班和你【洗脑】的单位[img:spd]+4，而且会施加【中毒】和【出血】。<br>每场战斗开始时，自带4个苍蝇跟班。 | 你的跟班和你【洗脑】的单位 [img:spd]+4，而且会施加【中毒】和【出血】。<br>每场战斗开始时，自带4个苍蝇跟班。 |
| `PASSIVE_TAINTEDMOTHER_DESC` | Your familiars and units you charm gain +4 [img:spd] and inflict Poison and Bleed. | 你的跟班和你【洗脑】的单位[img:spd]+4，而且会施加【中毒】和【出血】。 | 你的跟班和你【洗脑】的单位 [img:spd]+4，而且会施加【中毒】和【出血】。 |
| `PASSIVE_THICKSKULL2_DESC` | All injuries you get are Concussions.<br>You get +3 [img:shield] and +1 [img:str] for each concussion you have. This caps at 30 [img:shield] and 10 [img:str]. | 你获得的所有伤残都会变成脑震荡。<br>你每有1个脑震荡，就[img:shield]+3、[img:str]+1（[img:shield]最多30，[img:str]最多10）。 | 你获得的所有伤残都会变成脑震荡。<br>你每有1个脑震荡，就[img:shield]+3、[img:str]+1，这项加成最多[img:shield]+30、[img:str]+10。 |
| `PASSIVE_THICKSKULL_DESC` | All injuries you get are Concussions.<br>You get +3 [img:shield] for each concussion you have. This caps at 30 [img:shield]. | 你获得的所有伤残都会变成脑震荡。<br>你每有1个脑震荡，就[img:shield]+3（[img:shield]最多30）。 | 你落下的所有伤残都会变成脑震荡。<br>你每有1处脑震荡，就[img:shield]+3，这项加成最多[img:shield]+30。 |
| `PASSIVE_THRILLOFTHEHUNT2_DESC` | At the end of each battle, if you killed at least 3 enemies, gain +1 [img:dex] permanently and find a random item. +1 Range and +1 Health Regeneration for every 5 [img:dex] you have. | 每场战斗结束时，如果你击杀了至少3个敌人，那么[img:dex]永久+1，同时随机获得1个消耗品。你每有5点[img:dex]，就范围+1，生命自然恢复+1。 | 每场战斗结束时，如果你击杀了至少3个敌人，那么 [img:dex]永久+1，同时随机获得1个物品。你每有5点 [img:dex]，就范围+1，生命自然恢复+1。 |
| `PASSIVE_THRILLOFTHEHUNT_DESC` | At the end of each battle, if you killed at least 3 enemies, gain +1 [img:dex] permanently and find a random consumable item. | 每场战斗结束时，如果你击杀了至少3个敌人，那么[img:dex]永久+1，同时随机获得1个消耗品。 | 每场战斗结束时，如果你击杀了至少3个敌人，那么 [img:dex]永久+1，同时随机获得1个消耗品。 |
| `PASSIVE_THUNDERTHIGHS2_DESC` | Trample 9. | 9层横冲直撞。 | 9点横冲直撞。 |
| `PASSIVE_TRAPS2_DESC` | Your basic attack spawns a bear trap if you shoot an empty tile.<br>Whenever one of your traps triggers, gain +2 [img:dex] and +1 Bonus Attack. | 如果你向空格进行普通攻击，那么生成1个捕兽夹。<br>每当你的夹子触发，就[img:dex]+2、奖励攻击+1。 | 如果你向空格进行普通攻击，那么生成1个捕兽夹。<br>每当你的夹子触发，就 [img:dex]+2、奖励攻击+1。 |
| `PASSIVE_TRAPS_DESC` | Your basic attack spawns a bear trap if you shoot an empty tile.<br>Whenever one of your traps triggers, gain +2 [img:dex]. | 如果你向空格进行普通攻击，那么生成1个捕兽夹。<br>每当你的夹子触发，就[img:dex]+2。 | 如果你向空格进行普通攻击，那么生成1个捕兽夹。<br>每当你的夹子触发，就 [img:dex]+2。 |
| `PASSIVE_UNBURDENEDMOTION2_DESC` | +2 [img:spd] and +15% dodge chance for each empty armor slot. If all of your armor slots are empty, you gain flying and can use your movement action an extra time. | 每有1个防具栏位空着，就[img:spd]+2，闪避几率+15%。如果所有防具栏位都空着，那么你会飞行，而且可以额外移动1次。 | 每有1个防具栏位空着，就 [img:spd]+2，闪避几率+15%。如果所有防具栏位都空着，那么你会飞行，而且可以额外移动1次。 |
| `PASSIVE_UNBURDENEDMOTION_DESC` | +1 [img:spd] and +10% dodge chance for each empty armor slot. If all of your armor slots are empty, you can use your movement action an extra time. | 每有1个防具栏位空着，就[img:spd]+1，闪避几率+10%。如果所有防具栏位都空着，那么你就可以额外移动1次。 | 每有1个防具栏位空着，就 [img:spd]+1，闪避几率+10%。如果所有防具栏位都空着，那么你就可以额外移动1次。 |
| `PASSIVE_UNBURDENEDTHOUGHTS2_DESC` | +1 [img:int], +1 [img:cha], and +1 Kinetic Spikes for each empty armor slot. If all of your armor slots are empty, you have +2 Magic Damage and your spells cost 1 less mana. | 每有1个防具栏位空着，就[img:int]+1，[img:cha]+1，【动能尖刺】+1。如果所有防具栏位都空着，那么你的魔法伤害+2，法术的魔能耗费-1。 | 每有1个防具栏位空着，就 [img:int]+1，[img:cha]+1，【动能尖刺】+1。如果所有防具栏位都空着，那么你的魔法伤害+2，法术的魔能耗费-1。 |
| `PASSIVE_UNBURDENEDTHOUGHTS_DESC` | +1 [img:int] and +1 [img:cha] for each empty armor slot. If all of your armor slots are empty, your spells cost 1 less mana. | 每有1个防具栏位空着，就[img:int]+1，[img:cha]+1。如果所有防具栏位都空着，那么你法术的魔能耗费-1。 | 每有1个防具栏位空着，就 [img:int]+1，[img:cha]+1。如果所有防具栏位都空着，那么你法术的魔能耗费-1。 |
| `PASSIVE_UNDEATH_NAME` | Undeath | 不死 | 死而不僵 |
| `PASSIVE_UNLOCK_HUNTER_COLORLESS` | All cats can now learn "Hunter's Soul"! | 所有猫都能学”猎手之魂“了！ | 所有猫都能学“猎手之魂”了！ |
| `PASSIVE_UNRESTRICTED2_DESC` | Actions with a once per battle restriction can be cast once per turn instead.<br>Actions with a once per turn restriction have a 50% chance to be castable again. | 如果一个行动原本每场战斗可以用1次，现在改为每个回合能用一次。<br>如果一个行动原本每个回合只能用一次，现在有50%的几率再使用一次。 | 如果一个行动原本每场战斗可以用1次，现在改为每个回合能用一次。<br>如果一个行动原本每个回合可以用1次，现在有50%的几率再使用一次。 |
| `PASSIVE_UNSTOPPABLE_NAME` | Unstoppable! | 势不可挡！ | 势不可当！ |
| `PASSIVE_VERSATILEVOLCALIST2_DESC` | Your basic action has +1 area, deals 1 damage to enemies, and inflicts temporary -1 Damage. Your basic attack wont apply debuffs to allies or buffs to enemies. | 你基础行动的区域+1，会对敌人造成1点伤害，同时临时施加“伤害-1”。你的普通攻击不会对友方施加减益，也不会对敌人施加增益。 | 你基础行动的区域面积+1，会对敌人造成1点伤害，同时临时施加“伤害-1”。你的普通攻击不会对友方施加减益，也不会对敌人施加增益。 |
| `PASSIVE_WEAPONPROFICIENCY2_DESC` | Your weapon damage scales with your stats and counts as a basic attack.<br>You can use your weapon an extra time each turn. | 你武器的伤害会随你的属性提高，而且算作普通攻击。<br>你的武器每个回合可以额外使用1次。 | 你武器的伤害会随你的属性提高，而且武器攻击算作普通攻击。<br>你的武器每个回合可以额外使用1次。 |
| `PASSIVE_WEAPONPROFICIENCY_DESC` | Your weapon damage scales with your stats and counts as a basic attack. | 你武器的伤害会随你的属性提高，而且算作普通攻击。 | 你武器的伤害会随你的属性提高，而且武器攻击算作普通攻击。 |
| `PASSIVE_WHIPCRACKER2_DESC` | When you damage an ally they gain +1 Damage and +1 [img:spd]. | 你伤害到友方时，友方伤害+1，[img:spd]+1。 | 你伤害到友方时，受到伤害的友方伤害+1，[img:spd]+1。 |
| `PASSIVE_WHIPCRACKER_DESC` | When you damage an ally they gain +1 Damage. | 你伤害到友方时，友方伤害+1。 | 你伤害到友方时，受到伤害的友方伤害+1。 |
| `PASSIVE_WORMS2_DESC` | 50% chance to spawn a mutated maggot familiar when you end your turn. | 你的回合结束时，有50%的几率召唤1个突变的蛆虫跟班。 | 你的回合结束时，有50%的几率召唤1个突变的蛆跟班。 |
| `PASSIVE_WORMS_DESC` | 50% chance to spawn a maggot familiar when you end your turn. | 你的回合结束时，有50%的几率召唤1个蛆虫跟班。 | 你的回合结束时，有50%的几率召唤1个蛆跟班。 |
| `PASSIVE_WRESTLEMANIAC2_DESC` | Your basic attack is Suplex while you're next to a unit that can be suplexed. +1 Bonus Move.<br>You gain the ability Toss+. | 如果前后左右相邻的方格有单位可以背摔，你的普通攻击就变成【背摔】；前后左右有敌人和你相邻时，你的普通攻击变成【背摔】。奖励移动+1<br>你获得能力【我丢+】。 | 如果旁边有单位可以背摔，那么你的普通攻击变成【背摔】。奖励移动+1。<br>你获得能力【我丢+】。 |
| `PASSIVE_WRESTLEMANIAC_DESC` | Your basic attack is Suplex while you're next to a unit that can be suplexed.<br>You gain the ability Toss. | 前后左右有敌人和你相邻时，你的普通攻击变成【背摔】。<br>你获得能力【我丢】。 | 如果旁边有单位可以背摔，那么你的普通攻击变成【背摔】。<br>你获得能力【我丢】。 |
| `PASSIVE_ZENKAIBOOST2_DESC` | If you end battle with 1 HP, gain +1 to 3 random stats permanently and start the next battle at full HP with All Stats Up 3. | 如果你结束战斗时只有1点生命，那么随机3项属性永久+1，而且下一场战斗开始时，生命全满，同时所有属性提升3。 | 如果你结束战斗时只有1点生命，那么属性随机永久提升3次，每次有1项+1，而且下一场战斗开始时，生命全满，同时所有属性+3。 |
| `PASSIVE_ZENKAIBOOST_DESC` | If you end battle with 1 HP, gain +1 to a random stat permanently and start the next battle at full HP with All Stats Up 3. | 如果你结束战斗时只有1点生命，那么随机1项属性永久+1，而且下一场战斗开始时，生命全满，同时所有属性提升3。 | 如果你结束战斗时只有1点生命，那么随机1项属性永久+1，而且下一场战斗开始时，生命全满，同时所有属性+3。 |
| `PASSIVE_ZIP2_DESC` | Your movement action is Shadowstep.<br>You can use your movement action an extra time each turn. | 你的移动行动变成【暗影步】。<br>每个回合获得1次奖励移动。 | 你的移动行动变成【暗影步】。<br>每个回合可以额外使用1次移动。 |
| `PICKUP_BIGSCRAP_DESC` | Gain +6 [img:shield] when collected. | 捡起时[img:shield]+6。 | 捡起时 [img:shield]+6。 |
| `PICKUP_BLESSING_DESC` | Gain +1 [img:divineshield] when collected. | 捡起时[img:divineshield]+1。 | 捡起时 [img:divineshield]+1。 |
| `PICKUP_COOKEDBAIT_DESC` | Attracts enemies toward it.<br>Heals 1 HP and +1 [img:str] when eaten. | 会吸引敌人。<br>吃下可以恢复1点生命，而且[img:str]+1。 | 会吸引敌人。<br>吃下可以恢复1点生命，而且 [img:str]+1。 |
| `PICKUP_COOKEDBIGFOOD_DESC` | Heals 10 HP and +1 [img:str] when eaten. | 吃下可以恢复10点生命，而且[img:str]+1。 | 吃下可以恢复10点生命，而且 [img:str]+1。 |
| `PICKUP_COOKEDFOOD_DESC` | Heals 4 HP and +1 [img:str] when eaten. | 吃下可以恢复4点生命，而且[img:str]+1。 | 吃下可以恢复4点生命，而且 [img:str]+1。 |
| `PICKUP_COOKEDMEDIUMFOOD_DESC` | Heals 7 HP and +1 [img:str] when eaten. | 吃下可以恢复7点生命，而且[img:str]+1。 | 吃下可以恢复7点生命，而且 [img:str]+1。 |
| `PICKUP_COOKEDPOISONEDBAIT_DESC` | Attracts enemy units toward it.<br>Gain Poison 2, Slow 2 and +1 [img:str] if eaten. | 会吸引敌方单位。<br>吃下会获得2层【中毒】、2层【迟缓】，同时[img:str]+1。 | 会吸引敌方单位。<br>吃下会获得2层【中毒】、2层【迟缓】，同时 [img:str]+1。 |
| `PICKUP_COOKEDPOISONEDFOOD_DESC` | Gain Poison 2, Slow 2 and +1 [img:str] if eaten. | 吃下会获得2层【中毒】、2层【迟缓】，同时[img:str]+1。 | 吃下会获得2层【中毒】、2层【迟缓】，同时 [img:str]+1。 |
| `PICKUP_COOKEDPURIFIEDFOOD_DESC` | Heals 4 HP and +1 [img:str] when eaten. | 吃下可以恢复4点生命，而且[img:str]+1。 | 吃下可以恢复4点生命，而且 [img:str]+1。 |
| `PICKUP_MEDIUMSCRAP_DESC` | Gain +4 [img:shield] when collected. | 捡起时[img:shield]+4。 | 捡起时 [img:shield]+4。 |
| `PICKUP_POISONEDFOOD_NAME` | Poisoned Food | 有毒食物 | 有毒的食物 |
| `PICKUP_SCRAP_DESC` | Gain +2 [img:shield] when collected. | 捡起时[img:shield]+2。 | 捡起时 [img:shield]+2。 |
| `POPUP_TRY_EQUIP_MODIFIER` | Once applied, this cannot be undone, and the item will be consumed. Are you sure you wish to apply it to this cat? | 这个东西用了就没了，没了就回不来了。确定要给这只猫用吗？ | 这个用了就不能反悔了，东西也回不来了。确定要给这只猫用吗？ |
| `PRONOUN_HER_LOWER` | her | 她 | 她的 |
| `PRONOUN_HER_UPPER` | Her | 她 | 她的 |
| `QEVENT_DEADGOD_REW1` | {catname} reaches down and rips apart the creator's body.<br><br>Inside {he} finds a legendary item! | {catname}俯下身，一把扯开胎儿的尸体。<br><br>然后{he}居然从里头发现了一件传说东西！ | {catname}俯下身，一把扯开胎儿的尸体。<br><br>然后{he}居然从里头发现了一件传说物品！ |
| `QEVENT_MEATALTAR_REW4` | {Catname} is dead.<br><br>For a long moment no one moves or speaks...<br><br>They made it all this way together, and now {catname} will not be returning home. | {Catname}死了。<br><br>过了好长一段时间，猫猫们一动不动，一言不发……<br><br>大家一路同甘共苦走了这么远，可{catname}再也回不了家了。 | {Catname}死了。<br><br>猫猫们一动不动，一言不发，就这样过了很长时间……<br><br>大家一路同甘共苦走了这么远，可{catname}再也回不了家了。 |
| `QEVENT_STACYMUTANT4_REW2` | The machine injects the clone for a final time...<br><br>A third paw grows out of its head, giving it bleed and counter attacks! | 机器给克隆体打了最后一针……<br><br>它的头上长出了一只爪子，获得了出血和反击！ | 机器给克隆体打了最后一针……<br><br>它的头上长出了一只爪子，可以反击和造成出血！ |
| `SETBONUS_BIONIC_DESC` | Your movement action becomes an infinite range Teleport.<br>Bionic Set Pieces are no longer Fragile. | 你的移动行动变成无限距离传送。<br>仿生套装物品不再易损。 | 你的移动行动变成无限范围传送。<br>仿生套装物品不再易损。 |
| `SETBONUS_CARAPACE_DESC` | Gain 3 random stat ups at the end of your turn. | 你的回合结束时，属性随机提升3次。 | 你的回合结束时，属性随机提升3次，每次有1项+1。 |
| `SETBONUS_CAVEMAN_DESC` | If your [img:int] is 1 or less, gain Brace 5. | 如果你的[img:int]不大于1，那么【招架】+5。 | 如果你的 [img:int]不大于1，那么【招架】+5。 |
| `SETBONUS_CHIP_DESC` | When you end your turn, if you cast exactly 5 spells, double cast your next spell. | 你的回合结束时，如果这个回合施放了刚好5个法术，那么下1个法术会施放两次。 | 你的回合结束时，如果这个回合施放了刚好5个法术，那么下1个法术会施放2次。 |
| `SETBONUS_DINO_DESC` | Allies gain +5 [img:shield] at the start of each battle. | 每场战斗开始时，友方[img:shield]+5。 | 每场战斗开始时，友方 [img:shield]+5。 |
| `SETBONUS_DRYBONE_DESC` | Find a bone club at the end of each battle. | 每场战斗结束时，获得一根骨棒。 | 每场战斗结束时，获得一根骨头棒。 |
| `SETBONUS_EXPERIMENTAL_DESC` | Find a pill at the end of each battle.<br>Whenever you eat a pill, gain a random stat and lose another random stat, permanently. | 每场战斗结束时，获得一粒药。<br>你每次吃药时，随机1项属性永久提升，同时随机1项属性永久降低。 | 每场战斗结束时，获得一粒药。<br>你每次吃药时，随机1项属性永久+1，同时随机另1项属性永久-1。 |
| `SETBONUS_GIMP_DESC` | Gain +1 Random Stat Up whenever you take damage. | 你每次受到伤害时，就随机1项属性+1。 | 你每次受到伤害时，就随机有1项属性+1。 |
| `SETBONUS_HUMANFLESH_DESC` | +50% Crit Chance on humanoid enemies.<br>When downed, inflict Fear 2 on all enemies. | 对人形敌人的暴击几率+50%。<br>你倒地时，对所有敌人施加2层【害怕】。 | 对类人敌人的暴击几率+50%。<br>你倒地时，对所有敌人施加2层【害怕】。 |
| `SETBONUS_HYBRID_DESC` | Bruise 1. Poison 1. Bleed 1.<br>The first spell you cast each turn is cast twice. | 1层【瘀伤】、1层【中毒】、1层【出血】。<br>你每个回合第一次施放的法术会施放两次。 | 1层【瘀伤】、1层【中毒】、1层【出血】。<br>你每个回合第一次施放的法术会施放2次。 |
| `SETBONUS_LEAD_DESC` | Trample 9. | 9层横冲直撞。 | 9点横冲直撞。 |
| `SETBONUS_MEAT_DESC` | +1 Damage.<br>Gain +1 Damage when you get a kill.<br>After three kills, gains +2 [img:con], +4 Health Regen and Madness for the rest of the battle. | 伤害+1。<br>你击杀单位时，伤害加成+1。<br>击杀3个单位之后，本场战斗期间[img:con]+2、生命自然恢复+4，同时获得【癫狂】。 | 伤害+1。<br>你击杀单位时，伤害加成+1。<br>击杀3个单位之后，本场战斗期间 [img:con]+2、生命自然恢复+4，同时获得【癫狂】。 |
| `SETBONUS_MOLTEN_DESC` | Fire immunity. | 免疫火烧。 | 免疫火焰。 |
| `SETBONUS_OBELISK_DESC` | If you end your turn with unused movement actions, gain +1 [img:divineshield]. | 你的回合结束时，如果移动行动还有次数，那么[img:divineshield]+1。 | 你的回合结束时，如果移动行动还有次数，那么 [img:divineshield]+1。 |
| `SETBONUS_PARASITE_DESC` | At the end of each battle, lose a random stat permanently and gain a random mutation. | 每场战斗结束时，随机1项属性永久损失，同时随机获得1项突变。 | 每场战斗结束时，随机1项属性永久-1，同时随机获得1项突变。 |
| `SETBONUS_PHOENIX_DESC` | Flying. You can move an extra time each turn. | 飞行。你每个回合获得1次奖励移动。 | 飞行。你每个回合可以额外移动1次。 |
| `SETBONUS_ROCKY_DESC` | Spawn a pet rock familiar whenever you lose [img:shield].<br>Broken Rocky equipment pieces have a 75% chance of being recovered at the end of the battle. | 你每次失去[img:shield]时，就生成1个宠物石头跟班。<br>战斗结束时，损坏的岩石套装物品有75%的几率找回。 | 你每次失去 [img:shield]时，就生成1个宠物石头跟班。<br>战斗结束时，损坏的岩石套装物品有75%的几率找回。 |
| `SETBONUS_ROCK_DESC` | +1 Brace. Spawn a pet rock familiar whenever you lose [img:shield]. | 【招架】+1。你每次失去[img:shield]时，生成1个宠物石头跟班。 | 【招架】+1。你每次失去 [img:shield]时，生成1个宠物石头跟班。 |
| `SETBONUS_SURVIVALIST_DESC` | Find a consumable item at the end of each battle.<br>When you use up a consumable or trinket, equip a new consumable from your inventory if you have any. | 每场战斗结束时，获得1个消耗品。<br>你用光一个消耗品或小玩意儿时，如果背包里还有消耗品，就自动再装备一个。 | 每场战斗结束时，获得1个消耗品。<br>你用光一个消耗品或小玩意儿时，如果背包还有消耗品，就自动再装备一个。 |
| `SETBONUS_THRUMMING_DESC` | If you end your turn without using your basic attack, movement action, or casting a spell, gain All Stats Up. | 如果你一个回合没有用过普通攻击、移动行动、也没施放法术，那么所有属性提升。 | 如果你一个回合没有用过普通攻击、移动行动、也没施放法术，那么在回合结束时，所有属性提升。 |
| `SETBONUS_TRANSMITTER_DESC` | All allies gain +1 [img:int] and +1 [img:lck]. | 所有友方[img:int]+1、[img:lck]+1。 | 所有友方 [img:int]+1、[img:lck]+1。 |
| `SETBONUS_TWINE_DESC` | +10% Dodge Chance.<br>Bruise units that contact you. | 闪避几率+10%。<br>单位接触你时会获得【瘀伤】。 | 闪避几率+10%。<br>单位接触你时，会获得【瘀伤】。 |
| `SETTINGS_DOUBLECLICK_LABEL_GAMEPAD` | Targeting Empty Tiles Requires Double Press | 选中空白方格需要连按 | 选中空白方格需要连按两次 |
| `STRINGFUCKUP_CAVESPEAK_4CH_9` | poop | 㞎㞎㞎㞎 | 㞎㞎 |
| `TEAMNAME_ADJECTIVE_DRUID0` | Animalistic | 野性 | 兽性 |
| `TILE_FLOATINGGLASSTILE_DESC` | 2 Damage and Bleed to anything that walks through this, then it falls. Stops Knockback. | 穿过它会受到2点伤害、获得【出血】。然后玻璃会掉下来。可以阻止击退。 | 穿过它会受到2点伤害、获得【出血】。然后玻璃会掉下来。被击退的单位撞到这里会停下。 |
| `TILE_TOXICTILE_DESC` | Mutates some things that step in this. Get random stat ups or stat downs when entering or starting your turn on this tile. Moving through this tile costs 2 movement. | 有些东西进到这里会发生突变。进入这种方格或在这里开始回合时，会有属性随机提升或下降。穿过这种方格会耗费2点移动。 | 有些东西踩上去会发生突变。进入这种方格或在这里开始回合时，会有属性随机提升或下降。穿过这种方格会耗费2点移动。 |
| `TRAP_WEBTRAP_DESC` | Tangles what it catches. Interrupts movement. | 会缠住进入的单位，会打断移动。 | 会【缠住】进入的单位，打断移动。 |
| `WEATHER_ACIDRAIN_DESC` | At the end of each round, damages everything by 2 with a chance to lower a random stat as well. | 每轮结束时，全场都会受到2点伤害，而且有几率随机令1项属性降低。 | 每轮结束时，全场都会受到2点伤害，而且有几率随机令1项属性-1。 |
| `WEATHER_EARTHQUAKE_DESC` | There was an earthquake! Objects in each battle have been destroyed and there are rocks everywhere! | 地震了！每场战斗的物体都已经毁坏，地上到处是石头！ | 地震了！每场战斗都有一部分物体震坏了，地上到处是石头！ |
| `WEATHER_LOWGRAV_DESC` | Jumps, throws, and projectile abilities have +2 range. All physical abilities have +1 Knockback. Other abilities that cause Knockback have +1 Knockback as well. | 跳跃、抛投和投射类能力的范围+2。所有物理能力的击退距离+1。其他会击退的能力击退距离也+1。 | 跳跃、抛投和投射类能力的范围+2。原本就能击退的能力多击退1格。其他物理能力现在也会击退1格。 |
| `WEATHER_THUNDERSTORM_DESC` | Persistent Water Element. At the end of each round, wind blows everything 1 space in a random direction. After each turn, there's a chance for a random lightning strike. | 场上持续出现水元素。每轮结束时，风会把所有东西随机吹动1格。每个回合结束后，都有几率落下闪电，随机劈中1个方格。 | 场上持续出现水元素。每轮结束时，风会把所有东西随机朝1个方向吹动1格。每个回合结束后，都有几率落下闪电，随机劈中1个方格。 |
| `WEATHER_TRASHDAY_DESC` | There is extra junk in every battle. | 每场战斗都会出现额外的垃圾。 | 每场战斗都会出现额外的废品。 |
| `WEATHER_WINDY_DESC` | At the end of each round, wind blows everything 1 space in a random direction. | 每轮结束时，风会把所有东西随机吹动1格。 | 每轮结束时，风会把所有东西随机向1个方向吹动1格。 |
| `WORLDEVENT_LOSE_FOOD` | {Catname} lost {amount} food! | {Catname}失去了1份食物！ | {Catname}失去了{amount}份食物！ |

## Removed

None.
