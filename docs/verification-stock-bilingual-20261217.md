# 三科独立验证题中英审阅稿

仅供本地工程验收与内容审核。两轮各三题，均为按项目考纲独立编写的候选稿。未经独立人工签审，未获正式发布资格。

## 数学 · M-SET-001 集合的定义、运算及表示方法

### 第 1 组 · M-SET-001-V1 · 基础

社团甲有 21 人，乙有 14 人，其中 6 人两边都参加。至少参加一个社团的有多少人？

- A. 23
- B. 6
- C. 35
- D. 29

**D**　相加时交集算了两次，应减去一次交集，21+14-6 = 29。选 D。

Clubs A and B have 21 and 14 members, with 6 in both. How many people belong to at least one club?

- A. 23
- B. 6
- C. 35
- D. 29

**D**　Subtract the overlap once from the sum to avoid double counting. 21+14-6 = 29. Choose D.

错误选项核对

- A　扣了两次交集
- B　只计共同部分
- C　未扣交集

内容指纹 `12ea43fa8e60d1dfe6b617bb5138e6251bf59d17c1b2b49c7dc4938c3374b5d0`

### 第 1 组 · M-SET-001-V2 · 中等

全集含 37 个元素，子集 A 有 12 个。其补集有多少个元素？

- A. 25
- B. 49
- C. 37
- D. 12

**A**　从全集大小中减去已选部分即可得到其余元素个数，37-12 = 25。选 A。

The universal set contains 37 elements, of which 12 are in A. Find the size of the complement of A.

- A. 25
- B. 49
- C. 37
- D. 12

**A**　Subtract the selected part from the universal count. 37-12 = 25. Choose A.

错误选项核对

- B　错误相加
- C　取全集
- D　取已知子集

内容指纹 `92f11bbd2aed93e4a4e29d5437fc2d21da4c14e865860c88fbfdde1ff8cfdd7b`

### 第 1 组 · M-SET-001-V3 · 中等

整数集合 A 满足 2 ≤ x ≤ 14，B 满足 x ≥ 7。交集有多少个元素？

- A. 6
- B. 7
- C. 13
- D. 8

**D**　交集从较大下界数到较小上界，两端都计入，14-7+1 = 8。选 D。

Set A contains the integers 2 ≤ x ≤ 14 and B contains integers x ≥ 7. How many integers are in their intersection?

- A. 6
- B. 7
- C. 13
- D. 8

**D**　Count from the larger lower bound to the smaller upper bound inclusively. 14-7+1 = 8. Choose D.

错误选项核对

- A　把两端都删掉
- B　漏计端点
- C　误计原区间范围

内容指纹 `9560a534a26d9148a18f7dd09138cf7e4ad847afe9e064bebd791cbcad849292`

### 第 2 组 · M-SET-001-V4 · 基础

书架上有 26 本插图书与 19 本外文书，兼具两种特征的有 8 本。两类书合起来有多少本？

- A. 8
- B. 37
- C. 29
- D. 45

**B**　先计入全部插图书，外文书只补计不含插图的部分，26+19-8 = 37。选 B。

A shelf holds 26 illustrated books and 19 foreign-language books. Exactly 8 are both. How many distinct books are in these categories?

- A. 8
- B. 37
- C. 29
- D. 45

**B**　Count all illustrated titles and add only foreign titles without pictures. 26+19-8 = 37. Choose B.

错误选项核对

- A　只计共同部分
- C　扣了两次交集
- D　未扣交集

内容指纹 `b7fad863a34cc217b9cff218b1f9ab4be476918d5e0dbdb4221952f9ee4d17b1`

### 第 2 组 · M-SET-001-V5 · 中等

52 张卡片中 17 张标有星号，未标星号的卡片组成的集合有多大？

- A. 35
- B. 52
- C. 17
- D. 69

**A**　全部卡片划分为有星和无星两个互斥的部分，52-17 = 35。选 A。

Of 52 cards, 17 are starred. What is the cardinality of the set of unstarred cards?

- A. 35
- B. 52
- C. 17
- D. 69

**A**　The plain cards are those left after removing every starred one. 52-17 = 35. Choose A.

错误选项核对

- B　取全集
- C　取已知子集
- D　错误相加

内容指纹 `f9bed0919244e4d880fca683f3816caabce07a110f150d927ae12a7194e29a9f`

### 第 2 组 · M-SET-001-V6 · 中等

两个闭区间 [5,16] 和 [11,20] 共有多少个整数？

- A. 4
- B. 6
- C. 5
- D. 16

**B**　同时落在两段内的整数包含重叠区间的左右端点，个数比端点之差多一，16-11+1 = 6。选 B。

How many integers lie in both closed intervals [5,16] and [11,20]?

- A. 4
- B. 6
- C. 5
- D. 16

**B**　Count integer steps across the common segment and include its starting point. 16-11+1 = 6. Choose B.

错误选项核对

- A　把两端都删掉
- C　漏计端点
- D　误计原区间范围

内容指纹 `e599619d7ac4c96d68e747731a356b64a6cad5ac5969cc1117a4489af130d2ee`

## 数学 · M-INEQ-001 不等式的基本性质与解法

### 第 1 组 · M-INEQ-001-V1 · 基础

满足 4 x + 8 ≤ 36 的最大整数 x 是多少？

- A. 6
- B. 7
- C. 11
- D. 9

**B**　先减去固定项，再除以正系数，等号允许取到边界，(36-8)÷4 = 7。选 B。

Find the largest integer x satisfying 4 x + 8 ≤ 36.

- A. 6
- B. 7
- C. 11
- D. 9

**B**　Remove the constant and divide by the positive coefficient. Equality is allowed. (36-8)÷4 = 7. Choose B.

错误选项核对

- A　误作严格不等式
- C　反向移项
- D　遗漏固定项

内容指纹 `755ba6b6a20d3e9c8bc822b956e68a525e39421d7b9b46b969c30ecd13f540f2`

### 第 1 组 · M-INEQ-001-V2 · 中等

求 31 − 3 x < 10 的最小整数解。

- A. 6
- B. 8
- C. 11
- D. 7

**B**　除以负数时不等号反向，严格大于整数边界须再加一，(31-10)÷3+1 = 8。选 B。

For 31 − 3 x < 10, how small can an integral solution be?

- A. 6
- B. 8
- C. 11
- D. 7

**B**　Division by a negative reverses the inequality. Move one integer past the strict boundary. (31-10)÷3+1 = 8. Choose B.

错误选项核对

- A　方向错误
- C　忽略目标余量
- D　把边界计入

内容指纹 `1b33ad20436a157b46090f78dafb8e7a11d9c8ae1074924dfc87d266ee83c99e`

### 第 1 组 · M-INEQ-001-V3 · 中等

不等式 (x−3)(x−15)<0 有几个整数解？

- A. 12
- B. 2
- C. 13
- D. 11

**D**　两根之间两因子异号，严格不等式排除两根，15-3-1 = 11。选 D。

How many integers satisfy (x−3)(x−15)<0?

- A. 12
- B. 2
- C. 13
- D. 11

**D**　The factors have opposite signs strictly between the roots. Exclude both roots. 15-3-1 = 11. Choose D.

错误选项核对

- A　包含一端
- B　只数零点
- C　包含两端

内容指纹 `8d8932acdb19671f927189fcabbb9411188019715acbb6edb466767f0e7ccf3f`

### 第 2 组 · M-INEQ-001-V4 · 基础

门票每张 6 元，另付一次手续费 12 元。预算 78 元，最多买几张？

- A. 15
- B. 11
- C. 13
- D. 10

**B**　扣除手续费后的金额才可用于购票，张数不能超过剩余金额与单价之比，(78-12)÷6 = 11。选 B。

Tickets cost 6 yuan each plus a single fee of 12 yuan. How many tickets can a budget of 78 yuan cover at most?

- A. 15
- B. 11
- C. 13
- D. 10

**B**　Use only the money left after the fee and take the largest affordable whole count. (78-12)÷6 = 11. Choose B.

错误选项核对

- A　反向移项
- C　遗漏固定项
- D　误作严格不等式

内容指纹 `55ceebc4102741e9ba2ff349deb50d4743a076a8d492cf92ab07a0235549f99e`

### 第 2 组 · M-INEQ-001-V5 · 中等

余额 65 元，每次扣 5 元。至少扣几次才能使余额低于 20 元？

- A. 13
- B. 10
- C. 8
- D. 9

**B**　恰好扣至指定金额仍不够，还要再扣一次才能使余额更低，(65-20)÷5+1 = 10。选 B。

From 65 yuan, 5 yuan is deducted per use. After how many uses will the balance first fall below 20 yuan?

- A. 13
- B. 10
- C. 8
- D. 9

**B**　One more debit is necessary after the balance reaches the stated amount exactly. (65-20)÷5+1 = 10. Choose B.

错误选项核对

- A　忽略目标余量
- C　方向错误
- D　把边界计入

内容指纹 `0dd747dd52c6ac84a84ce29038fa71a239b38fb8d714c084690d3a44470c1ab6`

### 第 2 组 · M-INEQ-001-V6 · 中等

函数 y=(x−7)(x−21) 的图像位于横轴下方时，横坐标能取几个整数值？

- A. 2
- B. 13
- C. 14
- D. 15

**B**　图像开口向上且与横轴交于两个零点，负值区间的整数个数比两零点之差少一，21-7-1 = 13。选 B。

For y=(x−7)(x−21), how many integer abscissas give points below the horizontal axis?

- A. 2
- B. 13
- C. 14
- D. 15

**B**　Count only the integers strictly inside the intercepts of this upward parabola. 21-7-1 = 13. Choose B.

错误选项核对

- A　只数零点
- C　包含一端
- D　包含两端

内容指纹 `0390978b2758ceb0638c51ebd59faf688ff9b940910554fb5e88dd32141685a4`

## 数学 · M-FUNC-001 函数的概念与性质

### 第 1 组 · M-FUNC-001-V1 · 基础

函数把输入先乘 3 再加 6。输出 42 时输入是多少？

- A. 16
- B. 14
- C. 12
- D. 36

**C**　反求输入要逆序撤销加法和乘法，(42-6)÷3 = 12。选 C。

A function multiplies its input by 3 and adds 6. Which input gives 42?

- A. 16
- B. 14
- C. 12
- D. 36

**C**　Undo addition first and then multiplication to recover the input. (42-6)÷3 = 12. Choose C.

错误选项核对

- A　移项反号错
- B　未减常数
- D　未除以系数

内容指纹 `9c5f2d44368d5c513f7f257d4c3320be165a2aedef29040dd51621ff23f2e6e0`

### 第 1 组 · M-FUNC-001-V2 · 中等

f(x)=4 x，g(x)=x+7，求 f(g(5))。

- A. 12
- B. 20
- C. 48
- D. 27

**C**　先做内层的加法，再对整个结果做乘法，(5+7)×4 = 48。选 C。

Let f(x)=4 x and g(x)=x+7. Evaluate f(g(5)).

- A. 12
- B. 20
- C. 48
- D. 27

**C**　Apply the inner addition before multiplying the whole result. (5+7)×4 = 48. Choose C.

错误选项核对

- A　只算内层
- B　漏加常数
- D　颠倒复合顺序

内容指纹 `cd3c21c3f94508524f1a81f03564ff2677cbd2d4751827eb110ec6f7030ec228`

### 第 1 组 · M-FUNC-001-V3 · 中等

偶函数 f 满足 f(6)=9，求 f(−6)+4。

- A. 13
- B. 9
- C. -5
- D. 10

**A**　偶函数在相反数处取值相同，再加指定常数，9+4 = 13。选 A。

An even function f satisfies f(6)=9. Find f(−6)+4.

- A. 13
- B. 9
- C. -5
- D. 10

**A**　Opposite inputs give equal outputs by even symmetry. Add the stated constant. 9+4 = 13. Choose A.

错误选项核对

- B　没有平移
- C　误用奇函数
- D　代入自变量

内容指纹 `18a40169f06c409e2644f69595934fc17f56461f2d79e8ea4063b87d6265fe3c`

### 第 2 组 · M-FUNC-001-V4 · 基础

直线 y=5 x+10 上纵坐标为 85 的点的横坐标是多少？

- A. 15
- B. 19
- C. 75
- D. 17

**A**　将已知纵坐标代入直线方程，移去截距后按斜率换算，(85-10)÷5 = 15。选 A。

On the line y=5 x+10, what is the abscissa at ordinate 85?

- A. 15
- B. 19
- C. 75
- D. 17

**A**　Remove the intercept from the ordinate and use the slope to recover the abscissa. (85-10)÷5 = 15. Choose A.

错误选项核对

- B　移项反号错
- C　未除以系数
- D　未减常数

内容指纹 `fc21b0546c6302b624fdc4d0db23f27c380825146b5a7a7d48e2909c95cb48b4`

### 第 2 组 · M-FUNC-001-V5 · 中等

把 8 输入先加 3 再乘 6 的复合函数，输出是多少？

- A. 51
- B. 11
- C. 48
- D. 66

**D**　输入经过第一步平移后所得的和，作为第二步整体缩放的对象，(8+3)×6 = 66。选 D。

An input of 8 is first increased by 3 and then multiplied by 6. What is the output of the composite function?

- A. 51
- B. 11
- C. 48
- D. 66

**D**　The scaling stage acts on the output of the shift stage. (8+3)×6 = 66. Choose D.

错误选项核对

- A　颠倒复合顺序
- B　只算内层
- C　漏加常数

内容指纹 `a3c8c250b4d0471a66bd6265a65cc986958fd76f269df26a1b3f2c31ad80b173`

### 第 2 组 · M-FUNC-001-V6 · 中等

y=g(x) 关于纵轴对称，g(−11)=5，求 g(11)+7。

- A. 5
- B. 12
- C. 2
- D. 18

**B**　关于纵轴的镜像点具有相等的纵坐标，因此可直接采用已知函数值，5+7 = 12。选 B。

The graph of g is symmetric about the vertical axis. Given g(−11)=5, find g(11)+7.

- A. 5
- B. 12
- C. 2
- D. 18

**B**　Read the ordinate at the reflected input before including the offset. 5+7 = 12. Choose B.

错误选项核对

- A　没有平移
- C　误用奇函数
- D　代入自变量

内容指纹 `3fa801c6c2f0871b8350d5924ff689d829e3725b8a2d01a930a0c98cf79e6f3f`

## 数学 · M-FUNC-002 基本初等函数

### 第 1 组 · M-FUNC-002-V1 · 基础

已知 log₂ x=5，求 x。

- A. 10
- B. 64
- C. 32
- D. 16

**C**　对数关系等价于同底指数关系，按指数连乘，2×2×2×2×2 = 32。选 C。

Given log₂ x=5, find x.

- A. 10
- B. 64
- C. 32
- D. 16

**C**　Rewrite in exponential form and multiply the base repeatedly. 2×2×2×2×2 = 32. Choose C.

错误选项核对

- A　底与指数相乘
- B　多乘一次
- D　少乘一次

内容指纹 `a20cb9d5171fafcfaf358cc0a1519668db5683cd986f66dab184891d32eb4d32`

### 第 1 组 · M-FUNC-002-V2 · 中等

求 3 的 9 次幂除以 3 的 5 次幂所得的商。

- A. 27
- B. 4
- C. 243
- D. 81

**D**　同底幂相除时指数相减，再计算剩余的幂，3×3×3×3 = 81。选 D。

Divide 3 to the power 9 by 3 to the power 5.

- A. 27
- B. 4
- C. 243
- D. 81

**D**　Subtract exponents for equal bases and evaluate the remaining power. 3×3×3×3 = 81. Choose D.

错误选项核对

- A　少一因子
- B　只报指数差
- C　多一因子

内容指纹 `6b40b694ed87a2aaee48b6f794ec507cefbf0e599be75869b7cd01d041e2b2fd`

### 第 1 组 · M-FUNC-002-V3 · 中等

角度以度计，函数 sin(8 x) 的最小正周期是多少度？

- A. 360
- B. 45
- C. 22.5
- D. 2880

**B**　一个完整周期要求相位增加一整圈，故用整圈角度除以频率系数，360÷8 = 45。选 B。

With angles in degrees, find the least positive period in degrees of sin(8 x).

- A. 360
- B. 45
- C. 22.5
- D. 2880

**B**　The phase must advance one full turn. Divide the full angle by its multiplier. 360÷8 = 45. Choose B.

错误选项核对

- A　未考虑倍率
- C　取半周
- D　把除法当乘法

内容指纹 `065c64c38402a3bb44c16ac8bff6d2fdfb994aa2033946286ff47bdeb07ea3c7`

### 第 2 组 · M-FUNC-002-V4 · 基础

使 2 的 7 次幂等于 x 的正数 x 为多少？

- A. 14
- B. 128
- C. 256
- D. 64

**B**　底数按题给次数相乘，这一乘积就是所求正数，2×2×2×2×2×2×2 = 128。选 B。

Find the positive value of x equal to 2 raised to the power 7.

- A. 14
- B. 128
- C. 256
- D. 64

**B**　Evaluate the power by multiplying the stated number of equal factors. 2×2×2×2×2×2×2 = 128. Choose B.

错误选项核对

- A　底与指数相乘
- C　多乘一次
- D　少乘一次

内容指纹 `97f49900838360ce841863aeea23b6f7bc366eb8b358ba179b7ec5183cf50e61`

### 第 2 组 · M-FUNC-002-V5 · 中等

将 3 的 8 次幂写成 3 的 3 次幂与 k 的积，求 k。

- A. 5
- B. 729
- C. 81
- D. 243

**D**　约去两边共有的乘因子，余下部分恰为所求倍数，3×3×3×3×3 = 243。选 D。

The product of k and 3 to the power 3 equals 3 to the power 8. Find k.

- A. 5
- B. 729
- C. 81
- D. 243

**D**　Cancel the common factors to isolate the multiplier. 3×3×3×3×3 = 243. Choose D.

错误选项核对

- A　只报指数差
- B　多一因子
- C　少一因子

内容指纹 `a4830602427a92b2632589831a8a70bf2f2dfc0b56dc9e8609d3337eac4daf8d`

### 第 2 组 · M-FUNC-002-V6 · 中等

在角度制下，cos(5 x) 的图像每隔最少多少度重复？

- A. 360
- B. 1800
- C. 36
- D. 72

**D**　自变量转过的角度乘上括号内系数，第一次达到周角时图像复现，360÷5 = 72。选 D。

In degree measure, what is the shortest positive repeat interval in degrees for cos(5 x)?

- A. 360
- B. 1800
- C. 36
- D. 72

**D**　The first repeat occurs when the cosine argument has advanced by one full turn. 360÷5 = 72. Choose D.

错误选项核对

- A　未考虑倍率
- B　把除法当乘法
- C　取半周

内容指纹 `2b727c81e2b79fa0fb490de37f0533ee167bc531114ee557f369740d631dc450`

## 数学 · M-SEQ-001 数列

### 第 1 组 · M-SEQ-001-V1 · 基础

等差数列首项 7，公差 4，第 11 项是多少？

- A. 47
- B. 40
- C. 43
- D. 51

**A**　从首项出发，增加次数比项数少一次，7+4×(11-1) = 47。选 A。

An arithmetic sequence starts at 7 with common difference 4. Find term 11.

- A. 47
- B. 40
- C. 43
- D. 51

**A**　Starting at the first term requires one fewer increment than the term number. 7+4×(11-1) = 47. Choose A.

错误选项核对

- B　遗漏首项
- C　少加一次
- D　多加一次

内容指纹 `dfa5ab5ac0b6b76491b6ab5fac534355a14970a5ccdb7de936770de21f424631`

### 第 1 组 · M-SEQ-001-V2 · 中等

等差数列共 12 项，首末项为 6 与 39，求和。

- A. 22.5
- B. 270
- C. 540
- D. 45

**B**　首末项的平均数等于全列平均数，再乘项数，12×(6+39)÷2 = 270。选 B。

An arithmetic progression has 12 terms, starting at 6 and ending at 39. Find its sum.

- A. 22.5
- B. 270
- C. 540
- D. 45

**B**　The mean of the endpoints is the mean of all terms. Multiply it by the term count. 12×(6+39)÷2 = 270. Choose B.

错误选项核对

- A　只求平均
- C　遗漏除二
- D　只加首末项

内容指纹 `8718016de5478c1ff296f9ac0708e35dfb34b6176b078ab382f74c19c63bbf83`

### 第 1 组 · M-SEQ-001-V3 · 中等

正项等比数列首项 4，第三项 36，求第二项。

- A. 12
- B. 20
- C. 9
- D. -12

**A**　中间项的平方等于首尾乘积，取正根，√(4×36) = 12。选 A。

A positive geometric sequence has first term 4 and third term 36. Find its second term.

- A. 12
- B. 20
- C. 9
- D. -12

**A**　The middle term squared equals the endpoint product. Take the positive root. √(4×36) = 12. Choose A.

错误选项核对

- B　取算术平均
- C　把首尾之比当中项
- D　取负根

内容指纹 `3e0cb90886e300a1291c29d5a46ced6ea8d9d0880e88d6ce0e26b86327077ded`

### 第 2 组 · M-SEQ-001-V4 · 基础

剧场首排 23 座，往后每排多 3 座，第 14 排多少座？

- A. 62
- B. 65
- C. 59
- D. 39

**A**　从第一排走到目标排，每前进一步就增加固定数量的座位，23+3×(14-1) = 62。选 A。

The first row has 23 seats. Each successive row adds 3 seats. How many seats are in row 14?

- A. 62
- B. 65
- C. 59
- D. 39

**A**　Count the row gaps and add that many seat increments to the front row. 23+3×(14-1) = 62. Choose A.

错误选项核对

- B　多加一次
- C　少加一次
- D　遗漏首项

内容指纹 `7b1a7ab3423e07376b00b26e159811f7becfc358c2b75a23512b8eafae0c33cf`

### 第 2 组 · M-SEQ-001-V5 · 中等

木堆有 9 层，各层根数成等差数列，顶层 5 根，底层 21 根。总共有多少根？

- A. 234
- B. 26
- C. 117
- D. 13

**C**　上下对称的两层根数之和不变，用这个和的一半作为每层的平均根数，9×(5+21)÷2 = 117。选 C。

A stack has 9 layers with log counts in arithmetic progression, from 5 at the top to 21 below. How many logs are there?

- A. 234
- B. 26
- C. 117
- D. 13

**C**　Pair layers from opposite ends then use half a pair as the typical layer. 9×(5+21)÷2 = 117. Choose C.

错误选项核对

- A　遗漏除二
- B　只加首末项
- D　只求平均

内容指纹 `0c9a164ebced7391ccdc2040db65ebb35bf3585c00126ae6c717ffb2e63f5836`

### 第 2 组 · M-SEQ-001-V6 · 中等

连续三个正数成等比数列，首尾为 8 和 50，求中间项。

- A. -20
- B. 6.25
- C. 20
- D. 29

**C**　前后两次相除所得的公比相等，故所求正数是两端数的几何平均，√(8×50) = 20。选 C。

Three consecutive positive terms of a geometric progression start at 8 and end at 50. Find the middle term.

- A. -20
- B. 6.25
- C. 20
- D. 29

**C**　Equal successive ratios make the missing positive value the geometric mean. √(8×50) = 20. Choose C.

错误选项核对

- A　取负根
- B　把首尾之比当中项
- D　取算术平均

内容指纹 `677b2d7193133df884355e21843270a156c62a1a6e594b09857b65073cc0b617`

## 数学 · M-CALC-001 导数与微积分初步

### 第 1 组 · M-CALC-001-V1 · 基础

曲线 y=3 x² 在 x=5 处的切线斜率是多少？

- A. 6
- B. 30
- C. 75
- D. 15

**B**　平方项求导后，系数加倍，次数降低一次，2×3×5 = 30。选 B。

Find the tangent slope of y=3 x² at x=5.

- A. 6
- B. 30
- C. 75
- D. 15

**B**　Differentiate the square by doubling the coefficient and reducing the exponent by one. 2×3×5 = 30. Choose B.

错误选项核对

- A　仅取二阶导
- C　求函数值
- D　漏乘二

内容指纹 `9468419e712ae8401fb8edc8f4725e8e088123cb7f78bf477c3284db061e3de2`

### 第 1 组 · M-CALC-001-V2 · 中等

求 y=x²−18 x+100 取得最小值时的 x。

- A. -9
- B. 9
- C. 18
- D. 100

**B**　令导数为零，导数从负变正给出最小值点，18÷2 = 9。选 B。

At which x does y=x²−18 x+100 attain its minimum?

- A. -9
- B. 9
- C. 18
- D. 100

**B**　Set the derivative to zero. Its change from negative to positive gives the minimum. 18÷2 = 9. Choose B.

错误选项核对

- A　符号相反
- C　未除二
- D　取常数项

内容指纹 `f0e0316dfe0bc3570ed7322fe91a00d08ba5f06d412db16cb105b8d4210bf954`

### 第 1 组 · M-CALC-001-V3 · 中等

求直线 y=5 x 在区间 [0,6] 上的定积分。

- A. 180
- B. 30
- C. 90
- D. 18

**C**　图线与横轴所围为三角形，面积为底乘高的一半，5×6×6÷2 = 90。选 C。

Find the definite integral of y=5 x over [0,6].

- A. 180
- B. 30
- C. 90
- D. 18

**C**　The area under this line is half the base times the height. 5×6×6÷2 = 90. Choose C.

错误选项核对

- A　算成长方形
- B　只取末值
- D　遗漏系数

内容指纹 `78c46276057cb265ee282f254adb95a99f857e88061f103cd1a8807d0d441ce4`

### 第 2 组 · M-CALC-001-V4 · 基础

位移 s=7 t²，求 t=4 时的瞬时变化率。

- A. 28
- B. 14
- C. 112
- D. 56

**D**　瞬时变化率是位移函数的导数，将指定时刻代入该线性导数，2×7×4 = 56。选 D。

Displacement is s=7 t². Find its instantaneous rate of change at t=4.

- A. 28
- B. 14
- C. 112
- D. 56

**D**　Instantaneous velocity comes from the derivative of position evaluated at the given time. 2×7×4 = 56. Choose D.

错误选项核对

- A　漏乘二
- B　仅取二阶导
- C　求函数值

内容指纹 `4724b74d7b8841b91bf7a6a55f2fe053cbffde493bbc87d911499db667c683e3`

### 第 2 组 · M-CALC-001-V5 · 中等

成本函数为 C(x)=x²−26 x+200，x 为非负实数。成本最低时 x 是多少？

- A. -13
- B. 26
- C. 200
- D. 13

**D**　二次成本函数开口向上，配方后的平方项为零时成本最低，26÷2 = 13。选 D。

Cost is C(x)=x²−26 x+200 for nonnegative real x. Find the minimizing x.

- A. -13
- B. 26
- C. 200
- D. 13

**D**　Complete the square to find the vertex of the upward cost curve. 26÷2 = 13. Choose D.

错误选项核对

- A　符号相反
- B　未除二
- C　取常数项

内容指纹 `e14b3033fa1f031738e28033c7d670f4e383a1cfe49ec72e6279b7411fbe904b`

### 第 2 组 · M-CALC-001-V6 · 中等

速度 v=7 t，从 t=0 到 t=8 的位移是多少？

- A. 224
- B. 56
- C. 448
- D. 32

**A**　初速为零且速度线性增加，用末速度的一半乘总时长即可，7×8×8÷2 = 224。选 A。

Velocity is v=7 t. Find the displacement from t=0 to t=8.

- A. 224
- B. 56
- C. 448
- D. 32

**A**　Starting from rest at constant acceleration makes average speed half the final speed. 7×8×8÷2 = 224. Choose A.

错误选项核对

- B　只取末值
- C　算成长方形
- D　遗漏系数

内容指纹 `a2811a99132d019b34f18360702e58d0f73a9966556b74ecb26f92d7951eb33d`

## 数学 · M-GEO-001 平面解析几何

### 第 1 组 · M-GEO-001-V1 · 基础

直线经过 (1,5) 与 (4,26)，求斜率。

- A. -7
- B. 7
- C. 21
- D. 3

**B**　纵坐标之差除以同方向横坐标之差，(26-5)÷(4-1) = 7。选 B。

Find the gradient of the line through (1,5) and (4,26).

- A. -7
- B. 7
- C. 21
- D. 3

**B**　Divide the vertical change by the horizontal change in the same direction. (26-5)÷(4-1) = 7. Choose B.

错误选项核对

- A　颠倒方向
- C　只求高度差
- D　只求水平差

内容指纹 `e8aed8191d1bd9f38ed647b3c30900c3f2c6129255fd20c621aeb0d5609cfcf8`

### 第 1 组 · M-GEO-001-V2 · 中等

圆心在原点，圆经过 (8,15)，半径是多少？

- A. 23
- B. 289
- C. 34
- D. 17

**D**　到原点的距离由勾股定理求得，取正根，√(8×8+15×15) = 17。选 D。

A circle centered at the origin passes through (8,15). Find its radius.

- A. 23
- B. 289
- C. 34
- D. 17

**D**　Use the positive root of the sum of squared coordinates. √(8×8+15×15) = 17. Choose D.

错误选项核对

- A　坐标相加
- B　忘记开方
- C　取直径

内容指纹 `742864386f1dc988b2ea396898b03a8119b27b3b092e41e46849cf61876c9824`

### 第 1 组 · M-GEO-001-V3 · 中等

线段中点横坐标 13，一端横坐标 4，另一端横坐标为多少？

- A. 17
- B. 26
- C. 9
- D. 22

**D**　中点坐标是两端坐标的平均数，反解未知坐标，2×13-4 = 22。选 D。

A segment has midpoint abscissa 13 and one endpoint abscissa 4. Find the other abscissa.

- A. 17
- B. 26
- C. 9
- D. 22

**D**　Twice the midpoint coordinate equals the sum of the endpoint coordinates. 2×13-4 = 22. Choose D.

错误选项核对

- A　误作相加
- B　未减去已知端点坐标
- C　只算半段

内容指纹 `274083f2a76f7eedc5e158160f835d866d5666bb0ba59c847004c3316c2219d1`

### 第 2 组 · M-GEO-001-V4 · 基础

从点 (1,9) 到点 (6,29) 的直线，纵坐标增量与横坐标增量之比是多少？

- A. -4
- B. 4
- C. 20
- D. 5

**B**　从起点到终点分别算出上升量与水平前进量，再取两者的比，(29-9)÷(6-1) = 4。选 B。

For the segment from (1,9) to (6,29), find the ratio of the vertical change to the horizontal change.

- A. -4
- B. 4
- C. 20
- D. 5

**B**　Measure rise and run from the first point to the second to obtain the slope. (29-9)÷(6-1) = 4. Choose B.

错误选项核对

- A　颠倒方向
- C　只求高度差
- D　只求水平差

内容指纹 `9a651e0b8e04e9d949a87c2e72f2d7668e18a218627c6e696dc8e60149d28b88`

### 第 2 组 · M-GEO-001-V5 · 中等

以原点为圆心的圆与横轴正半轴交于点 P，已知 (12,35) 也在圆上，求 P 的横坐标。

- A. 1369
- B. 37
- C. 47
- D. 74

**B**　已知点和正半轴交点共用一个半径，故横截距为已知点的位置向量长度，√(12×12+35×35) = 37。选 B。

A point (12,35) and a point P on the positive x-axis are equally far from the origin. Give the first coordinate of P.

- A. 1369
- B. 37
- C. 47
- D. 74

**B**　The positive intercept equals the radius determined by the given point. √(12×12+35×35) = 37. Choose B.

错误选项核对

- A　忘记开方
- C　坐标相加
- D　取直径

内容指纹 `7ab5e756eb2c358c26db7ca1416a8c47f2a9caf2639919b600e3f33aeb3ef1c5`

### 第 2 组 · M-GEO-001-V6 · 中等

点的纵坐标为 8，将它关于直线 y=17 对称，像点纵坐标是多少？

- A. 25
- B. 34
- C. 26
- D. 9

**C**　对称后点到水平轴线的距离不变，但位于另一侧，2×17-8 = 26。选 C。

Reflect a point of ordinate 8 in the line y=17. Find the image ordinate.

- A. 25
- B. 34
- C. 26
- D. 9

**C**　Move just as far to the other side of the horizontal mirror line. 2×17-8 = 26. Choose C.

错误选项核对

- A　误作相加
- B　未减去已知端点坐标
- D　只算半段

内容指纹 `ad438f27eb41d19dfc664c748da3bccdd893cde1b1a8731a40a4bea0c38cb462`

## 数学 · M-ALG-001 向量与复数

### 第 1 组 · M-ALG-001-V1 · 基础

求向量 (6,−8) 与 (5,3) 的数量积。

- A. 6
- B. 30
- C. 54
- D. 10

**A**　对应分量相乘后相加，保留负分量的符号，6×5-8×3 = 6。选 A。

Find the dot product of (6,−8) and (5,3).

- A. 6
- B. 30
- C. 54
- D. 10

**A**　Sum the products of matching components with their signs. 6×5-8×3 = 6. Choose A.

错误选项核对

- B　只算横向贡献
- C　漏掉负号
- D　取原向量长度

内容指纹 `2e4138b3e17f16c2767f25e0c8ee42214dda90ea362c24e0b2aa988a1ab787a4`

### 第 1 组 · M-ALG-001-V2 · 中等

i 为虚数单位，求 (7+3 i)(4+5 i) 的实部。

- A. 47
- B. 28
- C. 43
- D. 13

**D**　展开后利用虚数单位的平方为负一，合并实数项，7×4-3×5 = 13。选 D。

With imaginary unit i, find the real part of (7+3 i)(4+5 i).

- A. 47
- B. 28
- C. 43
- D. 13

**D**　Expand and subtract the product of imaginary coefficients from the product of real parts. 7×4-3×5 = 13. Choose D.

错误选项核对

- A　求了虚部
- B　只乘实部
- C　误把虚数单位平方取正

内容指纹 `ba3ce927baa06fbb82c87ae5e0eb68b24cfb75fbbdff65e308465713bace9bde`

### 第 1 组 · M-ALG-001-V3 · 中等

若向量 a 的首分量为 11，b 的首分量为 6，求 4 a−b 的首分量。

- A. 38
- B. 5
- C. 50
- D. 20

**A**　数乘先作用于第一个向量，再按分量相减，4×11-6 = 38。选 A。

The first components of vectors a and b are 11 and 6. Find the first component of 4 a−b.

- A. 38
- B. 5
- C. 50
- D. 20

**A**　Scale the first vector only and then subtract corresponding components. 4×11-6 = 38. Choose A.

错误选项核对

- B　忽略倍率
- C　改为加法
- D　同时放大两个向量

内容指纹 `74ceb81f5395442e1fb681da3f188f28842f7ac05b2b469bed0e1b969e29a52b`

### 第 2 组 · M-ALG-001-V4 · 基础

向量 (5,−12) 在单位向量 (0,1) 上的有向投影是多少？

- A. -12
- B. 0
- C. 12
- D. 13

**A**　纵轴正方向的单位向量只保留原向量的纵坐标，5×0-12×1 = -12。选 A。

Find the signed scalar projection of (5,−12) onto the unit vector (0,1).

- A. -12
- B. 0
- C. 12
- D. 13

**A**　Projection on the upward coordinate axis returns the signed vertical component. 5×0-12×1 = -12. Choose A.

错误选项核对

- B　只算横向贡献
- C　漏掉负号
- D　取原向量长度

内容指纹 `2631bb2ed6f26aa46bc254a01cb4703d1a92a6760e28ee29398a17cbaa2c2ae7`

### 第 2 组 · M-ALG-001-V5 · 中等

i 为虚数单位，复数 (8+5 i)² 的实部是多少？

- A. 64
- B. 89
- C. 80
- D. 39

**D**　交叉项为纯虚数，实部只取实数平方减去虚部系数的平方，8×8-5×5 = 39。选 D。

Square 8+5 i, where i denotes the imaginary unit. What real number remains after dropping the imaginary term?

- A. 64
- B. 89
- C. 80
- D. 39

**D**　Discard the imaginary cross term and take the difference of the two squares. 8×8-5×5 = 39. Choose D.

错误选项核对

- A　只乘实部
- B　误把虚数单位平方取正
- C　求了虚部

内容指纹 `d08fc60d48c7797ecea602cd76f2d29677966c9455aface13b28af0ec5f2e173`

### 第 2 组 · M-ALG-001-V6 · 中等

向量 u 的纵分量为 16，v 的纵分量为 9，求 3 u−v 的纵分量。

- A. 57
- B. 39
- C. 21
- D. 7

**B**　纵坐标上的线性组合与另一方向的分量无关，直接代入两个已知值，3×16-9 = 39。选 B。

Vectors u and v have vertical components 16 and 9. Find the vertical component of 3 u−v.

- A. 57
- B. 39
- C. 21
- D. 7

**B**　Combine only the vertical coordinates with their specified weights. 3×16-9 = 39. Choose B.

错误选项核对

- A　改为加法
- C　同时放大两个向量
- D　忽略倍率

内容指纹 `06b47a9cd0d49f0996820d4f968187e056464c6ee38a486a0af3ecb78a7e4cbe`

## 数学 · M-GEO-002 空间几何

### 第 1 组 · M-GEO-002-V1 · 基础

长方体三条棱长为 3、4、12，体对角线长是多少？

- A. 5
- B. 19
- C. 13
- D. 169

**C**　三个互相垂直的分量平方和等于距离的平方，√(3×3+4×4+12×12) = 13。选 C。

Find the space diagonal of a cuboid with side lengths 3, 4 and 12.

- A. 5
- B. 19
- C. 13
- D. 169

**C**　Square the three perpendicular components, sum and take the positive root. √(3×3+4×4+12×12) = 13. Choose C.

错误选项核对

- A　忽略第三维
- B　将分量相加
- D　忘记开方

内容指纹 `c5d76412ab98be368d481bba2c207d673e8e1aedbb3f8043a9c877974e8ddbe0`

### 第 1 组 · M-GEO-002-V2 · 中等

棱锥底面积为 42，高为 8，求体积。

- A. 168
- B. 112
- C. 1008
- D. 336

**B**　棱锥的体积是同底等高棱柱体积的三分之一，42×8÷3 = 112。选 B。

A pyramid has base area 42 and height 8. Find its volume.

- A. 168
- B. 112
- C. 1008
- D. 336

**B**　A pyramid occupies one third of the corresponding prism volume. 42×8÷3 = 112. Choose B.

错误选项核对

- A　误用二分之一
- C　误乘三
- D　误按棱柱

内容指纹 `b4a61038465d6de5027d6b85ff948daa76861d83e7f13f201e3ca70b1cef589a`

### 第 1 组 · M-GEO-002-V3 · 中等

正方体棱长为 9，求全部表面积。

- A. 729
- B. 81
- C. 324
- D. 486

**D**　六个相同正方形的面积相加，6×9×9 = 486。选 D。

A cube has edge length 9. Find its total surface area.

- A. 729
- B. 81
- C. 324
- D. 486

**D**　Sum the areas of all six square faces. 6×9×9 = 486. Choose D.

错误选项核对

- A　误求体积或其变化
- B　只算一个面
- C　只计四个面

内容指纹 `1c67d08e61bcdc4bdf236b09c01e5a13d434d8d2ce5e5c7d5ace1f82f337e974`

### 第 2 组 · M-GEO-002-V4 · 基础

点 (8,15,144) 到空间直角坐标系原点的距离为多少？

- A. 17
- B. 167
- C. 145
- D. 21025

**C**　先把平面投影长度平方与高度平方相加，再对结果开平方，√(8×8+15×15+144×144) = 145。选 C。

How far is (8,15,144) from the origin in Cartesian space?

- A. 17
- B. 167
- C. 145
- D. 21025

**C**　Combine the squared horizontal distance with the squared height before taking the root. √(8×8+15×15+144×144) = 145. Choose C.

错误选项核对

- A　忽略第三维
- B　将分量相加
- D　忘记开方

内容指纹 `d420c85e83cbd48a4fc251fdaf6eb2d3eb309ddd068fe1dc1e2929802888026b`

### 第 2 组 · M-GEO-002-V5 · 中等

从体积 450 的直棱柱中截出一个同底等高的棱锥，棱锥体积是多少？

- A. 225
- B. 1350
- C. 150
- D. 450

**C**　棱柱与该棱锥有相同底面积和高，棱柱的体积刚好是后者的三倍，450÷3 = 150。选 C。

A right prism of volume 450 is cut to leave a pyramid on its entire base with apex on the opposite face. How much volume remains?

- A. 225
- B. 1350
- C. 150
- D. 450

**C**　Divide the prism volume into three equal shares for the matching pyramid. 450÷3 = 150. Choose C.

错误选项核对

- A　误用二分之一
- B　误乘三
- D　误按棱柱

内容指纹 `0e04de2e67a33dd090111bb12d67c1e06507ddc5ec40cb509b1a34ae3099cca0`

### 第 2 组 · M-GEO-002-V6 · 中等

正方体棱长由 4 增加到 7，表面积增加多少？

- A. 33
- B. 279
- C. 198
- D. 132

**C**　六个面各自增加的面积等于新旧边长的平方差，6×(7×7-4×4) = 198。选 C。

The edge of a cube increases from 4 to 7. By how much does its surface area increase?

- A. 33
- B. 279
- C. 198
- D. 132

**C**　Multiply the change in each square face area by six. 6×(7×7-4×4) = 198. Choose C.

错误选项核对

- A　只算一个面
- B　误求体积或其变化
- D　只计四个面

内容指纹 `3624965127dc71d18d9913404af1db328bc721f6f4b7266302e636e4cb40b5fe`

## 数学 · M-PROB-001 古典概型与概率计算

### 第 1 组 · M-PROB-001-V1 · 基础

事件 A 的概率是 0.27，A 不发生的概率是多少？

- A. 0.135
- B. 0.27
- C. 0.73
- D. 0.54

**C**　对立事件的概率相加等于一，故以一减去原概率，1-0.27 = 0.73。选 C。

Event A has probability 0.27. Find the probability that A does not occur.

- A. 0.135
- B. 0.27
- C. 0.73
- D. 0.54

**C**　Complementary probabilities sum to one. Subtract the given probability from one. 1-0.27 = 0.73. Choose C.

错误选项核对

- A　取原概率一半
- B　取原概率
- D　将概率加倍

内容指纹 `ede1a31398ae5bedbde3142779d90e3384d1e477036c627385b58d3007afec8d`

### 第 1 组 · M-PROB-001-V2 · 中等

两个独立事件概率分别为 0.35、0.4，同时发生的概率是多少？

- A. 0.375
- B. 0.75
- C. 0.61
- D. 0.14

**D**　独立事件同时发生的概率等于各自概率的乘积，0.35×0.4 = 0.14。选 D。

Two independent events have probabilities 0.35 and 0.4. Find their joint probability.

- A. 0.375
- B. 0.75
- C. 0.61
- D. 0.14

**D**　Multiply the probabilities for independent events occurring together. 0.35×0.4 = 0.14. Choose D.

错误选项核对

- A　取平均数
- B　直接相加
- C　求至少一次发生

内容指纹 `6641919c9cac4dbd8a56b0c7e7e48ee542a051e54891681c7bc9458f43312b5a`

### 第 1 组 · M-PROB-001-V3 · 中等

13 位同学中任选两位组队，多少种组合？

- A. 78
- B. 169
- C. 156
- D. 12

**A**　先顺序选取两个，再除以重复计数的倍数，13×12÷2 = 78。选 A。

Choose two students from 13 for a team. How many teams are possible?

- A. 78
- B. 169
- C. 156
- D. 12

**A**　Count ordered pairs, then halve because reversing a pair gives the same choice. 13×12÷2 = 78. Choose A.

错误选项核对

- B　允许重复选取并计顺序
- C　未去顺序
- D　只固定一个起点

内容指纹 `272f22a4b2bfff2adf47678825cb971a8d41ad8ff55513b14923cca3661be1f4`

### 第 2 组 · M-PROB-001-V4 · 基础

抽到蓝签的概率为 0.36，求抽到非蓝签的概率。

- A. 0.18
- B. 0.72
- C. 0.36
- D. 0.64

**D**　蓝签与其他签恰好覆盖全部可能结果，去掉蓝签的份额，1-0.36 = 0.64。选 D。

The probability of a blue token is 0.36. Find the probability of a nonblue token.

- A. 0.18
- B. 0.72
- C. 0.36
- D. 0.64

**D**　Remove the blue share from the entire sample space. 1-0.36 = 0.64. Choose D.

错误选项核对

- A　取原概率一半
- B　将概率加倍
- C　取原概率

内容指纹 `09b04918a2f2dbf02ff4f6a23c05e6d7c26bb7c182f865681ccf4adaa670ff03`

### 第 2 组 · M-PROB-001-V5 · 中等

两次独立投篮命中率分别为 0.65 和 0.3，两次都命中的概率是多少？

- A. 0.95
- B. 0.475
- C. 0.755
- D. 0.195

**D**　两次投篮互不影响，在第一次命中的情况中再取第二次命中的份额，0.65×0.3 = 0.195。选 D。

A player takes two shots without influencing one another. The chances of scoring are 0.65 then 0.3. How likely are two hits?

- A. 0.95
- B. 0.475
- C. 0.755
- D. 0.195

**D**　Apply the second success rate to the fraction that made the first shot. 0.65×0.3 = 0.195. Choose D.

错误选项核对

- A　直接相加
- B　取平均数
- C　求至少一次发生

内容指纹 `d689bf81fc8571915a77b381f8a2513a14adbc40786284357d6995b7ee232901`

### 第 2 组 · M-PROB-001-V6 · 中等

17 个点中任意三点不共线，连接每一对点可以得到多少条不同直线？

- A. 289
- B. 136
- C. 16
- D. 272

**B**　一条直线由一对无序点确定，无三点共线确保不同点对不会给出同一直线，17×16÷2 = 136。选 B。

No three of 17 points are collinear. How many distinct lines are determined by pairs of points?

- A. 289
- B. 136
- C. 16
- D. 272

**B**　Each unordered pair determines a unique line under the stated condition. 17×16÷2 = 136. Choose B.

错误选项核对

- A　允许重复选取并计顺序
- C　只固定一个起点
- D　未去顺序

内容指纹 `b461ad840002f414a0b56ff8f5002cf37ecee8372caa47b098335e15767c35ac`

## 数学 · M-STAT-001 数据的数字特征

### 第 1 组 · M-STAT-001-V1 · 基础

4 个数的平均值为 17，增加一个数 32 后平均值是多少？

- A. 20
- B. 32
- C. 24.5
- D. 17

**A**　先还原总量，加上新增数值，再除以新的个数，(4×17+32)÷5 = 20。选 A。

The mean of 4 values is 17. Add one value 32. Find the new mean.

- A. 20
- B. 32
- C. 24.5
- D. 17

**A**　Recover the total, add the observation and divide by the new count. (4×17+32)÷5 = 20. Choose A.

错误选项核对

- B　只看新数据
- C　直接平均两个均值
- D　只看原平均值

内容指纹 `24091cf0da66d08d0764145edcc9c199db0304a54cf8bbf5f24a1785d5907e5c`

### 第 1 组 · M-STAT-001-V2 · 中等

总体方差为 9，每个数都乘 4，新方差是多少？

- A. 9
- B. 12
- C. 144
- D. 36

**C**　各偏差按倍数变化，方差按倍数的平方变化，平移不影响方差，9×4×4 = 144。选 C。

A population has variance 9. Multiply every value by 4. Find the new variance.

- A. 9
- B. 12
- C. 144
- D. 36

**C**　Deviations scale linearly, so variance scales quadratically and ignores shifts. 9×4×4 = 144. Choose C.

错误选项核对

- A　忽略缩放
- B　取标准差
- D　只乘一次

内容指纹 `ef610d6d6ab5f57cfb0e7526c66d5c235753ac41c626ac652f7beb714f7800f6`

### 第 1 组 · M-STAT-001-V3 · 中等

数据最小值 37，极差 16，求最大值。

- A. 45
- B. 21
- C. 53
- D. 16

**C**　极差是最大值减最小值，反求时应加回最小值，37+16 = 53。选 C。

A sample has minimum 37 and range 16. Find the maximum.

- A. 45
- B. 21
- C. 53
- D. 16

**C**　The range is maximum minus minimum. Add the minimum back. 37+16 = 53. Choose C.

错误选项核对

- A　求中程数
- B　误作减法
- D　把极差当最大值

内容指纹 `7cde77f7b2e434e82befb2fda2397a68de0f4d794af537bd2ca09adcf4d4258e`

### 第 2 组 · M-STAT-001-V4 · 基础

某队 7 人平均得 24 分，新队员得 8 分，求全队新平均分。

- A. 22
- B. 16
- C. 24
- D. 8

**A**　原队得分由人数与均分相乘得到，新成员既增加得分也增加分母，(7×24+8)÷8 = 22。选 A。

A team of 7 people averages 24 points. A new member scores 8. What is the new team mean?

- A. 22
- B. 16
- C. 24
- D. 8

**A**　Add the newcomer score to the team total and count the extra player. (7×24+8)÷8 = 22. Choose A.

错误选项核对

- B　直接平均两个均值
- C　只看原平均值
- D　只看新数据

内容指纹 `de3cb3822425865339011f9ba5547d558a758193f8f8ba8a66b259723dcf493a`

### 第 2 组 · M-STAT-001-V5 · 中等

数据的总体方差为 16，作变换 y=5 x+7 后方差是多少？

- A. 20
- B. 400
- C. 80
- D. 16

**B**　常数项随均值一同移动而抵消，只需将原方差乘上线性系数的平方，16×5×5 = 400。选 B。

Given population variance 16, find the variance after y=5 x+7.

- A. 20
- B. 400
- C. 80
- D. 16

**B**　The offset cancels in centering and only the squared scale multiplies the old variance. 16×5×5 = 400. Choose B.

错误选项核对

- A　取标准差
- C　只乘一次
- D　忽略缩放

内容指纹 `4528947195efc643cc26ab2840540f5a28a211e8f7067cb36c836c05a42ae18c`

### 第 2 组 · M-STAT-001-V6 · 中等

一次测量最低为 54，最高与最低相差 28，最高读数是多少？

- A. 68
- B. 28
- C. 26
- D. 82

**D**　从最低读数向上跨过题给的全部跨度就达到最高读数，54+28 = 82。选 D。

The lowest reading is 54 and the spread from lowest to highest is 28. Find the highest reading.

- A. 68
- B. 28
- C. 26
- D. 82

**D**　Move upward by the full observed spread from the bottom reading. 54+28 = 82. Choose D.

错误选项核对

- A　求中程数
- B　把极差当最大值
- C　误作减法

内容指纹 `95124c164a1e705334d4f54920decc82434747feb11c0bdb7d26142cc9842d39`

## 数学 · M-STAT-002 正态分布的基本概念

### 第 1 组 · M-STAT-002-V1 · 基础

正态分布的均值为 72，与 61 关于均值对称的位置是多少？

- A. 83
- B. 11
- C. 133
- D. 72

**A**　由对称性，两横坐标的平均数等于均值，2×72-61 = 83。选 A。

A normal distribution has mean 72. Find the reflection of 61 about the mean.

- A. 83
- B. 11
- C. 133
- D. 72

**A**　By symmetry, the two coordinates average to the mean. 2×72-61 = 83. Choose A.

错误选项核对

- B　仅求偏离量
- C　求和
- D　取对称中心

内容指纹 `7d048b2504806d2c31b331e38a6e0db309321ae7fffef5192b7a5c1928e3300a`

### 第 1 组 · M-STAT-002-V2 · 中等

正态变量均值 60、标准差 6，观测值 75 的标准化得分为多少？

- A. 12.5
- B. 15
- C. -2.5
- D. 2.5

**D**　先减均值再除以标准差，得到无量纲偏差，(75-60)÷6 = 2.5。选 D。

A normal variable has mean 60 and standard deviation 6. Find the standard score of 75.

- A. 12.5
- B. 15
- C. -2.5
- D. 2.5

**D**　Subtract the mean and divide by the standard deviation. (75-60)÷6 = 2.5. Choose D.

错误选项核对

- A　直接除标准差
- B　只减均值
- C　符号相反

内容指纹 `50c62da91ece134dbd594a22e7eeecd9891745f691d0bb7682dfff2e17c0e092`

### 第 1 组 · M-STAT-002-V3 · 中等

正态分布关于均值对称的中央区间概率为 0.92，右尾概率为多少？

- A. 0.08
- B. 0.5
- C. 0.46
- D. 0.04

**D**　先求区间外的总概率，再利用左右尾对称平分，(1-0.92)÷2 = 0.04。选 D。

Between symmetric cutoffs a Gaussian curve encloses area 0.92. How much area lies beyond the right cutoff?

- A. 0.08
- B. 0.5
- C. 0.46
- D. 0.04

**D**　Subtract the central mass from one and split the remainder equally by symmetry. (1-0.92)÷2 = 0.04. Choose D.

错误选项核对

- A　未平分尾部
- B　取左半边全部
- C　平分中央区域

内容指纹 `da816b2126b676bd47e3ea006de03ff0316018329f922ae0b69eb997ef79d58e`

### 第 2 组 · M-STAT-002-V4 · 基础

正态曲线两侧等高的两个不同点中，一个横坐标是 29。已知中心为 48，另一个横坐标是多少？

- A. 67
- B. 19
- C. 48
- D. 77

**A**　两点到中心的水平距离相等且方向相反，沿中心翻折已知坐标，2×48-29 = 67。选 A。

Two distinct points on a normal curve have equal height. One is at 29 and the center is 48. Find the other coordinate.

- A. 67
- B. 19
- C. 48
- D. 77

**A**　Reflect the given point horizontally across the central line of the density. 2×48-29 = 67. Choose A.

错误选项核对

- B　仅求偏离量
- C　取对称中心
- D　求和

内容指纹 `a7875744a172be2ec070892adc87ead64a6ff6750fe54f6f9388938aebe2801b`

### 第 2 组 · M-STAT-002-V5 · 中等

某正态测量值 66 与均值 42 相比，高出多少个标准差？已知标准差为 8。

- A. 24
- B. -3
- C. 3
- D. 8.25

**C**　从测量值中去掉中心位置，余下距离以一个标准差作计量单位，(66-42)÷8 = 3。选 C。

A normally distributed reading 66 exceeds its mean 42 by how many standard deviations if each is 8?

- A. 24
- B. -3
- C. 3
- D. 8.25

**C**　Express the excess above the center in units of the given spread. (66-42)÷8 = 3. Choose C.

错误选项核对

- A　只减均值
- B　符号相反
- D　直接除标准差

内容指纹 `e668e4419f2af1f773f94d0b3dfaa97bbd63c790e0506f7e776324c7a9e87159`

### 第 2 组 · M-STAT-002-V6 · 中等

正态变量落在均值两侧等距离界限内的概率为 0.76，低于下界的概率是多少？

- A. 0.12
- B. 0.38
- C. 0.5
- D. 0.24

**A**　中间区域以外的面积由两块相同尾部构成，下界左边只占其中一块，(1-0.76)÷2 = 0.12。选 A。

A normal variable falls between two limits equidistant from its mean with probability 0.76. Find the probability below the lower limit.

- A. 0.12
- B. 0.38
- C. 0.5
- D. 0.24

**A**　The lower tail accounts for half the mass missing from the central region. (1-0.76)÷2 = 0.12. Choose A.

错误选项核对

- B　平分中央区域
- C　取左半边全部
- D　未平分尾部

内容指纹 `5dcc5f7eb62a73f3aca76efc2fc89167d8e1f2c94bdac3d46a99a88f42a3afc9`

## 物理 · P-MECH-001 运动学

### 第 1 组 · P-MECH-001-V1 · 基础

小车先向东行 38 m，再向西行 13 m，取东为正，位移是多少？

- A. 38 m
- B. 25 m
- C. 51 m
- D. -25 m

**B**　向西的分位移取负，按方向对两段位移求和，38-13 = 25 m。选 B。

Track a trolley going east for 38 m before returning 13 m west. Give its final signed position relative to the start, east positive.

- A. 38 m
- B. 25 m
- C. 51 m
- D. -25 m

**B**　The westward leg carries a negative sign in the vector sum. 38-13 = 25 m. Choose B.

错误选项核对

- A　仅算首段
- C　路程代替位移
- D　反向取正

内容指纹 `5111d6b2e9eef23f52040430f7b2e83d76818104dc8e5813499dde44c406053a`

### 第 1 组 · P-MECH-001-V2 · 中等

在 4 s 内一辆车的速度从 6 m/s 均匀增至 18 m/s，这段时间位移为多少？

- A. 72 m
- B. 48 m
- C. 96 m
- D. 24 m

**B**　匀变速直线运动的平均速度是初末速度的算术平均值，乘以时间得到位移，(6+18)÷2×4 = 48 m。选 B。

A car speeds up uniformly in a straight line from 6 m/s to 18 m/s in 4 s. Find its displacement.

- A. 72 m
- B. 48 m
- C. 96 m
- D. 24 m

**B**　Multiply the midpoint velocity by the duration under constant acceleration. (6+18)÷2×4 = 48 m. Choose B.

错误选项核对

- A　仅用末速
- C　漏掉平均因子
- D　仅用初速

内容指纹 `c4918a8115ff4e44fe9597ffa84c79a858dd7400a06298ca67b10646c753f056`

### 第 1 组 · P-MECH-001-V3 · 中等

两车同向匀速行驶，后车以 17 m/s 追前方 42 m 处速度为 11 m/s 的车，多久追上？

- A. 6 s
- B. 2.47 s
- C. 7 s
- D. 1.5 s

**C**　同向追及用初始距离除以后车相对前车的速度，42÷(17-11) = 7 s。选 C。

Two cars travel steadily in the same direction. At 17 m/s the rear car trails one moving at 11 m/s by 42 m. When will it catch up?

- A. 6 s
- B. 2.47 s
- C. 7 s
- D. 1.5 s

**C**　Divide the starting gap by the difference of the two speeds. 42÷(17-11) = 7 s. Choose C.

错误选项核对

- A　将相对速度当时间
- B　错算接近速率
- D　采用速度和

内容指纹 `f7ee352c096e06a0ac677260531fa940103427dd7ae91eb61d47893bcb5ab523`

### 第 2 组 · P-MECH-001-V4 · 基础

电梯从起点上行 26 m 后下行 9 m，以上为正，求末位置相对起点的坐标。

- A. -17 m
- B. 26 m
- C. 17 m
- D. 35 m

**C**　以出发层为零点，下降的高度应从最高点的坐标中扣除，26-9 = 17 m。选 C。

A lift rises 26 m before descending 9 m. Taking upward as positive, give its final coordinate relative to the start.

- A. -17 m
- B. 26 m
- C. 17 m
- D. 35 m

**C**　Measure from the departure floor and subtract the descent from the peak height. 26-9 = 17 m. Choose C.

错误选项核对

- A　反向取正
- B　仅算首段
- D　路程代替位移

内容指纹 `2b3b60abafcd6b0e5b430e9912ee8ab3562cb2f810a503f65ee7a616547d3d91`

### 第 2 组 · P-MECH-001-V5 · 中等

一滑块沿直线匀减速，初速 15 m/s，经过 6 s 速度为 3 m/s，求滑行距离。

- A. 108 m
- B. 54 m
- C. 90 m
- D. 18 m

**B**　速度时间图下方是梯形，平行边为初速与末速，高为用时，(15+3)÷2×6 = 54 m。选 B。

A slider slows at a constant rate along a line. It starts at 15 m/s and reaches 3 m/s after 6 s. How far has it slid?

- A. 108 m
- B. 54 m
- C. 90 m
- D. 18 m

**B**　Use the area of the trapezoid below the linear velocity graph. (15+3)÷2×6 = 54 m. Choose B.

错误选项核对

- A　漏掉平均因子
- C　仅用初速
- D　仅用末速

内容指纹 `b842d665c120cd37261919a703c04a9f17e77f3c9adabb9149e4af93d50c4f58`

### 第 2 组 · P-MECH-001-V6 · 中等

同一直道上，甲以 9 m/s 从后方追乙，乙以 5 m/s 同向跑，最初相隔 36 m。相遇需多久？

- A. 9 s
- B. 2.57 s
- C. 7.2 s
- D. 4 s

**A**　把乙当成静止的参照物，甲每秒缩短的间距等于两者速率之差，36÷(9-5) = 9 s。选 A。

On a straight track A runs steadily at 9 m/s behind B, who maintains 5 m/s in the same direction. A starts 36 m behind. How long until they meet?

- A. 9 s
- B. 2.57 s
- C. 7.2 s
- D. 4 s

**A**　In the frame of B only the excess speed of A closes the separation. 36÷(9-5) = 9 s. Choose A.

错误选项核对

- B　采用速度和
- C　错算接近速率
- D　将相对速度当时间

内容指纹 `15b87440a39e9b27eb8946ba5b6832cccfb9860ab80e7c6b3c2342d99824eadb`

## 物理 · P-MECH-002 牛顿运动定律及其应用

### 第 1 组 · P-MECH-002-V1 · 基础

质量 4 kg 的箱子受向右 28 N 拉力和向左 8 N 摩擦力，竖直合力为零，求加速度大小。

- A. 9 m/s²
- B. 5 m/s²
- C. 20 m/s²
- D. 7 m/s²

**B**　沿水平方向先对作用力作代数求和，再除以箱子质量，(28-8)÷4 = 5 m/s²。选 B。

A 4 kg box is pulled right by 28 N against 8 N of friction. Vertical forces cancel. What is the acceleration magnitude?

- A. 9 m/s²
- B. 5 m/s²
- C. 20 m/s²
- D. 7 m/s²

**B**　Divide the net horizontal force by the mass of the box. (28-8)÷4 = 5 m/s². Choose B.

错误选项核对

- A　反向力相加
- C　合力当加速度
- D　忽略阻力

内容指纹 `68fbf572644bc2a4bb77594a8c4cb65557e13d588d9ef19b485b08edc300bb13`

### 第 1 组 · P-MECH-002-V2 · 中等

电梯以 2 m/s² 的加速度上升，地板上有 5 kg 货物，取 g=10 m/s²，货物所受支持力多大？

- A. 40 N
- B. 60 N
- C. 50 N
- D. 10 N

**B**　向上的支持力比重力大，差值等于质量与向上加速度之积，5×(10+2) = 60 N。选 B。

A lift accelerates upward at 2 m/s². A 5 kg parcel rests on the floor. For g=10 m/s² find the normal force on it.

- A. 40 N
- B. 60 N
- C. 50 N
- D. 10 N

**B**　The floor supplies both weight support and a net upward force. 5×(10+2) = 60 N. Choose B.

错误选项核对

- A　加速度反号
- C　当作平衡
- D　只算合力

内容指纹 `ac7bdbd4a804d027fe60e1e02ead053f5a2303c1b122b25003850a20f12d06eb`

### 第 1 组 · P-MECH-002-V3 · 中等

光滑水平面上 2 kg 与 3 kg 的两块相接触，用 20 N 水平力推前述轻块使两块一起加速。重块受推力多大？

- A. 12 N
- B. 4 N
- C. 20 N
- D. 8 N

**A**　把两物体作为整体求共同加速度，接触力单独驱动重块，20÷(2+3)×3 = 12 N。选 A。

A 20 N push on a 2 kg block drives it against a 3 kg block. They accelerate together on a frictionless level surface. Find the push on the heavier block.

- A. 12 N
- B. 4 N
- C. 20 N
- D. 8 N

**A**　Find the common acceleration and multiply by the mass driven by contact alone. 20÷(2+3)×3 = 12 N. Choose A.

错误选项核对

- B　仅求加速度
- C　取总拉力
- D　用另一物体质量

内容指纹 `08fb22fc03192123a9b3145beb961f58120b589b30011ef21ddcb7fb068a1963`

### 第 2 组 · P-MECH-002-V4 · 基础

小车质量 6 kg，沿直轨前进时牵引力 51 N，阻力 9 N。求加速度大小。

- A. 42 m/s²
- B. 7 m/s²
- C. 10 m/s²
- D. 8.5 m/s²

**B**　轨道方向上的净推力来自牵引力克服阻力后的剩余部分，根据牛顿第二定律求解，(51-9)÷6 = 7 m/s²。选 B。

A 6 kg trolley moves along a straight level rail under 51 N of traction and 9 N of resistance. Find its acceleration.

- A. 42 m/s²
- B. 7 m/s²
- C. 10 m/s²
- D. 8.5 m/s²

**B**　Subtract drag from traction and apply Newton's second law along the rail. (51-9)÷6 = 7 m/s². Choose B.

错误选项核对

- A　合力当加速度
- C　反向力相加
- D　忽略阻力

内容指纹 `90709ec64b01fedad68d3696091464882c9f8b2db885bfb62120c990a6dfcb1b`

### 第 2 组 · P-MECH-002-V5 · 中等

一台竖直升降机载有 8 kg 仪器，正以 3 m/s² 的加速度向下运动，g=10 m/s²，仪器对平台压力多大？

- A. 80 N
- B. 24 N
- C. 56 N
- D. 104 N

**C**　下降加速时支持力小于重力，平台所受压力与该支持力大小相等，8×(10-3) = 56 N。选 C。

An 8 kg instrument rides a platform accelerating downward at 3 m/s². With g=10 m/s² how hard does it press on the platform?

- A. 80 N
- B. 24 N
- C. 56 N
- D. 104 N

**C**　The downward acceleration reduces the normal reaction and its equal opposite contact force. 8×(10-3) = 56 N. Choose C.

错误选项核对

- A　当作平衡
- B　只算合力
- D　加速度反号

内容指纹 `b5dfce866b16a1a4a354ee3e8a589a99a8e8d123ccbc34a9e2e72e73d39e6afa`

### 第 2 组 · P-MECH-002-V6 · 中等

水平光滑轨道上用轻绳连接 4 kg 的后车和 6 kg 的前车。用 30 N 水平力向前拉前车，绳张力是多少？

- A. 3 N
- B. 30 N
- C. 18 N
- D. 12 N

**D**　后车只有绳的水平拉力，它承担的合力与后车占总质量的比例相同，30×4÷(4+6) = 12 N。选 D。

A light cord links a trailing 4 kg cart to a leading 6 kg cart on a frictionless horizontal track. A 30 N force pulls the leader forward. Find the tension.

- A. 3 N
- B. 30 N
- C. 18 N
- D. 12 N

**D**　The cord supplies the trailing cart with its mass share of the total pulling force. 30×4÷(4+6) = 12 N. Choose D.

错误选项核对

- A　仅求加速度
- B　取总拉力
- C　用另一物体质量

内容指纹 `f1a9bb4abb9e2ae1376649060c01d2d22985b5f3bf823af8c3c29578c9856435`

## 物理 · P-MECH-003 动量与冲量

### 第 1 组 · P-MECH-003-V1 · 基础

球受 24 N 恒力持续 0.5 s，求该力冲量大小。

- A. 48 N·s
- B. 6 N·s
- C. 24 N·s
- D. 12 N·s

**D**　恒力的冲量等于该力大小和持续时间的乘积，24×0.5 = 12 N·s。选 D。

A steady force of 24 N acts on a ball for 0.5 s. Find its impulse magnitude.

- A. 48 N·s
- B. 6 N·s
- C. 24 N·s
- D. 12 N·s

**D**　Multiply the constant force by its duration. 24×0.5 = 12 N·s. Choose D.

错误选项核对

- A　时间作除数
- B　面积系数错误
- C　忽略时间

内容指纹 `e673c3fdcf2cc7bfe7c32388d83b4699e0fda95bf0fde8a2bd8aedb8a06d1c06`

### 第 1 组 · P-MECH-003-V2 · 中等

0.2 kg 小球以 12 m/s 撞墙后沿原路以 8 m/s 弹回，求动量变化量的大小。

- A. 0.8 kg·m/s
- B. 2.4 kg·m/s
- C. 4 kg·m/s
- D. 20 kg·m/s

**C**　初末速度反向，动量矢量差的模等于两个动量大小之和，0.2×(12+8) = 4 kg·m/s。选 C。

Consider a straight rebound off a wall. A ball of mass 0.2 kg arrives at 12 m/s and departs at 8 m/s. How large is the momentum difference?

- A. 0.8 kg·m/s
- B. 2.4 kg·m/s
- C. 4 kg·m/s
- D. 20 kg·m/s

**C**　Opposite directions make the momentum magnitudes add in the change. 0.2×(12+8) = 4 kg·m/s. Choose C.

错误选项核对

- A　速率相减
- B　只取初动量
- D　漏质量

内容指纹 `0875efe1ba0cc5b6a5daaedf109b637451a76c4d39ead3d830812adde1c510ba`

### 第 1 组 · P-MECH-003-V3 · 中等

3 kg 小车以 10 m/s 撞上静止的 2 kg 小车后黏合，水平外力忽略，共同速度多大？

- A. 6 m/s
- B. 10 m/s
- C. 5 m/s
- D. 30 m/s

**A**　碰撞前仅运动小车有动量，碰后总质量共同携带这一动量，3×10÷(3+2) = 6 m/s。选 A。

A 3 kg cart at 10 m/s couples to a stationary 2 kg cart. Neglect horizontal external forces. Find the final speed.

- A. 6 m/s
- B. 10 m/s
- C. 5 m/s
- D. 30 m/s

**A**　Initial momentum of the moving cart is shared by both masses. 3×10÷(3+2) = 6 m/s. Choose A.

错误选项核对

- B　误用质量差
- C　算术平均
- D　忽略总质量

内容指纹 `408244cb39fa0c9ed67c754a3f13b9f2fc1f1f8a6213bdfcb9747cd0391793b0`

### 第 2 组 · P-MECH-003-V4 · 基础

力随时间的图线为三角形，底边从 0 s 到 6 s，峰值 8 N，无负值。冲量是多少？

- A. 1.33 N·s
- B. 48 N·s
- C. 24 N·s
- D. 8 N·s

**C**　对变力读出图线下面积，三角形面积是底乘高的一半，6×8÷2 = 24 N·s。选 C。

A triangular force pulse above the time axis spans 0 s to 6 s and peaks at 8 N. What impulse is delivered?

- A. 1.33 N·s
- B. 48 N·s
- C. 24 N·s
- D. 8 N·s

**C**　Integrate the pulse using the area of a triangle. 6×8÷2 = 24 N·s. Choose C.

错误选项核对

- A　时间作除数
- B　面积系数错误
- D　忽略时间

内容指纹 `0a0d92f9a517908be736e0c2abad102afc2043901cb2b29262a643413c296833`

### 第 2 组 · P-MECH-003-V5 · 中等

质量 0.5 kg 的球竖直下落，以 7 m/s 触地再以 5 m/s 上弹，合冲量大小是多少？

- A. 12 kg·m/s
- B. 3.5 kg·m/s
- C. 6 kg·m/s
- D. 1 kg·m/s

**C**　取向上为正，碰前速度为负，用动量定理求接触期间的合冲量，0.5×(7+5) = 6 kg·m/s。选 C。

On a vertical bounce a 0.5 kg ball reverses from 7 m/s down to 5 m/s up. Give the size of the total impulse.

- A. 12 kg·m/s
- B. 3.5 kg·m/s
- C. 6 kg·m/s
- D. 1 kg·m/s

**C**　With upward positive subtract the negative incident momentum to get net impulse. 0.5×(7+5) = 6 kg·m/s. Choose C.

错误选项核对

- A　漏质量
- B　只取初动量
- D　速率相减

内容指纹 `fafcd971e4d7fd1f40c27ecdcaf0682f862a1a2e0e1414d94d42b381c436c349`

### 第 2 组 · P-MECH-003-V6 · 中等

光滑水平冰面上 4 kg 和 1 kg 两物体以 6 m/s 和 4 m/s 相向运动，碰后连在一起，求共同速率。

- A. 6.67 m/s
- B. 20 m/s
- C. 5 m/s
- D. 4 m/s

**D**　以重物运动方向为正，两个动量相抵后除以总质量得到末速度，(4×6-1×4)÷(4+1) = 4 m/s。选 D。

On smooth level ice a 4 kg object at 6 m/s meets a 1 kg object coming toward it at 4 m/s. They stick. Find their speed.

- A. 6.67 m/s
- B. 20 m/s
- C. 5 m/s
- D. 4 m/s

**D**　Use signed momentum conservation with the heavier body moving positively. (4×6-1×4)÷(4+1) = 4 m/s. Choose D.

错误选项核对

- A　误用质量差
- B　忽略总质量
- C　算术平均

内容指纹 `a3509f47d77901f148bbeb8471b41c88a20dab8fd51ea2b431862226c86007ff`

## 物理 · P-MECH-004 功与能

### 第 1 组 · P-MECH-004-V1 · 基础

20 N 的力与位移成 60° 角，物体移动 3 m，求该力做的功。

- A. 10 J
- B. 60 J
- C. 30 J
- D. -30 J

**C**　只有沿位移的分力做功，六十度角的余弦为一半，20×3×0.5 = 30 J。选 C。

A 20 N force makes 60° with a displacement of 3 m. Find its work.

- A. 10 J
- B. 60 J
- C. 30 J
- D. -30 J

**C**　Only the parallel component does work and the cosine here is one half. 20×3×0.5 = 30 J. Choose C.

错误选项核对

- A　只求分力
- B　漏余弦
- D　误作阻力

内容指纹 `4c159c55382f4904f9c5cc0852421c9f3fdc746a38ca7df632790f8d1a715f10`

### 第 1 组 · P-MECH-004-V2 · 中等

质量 2 kg 的滑板速率从 3 m/s 增至 7 m/s，合力做功多少？

- A. 40 J
- B. 16 J
- C. 80 J
- D. -40 J

**A**　由动能定理，末动能与初动能之差等于合力做功，2×(49-9)÷2 = 40 J。选 A。

A 2 kg board speeds up from 3 m/s to 7 m/s. Calculate the net work.

- A. 40 J
- B. 16 J
- C. 80 J
- D. -40 J

**A**　The combined forces supply the gain in energy of motion. 2×(49-9)÷2 = 40 J. Choose A.

错误选项核对

- B　平方速度差
- C　漏二分之一
- D　初末颠倒

内容指纹 `036dc3b3d3fcb2076672b61c1a9281c6a3001b0dc3cceb45adf7f29bb39738d3`

### 第 1 组 · P-MECH-004-V3 · 中等

电机输入功率 500 W，效率 0.8，匀速提升 200 N 重物，求速度。

- A. 2.5 m/s
- B. 400 m/s
- C. 2 m/s
- D. 3.125 m/s

**C**　有用功率为输入功率乘效率，匀速提升时用它除以重力，500×0.8÷200 = 2 m/s。选 C。

A motor draws 500 W at efficiency 0.8 and lifts a 200 N load steadily. Find the speed.

- A. 2.5 m/s
- B. 400 m/s
- C. 2 m/s
- D. 3.125 m/s

**C**　Divide useful motor power by the weight at steady lift. 500×0.8÷200 = 2 m/s. Choose C.

错误选项核对

- A　忽略损耗
- B　功率当速度
- D　效率倒置

内容指纹 `32a3396d1bca50c313e4f87982fd7175fcc5c502e287cfb88957254acd4f99c5`

### 第 2 组 · P-MECH-004-V4 · 基础

水平拖箱 8 m，绳拉力 15 N，绳与前进方向夹角的余弦为 0.8，拉力做功多少？

- A. -96 J
- B. 96 J
- C. 120 J
- D. 12 J

**B**　先把拉力投影到水平运动方向，再乘以拖动的距离，15×0.8×8 = 96 J。选 B。

A rope pulls a crate horizontally along a floor for 8 m. Tension is 15 N and the cosine of its angle to the motion is 0.8. How much work does it do?

- A. -96 J
- B. 96 J
- C. 120 J
- D. 12 J

**B**　Project tension onto the horizontal path before multiplying by distance. 15×0.8×8 = 96 J. Choose B.

错误选项核对

- A　误作阻力
- C　漏余弦
- D　只求分力

内容指纹 `5dddbdc5928f7960ec649148cf018cd9c146d7397434346c7f5b3ad51e5c848a`

### 第 2 组 · P-MECH-004-V5 · 中等

一台 4 kg 小车从 5 m/s 减速到 2 m/s，所有外力所做总功是多少？

- A. 18 J
- B. 42 J
- C. -42 J
- D. -84 J

**C**　减速时动能减少，总功为负，应先分别平方两个速率再相减，4×(4-25)÷2 = -42 J。选 C。

A cart of mass 4 kg slows from 5 m/s to 2 m/s. Find the total work of all external forces.

- A. 18 J
- B. 42 J
- C. -42 J
- D. -84 J

**C**　Slowing implies negative work computed from the difference of squared speeds. 4×(4-25)÷2 = -42 J. Choose C.

错误选项核对

- A　平方速度差
- B　初末颠倒
- D　漏二分之一

内容指纹 `b04d11afe05d4b35a7d274052a319df96531c3c212dde6db8af0b3be7bec1971`

### 第 2 组 · P-MECH-004-V6 · 中等

牵引装置输入功率 900 W，其中 0.7 用于克服 150 N 阻力，匀速行进时速率多大？

- A. 8.57 m/s
- B. 6 m/s
- C. 4.2 m/s
- D. 630 m/s

**C**　每米克服阻力所做的功等于阻力乘一米，用每秒有效功求速率，900×0.7÷150 = 4.2 m/s。选 C。

A drive uses a fraction 0.7 of its 900 W input to overcome 150 N of drag. How fast does it travel at constant speed?

- A. 8.57 m/s
- B. 6 m/s
- C. 4.2 m/s
- D. 630 m/s

**C**　Work per second against resistance is drag times travel speed. 900×0.7÷150 = 4.2 m/s. Choose C.

错误选项核对

- A　效率倒置
- B　忽略损耗
- D　功率当速度

内容指纹 `d1708401858cc8db796998d17b5b08923818332110a6f4fc774752342c3fc6ce`

## 物理 · P-MECH-005 圆周运动与万有引力

### 第 1 组 · P-MECH-005-V1 · 基础

转盘上一点半径 3 m，角速度 4 rad/s，向心加速度多大？

- A. 48 m/s²
- B. 36 m/s²
- C. 16 m/s²
- D. 12 m/s²

**A**　用角速度表示时向心加速度与半径和角速度平方成正比，3×4×4 = 48 m/s²。选 A。

A point 3 m from the center of a disk rotates at 4 rad/s. Find its centripetal acceleration.

- A. 48 m/s²
- B. 36 m/s²
- C. 16 m/s²
- D. 12 m/s²

**A**　Multiply radius by angular speed squared. 3×4×4 = 48 m/s². Choose A.

错误选项核对

- B　平方用错
- C　忽略半径
- D　误用一次方

内容指纹 `6d880dcd7ec10b1735e364f3bc8705b3ecf314189ada856a0dd77bc701dcb50a`

### 第 1 组 · P-MECH-005-V2 · 中等

两个质点之间原有 72 N 引力，质量不变，距离增为原来的 3 倍，引力变为多少？

- A. 216 N
- B. 8 N
- C. 24 N
- D. 72 N

**B**　万有引力随两质点间距离的平方成反比，质量未变化，72÷(3×3) = 8 N。选 B。

Gravity initially pulls a pair of point objects together with 72 N. Triple their distance to 3 times its value without changing either mass. Calculate the new pull.

- A. 216 N
- B. 8 N
- C. 24 N
- D. 72 N

**B**　Apply the inverse square law at constant masses. 72÷(3×3) = 8 N. Choose B.

错误选项核对

- A　按正比
- C　按一次反比
- D　引力不变

内容指纹 `20c8e8fb423bcdffdbe30ebc5770dc430600a5f24ed5fc5397dd419f57f3b4d3`

### 第 1 组 · P-MECH-005-V3 · 中等

同一卫星绕某星球的圆轨道半径增至原来的 4 倍，原速率为 12 km/s，新速率为多少？

- A. 3 km/s
- B. 12 km/s
- C. 24 km/s
- D. 6 km/s

**D**　令引力提供向心力可知轨道速率与半径的平方根成反比，12÷2 = 6 km/s。选 D。

A satellite moves at 12 km/s. Its new circular orbit around the same planet has 4 times the original radius. Find the new speed.

- A. 3 km/s
- B. 12 km/s
- C. 24 km/s
- D. 6 km/s

**D**　Balancing gravity against centripetal force gives inverse square root scaling. 12÷2 = 6 km/s. Choose D.

错误选项核对

- A　直接用半径倍数
- B　认为速率不变
- C　比例反向

内容指纹 `14ed5bfff6a84f4c03cdfe66b839620d02b8e3f27d38bd38b3a88cbea03745d9`

### 第 2 组 · P-MECH-005-V4 · 基础

车以 18 m/s 沿半径 54 m 的圆弧匀速转向，求向心加速度。

- A. 0.333 m/s²
- B. 162 m/s²
- C. 6 m/s²
- D. 324 m/s²

**C**　给出线速度时应把速率的平方除以弯道的曲率半径，18×18÷54 = 6 m/s²。选 C。

A car takes a bend of radius 54 m at a steady 18 m/s. How large is its radial acceleration?

- A. 0.333 m/s²
- B. 162 m/s²
- C. 6 m/s²
- D. 324 m/s²

**C**　Divide squared road speed by the radius of curvature. 18×18÷54 = 6 m/s². Choose C.

错误选项核对

- A　误用一次方
- B　平方用错
- D　忽略半径

内容指纹 `688faf71528ae8fdf349d2a016b6193dd5143d13d5b8b1b9deaacdb87526a334`

### 第 2 组 · P-MECH-005-V5 · 中等

在某行星表面重力为 80 N 的物体移到距球心 2 倍行星半径处，忽略自转，新引力多大？

- A. 80 N
- B. 40 N
- C. 160 N
- D. 20 N

**D**　球外引力以到中心的距离计算，距离倍数平方就是引力缩小的倍数，80÷(2×2) = 20 N。选 D。

An object weighs 80 N on a spherical planet. Ignore rotation. What is the attraction at a distance of 2 planetary radii from its center?

- A. 80 N
- B. 40 N
- C. 160 N
- D. 20 N

**D**　Measure orbital distance from the center and scale the surface weight by the squared radius ratio. 80÷(2×2) = 20 N. Choose D.

错误选项核对

- A　引力不变
- B　按一次反比
- C　按正比

内容指纹 `9d37841737a5494632224238fedc6be58bfd567a87f444b82dead44c777b857b`

### 第 2 组 · P-MECH-005-V6 · 中等

一颗卫星在半径为内轨 9 倍的外圆轨道上速率为 2 km/s，绕同一中心天体的内圆轨道速率多大？

- A. 2 km/s
- B. 6 km/s
- C. 18 km/s
- D. 0.667 km/s

**B**　在同一引力中心，圆轨道上速率平方与半径的乘积固定，所以内轨更快，2×3 = 6 km/s。选 B。

Around one planet compare two circles whose radii differ by a factor of 9. The more distant satellite travels at 2 km/s. How fast is the closer one?

- A. 2 km/s
- B. 6 km/s
- C. 18 km/s
- D. 0.667 km/s

**B**　The product of radius and squared orbital speed is constant so the inner orbit is faster. 2×3 = 6 km/s. Choose B.

错误选项核对

- A　认为速率不变
- C　直接用半径倍数
- D　比例反向

内容指纹 `520eafd145e025270177521d2d2da6aac861408690d7992b668fdc4a77f5edb3`

## 物理 · P-MECH-006 简谐振动与机械波

### 第 1 组 · P-MECH-006-V1 · 基础

弹簧振子 12 s 完成 30 次全振动，周期是多少？

- A. 2.5 s
- B. 0.4 s
- C. 0.2 s
- D. 0.8 s

**B**　一次全振动的用时等于总时间除以完成的全振动次数，12÷30 = 0.4 s。选 B。

An oscillator makes 30 full cycles in 12 s. Determine its period.

- A. 2.5 s
- B. 0.4 s
- C. 0.2 s
- D. 0.8 s

**B**　Divide elapsed time by the number of completed cycles. 12÷30 = 0.4 s. Choose B.

错误选项核对

- A　错取频率
- C　半周期混淆
- D　周期加倍

内容指纹 `7e1f089daaaf0a49ddf6c6c685df043adb865164e24c62926b5e04ce242bae49`

### 第 1 组 · P-MECH-006-V2 · 中等

绳波频率 8 Hz，间隔 2 个完整波长的波峰相距 5 m，波速多大？

- A. 2.5 m/s
- B. 3.2 m/s
- C. 40 m/s
- D. 20 m/s

**D**　先将峰间总距离除以波长个数，再用频率乘单个波长，5÷2×8 = 20 m/s。选 D。

A cord vibrates at 8 Hz. A span of 5 m between crests contains 2 wavelengths. How quickly does a crest travel?

- A. 2.5 m/s
- B. 3.2 m/s
- C. 40 m/s
- D. 20 m/s

**D**　Recover a single wavelength before multiplying by frequency. 5÷2×8 = 20 m/s. Choose D.

错误选项核对

- A　只求中间量
- B　波长取倒数
- C　漏除个数或时间

内容指纹 `153e66edd03baaf559c2294985ee55c2e9b1e80590e21dd0109d6f3b9d518946`

### 第 1 组 · P-MECH-006-V3 · 中等

振幅 3 cm 的振子从平衡位置出发，经过 2 个完整周期，通过的路程是多少？

- A. 12 cm
- B. 0 cm
- C. 24 cm
- D. 48 cm

**C**　每个周期经过四段振幅长的路程，路程取各段绝对值之和，3×4×2 = 24 cm。选 C。

An oscillator starts at equilibrium with amplitude 3 cm. How far does it travel in 2 full periods?

- A. 12 cm
- B. 0 cm
- C. 24 cm
- D. 48 cm

**C**　Each oscillation covers four amplitudes in total path length. 3×4×2 = 24 cm. Choose C.

错误选项核对

- A　少计回程
- B　与净位移混淆
- D　把振幅加倍

内容指纹 `2b625346801d776124b786a53374ccd3d41d2f87bfc14be4acf19312267bac75`

### 第 2 组 · P-MECH-006-V4 · 基础

摆球从最左端首次到最右端历时 0.7 s，简谐运动的周期是多少？

- A. 2.8 s
- B. 0.7 s
- C. 0.714 s
- D. 1.4 s

**D**　从一个端点到另一个端点只经过半个周期，往返才完成全振动，0.7×2 = 1.4 s。选 D。

A pendulum first reaches the right extreme 0.7 s after leaving the left extreme. For harmonic motion find the cycle time.

- A. 2.8 s
- B. 0.7 s
- C. 0.714 s
- D. 1.4 s

**D**　The bob must return to the starting extreme to finish a full oscillation. 0.7×2 = 1.4 s. Choose D.

错误选项核对

- A　周期加倍
- B　半周期混淆
- C　错取频率

内容指纹 `771707ef5a44557c98e948e9f3679a8d507a92a04a5ff7ba4888d8054b8d87af`

### 第 2 组 · P-MECH-006-V5 · 中等

连续水波每 3 s 通过 12 个完整周期，相邻波峰距离 0.6 m，求波速。

- A. 7.2 m/s
- B. 4 m/s
- C. 2.4 m/s
- D. 6.67 m/s

**C**　用单位时间通过的周期数求频率，相邻波峰相距一个波长，12÷3×0.6 = 2.4 m/s。选 C。

At a fixed point 12 water waves pass in 3 s. Neighboring crests are 0.6 m apart. What is the propagation speed?

- A. 7.2 m/s
- B. 4 m/s
- C. 2.4 m/s
- D. 6.67 m/s

**C**　Count crests per second and use their spacing as distance per cycle. 12÷3×0.6 = 2.4 m/s. Choose C.

错误选项核对

- A　漏除个数或时间
- B　只求中间量
- D　波长取倒数

内容指纹 `1bbd7bdf8bf4a36e15fcc22d6962c48fb09f4f834023ca0d08b70bf2714c9c33`

### 第 2 组 · P-MECH-006-V6 · 中等

振子在相距 14 cm 的两端点间来回运动，从端点出发经过 1.5 个周期走了多远？

- A. 14 cm
- B. 42 cm
- C. 84 cm
- D. 21 cm

**B**　每半周期穿过一次两端点间的距离，按完整的半周期数累加，14×3 = 42 cm。选 B。

The turning points are 14 cm apart. Starting at an extreme, what distance is covered in 1.5 periods?

- A. 14 cm
- B. 42 cm
- C. 84 cm
- D. 21 cm

**B**　Count one full span between turning points per half period. 14×3 = 42 cm. Choose B.

错误选项核对

- A　与净位移混淆
- C　把振幅加倍
- D　少计回程

内容指纹 `bcac050f4785aba7d2784179e38e149aa79a2752748a2eaa17fe5077b55e962d`

## 物理 · P-EM-001 静电场

### 第 1 组 · P-EM-001-V1 · 基础

试探电荷 3 μC 受到 18 μN 电场力，所在处场强大小为多少？

- A. 54 N/C
- B. 6 N/C
- C. 18 N/C
- D. -6 N/C

**B**　电场强度大小等于电场力除以电荷量的绝对值，相同词头相消，18÷3 = 6 N/C。选 B。

A 3 μC probe feels an electric force of 18 μN. Find the field magnitude.

- A. 54 N/C
- B. 6 N/C
- C. 18 N/C
- D. -6 N/C

**B**　Divide force by charge with matching metric prefixes. 18÷3 = 6 N/C. Choose B.

错误选项核对

- A　乘电量
- C　只看力
- D　误判符号

内容指纹 `dbc6b0869ede3f2847fb0c51da34b7406ba36082b87eebf4c128cae2cb9adaed`

### 第 1 组 · P-EM-001-V2 · 中等

电荷 4 C 从 9 V 处移到 2 V 处，电场力做功多少？

- A. -28 J
- B. 7 J
- C. 28 J
- D. 44 J

**C**　取起点电势减终点电势，乘以带符号的电量，4×(9-2) = 28 J。选 C。

A charge of 4 C travels from 9 V to 2 V. How much work does the field perform?

- A. -28 J
- B. 7 J
- C. 28 J
- D. 44 J

**C**　Multiply the potential drop by the signed charge. 4×(9-2) = 28 J. Choose C.

错误选项核对

- A　功的符号反了
- B　漏电量
- D　电势相加

内容指纹 `87574aa86d4f55ca6d0fb390011436855cafa1571a912995ff0d4cf9b41b3236`

### 第 1 组 · P-EM-001-V3 · 中等

电容为 6 μF 的电容器电压从 4 V 增到 9 V，极板电荷量增加多少？

- A. 24 μC
- B. 5 μC
- C. 54 μC
- D. 30 μC

**D**　电容固定时电荷量的变化与两端电压增量成正比，6×(9-4) = 30 μC。选 D。

A 6 μF capacitor goes from 4 V to 9 V. What extra charge appears on its positive plate?

- A. 24 μC
- B. 5 μC
- C. 54 μC
- D. 30 μC

**D**　Use capacitance times the voltage increment. 6×(9-4) = 30 μC. Choose D.

错误选项核对

- A　误算比例
- B　只看电压
- C　忽略变化

内容指纹 `58d57c9623ed5047c7e3f0ddc160250e8280fd7fba63bb3cfbf9fe62d11b2426`

### 第 2 组 · P-EM-001-V4 · 基础

一个带电量为 −5 nC 的粒子受 45 nN 静电力，求该点场强的大小。

- A. 45 N/C
- B. 9 N/C
- C. 225 N/C
- D. -9 N/C

**B**　负电荷的受力与电场反向，但计算大小仍取正的电量数值，45÷5 = 9 N/C。选 B。

A particle of charge −5 nC experiences 45 nN of electrostatic force. How strong is the field?

- A. 45 N/C
- B. 9 N/C
- C. 225 N/C
- D. -9 N/C

**B**　The negative sign reverses the force direction but not the magnitude ratio. 45÷5 = 9 N/C. Choose B.

错误选项核对

- A　只看力
- C　乘电量
- D　误判符号

内容指纹 `520516e8bec1a77f5834c1eccc2313908a1ce50fcb56ff552bb542f7e1c0d51f`

### 第 2 组 · P-EM-001-V5 · 中等

电量为 −2 C 的小球从电势 3 V 的位置移至 11 V，电场对它做多少功？

- A. -28 J
- B. 8 J
- C. 16 J
- D. -16 J

**C**　负电荷移往高电势处电势能减少，电场所做的功为正，(-2)×(3-11) = 16 J。选 C。

A bead carrying −2 C moves from a potential of 3 V to 11 V. Determine the work done on it by the electric field.

- A. -28 J
- B. 8 J
- C. 16 J
- D. -16 J

**C**　Moving a negative charge to higher potential lowers its energy and gives positive field work. (-2)×(3-11) = 16 J. Choose C.

错误选项核对

- A　电势相加
- B　漏电量
- D　功的符号反了

内容指纹 `ddd68bf02714d1a0937aefc902d470905f9177537a433685fbd9d74f0152104e`

### 第 2 组 · P-EM-001-V6 · 中等

保持 8 V 不变，平行板电容器板距加倍，原电容 5 μF，忽略边缘效应，改变后单板带电量大小为多少？

- A. 8 μC
- B. 80 μC
- C. 20 μC
- D. 40 μC

**C**　板距加倍使电容减半，保持电压时极板电荷量随之减半，5÷2×8 = 20 μC。选 C。

At a fixed 8 V the gap of a 5 μF parallel plate capacitor doubles. Neglect fringing. Find the new charge magnitude on one plate.

- A. 8 μC
- B. 80 μC
- C. 20 μC
- D. 40 μC

**C**　Twice the separation halves capacitance so the final charge falls proportionally at fixed voltage. 5÷2×8 = 20 μC. Choose C.

错误选项核对

- A　只看电压
- B　误算比例
- D　忽略变化

内容指纹 `a0683bc9740848192d5d61ae58d3b454b4bc45a28b1807a902f8a16a9a1d1807`

## 物理 · P-EM-002 直流电路

### 第 1 组 · P-EM-002-V1 · 基础

6 Ω 与 10 Ω 串联接在 24 V 电源上，求电流。

- A. 1.5 A
- B. 4 A
- C. 2.4 A
- D. 6.4 A

**A**　串联电阻相加后用端电压除以总电阻即可，24÷(6+10) = 1.5 A。选 A。

In a single loop, 24 V drives current through 6 Ω followed by 10 Ω. How many amperes flow?

- A. 1.5 A
- B. 4 A
- C. 2.4 A
- D. 6.4 A

**A**　Divide applied voltage by the sum of series resistances. 24÷(6+10) = 1.5 A. Choose A.

错误选项核对

- B　只计一支
- C　只计另一支
- D　混淆串并联

内容指纹 `9db2ae0d7d9c2c9ed40de67d952f332fdc974bcc3e60a9592fee263f70f92f41`

### 第 1 组 · P-EM-002-V2 · 中等

电阻 7 Ω 中恒定电流为 2 A，3 s 内焦耳热为多少？

- A. 28 J
- B. 84 J
- C. 42 J
- D. 14 J

**B**　根据焦耳定律，电流的平方乘电阻和通电时间，2×2×7×3 = 84 J。选 B。

A 7 Ω resistor carries 2 A steadily for 3 s. Calculate the heat released.

- A. 28 J
- B. 84 J
- C. 42 J
- D. 14 J

**B**　Heating depends quadratically on amperage and linearly on elapsed time and ohms. 2×2×7×3 = 84 J. Choose B.

错误选项核对

- A　漏时间
- C　漏平方
- D　少系数

内容指纹 `ea3b4119ebe2acd2d86c9f6cc55445d8a1e74b998f33cb9608cd4c27f8c11513`

### 第 1 组 · P-EM-002-V3 · 中等

电源电动势 12 V，内阻 1 Ω，接入 5 Ω 外电阻，路端电压为多少？

- A. 2 V
- B. 12 V
- C. 2.4 V
- D. 10 V

**D**　将内外阻值相加得到回路电阻，再用回路电流乘外阻，12÷(1+5)×5 = 10 V。选 D。

A 12 V cell loses voltage across its own 1 Ω when connected to a 5 Ω load. What would a voltmeter across the load show?

- A. 2 V
- B. 12 V
- C. 2.4 V
- D. 10 V

**D**　Multiply total circuit current by external resistance. 12÷(1+5)×5 = 10 V. Choose D.

错误选项核对

- A　取内压降
- B　取电动势
- C　用错电阻

内容指纹 `cf6dc14e0324556f7aa459ca8b42f0a0070a0dd101c910eb8206e164d8f6ccdc`

### 第 2 组 · P-EM-002-V4 · 基础

将 12 Ω 与 4 Ω 并联，端电压 15 V，求干路总电流。

- A. 1.25 A
- B. 0.9375 A
- C. 3.75 A
- D. 5 A

**D**　并联各支路电压相同，干路电流等于两个支路电流之和，15÷12+15÷4 = 5 A。选 D。

Parallel branches of 12 Ω and 4 Ω share 15 V. What current enters the junction?

- A. 1.25 A
- B. 0.9375 A
- C. 3.75 A
- D. 5 A

**D**　Add the branch currents calculated at their common voltage. 15÷12+15÷4 = 5 A. Choose D.

错误选项核对

- A　只计一支
- B　混淆串并联
- C　只计另一支

内容指纹 `04849cebfd04347eedf7493aee992453e77886b4a8aefe41a55993a1f1b7bc4c`

### 第 2 组 · P-EM-002-V5 · 中等

在纯电阻 8 Ω 两端加 12 V 恒压，经过 5 s 发热多少？

- A. 45 J
- B. 7.5 J
- C. 90 J
- D. 18 J

**C**　纯电阻的电功全部转为内能，功率可用电压平方除以阻值求出，12×12÷8×5 = 90 J。选 C。

A constant 12 V is applied across 8 Ω of pure resistance. Find thermal energy after 5 s.

- A. 45 J
- B. 7.5 J
- C. 90 J
- D. 18 J

**C**　All electrical energy becomes heat with power equal to squared voltage over resistance. 12×12÷8×5 = 90 J. Choose C.

错误选项核对

- A　少系数
- B　漏平方
- D　漏时间

内容指纹 `48d7e855c6d74377796dc0da65a366a8b60f5de5b58072b6bddeba80648a746a`

### 第 2 组 · P-EM-002-V6 · 中等

电池电动势 15 V，内阻 2 Ω，向 8 Ω 负载供电，求负载分得的电压。

- A. 3 V
- B. 1.5 V
- C. 15 V
- D. 12 V

**D**　电动势要扣除电池内部的压降，内部压降由总电流决定，15-15÷(2+8)×2 = 12 V。选 D。

A battery with emf 15 V and resistance 2 Ω inside powers an 8 Ω load. What voltage reaches the load?

- A. 3 V
- B. 1.5 V
- C. 15 V
- D. 12 V

**D**　Subtract the internal voltage loss from the emf. 15-15÷(2+8)×2 = 12 V. Choose D.

错误选项核对

- A　取内压降
- B　用错电阻
- C　取电动势

内容指纹 `d8085cd8e99ece9f1c8060b7963f5006c77651822270b323047846478bf86cd1`

## 物理 · P-EM-003 磁场

### 第 1 组 · P-EM-003-V1 · 基础

长 2 m 的直导线与 0.4 T 匀强磁场垂直，通以 5 A，安培力多大？

- A. 0 N
- B. 4 N
- C. 2 N
- D. 0.8 N

**B**　垂直时安培力为磁感应强度、电流与有效长度之积，0.4×5×2 = 4 N。选 B。

In a field of 0.4 T, a transverse conductor of length 2 m carries 5 A. How strongly is it pushed?

- A. 0 N
- B. 4 N
- C. 2 N
- D. 0.8 N

**B**　At right angles multiply flux density by current and wire length. 0.4×5×2 = 4 N. Choose B.

错误选项核对

- A　夹角错误
- C　漏长度
- D　漏电流

内容指纹 `98ab6b47985ac0112c22f919b7bd8022d82f760493fc655d0887d734f217b3b7`

### 第 1 组 · P-EM-003-V2 · 中等

电量 2 μC 的粒子以 30 m/s 垂直射入 0.5 T 匀强磁场，洛伦兹力多大？

- A. 30 μN
- B. 60 μN
- C. 15 μN
- D. 0 μN

**A**　速度全部垂直于磁场，磁力大小为电量与速率及磁感应强度之积，2×30×0.5 = 30 μN。选 A。

A 2 μC particle enters a uniform 0.5 T magnetic field perpendicularly at 30 m/s. How large is the Lorentz force?

- A. 30 μN
- B. 60 μN
- C. 15 μN
- D. 0 μN

**A**　The full speed contributes because motion is perpendicular. 2×30×0.5 = 30 μN. Choose A.

错误选项核对

- B　漏磁场
- C　漏电量
- D　用错速度

内容指纹 `461a421f126fddd31212a77ac0a7fa8bb83deec83426530c2c4a37b228861acf`

### 第 1 组 · P-EM-003-V3 · 中等

粒子在磁场中做半径 18 cm 的圆周运动。速率不变，磁感应强度变成 3 倍，半径多大？

- A. 6 cm
- B. 54 cm
- C. 18 cm
- D. 2 cm

**A**　磁力充当向心力，在动量和电荷不变时半径与场强成反比，18÷3 = 6 cm。选 A。

A particle circles with radius 18 cm. At unchanged speed the magnetic field is made 3 times as strong. Find the new radius.

- A. 6 cm
- B. 54 cm
- C. 18 cm
- D. 2 cm

**A**　For fixed momentum and charge stronger bending reduces radius inversely. 18÷3 = 6 cm. Choose A.

错误选项核对

- B　正反比颠倒
- C　忽略变化
- D　倍数平方

内容指纹 `34a646183f99b9a4ebd481c02b75cefacd4a4116ad2acd10c2d2f2800a4015e0`

### 第 2 组 · P-EM-003-V4 · 基础

0.6 T 磁场中，3 m 通电直导线与场方向成 30°，电流 4 A，求磁力大小。

- A. 7.2 N
- B. 3.6 N
- C. 1.2 N
- D. 0.9 N

**B**　有效长度取导线垂直于场的投影，即全长乘夹角正弦，0.6×4×3×0.5 = 3.6 N。选 B。

In a uniform 0.6 T field a straight 3 m conductor carrying 4 A makes 30° with the field. Calculate force magnitude.

- A. 7.2 N
- B. 3.6 N
- C. 1.2 N
- D. 0.9 N

**B**　Use the wire length projected perpendicular to the field via the sine factor. 0.6×4×3×0.5 = 3.6 N. Choose B.

错误选项核对

- A　夹角错误
- C　漏长度
- D　漏电流

内容指纹 `3a6509a2a299d4c939532e9ab04d2551affbb784c9cf1b5a1b81c703e71698b1`

### 第 2 组 · P-EM-003-V5 · 中等

某粒子带 4 μC，速度沿场分量 5 m/s，垂直分量 12 m/s，磁感应强度 0.25 T，求所受磁力。

- A. 3 μN
- B. 48 μN
- C. 5 μN
- D. 12 μN

**D**　平行速度不产生磁力，只把横向速度代入磁力大小公式，4×12×0.25 = 12 μN。选 D。

For a 4 μC particle the velocity components parallel and normal to a 0.25 T field are 5 m/s and 12 m/s. Determine the magnetic force magnitude.

- A. 3 μN
- B. 48 μN
- C. 5 μN
- D. 12 μN

**D**　Drop the parallel component and retain only transverse motion. 4×12×0.25 = 12 μN. Choose D.

错误选项核对

- A　漏电量
- B　漏磁场
- C　用错速度

内容指纹 `59863fb8920136c0514f81996e34c2830ace2968b7d91e3e46c7e0b56b69f86f`

### 第 2 组 · P-EM-003-V6 · 中等

两个带相同电量的粒子等速垂直进入同一匀强磁场，轻粒子轨道半径 7 cm，重粒子质量是其 4 倍，重粒子半径是多少？

- A. 7 cm
- B. 1.75 cm
- C. 28 cm
- D. 112 cm

**C**　速率、场强和电量均固定，此时轨道半径随粒子质量同比例变化，7×4 = 28 cm。选 C。

Equally charged particles enter the same uniform field at right angles with equal speeds. The lighter one circles at radius 7 cm. Find the radius for 4 times its mass.

- A. 7 cm
- B. 1.75 cm
- C. 28 cm
- D. 112 cm

**C**　At constant speed the momentum and hence curvature radius scale with mass. 7×4 = 28 cm. Choose C.

错误选项核对

- A　忽略变化
- B　正反比颠倒
- D　倍数平方

内容指纹 `b6dfbfb742391df28e9de5daac28e7d00130231bdeedb686e45cdb2def14cfd2`

## 物理 · P-EM-004 电磁感应

### 第 1 组 · P-EM-004-V1 · 基础

单匝线圈面积 0.3 m²，平面垂直于 0.8 T 磁场，磁通量大小为多少？

- A. 0.8 Wb
- B. 0.24 Wb
- C. 0.3 Wb
- D. 0 Wb

**B**　面法线平行于磁场，因此垂直投影面积就是线圈面积，0.3×0.8 = 0.24 Wb。选 B。

A uniform 0.8 T points along the normal of a single loop enclosing 0.3 m². How much flux crosses the opening?

- A. 0.8 Wb
- B. 0.24 Wb
- C. 0.3 Wb
- D. 0 Wb

**B**　The entire area faces the field so use its product with flux density. 0.3×0.8 = 0.24 Wb. Choose B.

错误选项核对

- A　漏面积
- C　漏场强
- D　误用角度

内容指纹 `049786eefdc68c3c626011a0fc356495577a68b4dbb5ea59ea6963415be341f0`

### 第 1 组 · P-EM-004-V2 · 中等

40 匝线圈每匝磁通量在 0.2 s 内由 0.03 Wb 降至 0.01 Wb，求平均感应电动势大小。

- A. 4 V
- B. 0.1 V
- C. 0.8 V
- D. 6 V

**A**　法拉第定律要求先求每匝磁通量的改变量，再乘匝数除以时间，40×(0.03-0.01)÷0.2 = 4 V。选 A。

Flux per turn of a 40 turn coil drops from 0.03 Wb to 0.01 Wb in 0.2 s. Find the magnitude of the average induced emf.

- A. 4 V
- B. 0.1 V
- C. 0.8 V
- D. 6 V

**A**　Scale the flux decrease per second by the number of turns. 40×(0.03-0.01)÷0.2 = 4 V. Choose A.

错误选项核对

- B　漏匝数
- C　混淆磁通变化和电动势
- D　忽略末态

内容指纹 `65ce31ed7ace109761135fc08b031ff913a1c5b65e250d3476bcba81c25e3b29`

### 第 1 组 · P-EM-004-V3 · 中等

长 0.5 m 的导体棒以 6 m/s 切割 0.4 T 磁场，三方向两两垂直，闭合回路总电阻 3 Ω，电流多大？

- A. 3.6 A
- B. 0.4 A
- C. 1.2 A
- D. 0.8 A

**B**　动生电动势由磁场、棒长与速度相乘得到，再除以总电阻，0.4×0.5×6÷3 = 0.4 A。选 B。

A 0.5 m rod moves at 6 m/s through a 0.4 T field. All three directions are mutually perpendicular. Find the current for total loop resistance 3 Ω.

- A. 3.6 A
- B. 0.4 A
- C. 1.2 A
- D. 0.8 A

**B**　Divide the motional emf by total loop resistance. 0.4×0.5×6÷3 = 0.4 A. Choose B.

错误选项核对

- A　电阻放分子
- C　只求电动势
- D　漏棒长

内容指纹 `4ee81334c1470d25e62e7208ffbf4a6041d0469bd8f5afdced640579d2ce1168`

### 第 2 组 · P-EM-004-V4 · 基础

均匀磁场 0.6 T 与线框法线成 60°，框面积 0.5 m²，穿过线框的磁通量大小是多少？

- A. 0.6 Wb
- B. 0.3 Wb
- C. 0.5 Wb
- D. 0.15 Wb

**D**　将磁感应强度沿面法线分解，只有法向分量穿过线框，0.6×0.5×0.5 = 0.15 Wb。选 D。

The normal of a 0.5 m² frame forms 60° with a uniform 0.6 T field. Calculate the absolute flux through it.

- A. 0.6 Wb
- B. 0.3 Wb
- C. 0.5 Wb
- D. 0.15 Wb

**D**　Project the field onto the surface normal with the cosine of the given angle. 0.6×0.5×0.5 = 0.15 Wb. Choose D.

错误选项核对

- A　漏面积
- B　误用角度
- C　漏场强

内容指纹 `0b91813b9f5c402b26edb712699c7c550f38ec2810aafce24825739ace346af5`

### 第 2 组 · P-EM-004-V5 · 中等

25 匝线圈翻面历时 0.5 s，每匝磁通量由 0.06 Wb 变为 −0.06 Wb，平均感应电动势大小多少？

- A. 0.24 V
- B. 6 V
- C. 0.12 V
- D. 3 V

**B**　翻面使磁通量变号，变化的绝对值等于初始大小的两倍，再算磁通链变化率，25×(0.06+0.06)÷0.5 = 6 V。选 B。

A coil of 25 turns flips in 0.5 s, changing flux per turn from 0.06 Wb to −0.06 Wb. Determine mean emf magnitude.

- A. 0.24 V
- B. 6 V
- C. 0.12 V
- D. 3 V

**B**　Reversal doubles the flux change before evaluating the linkage rate. 25×(0.06+0.06)÷0.5 = 6 V. Choose B.

错误选项核对

- A　漏匝数
- C　混淆磁通变化和电动势
- D　忽略末态

内容指纹 `00054c39f2ce317835a3c0fcb503552a3e4015c334a5cb8334a0b074fc407aea`

### 第 2 组 · P-EM-004-V6 · 中等

导轨宽 2 m，垂直轨道的导体棒沿轨道以 5 m/s 滑动，轨道平面法向磁场 0.3 T，回路总电阻 6 Ω，求感应电流。

- A. 18 A
- B. 0.25 A
- C. 3 A
- D. 0.5 A

**D**　棒每秒扫过的面积乘垂直磁场给出磁通变化率，按闭合回路欧姆定律换算电流，2×5×0.3÷6 = 0.5 A。选 D。

Rails 2 m apart are bridged at right angles by a bar sliding at 5 m/s in a 0.3 T field normal to the plane. The circuit has 6 Ω total resistance. Find current.

- A. 18 A
- B. 0.25 A
- C. 3 A
- D. 0.5 A

**D**　The area swept each second gives a flux rate which drives current through the circuit. 2×5×0.3÷6 = 0.5 A. Choose D.

错误选项核对

- A　电阻放分子
- B　漏棒长
- C　只求电动势

内容指纹 `21b5226273a536b9379c461e10348cb0032fc1253545058b69b4b414623e9390`

## 物理 · P-THERM-001 分子动理论

### 第 1 组 · P-THERM-001-V1 · 基础

密闭容器中气体达到热平衡后，单个分子怎样运动？

- A. 只向上运动
- B. 仍做无规则运动
- C. 停在原处
- D. 跟所有分子同速

**B**　热平衡消除宏观温差，微观粒子的热运动仍然存在。选 B。

What does an individual gas molecule do after thermal equilibrium in a closed vessel?

- A. Only rises
- B. Moves randomly
- C. Stays still
- D. Matches every other speed

**B**　Equilibrium removes temperature gradients while microscopic motion continues. Choose B.

错误选项核对

- A　混淆浮力
- C　平衡等于静止
- D　平均等于个体

内容指纹 `3338da466c605443da38ae978ec5b03de46f0112aa4f2ab247ce1917f0d47319`

### 第 1 组 · P-THERM-001-V2 · 中等

密闭刚性罐内的理想气体升温后压强变大，微观原因是什么？

- A. 分子个数增加
- B. 单位面积每秒所受冲量增大
- C. 器壁变小
- D. 分子质量增加

**B**　升温使分子平均动能增大，器壁单位面积上的动量传递率随之增大。选 B。

Why does heating ideal gas in a sealed rigid tank raise pressure?

- A. More molecules
- B. More impulse per area per second
- C. Smaller walls
- D. Heavier molecules

**B**　Faster impacts increase the impulse delivered per second per unit area. Choose B.

错误选项核对

- A　违反密闭
- C　忽略刚性
- D　质量随温度变

内容指纹 `da7158e32925e4995f442c6dba4af26bce7e0e1771a6562c9d8b86b94abc957d`

### 第 1 组 · P-THERM-001-V3 · 中等

同温度下氦气和氖气的每个分子平均平动动能有何关系？

- A. 只取决于体积
- B. 氦较大
- C. 氖较大
- D. 相同

**D**　平动动能的平均值由热力学温度确定，质量差异影响速率分布。选 D。

Compare mean translational kinetic energy per particle for helium and neon at equal temperature.

- A. Determined solely by volume
- B. Greater for helium
- C. Greater for neon
- D. Equal

**D**　The shared temperature sets the same average for both kinds of atoms. Choose D.

错误选项核对

- A　体积决定动能
- B　较快必较大
- C　较重必较大

内容指纹 `46b929f5f48af344718d514489579e942c9b95cd5bcb5bcfd9cb6ae3a0872f26`

### 第 2 组 · P-THERM-001-V4 · 基础

水中悬浮微粒不断无规则变向，布朗运动反映什么？

- A. 水分子全部同向
- B. 水分子的无规则撞击
- C. 重力方向交替
- D. 微粒有生命

**B**　微粒各侧受到的瞬时撞击并不平衡，因而轨迹不断改变。选 B。

What does the erratic path of a suspended speck reveal about water?

- A. All molecules move together
- B. Irregular molecular impacts
- C. Gravity reverses
- D. The speck is alive

**B**　Fluctuations in collisions on different sides deflect the suspended particle. Choose B.

错误选项核对

- A　当作定向水流
- C　误判重力
- D　误认自主运动

内容指纹 `8c26568d731a9e28de4e409014ef40255a042071d7ac6e1d17ae5d45ef2590ac`

### 第 2 组 · P-THERM-001-V5 · 中等

理想气体等温压缩到较小体积，哪项微观量增大？

- A. 分子平均动能
- B. 单个分子的质量
- C. 分子数密度
- D. 分子总数

**C**　温度不变使平均动能保持不变，同数目的分子占据更小体积使数密度上升。选 C。

Isothermal compression of a fixed ideal gas increases which microscopic quantity?

- A. Mean kinetic energy
- B. Mass per molecule
- C. Number density
- D. Total particle count

**C**　The same population occupies less space at unchanged mean kinetic energy. Choose C.

错误选项核对

- A　忽略等温
- B　压缩改变质量
- D　误认增添分子

内容指纹 `3883c224c7efccf95472ed2c66d43e21153c27bb64975163c7f2cd5554fc90da`

### 第 2 组 · P-THERM-001-V6 · 中等

两罐同种单原子理想气体温度相同，甲的分子数是乙的两倍，甲的内能是乙的几倍？

- A. 0.5
- B. 1
- C. 8
- D. 2

**D**　各粒子平均能量相同，总内能还要乘以分子数，所以分子数加倍时总量加倍。选 D。

Two tanks hold one monatomic ideal species at a common temperature. With twice the number of atoms in A as in B, what is the ratio of stored thermal energies A to B?

- A. 0.5
- B. 1
- C. 8
- D. 2

**D**　Sum equal per-particle energies over twice the population to obtain twice the total. Choose D.

错误选项核对

- A　比例反向
- B　均值当总量
- C　倍数立方

内容指纹 `6df854a7dc6281c89c9f8014a73478c973e82f7d9cdf823f286f65cac71ad9b9`

## 物理 · P-THERM-002 理想气体状态方程

### 第 1 组 · P-THERM-002-V1 · 基础

一定量理想气体在恒压下从 250 K 升至 350 K，原体积 5 L，末体积多少？

- A. 5 L
- B. 3.57 L
- C. 2 L
- D. 7 L

**D**　等压条件下体积与绝对温度同比变化，末温较高体积变大，5×350÷250 = 7 L。选 D。

A fixed ideal gas initially fills 5 L at 250 K. At constant pressure what volume does it occupy at 350 K?

- A. 5 L
- B. 3.57 L
- C. 2 L
- D. 7 L

**D**　At unchanged pressure each kelvin accounts for equal volume. 5×350÷250 = 7 L. Choose D.

错误选项核对

- A　体积不变
- B　比例反向
- C　取差

内容指纹 `04a2e13ce3cba65cfa99e065105aaeb2bd51b1640845986f2d9d32b080188948`

### 第 1 组 · P-THERM-002-V2 · 中等

密闭理想气体初压 90 kPa，初温 300 K，体积压至一半时温度为 360 K，求末压。

- A. 108 kPa
- B. 216 kPa
- C. 150 kPa
- D. 180 kPa

**B**　定量气体的压强与绝对温度成正比，与体积成反比，两个倍率相乘，90×2×360÷300 = 216 kPa。选 B。

A sealed ideal gas starts at 90 kPa and 300 K. Volume halves as temperature reaches 360 K. Find final pressure.

- A. 108 kPa
- B. 216 kPa
- C. 150 kPa
- D. 180 kPa

**B**　Combine direct temperature and inverse volume factors. 90×2×360÷300 = 216 kPa. Choose B.

错误选项核对

- A　忽略体积
- C　温度倍率颠倒
- D　忽略温度

内容指纹 `3b2d352209b9260800df6ce91e8cebd1ddbfb1e878ac366940bfaa7ffdbf2c56`

### 第 1 组 · P-THERM-002-V3 · 中等

相同温度下密闭气体由 12 L 压到 8 L，初压 80 kPa，求末压（单位 kPa）。

- A. 120
- B. 80
- C. 53.33
- D. 40

**A**　等温下气量不变，压强和体积乘积固定，压缩后压强上升，80×12÷8 = 120。选 A。

At fixed temperature a sealed gas is compressed from 12 L to 8 L starting at 80 kPa. Give final pressure in kPa assuming ideal behavior.

- A. 120
- B. 80
- C. 53.33
- D. 40

**A**　Use the conserved product to find pressure in kPa after compression. 80×12÷8 = 120. Choose A.

错误选项核对

- B　认为不变
- C　正比误用
- D　取增量

内容指纹 `a6c375f77864b427f8817d0a158fa44fe97e065f47fb8720a5b2e2c2a4ddbd9b`

### 第 2 组 · P-THERM-002-V4 · 基础

恒压气囊内气体不泄漏，温度从 400 K 降至 300 K 后体积为 9 L，求原体积。

- A. 12 L
- B. 9 L
- C. 3 L
- D. 6.75 L

**A**　用冷却后的体积除以末温，乘回初温即可还原起始体积，9×400÷300 = 12 L。选 A。

A sealed flexible bag cools at steady pressure from 400 K to 300 K and ends at 9 L. What was the original ideal gas volume?

- A. 12 L
- B. 9 L
- C. 3 L
- D. 6.75 L

**A**　Reconstruct the warmer state from volume per kelvin at the end. 9×400÷300 = 12 L. Choose A.

错误选项核对

- B　体积不变
- C　取差
- D　比例反向

内容指纹 `762c26857819ba226249adaa0481be7278a50678169c87ef15d26f51760fa494`

### 第 2 组 · P-THERM-002-V5 · 中等

气体初压 120 kPa，体积 2 L，温度 320 K，膨胀至 5 L 时温度 400 K，气量不变，求压强。

- A. 48 kPa
- B. 38.4 kPa
- C. 60 kPa
- D. 150 kPa

**C**　初态压强体积之积除以绝对温度保持不变，代入末态体积与温度，120×2÷5×400÷320 = 60 kPa。选 C。

A fixed gas at 120 kPa occupies 2 L at 320 K. After expansion to 5 L it reaches 400 K. Determine its new pressure under ideal conditions.

- A. 48 kPa
- B. 38.4 kPa
- C. 60 kPa
- D. 150 kPa

**C**　Conserve the pressure volume product per kelvin across both states. 120×2÷5×400÷320 = 60 kPa. Choose C.

错误选项核对

- A　忽略温度
- B　温度倍率颠倒
- D　忽略体积

内容指纹 `2979ddc5c6dc55a8c13342b749bd50acb1278be3ec5b8856244adc4c9b72e136`

### 第 2 组 · P-THERM-002-V6 · 中等

等温膨胀时活塞内理想气体压强从 210 kPa 降到 70 kPa，原体积 4 L，末体积是多少升？

- A. 4
- B. 1.33
- C. 8
- D. 12

**D**　体积膨胀倍数为初压与末压之比，乘初始升数求末体积，4×210÷70 = 12。选 D。

During isothermal expansion the pressure of a fixed ideal gas falls from 210 kPa to 70 kPa. Starting at 4 L, how many liters result?

- A. 4
- B. 1.33
- C. 8
- D. 12

**D**　Multiply initial liters by the factor of pressure decrease. 4×210÷70 = 12. Choose D.

错误选项核对

- A　认为不变
- B　正比误用
- C　取增量

内容指纹 `a074da1798cb498b5731cd5b835e0f5ca47e61d84991cb5e428163000979bf1b`

## 物理 · P-THERM-003 热力学第一定律

### 第 1 组 · P-THERM-003-V1 · 基础

密闭气缸接受 170 J 热量，推动活塞输出 65 J 功，缸中气体的内能增量是多少？

- A. 235 J
- B. -105 J
- C. 105 J
- D. 170 J

**C**　吸收的热量扣除输出的机械功，剩余部分储为内能，170-65 = 105 J。选 C。

A cylinder receives 170 J as heat. Its gas delivers 65 J to a piston. How much energy stays in the gas?

- A. 235 J
- B. -105 J
- C. 105 J
- D. 170 J

**C**　Remove the work delivered from the heat input. 170-65 = 105 J. Choose C.

错误选项核对

- A　把两项相加
- B　符号相反
- D　漏输出

内容指纹 `b49e14f13c8f7bb71ec678bb2f9fcc3a836c0071fc009fffb17bf5eb3b407826`

### 第 1 组 · P-THERM-003-V2 · 中等

工作物质经过完整循环吸热 540 J、放热 410 J，对外做净功多少？

- A. 950 J
- B. -130 J
- C. 130 J
- D. 540 J

**C**　完整循环前后内能相同，净吸热全部对应净输出功，540-410 = 130 J。选 C。

A working substance takes in 540 J and rejects 410 J per cycle. Find net work delivered.

- A. 950 J
- B. -130 J
- C. 130 J
- D. 540 J

**C**　Over a complete cycle net heat equals work output. 540-410 = 130 J. Choose C.

错误选项核对

- A　加总能量
- B　正负反向
- D　忽视另一项

内容指纹 `0d8b99e33e832d42a8d592b17e752b26258567d1192b4a130f6d0a444294bc76`

### 第 1 组 · P-THERM-003-V3 · 中等

第一阶段气体绝热膨胀做功 60 J，第二阶段定容吸热 85 J，只有体积功，总内能变化多少？

- A. 85 J
- B. 145 J
- C. 25 J
- D. -60 J

**C**　绝热膨胀的功来自内能，随后定容无体积功，热量全部计入内能，85-60 = 25 J。选 C。

Gas expands adiabatically doing 60 J then absorbs 85 J at fixed volume. With only volume work find total internal energy change.

- A. 85 J
- B. 145 J
- C. 25 J
- D. -60 J

**C**　Expansion depletes stored energy before heat restores it at fixed volume. 85-60 = 25 J. Choose C.

错误选项核对

- A　遗漏首段
- B　输出当输入
- D　忽略做功

内容指纹 `c53b322578455097c7ab35e2d5f08327d10fd2b70bb0302b533ecc9d2ad65503`

### 第 2 组 · P-THERM-003-V4 · 基础

外界对气体做功 125 J，同时气体放热 45 J，求内能增量。

- A. 125 J
- B. 80 J
- C. -80 J
- D. 170 J

**B**　输入的功为正，向外放出的热量为负，相加得到净能量变化，125-45 = 80 J。选 B。

Compression adds 125 J mechanically while 45 J escapes as heat. Calculate the net rise in energy stored in the gas.

- A. 125 J
- B. 80 J
- C. -80 J
- D. 170 J

**B**　Count compression as positive input and heat loss as negative. 125-45 = 80 J. Choose B.

错误选项核对

- A　漏输出
- C　符号相反
- D　把两项相加

内容指纹 `aa03bd8626d914785a2bd8a6ae0e3631a4195c8aca8afcc50a24e216f8383bc0`

### 第 2 组 · P-THERM-003-V5 · 中等

系统回到初态时一共对外做功 95 J，期间吸热 300 J，向外放出了多少热量？

- A. 205 J
- B. 395 J
- C. -205 J
- D. 300 J

**A**　回到初态没有内能积累，输入热量分配给输出功与排热，300-95 = 205 J。选 A。

A system returns to its initial state after doing 95 J of net work and receiving 300 J of heat. How much heat left it?

- A. 205 J
- B. 395 J
- C. -205 J
- D. 300 J

**A**　With no stored energy change subtract useful work to find rejected heat. 300-95 = 205 J. Choose A.

错误选项核对

- B　加总能量
- C　正负反向
- D　忽视另一项

内容指纹 `a9ff4ef97375deddbff02e350ebdbbd5b004ab09b926f215d8b7ad3f797e4042`

### 第 2 组 · P-THERM-003-V6 · 中等

先绝热压缩，外力做功 140 J，再吸热 50 J 并对外做功 75 J，求全程内能变化。

- A. 190 J
- B. 265 J
- C. -25 J
- D. 115 J

**D**　先把压缩阶段的输入功计入系统，再加后续净吸热减去系统输出功，140+50-75 = 115 J。选 D。

Adiabatic compression supplies 140 J of work. Gas then receives 50 J as heat and delivers 75 J as work. Find the overall internal energy change.

- A. 190 J
- B. 265 J
- C. -25 J
- D. 115 J

**D**　Start with work received then include the later heat and work with opposite signs. 140+50-75 = 115 J. Choose D.

错误选项核对

- A　忽略做功
- B　输出当输入
- C　遗漏首段

内容指纹 `4b84f22209dad9e77680ebc72992dbc167dda4b7d80cc08155774275d3437e67`

## 物理 · P-OPT-001 几何光学

### 第 1 组 · P-OPT-001-V1 · 基础

一束光与平面镜镜面成 32°，反射角为多少度？

- A. 32
- B. 116
- C. 26
- D. 58

**D**　入射角相对于法线测量，取与镜面夹角的余角，再用反射定律，90-32 = 58。选 D。

Light strikes a plane mirror at 32° to its surface. Give the reflection angle in degrees.

- A. 32
- B. 116
- C. 26
- D. 58

**D**　Take the complement to measure from the normal and apply reflection. 90-32 = 58. Choose D.

错误选项核对

- A　原角照抄
- B　两倍角
- C　余角混淆

内容指纹 `f669e677f7cd64fb54c21f86cd6ca578120fe873bd443d21247bf898be4858f1`

### 第 1 组 · P-OPT-001-V2 · 中等

光从空气射入玻璃，入射角正弦 0.75，折射角正弦 0.5，空气折射率取 1，求玻璃折射率。

- A. 1
- B. 0.667
- C. 0.375
- D. 1.5

**D**　界面两边折射率与相应角正弦的乘积相等，用入射一侧的乘积除以折射角正弦，1×0.75÷0.5 = 1.5。选 D。

At an air to glass boundary the ray angles have sines 0.75 before and 0.5 after crossing. Use 1 for air and determine the index inside.

- A. 1
- B. 0.667
- C. 0.375
- D. 1.5

**D**　Match the products of index and sine across the interface. 1×0.75÷0.5 = 1.5. Choose D.

错误选项核对

- A　忽略折射
- B　比值反向
- C　运算符用错

内容指纹 `eb287809667ed6982384bf8bb4496087453cffb23a5a792a7775582c744fbe9d`

### 第 1 组 · P-OPT-001-V3 · 中等

一个人距平面镜 4 m，向镜面走近 1.5 m，人与像相距多少？

- A. 6.5 m
- B. 5 m
- C. 2.5 m
- D. 11 m

**B**　像到镜面与人到镜面的距离相同，将剩余距离加倍，(4-1.5)×2 = 5 m。选 B。

A person stands 4 m from a plane mirror and moves 1.5 m toward it. Find the final separation from the image.

- A. 6.5 m
- B. 5 m
- C. 2.5 m
- D. 11 m

**B**　Double the remaining distance from person to mirror. (4-1.5)×2 = 5 m. Choose B.

错误选项核对

- A　只改一边
- C　只计物距
- D　方向相反

内容指纹 `124d233161d063c2f907d09ebeac2a3883835d94c909b7011ffe2392e966957e`

### 第 2 组 · P-OPT-001-V4 · 基础

入射光线与反射光线在镜前所夹角为 74°，入射角为多少度？

- A. 74
- B. 16
- C. 148
- D. 37

**D**　法线平分镜前两光线形成的夹角，所以入射角是该夹角的一半，74÷2 = 37。选 D。

An incident ray and its reflection enclose 74° in front of a mirror. Find incidence in degrees.

- A. 74
- B. 16
- C. 148
- D. 37

**D**　The surface normal bisects the opening between the two rays. 74÷2 = 37. Choose D.

错误选项核对

- A　原角照抄
- B　余角混淆
- C　两倍角

内容指纹 `b622d87789f0d8327b05c4db92c82144bf3b7efe2b6ff6d5930f8f23f72cade1`

### 第 2 组 · P-OPT-001-V5 · 中等

一束光由折射率 1.4 的介质进入空气，入射角正弦 0.3，空气折射率为 1，折射角正弦是多少？

- A. 0.214
- B. 0.7
- C. 0.3
- D. 0.42

**D**　由光密到光疏时折射角变大，按折射定律把入射角正弦乘以两介质折射率之比，1.4×0.3÷1 = 0.42。选 D。

A beam leaves a medium of index 1.4 for air of index 1. If the incident sine is 0.3, what is the refracted sine?

- A. 0.214
- B. 0.7
- C. 0.3
- D. 0.42

**D**　The ray bends away from the normal so scale the incident sine upward. 1.4×0.3÷1 = 0.42. Choose D.

错误选项核对

- A　比值反向
- B　运算符用错
- C　忽略折射

内容指纹 `075407ca3df93b844831895807a3203924ffe29b8e9c289615045e784885c682`

### 第 2 组 · P-OPT-001-V6 · 中等

物体固定，平面镜最初距物体 6 m，再沿法线远离物体 2 m，此后物与像的距离多大？

- A. 8 m
- B. 14 m
- C. 4 m
- D. 16 m

**D**　物像连线被镜面垂直平分，镜子远离后新物距加上相同的像距，(6+2)×2 = 16 m。选 D。

A plane mirror starts 6 m from a fixed object and recedes 2 m along its normal. How far apart are object and image now?

- A. 8 m
- B. 14 m
- C. 4 m
- D. 16 m

**D**　Add equal object and image distances about the displaced reflecting plane. (6+2)×2 = 16 m. Choose D.

错误选项核对

- A　只计物距
- B　只改一边
- C　方向相反

内容指纹 `6ab854b00f625383af6e902c889e281257ed063c91a9a8bbd015f7fe1e297f9c`

## 物理 · P-OPT-002 物理光学

### 第 1 组 · P-OPT-002-V1 · 基础

双缝实验中条纹间距 3 mm，保持光源与缝距不变，将屏距变为原来的 2 倍，间距为多少？

- A. 12 mm
- B. 1.5 mm
- C. 3 mm
- D. 6 mm

**D**　在双缝小角度近似下，明纹间距随屏到缝的距离同比例增加，3×2 = 6 mm。选 D。

A two-slit pattern repeats every 3 mm. Move the screen to 2 times its former distance with no other changes. How far apart are adjacent bright lines now?

- A. 12 mm
- B. 1.5 mm
- C. 3 mm
- D. 6 mm

**D**　Fringe intervals grow directly with screen distance for small angles. 3×2 = 6 mm. Choose D.

错误选项核对

- A　误用平方
- B　比例颠倒
- C　间距不变

内容指纹 `a49a74d1535f28b98c4f2214bd9f58ae85a9e1cd48511026a6761bf47f82547b`

### 第 1 组 · P-OPT-002-V2 · 中等

同一束单色光通过单缝，屏距固定，缝变窄后中央亮带如何变化？

- A. 变宽
- B. 变成直线而无宽度
- C. 变窄
- D. 宽度不变

**A**　单缝越窄衍射越显著，中央两侧第一暗纹向外移动。选 A。

At fixed screen distance what happens to the central bright band when a single slit is narrowed for monochromatic light?

- A. Widens
- B. Becomes a line of zero width
- C. Narrows
- D. Width is unchanged

**A**　A smaller aperture increases diffraction and pushes the first minima outward. Choose A.

错误选项核对

- B　认为无扩散
- C　几何投影思维
- D　忽略缝宽

内容指纹 `a5e6df1ca9e267796a3451cd225d5ad71eb34f6afa15d1ea9d26700f6421c557`

### 第 1 组 · P-OPT-002-V3 · 中等

自然光穿过理想起偏器后，再经透光轴与其垂直的理想检偏器，透射光怎样？

- A. 无光
- B. 原强度的一半
- C. 强度加倍
- D. 全部通过

**A**　起偏后电场沿第一片的透光轴，在第二片透光轴上的分量为零。选 A。

A natural beam first passes an ideal polarizer. What passes a second ideal sheet set at right angles to the first transmission axis?

- A. No light
- B. Half the initial intensity
- C. Double the intensity
- D. All the light

**A**　The selected electric field has no projection on the crossed analyzer. Choose A.

错误选项核对

- B　只算首片
- C　误认为放大
- D　忽略方向

内容指纹 `ecd56a536352a166cbfe3d4d79806287a8808614ed2a9e1a36f400ecc7081341`

### 第 2 组 · P-OPT-002-V4 · 基础

同种光照射双缝，屏位置固定。原条纹间距 8 mm，缝距增至原来的 4 倍，新条纹间距多少？

- A. 32 mm
- B. 0.5 mm
- C. 8 mm
- D. 2 mm

**D**　相邻亮纹所需的光程差增量相同，缝距变大使对应的角度间隔变小，间距与缝距成反比，8÷4 = 2 mm。选 D。

Monochromatic fringes initially lie 8 mm apart. At fixed screen distance increase slit separation by a factor of 4. What spacing results?

- A. 32 mm
- B. 0.5 mm
- C. 8 mm
- D. 2 mm

**D**　A wider slit baseline reduces angular spacing in inverse proportion. 8÷4 = 2 mm. Choose D.

错误选项核对

- A　比例颠倒
- B　误用平方
- C　间距不变

内容指纹 `27d29f894a44327335b0816be0c95e867e729a53eed63df3d6cf5bac86ae1041`

### 第 2 组 · P-OPT-002-V5 · 中等

同一狭缝和屏，红光与紫光分别正入射，哪种光的中央衍射亮带更宽？

- A. 都无衍射
- B. 紫光
- C. 一样宽
- D. 红光

**D**　红光波长比紫光长，相同狭缝下较长波长对应更大的衍射角。选 D。

For normal incidence on one narrow slit with a fixed screen, compare central diffraction widths for red and violet.

- A. Neither diffracts
- B. Violet is wider
- C. They are equal
- D. Red is wider

**D**　Red has a longer wavelength so its central maximum spans a larger angle. Choose D.

错误选项核对

- A　认为只有机械波衍射
- B　波长顺序相反
- C　忽略颜色

内容指纹 `3c007d01cb4b117a0b9ba6fce60b1624c3b02f7d8c2ad2dfabdacb32d905b065`

### 第 2 组 · P-OPT-002-V6 · 中等

线偏振光照射可旋转的理想偏振片。何时透过的光最强？

- A. 透光轴垂直电场
- B. 任何方位相同
- C. 透光轴平行电场
- D. 夹角为半个直角

**C**　电场沿透光轴方向的投影在两者平行时最大，透射强度随投影平方变化。选 C。

When does a rotatable ideal polarizer transmit the most light from a linearly polarized beam?

- A. Axis perpendicular to the electric field
- B. All orientations are equal
- C. Axis parallel to the electric field
- D. Half a right angle apart

**C**　Alignment passes the full oscillating field and maximizes transmitted intensity. Choose C.

错误选项核对

- A　混淆消光
- B　当作自然光
- D　误取中间角

内容指纹 `70e258474447c74db006c9f8b9e4a2cac511e3c7035608a8f7647c9a3c51a10f`

## 物理 · P-MODERN-001 光电效应

### 第 1 组 · P-MODERN-001-V1 · 基础

光子能量 5.2 eV，金属逸出功 2.1 eV，光电子最大初动能多少？

- A. 3.1 eV
- B. 2.1 eV
- C. 7.3 eV
- D. 5.2 eV

**A**　单个光子先支付逸出功，剩余能量是电子可获得的最大动能，5.2-2.1 = 3.1 eV。选 A。

Each incoming quantum brings 5.2 eV to a metal. Escape costs 2.1 eV. How much kinetic energy can the fastest electron retain?

- A. 3.1 eV
- B. 2.1 eV
- C. 7.3 eV
- D. 5.2 eV

**A**　Take the work function away from the energy of one photon. 5.2-2.1 = 3.1 eV. Choose A.

错误选项核对

- B　只取已知差项
- C　相加
- D　忽略损耗

内容指纹 `18c29630a2caaba8bc7d536cf8a06edf2cab138c7e10cc0a3fed4726acb2c315`

### 第 1 组 · P-MODERN-001-V2 · 中等

某光子的能量为 2.5 eV，把光频率增至 3 倍后照射逸出功为 4 eV 的金属，最大初动能多少？

- A. 1.5 eV
- B. 3.5 eV
- C. 7.5 eV
- D. 11.5 eV

**B**　光子能量与频率成正比，先把原光子能量放大再扣除逸出功，2.5×3-4 = 3.5 eV。选 B。

A photon initially has 2.5 eV. Triple the frequency by a factor of 3 and illuminate metal of work function 4 eV. Find maximum kinetic energy.

- A. 1.5 eV
- B. 3.5 eV
- C. 7.5 eV
- D. 11.5 eV

**B**　Scale photon energy directly with frequency before paying the escape cost. 2.5×3-4 = 3.5 eV. Choose B.

错误选项核对

- A　漏频率变化
- C　只算光子能量
- D　把功加上

内容指纹 `5a3769ebd7db94cd33b082c10d5cbd5163ac155b9e672f35c195746911329677`

### 第 1 组 · P-MODERN-001-V3 · 中等

金属逸出功 1.7 eV，遏止电压大小 2.4 V，求入射光子能量。

- A. 4.1 eV
- B. 1.7 eV
- C. 2.4 eV
- D. 0.7 eV

**A**　遏止电压的伏特数等于最大初动能的电子伏特数，加上逸出功得到光子能量，1.7+2.4 = 4.1 eV。选 A。

A metal of work function 1.7 eV has stopping potential magnitude 2.4 V. Determine photon energy.

- A. 4.1 eV
- B. 1.7 eV
- C. 2.4 eV
- D. 0.7 eV

**A**　Add the stopping energy in electron volts to the work function. 1.7+2.4 = 4.1 eV. Choose A.

错误选项核对

- B　混用条件
- C　漏逸出功或动能
- D　符号错误

内容指纹 `93f187a2e4b6f321f1795e40f1fa87fd075c325b3f21388a231faf31e532117f`

### 第 2 组 · P-MODERN-001-V4 · 基础

某光源发出的光子能量为 6.4 eV，测得最大初动能 1.8 eV，求金属的逸出功。

- A. 4.6 eV
- B. 8.2 eV
- C. 6.4 eV
- D. 1.8 eV

**A**　从入射能量扣掉最快光电子所带动能，差额即克服表面束缚所需的最小能量，6.4-1.8 = 4.6 eV。选 A。

With incident quanta of 6.4 eV the fastest emitted electrons carry away 1.8 eV each. How much energy is needed to escape this metal?

- A. 4.6 eV
- B. 8.2 eV
- C. 6.4 eV
- D. 1.8 eV

**A**　The binding cost is the incident quantum minus the fastest electron energy. 6.4-1.8 = 4.6 eV. Choose A.

错误选项核对

- B　相加
- C　忽略损耗
- D　只取已知差项

内容指纹 `02902db5c7161106074e9c7e354b2a427aaa49cc9483c655460cd352b0c9dc0a`

### 第 2 组 · P-MODERN-001-V5 · 中等

波长加倍前光子能量为 9 eV，新光照射逸出功为 2 eV 的表面，光电子的最大动能是多少？

- A. 6.5 eV
- B. 7 eV
- C. 4.5 eV
- D. 2.5 eV

**D**　波长加倍使频率减半，单光子能量也减半，剩余能量转为电子动能，9÷2-2 = 2.5 eV。选 D。

Before wavelength doubling each photon carried 9 eV. For the new light and a surface threshold of 2 eV, what is the largest emitted electron energy?

- A. 6.5 eV
- B. 7 eV
- C. 4.5 eV
- D. 2.5 eV

**D**　Longer wavelength halves the energy quantum here so subtract the threshold from that reduced value. 9÷2-2 = 2.5 eV. Choose D.

错误选项核对

- A　把功加上
- B　漏频率变化
- C　只算光子能量

内容指纹 `471e217fa4ce30519d042d901a98c762437afae568b2a30ce031d062b75e9d66`

### 第 2 组 · P-MODERN-001-V6 · 中等

相同单色光照射两种金属，第一种逸出功 3 eV，遏止电压大小 1.5 V，第二种遏止电压大小 2 V，求第二种逸出功。

- A. 6.5 eV
- B. 2.5 eV
- C. 4.5 eV
- D. 3.5 eV

**B**　先由第一种金属还原光子的能量，再减去第二种金属发射电子可获得的最大动能，3+1.5-2 = 2.5 eV。选 B。

For the same light the first metal has work function 3 eV and stopping potential 1.5 V. For another metal the stopping potential is 2 V. Find its work function.

- A. 6.5 eV
- B. 2.5 eV
- C. 4.5 eV
- D. 3.5 eV

**B**　Both surfaces receive the same quantum so infer it from the first and remove the second kinetic maximum. 3+1.5-2 = 2.5 eV. Choose B.

错误选项核对

- A　符号错误
- C　漏逸出功或动能
- D　混用条件

内容指纹 `d80464acf531763edb1b75a4f05e984f845f58891c25e78ede0abeec38a321bf`

## 物理 · P-MODERN-002 原子结构

### 第 1 组 · P-MODERN-002-V1 · 基础

原子从 −2 eV 能级跃迁至 −8 eV 能级，放出的光子能量为多少？

- A. 2 eV
- B. 6 eV
- C. 10 eV
- D. -6 eV

**B**　发射的光子带走原子减少的能量，取初能级减末能级，(-2)-(-8) = 6 eV。选 B。

A downward jump between atomic states at −2 eV and −8 eV produces one quantum of light. How much energy does it carry?

- A. 2 eV
- B. 6 eV
- C. 10 eV
- D. -6 eV

**B**　Emission carries away the decrease in atomic energy. (-2)-(-8) = 6 eV. Choose B.

错误选项核对

- A　只看起点
- C　绝对值相加
- D　负光子能量

内容指纹 `1b357860e2bac8ff19feac5ea7c9232d284160acb71befa5e8e8ae90f41f505a`

### 第 1 组 · P-MODERN-002-V2 · 中等

原子经中间态回到基态，先后放出 1.2 eV 和 3.6 eV 光子。若直接回到基态，光子能量多少？

- A. 2.4 eV
- B. 4.8 eV
- C. 3.6 eV
- D. 1.2 eV

**B**　起止能级确定总能量差，分段跃迁的两个能量差可相加，1.2+3.6 = 4.8 eV。选 B。

An atom returns to ground via an intermediate level emitting 1.2 eV and 3.6 eV. What energy would a direct transition release?

- A. 2.4 eV
- B. 4.8 eV
- C. 3.6 eV
- D. 1.2 eV

**B**　Add the neighboring gaps to span both transitions. 1.2+3.6 = 4.8 eV. Choose B.

错误选项核对

- A　加减颠倒
- C　误取部分能量
- D　只取第一段

内容指纹 `5b064a260b9a4b41045b7b2919dc1de153627e37395c2f90caf3cbc18958c8c1`

### 第 1 组 · P-MODERN-002-V3 · 中等

按玻尔模型，氢原子基态能量 −13.6 eV，能量与主量子数平方成反比，求 n=2 的能量。

- A. 3.4 eV
- B. -13.6 eV
- C. -3.4 eV
- D. -6.8 eV

**C**　能级能量以自由电子为零点，束缚态仍为负值，按量子数平方缩放，(-13.6)÷(2×2) = -3.4 eV。选 C。

In the Bohr model the ground energy is −13.6 eV and energy scales inversely with the square of the principal number. Find energy at n=2.

- A. 3.4 eV
- B. -13.6 eV
- C. -3.4 eV
- D. -6.8 eV

**C**　Keep the bound state negative and scale the ground energy by the inverse square. (-13.6)÷(2×2) = -3.4 eV. Choose C.

错误选项核对

- A　符号颠倒
- B　原值不变
- D　只按一次方

内容指纹 `dbbcdcfe4ed0754c0e29729528bb400e0d24b13d35c51ca4fdf606a95e52ab16`

### 第 2 组 · P-MODERN-002-V4 · 基础

某原子从 −9.5 eV 激发到 −4 eV，吸收的单个光子能量多少？

- A. 13.5 eV
- B. -5.5 eV
- C. 9.5 eV
- D. 5.5 eV

**D**　激发态的能量更高，吸收光子的能量等于原子升高的能量，(-4)-(-9.5) = 5.5 eV。选 D。

A single photon excites an atom from −9.5 eV to −4 eV. How much energy is absorbed?

- A. 13.5 eV
- B. -5.5 eV
- C. 9.5 eV
- D. 5.5 eV

**D**　Subtract the lower negative level from the excited state energy. (-4)-(-9.5) = 5.5 eV. Choose D.

错误选项核对

- A　绝对值相加
- B　负光子能量
- C　只看起点

内容指纹 `e535a847c37408f9532c215af9e1f1d52227c0d5fb0f1427cdcd46c65cb438fa`

### 第 2 组 · P-MODERN-002-V5 · 中等

从高能级直接跃迁至低能级会释放 7.8 eV。若分两步，第一步发射 2.3 eV，第二步光子能量多少？

- A. 2.3 eV
- B. 3.9 eV
- C. 10.1 eV
- D. 5.5 eV

**D**　直接跃迁已给出完整落差，扣除第一段辐射后剩余部分由第二个光子带走，7.8-2.3 = 5.5 eV。选 D。

A direct drop releases 7.8 eV. On a route via another level the first photon carries 2.3 eV. Find the second photon energy.

- A. 2.3 eV
- B. 3.9 eV
- C. 10.1 eV
- D. 5.5 eV

**D**　The second photon accounts for the unspent part of the direct release. 7.8-2.3 = 5.5 eV. Choose D.

错误选项核对

- A　只取第一段
- B　误取部分能量
- C　加减颠倒

内容指纹 `b4453452108db6e9e2cad3fc54405f45d05d3ac8bc6359ec1a1da96af99cbc56`

### 第 2 组 · P-MODERN-002-V6 · 中等

氢的玻尔能级满足能量乘主量子数的平方为常量。若 n=2 时为 −3.4 eV，从 n=4 到自由态至少需要多少能量？

- A. 0.85 eV
- B. 3.4 eV
- C. -0.85 eV
- D. 1.7 eV

**A**　量子数加倍使束缚能大小减为四分之一，移至零能级所需能量为正，3.4×2×2÷(4×4) = 0.85 eV。选 A。

In hydrogen the energy times the squared level number is constant. Given −3.4 eV at n=2, what input just frees an electron from n=4?

- A. 0.85 eV
- B. 3.4 eV
- C. -0.85 eV
- D. 1.7 eV

**A**　Doubling the level number quarters the binding magnitude and ionization requires positive input. 3.4×2×2÷(4×4) = 0.85 eV. Choose A.

错误选项核对

- B　原值不变
- C　符号颠倒
- D　只按一次方

内容指纹 `e64891cda8e6938c25f40fe0d538888fc66f8660c982152d3c87a628c7d6227e`

## 物理 · P-MODERN-003 核物理基础

### 第 1 组 · P-MODERN-003-V1 · 基础

某核质量数为 39，质子数为 19，中子数是多少？

- A. 58
- B. 39
- C. 19
- D. 20

**D**　质量数是质子数与中子数之和，减去质子数即得中子数，39-19 = 20。选 D。

A nucleus has mass number 39 and 19 protons. How many neutrons are present?

- A. 58
- B. 39
- C. 19
- D. 20

**D**　Remove the proton count from total nucleons. 39-19 = 20. Choose D.

错误选项核对

- A　错误加减
- B　忽略题设变化
- C　只取质子

内容指纹 `d79cc0941ee0fa1453fb40a97a62b8439f3ce4c6c486459c84f27ccbb0c99ef4`

### 第 1 组 · P-MODERN-003-V2 · 中等

某放射性核素半衰期为 6 天，初有 80 mg，过 18 天后原核素约剩多少？

- A. 40 mg
- B. 20 mg
- C. 70 mg
- D. 10 mg

**D**　经历三个半衰期，每经过一个半衰期剩余母核减半，80÷2÷2÷2 = 10 mg。选 D。

A nuclide has a half-life of 6 days. Initially 80 mg is present. How much parent remains after 18 days?

- A. 40 mg
- B. 20 mg
- C. 70 mg
- D. 10 mg

**D**　Halve the initial amount for each of the three intervals. 80÷2÷2÷2 = 10 mg. Choose D.

错误选项核对

- A　只过一次
- B　少算一次
- C　混淆剩余与衰变

内容指纹 `d22a5104262b615bb7ab32a2ca945389e32a0fa6952ad88512bbf843d0971835`

### 第 1 组 · P-MODERN-003-V3 · 中等

原有 214 个核子，其中 84 个为质子。放出一个 α 粒子后还余多少个中子？

- A. 128
- B. 132
- C. 130
- D. 126

**A**　释放的氦核含两个中子，原核中子数由质量数减质子数得到，214-84-2 = 128。选 A。

Of 214 nucleons originally present, 84 are protons. After losing an alpha particle how many neutrons remain?

- A. 128
- B. 132
- C. 130
- D. 126

**A**　An alpha particle removes two neutrons from the original neutron population. 214-84-2 = 128. Choose A.

错误选项核对

- B　变化方向错
- C　原中子数未变
- D　多减中子

内容指纹 `7dd210381a1e997f6cdff9dd5ccb8775b2f706532195f4a34789dbdb756c6c84`

### 第 2 组 · P-MODERN-003-V4 · 基础

一种原子核有 15 个质子和 16 个中子，其同位素比它多 2 个中子，该同位素的质量数是多少？

- A. 33
- B. 29
- C. 31
- D. 15

**A**　同位素的质子数保持不变，应把增加后的中子数与原质子数相加，15+16+2 = 33。选 A。

Start with 15 protons alongside 16 neutrons. How many nucleons belong to another isotope containing 2 more neutrons?

- A. 33
- B. 29
- C. 31
- D. 15

**A**　Isotopes share atomic number so add the extra neutrons to the previous nucleon total. 15+16+2 = 33. Choose A.

错误选项核对

- B　错误加减
- C　忽略题设变化
- D　只取质子

内容指纹 `75c435eee161a26480e5575d8e7374f9f03d6c79644e36ee26fb9674e66ce876`

### 第 2 组 · P-MODERN-003-V5 · 中等

初始有 144 mg 某核素，经过 4 个半衰期后，已有多少质量的原核素发生衰变？

- A. 135 mg
- B. 126 mg
- C. 9 mg
- D. 72 mg

**A**　先求连续减半后未衰变的母核质量，再从初始值中扣除这部分，144-144÷16 = 135 mg。选 A。

A sample starts with 144 mg of a nuclide. After 4 half-lives how much of the original nuclide has undergone decay?

- A. 135 mg
- B. 126 mg
- C. 9 mg
- D. 72 mg

**A**　Subtract the surviving fraction after repeated halving from the starting mass. 144-144÷16 = 135 mg. Choose A.

错误选项核对

- B　少算一次
- C　混淆剩余与衰变
- D　只过一次

内容指纹 `c80e6c1063a66e10744128cc7af7810e4c6fe7ed636654f47ffa8696c736d431`

### 第 2 组 · P-MODERN-003-V6 · 中等

质量数 14、质子数 6 的核经历一次 β⁻ 衰变，子核中子数为多少？

- A. 9
- B. 7
- C. 8
- D. 6

**B**　负贝塔衰变将一个中子转为质子，质量数守恒而中子数减少一个，14-6-1 = 7。选 B。

Following beta minus decay of a nucleus with 14 nucleons and 6 protons, how many neutrons are in the daughter?

- A. 9
- B. 7
- C. 8
- D. 6

**B**　One less neutral constituent remains since beta minus increases nuclear charge without changing mass number. 14-6-1 = 7. Choose B.

错误选项核对

- A　变化方向错
- C　原中子数未变
- D　多减中子

内容指纹 `450f1f07e3df5e56ae5d658daece277b52487368989447d919e04ced92eb99a9`

## 化学 · C-BASIC-001 物质分类与状态变化

### 第 1 组 · C-BASIC-001-V1 · 基础

哪一项即使同时有固态和液态也能是纯净物？

- A. 食醋
- B. 海水
- C. 泥水
- D. 纯水和纯冰

**D**　冰和水是同一物质的不同状态，判断纯度依据物质种类而非相的数目。选 D。

Which can be a pure substance even with solid and liquid phases together?

- A. Table vinegar
- B. Seawater
- C. Muddy water
- D. Pure water with pure ice

**D**　Freezing changes the arrangement of particles without introducing another substance. Choose D.

错误选项核对

- A　忽略溶剂
- B　溶液当纯物质
- C　悬浊液当纯物质

内容指纹 `32d494147085d48f31a558434440df0f4fce3a5e48bafe0570dc95055926638b`

### 第 1 组 · C-BASIC-001-V2 · 中等

下列哪一个过程只涉及物态变化？

- A. 干冰升华
- B. 牛奶变酸
- C. 纸张燃烧
- D. 铁钉生锈

**A**　固态二氧化碳直接变为气体，分子种类保持不变，没有生成新物质。选 A。

Which process involves only a change of state?

- A. Dry ice subliming
- B. Milk souring
- C. Paper burning
- D. An iron nail rusting

**A**　The solid passes straight into vapor with no new species formed. Choose A.

错误选项核对

- B　忽略发酵
- C　燃烧当汽化
- D　表面变化误判

内容指纹 `551db0801e557658c065121cf2d434ef74b7688f8448d198e7e924d238cf2cf1`

### 第 1 组 · C-BASIC-001-V3 · 中等

均匀透明的食盐水为何是混合物？

- A. 只含一种元素
- B. 组成比例可以改变
- C. 透明即纯净
- D. 一定分层

**B**　溶剂与溶质的相对用量可变，均一外观不能证明是单一物质。选 B。

Why is a clear uniform salt solution a mixture?

- A. Only one element occurs
- B. Composition can vary
- C. Clarity proves purity
- D. Layers are required

**B**　Different salt fractions can give homogeneous solutions of the same appearance. Choose B.

错误选项核对

- A　忽略水
- C　由外观判纯
- D　假定混合物分层

内容指纹 `167bf1b3ccbe67604a6ca1351e891ec7a1f5a42e8fdac31893a6a96d39acc105`

### 第 2 组 · C-BASIC-001-V4 · 基础

哪一组中的两种物质都属于单质？

- A. 氧气和水
- B. 金刚石和石墨
- C. 硫和硫化铁
- D. 铜和黄铜

**B**　两种碳的同素异形体各自都只含碳元素，结构不同不改变单质分类。选 B。

Which pair consists entirely of elemental substances?

- A. Oxygen and water
- B. Diamond and graphite
- C. Sulfur and iron sulfide
- D. Copper and brass

**B**　Each carbon allotrope is made of one element regardless of its structure. Choose B.

错误选项核对

- A　含同元素就算单质
- C　硫化物当硫
- D　合金当单质

内容指纹 `6694119820b4b538a685b6b1c6e84862b4fc45164271150a69f263ab58c14060`

### 第 2 组 · C-BASIC-001-V5 · 中等

哪种现象能直接说明凝华发生了？

- A. 露珠形成
- B. 冰块融化
- C. 水蒸气直接形成霜
- D. 水滴结冰

**C**　凝华要求从气态直接变成固态，霜由水蒸气直接形成而不经液态。选 C。

Which observation demonstrates deposition from vapor to solid?

- A. Dew forming
- B. Ice melting
- C. Water vapor forming frost directly
- D. Droplets freezing

**C**　Frost here grows directly from vapor without a liquid intermediate. Choose C.

错误选项核对

- A　混淆液化
- B　混淆熔化
- D　混淆凝固

内容指纹 `e618cbf556d82dd647fcebafa39c4cd17f0a414327aa70a079e2aace2af455b8`

### 第 2 组 · C-BASIC-001-V6 · 中等

氧气和臭氧共存的样品只含氧元素。该样品应怎样分类？

- A. 单一分子种类
- B. 混合物
- C. 纯化合物
- D. 纯单质

**B**　氧气和臭氧的分子组成不同，即使元素只有一种也有两种物质共存。选 B。

A bottle holds a blend of ozone and ordinary oxygen but no other element. Which description fits?

- A. One molecular species
- B. Mixture
- C. Pure compound
- D. Pure elemental substance

**B**　Distinct molecular forms mean multiple substances despite a single element. Choose B.

错误选项核对

- A　忽略同素异形体
- C　化合物概念混淆
- D　元素种类代替物质种类

内容指纹 `2f87939b02decb68f6d4f36f8a9a26a8e98cf79ce4aa6a664a45a972f8f5e640`

## 化学 · C-BASIC-002 化学用语与方程式书写

### 第 1 组 · C-BASIC-002-V1 · 基础

钙离子和氯离子的电荷分别为 +2 和 −1，氯化钙的化学式是什么？

- A. Ca₂Cl
- B. CaCl
- C. CaCl₂
- D. Ca₂Cl₃

**C**　一个钙离子需要两个氯离子平衡电荷，离子数之比取最简整数比。选 C。

Calcium and chloride ions have charges +2 and −1 respectively. Choose the formula for calcium chloride.

- A. Ca₂Cl
- B. CaCl
- C. CaCl₂
- D. Ca₂Cl₃

**C**　Two chloride ions balance the positive charge of one calcium ion. Choose C.

错误选项核对

- A　比例倒置
- B　忽略电价
- D　电荷未平

内容指纹 `3cef5c3446241aa14affd8f2d4335f7009b74e862ef485aff415065ce9a2998e`

### 第 1 组 · C-BASIC-002-V2 · 中等

Al 与 O₂ 只生成 Al₂O₃，配成最小正整数比时，单质铝的系数是多少？

- A. 3
- B. 4
- C. 6
- D. 2

**B**　氧原子数取两侧角标的最小公倍数，生成两份氧化铝后按铝守恒计数，2×2 = 4。选 B。

When Al combines with O₂ giving only Al₂O₃, how many Al atoms enter the smallest balanced reaction?

- A. 3
- B. 4
- C. 6
- D. 2

**B**　Make oxygen counts equal first then count the aluminum atoms in two product units. 2×2 = 4. Choose B.

错误选项核对

- A　混淆另一元素
- C　漏或多乘一次
- D　氧化物系数

内容指纹 `3412df11c187428a0f0a55d24dea251e15755099641de9994f83113330d09a07`

### 第 1 组 · C-BASIC-002-V3 · 中等

在 3Ca(OH)₂ 的写法中，共表示多少个氧原子？

- A. 3
- B. 6
- C. 12
- D. 2

**B**　每个氢氧根含一个氧，应将括号外角标与整个式子的系数相乘，3×2 = 6。选 B。

Count the oxygen atoms represented in 3Ca(OH)₂.

- A. 3
- B. 6
- C. 12
- D. 2

**B**　Apply both the hydroxide subscript and the leading coefficient. 3×2 = 6. Choose B.

错误选项核对

- A　漏括号个数
- C　错误处理角标
- D　漏系数

内容指纹 `8b3d8becb3584694a5ff2a1883e5a4192abf0589fc15bc28be9c79bb59687208`

### 第 2 组 · C-BASIC-002-V4 · 基础

铝离子与硫酸根的电荷分别为 +3 和 −2，硫酸铝应如何表示？

- A. Al₃(SO₄)₂
- B. Al₂(SO₄)₃
- C. AlSO₄
- D. Al₂SO₄

**B**　正负电荷总数应相等，硫酸根作为整体出现多次需要加括号。选 B。

Aluminum and sulfate carry charges +3 and −2 respectively. Which notation represents aluminum sulfate?

- A. Al₃(SO₄)₂
- B. Al₂(SO₄)₃
- C. AlSO₄
- D. Al₂SO₄

**B**　Balance total ionic charge and group repeated sulfate ions in parentheses. Choose B.

错误选项核对

- A　交换角标
- C　直接合写
- D　丢失括号和个数

内容指纹 `18632a657542034543306c90ff836963578f50412ac107d7fec23b545f958ca9`

### 第 2 组 · C-BASIC-002-V5 · 中等

Fe 与 O₂ 仅生成 Fe₃O₄，按最小正整数配平后，氧气的系数是多少？

- A. 8
- B. 2
- C. 1
- D. 3

**B**　每个四氧化三铁化学式中有四个氧原子，由双原子氧分子提供，4÷2 = 2。选 B。

Balance the formation of Fe₃O₄ from Fe and O₂ using minimal whole numbers. Which coefficient precedes oxygen gas?

- A. 8
- B. 2
- C. 1
- D. 3

**B**　Supply every product oxygen atom in diatomic pairs. 4÷2 = 2. Choose B.

错误选项核对

- A　漏或多乘一次
- C　氧化物系数
- D　混淆另一元素

内容指纹 `df4fd201872a68d97828ef171826e2a8f63db01c2633198e50af9fe563e0e2aa`

### 第 2 组 · C-BASIC-002-V6 · 中等

在 2Al₂(SO₄)₃ 中，计入最前面的系数后，氧的原子总数为多少？

- A. 9
- B. 24
- C. 12
- D. 8

**B**　硫酸根中氧的角标要与根的个数以及前面的总系数逐层相乘，2×3×4 = 24。选 B。

Read 2Al₂(SO₄)₃ including the leading multiplier. Count all oxygen sites.

- A. 9
- B. 24
- C. 12
- D. 8

**B**　Count oxygen within each sulfate before scaling up to all formula units. 2×3×4 = 24. Choose B.

错误选项核对

- A　错误处理角标
- C　漏系数
- D　漏括号个数

内容指纹 `7b6069b81df592183185f2af94645cd32f4744aff376e74fdcb28f2e31a06f17`

## 化学 · C-BASIC-003 溶液浓度与 pH 计算

### 第 1 组 · C-BASIC-003-V1 · 基础

0.45 mol 葡萄糖配成 1.5 L 溶液，浓度是多少？

- A. 3.33 mol/L
- B. 0.675 mol/L
- C. 0.3 mol/L
- D. 0.45 mol/L

**C**　用溶质的物质的量除以最终溶液的升数即可求浓度，0.45÷1.5 = 0.3 mol/L。选 C。

A 1.5 L solution contains 0.45 mol glucose. Find molarity.

- A. 3.33 mol/L
- B. 0.675 mol/L
- C. 0.3 mol/L
- D. 0.45 mol/L

**C**　Divide moles of glucose by liters of solution. 0.45÷1.5 = 0.3 mol/L. Choose C.

错误选项核对

- A　倒数
- B　相乘
- D　体积未规范

内容指纹 `b5eef905db43a12879615edd6e940ecbef7bb7af47b022abf693aabc9fcf6342`

### 第 1 组 · C-BASIC-003-V2 · 中等

向 80 g 质量分数为 15% 的溶液中加入 40 g 水，新溶液中溶质占百分之几？

- A. 12
- B. 10
- C. 7.5
- D. 15

**B**　加水后溶质质量不变，将原溶质质量除以新总质量换算为百分数，80×15÷120 = 10。选 B。

Add 40 g of water to 80 g of a 15% solution. What percentage by mass is solute now?

- A. 12
- B. 10
- C. 7.5
- D. 15

**B**　Redistribute the unchanged solute over the increased total mass. 80×15÷120 = 10. Choose B.

错误选项核对

- A　只算溶质质量
- C　直接平均
- D　沿用原值

内容指纹 `1a082c5415b45f11bfdc279fbf8938f42d0903cfa9855c8c300aa7d73d7b8bbd`

### 第 1 组 · C-BASIC-003-V3 · 中等

原浓度 1.2 mol/L 的溶液取 25 mL，稀释至 150 mL，新浓度多少？

- A. 1.2 mol/L
- B. 0.2 mol/L
- C. 0.24 mol/L
- D. 7.2 mol/L

**B**　稀释前后溶质的量相等，浓度按原体积与末体积之比缩小，1.2×25÷150 = 0.2 mol/L。选 B。

Dilute 25 mL of a 1.2 mol/L stock to 150 mL. Find final molarity.

- A. 1.2 mol/L
- B. 0.2 mol/L
- C. 0.24 mol/L
- D. 7.2 mol/L

**B**　Conserve solute by applying the initial to final volume ratio. 1.2×25÷150 = 0.2 mol/L. Choose B.

错误选项核对

- A　忽略体积变化
- C　误用加水量
- D　比例颠倒

内容指纹 `95f5e19e667ba05aa3c6502a60994f0fec4a4ab834984dcc549f312729434d6d`

### 第 2 组 · C-BASIC-003-V4 · 基础

将 0.08 mol 溶质配成 200 mL 溶液，求物质的量浓度。

- A. 0.0004 mol/L
- B. 2.5 mol/L
- C. 0.016 mol/L
- D. 0.4 mol/L

**D**　体积先从毫升换算为升，再用每升所含溶质的物质的量表示，0.08÷0.2 = 0.4 mol/L。选 D。

A flask holds 200 mL after 0.08 mol has dissolved. Report the molarity.

- A. 0.0004 mol/L
- B. 2.5 mol/L
- C. 0.016 mol/L
- D. 0.4 mol/L

**D**　Convert the final volume to liters before obtaining moles per liter. 0.08÷0.2 = 0.4 mol/L. Choose D.

错误选项核对

- A　体积未规范
- B　倒数
- C　相乘

内容指纹 `cdaf3882927fee465dfb46fe8a66275d2e6e512480b6124dbca91fb5527e29a3`

### 第 2 组 · C-BASIC-003-V5 · 中等

将含糖 12% 的糖水 150 g 与含糖 6% 的糖水 50 g 混合，糖占总质量的百分之几？

- A. 10.5
- B. 9
- C. 21
- D. 12

**A**　两份糖水分别贡献糖，按质量加权平均得到混合后的百分数，(150×12+50×6)÷200 = 10.5。选 A。

One syrup weighs 150 g at 12% sugar, another 50 g at 6%. Combine both and report the sugar mass percent.

- A. 10.5
- B. 9
- C. 21
- D. 12

**A**　Weight each sugar percentage by its share of solution mass. (150×12+50×6)÷200 = 10.5. Choose A.

错误选项核对

- B　直接平均
- C　只算溶质质量
- D　沿用原值

内容指纹 `ec0d8790c471c5feeac127cf24492790252265496470e5e3a99f4cd6a4bb3af9`

### 第 2 组 · C-BASIC-003-V6 · 中等

要配制 300 mL、浓度 0.2 mol/L 的溶液，取原液 40 mL 加水定容，原液浓度是多少？

- A. 1.5 mol/L
- B. 0.0267 mol/L
- C. 0.2 mol/L
- D. 1.3 mol/L

**A**　把目标溶液中的溶质全部归于所取原液，用目标浓度与体积反推，0.2×300÷40 = 1.5 mol/L。选 A。

A 40 mL portion is made up to 300 mL at 0.2 mol/L. What was the stock concentration?

- A. 1.5 mol/L
- B. 0.0267 mol/L
- C. 0.2 mol/L
- D. 1.3 mol/L

**A**　Recover the concentration before water was added from the amount in the final flask. 0.2×300÷40 = 1.5 mol/L. Choose A.

错误选项核对

- B　比例颠倒
- C　忽略体积变化
- D　误用加水量

内容指纹 `2a483130fc6cc9dde2c729d80e9d56c144d68f8594dc777723c6975783fbbaf1`

## 化学 · C-BASIC-004 物质的量相关计算

### 第 1 组 · C-BASIC-004-V1 · 基础

天平称得纯水 63 g，按每摩尔水质量 18 g 折算，样品含水多少摩尔？

- A. 3.5 mol
- B. 7 mol
- C. 63 mol
- D. 0.286 mol

**A**　由每摩尔水的质量可知总质量中含有多少个这样的质量单位，63÷18 = 3.5 mol。选 A。

Water has molar mass 18 g/mol. How many moles are in 63 g?

- A. 3.5 mol
- B. 7 mol
- C. 63 mol
- D. 0.286 mol

**A**　Divide the given mass by the mass of one mole. 63÷18 = 3.5 mol. Choose A.

错误选项核对

- B　质量用错
- C　遗漏换算
- D　取倒数

内容指纹 `5e8188d807dd0a5b4ae7e793950dd203550a4210e8609dac69b3bd3a26fea115`

### 第 1 组 · C-BASIC-004-V2 · 中等

把 0.6 mol CO₂ 和 0.5 mol H₂O 分子中所有的氧原子合计，物质的量是多少？

- A. 1.1 mol
- B. 2.2 mol
- C. 1.2 mol
- D. 1.7 mol

**D**　二氧化碳贡献的氧原子数是分子数的两倍，再加水中氧原子，0.6×2+0.5 = 1.7 mol。选 D。

Find total moles of oxygen atoms in 0.6 mol CO₂ plus 0.5 mol H₂O.

- A. 1.1 mol
- B. 2.2 mol
- C. 1.2 mol
- D. 1.7 mol

**D**　Include both oxygen sites in carbon dioxide and the single site in water. 0.6×2+0.5 = 1.7 mol. Choose D.

错误选项核对

- A　漏角标
- B　未处理组合
- C　只计部分

内容指纹 `f678aeb09e119e2ff9809e1811102427604cf1afbcf958d3206935bcaf640cc4`

### 第 1 组 · C-BASIC-004-V3 · 中等

按 2H₂ + O₂ → 2H₂O 计算，氢气过量，0.35 mol 氧气完全反应生成多少水？

- A. 0.7 mol
- B. 0.525 mol
- C. 0.175 mol
- D. 0.35 mol

**A**　方程式系数给出氧气到水的物质的量比，氢气充足无需另算，0.35×2 = 0.7 mol。选 A。

For 2H₂ + O₂ → 2H₂O with excess hydrogen, what amount of water forms from 0.35 mol oxygen?

- A. 0.7 mol
- B. 0.525 mol
- C. 0.175 mol
- D. 0.35 mol

**A**　Each mole of oxygen corresponds to twice that amount of water. 0.35×2 = 0.7 mol. Choose A.

错误选项核对

- B　系数处理不全
- C　比例倒置
- D　等量误用

内容指纹 `a8509c276d262134f4cf601cf3a021240baa04482e6e3b88cfd48088dcc4d515`

### 第 2 组 · C-BASIC-004-V4 · 基础

某样品总质量 55 g，杂质占 20%，主体摩尔质量 44 g/mol。主体的物质的量是多少？

- A. 1 mol
- B. 0.8 mol
- C. 44 mol
- D. 1.25 mol

**A**　先剔除杂质的质量，再把剩下的纯物质质量除以摩尔质量，55×0.8÷44 = 1 mol。选 A。

Impurities make up 20% of a 55 g sample by mass. The main substance has molar mass 44 g/mol. Find its amount.

- A. 1 mol
- B. 0.8 mol
- C. 44 mol
- D. 1.25 mol

**A**　Only the pure fraction contributes to the requested amount. 55×0.8÷44 = 1 mol. Choose A.

错误选项核对

- B　取倒数
- C　遗漏换算
- D　质量用错

内容指纹 `a96c944df2aa1d3a1c46666a3d383fba3397ea2baa8853d159a5fcd6a9da6e18`

### 第 2 组 · C-BASIC-004-V5 · 中等

0.25 mol Ca(NO₃)₂ 含有多少摩尔氧原子？

- A. 0.75 mol
- B. 1.5 mol
- C. 0.5 mol
- D. 0.25 mol

**B**　一个化学式单位中有两个硝酸根，每个硝酸根都贡献三个氧原子，0.25×2×3 = 1.5 mol。选 B。

For 0.25 mol Ca(NO₃)₂ determine the amount of oxygen on an atomic basis.

- A. 0.75 mol
- B. 1.5 mol
- C. 0.5 mol
- D. 0.25 mol

**B**　Multiply the amount of salt by all oxygen sites in its two nitrate groups. 0.25×2×3 = 1.5 mol. Choose B.

错误选项核对

- A　漏角标
- C　只计部分
- D　未处理组合

内容指纹 `7d27100845de6482f1916c4a197a50bed118bd8822b5dd71c91bd0d1202c6780`

### 第 2 组 · C-BASIC-004-V6 · 中等

按 N₂ + 3H₂ → 2NH₃ 的比例，氮气充足，消耗 1.8 mol 氢气时有多少氨生成？

- A. 0.6 mol
- B. 1.8 mol
- C. 1.2 mol
- D. 2.7 mol

**C**　以消耗的氢气为基准，按氨与氢气的系数之比换算产物的量，1.8×2÷3 = 1.2 mol。选 C。

Using N₂ + 3H₂ → 2NH₃ with ample nitrogen, calculate ammonia formed when 1.8 mol hydrogen is consumed.

- A. 0.6 mol
- B. 1.8 mol
- C. 1.2 mol
- D. 2.7 mol

**C**　Apply the ammonia coefficient over the hydrogen coefficient to hydrogen consumed. 1.8×2÷3 = 1.2 mol. Choose C.

错误选项核对

- A　系数处理不全
- B　等量误用
- D　比例倒置

内容指纹 `41da855d0ac95ba36135815697a946435cb3e6cc716f4fe295ca937bfeaa7d27`

## 化学 · C-BASIC-005 理想气体状态方程应用

### 第 1 组 · C-BASIC-005-V1 · 基础

某状态的气体摩尔体积为 24 L/mol，0.65 mol 理想气体占多少体积？

- A. 36.92 L
- B. 0.65 L
- C. 24 L
- D. 15.6 L

**D**　摩尔体积表示每摩尔气体所占的空间，乘以物质的量得到总体积，24×0.65 = 15.6 L。选 D。

At molar volume 24 L/mol what volume does 0.65 mol ideal gas occupy?

- A. 36.92 L
- B. 0.65 L
- C. 24 L
- D. 15.6 L

**D**　Scale volume per mole by the amount present. 24×0.65 = 15.6 L. Choose D.

错误选项核对

- A　除法颠倒
- B　单位忽略
- C　当一摩尔

内容指纹 `ebb72708c058be332f6d929ffbc541318ba19e6c3879319cd4dadbbca9463b91`

### 第 1 组 · C-BASIC-005-V2 · 中等

同温同压时 2 mol 氮气体积 48 L，0.75 mol 氧气与 0.5 mol 氩气混合后在同样条件下占多少体积？

- A. 18 L
- B. 30 L
- C. 12 L
- D. 60 L

**B**　同温同压下气体摩尔体积相同，先由氮气确定再乘混合气总量，48÷2×(0.75+0.5) = 30 L。选 B。

At fixed temperature and pressure 2 mol nitrogen fills 48 L. What volume would a mixture of 0.75 mol oxygen and 0.5 mol argon occupy there as ideal gases?

- A. 18 L
- B. 30 L
- C. 12 L
- D. 60 L

**B**　Find volume per mole from nitrogen and multiply by the sum of gas amounts. 48÷2×(0.75+0.5) = 30 L. Choose B.

错误选项核对

- A　只算一组分
- C　只算另一组分
- D　忽略基准量

内容指纹 `761a558b6f07e229e90f30c9132f45b401edac408f7948d5514862bac460f7f4`

### 第 1 组 · C-BASIC-005-V3 · 中等

理想气体 2 mol，温度 300 K，体积 24 L，取 R=8.3 kPa·L/(mol·K)，求压强。

- A. 25 kPa
- B. 207.5 kPa
- C. 4980 kPa
- D. 103.75 kPa

**B**　状态方程中气量、气体常数和绝对温度相乘后除以体积即为压强，2×8.3×300÷24 = 207.5 kPa。选 B。

Find pressure for 2 mol ideal gas at 300 K in 24 L using R=8.3 kPa·L/(mol·K).

- A. 25 kPa
- B. 207.5 kPa
- C. 4980 kPa
- D. 103.75 kPa

**B**　Multiply amount by the gas constant and absolute temperature then divide by volume. 2×8.3×300÷24 = 207.5 kPa. Choose B.

错误选项核对

- A　漏常数
- C　漏除体积
- D　默认一摩尔

内容指纹 `f6f29a31cd399eb8ca544149e0d123a3c170dc8b1cb94e7ff91432726d3b7221`

### 第 2 组 · C-BASIC-005-V4 · 基础

有 8 g 氦气，摩尔质量 4 g/mol，气体摩尔体积 22.4 L/mol，体积为多少？

- A. 2 L
- B. 44.8 L
- C. 11.2 L
- D. 22.4 L

**B**　先由氦的质量求其物质的量，利用给定状态的摩尔体积换算，8÷4×22.4 = 44.8 L。选 B。

A helium sample weighs 8 g with molar mass 4 g/mol. Find its volume at a molar volume of 22.4 L/mol.

- A. 2 L
- B. 44.8 L
- C. 11.2 L
- D. 22.4 L

**B**　Convert helium mass to moles and use the stated gas conditions. 8÷4×22.4 = 44.8 L. Choose B.

错误选项核对

- A　单位忽略
- C　除法颠倒
- D　当一摩尔

内容指纹 `3d1d223f5498389662da008f40024294112772d36babbe066e0c6564d6a8f4c3`

### 第 2 组 · C-BASIC-005-V5 · 中等

同温同压下，0.4 mol 氦气体积 10 L，加入 0.8 mol 氖气后仍保持原温度和压强，总体积为多少？

- A. 20 L
- B. 30 L
- C. 10 L
- D. 12 L

**B**　压强温度固定时理想气体体积随总物质的量变化，应保留原有氦气，10×(0.4+0.8)÷0.4 = 30 L。选 B。

At constant temperature and pressure 0.4 mol helium occupies 10 L. After adding 0.8 mol neon, calculate total ideal gas volume.

- A. 20 L
- B. 30 L
- C. 10 L
- D. 12 L

**B**　Use the expansion factor from the combined moles relative to the original helium. 10×(0.4+0.8)÷0.4 = 30 L. Choose B.

错误选项核对

- A　只算一组分
- C　只算另一组分
- D　忽略基准量

内容指纹 `78643e3c6fc290300b0ff0e7b3163a348b9f50b2ae07296ea2c257805887fbfd`

### 第 2 组 · C-BASIC-005-V6 · 中等

体积 10 L 的容器内装有 7 g 氮气，摩尔质量 28 g/mol，温度 320 K，取 R=8.3 kPa·L/(mol·K)，氮气按理想气体处理，压强多少？

- A. 265.6 kPa
- B. 66.4 kPa
- C. 8 kPa
- D. 664 kPa

**B**　氮气的质量必须先折算为摩尔数，再按升和千帕对应的单位代入状态方程，7÷28×8.3×320÷10 = 66.4 kPa。选 B。

A 10 L tank holds 7 g nitrogen of molar mass 28 g/mol at 320 K. Use R=8.3 kPa·L/(mol·K) for ideal gas pressure.

- A. 265.6 kPa
- B. 66.4 kPa
- C. 8 kPa
- D. 664 kPa

**B**　Use nitrogen moles from the sample mass in the ideal gas law with matching units. 7÷28×8.3×320÷10 = 66.4 kPa. Choose B.

错误选项核对

- A　默认一摩尔
- C　漏常数
- D　漏除体积

内容指纹 `7858e08ca8b0b736625942b84bafba927f3c184785cf1d191854e08d34d13cfa`

## 化学 · C-MATTER-001 常见无机物性质

### 第 1 组 · C-MATTER-001-V1 · 基础

某物质遇水后得到氢氧化钙，从元素组成和氧化物性质判断原物质。

- A. CaO
- B. SiO₂
- C. CO₂
- D. CO

**A**　氧化钙水合生成氢氧化钙，其余选项不能与水生成碱。选 A。

Hydration produces calcium hydroxide. Which starting oxide fits both the elements present and the reaction?

- A. CaO
- B. SiO₂
- C. CO₂
- D. CO

**A**　Calcium oxide forms calcium hydroxide on hydration while the other listed oxides do not yield bases with water. Choose A.

错误选项核对

- B　难溶氧化物
- C　酸性氧化物
- D　不成盐氧化物

内容指纹 `67f41ea4c15914dc8bb27cdd8b887e5e9ef52d88caf06629d32a5db640bdce51`

### 第 1 组 · C-MATTER-001-V2 · 中等

根据金属活动性顺序，哪种金属能从硫酸铜水溶液中置换出铜？

- A. 锌
- B. 银
- C. 铜
- D. 金

**A**　锌比铜活泼，容易失去电子，使溶液中的铜离子还原为铜。选 A。

According to the activity series which metal can displace copper from aqueous copper sulfate?

- A. Zinc
- B. Silver
- C. Copper
- D. Gold

**A**　Zinc precedes copper in reactivity and can supply electrons to copper ions. Choose A.

错误选项核对

- B　顺序反了
- C　同种置换
- D　贵金属误判

内容指纹 `2f40c6ed491512ef4581bfff4bc3fc8a0ec9fbe8519236edf6ebfba390e6a065`

### 第 1 组 · C-MATTER-001-V3 · 中等

哪种盐遇足量稀盐酸产生二氧化碳且生成氯化钠和水？

- A. Na₂CO₃
- B. Na₂SO₄
- C. K₂CO₃
- D. NaNO₃

**A**　盐中既要有提供气体的碳酸根又要有与氯离子对应的钠离子。选 A。

A sodium salt treated with excess dilute hydrochloric acid leaves sodium chloride, water and carbon dioxide. Identify the starting solid.

- A. Na₂CO₃
- B. Na₂SO₄
- C. K₂CO₃
- D. NaNO₃

**A**　Both sodium for the salt and carbonate for the gas must be present. Choose A.

错误选项核对

- B　无碳元素
- C　阳离子不对
- D　硝酸根误判

内容指纹 `fdda6cc11cf00d10b3d0dfc7bf44a43ba3eb78eeb8c1be11953d7de84aef7f6c`

### 第 2 组 · C-MATTER-001-V4 · 基础

下列氧化物中哪一种既能与强酸又能与强碱反应生成盐和水？

- A. MgO
- B. SO₃
- C. Al₂O₃
- D. Na₂O

**C**　氧化铝是两性氧化物，既具有与酸反应的能力也能和强碱反应。选 C。

Which oxide forms salt and water with both strong acids and strong bases in the standard school classification?

- A. MgO
- B. SO₃
- C. Al₂O₃
- D. Na₂O

**C**　Aluminum oxide is amphoteric unlike the basic or acidic alternatives. Choose C.

错误选项核对

- A　碱性氧化物
- B　酸性氧化物
- D　活泼金属氧化物

内容指纹 `b69aeeaf067e8b6d3b4bfc698fc9c99b0e2662269adb108846c2525bf1da4300`

### 第 2 组 · C-MATTER-001-V5 · 中等

铁和足量稀盐酸发生普通置换反应，溶液中生成的盐是什么？

- A. FeCl₂
- B. FeCl₃
- C. FeSO₄
- D. NaCl

**A**　铁在这种非氧化性酸中生成亚铁离子，与氯离子对应的是氯化亚铁。选 A。

Which salt forms by simple displacement when iron reacts with excess dilute hydrochloric acid?

- A. FeCl₂
- B. FeCl₃
- C. FeSO₄
- D. NaCl

**A**　Iron forms ferrous ions in this acid and chloride is the counterion. Choose A.

错误选项核对

- B　价态过高
- C　误认阴离子
- D　无钠来源

内容指纹 `22564440d04f3209a26ce1e10a679a94b33cf9b30815fe736f916a0c737b081c`

### 第 2 组 · C-MATTER-001-V6 · 中等

白色固体在水中溶解，溶液与硫酸钠产生白色硫酸钡沉淀。原固体可能是哪种盐？

- A. BaSO₄
- B. BaCl₂
- C. KCl
- D. CaCO₃

**B**　原盐必须能够溶于水释放钡离子，硫酸钡本身难溶，氯化钡符合。选 B。

After a white salt dissolves, adding sodium sulfate supplies sulfate ions for precipitation of barium sulfate. Which solid could have supplied the cation?

- A. BaSO₄
- B. BaCl₂
- C. KCl
- D. CaCO₃

**B**　A soluble barium source is needed and the sulfate product itself is poorly soluble. Choose B.

错误选项核对

- A　把产物当原料
- C　缺少必要阳离子
- D　无钡且难溶

内容指纹 `6e92901e3177e5df170d1c77d6d25605073da4a8cef268f894f38d81cb7903b8`

## 化学 · C-MATTER-002 基础有机化合物

### 第 1 组 · C-MATTER-002-V1 · 基础

在 CH₃CH₂OH 中决定其醇类性质的官能团是什么？

- A. 羧基
- B. 碳碳双键
- C. 羟基
- D. 醛基

**C**　乙醇的饱和碳原子连接羟基，分子中没有羰基或碳碳双键。选 C。

Which functional group accounts for the alcohol character of CH₃CH₂OH?

- A. Carboxyl
- B. Carbon double bond
- C. Hydroxyl
- D. Aldehyde group

**C**　In ethanol oxygen bearing hydrogen is bonded directly to a saturated carbon site. Choose C.

错误选项核对

- A　含氧即羧基
- B　误认为烯烃
- D　误认末端基团

内容指纹 `73db6fa9ee87cfb20c59cbc9be2dfad3670471e46e3a3356439408ebac35b106`

### 第 1 组 · C-MATTER-002-V2 · 中等

下列哪一种烃可以通过碳碳双键与氢发生加成反应？

- A. CH₂=CH₂
- B. CH₄
- C. CH₃CH₂CH₃
- D. CH₃CH₃

**A**　乙烯具有不饱和碳碳双键，可以在两个碳原子上分别加上氢原子。选 A。

Which hydrocarbon can add hydrogen across a carbon double bond?

- A. CH₂=CH₂
- B. CH₄
- C. CH₃CH₂CH₃
- D. CH₃CH₃

**A**　Ethene contains the unsaturated bond needed for this addition. Choose A.

错误选项核对

- B　最简单烃误选
- C　长链误判
- D　乙烷混淆

内容指纹 `b3f3f950c30b1157786a9748d10ad8238779dc6d8c0e0fac32ec5695d954fb45`

### 第 1 组 · C-MATTER-002-V3 · 中等

把乙酸提供的酰基与乙醇提供的乙氧基连接，所得酯写成哪种形式？

- A. CH₃COOCH₂CH₃
- B. HCOOCH₃
- C. CH₃COOCH₃
- D. CH₃CH₂OCH₂CH₃

**A**　乙酸提供乙酰部分，乙醇贡献乙氧基，连接后得到乙酸乙酯。选 A。

Join the acyl part from ethanoic acid to the ethoxy part from ethanol. Which structure is the ester?

- A. CH₃COOCH₂CH₃
- B. HCOOCH₃
- C. CH₃COOCH₃
- D. CH₃CH₂OCH₂CH₃

**A**　An acetyl part joins the ethoxy group to give ethyl ethanoate. Choose A.

错误选项核对

- B　两端碳数都错
- C　甲酯误判
- D　生成醚

内容指纹 `e6eb44fb894de33342b7d3f0af7e8ad740c3f8344343a5d2429b328eef014c88`

### 第 2 组 · C-MATTER-002-V4 · 基础

哪一个结构简式表示羧酸？

- A. CH₃COOH
- B. HCOOCH₃
- C. CH₃CHO
- D. CH₃OCH₃

**A**　羧酸含有羧基，羰基与羟基连在同一碳原子上，酯不具有这个游离羧基。选 A。

Select the structure containing a free carboxyl group.

- A. CH₃COOH
- B. HCOOCH₃
- C. CH₃CHO
- D. CH₃OCH₃

**A**　Look for a free carboxyl group with carbonyl and hydroxyl on the same carbon. Choose A.

错误选项核对

- B　误认酯
- C　误认醛
- D　误认醚

内容指纹 `03fd52712f92b1e491a311524ba813ce57b966c7589cc7fee65ee78ff161fa17`

### 第 2 组 · C-MATTER-002-V5 · 中等

直链烷烃与具有相同碳数且只有一个双键的开链烯烃相比，每个分子多几个氢原子？

- A. 0
- B. 2
- C. 1
- D. 4

**B**　一个双键变成单键后两个碳原子各可多连一个氢，合计增加两个。选 B。

How many more hydrogen atoms does a straight alkane contain than an open monoalkene with the same carbon count?

- A. 0
- B. 2
- C. 1
- D. 4

**B**　Saturating one double bond adds a hydrogen to each participating carbon. Choose B.

错误选项核对

- A　忽略不饱和度
- C　只计一端
- D　重复计算

内容指纹 `01d0f35eea8d6274ba42882db36c4e80170d3a3d6a67536ddd42452e25aac0d5`

### 第 2 组 · C-MATTER-002-V6 · 中等

HCOOCH₂CH₃ 完全水解得到一元酸和一元醇。醇是哪种？

- A. 乙醇
- B. 乙二醇
- C. 甲醇
- D. 丙醇

**A**　酯键中与氧相连的乙基在水解后成为乙醇的碳骨架，另一部分生成甲酸。选 A。

Hydrolysis of HCOOCH₂CH₃ yields a monocarboxylic acid and an alcohol. Identify the alcohol.

- A. Ethanol
- B. Ethylene glycol
- C. Methanol
- D. Propanol

**A**　The ethyl group attached through oxygen becomes the alcohol fragment on hydrolysis. Choose A.

错误选项核对

- B　误判羟基数
- C　把酸端当醇
- D　碳数未拆分

内容指纹 `88203e5f173b914999a74d49f0b6dd0b0a4a6ed43d0ff6d7b8dc07b309065124`

## 化学 · C-MATTER-003 氧化还原反应判断

### 第 1 组 · C-MATTER-003-V1 · 基础

在 Zn + CuSO₄ → ZnSO₄ + Cu 中，哪种粒子得到电子？

- A. SO₄²⁻
- B. Zn²⁺
- C. Zn
- D. Cu²⁺

**D**　铜离子转化为铜单质时氧化数降低，说明得到电子发生还原。选 D。

In Zn + CuSO₄ → ZnSO₄ + Cu which species gains electrons?

- A. SO₄²⁻
- B. Zn²⁺
- C. Zn
- D. Cu²⁺

**D**　Copper ions are reduced to neutral copper by gaining electrons. Choose D.

错误选项核对

- A　旁观离子
- B　产物误判
- C　氧化剂还原剂倒置

内容指纹 `0ea6eb57c1d00713f7c38623e7ce26ef8635fa2496762e1a61ab29f1d53a32c7`

### 第 1 组 · C-MATTER-003-V2 · 中等

K₂SO₄ 中钾为 +1 价，氧为 −2 价，硫的氧化数是多少？

- A. 6
- B. 2
- C. -6
- D. 8

**A**　中性盐所有原子的氧化数之和为零，扣除钾和氧的贡献得到硫的值，4×2-2×1 = 6。选 A。

Assign sulfur its oxidation state in K₂SO₄, taking +1 for potassium and −2 for oxygen.

- A. 6
- B. 2
- C. -6
- D. 8

**A**　Set the weighted oxidation sum in a neutral salt to zero. 4×2-2×1 = 6. Choose A.

错误选项核对

- B　漏角标
- C　正负颠倒
- D　忽略其他电荷

内容指纹 `a442aba6e8130a149103df3c9c8d1ab69e38ba6c426972b6150b575ccc942eec`

### 第 1 组 · C-MATTER-003-V3 · 中等

铝从单质变为 +3 价，0.4 mol 铝全部转化时转移多少摩尔电子？

- A. 0.4 mol
- B. 0.133 mol
- C. 1.2 mol
- D. 0.8 mol

**C**　每个铝原子失去三个电子，电子的量是铝的物质的量的三倍，0.4×3 = 1.2 mol。选 C。

A sample of 0.4 mol aluminum atoms becomes ions of charge +3. Express the electrons released in moles.

- A. 0.4 mol
- B. 0.133 mol
- C. 1.2 mol
- D. 0.8 mol

**C**　Multiply metal amount by the oxidation increase per atom. 0.4×3 = 1.2 mol. Choose C.

错误选项核对

- A　不看价态
- B　比例方向颠倒
- D　价态误用

内容指纹 `224d89a5ddc67987202460edef17a1d68e06615cc2ddfe1a8f340bb0f60dcb81`

### 第 2 组 · C-MATTER-003-V4 · 基础

在反应 2Mg + O₂ → 2MgO 中，还原剂是什么？

- A. Mg
- B. Mg²⁺
- C. O₂
- D. MgO

**A**　镁由单质变成正价离子并失去电子，能使氧得到电子，所以镁是还原剂。选 A。

Identify the reducing agent in 2Mg + O₂ → 2MgO.

- A. Mg
- B. Mg²⁺
- C. O₂
- D. MgO

**A**　Magnesium donates electrons to oxygen and is itself oxidized. Choose A.

错误选项核对

- B　产物离子混淆
- C　误选氧化剂
- D　误选化合物

内容指纹 `537bf91d96d2a2dc08e255498ae1a672cabadfc8a92bd446e421cb10c8ebae48`

### 第 2 组 · C-MATTER-003-V5 · 中等

NO₃⁻ 中氧的氧化数均为 −2，氮的氧化数是多少？

- A. 1
- B. -5
- C. 6
- D. 5

**D**　硝酸根的各原子氧化数总和等于离子电荷，减去全部氧的贡献求氮，3×2-1 = 5。选 D。

All oxygen atoms in NO₃⁻ have oxidation number −2. What value belongs to nitrogen?

- A. 1
- B. -5
- C. 6
- D. 5

**D**　Start with the nitrate charge and remove the oxygen contributions. 3×2-1 = 5. Choose D.

错误选项核对

- A　漏角标
- B　正负颠倒
- C　忽略其他电荷

内容指纹 `95949863ae09c2ca483defff57877b40801d95f3fd8105ac811a52d0656492d3`

### 第 2 组 · C-MATTER-003-V6 · 中等

铁离子由 +3 价还原为单质铁，共得到 1.5 mol 电子，生成多少摩尔铁？

- A. 1.5 mol
- B. 4.5 mol
- C. 0.5 mol
- D. 0.75 mol

**C**　每形成一个铁原子要消耗三个电子，用电子总量除以每个离子得电子数，1.5÷3 = 0.5 mol。选 C。

Iron ions at +3 are reduced to elemental iron using 1.5 mol electrons. Find the amount of iron formed.

- A. 1.5 mol
- B. 4.5 mol
- C. 0.5 mol
- D. 0.75 mol

**C**　Share the available electrons in groups required for each reduced ion. 1.5÷3 = 0.5 mol. Choose C.

错误选项核对

- A　不看价态
- B　比例方向颠倒
- D　价态误用

内容指纹 `e88319971a5ef384789177999666190462b384961a802c1ae11b4693d0b98e36`

## 化学 · C-MATTER-004 离子反应与检验方法

### 第 1 组 · C-MATTER-004-V1 · 基础

硝酸银与氯化钠在水中生成氯化银沉淀，哪一对是旁观离子？

- A. Ag⁺, Cl⁻
- B. Na⁺, NO₃⁻
- C. Na⁺, Cl⁻
- D. Ag⁺, NO₃⁻

**B**　银离子和氯离子结合析出，钠离子和硝酸根仍在溶液中没有变化。选 B。

Silver nitrate and sodium chloride form solid silver chloride in water. Which pair are spectator ions?

- A. Ag⁺, Cl⁻
- B. Na⁺, NO₃⁻
- C. Na⁺, Cl⁻
- D. Ag⁺, NO₃⁻

**B**　Cancel the unchanged aqueous ions on both sides to identify sodium and nitrate. Choose B.

错误选项核对

- A　选反应离子
- C　选一种反应物
- D　误选硝酸银

内容指纹 `04ec34a9094bf8292e9cdcd12d65fc0c4e21222e432f6d8a0d300f4ee0b5eb09`

### 第 1 组 · C-MATTER-004-V2 · 中等

只含下列一种钠盐的溶液加入硝酸钡后有沉淀，沉淀不溶于稀硝酸。该盐可能是什么？

- A. Na₂CO₃
- B. Na₂SO₄
- C. NaNO₃
- D. NaCl

**B**　硫酸钡沉淀耐稀硝酸，碳酸钡则与酸反应而溶解，另两种不产生沉淀。选 B。

One sodium salt forms a precipitate with barium nitrate that persists in dilute nitric acid. Identify it from the list.

- A. Na₂CO₃
- B. Na₂SO₄
- C. NaNO₃
- D. NaCl

**B**　Acid removes a carbonate solid but leaves the sulfate precipitate intact. Choose B.

错误选项核对

- A　忽略酸溶性
- C　所有钡盐均沉淀
- D　混淆银盐检验

内容指纹 `501ae440aabca9987773fb1acd9e93d45f0c43e29d4915eb5a5790c7e89f171d`

### 第 1 组 · C-MATTER-004-V3 · 中等

在强酸性水溶液中，哪组离子能大量共存？

- A. Na⁺, K⁺, Cl⁻
- B. Na⁺, K⁺, OH⁻
- C. K⁺, Na⁺, CO₃²⁻
- D. Ag⁺, Na⁺, Cl⁻

**A**　钠钾离子和氯离子不会与酸反应或彼此沉淀，另几组有中和、放气或沉淀反应。选 A。

Which ions can coexist at appreciable concentrations in strongly acidic water?

- A. Na⁺, K⁺, Cl⁻
- B. Na⁺, K⁺, OH⁻
- C. K⁺, Na⁺, CO₃²⁻
- D. Ag⁺, Na⁺, Cl⁻

**A**　The alkali ions with chloride give no precipitate and do not consume acid. Choose A.

错误选项核对

- B　中和
- C　酸解
- D　氯化银析出

内容指纹 `e67b648bee8d5c282bf6b605fbc723b092ea3bc7db9285af8cb169b45ffc0c50`

### 第 2 组 · C-MATTER-004-V4 · 基础

等量的盐酸和氢氧化钾恰好中和，哪些离子直接结合成水？

- A. H⁺, OH⁻
- B. H⁺, Cl⁻
- C. K⁺, OH⁻
- D. K⁺, Cl⁻

**A**　强酸强碱在溶液中充分电离，氢离子与氢氧根结合生成水，钾和氯离子旁观。选 A。

Which ions combine directly to make water during exact neutralization of hydrochloric acid by potassium hydroxide?

- A. H⁺, OH⁻
- B. H⁺, Cl⁻
- C. K⁺, OH⁻
- D. K⁺, Cl⁻

**A**　Only hydrogen and hydroxide ions are consumed in the net neutralization. Choose A.

错误选项核对

- B　只选酸
- C　只选碱
- D　误选旁观离子

内容指纹 `ec7c76e188c089fc0ec72ed73aae88e3c86d223cc7c982a04fd9cdbabfbe8e17`

### 第 2 组 · C-MATTER-004-V5 · 中等

在仅含一种阴离子的无色钾盐溶液中，加入硝酸银产生白色沉淀，遇稀硝酸不溶。哪个阴离子符合？

- A. CO₃²⁻
- B. NO₃⁻
- C. Cl⁻
- D. I⁻

**C**　氯化银是难溶于稀硝酸的白色固体，碘化银呈黄色，碳酸银能与酸反应。选 C。

A colorless potassium salt contains one anion. Silver nitrate gives a white solid insoluble in dilute nitric acid. Which listed anion fits?

- A. CO₃²⁻
- B. NO₃⁻
- C. Cl⁻
- D. I⁻

**C**　Silver chloride is white and acid resistant unlike yellow iodide or acid soluble carbonate. Choose C.

错误选项核对

- A　忽略遇酸
- B　硝酸盐误判
- D　忽略颜色

内容指纹 `4f9a95b19bc4f9ed898ab8f27f70dbb6268b54c986c6e6282af8f558032fdf1c`

### 第 2 组 · C-MATTER-004-V6 · 中等

哪对离子在普通水溶液中会因形成难溶氢氧化物而无法大量共存？

- A. Na⁺, OH⁻
- B. K⁺, NO₃⁻
- C. Ba²⁺, SO₄²⁻
- D. Cu²⁺, OH⁻

**D**　铜离子遇氢氧根可形成蓝色氢氧化铜沉淀，硫酸钡虽难溶但不属于氢氧化物。选 D。

Select two ions whose coexistence is limited specifically by hydroxide precipitation.

- A. Na⁺, OH⁻
- B. K⁺, NO₃⁻
- C. Ba²⁺, SO₄²⁻
- D. Cu²⁺, OH⁻

**D**　Copper hydroxide precipitates whereas barium sulfate is a different class of solid. Choose D.

错误选项核对

- A　碱溶解性错误
- B　硝酸盐误判
- C　忽略产物种类

内容指纹 `ed3f5d7b5da5075ea214b90fcc5ae02040452e5b9f745aeeec44a4f7eadd3b7c`

## 化学 · C-THEORY-001 原子结构与元素周期律

### 第 1 组 · C-THEORY-001-V1 · 基础

某中性原子电子分层排布为 2、8、7，处于第几周期？

- A. 2
- B. 3
- C. 7
- D. 17

**B**　主族原子的周期数对应已占用的电子层数，数出三层即可判断。选 B。

Locate a neutral atom in the periodic table by row if its electrons are distributed as 2, 8, 7.

- A. 2
- B. 3
- C. 7
- D. 17

**B**　Count occupied shells rather than valence or total electrons. Choose B.

错误选项核对

- A　漏最外层
- C　取价电子
- D　取电子总数

内容指纹 `4f3727c783cd639227aff745124519f679dd3336dca0f9e8d3daf965dc750d76`

### 第 1 组 · C-THEORY-001-V2 · 中等

第三周期元素 Na、Mg、Al 中，按常见原子半径变化规律，从大到小如何排列？

- A. Al > Mg > Na
- B. Mg > Na > Al
- C. Na > Mg > Al
- D. Na > Al > Mg

**C**　同周期电子层数相同，随核电荷增加，对外层电子的有效吸引增强，半径减小。选 C。

For Na, Mg and Al in the third period choose the order of decreasing atomic radius.

- A. Al > Mg > Na
- B. Mg > Na > Al
- C. Na > Mg > Al
- D. Na > Al > Mg

**C**　Greater effective nuclear attraction across these metals contracts the electron cloud. Choose C.

错误选项核对

- A　趋势相反
- B　镁位置错误
- D　铝镁颠倒

内容指纹 `c6321edd9bb1db39942838566f5dd15f56f455ac8a2dff39d87dd56ccfcf248f`

### 第 1 组 · C-THEORY-001-V3 · 中等

哪一对微粒具有相同的核外电子数？

- A. Na, Ne
- B. Na⁺, Ne
- C. Mg, Na⁺
- D. Cl⁻, Ne

**B**　钠原子失去一个电子后与氖相同，比较离子时必须计入电荷。选 B。

Which pair has equal electron counts?

- A. Na, Ne
- B. Na⁺, Ne
- C. Mg, Na⁺
- D. Cl⁻, Ne

**B**　Sodium loses one electron to become isoelectronic with neon. Choose B.

错误选项核对

- A　忽略钠的电荷
- C　镁未失电子
- D　电子层误判

内容指纹 `11a50cee55d5df1f5e122879377c78c3fcd14ded01423bd6a2ffe06781f2c08d`

### 第 2 组 · C-THEORY-001-V4 · 基础

核电荷数 12 的中性原子，最外层有几个电子？

- A. 12
- B. 2
- C. 3
- D. 8

**B**　电子先排满第一和第二层共十个，余下电子进入第三层成为最外层电子。选 B。

For a neutral atom of nuclear charge number 12, how many outer electrons are present?

- A. 12
- B. 2
- C. 3
- D. 8

**B**　After filling the first two shells the remaining electrons occupy the outer shell. Choose B.

错误选项核对

- A　总数误判
- C　层数误判
- D　次外层误判

内容指纹 `899679b213ab62770cd736269078344c305e8397e655b06250cfbf06e0cb79f3`

### 第 2 组 · C-THEORY-001-V5 · 中等

同主族的 Li、Na、K 中，哪一个原子的最外层电子最容易失去？

- A. K
- B. Na
- C. 相同
- D. Li

**A**　向下电子层数增加，屏蔽增强，钾原子的价电子受到的束缚最弱。选 A。

Of Li, Na and K in the same group which atom loses its outer electron most readily?

- A. K
- B. Na
- C. Equal tendency
- D. Li

**A**　Additional shielding down the group makes the potassium valence electron easiest to remove. Choose A.

错误选项核对

- B　取中间元素
- C　价电子数相同即等效
- D　只看核电荷

内容指纹 `85878454f8718e07f655f6398d6836e5719262f4245fc578b5dba9ccafddc3b8`

### 第 2 组 · C-THEORY-001-V6 · 中等

某元素形成带两个正电荷的离子后有 10 个电子。原子核内质子数是多少？

- A. 20
- B. 12
- C. 8
- D. 10

**B**　离子的净正电荷来自质子数多于电子数，将所缺电子数加回即可。选 B。

An ion has two positive charges and 10 electrons. How many protons are in its nucleus?

- A. 20
- B. 12
- C. 8
- D. 10

**B**　The proton count exceeds the electron count by the positive charge number. Choose B.

错误选项核对

- A　倍乘电荷
- C　误当阴离子
- D　忽略净电荷

内容指纹 `26f8890718590c6118351688c194ffcdb808662a5b869884b25f66dba237819d`

## 化学 · C-THEORY-002 化学键与分子间作用力

### 第 1 组 · C-THEORY-002-V1 · 基础

下列晶体中主要由正负离子间静电作用维系的是哪一种？

- A. NaCl
- B. 金刚石
- C. 干冰
- D. 铜

**A**　氯化钠晶格由正负离子构成，另外三项分别是共价网络、分子晶体和金属。选 A。

Which crystal is held together predominantly by attraction between oppositely charged ions?

- A. NaCl
- B. Diamond
- C. Dry ice
- D. Copper

**A**　Sodium chloride has an ionic lattice unlike the network solid, molecular solid and metal. Choose A.

错误选项核对

- B　混淆共价网络
- C　混淆分子晶体
- D　误认金属键

内容指纹 `33a801ad87ef7d1bb57a83e0cb3d7769777da46ef4827a4a60ff969cfb99cde7`

### 第 1 组 · C-THEORY-002-V2 · 中等

下列物质中哪一种同时含有离子键和共价键？

- A. NaCl
- B. NaOH
- C. CO₂
- D. O₂

**B**　钠离子与氢氧根之间是离子作用，氢氧根内部氧和氢之间是共价键。选 B。

Identify the solid where an ion contains an internal shared electron pair and the lattice also features ionic attraction.

- A. NaCl
- B. NaOH
- C. CO₂
- D. O₂

**B**　There is electrostatic binding of the ions and a shared pair within the polyatomic anion. Choose B.

错误选项核对

- A　只有离子键
- C　分子极性与键混淆
- D　只有非极性键

内容指纹 `bc0cb54e7f024ddca81304ef92c7ce3131aa759665cfea3a4a40561cf4a39013`

### 第 1 组 · C-THEORY-002-V3 · 中等

液态水沸腾但没有分解，主要克服哪类作用？

- A. 核力
- B. 分子内共价键
- C. 分子间作用力
- D. 金属键

**C**　水分子进入气相时需要克服分子之间的吸引，包括氢键，分子本身仍保持完整。选 C。

When pure water boils without decomposing which interactions are primarily overcome?

- A. Nuclear forces
- B. Internal covalent bonds
- C. Intermolecular attractions
- D. Metallic bonds

**C**　Hydrogen bonding between molecules weakens as intact molecules enter the vapor. Choose C.

错误选项核对

- A　混淆尺度
- B　物态变为断键
- D　键类型错误

内容指纹 `5284759c97fd74f4d466dc5a63a786004244fb5cacd359425710128064aa619a`

### 第 2 组 · C-THEORY-002-V4 · 基础

哪一种物质的分子中只含非极性共价键？

- A. NH₃
- B. N₂
- C. H₂O
- D. HCl

**B**　氮气中两个相同的氮原子对共用电子的吸引相同，键没有永久极性。选 B。

In which molecule do identical nuclei attract every bonding pair equally?

- A. NH₃
- B. N₂
- C. H₂O
- D. HCl

**B**　Identical nitrogen atoms share bonding electrons symmetrically. Choose B.

错误选项核对

- A　氮氢键误判
- C　水分子混淆
- D　异核键混淆

内容指纹 `0fbd871413ab5e4356e3e04d8b8884c5de513c66d92d92ae6246c76cfff5424e`

### 第 2 组 · C-THEORY-002-V5 · 中等

二氧化碳分子整体无极性却含极性键，原因是什么？

- A. 直线对称使键偶极抵消
- B. 分子为折线形
- C. 只含同种原子
- D. 存在离子晶格

**A**　两个碳氧键极性相同而方向相反，线形结构使整个分子的偶极矩为零。选 A。

Why is carbon dioxide nonpolar overall despite its polar bonds?

- A. Linear symmetry cancels bond dipoles
- B. The molecule is bent
- C. It has identical atoms only
- D. It forms an ionic lattice

**A**　Equal bond dipoles point in opposite directions along one straight line. Choose A.

错误选项核对

- B　照搬水的构型
- C　忽略碳氧差异
- D　离子模型误用

内容指纹 `dad2cb1439648df32d6ab5e04b242b437df4def74ec59dc63364a8961da8eed7`

### 第 2 组 · C-THEORY-002-V6 · 中等

与硫化氢相比，水的沸点明显偏高，主要与什么有关？

- A. 水分子间氢键
- B. 水是离子晶体
- C. 水含金属原子
- D. 水的摩尔质量更大

**A**　氧对电子有较强吸引能力，水分子间能形成较强氢键，使汽化需要更多能量。选 A。

What mainly explains the unusually high boiling point of water relative to hydrogen sulfide?

- A. Hydrogen bonds between water molecules
- B. Water is ionic
- C. Water contains metal atoms
- D. Greater molar mass of water

**A**　A network of strong hydrogen bonds raises the energy cost of vaporizing water. Choose A.

错误选项核对

- B　误判物质结构
- C　元素类别错误
- D　摩尔质量判断反了

内容指纹 `8489c62690f169bd83d8f9fe1df175fe58e21862604170dfb108f4d88f066e85`

## 化学 · C-THEORY-003 化学反应速率与平衡

### 第 1 组 · C-THEORY-003-V1 · 基础

反应物浓度在 15 s 内由 1.4 mol/L 降到 0.8 mol/L，求其平均消耗速率。

- A. 0.0533 mol/(L·s)
- B. 0.6 mol/(L·s)
- C. -0.04 mol/(L·s)
- D. 0.04 mol/(L·s)

**D**　消耗速率取浓度下降量的正值除以反应用时，(1.4-0.8)÷15 = 0.04 mol/(L·s)。选 D。

A reading of 1.4 mol/L becomes 0.8 mol/L after 15 s. How rapidly was the reactant consumed on average?

- A. 0.0533 mol/(L·s)
- B. 0.6 mol/(L·s)
- C. -0.04 mol/(L·s)
- D. 0.04 mol/(L·s)

**D**　Use initial minus final molarity per second of observation. (1.4-0.8)÷15 = 0.04 mol/(L·s). Choose D.

错误选项核对

- A　直接用末浓度
- B　只求变化量
- C　取负值

内容指纹 `55e7692dd5e4f115a559b9020e2d9a530e565d8569100cab4fc51459de81b778`

### 第 1 组 · C-THEORY-003-V2 · 中等

恒温压缩平衡气体 N₂ + 3H₂ ⇌ 2NH₃，平衡向哪边移动？

- A. 向生成氨一侧
- B. 不移动
- C. 向分解氨一侧
- D. 反应停止

**A**　生成氨的方向使气体总物质的量减少，压缩使平衡向该方向移动。选 A。

At fixed temperature compress an equilibrium mixture N₂ + 3H₂ ⇌ 2NH₃. What shift follows?

- A. Toward ammonia
- B. No shift
- C. Toward decomposition
- D. Reaction stops

**A**　Making ammonia uses more gaseous molecules than it creates so this direction partly counters compression. Choose A.

错误选项核对

- B　忽略系数
- C　数气体种类
- D　把平衡当静止

内容指纹 `b4d7a04c43e3c232b2899db9a32bc7bbe3104478564bbb2f2ad01b483271b160`

### 第 1 组 · C-THEORY-003-V3 · 中等

一个可逆反应的正向放热，保持体积不变升温，重新平衡时更有利于哪一方向？

- A. 正反应
- B. 两向都停止
- C. 逆反应
- D. 始终不移动

**C**　升温有利于消耗热量的吸热方向，该反应的逆向为吸热反应。选 C。

Heating a reversible system at fixed volume favors which direction if the forward reaction releases heat?

- A. Forward
- B. Both stop
- C. Reverse
- D. Always unchanged

**C**　The endothermic reverse route consumes heat and is favored on warming. Choose C.

错误选项核对

- A　放热方向误解
- B　动态平衡误解
- D　忽略温度

内容指纹 `7e0a120c75de2166500f3985f2e546c7022be530af865a818ad2e6282b02b675`

### 第 2 组 · C-THEORY-003-V4 · 基础

产物浓度从 0.1 mol/L 增至 0.55 mol/L 用时 5 s，平均生成速率多大？

- A. -0.09 mol/(L·s)
- B. 0.09 mol/(L·s)
- C. 0.45 mol/(L·s)
- D. 0.11 mol/(L·s)

**B**　产物的浓度增量应减去原有浓度，再平摊到每秒，(0.55-0.1)÷5 = 0.09 mol/(L·s)。选 B。

Over 5 s product concentration grows from 0.1 mol/L to 0.55 mol/L. Find the average formation rate.

- A. -0.09 mol/(L·s)
- B. 0.09 mol/(L·s)
- C. 0.45 mol/(L·s)
- D. 0.11 mol/(L·s)

**B**　Use the increase above the starting concentration per second. (0.55-0.1)÷5 = 0.09 mol/(L·s). Choose B.

错误选项核对

- A　取负值
- C　只求变化量
- D　直接用末浓度

内容指纹 `e0418430b4b05800b7e4de7032515dfca4ba1652644d979e3e2197e7e756952b`

### 第 2 组 · C-THEORY-003-V5 · 中等

恒温缩小容器体积，对平衡 H₂(g) + I₂(g) ⇌ 2HI(g) 有什么影响？

- A. 平衡常数变大
- B. 只向右移动
- C. 平衡不移动
- D. 只向左移动

**C**　两侧气体计量数之和相等，压缩对两侧的浓度乘积影响相同，反应商不变。选 C。

A smaller vessel at unchanged temperature is used for H₂(g) + I₂(g) ⇌ 2HI(g) initially at equilibrium. Predict the result.

- A. Equilibrium constant increases
- B. Shifts right
- C. Position unchanged
- D. Shifts left

**C**　Both sides scale by the same concentration factor because gas mole totals match. Choose C.

错误选项核对

- A　常数受压强改变
- B　认为加压总向右
- D　按物质种类判断

内容指纹 `f51221c9b7793dbf0911d65f83204bcbc7edf3b3b308600ac16f9a848de8b458`

### 第 2 组 · C-THEORY-003-V6 · 中等

在恒温密闭容器中，已达到平衡的可逆反应加入合适催化剂，哪项改变？

- A. 平衡常数增大
- B. 正逆反应速率都增大
- C. 最终产率升高
- D. 只有正向加快

**B**　催化剂为两个方向提供活化能较低的路径，不改变平衡常数或平衡组成。选 B。

An effective catalyst is introduced at equilibrium in a closed vessel at constant temperature. What changes?

- A. Equilibrium constant rises
- B. Both rates rise
- C. Equilibrium yield rises
- D. Only forward rate rises

**B**　Catalysis offers a lower barrier in both directions without shifting the equilibrium composition. Choose B.

错误选项核对

- A　热力学与动力学混淆
- C　误判产率
- D　单向催化

内容指纹 `a9bf1366983fe6adf3d28857b68d0ec05ada6fe9fc7c9932446518ea819d48da`

## 化学 · C-THEORY-004 电解质溶液理论

### 第 1 组 · C-THEORY-004-V1 · 基础

下列溶质中哪种在水中只有部分分子电离？

- A. 乙酸
- B. 硝酸
- C. 氯化钠
- D. 葡萄糖

**A**　乙酸是弱酸，溶液中存在未电离分子与离子之间的动态平衡。选 A。

Which solute ionizes only partially in water?

- A. Acetic acid
- B. Nitric acid
- C. Sodium chloride
- D. Glucose

**A**　Most acid remains molecular because proton donation to water is incomplete. Choose A.

错误选项核对

- B　强酸
- C　可溶盐
- D　非电解质

内容指纹 `2a9fd59e7c75c7a8aec4eacec93a3d02b7473a15aa1e8c74971c62382eb9d975`

### 第 1 组 · C-THEORY-004-V2 · 中等

同温下等物质的量浓度的稀盐酸和稀乙酸，哪项正确？

- A. 两者均中性
- B. 两者 pH 必相等
- C. 盐酸的 pH 更低
- D. 乙酸的 pH 更低

**C**　盐酸充分电离而乙酸仅部分电离，前者氢离子浓度更大，对应更低的酸碱度数值。选 C。

Compare dilute hydrochloric and acetic acids at the same molarity and temperature.

- A. Both are neutral
- B. The pH values must match
- C. Hydrochloric acid has lower pH
- D. Acetic acid has lower pH

**C**　More extensive ionization supplies more hydrogen ions in the strong acid giving a smaller pH. Choose C.

错误选项核对

- A　无视酸性
- B　等浓度等酸性
- D　酸性反判

内容指纹 `af8cd6f13ad3ff22f7fb66bf9fc8b040b2e3c59bfe34e05e171e8b9ac9c246bd`

### 第 1 组 · C-THEORY-004-V3 · 中等

常温下哪种盐的水溶液因阴离子水解而呈碱性？

- A. KCl
- B. CH₃COONa
- C. NaNO₃
- D. NH₄Cl

**B**　乙酸根能接受水提供的质子并使氢氧根增多，钠离子几乎不水解。选 B。

At room temperature which dissolved salt gives a basic solution by anion hydrolysis?

- A. KCl
- B. CH₃COONa
- C. NaNO₃
- D. NH₄Cl

**B**　Acetate accepts protons from water and increases hydroxide concentration. Choose B.

错误选项核对

- A　强酸强碱盐
- C　钠盐必碱性
- D　阳离子水解

内容指纹 `05ff4030a97bc9e9dcd317e68174de35f5352943fb7cb4baa8433965ae07270d`

### 第 2 组 · C-THEORY-004-V4 · 基础

哪一种物质在熔融时可依靠自由移动的离子导电，固态时离子位置固定？

- A. 蔗糖
- B. KCl
- C. 铜
- D. 石墨

**B**　氯化钾晶格熔化后离子可以自由移动，导电粒子不是金属中的自由电子。选 B。

Which material conducts by mobile ions when molten but has ions fixed in place as a solid?

- A. Sucrose
- B. KCl
- C. Copper
- D. Graphite

**B**　The charged constituents become mobile only after the ordered solid breaks up. Choose B.

错误选项核对

- A　分子晶体
- C　电子导电
- D　石墨导电机制

内容指纹 `5d08fb75320926264d5306da18ef7bcc947ad96dfcf8b1cc6221808d31c6ac95`

### 第 2 组 · C-THEORY-004-V5 · 中等

恒温下向稀乙酸溶液加入少量乙酸钠固体并溶解，忽略体积变化，乙酸电离程度如何变化？

- A. 变为完全电离
- B. 减小
- C. 增大
- D. 不变

**B**　盐提供的乙酸根是电离平衡中的共同离子，使平衡移向未电离乙酸分子一侧。选 B。

Add a little solid sodium acetate to dilute acetic acid without changing temperature or volume appreciably. Predict the effect on acid dissociation.

- A. Reaches full ionization
- B. Decreases
- C. Increases
- D. Unchanged

**B**　Extra acetate shifts dissociation toward molecular acid by the common ion effect. Choose B.

错误选项核对

- A　把弱酸当强酸
- C　平衡方向错误
- D　忽略同离子

内容指纹 `713029474ab3bf1df30f435f1ae75ad8b20eb71af90cbd4426902389f8bf4623`

### 第 2 组 · C-THEORY-004-V6 · 中等

氯化铵水溶液呈酸性的主要原因是什么？

- A. 氯离子生成强酸
- B. 铵根水解
- C. 铵盐不电离
- D. 水不再电离

**B**　铵根向水传递质子使水合氢离子增加，氯离子对酸碱度影响很小。选 B。

What chiefly accounts for acidity in aqueous ammonium chloride?

- A. Chloride produces strong acid
- B. Ammonium hydrolysis
- C. The salt does not dissociate
- D. Water stops ionizing

**B**　Ammonium transfers a proton to water while chloride contributes negligible acidity. Choose B.

错误选项核对

- A　归因阴离子
- C　混淆水解电离
- D　否定水的平衡

内容指纹 `da6567ab98fb3f292f71ea33faaf8f089db26536b451d8d7027ef700c4a175a4`

## 化学 · C-EXP-001 实验室安全与仪器使用

### 第 1 组 · C-EXP-001-V1 · 基础

为量取大约 36 mL 水，现有以下量筒，应选哪种容量以便一次量取且读数较精细？

- A. 50 mL
- B. 100 mL
- C. 500 mL
- D. 25 mL

**A**　一次量取需量程覆盖目标体积，在可用的量筒中选择最接近的较小量程。选 A。

To measure approximately 36 mL water in one pour choose the smallest adequate graduated cylinder.

- A. 50 mL
- B. 100 mL
- C. 500 mL
- D. 25 mL

**A**　Select the lowest available capacity that still accommodates the target. Choose A.

错误选项核对

- B　量程偏大
- C　过大量程
- D　量程不足

内容指纹 `afdf0ea7da363934efcd061729151136571b16738d3e6fcdfd308f00dd42e977`

### 第 1 组 · C-EXP-001-V2 · 中等

量筒中的水形成凹液面，从正面水平读数，哪处对应记录值？

- A. 液面最低点
- B. 液体体积的一半
- C. 两侧最高点
- D. 上下平均高度

**A**　凹液面以弯月面最低处为准，视线与该处水平可以避免视差。选 A。

For water in a graduated cylinder viewed level from the front, what marks the reading?

- A. Bottom of the meniscus
- B. Half the liquid height
- C. Highest edges
- D. Mean height

**A**　Read the lowest point of the concave surface at eye level to avoid parallax. Choose A.

错误选项核对

- B　液柱中点误判
- C　液面形状混淆
- D　随意平均

内容指纹 `a7a326121847f87be8645e49cce6007d584ca97822278342c7614120691ac69d`

### 第 1 组 · C-EXP-001-V3 · 中等

滴定管刻度向下增大，起始读数 1.35 mL，终读数 19.75 mL，无气泡，放出的体积是多少？

- A. 18.4 mL
- B. 21.1 mL
- C. -18.4 mL
- D. 19.75 mL

**A**　滴定管两次读数之差表示流出液体体积，刻度方向决定用终值减初值，19.75-1.35 = 18.4 mL。选 A。

A bubble-free burette is marked with larger numbers below smaller ones. The level moves from 1.35 mL to 19.75 mL. Calculate the volume dispensed.

- A. 18.4 mL
- B. 21.1 mL
- C. -18.4 mL
- D. 19.75 mL

**A**　Subtract the initial scale value from the final burette reading. 19.75-1.35 = 18.4 mL. Choose A.

错误选项核对

- B　读数相加
- C　差值反向
- D　只取终值

内容指纹 `dd6b9e8610e44c8e703f772c20d674eb1723e5abe4a4b41cc4e1a8eb0795582d`

### 第 2 组 · C-EXP-001-V4 · 基础

实验记录要求将溶液定容到 250 mL，哪件器具能利用单一标线准确确定最终体积？

- A. 容量瓶
- B. 蒸发皿
- C. 烧杯
- D. 试管

**A**　容量瓶标线对应规定温度下的确定容积，烧杯刻度只可粗估体积。选 A。

Which item uses a single calibration mark to prepare a solution to a final volume of 250 mL?

- A. Volumetric flask
- B. Evaporating dish
- C. Beaker
- D. Test tube

**A**　The flask is calibrated to contain one specified volume at the stated temperature. Choose A.

错误选项核对

- B　用途混淆
- C　粗略刻度误判
- D　反应容器误判

内容指纹 `befc24b5af93fb4dcb00e332be84a8cc740faf674aa2f300e80bba73cac2640e`

### 第 2 组 · C-EXP-001-V5 · 中等

量筒刻度由下向上增大，眼睛高于水面向下读数，结果与实际值相比如何？

- A. 偏小
- B. 相同
- C. 必为零
- D. 偏大

**D**　从上方看时，视线在近侧刻度处高于液面最低点，对应的体积读数偏大。选 D。

A cylinder scale increases upward on the near wall. If viewed from above the water level, how does the reading compare with the true volume?

- A. Too low
- B. Identical
- C. Always zero
- D. Too high

**D**　The line of sight crosses the near scale above the actual meniscus level. Choose D.

错误选项核对

- A　俯仰颠倒
- B　忽略视差
- C　量程混淆

内容指纹 `5ce82cdff99c83dfbd34ffe87387c4a5164b50bdbdd0233cd2dd8b5ff709cde7`

### 第 2 组 · C-EXP-001-V6 · 中等

量筒先盛水 32 mL，放入完全浸没且不溶的石块后读数 49 mL，气泡已排除，石块体积为多少？

- A. 17 mL
- B. -17 mL
- C. 49 mL
- D. 81 mL

**A**　石块排开的水等于其浸没体积，读出液面上升对应的体积差，49-32 = 17 mL。选 A。

Water in a cylinder rises from 32 mL to 49 mL when an insoluble stone is submerged without trapped air. What volume does the stone occupy?

- A. 17 mL
- B. -17 mL
- C. 49 mL
- D. 81 mL

**A**　Displaced water measures the entire submerged solid by the change in level. 49-32 = 17 mL. Choose A.

错误选项核对

- B　差值反向
- C　只取终值
- D　读数相加

内容指纹 `c9fcaf89b96debff460d38756667688fdfe107ea6f01db002a2b6432574f71ce`

## 化学 · C-EXP-002 常见气体制备与检验

### 第 1 组 · C-EXP-002-V1 · 基础

气体不与水反应且在水中极难溶，若要减少混入空气，以下哪种收集思路合适？

- A. 先混入空气
- B. 排水集气
- C. 用滤纸分离
- D. 敞口静置

**B**　利用气体占据原来水的位置，可减小与空气混合的机会，难溶性保证损失较小。选 B。

A gas barely dissolves in water and does not react with it. Which collection principle best limits air contamination?

- A. Premix with air
- B. Water displacement
- C. Use filter paper
- D. Leave open to air

**B**　Replacing water limits contact with air and little gas is lost to dissolution. Choose B.

错误选项核对

- A　违背纯度要求
- C　过滤不能分气
- D　空气会扩散

内容指纹 `e666a55f213304854f77ec8035be8ba3b3c7b68e5015263d3601856b4d9dd364`

### 第 1 组 · C-EXP-002-V2 · 中等

已知气体只可能为氧气、氮气或二氧化碳。少量气体使澄清石灰水出现白色浑浊，判断气体。

- A. 三者均可
- B. 二氧化碳
- C. 氮气
- D. 氧气

**B**　候选中只有二氧化碳与石灰水生成难溶的碳酸钙，少量时出现白色浑浊。选 B。

A sample can only be oxygen, nitrogen or carbon dioxide. A small portion turns clear limewater cloudy. Identify it.

- A. All three fit
- B. Carbon dioxide
- C. Nitrogen
- D. Oxygen

**B**　The cloud is insoluble calcium carbonate so a carbon bearing gas is necessary. Choose B.

错误选项核对

- A　忽略候选范围
- C　氮气反应性误判
- D　误用助燃性质

内容指纹 `44d0b26f1e7b4f7c13186e3ce0f7bf85fa9bd27212b0aa70569c0bd312ee39c0`

### 第 1 组 · C-EXP-002-V3 · 中等

用排水法收集氧气的实验记录中，第一瓶气体纯度比后面低。装置开始时充满空气，最可能的原因是什么？

- A. 氧气分子变重
- B. 水完全变成氧气
- C. 装置原有空气混入
- D. 气体都不扩散

**C**　最初排出的气体包含原先滞留在装置内的空气，导致首瓶氧气纯度降低。选 C。

When oxygen is collected over water the first jar is less pure. The apparatus initially held air. What explains the observation?

- A. Oxygen became heavier
- B. All water became oxygen
- C. Residual air entered the jar
- D. Gases never diffuse

**C**　Gas leaving first carries some of the air already in the apparatus. Choose C.

错误选项核对

- A　分子质量误判
- B　来源无依据
- D　否认扩散

内容指纹 `0a38776f0712032f25e1a96c005dc4df9ee684cc5645b96b83412852c4d336ee`

### 第 2 组 · C-EXP-002-V4 · 基础

气体比空气轻且极易溶于水，在排空气和排水两类常规收集方法中，哪种原理合适？

- A. 水中溶解后直接读气体体积
- B. 气体上升排出下方空气
- C. 排水
- D. 气体下沉排出上方空气

**B**　溶解性使排水法不合适，密度较小的气体上升，空气向下离开容器。选 B。

A gas is lighter than air and highly soluble in water. Which conventional displacement principle fits?

- A. Read gas volume after dissolution
- B. Rising gas pushes air downward
- C. Water displacement
- D. Sinking gas pushes air upward

**B**　High solubility rules out water and the lighter gas rises above the displaced air. Choose B.

错误选项核对

- A　溶液体积当气量
- C　忽略溶解
- D　密度方向颠倒

内容指纹 `224ad9653636096449950cd970702e9785f7f6b653208aff304ff6b8dd8a2b86`

### 第 2 组 · C-EXP-002-V5 · 中等

气体甲与乙分别为氧气和二氧化碳中的一种。记录显示带火星木条在甲中复燃，乙使石灰水变浑浊。甲具有什么性质？

- A. 自身一定可燃
- B. 一定极易溶于水
- C. 支持燃烧
- D. 使石灰水变浑浊

**C**　复燃记录说明甲支持木条燃烧，这与气体本身能否燃烧属于不同性质。选 C。

Samples A and B are oxygen and carbon dioxide in some order. A glowing splint rekindles in A and B clouds limewater. What property of A is shown?

- A. Must itself be flammable
- B. Must be very soluble
- C. Supports combustion
- D. Clouds limewater

**C**　Rekindling indicates that the gas sustains burning of the splint and does not show that the gas is fuel. Choose C.

错误选项核对

- A　助燃和可燃混淆
- B　推断溶解性
- D　错配样品

内容指纹 `80dc32827235afe49952f458a344a78bc41ad13e482e0bd694dc3242ec96461f`

### 第 2 组 · C-EXP-002-V6 · 中等

某无泄漏装置收集一种不与水反应但能部分溶于水的气体，测得气体体积低于同温同压理论值，忽略水蒸气。何种解释成立？

- A. 部分气体留在水中
- B. 压强一定升高
- C. 气体总质量增大
- D. 分子自动消失

**A**　溶入水的部分不计入收集的气相体积，所以测得的体积会小于理论产气体积。选 A。

A leak-free setup collects a partially water soluble inert gas over water. Dry volume is below prediction at matched temperature and pressure. Why?

- A. Some gas stays dissolved
- B. Pressure must increase
- C. Gas mass increases
- D. Molecules vanish

**A**　Only particles outside the liquid contribute to the collected volume. Choose A.

错误选项核对

- B　忽略等压
- C　质量无故改变
- D　违反守恒

内容指纹 `5d0d8a8070c88f685afbd9040c40457d3435b0d0478efc88e8cbe6e7d96a48d6`

## 化学 · C-EXP-003 物质分离提纯方法

### 第 1 组 · C-EXP-003-V1 · 基础

盐水中悬有不溶性细沙，想先得到澄清盐水，应采用什么方法？

- A. 蒸干
- B. 过滤
- C. 分液
- D. 直接冷却

**B**　沙粒可以被滤纸截留，溶解的盐随水通过过滤层，滤液仍是盐水。选 B。

Insoluble sand is suspended in brine. Which step first yields clear brine?

- A. Evaporation to dryness
- B. Filtration
- C. Separating funnel
- D. Cooling alone

**B**　Sand stays on the filter while dissolved salt passes with water. Choose B.

错误选项核对

- A　失去水
- C　非互不相溶液体
- D　无法去沙

内容指纹 `5697aeff076fb2742da4146c82d150042f93ef7c0f8a4728987b06dd7a8a43c4`

### 第 1 组 · C-EXP-003-V2 · 中等

要用第二种液体从水溶液中萃取某溶质，哪组性质最合适？

- A. 与目标物发生分解反应
- B. 不溶解目标物
- C. 与水分层且更易溶解溶质
- D. 与水任意互溶

**C**　萃取依靠溶质在不互溶的两相中分配，目标物应更易进入萃取相且保持不变。选 C。

Which pair of solvent properties favors extracting a solute from water into a second liquid?

- A. Destroys the solute
- B. Cannot dissolve the solute
- C. Separate layer and greater solute affinity
- D. Fully miscible with water

**C**　Partition into a distinct phase requires favorable solubility without consuming the target. Choose C.

错误选项核对

- A　破坏目标物
- B　无分配驱动力
- D　不能分层

内容指纹 `52789281fb15c8e35c7affd3762ea71b1e268fbc35200f439a09161fbe0e2311`

### 第 1 组 · C-EXP-003-V3 · 中等

某盐在热水中的饱和液含水 100 g、盐 62 g，冷却后每 100 g 水只能溶 26 g 盐，无水分损失，析出无水盐多少？

- A. 88 g
- B. 36 g
- C. 26 g
- D. 62 g

**B**　冷却后溶剂质量不变，原有溶质减去低温下仍能溶解的部分即为晶体，62-26 = 36 g。选 B。

Start at saturation with 62 g dissolved in 100 g water. Cooling reduces the capacity to 26 g per 100 g water. No solvent escapes. Weigh the anhydrous solid that separates.

- A. 88 g
- B. 36 g
- C. 26 g
- D. 62 g

**B**　Subtract the amount still dissolved at low temperature from the original salt mass. 62-26 = 36 g. Choose B.

错误选项核对

- A　比例计算错误
- C　取条件数值
- D　取原量

内容指纹 `2d53b0bc2902afbeafedb75f0a36652fef421205b98fe519624dc5a0d72204d6`

### 第 2 组 · C-EXP-003-V4 · 基础

想从食盐水回收液态纯水，需同时利用汽化和冷凝的操作是什么？

- A. 结晶取固体
- B. 普通过滤
- C. 蒸馏
- D. 静置

**C**　水蒸气冷凝后成为馏出液，非挥发性的食盐保留在原容器内。选 C。

To recover liquid water from a salt solution which operation combines vaporization with condensation?

- A. Crystallization of solid
- B. Simple filtration
- C. Distillation
- D. Settling

**C**　Boil off the water and collect it again as a liquid leaving salt in the original vessel. Choose C.

错误选项核对

- A　目标物误判
- B　溶质通过滤纸
- D　无沉降固体

内容指纹 `84053ea6e3c70131e7ff2e271d5d252620b5d2a5bab4e455a9d05eaed0567319`

### 第 2 组 · C-EXP-003-V5 · 中等

两种互不相溶、密度不同的液体已静置分层，想分别回收液体且不加热，应选哪件仪器？

- A. 容量瓶
- B. 分液漏斗
- C. 滤纸
- D. 蒸发皿

**B**　分液漏斗允许按密度分层后分别放出各液相，滤纸无法依靠粒径分开这两层。选 B。

Density has sorted two immiscible liquids into visible layers. Select the apparatus to drain them separately at room temperature.

- A. Volumetric flask
- B. Separating funnel
- C. Filter paper
- D. Evaporation dish

**B**　The stopcock allows separate recovery of liquid layers according to their positions. Choose B.

错误选项核对

- A　误用定容器具
- C　把液液当固液
- D　误用加热

内容指纹 `d73c8fd7ac0501f620a7fc09e229719f1e70f84cd0a61dada32541ccb5be3852`

### 第 2 组 · C-EXP-003-V6 · 中等

在同一温度下每 100 g 水可溶解 32 g 某盐。从足量饱和溶液蒸去 25 g 水，恢复原温度并达到平衡，析出无水盐多少？

- A. 25 g
- B. 32 g
- C. 128 g
- D. 8 g

**D**　温度相同则饱和浓度不变，析出量对应失去的水原本能溶解的盐，32×25÷100 = 8 g。选 D。

Solubility is 32 g per 100 g water. From ample saturated solution evaporate 25 g water then return to the original temperature at equilibrium. How much anhydrous salt crystallizes?

- A. 25 g
- B. 32 g
- C. 128 g
- D. 8 g

**D**　Scale solubility to the removed water because the remaining liquid is saturated at the original temperature. 32×25÷100 = 8 g. Choose D.

错误选项核对

- A　取条件数值
- B　取原量
- C　比例计算错误

内容指纹 `1ed15a55356190634ec8818a9a79b57475ce1abd4ad7fbb7f1dfbdfe155bc161`

## 化学 · C-EXP-004 工业化工流程分析

### 第 1 组 · C-EXP-004-V1 · 基础

某生产线每批理论能得到 80 kg 纯产品，实际得到 68 kg，产率是百分之几？

- A. 85
- B. 12
- C. 15
- D. 117.65

**A**　实际产量占理论产量的比例乘一百得到产率百分数，68÷80×100 = 85。选 A。

An industrial line has theoretical output 80 kg and recovers 68 kg of pure product. Calculate percentage yield.

- A. 85
- B. 12
- C. 15
- D. 117.65

**A**　Express recovered mass as a percentage of theoretical output. 68÷80×100 = 85. Choose A.

错误选项核对

- B　差值当百分数
- C　取损耗率
- D　分子分母倒置

内容指纹 `af6eab1263049f76ba2764a1899e2f0fc2b7a976ad3c76cbc58bd71313e9cf4a`

### 第 1 组 · C-EXP-004-V2 · 中等

某铁矿石 250 kg 中铁元素占 60%，冶炼时铁的回收率 90%，得到多少铁？

- A. 166.67 kg
- B. 150 kg
- C. 225 kg
- D. 135 kg

**D**　先求原矿所含铁的总量，再乘冶炼回收率得到实际回收质量，250×0.6×0.9 = 135 kg。选 D。

An ore batch of 250 kg contains 60% iron by mass. At 90% iron recovery how much iron is obtained?

- A. 166.67 kg
- B. 150 kg
- C. 225 kg
- D. 135 kg

**D**　Apply the recovery fraction to the iron content of the ore. 250×0.6×0.9 = 135 kg. Choose D.

错误选项核对

- A　运算方向错误
- B　忽略回收率
- C　忽略品位

内容指纹 `3354b1d288231005105211744690b4edf064bb79ede8f81ce2c21c80b4f2b7eb`

### 第 1 组 · C-EXP-004-V3 · 中等

某流程每次转化进入原料的 40%，未转化部分全部回到下一轮。最初投入 100 kg，两轮累计转化多少原料？

- A. 80 kg
- B. 36 kg
- C. 40 kg
- D. 64 kg

**D**　第二次仅处理第一轮剩余的原料，两次已转化质量相加得到累计值，100×0.4+60×0.4 = 64 kg。选 D。

A process converts 40% of each incoming feed and returns all unconverted material. From 100 kg initially what total feed is converted after two passes?

- A. 80 kg
- B. 36 kg
- C. 40 kg
- D. 64 kg

**D**　Add first pass conversion to conversion of the smaller recycled feed. 100×0.4+60×0.4 = 64 kg. Choose D.

错误选项核对

- A　按相同进料
- B　剩余转化混淆
- C　只算一轮

内容指纹 `469dd876e417a8ed819333e0cb0147567cf2debf91dcda7e87fec0bc968fb76f`

### 第 2 组 · C-EXP-004-V4 · 基础

制碱流程中纯产品实际产量为 108 kg，理论为 120 kg，该步产率的百分数是多少？

- A. 12
- B. 90
- C. 111.11
- D. 10

**B**　理论值为全部转化时的基准，求实际获得的部分在基准中所占百分比，108÷120×100 = 90。选 B。

A soda process actually delivers 108 kg pure product versus 120 kg theoretically. What percent yield is achieved?

- A. 12
- B. 90
- C. 111.11
- D. 10

**B**　Normalize actual soda production to the full conversion benchmark. 108÷120×100 = 90. Choose B.

错误选项核对

- A　差值当百分数
- C　分子分母倒置
- D　取损耗率

内容指纹 `ddf3275a0624b4878c755974c5ee98b000875b023d59ed108da1aae7e4620bd3`

### 第 2 组 · C-EXP-004-V5 · 中等

生产需要回收 96 kg 金属，原矿含该金属 40%，回收率 80%，至少需要多少原矿？

- A. 240 kg
- B. 30.72 kg
- C. 120 kg
- D. 300 kg

**D**　每单位原矿实际产出的金属比例是品位乘回收率，目标质量除以该比例得到原料需求，96÷(0.4×0.8) = 300 kg。选 D。

Production needs 96 kg of recovered metal. Ore contains 40% metal with 80% recovery. What minimum ore mass is needed?

- A. 240 kg
- B. 30.72 kg
- C. 120 kg
- D. 300 kg

**D**　Divide required metal by the recoverable fraction per unit of feed. 96÷(0.4×0.8) = 300 kg. Choose D.

错误选项核对

- A　忽略回收率
- B　运算方向错误
- C　忽略品位

内容指纹 `817798a8902b73bc3727d1b473e1cecd33619a2f45983f38b172e8af8436f4c6`

### 第 2 组 · C-EXP-004-V6 · 中等

循环生产中初始原料 200 kg，每轮有 25% 转化，余料全部回用，不另加原料，经过两轮后还有多少原料未转化？

- A. 150 kg
- B. 112.5 kg
- C. 87.5 kg
- D. 100 kg

**B**　每轮后保留未转化的比例，初始原料质量连续乘两次这个比例，200×0.75×0.75 = 112.5 kg。选 B。

Start with 200 kg of feed. Each pass converts 25% and all residue recirculates without fresh input. How much remains unconverted after two passes?

- A. 150 kg
- B. 112.5 kg
- C. 87.5 kg
- D. 100 kg

**B**　Apply the retained fraction twice to the initial mass. 200×0.75×0.75 = 112.5 kg. Choose B.

错误选项核对

- A　只算一轮
- C　剩余转化混淆
- D　按相同进料

内容指纹 `12e3a6d27e803d648c7dfa19694cb569c4edb2b5389340a590ebb1e84d380167`
