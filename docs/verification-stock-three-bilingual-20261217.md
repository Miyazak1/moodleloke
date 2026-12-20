# 三科独立验证题中英审阅稿

仅供本地工程验收与内容审核。三轮各三题，均为按项目考纲独立编写的候选稿。未经独立人工签审，未获正式发布资格。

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

全集有 37 个元素，子集 A 和 B 各有 8 个，交集含 4 个。求并集的补集大小。

- A. 25
- B. 49
- C. 37
- D. 12

**A**　先用容斥算出并集，再取补集，37−(8+8−4)=25。选 A。

A universe contains 37 elements. Subsets A and B each have 8 members and overlap in 4. How many are in neither set?

- A. 25
- B. 49
- C. 37
- D. 12

**A**　Correct for double counting before complementing, 37−(8+8−4)=25. Choose A.

错误选项核对

- B　误加并集
- C　直接取全集
- D　只求并集

内容指纹 `6c20d6986925994e7ad1d803c226ddc8b544e7e519ab24dd6c2c499a8a8e4bbb`

### 第 1 组 · M-SET-001-V3 · 中等

A 由满足 2 ≤ x ≤ 14 的所有整数组成，B 由满足 x ≥ 7 的所有整数组成。交集有多少个元素？

- A. 6
- B. 7
- C. 13
- D. 8

**D**　交集从较大下界数到较小上界，两端都计入，14-7+1 = 8。选 D。

A consists of all integers satisfying 2 ≤ x ≤ 14 and B of all integers satisfying x ≥ 7. How many integers are in their intersection?

- A. 6
- B. 7
- C. 13
- D. 8

**D**　Count from the larger lower bound to the smaller upper bound inclusively. 14-7+1 = 8. Choose D.

错误选项核对

- A　把两端都删掉
- B　漏计端点
- C　误计原区间范围

内容指纹 `16dd3e1c9dacc5b80245f237650a043368ccd7c045b58211065fdb45a63258c1`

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

**B**　Count all illustrated books, then include only unillustrated foreign-language books. 26+19-8 = 37. Choose B.

错误选项核对

- A　只计共同部分
- C　扣了两次交集
- D　未扣交集

内容指纹 `7049818b4b5d19195e16e5de2717412eaa3f6deece4d33967e5977a5e2c8b095`

### 第 2 组 · M-SET-001-V5 · 中等

共 52 张卡片，带星号的 11 张，带圆点的 9 张，同时带这两种记号的 3 张。两种记号都没有的有多少张？

- A. 35
- B. 52
- C. 17
- D. 69

**A**　先算至少有一种记号的卡片数，再排除，52−(11+9−3)=35。选 A。

Among 52 cards there are 11 stars and 9 dots, one of each at most per card. Exactly 3 cards show both symbols. Count the unmarked cards.

- A. 35
- B. 52
- C. 17
- D. 69

**A**　Remove the distinct marked cards from the deck, 52−(11+9−3)=35. Choose A.

错误选项核对

- B　取全集
- C　只计有记号的
- D　把有记号的加回

内容指纹 `cca65d263626a094df645edb0a973d71daa884a73add8495633b161bb555027d`

### 第 2 组 · M-SET-001-V6 · 中等

两个闭区间 [5,16] 和 [11,20] 的交集中有多少个整数？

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

内容指纹 `af8fe2696c3265a1ec5e17be0eeeb32c29d86110ef8b6102330cadeca90cb266`

### 第 3 组 · M-SET-001-V7 · 基础

两个班级兴趣组分别有 18 和 16 人，合计有 28 名不同成员。兼报两个组的有多少人？

- A. 6
- B. 34
- C. 12
- D. 10

**A**　重复登记的人数为 18+16−28=6。选 A。

Two clubs have 18 and 16 members, with 28 distinct members overall. How many joined both?

- A. 6
- B. 34
- C. 12
- D. 10

**A**　The excess in the two lists gives the intersection, 18+16−28=6. Choose A.

错误选项核对

- B　直接相加
- C　只减第二组
- D　只减第一组

内容指纹 `efc04b64a6579d186ec65d73177e3cb695f6126f3e80e808a69cd85002c1471c`

### 第 3 组 · M-SET-001-V8 · 中等

全集有 45 个元素，A 的补集有 19 个元素。若 B 是 A 的子集且有 8 个元素，A 中有多少个元素不属于 B？

- A. 34
- B. 26
- C. 18
- D. 11

**C**　先去掉 A 外的元素，再去掉 B 中的元素，45−19−8=18。选 C。

A universe has 45 elements and the complement of A has 19. If B is a subset of A with 8 elements, how many elements of A lie outside B?

- A. 34
- B. 26
- C. 18
- D. 11

**C**　Remove the complement and then the subset, giving 45−19−8=18. Choose C.

错误选项核对

- A　错误并入
- B　遗漏子集
- D　从补集减

内容指纹 `facb4974aaa7b98e6686267b1c0644544bd42a1be1d607398469718b880a6252`

### 第 3 组 · M-SET-001-V9 · 中等

整数 n 满足 −4<n≤9 且 −2≤n<5，其中偶数有几个？

- A. 2
- B. 7
- C. 3
- D. 4

**D**　重叠范围中只有 −2、0、2、4 符合偶数条件。选 D。

Restrict n to even numbers. What is the size of the overlap of −4<n≤9 with −2≤n<5?

- A. 2
- B. 7
- C. 3
- D. 4

**D**　The even entries in the overlap are −2, 0, 2 and 4. Choose D.

错误选项核对

- A　只算正偶数
- B　计入奇数
- C　漏掉零

内容指纹 `a2892b26143e8af989e14a691acbbfdb63e680e21243b14223b1440b4fa3d3f4`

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

For 31 − 3 x < 10, what is the least integer solution?

- A. 6
- B. 8
- C. 11
- D. 7

**B**　Division by a negative reverses the inequality. Move one integer past the strict boundary. (31-10)÷3+1 = 8. Choose B.

错误选项核对

- A　方向错误
- C　忽略目标余量
- D　把边界计入

内容指纹 `089703aac0c70389850d302ecc433ce4ace3e2a2d97eaaa50fab876e57c514fb`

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

### 第 3 组 · M-INEQ-001-V7 · 基础

不等式 7x−4≥31 的最小整数解是多少？

- A. 5
- B. 4
- C. 6
- D. 35

**A**　加回常数后下界为 (31+4)÷7=5，允许取等号。选 A。

On the number line, which whole number is the leftmost solution of 7x−4≥31?

- A. 5
- B. 4
- C. 6
- D. 35

**A**　Adding the constant gives the inclusive lower bound (31+4)÷7=5. Choose A.

错误选项核对

- B　移项错误
- C　漏等号
- D　未除系数

内容指纹 `806b565eb98f536faeca5f68130b44ea3b4cef09913ea8c16e1d3c01957d7811`

### 第 3 组 · M-INEQ-001-V8 · 中等

同时满足 14−2x≥4 和 x>−3 的整数 x 有多少个？

- A. 8
- B. 9
- C. 5
- D. 7

**A**　除以负数要变向，取值从 −2 到 5，共 8 个。选 A。

For integral x, how many choices remain after imposing the two constraints 14−2x≥4 and x>−3?

- A. 8
- B. 9
- C. 5
- D. 7

**A**　The upper bound becomes inclusive after dividing by a negative. Counting from −2 through 5 yields 8 values. Choose A.

错误选项核对

- B　误含左端
- C　只取正数
- D　遗漏右端

内容指纹 `2c8bdc625eb0eac1fa8fd849d5d1ccd7debcec568efd5acd6fc06549deb6bb1e`

### 第 3 组 · M-INEQ-001-V9 · 中等

使 (x+2)(x−6)≤0 成立的整数 x 的和为多少？

- A. 14
- B. 21
- C. 18
- D. 9

**C**　两根之间含端点，首末项的平均数为 2，共 9 项，和为 18。选 C。

Find the sum of all integer solutions to (x+2)(x−6)≤0.

- A. 14
- B. 21
- C. 18
- D. 9

**C**　Include both roots. The integers average 2 across 9 terms, giving 18. Choose C.

错误选项核对

- A　去掉两端
- B　忽略负数
- D　只求个数

内容指纹 `c0d09c13e6262aee02641d602a6a376f4c0b0e7b1fe04ea72943c726823a635c`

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

### 第 3 组 · M-FUNC-001-V7 · 基础

已知 f(x)=20−3x 且 f(a)=2，求 a。

- A. 14
- B. 18
- C. -6
- D. 6

**D**　从常数中减去输出，20−2=18，再算 18÷3=6。选 D。

If f(x)=20−3x and f(a)=2, find a.

- A. 14
- B. 18
- C. -6
- D. 6

**D**　Subtract the output from the constant, 20−2=18, then compute 18÷3=6. Choose D.

错误选项核对

- A　代入输出
- B　遗漏除法
- C　减法颠倒

内容指纹 `6af997473c25bb489df9d4fe48a0e37be77a524baa1163b2f2790546fd0946a8`

### 第 3 组 · M-FUNC-001-V8 · 中等

若 h(x)=x²−1，g(x)=2−x，求 g(h(3))。

- A. 0
- B. -6
- C. 8
- D. 6

**B**　内层给出 9−1=8，外层再算 2−8=−6。选 B。

For h(x)=x²−1 and g(x)=2−x, evaluate g(h(3)).

- A. 0
- B. -6
- C. 8
- D. 6

**B**　The inner value is 9−1=8, so the outer result is 2−8=−6. Choose B.

错误选项核对

- A　复合顺序错
- C　只做内层
- D　丢失负号

内容指纹 `e775328ac27c158d5655946428e4893940dc6e90c84a8f3adee3f22f24bfe73d`

### 第 3 组 · M-FUNC-001-V9 · 中等

偶函数 h 满足 h(4)=7，h(−2)=3。求 2h(−4)−h(2)。

- A. -11
- B. 11
- C. 8
- D. 17

**B**　对称自变量可互换，代入后得到 2×7−3=11。选 B。

Use even symmetry of h together with h(4)=7 and h(−2)=3 to compute 2h(−4)−h(2).

- A. -11
- B. 11
- C. 8
- D. 17

**B**　Reflect both inputs without changing either value to obtain 2×7−3=11. Choose B.

错误选项核对

- A　当奇函数
- C　多乘一项
- D　减号误加

内容指纹 `f1de700be98898a5192515c6eed5660d2334a1d4e4aaee2eb50808079f097093`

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

### 第 3 组 · M-FUNC-002-V7 · 基础

log₃ 81 的值是多少？

- A. 3
- B. 9
- C. 4
- D. 27

**C**　由 3×3×3×3=81 可知 log₃ 81=4。选 C。

What is the value of log₃ 81?

- A. 3
- B. 9
- C. 4
- D. 27

**C**　Since 3×3×3×3=81, we get log₃ 81=4. Choose C.

错误选项核对

- A　少一因子
- B　混成平方根
- D　直接相除

内容指纹 `fe4b3ee47a51376f4a50ea95a820f8dcd8940a8dced06564233342143b27a496`

### 第 3 组 · M-FUNC-002-V8 · 中等

已知 5 的 x 次幂乘以 25 等于 3125，求 x。

- A. 3
- B. 2
- C. 125
- D. 5

**A**　消去 25 得 125，因其为 5 的三次幂，故 x=3。选 A。

Which exponent x on base 5 produces a value that becomes 3125 when multiplied by 25?

- A. 3
- B. 2
- C. 125
- D. 5

**A**　Cancel 25 to get 125, the cube of 5, so x=3. Choose A.

错误选项核对

- B　只看常数
- C　幂值当指数
- D　未抵消

内容指纹 `de6ce069943e3f14db5865cf9f29de6daea73856754b4e5e52e776a118bd76a2`

### 第 3 组 · M-FUNC-002-V9 · 中等

角度制下，sin(kx+15°) 的最小正周期为 40°。若 k>0，求 k。

- A. 9
- B. 4.5
- C. 25
- D. 55

**A**　平移不影响周期，每个周期角度增量为 360°，故 360÷40=9。选 A。

One complete oscillation of sin(kx+15°) spans 40° along the horizontal axis. Determine k if k>0.

- A. 9
- B. 4.5
- C. 25
- D. 55

**A**　A shift preserves the period. The phase gains 360° per cycle, hence 360÷40=9. Choose A.

错误选项核对

- B　用半周
- C　减去相移
- D　加上相移

内容指纹 `b8c076d594f8e3e70139c14bf385d372898a159a5785fbca29219a1d936c0b0f`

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

A stack has 9 layers with log counts in arithmetic progression, from 5 at the top to 21 at the bottom. How many logs are there?

- A. 234
- B. 26
- C. 117
- D. 13

**C**　Half the sum of the outer layer counts is the mean number of logs per layer. 9×(5+21)÷2 = 117. Choose C.

错误选项核对

- A　遗漏除二
- B　只加首末项
- D　只求平均

内容指纹 `44398e4464878277e48d20e20a66d7967cefe46645cbfbc9ba7d3b725c14b039`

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

### 第 3 组 · M-SEQ-001-V7 · 基础

等差数列的第 2 项为 18，第 6 项为 6，公差是多少？

- A. -12
- B. 3
- C. -3
- D. -2

**C**　两项相隔 4 步，每步变化 (6−18)÷4=−3。选 C。

In an arithmetic progression the entries at positions 2 and 6 are 18 and 6 respectively. What is the signed step?

- A. -12
- B. 3
- C. -3
- D. -2

**C**　Across 4 steps the change per step is (6−18)÷4=−3. Choose C.

错误选项核对

- A　忘记间隔
- B　方向反了
- D　除以末序号

内容指纹 `1277e3e51bb6eebebfa8af49c048faff762d1701f0d374c16bd280d342672faf`

### 第 3 组 · M-SEQ-001-V8 · 中等

首项为 2，公差为 5 的等差数列前 8 项和是多少？

- A. 312
- B. 156
- C. 176
- D. 37

**B**　末项是 37，首末配成 4 对，每对和为 39，故 4×39=156。选 B。

Begin with 2 and add 5 each time to form a list of 8 numbers. What do these entries total?

- A. 312
- B. 156
- C. 176
- D. 37

**B**　The last term is 37. Pair the ends into 4 pairs of sum 39, giving 4×39=156. Choose B.

错误选项核对

- A　漏除二
- C　多加一次公差
- D　只求末项

内容指纹 `9fac8570d2e598ae7f76d04176f3225ab6d206834e572249dbe6a4bf3d37e327`

### 第 3 组 · M-SEQ-001-V9 · 中等

正项等比数列的第二项为 6，第四项为 54，求第五项。

- A. 18
- B. 486
- C. 78
- D. 162

**D**　两步放大 9 倍，公比为 3。再走一步得 54×3=162。选 D。

In a geometric progression with all entries positive, the value grows from 6 in position two to 54 in position four. What comes next?

- A. 18
- B. 486
- C. 78
- D. 162

**D**　The two-step factor is 9, so the ratio is 3. One further step gives 54×3=162. Choose D.

错误选项核对

- A　求了中间项
- B　把平方当公比
- C　按等差外推

内容指纹 `24a86133b9e0d1468109d6f1ceef87eb8283a972bcfb138174959f4bffecde88`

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

### 第 3 组 · M-CALC-001-V7 · 基础

在 x=2 处，函数 y=x³−5x 的导数为多少？

- A. 7
- B. 1
- C. -2
- D. 12

**A**　求导得 3x²−5，代入得到 12−5=7。选 A。

Find the derivative of y=x³−5x at x=2.

- A. 7
- B. 1
- C. -2
- D. 12

**A**　Differentiate to get 3x²−5, then evaluate 12−5=7. Choose A.

错误选项核对

- B　幂次降错
- C　求了函数值
- D　遗漏线性项

内容指纹 `d7ec361d0b2d4001177cf943d20a31081c67695dd6a4b65521b0f22c15b566c8`

### 第 3 组 · M-CALC-001-V8 · 中等

对所有实数 x，函数 y=12x−x² 的最大值是多少？

- A. 72
- B. 36
- C. 6
- D. 12

**B**　导数 12−2x 在 x=6 处由正变负，代回得到 12×6−6²=36。选 B。

What is the maximum value of y=12x−x² over the real numbers?

- A. 72
- B. 36
- C. 6
- D. 12

**B**　The derivative 12−2x changes from positive to negative at x=6, where the value is 12×6−6²=36. Choose B.

错误选项核对

- A　漏平方项
- C　只求横坐标
- D　取一次项系数

内容指纹 `b1ed038b14bb4fc5d4d367c6e0f234ab9e3bc4ca7eb8122ebb073bdfdd46ebe2`

### 第 3 组 · M-CALC-001-V9 · 中等

计算函数 y=2x+3 在区间 [1,4] 上的定积分。

- A. 33
- B. 28
- C. 24
- D. 16

**C**　原函数 x²+3x 在上下限的值分别为 28 和 4，差为 24。选 C。

Integrate y=2x+3 over [1,4].

- A. 33
- B. 28
- C. 24
- D. 16

**C**　The primitive x²+3x gives 28 and 4 at the upper and lower limits, a difference of 24. Choose C.

错误选项核对

- A　取最大高度
- B　忽略下限
- D　只加端点高度

内容指纹 `1c7787dd4b6182d8a52ec9d1412834ab65eee15a99f300376603096f704ef883`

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

### 第 3 组 · M-GEO-001-V7 · 基础

直线斜率为 −3，经过 (2,8)。当 x=6 时，y 为多少？

- A. -12
- B. 20
- C. -4
- D. -10

**C**　从已知点平移，8−3×(6−2)=−4。选 C。

A line of slope −3 passes through (2,8). What is y when x=6?

- A. -12
- B. 20
- C. -4
- D. -10

**C**　Start at the given point and use 8−3×(6−2)=−4. Choose C.

错误选项核对

- A　只求变化
- B　符号反了
- D　横坐标当增量

内容指纹 `2a237499481a3fa48cab17fd9a03c641d3dd3d5a718675d8f123bfe8cd5cbaee`

### 第 3 组 · M-GEO-001-V8 · 中等

圆心 (−3,2)，圆上一点是 (2,14)。求此圆的直径。

- A. 34
- B. 13
- C. 169
- D. 26

**D**　两坐标差为 5 和 12，半径为 13，直径为 2×13=26。选 D。

From the center (−3,2) one radius ends at (2,14). How long is a diameter of this circle?

- A. 34
- B. 13
- C. 169
- D. 26

**D**　Offsets 5 and 12 give radius 13, so the diameter is 2×13=26. Choose D.

错误选项核对

- A　分量直接相加
- B　只求半径
- C　取半径平方

内容指纹 `40e371c51a5a152d13dc3af0f6420ed34988718a2000b9413660b67367ff2e8c`

### 第 3 组 · M-GEO-001-V9 · 中等

点 (−4,3) 关于点 (1,−2) 的对称点为 (a,b)，求 a+b。

- A. 13
- B. 1
- C. -1
- D. -13

**C**　由中点关系得 a=6 且 b=−7，故和为 −1。选 C。

Reflect (−4,3) through the point (1,−2) to obtain (a,b). Find a+b.

- A. 13
- B. 1
- C. -1
- D. -13

**C**　The midpoint equations yield a=6 and b=−7, so the sum is −1. Choose C.

错误选项核对

- A　算为差
- B　取绝对值
- D　颠倒相减

内容指纹 `714ed9828cd74112111227d85c48e0e9ddf8b760e59a0c9bb43a66b3128878a1`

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

### 第 3 组 · M-ALG-001-V7 · 基础

向量 (3,k) 与 (−4,2) 垂直，k 等于多少？

- A. 6
- B. -6
- C. -12
- D. 12

**A**　内积为零，−12+2k=0，解得 k=6。选 A。

Vectors (3,k) and (−4,2) are perpendicular. Find k.

- A. 6
- B. -6
- C. -12
- D. 12

**A**　The dot product vanishes, so −12+2k=0 gives k=6. Choose A.

错误选项核对

- B　移项符号错误
- C　取首项积
- D　少除二

内容指纹 `c15504adced6d1b01ac32cc40071356b715867fd0ed995fbac9c40feb1559acc`

### 第 3 组 · M-ALG-001-V8 · 中等

i 是虚数单位。把 (2−3i)(1+4i) 写成 a+bi 的形式，a、b 为实数，求 b。

- A. -5
- B. 14
- C. 5
- D. 11

**C**　取交叉项中 i 的系数，2×4−3=5。选 C。

When (2−3i)(1+4i) is written as a+bi with real a and b, what is b? Here i denotes the imaginary unit.

- A. -5
- B. 14
- C. 5
- D. 11

**C**　Collect the coefficient of i in the cross terms, 2×4−3=5. Choose C.

错误选项核对

- A　相减反向
- B　取实部
- D　遗漏负号

内容指纹 `a213c66556d8b9fc82103416b299dda0524258bb79d6335fac84408666d38c71`

### 第 3 组 · M-ALG-001-V9 · 中等

a=(2,−1)，b=(1,2)，向量 a+2b 的模为多少？

- A. 3
- B. 7
- C. 5
- D. 25

**C**　合成向量 (4,3) 的模为 √(16+9)=5。选 C。

Given a=(2,−1) and b=(1,2), find the length of a+2b.

- A. 3
- B. 7
- C. 5
- D. 25

**C**　The resultant (4,3) has norm √(16+9)=5. Choose C.

错误选项核对

- A　只取纵分量
- B　分量相加
- D　取模平方

内容指纹 `327e61512862d4dce5c5d4225945a36d5d02f90561f38c11fb8e6732918cf764`

## 数学 · M-GEO-002 空间几何

### 第 1 组 · M-GEO-002-V1 · 基础

长方体从同一顶点引出的三条棱长为 3、4、12，体对角线长是多少？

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

内容指纹 `ead56b5f569d0c048f8ca1d3dcb182b6e0d2b936ba6b3095361a68810834f6f5`

### 第 1 组 · M-GEO-002-V2 · 中等

棱锥底面是邻边长为 6 和 7 的矩形，垂直高度为 8，体积是多少？

- A. 168
- B. 112
- C. 1008
- D. 336

**B**　先求矩形面积，再取同底等高棱柱体积的三分之一，6×7×8÷3=112。选 B。

A pyramid rises to height 8 above a rectangular base measuring 6 by 7. Calculate its volume.

- A. 168
- B. 112
- C. 1008
- D. 336

**B**　Multiply the base dimensions and use one third of the corresponding prism volume, 6×7×8÷3=112. Choose B.

错误选项核对

- A　误用二分之一
- C　误乘三
- D　误按棱柱

内容指纹 `357f2ef03757e376339ee07c963182bf98a8c8d0040871c973b32c915ec493c3`

### 第 1 组 · M-GEO-002-V3 · 中等

正方体所有棱的长度之和为 108，求其全部表面积。

- A. 729
- B. 81
- C. 324
- D. 486

**D**　先平分给十二条棱求得棱长 9，再合计各面面积，6×9²=486。选 D。

All edges of a cube have a combined length of 108. What area covers its entire exterior?

- A. 729
- B. 81
- C. 324
- D. 486

**D**　Sharing the total among twelve edges gives side 9. The surface covers 6×9²=486. Choose D.

错误选项核对

- A　误求体积或其变化
- B　只算一个面
- C　只计四个面

内容指纹 `67dc17c50aa3078b03c99e0f93486ce19740b1ee403384ccb6bfd3210b1ae95b`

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

A right prism of volume 450 is cut to leave a pyramid on its entire base with apex on the opposite face. What is the volume of this pyramid?

- A. 225
- B. 1350
- C. 150
- D. 450

**C**　Divide the prism volume into three equal shares for the matching pyramid. 450÷3 = 150. Choose C.

错误选项核对

- A　误用二分之一
- B　误乘三
- D　误按棱柱

内容指纹 `9182b45359380074378e08e15e948b9ea4873e9943a3bfb13e2c6df7064a9eef`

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

### 第 3 组 · M-GEO-002-V7 · 基础

长方体的体对角线长 10，底面对角线长 8。求高。

- A. 6
- B. 36
- C. 2
- D. 18

**A**　取直角三角形的另一直角边，√(100−64)=6。选 A。

A rectangular box has space diagonal 10 and base diagonal 8. Find its height.

- A. 6
- B. 36
- C. 2
- D. 18

**A**　Find the missing leg by √(100−64)=6. Choose A.

错误选项核对

- B　未开方
- C　直接相减
- D　直接相加

内容指纹 `2c9ab0b1982e8924217281ef5befbb2fc80a7751ae20fbfc6d5508a0452f654c`

### 第 3 组 · M-GEO-002-V8 · 中等

正四棱锥的底边长为 6，体积为 108，垂直高度为多少？

- A. 9
- B. 54
- C. 3
- D. 18

**A**　底面积为 36，高度为 3×108÷36=9。选 A。

The square floor of a regular pyramid measures 6 along each edge. Its volume is 108. How far above the floor is the apex?

- A. 9
- B. 54
- C. 3
- D. 18

**A**　The base area is 36. The height is 3×108÷36=9. Choose A.

错误选项核对

- B　边长当面积
- C　按柱体
- D　用体积直接除以底边长

内容指纹 `5f51fca33a261aad7f10a02efd011e5ab13a4e54407659538b75fa4e0812423d`

### 第 3 组 · M-GEO-002-V9 · 中等

将一个棱长 6 的正方体沿平行于各对面的三个中面切成 8 个相同小正方体，分开后总表面积增加多少？

- A. 432
- B. 54
- C. 108
- D. 216

**D**　新增三个切面各露出两面，增加 3×2×36=216。选 D。

A cube of edge 6 is bisected parallel to each pair of opposite faces to form 8 identical cubes. By how much does the combined surface area increase when separated?

- A. 432
- B. 54
- C. 108
- D. 216

**D**　Both sides of each of three cuts become exposed, adding 3×2×36=216. Choose D.

错误选项核对

- A　算新总面积
- B　单块面积
- C　只算一侧

内容指纹 `dd559e0b486ba5c9fd9ce75819025b8602f70b07f0d18f7d45a89c9d60b8761c`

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

A player takes two independent shots. The chances of scoring are 0.65 then 0.3. How likely are two hits?

- A. 0.95
- B. 0.475
- C. 0.755
- D. 0.195

**D**　Apply the second success rate to the fraction that made the first shot. 0.65×0.3 = 0.195. Choose D.

错误选项核对

- A　直接相加
- B　取平均数
- C　求至少一次发生

内容指纹 `f70a1a50a0cf089bd35a687125b418caf4344dd78a96936a7fd134055fe7ea88`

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

### 第 3 组 · M-PROB-001-V7 · 基础

掷一次标有 1 至 6 的公平六面骰子，点数不是 3 的倍数的概率是多少？

- A. 1/3
- B. 5/6
- C. 2/3
- D. 1/2

**C**　去掉 3 和 6，剩下 4 种，占 4/6=2/3。选 C。

Roll a fair six-sided die numbered 1 through 6. What is the probability of a result not divisible by 3?

- A. 1/3
- B. 5/6
- C. 2/3
- D. 1/2

**C**　Exclude 3 and 6. The remaining 4 faces give 4/6=2/3. Choose C.

错误选项核对

- A　取对立事件
- B　只排除一个
- D　按奇偶

内容指纹 `53da70b44afb48c224e37a41e8a6ac97b8240536b98cb72de82ee9d8e491d4eb`

### 第 3 组 · M-PROB-001-V8 · 中等

两台设备独立工作，故障概率为 0.2 和 0.15。至少一台故障的概率为多少？

- A. 0.03
- B. 0.35
- C. 0.32
- D. 0.68

**C**　用对立事件计算，1−0.8×0.85=0.32。选 C。

Independent devices have failure probabilities 0.2 and 0.15. What is the probability that at least one fails?

- A. 0.03
- B. 0.35
- C. 0.32
- D. 0.68

**C**　Complement joint reliability to obtain 1−0.8×0.85=0.32. Choose C.

错误选项核对

- A　两台都坏
- B　重复计数
- D　都不坏

内容指纹 `6f6d99d053318e313eaa3485d434c67d71af00bfd851e99dae6d99f87c496401`

### 第 3 组 · M-PROB-001-V9 · 中等

从 8 位学生中选两人，不区分顺序。若两人都必须来自其中指定的 4 人，能选出多少对？

- A. 28
- B. 6
- C. 8
- D. 12

**B**　先缩小可选范围，再去掉反序重复，4×3÷2=6。选 B。

Choose an unordered pair from 8 students. Both must belong to a designated subset of 4. How many pairs qualify?

- A. 28
- B. 6
- C. 8
- D. 12

**B**　Restrict the pool first and count each pair once, 4×3÷2=6. Choose B.

错误选项核对

- A　未限制在指定子集
- C　直接取全部人数
- D　未去顺序

内容指纹 `52303d6f31d926ea7c0dad4c1bd4f2136d221425a8d66003efd2a7226162e655`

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

一组数据的最小值为 37。各数乘 2 后极差为 32，原最大值是多少？

- A. 45
- B. 21
- C. 53
- D. 16

**C**　还原原极差后再加最小值，37+32÷2=53。选 C。

The smallest original observation is 37. Multiplying every observation by 2 produces a range of 32. Recover the original maximum.

- A. 45
- B. 21
- C. 53
- D. 16

**C**　Undo the scaling and move up from the original minimum, 37+32÷2=53. Choose C.

错误选项核对

- A　求中程数
- B　误作减法
- D　把极差当最大值

内容指纹 `c0f22ccc78e2b1681eff695fc3bcebb14b0304d443b1867624caeb000174bccb`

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

某仪表最小读数为 54，最大值与最小值的平均数为 68。最高读数是多少？

- A. 68
- B. 28
- C. 26
- D. 82

**D**　最大值与最小值的和是其平均数的两倍，2×68−54=82。选 D。

The lowest reading is 54. Averaging only the two extreme readings gives 68. What is the highest reading?

- A. 68
- B. 28
- C. 26
- D. 82

**D**　Restore the sum of both extremes before removing the smaller one, 2×68−54=82. Choose D.

错误选项核对

- A　求中程数
- B　把极差当最大值
- C　误作减法

内容指纹 `395ef9d18c54d91c4aacfbbb900882e84d52fcabed2b2ade94f85832de7251af`

### 第 3 组 · M-STAT-001-V7 · 基础

5 个数的平均值为 14，去掉 22 后余下各数的平均值是多少？

- A. 48
- B. 17.5
- C. 9.6
- D. 12

**D**　剩余总和为 5×14−22=48，所以 48÷4=12。选 D。

A group of 5 values has mean 14. Remove 22. What is the new mean?

- A. 48
- B. 17.5
- C. 9.6
- D. 12

**D**　The remaining sum is 5×14−22=48. Hence 48÷4=12. Choose D.

错误选项核对

- A　只求总和
- B　总和未减
- C　人数未减

内容指纹 `d050282edc281aa949904fc842cd5458b0acb3039739e4115663f7e3b0d31bd8`

### 第 3 组 · M-STAT-001-V8 · 中等

变量 X 的总体标准差为 3，求 Y=7−2X 的总体方差。

- A. 43
- B. 12
- C. 6
- D. 36

**D**　标准差放大为 6，平移无影响，平方即为 36。选 D。

For the entire distribution of X, the square root of the variance is 3. Compute Var(Y) for Y=7−2X.

- A. 43
- B. 12
- C. 6
- D. 36

**D**　The standard deviation becomes 6 regardless of translation. Squaring gives 36. Choose D.

错误选项核对

- A　平移加到方差
- B　原标准差当方差
- C　漏平方

内容指纹 `63ca6a39bc40bf48b0da12cd66da0b4c789468affc3af5b5127211c2f6dad562`

### 第 3 组 · M-STAT-001-V9 · 中等

数据极差是 11，每个数据取相反数后乘以 3，再加 4。新的极差是多少？

- A. 11
- B. 33
- C. 37
- D. -33

**B**　最大值和最小值对调，距离变成 3 倍，平移不影响距离。选 B。

A data set has range 11. Negate every entry, multiply by 3 and add 4. What is the resulting range?

- A. 11
- B. 33
- C. 37
- D. -33

**B**　Extremes exchange roles. Their distance scales by 3 and survives the shift. Choose B.

错误选项核对

- A　遗漏缩放
- C　计入平移
- D　没有交换端点

内容指纹 `3dd1d66c5bb1c2c6ab65ab8b97ea395a5f48a4beb413868d4d01d98eed932ac7`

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

A normally distributed reading 66 exceeds its mean 42 by how many standard deviations if the standard deviation is 8?

- A. 24
- B. -3
- C. 3
- D. 8.25

**C**　Express the excess above the center in units of the given spread. (66-42)÷8 = 3. Choose C.

错误选项核对

- A　只减均值
- B　符号相反
- D　直接除标准差

内容指纹 `30fd625f7c740a22e4beeb0eb19755e340e0d99677a3fe4c310f97ead2ee3b58`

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

### 第 3 组 · M-STAT-002-V7 · 基础

正态密度曲线上等高的两个点横坐标为 34 和 58。均值是多少？

- A. 92
- B. 24
- C. 46
- D. 12

**C**　两点关于均值对称，故取中点 (34+58)÷2=46。选 C。

A Gaussian density takes the same value at 34 and at 58. Where is its center?

- A. 92
- B. 24
- C. 46
- D. 12

**C**　The axis of symmetry bisects the interval, giving (34+58)÷2=46. Choose C.

错误选项核对

- A　漏除二
- B　只求跨度
- D　只求半宽

内容指纹 `7fca3d0dabc4d3bf1b07b94737ab9ed344d33b70dec774e99e182f563c33d74f`

### 第 3 组 · M-STAT-002-V8 · 中等

正态变量的均值为 80，标准差为 12。标准化得分 z=−1.5 的原始观测值是多少？

- A. 78.5
- B. 98
- C. 18
- D. 62

**D**　按标准差还原偏移，80−1.5×12=62。选 D。

Scores follow a Gaussian distribution centered at 80 with a standard deviation of 12. Convert z=−1.5 back to a raw score.

- A. 78.5
- B. 98
- C. 18
- D. 62

**D**　Restore the signed displacement, 80−1.5×12=62. Choose D.

错误选项核对

- A　直接减得分
- B　符号相反
- C　仅求距离

内容指纹 `9544e6c303370de2b97ea6a36e18a6653dfba8f86a864869519c9e3667919b83`

### 第 3 组 · M-STAT-002-V9 · 中等

正态变量 X 的均值为 30，P(X<22)=0.13，求 P(22<X<38)。

- A. 0.74
- B. 0.26
- C. 0.37
- D. 0.87

**A**　两个边界关于均值对称，扣除双尾后为 1−2×0.13=0.74。选 A。

A normal variable X has mean 30 and P(X<22)=0.13. Find P(22<X<38).

- A. 0.74
- B. 0.26
- C. 0.37
- D. 0.87

**A**　Symmetric cutoffs give equal tails. Subtract both to get 1−2×0.13=0.74. Choose A.

错误选项核对

- B　取双尾
- C　只算半区
- D　只扣一尾

内容指纹 `2381fb72133e9ff9d661a40e0829d102b79545621aee2db01b1f23d91a11ae29`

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

在 4 s 内一辆沿直线行驶的车的速度从 6 m/s 均匀增至 18 m/s，这段时间位移为多少？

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

内容指纹 `6b9665aeba864fdb0404f587650a11ae2ad680df1991446539da2ecb41608512`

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

两人在同一直道上匀速跑，甲以 9 m/s 从后方追乙，乙以 5 m/s 同向跑，最初相隔 36 m。相遇需多久？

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

内容指纹 `7caebb31762472338ddbcb6bc4c14193c665abe6b835cfb67d38474c661a3f65`

### 第 3 组 · P-MECH-001-V7 · 基础

无人机先向南飞 32 m，随后向北飞 19 m。规定北为正，求总位移。

- A. 51 m
- B. -51 m
- C. 13 m
- D. -13 m

**D**　南向取负，−32+19=−13 m。选 D。

A drone flies 32 m south and then 19 m north. What is the displacement with north positive?

- A. 51 m
- B. -51 m
- C. 13 m
- D. -13 m

**D**　The southward leg is negative, giving −32+19=−13 m. Choose D.

错误选项核对

- A　取路程
- B　路程加负号
- C　坐标轴反向

内容指纹 `424f0eeaee02707eae36b7c46a9128acdadfb5338cb7885f4b89f10aa1e9183a`

### 第 3 组 · P-MECH-001-V8 · 中等

小球沿直线匀加速，在 5 s 内前进 55 m，初速为 4 m/s，末速多大？

- A. 7 m/s
- B. 11 m/s
- C. 22 m/s
- D. 18 m/s

**D**　平均速度为 11 m/s，末速为 2×11−4=18 m/s。选 D。

Starting at 4 m/s, a ball gains speed at a constant rate on a straight path. It takes 5 s to advance 55 m. How fast is it moving at the end?

- A. 7 m/s
- B. 11 m/s
- C. 22 m/s
- D. 18 m/s

**D**　The mean speed is 11 m/s. Double it and subtract the initial speed, 2×11−4=18 m/s. Choose D.

错误选项核对

- A　漏乘二
- B　取平均
- C　未减初速

内容指纹 `cda8fd084756d95597cb890f4ac02cfddabf0ca37d2e502eecbfe6c21a66c9aa`

### 第 3 组 · P-MECH-001-V9 · 中等

两人同向匀速跑，后者用 12 s 追上领先 30 m、速度为 4 m/s 的前者。后者速度多大？

- A. 6.5 m/s
- B. 1.5 m/s
- C. 4 m/s
- D. 2.5 m/s

**A**　速度差由领先距离和时间给出，4+30÷12=6.5 m/s。选 A。

One runner at 4 m/s has a 30 m lead. A second catches up in 12 s. Both maintain steady speeds in the same direction. Find the second speed.

- A. 6.5 m/s
- B. 1.5 m/s
- C. 4 m/s
- D. 2.5 m/s

**A**　Add the closing speed to the front speed, 4+30÷12=6.5 m/s. Choose A.

错误选项核对

- B　减去速度差
- C　误取前者速度
- D　只算速度差

内容指纹 `47b46216fe2f5123313aa6a8a33b0082e3178877e4b699445375903c9ad041e2`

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

小车质量 6 kg，沿水平直轨前进时牵引力 51 N，阻力 9 N。求加速度大小。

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

内容指纹 `0ce0bae7d24325fb0d24a7092072df4af20796490cff70588e5a3bd1dd3a4889`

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

水平光滑轨道上用绷紧且不可伸长的轻绳连接 4 kg 的后车和 6 kg 的前车。用 30 N 水平力向前拉前车，绳张力是多少？

- A. 3 N
- B. 30 N
- C. 18 N
- D. 12 N

**D**　后车只有绳的水平拉力，它承担的合力与后车占总质量的比例相同，30×4÷(4+6) = 12 N。选 D。

A taut, inextensible light cord links a trailing 4 kg cart to a leading 6 kg cart on a frictionless horizontal track. A 30 N force pulls the leader forward. Find the tension.

- A. 3 N
- B. 30 N
- C. 18 N
- D. 12 N

**D**　The cord supplies the trailing cart with its mass share of the total pulling force. 30×4÷(4+6) = 12 N. Choose D.

错误选项核对

- A　仅求加速度
- B　取总拉力
- C　用另一物体质量

内容指纹 `e2c3e7f00f7f78972985f415efbe33bfa548230a660dc4a44005e5b622292c80`

### 第 3 组 · P-MECH-002-V7 · 基础

水平面上，水平推力使 7 kg 物体向右加速，水平阻力为 6 N，加速度为 2 m/s²。求推力。

- A. 6 N
- B. 8 N
- C. 14 N
- D. 20 N

**D**　推力须补偿阻力，7×2+6=20 N。选 D。

On a level plane a horizontal push accelerates a 7 kg block rightward at 2 m/s² against 6 N of drag. Find the push.

- A. 6 N
- B. 8 N
- C. 14 N
- D. 20 N

**D**　Include resistance in addition to the resultant, 7×2+6=20 N. Choose D.

错误选项核对

- A　只取阻力
- B　减去阻力
- C　只算合力

内容指纹 `f5b751b6ca7ae640fe7357b751e50d69e9df69a4ffe382f62cd077025c58dc6f`

### 第 3 组 · P-MECH-002-V8 · 中等

升降台上 6 kg 货物随台向上减速，测得支持力 48 N。取 g=10 m/s²，求加速度大小。

- A. 12 m/s²
- B. 8 m/s²
- C. 18 m/s²
- D. 2 m/s²

**D**　合力向下，加速度为 10−48÷6=2 m/s²。选 D。

A rising platform slows down. It exerts 48 N on a 6 kg load moving with it. With g=10 m/s² find the acceleration magnitude.

- A. 12 m/s²
- B. 8 m/s²
- C. 18 m/s²
- D. 2 m/s²

**D**　The resultant points down, giving 10−48÷6=2 m/s². Choose D.

错误选项核对

- A　合力当加速度
- B　只取支持力贡献
- C　反向相加

内容指纹 `4f56b54ae6fdd2031e01c4dce3fd68364177e076121793d194eb60e3548cf592`

### 第 3 组 · P-MECH-002-V9 · 中等

光滑水平面上两箱用绷紧的轻绳相连。用水平力拉质量为 5 kg 的前箱，后箱质量为 7 kg，绳张力为 21 N。拉力多大？

- A. 15 N
- B. 21 N
- C. 36 N
- D. 3 N

**C**　后箱受张力加速，整体所需力为 (5+7)×21÷7=36 N。选 C。

A taut light string couples a 5 kg front box to a 7 kg rear box on a smooth level floor. A horizontal pull on the front produces 21 N tension. Find the pull.

- A. 15 N
- B. 21 N
- C. 36 N
- D. 3 N

**C**　The rear box fixes the common acceleration, giving (5+7)×21÷7=36 N for the pair. Choose C.

错误选项核对

- A　只推前箱
- B　张力当拉力
- D　求加速度

内容指纹 `dac23f223f0d7f0d1ed38c49f48c34a800fdb070597e4076ff45e68e52eb5182`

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

- B　忽略黏合后增加的质量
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

### 第 3 组 · P-MECH-003-V7 · 基础

一恒力在 0.4 s 内产生 14 N·s 的冲量。力的大小是多少？

- A. 35 N
- B. 3.5 N
- C. 14 N
- D. 5.6 N

**A**　恒力为冲量除以时间，14÷0.4=35 N。选 A。

A steady push delivers an impulse of 14 N·s over 0.4 s. What is its magnitude in newtons?

- A. 35 N
- B. 3.5 N
- C. 14 N
- D. 5.6 N

**A**　Recover the force by dividing impulse by time, 14÷0.4=35 N. Choose A.

错误选项核对

- B　小数位错
- C　混同冲量
- D　误乘时长

内容指纹 `05cb463cc913e1be1b9a04a94386538b22da144df87a44ad61dc887cd3646728`

### 第 3 组 · P-MECH-003-V8 · 中等

沿直线运动的 2 kg 小车以向右 5 m/s 的速度碰到缓冲器，随后向左以 3 m/s 返回。向右为正，合冲量为多少？

- A. -4 N·s
- B. -16 N·s
- C. 4 N·s
- D. 16 N·s

**B**　用带符号的末速度减初速度，2×(−3−5)=−16 N·s。选 B。

A 2 kg cart reaches a bumper at 5 m/s to the right and returns at 3 m/s to the left. Taking right as positive, find the signed net impulse.

- A. -4 N·s
- B. -16 N·s
- C. 4 N·s
- D. 16 N·s

**B**　Use final minus initial velocity with signs, 2×(−3−5)=−16 N·s. Choose B.

错误选项核对

- A　忽略反弹
- C　速率之差反向
- D　只取大小

内容指纹 `dd0b7d2b2de323d7578605923aac653e22a8094b08de8882257a1671b4a0502a`

### 第 3 组 · P-MECH-003-V9 · 中等

两块黏土在光滑水平面同向运动，质量和速度分别为 2 kg、9 m/s 和 4 kg、3 m/s，追上后粘成一块。共同速率是多少？

- A. 15 m/s
- B. 1 m/s
- C. 6 m/s
- D. 5 m/s

**D**　同向动量相加后除以总质量，(18+12)÷6=5 m/s。选 D。

Two clay pieces slide in the same direction without friction, 2 kg at 9 m/s and 4 kg at 3 m/s. They merge on contact. Find the shared speed.

- A. 15 m/s
- B. 1 m/s
- C. 6 m/s
- D. 5 m/s

**D**　Add parallel momenta before dividing by combined mass, (18+12)÷6=5 m/s. Choose D.

错误选项核对

- A　只除第一质量
- B　动量相减
- C　简单平均

内容指纹 `28843afa174faa9b7414d1df1aa22183d023413633bc0a70fac6d05e4436879c`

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

箱子沿水平面移动 8 m，绳拉力 15 N，绳与前进方向夹角的余弦为 0.8，拉力做功多少？

- A. -96 J
- B. 96 J
- C. 120 J
- D. 12 J

**B**　先把拉力投影到水平运动方向，再乘以拖动的距离，15×0.8×8 = 96 J。选 B。

A crate slides along a level floor for 8 m. Tension is 15 N and the cosine of its angle to the motion is 0.8. How much work does it do?

- A. -96 J
- B. 96 J
- C. 120 J
- D. 12 J

**B**　Project tension onto the horizontal path before multiplying by distance. 15×0.8×8 = 96 J. Choose B.

错误选项核对

- A　误作阻力
- C　漏余弦
- D　只求分力

内容指纹 `5d285ea9b7261f247b52f05dd3156bf9f019ebfc3b8be8d0ba779611d741d660`

### 第 2 组 · P-MECH-004-V5 · 中等

一台可视为质点的 4 kg 小车从 5 m/s 减速到 2 m/s，所有外力所做总功是多少？

- A. 18 J
- B. 42 J
- C. -42 J
- D. -84 J

**C**　减速时动能减少，总功为负，应先分别平方两个速率再相减，4×(4-25)÷2 = -42 J。选 C。

A cart modeled as a particle of mass 4 kg slows from 5 m/s to 2 m/s. Find the total work of all external forces.

- A. 18 J
- B. 42 J
- C. -42 J
- D. -84 J

**C**　Slowing implies negative work computed from the difference of squared speeds. 4×(4-25)÷2 = -42 J. Choose C.

错误选项核对

- A　平方速度差
- B　初末颠倒
- D　漏二分之一

内容指纹 `734d7ba8bac0948acedecfa88ce2056cc8addb39592df470a9e18103e4d7ba04`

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

### 第 3 组 · P-MECH-004-V7 · 基础

箱子沿水平地面前进 11 m，受到大小恒为 6 N 的反向摩擦力。摩擦力做功多少？

- A. 66 J
- B. 0 J
- C. -6 J
- D. -66 J

**D**　力与位移相反，功为 −6×11=−66 J。选 D。

A crate slides 11 m along a floor against constant friction of 6 N. What work does friction do?

- A. 66 J
- B. 0 J
- C. -6 J
- D. -66 J

**D**　Friction opposes the displacement, giving −6×11=−66 J. Choose D.

错误选项核对

- A　忽略方向
- B　误判垂直
- C　遗漏位移

内容指纹 `dc14f83dc79ee661fcb68e2a56b52ea6ce74c26fcd309b78255314e64003cf2d`

### 第 3 组 · P-MECH-004-V8 · 中等

质量 3 kg 的质点初速为 2 m/s，合力做功 48 J，求末速。

- A. 6 m/s
- B. 18 m/s
- C. 4 m/s
- D. 36 m/s

**A**　由动能增量反求速率，√(4+2×48÷3)=6 m/s。选 A。

A particle of mass 3 kg initially travels at 2 m/s. The net work is 48 J. Find its final speed.

- A. 6 m/s
- B. 18 m/s
- C. 4 m/s
- D. 36 m/s

**A**　Solve for speed by taking the positive root after adding the work contribution, √(4+2×48÷3)=6 m/s. Choose A.

错误选项核对

- B　当作冲量
- C　忽略系数
- D　只求平方

内容指纹 `0f1c6be4920d29d43e3d4a13778f5380e872bd57e5d0a64de8e0214dbefbb073`

### 第 3 组 · P-MECH-004-V9 · 中等

卷扬机以 0.5 m/s 匀速提升 480 N 货物，效率为 0.6。输入功率是多少？

- A. 240 W
- B. 144 W
- C. 800 W
- D. 400 W

**D**　先求输出功率再除以效率，480×0.5÷0.6=400 W。选 D。

A hoist raises a 480 N load steadily at 0.5 m/s with efficiency 0.6. What power is supplied to the hoist?

- A. 240 W
- B. 144 W
- C. 800 W
- D. 400 W

**D**　Recover the input from lift power and efficiency, 480×0.5÷0.6=400 W. Choose D.

错误选项核对

- A　只算输出
- B　误乘效率
- C　漏速率

内容指纹 `da7f31573705d28d2c287f0f81faf8e3b1f60e75c5cbdc1a2c6e50f25e3593ea`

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

Gravity initially pulls a pair of point objects together with 72 N. Increase their separation to 3 times its value without changing either mass. Calculate the new pull.

- A. 216 N
- B. 8 N
- C. 24 N
- D. 72 N

**B**　Apply the inverse square law at constant masses. 72÷(3×3) = 8 N. Choose B.

错误选项核对

- A　按正比
- C　按一次反比
- D　引力不变

内容指纹 `c3eb814b5f3fae1e342c04b71be69a7ed654c061162101fff038cd7e4a91a4de`

### 第 1 组 · P-MECH-005-V3 · 中等

同一卫星绕某星球的圆轨道半径增至原来的 4 倍，原速率为 12 km/s，新速率为多少？

- A. 3 km/s
- B. 12 km/s
- C. 24 km/s
- D. 6 km/s

**D**　令引力提供向心力可知轨道速率与半径的平方根成反比，12÷2 = 6 km/s。选 D。

A satellite circles a planet at 12 km/s in a circular orbit. Its new circular orbit around the same planet has 4 times the original radius. Find the new speed.

- A. 3 km/s
- B. 12 km/s
- C. 24 km/s
- D. 6 km/s

**D**　Balancing gravity against centripetal force gives inverse square root scaling. 12÷2 = 6 km/s. Choose D.

错误选项核对

- A　直接用半径倍数
- B　认为速率不变
- C　比例反向

内容指纹 `a5f9567cf55b2daaf234c58caa999919d6b7ad9b84e94fa785560452e65fb413`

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

在质量分布球对称的行星表面重力为 80 N 的物体移到距球心 2 倍行星半径处，忽略自转，新引力多大？

- A. 80 N
- B. 40 N
- C. 160 N
- D. 20 N

**D**　球外引力以到中心的距离计算，距离倍数平方就是引力缩小的倍数，80÷(2×2) = 20 N。选 D。

An object weighs 80 N on a spherically symmetric planet. Ignore rotation. What is the attraction at a distance of 2 planetary radii from its center?

- A. 80 N
- B. 40 N
- C. 160 N
- D. 20 N

**D**　Measure orbital distance from the center and scale the surface weight by the squared radius ratio. 80÷(2×2) = 20 N. Choose D.

错误选项核对

- A　引力不变
- B　按一次反比
- C　按正比

内容指纹 `0caad8bd799f18981ce01e4551a54c1a2ee0f361be4cd5726f983c15be635de3`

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

### 第 3 组 · P-MECH-005-V7 · 基础

物体做匀速圆周运动，线速度为 12 m/s，向心加速度为 18 m/s²，求半径。

- A. 8 m
- B. 216 m
- C. 1.5 m
- D. 0.125 m

**A**　反解向心加速度公式，12×12÷18=8 m。选 A。

A point traces a circle at a steady 12 m/s and accelerates toward the center at 18 m/s². How far is it from the center?

- A. 8 m
- B. 216 m
- C. 1.5 m
- D. 0.125 m

**A**　Rearrange the radial acceleration relation to obtain 12×12÷18=8 m. Choose A.

错误选项核对

- B　两量相乘
- C　误求角速度
- D　半径取倒数

内容指纹 `0e604f5e5ce1a4de60269abca2b61a3e77f88db6921206da93763de79995ff8b`

### 第 3 组 · P-MECH-005-V8 · 中等

两个质点原来相吸的力为 36 N。将其中一个质量加倍，同时把间距增至原先的 3 倍，新引力多大？

- A. 8 N
- B. 72 N
- C. 4 N
- D. 24 N

**A**　质量比直接相乘，距离比要平方，36×2÷9=8 N。选 A。

Two point masses attract with 36 N. Double just one mass and increase the separation to 3 times its old value. What force remains?

- A. 8 N
- B. 72 N
- C. 4 N
- D. 24 N

**A**　Scale by mass and inverse squared separation, 36×2÷9=8 N. Choose A.

错误选项核对

- B　遗漏距离
- C　遗漏质量
- D　距离未平方

内容指纹 `135be30899d3fcf398e3c6f5b6c833ddf0899a00bd958440584915ba2852b07d`

### 第 3 组 · P-MECH-005-V9 · 中等

同一中心天体的两条圆轨道上，卫星速率分别为 9 km/s 和 3 km/s。较大轨道的半径是较小轨道的几倍？

- A. 9
- B. 6
- C. 27
- D. 3

**A**　半径与速率平方成反比，(9÷3)²=9。选 A。

For circular motion about one central mass, two orbital speeds are 9 km/s and 3 km/s. What is the larger radius divided by the smaller?

- A. 9
- B. 6
- C. 27
- D. 3

**A**　Radius varies inversely with speed squared, giving (9÷3)²=9. Choose A.

错误选项核对

- B　速度相减
- C　取立方
- D　未平方

内容指纹 `944c409dc857cf8bacb7322cfd992e71aa1f545a2d9efbc37897843695820d96`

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

### 第 3 组 · P-MECH-006-V7 · 基础

一个振子周期为 0.25 s，连续振动 9 s 完成多少次全振动？

- A. 2.25
- B. 4
- C. 18
- D. 36

**D**　完整周期数为 9÷0.25=36。选 D。

An oscillator takes 0.25 s per cycle. How many cycles does it complete during 9 s?

- A. 2.25
- B. 4
- C. 18
- D. 36

**D**　Divide total time by cycle duration, 9÷0.25=36. Choose D.

错误选项核对

- A　误乘周期
- B　只求频率
- C　重复折半

内容指纹 `8d3417d9c38000328f4b9c5ddfd571ae5ded7de06371be7cd47897bcb2d1c378`

### 第 3 组 · P-MECH-006-V8 · 中等

波以 24 m/s 传播，某时刻从第一个波峰到第七个波峰相距 18 m。频率是多少？

- A. 3 Hz
- B. 4 Hz
- C. 8 Hz
- D. 144 Hz

**C**　峰间有六个波长，频率为 24×6÷18=8 Hz。选 C。

A periodic wave travels at 24 m/s. In a snapshot the first and seventh successive crests are 18 m apart. Find the frequency.

- A. 3 Hz
- B. 4 Hz
- C. 8 Hz
- D. 144 Hz

**C**　There are six spacings, giving 24×6÷18=8 Hz. Choose C.

错误选项核对

- A　取波长
- B　把峰距当半波
- D　漏除距离

内容指纹 `9e97706d61da07b8f8c967f40b34d36cc0362cec9a4f98bf03c1b48ec3e21061`

### 第 3 组 · P-MECH-006-V9 · 中等

振子在 3 个完整周期内通过 96 cm 的路程。两个转折点相距多少？

- A. 48 cm
- B. 32 cm
- C. 8 cm
- D. 16 cm

**D**　每周期跨越端点间距两次，故 96÷(3×2)=16 cm。选 D。

A vibrating mass travels 96 cm during 3 complete cycles. What distance separates its turning points?

- A. 48 cm
- B. 32 cm
- C. 8 cm
- D. 16 cm

**D**　Each cycle covers the span twice, so 96÷(3×2)=16 cm. Choose D.

错误选项核对

- A　遗漏周期数
- B　取单周期路程
- C　只求振幅

内容指纹 `bd03521065804eaeb88b7852c796c0853bca5988fe90d0eba0b508e766ed8ba8`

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

电容为 6 μF 的电容器电压从 4 V 增到 9 V，正极板电荷量增加多少？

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

- A　误取初始电荷量
- B　只看电压
- C　只算末态电荷量

内容指纹 `6d11c75595e7c7c6550d1b1c7fc99a5b31bf91498423d6622fcd3ef5e36abb12`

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

### 第 3 组 · P-EM-001-V7 · 基础

匀强电场向右，场强为 7 N/C。取向右为正，−3 μC 电荷的电场力为多少？

- A. -21 μN
- B. -3 μN
- C. 7 μN
- D. 21 μN

**A**　力的方向与场相反，−3×7=−21 μN。选 A。

An electric field of 7 N/C points right. With right positive, give the signed force on −3 μC.

- A. -21 μN
- B. -3 μN
- C. 7 μN
- D. 21 μN

**A**　The force points left because the sign of the charge is negative, so −3×7=−21 μN. Choose A.

错误选项核对

- B　只写电量
- C　取场强
- D　漏电荷符号

内容指纹 `90581931d4f2577570724ea498dee41e9a35205653cfb09ef8c2759716d74266`

### 第 3 组 · P-EM-001-V8 · 中等

正电荷 6 C 从电势 15 V 处出发，电场做正功 42 J。终点电势是多少？

- A. 8 V
- B. 90 V
- C. 22 V
- D. 7 V

**A**　正电荷的电势下降，15−42÷6=8 V。选 A。

A positive charge of 6 C leaves a point at 15 V. The field does 42 J of positive work on it. Find the destination potential.

- A. 8 V
- B. 90 V
- C. 22 V
- D. 7 V

**A**　The final potential is lower by the work per charge, 15−42÷6=8 V. Choose A.

错误选项核对

- B　误算初始能量
- C　加上电势降
- D　只求电势差

内容指纹 `de5e53d96a057b74e29de9ed7b6a19b6d2f5884c7f1c83a4e3b909321c92c7d6`

### 第 3 组 · P-EM-001-V9 · 中等

平行板电容器充电到 9 V 后断开电源，板距增至原来的 3 倍。忽略漏电和边缘效应，其余条件不变。新电压是多少？

- A. 81 V
- B. 27 V
- C. 9 V
- D. 3 V

**B**　孤立极板电荷量固定，电容降为原来的三分之一，故 9×3=27 V。选 B。

A parallel plate capacitor is disconnected after charging to 9 V. Its plate spacing increases by a factor of 3. With no leakage or fringing and all else fixed, what is the voltage now?

- A. 81 V
- B. 27 V
- C. 9 V
- D. 3 V

**B**　Fixed charge and one third the capacitance give 9×3=27 V. Choose B.

错误选项核对

- A　误用平方
- C　当电源仍连接
- D　比例颠倒

内容指纹 `85957b49687a5103d73f8b0787d4311ad026ff1b70a7efe83f29f54a30694a52`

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
- B　把电流数值当作电压
- C　取电动势

内容指纹 `d8085cd8e99ece9f1c8060b7963f5006c77651822270b323047846478bf86cd1`

### 第 3 组 · P-EM-002-V7 · 基础

电阻 3 Ω 和 9 Ω 串联，两端总电压为 20 V。较大电阻分得多少电压？

- A. 15 V
- B. 10 V
- C. 5 V
- D. 20 V

**A**　电压按阻值分配，20×9÷12=15 V。选 A。

A voltage divider splits 20 V between a 3 Ω section and a 9 Ω section connected end to end without a load. What voltage does the latter receive?

- A. 15 V
- B. 10 V
- C. 5 V
- D. 20 V

**A**　Partition voltage in proportion to resistance, 20×9÷12=15 V. Choose A.

错误选项核对

- B　平均分压
- C　取小电阻
- D　取总压

内容指纹 `88bdeef068459126994a43ddadd09924b0f30dd478a7b6d6b27022fbfe61f488`

### 第 3 组 · P-EM-002-V8 · 中等

通过 5 Ω 电阻的恒定电流在 8 s 内产生 360 J 的热量。电流多大？

- A. 15 A
- B. 45 A
- C. 9 A
- D. 3 A

**D**　热量与电流平方成正比，√(360÷40)=3 A。选 D。

Steady current generates 360 J in a 5 Ω heating element over 8 s. Find the current magnitude.

- A. 15 A
- B. 45 A
- C. 9 A
- D. 3 A

**D**　Extract the current from the heating law, √(360÷40)=3 A. Choose D.

错误选项核对

- A　算电压
- B　求功率
- C　漏开方

内容指纹 `74aa89235dd452ff03757c9f351eac06a429b5d4d36ef6dbb74fb9406732045b`

### 第 3 组 · P-EM-002-V9 · 中等

用理想电压表测电池，开路示数 18 V，接上 6 Ω 电阻后示数 12 V。求电池内阻。

- A. 3 Ω
- B. 2 Ω
- C. 9 Ω
- D. 6 Ω

**A**　回路电流为 2 A，内阻为 (18−12)÷2=3 Ω。选 A。

An ideal meter reads 18 V across an open battery but 12 V with a 6 Ω resistor attached. How many ohms are inside the battery?

- A. 3 Ω
- B. 2 Ω
- C. 9 Ω
- D. 6 Ω

**A**　The loop carries 2 A. The internal drop implies (18−12)÷2=3 Ω. Choose A.

错误选项核对

- B　只求电流
- C　总阻作内阻
- D　压差当电阻

内容指纹 `0148e2f25e362e6d96a97f9f45ef2ed01e5a1c714283dd5b03e360693c95ec85`

## 物理 · P-EM-003 磁场

### 第 1 组 · P-EM-003-V1 · 基础

长 2 m 的直导线与 0.4 T 匀强磁场垂直，通以 5 A，安培力多大？

- A. 0 N
- B. 4 N
- C. 2 N
- D. 0.8 N

**B**　垂直时安培力为磁感应强度、电流与有效长度之积，0.4×5×2 = 4 N。选 B。

In a uniform field of 0.4 T, a perpendicular straight conductor of length 2 m carries 5 A. How strongly is it pushed?

- A. 0 N
- B. 4 N
- C. 2 N
- D. 0.8 N

**B**　At right angles multiply flux density by current and wire length. 0.4×5×2 = 4 N. Choose B.

错误选项核对

- A　夹角错误
- C　漏长度
- D　漏电流

内容指纹 `7f5398138f8e51812deaed2dd80a663623a407dcc7858add2893af40a5b8ec87`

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

带电粒子在匀强磁场中做半径 18 cm 的圆周运动。同一粒子以相同速率垂直进入另一匀强磁场，其磁感应强度是前者的 3 倍，半径多大？

- A. 6 cm
- B. 54 cm
- C. 18 cm
- D. 2 cm

**A**　磁力充当向心力，在动量和电荷不变时半径与场强成反比，18÷3 = 6 cm。选 A。

A charge circles with radius 18 cm in a uniform field. Compare a perpendicular launch of this charge at the same speed into a different uniform field 3 times as strong. Find the new radius.

- A. 6 cm
- B. 54 cm
- C. 18 cm
- D. 2 cm

**A**　For fixed momentum and charge stronger bending reduces radius inversely. 18÷3 = 6 cm. Choose A.

错误选项核对

- B　正反比颠倒
- C　忽略变化
- D　倍数平方

内容指纹 `7f789f96c1ae5843165a56e6c7facd339f93c64fdfeb6c4b1c86a2041e14f850`

### 第 2 组 · P-EM-003-V4 · 基础

0.6 T 匀强磁场中，3 m 通电直导线与场方向成 30°，电流 4 A，求磁力大小。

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

内容指纹 `313d9238f6627f5ad1becfae28299febadb47adbd803a544bff8803b254fbbf9`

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

### 第 3 组 · P-EM-003-V7 · 基础

一根直导线垂直放在 0.8 T 匀强磁场中，场内长度 0.5 m，磁力为 2 N。电流多大？

- A. 2.5 A
- B. 4 A
- C. 0.8 A
- D. 5 A

**D**　用力除以磁感应强度与有效长度的乘积，2÷(0.8×0.5)=5 A。选 D。

A wire has 0.5 m inside a uniform 0.8 T field at right angles to it. What current produces a force of 2 N?

- A. 2.5 A
- B. 4 A
- C. 0.8 A
- D. 5 A

**D**　Divide force by the product of field and active length, 2÷(0.8×0.5)=5 A. Choose D.

错误选项核对

- A　遗漏长度
- B　遗漏磁场
- C　误作连乘

内容指纹 `e762fccae89d4cfbd02e91fd99239fccddcad03c8057df1146165be70d4d7d17`

### 第 3 组 · P-EM-003-V8 · 中等

带电粒子电荷为 −3 μC，速率 20 m/s，与 0.2 T 磁场夹角为 30°。磁力大小是多少？

- A. 3 μN
- B. 6 μN
- C. 12 μN
- D. -6 μN

**B**　用电荷量绝对值和横向速度，3×20×0.2×0.5=6 μN。选 B。

The velocity of a particle carrying −3 μC makes an angle of 30° with a field of 0.2 T. At 20 m/s, how large is the magnetic deflection force?

- A. 3 μN
- B. 6 μN
- C. 12 μN
- D. -6 μN

**B**　Use absolute charge and transverse speed, 3×20×0.2×0.5=6 μN. Choose B.

错误选项核对

- A　正弦重复
- C　漏正弦
- D　带入负号

内容指纹 `ef096cba2bdba1116bc06549211bd011c26ac391ed9df50c6fd02f44893fc213`

### 第 3 组 · P-EM-003-V9 · 中等

同一非相对论带电粒子垂直射入匀强磁场时轨道半径为 10 cm。另一次垂直入射，速率为原来的 3 倍，磁感应强度变为原来的 2 倍。半径是多少？

- A. 5 cm
- B. 15 cm
- C. 60 cm
- D. 30 cm

**B**　半径正比于速率、反比于磁感应强度，10×3÷2=15 cm。选 B。

A nonrelativistic charge follows a circle of radius 10 cm in a uniform magnetic field. In another perpendicular launch its speed is multiplied by 3 and flux density by 2. Find the new radius.

- A. 5 cm
- B. 15 cm
- C. 60 cm
- D. 30 cm

**B**　The speed factor enters above the field factor, 10×3÷2=15 cm. Choose B.

错误选项核对

- A　只改场强
- C　比例方向错误
- D　只改速率

内容指纹 `fa570ad94ff960456d391a419cd75c71abcfd43ec276618669590347583d2d32`

## 物理 · P-EM-004 电磁感应

### 第 1 组 · P-EM-004-V1 · 基础

单匝线圈面积 0.3 m²，平面垂直于 0.8 T 匀强磁场，磁通量大小为多少？

- A. 0.8 Wb
- B. 0.24 Wb
- C. 0.3 Wb
- D. 0 Wb

**B**　面法线平行于磁场，因此垂直投影面积就是线圈面积，0.3×0.8 = 0.24 Wb。选 B。

A uniform 0.8 T field points along the normal of a single loop enclosing 0.3 m². How much flux crosses the opening?

- A. 0.8 Wb
- B. 0.24 Wb
- C. 0.3 Wb
- D. 0 Wb

**B**　The entire area faces the field so use its product with flux density. 0.3×0.8 = 0.24 Wb. Choose B.

错误选项核对

- A　漏面积
- C　漏场强
- D　误用角度

内容指纹 `5d28b49a36b65f3141fe52203921abdca444ca20ac9e9de637e80de6675aa4cc`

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

A coil of 25 turns flips in 0.5 s, changing flux per turn from 0.06 Wb to −0.06 Wb. What is the absolute value of its emf averaged over the flip.

- A. 0.24 V
- B. 6 V
- C. 0.12 V
- D. 3 V

**B**　Reversal doubles the flux change before evaluating the linkage rate. 25×(0.06+0.06)÷0.5 = 6 V. Choose B.

错误选项核对

- A　漏匝数
- C　混淆磁通变化和电动势
- D　忽略末态

内容指纹 `1b9906d344213df2fdc654487fc238bfa2ef2bdac22a651d61e72a4469c4885e`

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

### 第 3 组 · P-EM-004-V7 · 基础

匀强磁场与面积为 0.9 m² 的平面线圈平行，磁感应强度 0.2 T。穿过线圈的磁通量是多少？

- A. 0.9 Wb
- B. 0 Wb
- C. 0.2 Wb
- D. 0.18 Wb

**B**　没有垂直于该面的磁场分量，磁通量为 0 Wb。选 B。

A uniform field of 0.2 T lies in the plane of a loop enclosing 0.9 m². Find the magnetic flux.

- A. 0.9 Wb
- B. 0 Wb
- C. 0.2 Wb
- D. 0.18 Wb

**B**　There is no normal field component, so the flux is 0 Wb. Choose B.

错误选项核对

- A　面积当磁通
- C　场强当磁通
- D　忽略方向

内容指纹 `33c32c993f6a0af4acb573fe6ee2090dd2ed65739d4ded7bf61145aa994b4c47`

### 第 3 组 · P-EM-004-V8 · 中等

线圈有 60 匝，平均感应电动势大小为 9 V，历时 0.4 s。每匝的磁通量变化量大小相同，求其大小。

- A. 0.15 Wb
- B. 0.06 Wb
- C. 0.6 Wb
- D. 3.6 Wb

**B**　总磁通链变化量平分给各匝，9×0.4÷60=0.06 Wb。选 B。

A 60-turn coil has an average emf of magnitude 9 V over 0.4 s. All turns have the same flux change. Find its magnitude per turn.

- A. 0.15 Wb
- B. 0.06 Wb
- C. 0.6 Wb
- D. 3.6 Wb

**B**　Divide the linkage change among turns, 9×0.4÷60=0.06 Wb. Choose B.

错误选项核对

- A　漏乘时间
- C　小数点错位
- D　漏除匝数

内容指纹 `ac342de5a535950274a097b319604826dc82d13e62880548e66bd834fb65fb6d`

### 第 3 组 · P-EM-004-V9 · 中等

匀强磁场 0.5 T 垂直导轨平面，长 0.8 m 的棒横跨导轨并垂直于运动方向。闭合回路总电阻 2 Ω，稳恒电流为 1.2 A，仅棒运动。棒速多大？

- A. 3 m/s
- B. 2.4 m/s
- C. 4.8 m/s
- D. 6 m/s

**D**　动生电动势等于回路压降，1.2×2÷(0.5×0.8)=6 m/s。选 D。

A field of 0.5 T is normal to the rails. A 0.8 m bar spans them perpendicular to its motion. Only the bar moves. The loop of total resistance 2 Ω carries 1.2 A steadily. Find the speed.

- A. 3 m/s
- B. 2.4 m/s
- C. 4.8 m/s
- D. 6 m/s

**D**　Equate motional emf to the circuit drop, 1.2×2÷(0.5×0.8)=6 m/s. Choose D.

错误选项核对

- A　漏乘电阻
- B　只求电动势
- C　漏除长度

内容指纹 `12e88e3e1b27c975faf880014345cc748025c45d7495f729f7cbba8a08524a6a`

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

同温度下氦气和氖气的每个粒子平均平动动能有何关系？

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

内容指纹 `e362630f962d7045f1206a57d103662b7a34549a8b2f2b388802ad919807f1c6`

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

一定量理想气体等温压缩到较小体积，哪项微观量增大？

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

内容指纹 `b5967f4e5695e6ad9780f2edcccec3ae55dc09ab67d528bd05a6418e44c2aeb3`

### 第 2 组 · P-THERM-001-V6 · 中等

两罐同种单原子理想气体温度相同，甲的原子数是乙的两倍，甲的内能是乙的几倍？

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

内容指纹 `514c07fa4642b6858ae42f2efc7cce220beed672a85eed570e1b5296a720244c`

### 第 3 组 · P-THERM-001-V7 · 基础

温度不变时，悬浮颗粒的布朗运动为何没有固定方向？

- A. 液体整体朝上流
- B. 所有碰撞同时发生
- C. 粒子没有惯性
- D. 各方向撞击有随机涨落

**D**　分子从各方向撞击，瞬时合力不断改变方向。选 D。

Why does a suspended grain have no preferred direction in Brownian motion at uniform temperature?

- A. The fluid flows upward
- B. Collisions are simultaneous
- C. The grain lacks inertia
- D. Impacts fluctuate randomly

**D**　Bombardment from all sides gives a rapidly changing resultant force. Choose D.

错误选项核对

- A　假定对流
- B　误认同步
- C　否认惯性

内容指纹 `dc5a006e4555301c3a3b1f2a9a040c92683f689714f53e8844b2c563da145f51`

### 第 3 组 · P-THERM-001-V8 · 中等

密封容器内的理想气体温度不变，体积减半。器壁单位面积每秒接收的法向冲量怎样改变？

- A. 变为四倍
- B. 减半
- C. 变为两倍
- D. 不变

**C**　粒子速率分布不变而数密度加倍，动量通量也加倍。选 C。

A sealed ideal gas contracts to half its volume at unchanged temperature. How does the normal impulse delivered per unit wall area per second change?

- A. Quadruples
- B. Halves
- C. Doubles
- D. Stays fixed

**C**　At the same speed distribution twice the particle density means twice the momentum flux. Choose C.

错误选项核对

- A　误用平方
- B　体积比反用
- D　忽略密度

内容指纹 `7a3dda38573f1832683f8a453b84bf9e7d3ebaaea92c44f563f05874bad575e1`

### 第 3 组 · P-THERM-001-V9 · 中等

理想气体分子的平均平动动能满足 m vᵣₘₛ² / 2 = 3 k T / 2，其中 m 是分子质量，vᵣₘₛ 是方均根速率，k 为玻尔兹曼常量，T 为绝对温度。两种理想气体温度相同，甲粒子质量为乙的四倍，甲的方均根速率与乙之比是多少？

- A. 0.5
- B. 1
- C. 0.25
- D. 2

**A**　平均平动动能相同，速率平方均值与质量成反比，取平方根得到 0.5。选 A。

The mean translational kinetic energy of an ideal gas molecule satisfies m vᵣₘₛ² / 2 = 3 k T / 2, where m is its mass, vᵣₘₛ its root mean square speed, k the Boltzmann constant and T the absolute temperature. At equal temperatures an ideal gas particle of type A has four times the mass of type B. Find the ratio of root mean square speeds A to B.

- A. 0.5
- B. 1
- C. 0.25
- D. 2

**A**　Equal mean translational energy makes mean squared speed inversely proportional to mass. Taking the root gives 0.5. Choose A.

错误选项核对

- B　误认等速
- C　忘记开根
- D　质量比反用

内容指纹 `8cc935accc61fe4f31915eaba27b047ba97ee60136f9ea56d48b88bd650d600b`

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

密闭理想气体等温由 12 L 压到 8 L，初压 80 kPa，求末压（单位 kPa）。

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

内容指纹 `65ebd65d3f30ac0f3019a7c5a772afd5fde5e3584d2ae938b66fc1ec300ed92a`

### 第 2 组 · P-THERM-002-V4 · 基础

恒压气囊内的理想气体不泄漏，温度从 400 K 降至 300 K 后体积为 9 L，求原体积。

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

内容指纹 `2b2ce5c90e5ba871fc447b2ebadeb804b1463d5e4c4def8a9a1828ff6cc8ede4`

### 第 2 组 · P-THERM-002-V5 · 中等

理想气体初压 120 kPa，体积 2 L，温度 320 K，膨胀至 5 L 时温度 400 K，气量不变，求压强。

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

内容指纹 `30129c2b4037f5b1c3395937b013aaba5172840b820a22ccdf37c0b346284b77`

### 第 2 组 · P-THERM-002-V6 · 中等

等温膨胀时气缸内定量理想气体压强从 210 kPa 降到 70 kPa，原体积 4 L，末体积是多少升？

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

内容指纹 `0f5a4af0ceac4d25af682fe6d43f365dff5fb32b6d89998b753d16b02cc1a52b`

### 第 3 组 · P-THERM-002-V7 · 基础

气缸内定量理想气体在恒压下体积由 3 L 增至 4 L，初始温度 270 K，最终温度是多少？

- A. 90 K
- B. 202.5 K
- C. 270 K
- D. 360 K

**D**　绝对温度按体积比放大，270×4÷3=360 K。选 D。

A piston keeps the pressure steady while an ideal sample occupying 3 L at 270 K grows to 4 L without leaking. What does a thermometer read now?

- A. 90 K
- B. 202.5 K
- C. 270 K
- D. 360 K

**D**　Scale absolute temperature by expansion, 270×4÷3=360 K. Choose D.

错误选项核对

- A　只求升温
- B　用反比
- C　当等温

内容指纹 `4e5b50ee8503618bb9240f494f4acc3c653d88eea5cba64b42d58e782135747d`

### 第 3 组 · P-THERM-002-V8 · 中等

带活塞的密封汽缸装有 6 L 理想气体，初始读数为 100 kPa 和 300 K。压至 5 L 后压强为 150 kPa，求热力学温度。

- A. 375 K
- B. 250 K
- C. 240 K
- D. 450 K

**A**　温度按压强和体积的乘积缩放，300×150×5÷(100×6)=375 K。选 A。

A sealed piston holds 6 L of ideal gas at 100 kPa and 300 K. After compression to 5 L the gauge shows 150 kPa absolute. What is the temperature?

- A. 375 K
- B. 250 K
- C. 240 K
- D. 450 K

**A**　Compare the products in the two states since the amount does not change, 300×150×5÷(100×6)=375 K. Choose A.

错误选项核对

- B　只用体积
- C　两比颠倒
- D　只用压强

内容指纹 `a24bb781f3cb1a02f10f0e94fc348db0d4993b33c12b182185278e9e7aaefecb`

### 第 3 组 · P-THERM-002-V9 · 中等

理想气体等温压缩，气量不变，压强由 60 kPa 增至 100 kPa，体积减少了 8 L，求初始体积。

- A. 20 L
- B. 12 L
- C. 8 L
- D. 32 L

**A**　末体积是初体积的 0.6 倍，故初体积为 8÷0.4=20 L。选 A。

An ideal gas of fixed amount loses 8 L of volume as its pressure rises from 60 kPa to 100 kPa isothermally. How large was it initially?

- A. 20 L
- B. 12 L
- C. 8 L
- D. 32 L

**A**　The final fraction is 0.6. Divide by the lost fraction to get 8÷0.4=20 L. Choose A.

错误选项核对

- B　求了末态
- C　只取变化
- D　混入两体积和

内容指纹 `7b6e20a61f00f7ca2c258696aa7789c994accd234633ecb3d333634068257d42`

## 物理 · P-THERM-003 热力学第一定律

### 第 1 组 · P-THERM-003-V1 · 基础

密闭气缸中的气体吸收 170 J 热量，推动活塞输出 65 J 功，缸中气体的内能增量是多少？

- A. 235 J
- B. -105 J
- C. 105 J
- D. 170 J

**C**　吸收的热量扣除输出的机械功，剩余部分储为内能，170-65 = 105 J。选 C。

Inside a closed cylinder the gas takes in 170 J by heating while pushing a piston with 65 J of mechanical output. By how much does the stored energy rise?

- A. 235 J
- B. -105 J
- C. 105 J
- D. 170 J

**C**　Remove the work delivered from the heat input. 170-65 = 105 J. Choose C.

错误选项核对

- A　把两项相加
- B　符号相反
- D　漏输出

内容指纹 `88032897cd14cc728f16f218430677e558eaace03ae0fcfe9d1be5731d3cae52`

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
- D　漏计第二阶段的定容吸热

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

系统回到初态时对外做净功 95 J，期间吸热 300 J，向外放出了多少热量？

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

内容指纹 `78954f935c9ab8cec45dd8f2d5f4dbbdd8f418f14909693e317dfaae97f7d701`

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

### 第 3 组 · P-THERM-003-V7 · 基础

气体吸热 95 J 后内能增加 70 J，其余能量全部用于对外做功，输出的功是多少？

- A. 165 J
- B. -25 J
- C. 70 J
- D. 25 J

**D**　由能量收支得输出功为 95−70=25 J。选 D。

Of the 95 J supplied as heat to a gas, only 70 J accumulates internally. How many joules are transferred mechanically to the surroundings?

- A. 165 J
- B. -25 J
- C. 70 J
- D. 25 J

**D**　Energy balance leaves mechanical output of 95−70=25 J. Choose D.

错误选项核对

- A　相加
- B　反号
- C　只取内能

内容指纹 `c54ece389a5a6671a4c0cdf95b6e275b72b225d7cd0dace4e7909033888aaed5`

### 第 3 组 · P-THERM-003-V8 · 中等

热机每循环排热 640 J，净输出功 160 J。该循环的热效率是多少？

- A. 0.75
- B. 0.2
- C. 0.8
- D. 0.25

**B**　吸热量等于排热与输出功之和，效率为 160÷800=0.2。选 B。

In each cycle an engine rejects 640 J and delivers net work 160 J. What fraction of heat input becomes work?

- A. 0.75
- B. 0.2
- C. 0.8
- D. 0.25

**B**　Heat supplied equals heat rejected plus work. Efficiency is 160÷800=0.2. Choose B.

错误选项核对

- A　用错误比例取补
- C　排热比例
- D　排热作分母

内容指纹 `7f9543ca9f11ca90a9fc4ac896ea4234720af4f00e5d1f57bcbc283d7326385c`

### 第 3 组 · P-THERM-003-V9 · 中等

密闭气体先定容放热 90 J，再绝热压缩，外界对其做功 55 J。只考虑体积功，总内能变化是多少？

- A. 55 J
- B. 35 J
- C. -35 J
- D. -145 J

**C**　放热取负，外界输入功取正，−90+55=−35 J。选 C。

A sealed gas cools at constant volume, releasing 90 J. An insulated piston then does 55 J on it. Calculate the signed energy gain with no other transfers.

- A. 55 J
- B. 35 J
- C. -35 J
- D. -145 J

**C**　Heat leaves while work enters, giving −90+55=−35 J. Choose C.

错误选项核对

- A　漏放热
- B　两项反号
- D　功也取负

内容指纹 `696c2587c805f6e9fe7901ac0926d81f7ea874d6eca91b8490835bfb95007b05`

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

一个人距平面镜 4 m，沿法线向镜面走近 1.5 m，人与像相距多少？

- A. 6.5 m
- B. 5 m
- C. 2.5 m
- D. 11 m

**B**　像到镜面与人到镜面的距离相同，将剩余距离加倍，(4-1.5)×2 = 5 m。选 B。

A person stands 4 m from a plane mirror and walks 1.5 m toward it along the normal. Find the final separation from the image.

- A. 6.5 m
- B. 5 m
- C. 2.5 m
- D. 11 m

**B**　Double the remaining distance from person to mirror. (4-1.5)×2 = 5 m. Choose B.

错误选项核对

- A　只改一边
- C　只计物距
- D　方向相反

内容指纹 `2f4c8d9fc797dd38b4e998d3842b85e8ee7d43ebaa3859f2b554137948cbf3ae`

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

### 第 3 组 · P-OPT-001-V7 · 基础

光线以 27° 入射角照到平面镜，反射线与镜面夹角为多少度？

- A. 27
- B. 36
- C. 54
- D. 63

**D**　反射角从法线量起，对镜面取余角 90−27=63。选 D。

A flat reflector receives a beam tilted by 27° from the normal. Measure the outgoing beam from the reflecting plane in degrees.

- A. 27
- B. 36
- C. 54
- D. 63

**D**　Reflection preserves the angle to the normal, so the surface angle is 90−27=63. Choose D.

错误选项核对

- A　误取法线夹角
- B　倍角取余
- C　角度加倍

内容指纹 `b9172e92a83dac054cde0d7c6965c6b4a25aa44bb42e86eb2a11d40c5af63f59`

### 第 3 组 · P-OPT-001-V8 · 中等

光从折射率 1.2 的介质进入折射率 1.6 的介质。若折射角正弦为 0.45，入射角正弦是多少？

- A. 0.3375
- B. 0.72
- C. 0.45
- D. 0.6

**D**　按折射定律反推，1.6×0.45÷1.2=0.6。选 D。

Light crosses from index 1.2 to index 1.6. The sine on the transmitted side is 0.45. Find the sine on the incident side, with angles from the normal.

- A. 0.3375
- B. 0.72
- C. 0.45
- D. 0.6

**D**　Solve the refraction law backwards, 1.6×0.45÷1.2=0.6. Choose D.

错误选项核对

- A　比值倒置
- B　未除初折射率
- C　忽略折射

内容指纹 `b7b9cb04d30502c45565c7f0e8a6ab96ee370ad45240c40cc4bd4b7151feb604`

### 第 3 组 · P-OPT-001-V9 · 中等

物体与其平面镜像初始相距 18 m，物体沿法线靠近镜面 4 m，镜面固定。新的物像间距是多少？

- A. 26 m
- B. 10 m
- C. 14 m
- D. 5 m

**B**　物和像各靠近同样的距离，18−2×4=10 m。选 B。

An object and its reflection are initially 18 m apart. The object approaches a stationary plane mirror by 4 m along the normal. Find the new gap between object and image.

- A. 26 m
- B. 10 m
- C. 14 m
- D. 5 m

**B**　The image approaches as well, leaving 18−2×4=10 m. Choose B.

错误选项核对

- A　方向反了
- C　只扣物体移动
- D　只求物距

内容指纹 `994740f335956d20a357f62416b1a78a1f956091dd46af860d1347a0cef295d5`

## 物理 · P-OPT-002 物理光学

### 第 1 组 · P-OPT-002-V1 · 基础

双缝实验小角度近似下条纹间距 3 mm，保持光源与缝距不变，将屏距变为原来的 2 倍，间距为多少？

- A. 12 mm
- B. 1.5 mm
- C. 3 mm
- D. 6 mm

**D**　在双缝小角度近似下，明纹间距随屏到缝的距离同比例增加，3×2 = 6 mm。选 D。

In the small-angle regime a two-slit pattern repeats every 3 mm. Move the screen to 2 times its former distance with no other changes. How far apart are adjacent bright lines now?

- A. 12 mm
- B. 1.5 mm
- C. 3 mm
- D. 6 mm

**D**　Fringe intervals grow directly with screen distance for small angles. 3×2 = 6 mm. Choose D.

错误选项核对

- A　误用平方
- B　比例颠倒
- C　间距不变

内容指纹 `82bd574684f43700baaaaa45a4f621051df1968999a68c7721ef2a54364e905d`

### 第 1 组 · P-OPT-002-V2 · 中等

远场衍射中，始终能看到中央两侧的第一暗纹。同一束单色光通过单缝，屏距固定，缝变窄后中央亮带如何变化？

- A. 变宽
- B. 变成直线而无宽度
- C. 变窄
- D. 宽度不变

**A**　单缝越窄衍射越显著，中央两侧第一暗纹向外移动。选 A。

In the far field with the first minima still visible, at fixed screen distance what happens to the central bright band when a single slit is narrowed for monochromatic light?

- A. Widens
- B. Becomes a line of zero width
- C. Narrows
- D. Width is unchanged

**A**　A smaller aperture increases diffraction and pushes the first minima outward. Choose A.

错误选项核对

- B　认为无扩散
- C　几何投影思维
- D　忽略缝宽

内容指纹 `1e9f0cfe7b6f398d51d6159f728935bf2fc78d27630caec5b6f141fff7b46576`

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

小角度近似下，用同一单色光照射双缝，屏位置固定。原条纹间距 8 mm，缝距增至原来的 4 倍，新条纹间距多少？

- A. 32 mm
- B. 0.5 mm
- C. 8 mm
- D. 2 mm

**D**　相邻亮纹所需的光程差增量相同，缝距变大使对应的角度间隔变小，间距与缝距成反比，8÷4 = 2 mm。选 D。

Under the small-angle approximation, monochromatic fringes initially lie 8 mm apart. At fixed screen distance increase slit separation by a factor of 4. What spacing results?

- A. 32 mm
- B. 0.5 mm
- C. 8 mm
- D. 2 mm

**D**　A wider slit baseline reduces angular spacing in inverse proportion. 8÷4 = 2 mm. Choose D.

错误选项核对

- A　比例颠倒
- B　误用平方
- C　间距不变

内容指纹 `25027d396018eadc90f0936691f707e38d3d20d5a3cec00eaad65cffeda03421`

### 第 2 组 · P-OPT-002-V5 · 中等

远场条件下固定狭缝和屏，红光与紫光分别正入射，哪种光的中央衍射亮带更宽？

- A. 都无衍射
- B. 紫光
- C. 一样宽
- D. 红光

**D**　红光波长比紫光长，相同狭缝下较长波长对应更大的衍射角。选 D。

In the far field at normal incidence on one narrow slit with a fixed screen, compare central diffraction widths for red and violet.

- A. Neither diffracts
- B. Violet is wider
- C. They are equal
- D. Red is wider

**D**　Red has a longer wavelength so its central maximum spans a larger angle. Choose D.

错误选项核对

- A　认为只有机械波衍射
- B　波长顺序相反
- C　忽略颜色

内容指纹 `2cdf7ccc1f989ea672662387ece7ba9269e6710e1d245f698c2bcc91366bcb18`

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

### 第 3 组 · P-OPT-002-V7 · 基础

双缝小角度干涉中，只将波长变成原来的一半，原相邻亮纹相距 9 mm。新间距是多少？

- A. 2.25 mm
- B. 18 mm
- C. 9 mm
- D. 4.5 mm

**D**　条纹间距与波长成正比，9÷2=4.5 mm。选 D。

In small-angle interference from two slits the original bright fringe spacing is 9 mm. Only the wavelength is halved. Find the new spacing.

- A. 2.25 mm
- B. 18 mm
- C. 9 mm
- D. 4.5 mm

**D**　The fringe separation follows wavelength linearly, so 9÷2=4.5 mm. Choose D.

错误选项核对

- A　误用平方
- B　误用反比
- C　忽略波长

内容指纹 `1bacd3619ff0b2acf7cb7fb34fe65c7f7915f182b728f7b878e9afd70be8bd62`

### 第 3 组 · P-OPT-002-V8 · 中等

单缝远场衍射中，波长和缝宽同时加倍，屏距不变，中央亮纹宽度如何变化？

- A. 扩大一倍
- B. 保持原宽
- C. 扩大为四倍
- D. 缩至一半

**B**　首个暗纹的方向只由波长与缝宽之比决定，两者同比改变。选 B。

For far-field single-slit diffraction, both wavelength and slit width double while screen distance stays fixed. What happens to the central maximum width?

- A. It doubles
- B. It stays the same
- C. It quadruples
- D. It halves

**B**　The first minima depend on a ratio that remains invariant under common scaling. Choose B.

错误选项核对

- A　只看波长
- C　当成乘积
- D　只看缝宽

内容指纹 `37028e6f0f8488da6b61ae015f6b2f93b10a21ac434589860b873d93180c981f`

### 第 3 组 · P-OPT-002-V9 · 中等

线偏振光通过理想偏振片，电场与透光轴夹角为 θ。透射与入射电场振幅之比为 cos θ，光强与振幅的平方成正比。若 θ = 60°，透射光强是入射光强的几倍？

- A. 0.75
- B. 0.5
- C. 1
- D. 0.25

**D**　场振幅投影系数为 0.5，光强比为 0.5×0.5=0.25。选 D。

For linearly polarized light incident on an ideal polarizer, the transmitted to incident field amplitude ratio is cos θ, where θ is the angle between the incident electric field and the transmission axis. Intensity is proportional to the square of the amplitude. For θ = 60°, what fraction of incident intensity emerges?

- A. 0.75
- B. 0.5
- C. 1
- D. 0.25

**D**　The transmitted field fraction is 0.5, so the intensity ratio is 0.5×0.5=0.25. Choose D.

错误选项核对

- A　误用正弦平方
- B　忘记平方
- C　忽略方向

内容指纹 `0bb766f5723ff58d15cfe7a17b268217ab12720690d0c970a35ce0073394c251`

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

A photon initially has 2.5 eV. Increase the frequency to 3 times its initial value and illuminate metal of work function 4 eV. Find maximum kinetic energy.

- A. 1.5 eV
- B. 3.5 eV
- C. 7.5 eV
- D. 11.5 eV

**B**　Scale photon energy directly with frequency before paying the escape cost. 2.5×3-4 = 3.5 eV. Choose B.

错误选项核对

- A　将原能量与逸出功的差取绝对值
- C　只算光子能量
- D　把功加上

内容指纹 `e64812b917359f48892c695e2b5fd836d09e4e3c9adba5423e839b5f0ab38570`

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

真空波长加倍前光子能量为 9 eV，新光照射逸出功为 2 eV 的表面，光电子的最大动能是多少？

- A. 6.5 eV
- B. 7 eV
- C. 4.5 eV
- D. 2.5 eV

**D**　波长加倍使频率减半，单光子能量也减半，剩余能量转为电子动能，9÷2-2 = 2.5 eV。选 D。

Before doubling the vacuum wavelength each photon carried 9 eV. For the new light and a surface threshold of 2 eV, what is the maximum photoelectron kinetic energy?

- A. 6.5 eV
- B. 7 eV
- C. 4.5 eV
- D. 2.5 eV

**D**　Longer wavelength halves the energy quantum here so subtract the threshold from that reduced value. 9÷2-2 = 2.5 eV. Choose D.

错误选项核对

- A　把功加上
- B　漏频率变化
- C　只算光子能量

内容指纹 `26edef618c700b2cdf21f922105cdaad458ed2b9ca9d375c3ac84ed4507822c0`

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

### 第 3 组 · P-MODERN-001-V7 · 基础

金属逸出功 2.8 eV，要使光电子最大初动能为 0.9 eV，每个光子应有多少能量？

- A. 0.9 eV
- B. 1.9 eV
- C. 3.7 eV
- D. 2.8 eV

**C**　入射能量需兼顾逸出与运动，2.8+0.9=3.7 eV。选 C。

Emission costs 2.8 eV in a metal. What photon energy yields a peak photoelectron kinetic energy of 0.9 eV?

- A. 0.9 eV
- B. 1.9 eV
- C. 3.7 eV
- D. 2.8 eV

**C**　Supply both release cost and kinetic energy, 2.8+0.9=3.7 eV. Choose C.

错误选项核对

- A　只取动能
- B　相减
- D　只取逸出功

内容指纹 `f207fb22a0ca771b4b9f6a58447bb416e2e50916252546a741e79edcb0cd3d4f`

### 第 3 组 · P-MODERN-001-V8 · 中等

光子能量 4 eV 时电子最大初动能为 1 eV。照射同一金属，光频率变为 1.5 倍，新的最大初动能为多少？

- A. 2 eV
- B. 3 eV
- C. 1.5 eV
- D. 6 eV

**B**　先求逸出功，再扣除它，4×1.5−(4−1)=3 eV。选 B。

With 4 eV photons, emitted electrons reach at most 1 eV of kinetic energy. A new beam has 1.5 times the frequency. Find the new maximum kinetic energy on the same surface.

- A. 2 eV
- B. 3 eV
- C. 1.5 eV
- D. 6 eV

**B**　Deduct the unchanged release energy from the new quantum, 4×1.5−(4−1)=3 eV. Choose B.

错误选项核对

- A　只算增量
- C　动能同比放大
- D　只算新能量

内容指纹 `8e2f250bf9eef00cf08060562ad753431bfdd5a8b2459c2b44754fb7ea924253`

### 第 3 组 · P-MODERN-001-V9 · 中等

某光电管的遏止电压大小为 0.8 V，改用光子能量增加 1.6 eV 的单色光，金属不变。新遏止电压大小是多少？

- A. 1.6 V
- B. 0.8 V
- C. 2.4 V
- D. 1.28 V

**C**　逸出功不变，最大动能的增量对应电压增量，0.8+1.6=2.4 V。选 C。

A photocell requires 0.8 V to stop the electrons. The next monochromatic beam adds 1.6 eV per photon. Find the new stopping voltage magnitude for the unchanged cathode.

- A. 1.6 V
- B. 0.8 V
- C. 2.4 V
- D. 1.28 V

**C**　The threshold cancels when taking differences, giving 0.8+1.6=2.4 V. Choose C.

错误选项核对

- A　只求增加量
- B　认为不变
- D　误乘

内容指纹 `42aeaa5d063ba29944539f870bb72a8bdae60b8cbef1ce924cda9abad2a29672`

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
- B　把完整能量差直接平分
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

### 第 3 组 · P-MODERN-002-V7 · 基础

原子由 −10 eV 能级吸收 6.5 eV 光子后，末能级的能量是多少？

- A. 3.5 eV
- B. 6.5 eV
- C. -3.5 eV
- D. -16.5 eV

**C**　吸收使能量上升，−10+6.5=−3.5 eV。选 C。

An atom initially at −10 eV absorbs one photon carrying 6.5 eV. Locate the final energy level.

- A. 3.5 eV
- B. 6.5 eV
- C. -3.5 eV
- D. -16.5 eV

**C**　Absorption raises the energy to −10+6.5=−3.5 eV. Choose C.

错误选项核对

- A　丢失负号
- B　以光子代末态
- D　当成发射

内容指纹 `1b87efa02fd0fc452f8e75655f4bd4a70a7847c1161e2e92f6c3199a3dba365c`

### 第 3 组 · P-MODERN-002-V8 · 中等

能量为 −1 eV 的原子分两步跃迁到 −9 eV，第一步发出 3 eV 光子，第二步光子能量多少？

- A. 5 eV
- B. 8 eV
- C. 6 eV
- D. 11 eV

**A**　总落差为 8 eV，扣除首段，8−3=5 eV。选 A。

An atom falls from −1 eV to −9 eV in two radiative steps. The first emits 3 eV. How energetic is the other photon?

- A. 5 eV
- B. 8 eV
- C. 6 eV
- D. 11 eV

**A**　Of the total drop of 8 eV, the remainder is 8−3=5 eV. Choose A.

错误选项核对

- B　未扣首段
- C　忽略初态
- D　错误相加

内容指纹 `def13a38930f9ae0204924f14e3c51945c956875446408475e06aea62773abe8`

### 第 3 组 · P-MODERN-002-V9 · 中等

氢原子按玻尔模型有能级 Eₙ=−13.6/n² eV。从 n=2 回到基态时释放多少能量？

- A. 17 eV
- B. 13.6 eV
- C. 10.2 eV
- D. 3.4 eV

**C**　激发能级为 −3.4 eV，两能级之差为 13.6−3.4=10.2 eV。选 C。

Hydrogen has Bohr levels Eₙ=−13.6/n² eV. How much energy is emitted from n=2 to the ground state?

- A. 17 eV
- B. 13.6 eV
- C. 10.2 eV
- D. 3.4 eV

**C**　The upper level is −3.4 eV, giving a gap of 13.6−3.4=10.2 eV. Choose C.

错误选项核对

- A　能量大小相加
- B　只取基态大小
- D　只取上态大小

内容指纹 `fa0043e77fdfa178fd0e74b653bd198f5abbc707c69d2aa2497f03583d900698`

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

### 第 3 组 · P-MODERN-003-V7 · 基础

质量数 56 的铁核含 30 个中子，另一个铁同位素核的质量数为 58。后者有多少个质子？

- A. 32
- B. 30
- C. 26
- D. 28

**C**　同位素质子数相等，56−30=26。选 C。

Of the 56 nucleons in one iron atom, 30 are neutrons. For the isotope with 58 nucleons, give the atomic number.

- A. 32
- B. 30
- C. 26
- D. 28

**C**　The proton count is conserved across isotopes, 56−30=26. Choose C.

错误选项核对

- A　求另一中子数
- B　取中子数
- D　混用两核

内容指纹 `dcaddef98d0bd13c0e3c106c201e4dfaff49e01a7119687c834a4a3cf723ddbd`

### 第 3 组 · P-MODERN-003-V8 · 中等

某放射性母核的质量从 96 mg 降至 12 mg 历时 15 天。半衰期是多少天？

- A. 3
- B. 5
- C. 15
- D. 7.5

**B**　接连减半三次，15 ÷ 3 = 5。选 B。

The remaining parent mass falls from 96 mg to 12 mg over 15 days. What is the half-life in days?

- A. 3
- B. 5
- C. 15
- D. 7.5

**B**　The drop requires three halvings. Each interval lasts 15 ÷ 3 = 5. Choose B.

错误选项核对

- A　只求次数
- C　取全程
- D　当两次

内容指纹 `25d36142d29a848151c0cf42b283c0d2ebdc239ef20643db6df5b01a5458d6f2`

### 第 3 组 · P-MODERN-003-V9 · 中等

一个质子数为 92、质量数为 238 的原子核先后经历一次 α 衰变和一次 β⁻ 衰变。最终核的质子数是多少？

- A. 93
- B. 89
- C. 91
- D. 90

**C**　先失去两个质子，再由一个中子转成一个质子，92−2+1=91。选 C。

A nucleus with 92 protons and mass number 238 undergoes one alpha decay followed by one beta-minus decay. What is the final proton count?

- A. 93
- B. 89
- C. 91
- D. 90

**C**　Alpha emission removes two protons, then a neutron becomes a proton, giving 92−2+1=91. Choose C.

错误选项核对

- A　漏第一步
- B　误作正贝塔
- D　漏后一步

内容指纹 `2e9fe851ec32922144b1b70f2b0fa3fc83a8be6fc616a854228c8885d81e6a48`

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

### 第 3 组 · C-BASIC-001-V7 · 基础

一瓶气体只含氮分子和氦原子，分布均匀。该样品属于哪类物质？

- A. 单质
- B. 纯化合物
- C. 均一混合物
- D. 非均一混合物

**C**　两种物质共存且组成处处相同，因此形成均一混合物。选 C。

Nitrogen molecules and helium atoms occupy a vessel in uniform proportions. Which category describes its contents?

- A. Elemental substance
- B. Pure compound
- C. Homogeneous mixture
- D. Heterogeneous mixture

**C**　Two distinct substances are present in the same proportions throughout the gas. Choose C.

错误选项核对

- A　只看气相
- B　误认成键
- D　混淆均匀性

内容指纹 `fbde215ec1e24e2d470bff34eb4c7fc6c5d9387d2e0c727cc326bf845f8f7065`

### 第 3 组 · C-BASIC-001-V8 · 中等

蜡烛燃烧的同时有蜡熔化。关于这两个变化，哪一项正确？

- A. 熔化是物理变化，燃烧是化学变化
- B. 两者都是化学变化
- C. 熔化是化学变化，燃烧是物理变化
- D. 两者都是物理变化

**A**　液蜡与固蜡可有相同组成，而燃烧会生成新的物质。选 A。

As a candle burns, some wax melts. Which classification applies to the two changes?

- A. Melting is physical and burning is chemical
- B. Both are chemical
- C. Melting is chemical and burning is physical
- D. Both are physical

**A**　Wax may retain its composition upon melting, but combustion creates new substances. Choose A.

错误选项核对

- B　把吸热当反应
- C　对调两过程
- D　忽略燃烧产物

内容指纹 `dcdeb5d6e3cf477cd793fd0c9609caee231fc2b754fe91d4dd18e6740446597a`

### 第 3 组 · C-BASIC-001-V9 · 中等

以下哪组证据足以表明一份无色液体含有多种物质？

- A. 溶剂挥发后留下原先溶解的盐
- B. 容器内只有一个液层
- C. 光能透过
- D. 液体能凝固

**A**　溶剂和原有的溶质是两个不同组分，外观并不能分辨纯度。选 A。

Which evidence establishes that a colorless liquid sample contains multiple substances?

- A. Evaporation leaves a residue of salt previously dissolved in the solvent
- B. Only one liquid layer is visible
- C. Light passes through it
- D. The liquid can freeze

**A**　A solvent and preexisting salt are separate constituents even if no interface is visible. Choose A.

错误选项核对

- B　层数定组分
- C　透明即混合
- D　把凝固当判据

内容指纹 `58e88e777e6978ab62381141bafa961badd2fb1e1658e35ff3c061b15fe59bbe`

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

When Al combines with O₂ giving only Al₂O₃, what is the coefficient of Al in the lowest whole-number ratio?

- A. 3
- B. 4
- C. 6
- D. 2

**B**　Make oxygen counts equal first then count the aluminum atoms in two product units. 2×2 = 4. Choose B.

错误选项核对

- A　混淆另一元素
- C　漏或多乘一次
- D　氧化物系数

内容指纹 `439a55ebb4e196919a00112377c00b7374f88245c464a4d3fb560b60dab68263`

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

### 第 3 组 · C-BASIC-002-V7 · 基础

镁离子带 +2 电荷，硝酸根带 −1 电荷。选择电中性的硝酸镁化学式。

- A. Mg(NO₃)₂
- B. MgNO₃
- C. Mg₂NO₃
- D. Mg₂(NO₃)₃

**A**　一个镁离子对应两个完整的硝酸根，根的下标应放在括号外。选 A。

Magnesium ions carry +2 and nitrate ions carry −1. Select the neutral formula unit of magnesium nitrate.

- A. Mg(NO₃)₂
- B. MgNO₃
- C. Mg₂NO₃
- D. Mg₂(NO₃)₃

**A**　Two intact nitrate groups are needed per magnesium ion, requiring parentheses. Choose A.

错误选项核对

- B　少一个硝酸根
- C　交换比例
- D　误套三价金属

内容指纹 `3e11b59bcd32c7206cf939a670af8c4ac445aaa5a12ba9ddd33edeac5b4f422d`

### 第 3 组 · C-BASIC-002-V8 · 中等

KClO₃ 分解只生成 KCl 和 O₂，使用最小正整数系数时，所有系数的和是多少？

- A. 5
- B. 7
- C. 6
- D. 3

**B**　氧原子在两边都取六个，按顺序有 2+2+3=7。选 B。

KClO₃ decomposes solely into KCl and O₂. Use the smallest positive integer coefficients. What is their sum?

- A. 5
- B. 7
- C. 6
- D. 3

**B**　Match six oxygen atoms on either side, so the coefficients total 2+2+3=7. Choose B.

错误选项核对

- A　漏一项
- C　取氧原子数
- D　只写氧气系数

内容指纹 `1d01db83a2ee3e529dd304d2b6ff36d92eeeddc5b06978926a413e897d4ae19b`

### 第 3 组 · C-BASIC-002-V9 · 中等

在 4(NH₄)₂CO₃ 所表示的全部原子中，氢原子比氮原子多几个？

- A. 32
- B. 6
- C. 8
- D. 24

**D**　每个铵根的氢原子比氮原子多三个，4×2×3=24。选 D。

In 4(NH₄)₂CO₃, by how many atoms does hydrogen outnumber nitrogen?

- A. 32
- B. 6
- C. 8
- D. 24

**D**　Each ammonium ion contributes three excess hydrogen atoms, giving 4×2×3=24. Choose D.

错误选项核对

- A　只数氢
- B　漏总系数
- C　只数氮

内容指纹 `eeaa48653ba2c9def12744916a6b120d52ad40012e3be359325fcebd8594dcb9`

## 化学 · C-BASIC-003 溶液浓度与 pH 计算

### 第 1 组 · C-BASIC-003-V1 · 基础

0.45 mol 葡萄糖配成 1.5 L 溶液，物质的量浓度是多少？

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

内容指纹 `0082ee1b1b2fa0e47af0656a97834f847d5e9540317975d7053322117aeeef3c`

### 第 1 组 · C-BASIC-003-V2 · 中等

向 80 g 质量分数为 15% 的溶液中加入 40 g 水，新溶液中溶质占百分之几？

- A. 12
- B. 10
- C. 7.5
- D. 15

**B**　加水后溶质质量不变，将原溶质质量除以新总质量换算为百分数，80×15÷120 = 10。选 B。

Add 40 g of water to 80 g of a solution containing 15% solute by mass. What percentage by mass is solute now?

- A. 12
- B. 10
- C. 7.5
- D. 15

**B**　Redistribute the unchanged solute over the increased total mass. 80×15÷120 = 10. Choose B.

错误选项核对

- A　只算溶质质量
- C　直接平均
- D　沿用原值

内容指纹 `b4bdcaa505902bef91f575c369c5f6688d804f34cea871890cdb25aa57570b05`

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

### 第 3 组 · C-BASIC-003-V7 · 基础

一份 0.6 mol/L 的葡萄糖溶液体积为 0.4 L，含多少摩尔葡萄糖？

- A. 0.4 mol
- B. 0.6 mol
- C. 1.5 mol
- D. 0.24 mol

**D**　每升含量乘实际升数，0.6×0.4=0.24 mol。选 D。

A portion of glucose solution has concentration 0.6 mol/L and volume 0.4 L. How much glucose does it contain in moles?

- A. 0.4 mol
- B. 0.6 mol
- C. 1.5 mol
- D. 0.24 mol

**D**　Scale the amount per liter to the portion size, 0.6×0.4=0.24 mol. Choose D.

错误选项核对

- A　体积当摩尔
- B　直接取浓度
- C　除以体积

内容指纹 `d714a766543839e57e125bd87ad0db8286c6f5fe7ecb0d5141c2eeacab38abce`

### 第 3 组 · C-BASIC-003-V8 · 中等

质量分数为 12% 的盐水 250 g 蒸去 50 g 水，盐未析出或损失。剩余盐水的溶质质量百分数是多少？

- A. 50
- B. 12
- C. 30
- D. 15

**D**　盐质量不变，分母减少，新百分数为 250×12÷200=15。选 D。

From 250 g of brine containing 12% salt by mass, 50 g of water evaporates. No salt is lost or crystallizes. Give the new mass percentage of salt.

- A. 50
- B. 12
- C. 30
- D. 15

**D**　The salt is retained while the total falls, so the percentage is 250×12÷200=15. Choose D.

错误选项核对

- A　把蒸发量直接当百分比
- B　忽略蒸发
- C　盐质量当百分数

内容指纹 `225a989d84438f7a4702937a21f50a21607f8409592fc5c89611986a2646f69d`

### 第 3 组 · C-BASIC-003-V9 · 中等

取 60 mL、0.9 mol/L 的溶液稀释成 0.3 mol/L。若体积可加，加入水的体积是多少？

- A. 20 mL
- B. 120 mL
- C. 60 mL
- D. 180 mL

**B**　由溶质守恒求终体积后扣除原体积，60×0.9÷0.3−60=120 mL。选 B。

A 60 mL sample at 0.9 mol/L is diluted to 0.3 mol/L. Assuming additive volumes, how much water was added?

- A. 20 mL
- B. 120 mL
- C. 60 mL
- D. 180 mL

**B**　First recover the total volume, then deduct the stock volume, 60×0.9÷0.3−60=120 mL. Choose B.

错误选项核对

- A　比值倒置
- C　当作等体积
- D　终体积误作加水量

内容指纹 `0cccedb565e84c4563a1125a96c7d58d315974a762c3b216a565f60ee14a4ee7`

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

- B　把纯度当物质的量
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

### 第 3 组 · C-BASIC-004-V7 · 基础

某纯物质 0.75 mol 的质量为 45 g，摩尔质量是多少？

- A. 45 g/mol
- B. 33.75 g/mol
- C. 60 g/mol
- D. 75 g/mol

**C**　换算到单位物质的量，45÷0.75=60 g/mol。选 C。

A pure sample of 0.75 mol has mass 45 g. What is its mass per mole?

- A. 45 g/mol
- B. 33.75 g/mol
- C. 60 g/mol
- D. 75 g/mol

**C**　Normalize the sample to one mole, 45÷0.75=60 g/mol. Choose C.

错误选项核对

- A　取原质量
- B　质量误乘
- D　将小数改百分数

内容指纹 `fc7d24b2d488a9ec28ad4ba82c93fa1be233f8e830a09f0886a75bd9ced9ab99`

### 第 3 组 · C-BASIC-004-V8 · 中等

混合物含 0.3 mol NH₃ 和 0.2 mol N₂，共含多少摩尔氮原子？

- A. 0.7 mol
- B. 0.5 mol
- C. 1 mol
- D. 1.3 mol

**A**　两种分子提供的氮原子数不同，0.3+0.2×2=0.7 mol。选 A。

A mixture contains 0.3 mol NH₃ and 0.2 mol N₂. Calculate the amount of nitrogen atoms present.

- A. 0.7 mol
- B. 0.5 mol
- C. 1 mol
- D. 1.3 mol

**A**　Weight each molecular amount by its nitrogen count, 0.3+0.2×2=0.7 mol. Choose A.

错误选项核对

- B　只加分子的物质的量
- C　都取双原子
- D　误用氢下标

内容指纹 `c93c478bcd1405c86fd78424c6a354101b7834df8f40e8fdaf4e4e5a3e8791d5`

### 第 3 组 · C-BASIC-004-V9 · 中等

反应 2CO + O₂ → 2CO₂ 中有 0.9 mol CO 和 0.3 mol O₂，按计量关系最多得到多少二氧化碳？

- A. 1.2 mol
- B. 0.6 mol
- C. 0.3 mol
- D. 0.9 mol

**B**　氧气不足以消耗全部一氧化碳，按氧气换算，0.3×2=0.6 mol。选 B。

For 2CO + O₂ → 2CO₂, start with 0.9 mol CO and 0.3 mol O₂. Find the maximum amount of carbon dioxide.

- A. 1.2 mol
- B. 0.6 mol
- C. 0.3 mol
- D. 0.9 mol

**B**　Oxygen runs out before the carbon monoxide. The product amount is 0.3×2=0.6 mol. Choose B.

错误选项核对

- A　加反应物量
- C　少乘系数
- D　按过量物

内容指纹 `150c8421ac2092505c813181673b9c5b935ff3b142b94cba452d5c4077df50eb`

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

气体均按理想气体处理。同温同压时 2 mol 氮气体积 48 L，0.75 mol 氧气与 0.5 mol 氩气混合后在同样条件下占多少体积？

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

内容指纹 `bebf10d96fdf7ebf5604b93902be6a405ce342ba88af54ad960d25a82c5c1fdb`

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

均视为理想气体。同温同压下，0.4 mol 氦气体积 10 L，加入 0.8 mol 氖气后仍保持原温度和压强，总体积为多少？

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

内容指纹 `5bb94e4539796ff5ea8c2cbb544c889b465475686fc4492fa7734358f5974ae9`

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

### 第 3 组 · C-BASIC-005-V7 · 基础

一定温度和压强下，9 L 气体含 0.375 mol 分子。该条件下气体的摩尔体积为多少？

- A. 24 L/mol
- B. 9 L/mol
- C. 0.375 L/mol
- D. 3.375 L/mol

**A**　将体积折算到每摩尔，9÷0.375=24 L/mol。选 A。

At specified conditions a 9 L gas sample contains 0.375 mol of molecules. Find the volume per mole.

- A. 24 L/mol
- B. 9 L/mol
- C. 0.375 L/mol
- D. 3.375 L/mol

**A**　Divide occupied space by the molecular amount, 9÷0.375=24 L/mol. Choose A.

错误选项核对

- B　直接取体积
- C　直接取物质的量
- D　误作乘法

内容指纹 `5daa49f1715ced3aab8599982853a9dbbd88c609d81b67ae6ee59b8e1b233a19`

### 第 3 组 · C-BASIC-005-V8 · 中等

在相同温度和压强下，理想气体氦与氖的体积分别为 6 L 和 14 L，混合后氦的物质的量分数是多少？

- A. 0.4
- B. 0.6
- C. 0.3
- D. 0.7

**C**　同温同压下体积比等于物质的量之比，6÷(6+14)=0.3。选 C。

Separate helium and neon samples occupy 6 L and 14 L at identical pressure and temperature. For ideal gases, what is the helium mole fraction after mixing?

- A. 0.4
- B. 0.6
- C. 0.3
- D. 0.7

**C**　Volumes here are proportional to mole counts, so 6÷(6+14)=0.3. Choose C.

错误选项核对

- A　用体积差
- B　多算一倍
- D　取氖分数

内容指纹 `bb2d04b59398e7719c2a6817fc315fa20c557fd4d59fefa1bcd1ec8cfc2a220c`

### 第 3 组 · C-BASIC-005-V9 · 中等

密闭容器中有 0.5 mol 理想气体，压强为 83 kPa，气体占 15 L。取 R=8.3 kPa·L/(mol·K)，求绝对温度。

- A. 30 K
- B. 150 K
- C. 75 K
- D. 300 K

**D**　状态方程给出温度为 83×15÷(0.5×8.3)=300 K。选 D。

An enclosed 0.5 mol ideal sample exerts 83 kPa and occupies 15 L. With R=8.3 kPa·L/(mol·K), calculate absolute temperature.

- A. 30 K
- B. 150 K
- C. 75 K
- D. 300 K

**D**　Solving the gas law for the Kelvin reading gives 83×15÷(0.5×8.3)=300 K. Choose D.

错误选项核对

- A　小数错位
- B　漏气量
- C　气量误乘

内容指纹 `d1238518edb7ad850c7450e495930092775d03f9a75ff72afc4f47dea97a7768`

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

以下哪种氧化物表现出两性，既能与强酸反应也能与强碱反应？

- A. MgO
- B. SO₃
- C. Al₂O₃
- D. Na₂O

**C**　氧化铝是两性氧化物，既具有与酸反应的能力也能和强碱反应。选 C。

Which oxide is amphoteric, reacting with both strong acids and strong bases?

- A. MgO
- B. SO₃
- C. Al₂O₃
- D. Na₂O

**C**　Aluminum oxide is amphoteric unlike the basic or acidic alternatives. Choose C.

错误选项核对

- A　碱性氧化物
- B　酸性氧化物
- D　活泼金属氧化物

内容指纹 `df800836573252ed73fe2198dd24357ea8d41002b0359df03fb152e5784f6a63`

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

### 第 3 组 · C-MATTER-001-V7 · 基础

在通常的酸碱分类中，哪一项是酸性氧化物？

- A. CaO
- B. Na₂O
- C. SO₂
- D. MgO

**C**　二氧化硫可与碱生成亚硫酸盐和水，其余均为碱性氧化物。选 C。

Which substance is an acidic oxide under the usual acid-base classification?

- A. CaO
- B. Na₂O
- C. SO₂
- D. MgO

**C**　Sulfur dioxide can form a sulfite and water with alkali. The others are basic oxides. Choose C.

错误选项核对

- A　混淆钙氧化物
- B　误判钠氧化物
- D　误判镁氧化物

内容指纹 `9303142a4a4a3ea0c7815e20bd83479c142fa3f03f27b93be31f6126f36763b4`

### 第 3 组 · C-MATTER-001-V8 · 中等

在 Fe、Cu、Ag 三者中，哪种金属能使硫酸铜和硝酸银两种水溶液分别发生金属置换反应？

- A. 都能
- B. Fe
- C. Cu
- D. Ag

**B**　铁排在铜和银之前，铜不能从自身的盐中置换出铜。选 B。

Among Fe, Cu and Ag, which metal displaces the metal in both aqueous copper sulfate and aqueous silver nitrate in separate comparisons?

- A. All of them
- B. Fe
- C. Cu
- D. Ag

**B**　Iron is more reactive than either metal. Copper cannot displace itself from its own salt. Choose B.

错误选项核对

- A　忽略自身盐
- C　仅满足银盐
- D　活泼性倒置

内容指纹 `4630ebe497dfe069d578e0e542084f7310a5667c02c40188483da6e309e6942e`

### 第 3 组 · C-MATTER-001-V9 · 中等

一种可溶性钠盐遇稀酸有气体生成。已知气体使石灰水变浑浊，每个化学式单位含一个钠原子。哪种盐符合？

- A. NaCl
- B. Na₂CO₃
- C. NaNO₃
- D. NaHCO₃

**D**　碳酸氢根遇酸生成二氧化碳，碳酸钠不满足钠原子个数要求。选 D。

A soluble sodium salt evolves a gas with dilute acid. It clouds limewater. Each formula unit has one sodium atom. Which salt fits?

- A. NaCl
- B. Na₂CO₃
- C. NaNO₃
- D. NaHCO₃

**D**　Hydrogen carbonate accounts for the gas. Sodium carbonate fails the sodium count test. Choose D.

错误选项核对

- A　氯盐无该气体
- B　漏核对钠数
- C　硝酸盐不符

内容指纹 `d98bf6c805ad4becb49bfaf356329eae412330bc2fcaed5b2fcfeca6d556275d`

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

### 第 3 组 · C-MATTER-002-V7 · 基础

有机物的碳链末端有一个醛基，全分子含三个碳原子，符合条件的是哪项？

- A. CH₃CHO
- B. CH₃COCH₃
- C. CH₃CH₂CHO
- D. CH₃CH₂CH₂OH

**C**　丙醛由一个乙基和末端醛基组成，乙醛的碳原子数不够。选 C。

Select the three-carbon molecule with a terminal aldehyde function.

- A. CH₃CHO
- B. CH₃COCH₃
- C. CH₃CH₂CHO
- D. CH₃CH₂CH₂OH

**C**　An ethyl group joined to the aldehyde carbon gives propanal. Ethanal is one carbon short. Choose C.

错误选项核对

- A　碳数不足
- B　误选酮
- D　醇羟基

内容指纹 `391ae13da97fa2762cde16aed5dc98567b90d0d6a1d9d55f6d32b49bc879312e`

### 第 3 组 · C-MATTER-002-V8 · 中等

开链烃仅含一个碳碳双键且无其他不饱和键，分子中有 5 个碳原子，氢原子数是多少？

- A. 8
- B. 5
- C. 12
- D. 10

**D**　相同碳数的烷烃有 12 个氢，形成双键少两个，12−2=10。选 D。

An acyclic hydrocarbon has 5 carbons and one double bond as its only unsaturation. How many hydrogen atoms does it contain?

- A. 8
- B. 5
- C. 12
- D. 10

**D**　The alkane would have 12 hydrogens. One double bond removes two, giving 12−2=10. Choose D.

错误选项核对

- A　按炔烃算
- B　误用一比一
- C　按烷烃算

内容指纹 `38661f348872da22c54999d5f3ddec99c612a22946219e3a68e7372ae908c1f7`

### 第 3 组 · C-MATTER-002-V9 · 中等

酯 CH₃CH₂COOCH₃ 完全水解生成羧酸和醇。羧酸的结构简式是哪一个？

- A. CH₃COOH
- B. CH₃CH₂COOH
- C. HCOOH
- D. CH₃CH₂CH₂COOH

**B**　保留与羰基碳相连的乙基，羧酸部分共含三个碳原子。选 B。

Complete hydrolysis of CH₃CH₂COOCH₃ gives an acid and an alcohol. Select the condensed formula of the acid.

- A. CH₃COOH
- B. CH₃CH₂COOH
- C. HCOOH
- D. CH₃CH₂CH₂COOH

**B**　Keep the ethyl group bonded to the carbonyl carbon to obtain the three-carbon acid. Choose B.

错误选项核对

- A　少算羰基碳
- C　把甲基当酰基
- D　并入甲氧基碳

内容指纹 `43602b2c873e30e8db0ed05e218fb5f5ca15421bf26416b1b1ea5f06b58ee01f`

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

### 第 3 组 · C-MATTER-003-V7 · 基础

在 Fe₂O₃ + 3CO → 2Fe + 3CO₂ 中，哪种反应物被氧化？

- A. CO
- B. Fe
- C. CO₂
- D. Fe₂O₃

**A**　一氧化碳中的碳氧化数升高，氧化铁中的铁被还原。选 A。

In Fe₂O₃ + 3CO → 2Fe + 3CO₂, which reactant undergoes oxidation?

- A. CO
- B. Fe
- C. CO₂
- D. Fe₂O₃

**A**　The oxidation number of carbon rises in forming carbon dioxide while iron is reduced. Choose A.

错误选项核对

- B　选铁产物
- C　选氧化产物
- D　选被还原物

内容指纹 `fe06edee0146ef92d46eff231ecbad8138830988675484d747b1fe4f7b68f687`

### 第 3 组 · C-MATTER-003-V8 · 中等

在 Cr₂O₇²⁻ 中氧的氧化数为 −2，求每个铬的平均氧化数。

- A. 8
- B. 12
- C. 7
- D. 6

**D**　所有氧化数之和为离子电荷，(14−2)÷2=6。选 D。

What mean formal oxidation state must Cr have to account for the net charge on Cr₂O₇²⁻ if each oxygen contributes −2?

- A. 8
- B. 12
- C. 7
- D. 6

**D**　Balance the oxygen contribution against net charge and share between chromium atoms, (14−2)÷2=6. Choose D.

错误选项核对

- A　电荷反号
- B　取总和
- C　忽略电荷

内容指纹 `f8e3770fd7cee383c0fd970c18889fa08076d2712b648d73fd52c5ec899abaa8`

### 第 3 组 · C-MATTER-003-V9 · 中等

0.3 mol Fe₂O₃ 中所有 +3 价的铁完全转化成 +2 价，需要多少摩尔电子？

- A. 0.3 mol
- B. 1.2 mol
- C. 0.6 mol
- D. 1.8 mol

**C**　每个铁接受一个电子，每个化学式单位有两个铁，0.3×2=0.6 mol。选 C。

All iron in 0.3 mol Fe₂O₃ changes from +3 to +2. How many moles of electrons are accepted?

- A. 0.3 mol
- B. 1.2 mol
- C. 0.6 mol
- D. 1.8 mol

**C**　Each iron gains one electron and each unit has two iron sites, so 0.3×2=0.6 mol. Choose C.

错误选项核对

- A　漏铁下标
- B　误得两个电子
- D　误还原到零价

内容指纹 `42102b400753384359f8061c91ba77fbc508d15a210c2cfa0473aa7af7f6dc71`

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

盐酸和氢氧化钾恰好中和，哪些离子直接结合成水？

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

内容指纹 `d014f044885512089ec0f6edc7504c63ada551ddfb2d38b8486bcc6daa02bba1`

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

### 第 3 组 · C-MATTER-004-V7 · 基础

氯化钡与硫酸钾的水溶液混合产生沉淀。哪一对离子在净离子方程式中消去？

- A. Ba²⁺, Cl⁻
- B. Ba²⁺, SO₄²⁻
- C. K⁺, SO₄²⁻
- D. K⁺, Cl⁻

**D**　硫酸钡析出，其余钾离子和氯离子仍留在溶液中。选 D。

Barium chloride and potassium sulfate precipitate a solid in water. Which ions cancel in the net equation?

- A. Ba²⁺, Cl⁻
- B. Ba²⁺, SO₄²⁻
- C. K⁺, SO₄²⁻
- D. K⁺, Cl⁻

**D**　Only barium sulfate separates out, leaving the other cation and anion as spectators. Choose D.

错误选项核对

- A　选钡盐
- B　选反应离子
- C　选钾盐

内容指纹 `fbc2f5791ee45beeb310a35505f73513510ef88b4ddf60119b51861daab74351`

### 第 3 组 · C-MATTER-004-V8 · 中等

某钠盐水溶液加入硝酸钡出现白色沉淀，沉淀遇足量稀硝酸溶解并放出无色气体。选择符合的阴离子。

- A. Cl⁻
- B. CO₃²⁻
- C. SO₄²⁻
- D. CH₃COO⁻

**B**　碳酸钡遇酸放出二氧化碳，硫酸钡在这种酸中难溶。选 B。

An aqueous sodium salt yields a white barium precipitate. Excess dilute nitric acid dissolves it with gas evolution. Which anion is consistent?

- A. Cl⁻
- B. CO₃²⁻
- C. SO₄²⁻
- D. CH₃COO⁻

**B**　An acid liberates carbon dioxide from barium carbonate but fails to dissolve the sulfate appreciably. Choose B.

错误选项核对

- A　氯化钡可溶
- C　忽略酸溶性
- D　乙酸钡可溶

内容指纹 `4d2bfbe5ffa2fa009f50b0749ca1c3f2214e6e8272b6851bb2d38066f9cd01ab`

### 第 3 组 · C-MATTER-004-V9 · 中等

溶液含大量氢氧根。下列各组三种离子中，哪一组都能以较高浓度留在溶液中？

- A. Cu²⁺, K⁺, NO₃⁻
- B. Na⁺, NH₄⁺, Cl⁻
- C. Na⁺, K⁺, NO₃⁻
- D. Mg²⁺, Na⁺, Cl⁻

**C**　钠、钾与硝酸根不消耗氢氧根，铵根和两种金属离子则会反应。选 C。

Hydroxide is present in large excess. Which trio of ions can all persist at appreciable levels?

- A. Cu²⁺, K⁺, NO₃⁻
- B. Na⁺, NH₄⁺, Cl⁻
- C. Na⁺, K⁺, NO₃⁻
- D. Mg²⁺, Na⁺, Cl⁻

**C**　Sodium, potassium and nitrate tolerate hydroxide. Ammonium reacts and copper and magnesium form insoluble hydroxides. Choose C.

错误选项核对

- A　漏铜沉淀
- B　忽略铵根反应
- D　漏镁沉淀

内容指纹 `54f152a0a87d67342640d0f185d63a7bf7ad3f89981d6f5095658aa6853772f0`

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

核电荷数 12 的基态中性原子，最外层有几个电子？

- A. 12
- B. 2
- C. 3
- D. 8

**B**　电子先排满第一和第二层共十个，余下电子进入第三层成为最外层电子。选 B。

For a neutral ground-state atom of nuclear charge number 12, how many outer electrons are present?

- A. 12
- B. 2
- C. 3
- D. 8

**B**　After filling the first two shells the remaining electrons occupy the outer shell. Choose B.

错误选项核对

- A　总数误判
- C　层数误判
- D　次外层误判

内容指纹 `bfce983d0cd95c94aa297952fc5269692961d97a9fb763b6b6f42d9cc822a2ab`

### 第 2 组 · C-THEORY-001-V5 · 中等

同主族的 Li、Na、K 中，哪一个气态基态原子的最外层电子最容易失去？

- A. K
- B. Na
- C. 相同
- D. Li

**A**　向下电子层数增加，屏蔽增强，钾原子的价电子受到的束缚最弱。选 A。

Of Li, Na and K in the same group which isolated ground-state atom loses its outer electron most readily?

- A. K
- B. Na
- C. Equal tendency
- D. Li

**A**　Additional shielding down the group makes the potassium valence electron easiest to remove. Choose A.

错误选项核对

- B　取中间元素
- C　价电子数相同即等效
- D　只看核电荷

内容指纹 `a7db946bea3d1d231032ac88ada25a037ab79b04939c171c5337c123969f2d5e`

### 第 2 组 · C-THEORY-001-V6 · 中等

某二价阳离子与原子序数为 8 的氧形成的二价阴离子有相同的电子数。阳离子有几个质子？

- A. 20
- B. 12
- C. 8
- D. 10

**B**　先由氧的负电荷还原电子数，再根据阳离子电荷确定质子数，8+2+2=12。选 B。

A doubly positive ion has as many electrons as a doubly negative oxygen ion. Oxygen has atomic number 8. Find the proton count of the cation.

- A. 20
- B. 12
- C. 8
- D. 10

**B**　Account first for electron gain by oxygen and then for electron loss by the cation, 8+2+2=12. Choose B.

错误选项核对

- A　把电子数翻倍
- C　漏算两个电荷
- D　误取电子数

内容指纹 `928d634959ab278cee7ae178242eb1705dedb2e478720f9541893e4a24b7a05a`

### 第 3 组 · C-THEORY-001-V7 · 基础

某基态原子各层电子数依次为 2、8、3，该原子的核电荷数是多少？

- A. 13
- B. 11
- C. 10
- D. 3

**A**　中性原子质子数等于电子总数，2+8+3=13。选 A。

A neutral ground-state atom has successive shell populations 2, 8 and 3. Give its atomic number.

- A. 13
- B. 11
- C. 10
- D. 3

**A**　The nucleus balances every electron, giving 2+8+3=13. Choose A.

错误选项核对

- B　漏内层
- C　只算满层
- D　取最外层

内容指纹 `e6700f498095a67256e5ea058f31bcb1e1216b00e91992b558215a281c912fc6`

### 第 3 组 · C-THEORY-001-V8 · 中等

比较第三周期 Na、Mg 与 Cl 的电负性。按常见周期律，哪一项顺序正确？

- A. Cl > Mg > Na
- B. Na > Mg > Cl
- C. Cl > Na > Mg
- D. Mg > Cl > Na

**A**　从钠到镁再到氯，吸引成键电子的能力逐渐增强。选 A。

Compare electronegativity across the third period for Na, Mg and Cl. Which ordering follows the periodic trend?

- A. Cl > Mg > Na
- B. Na > Mg > Cl
- C. Cl > Na > Mg
- D. Mg > Cl > Na

**A**　From sodium through magnesium to chlorine the attraction for bonding electrons increases. Choose A.

错误选项核对

- B　趋势反向
- C　误判钠强于镁
- D　误判镁强于氯

内容指纹 `cb9ffe3f2b68dbc57e8c5e2e07015065f7e7ac0c945b94b4015d6ae9df32eb6c`

### 第 3 组 · C-THEORY-001-V9 · 中等

硫的原子序数为 16。S²⁻ 与以下哪一个粒子的电子数相等？

- A. F⁻
- B. K
- C. Na⁺
- D. Ca²⁺

**D**　硫多得两个电子后有 18 个，钙失去两个电子后也有 18 个。选 D。

Sulfur has atomic number 16. Which particle has the same electron count as S²⁻?

- A. F⁻
- B. K
- C. Na⁺
- D. Ca²⁺

**D**　Sulfur gains two electrons to reach 18 and calcium loses two to reach 18. Choose D.

错误选项核对

- A　只比较负电荷
- B　忽略钾为中性
- C　只比较常见稳定离子而未核算电子数

内容指纹 `e615bb3ee101bc3546700a9dea01d88622c60c0984b908e119cac70ca1575706`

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

In which example are shared electrons found inside a polyatomic ion held in an ionic lattice.

- A. NaCl
- B. NaOH
- C. CO₂
- D. O₂

**B**　There is electrostatic binding of the ions and a shared pair within the polyatomic anion. Choose B.

错误选项核对

- A　只有离子键
- C　分子极性与键混淆
- D　只有非极性键

内容指纹 `77fb9794c81927ba23a6e044b59e33e0527882a6bceed698bab0ae8cd30837c7`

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

### 第 3 组 · C-THEORY-002-V7 · 基础

比较下列双原子分子，哪一个的共用电子对明显偏向其中一端？

- A. HBr
- B. O₂
- C. Cl₂
- D. N₂

**A**　溴和氢吸引共用电子的能力不同，另外三项都是同核双原子分子。选 A。

Which substance has a polar covalent bond within its molecules?

- A. HBr
- B. O₂
- C. Cl₂
- D. N₂

**A**　Hydrogen and bromine attract the shared pair unequally, unlike two identical atoms. Choose A.

错误选项核对

- B　误判氧氧键
- C　误判氯氯键
- D　认为三键必极性

内容指纹 `0d4959c4d7e37c31f4eec827de143f2b64f30fb383ffd9e98cb727b9a76625f3`

### 第 3 组 · C-THEORY-002-V8 · 中等

关于 NH₄Cl 晶体中的成键方式，哪个判断正确？

- A. 晶体内没有离子
- B. 每个氢都与氯形成共价键
- C. 离子之间有静电吸引，铵根内部有共价键
- D. 只含金属键

**C**　铵根整体带正电，内部氮氢键共享电子，外部与氯离子相吸。选 C。

Which statement describes bonding in crystalline NH₄Cl?

- A. The crystal contains no ions
- B. Every hydrogen bonds covalently to chlorine
- C. Ions attract electrostatically and ammonium has covalent bonds
- D. Only metallic bonds occur

**C**　Covalent N–H links hold the cation together. Its positive charge binds it to the negative chloride ion. Choose C.

错误选项核对

- A　忽略晶格电荷
- B　混淆离子间和内部
- D　误判金属

内容指纹 `ea6a1a4a0c2490f21ac5dee27a08e03a00dbfdc92341bcf44b616786fa022572`

### 第 3 组 · C-THEORY-002-V9 · 中等

乙醇和二甲醚分子式相同，常压下乙醇沸点更高，关键因素是什么？

- A. 乙醇的摩尔质量更大
- B. 二甲醚是离子晶体
- C. 乙醇分子之间可形成氢键
- D. 乙醇汽化必须断开碳碳键

**C**　乙醇具有羟基，纯二甲醚缺少可供这种氢键的羟基氢。选 C。

Ethanol and dimethyl ether share a molecular formula. Why does ethanol boil at a higher temperature at the same ambient pressure?

- A. Ethanol has greater molar mass
- B. Dimethyl ether is an ionic crystal
- C. Ethanol molecules hydrogen bond to each other
- D. Ethanol must break a carbon bond to vaporize

**C**　An alcohol group supplies a hydrogen donor that pure dimethyl ether lacks. Choose C.

错误选项核对

- A　误比同分子式的质量
- B　误判晶体
- D　把汽化当分解

内容指纹 `a5d21dcb9bf7934109eee5934fb8a36a63dc6d212774528ce58f179380639b64`

## 化学 · C-THEORY-003 化学反应速率与平衡

### 第 1 组 · C-THEORY-003-V1 · 基础

定容条件下，反应物浓度在 15 s 内由 1.4 mol/L 降到 0.8 mol/L，求其平均消耗速率。

- A. 0.0533 mol/(L·s)
- B. 0.6 mol/(L·s)
- C. -0.04 mol/(L·s)
- D. 0.04 mol/(L·s)

**D**　消耗速率取浓度下降量的正值除以反应用时，(1.4-0.8)÷15 = 0.04 mol/(L·s)。选 D。

At fixed volume a reactant concentration of 1.4 mol/L becomes 0.8 mol/L after 15 s. How rapidly was the reactant consumed on average?

- A. 0.0533 mol/(L·s)
- B. 0.6 mol/(L·s)
- C. -0.04 mol/(L·s)
- D. 0.04 mol/(L·s)

**D**　Use initial minus final molarity per second of observation. (1.4-0.8)÷15 = 0.04 mol/(L·s). Choose D.

错误选项核对

- A　直接用末浓度
- B　只求变化量
- C　取负值

内容指纹 `2f97205241e92911c140844e0ca54cd9ece5fa47bfc38af200fdffe72997e7c4`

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

一个正向放热的可逆反应已达平衡，保持压强不变升温，重新平衡时更有利于哪一方向？

- A. 正反应
- B. 两向都停止
- C. 逆反应
- D. 始终不移动

**C**　升温有利于消耗热量的吸热方向，该反应的逆向为吸热反应。选 C。

Raising the temperature of an equilibrated mixture while holding pressure steady favors which direction if the forward reaction releases heat?

- A. Forward
- B. Both stop
- C. Reverse
- D. Always unchanged

**C**　The endothermic reverse route consumes heat and is favored on warming. Choose C.

错误选项核对

- A　放热方向误解
- B　动态平衡误解
- D　忽略温度

内容指纹 `4faaec096918ea7760604f29f98881f7f52612d5a1bfc27bcb2eff6fc4c745fc`

### 第 2 组 · C-THEORY-003-V4 · 基础

定容反应的产物浓度从 0.1 mol/L 增至 0.55 mol/L 用时 5 s，平均生成速率多大？

- A. -0.09 mol/(L·s)
- B. 0.09 mol/(L·s)
- C. 0.45 mol/(L·s)
- D. 0.11 mol/(L·s)

**B**　用产物的终浓度减去初浓度求增量，再平摊到每秒，(0.55-0.1)÷5 = 0.09 mol/(L·s)。选 B。

At fixed volume over 5 s product concentration grows from 0.1 mol/L to 0.55 mol/L. Find the average formation rate.

- A. -0.09 mol/(L·s)
- B. 0.09 mol/(L·s)
- C. 0.45 mol/(L·s)
- D. 0.11 mol/(L·s)

**B**　Use the increase above the starting concentration per second. (0.55-0.1)÷5 = 0.09 mol/(L·s). Choose B.

错误选项核对

- A　取负值
- C　只求变化量
- D　直接用末浓度

内容指纹 `4834622c4c3cd7866e214b8bdea7bd42f1c744acacd28443e76eb40c4aa2faf2`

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

### 第 3 组 · C-THEORY-003-V7 · 基础

定容时某反应物的平均消耗速率为 0.03 mol/(L·s)，初始浓度 0.8 mol/L。经过 10 s 后浓度是多少？

- A. 1.1 mol/L
- B. 0.3 mol/L
- C. 0.77 mol/L
- D. 0.5 mol/L

**D**　先求消耗量对应的浓度，再从初值扣除，0.8−0.03×10=0.5 mol/L。选 D。

In a rigid vessel the starting molarity is 0.8 mol/L. Over 10 s the mean depletion rate is 0.03 mol/(L·s). Determine the final molarity.

- A. 1.1 mol/L
- B. 0.3 mol/L
- C. 0.77 mol/L
- D. 0.5 mol/L

**D**　Subtract the concentration lost over the interval, 0.8−0.03×10=0.5 mol/L. Choose D.

错误选项核对

- A　当作生成
- B　求变化量
- C　只算一秒

内容指纹 `5f9fe5de21f19274b0a0c410d4b73d4af0c8f60235d96a08a0f57acd987fcdd4`

### 第 3 组 · C-THEORY-003-V8 · 中等

理想气体体系 2NO₂(g) ⇌ N₂O₄(g) 已达到平衡。恒温扩大容器体积后会怎样？

- A. 平衡常数减小
- B. 平衡不移动
- C. 向生成四氧化二氮的方向移动
- D. 向生成二氧化氮的方向移动

**D**　体积增大后向气体分子数更多的一侧移动，温度没变所以平衡常数不变。选 D。

The ideal gas system 2NO₂(g) ⇌ N₂O₄(g) is at equilibrium. What follows an increase in volume at fixed temperature?

- A. The equilibrium constant decreases
- B. There is no shift
- C. More dinitrogen tetroxide forms
- D. More nitrogen dioxide forms

**D**　Expansion favors the side with more gas molecules. Temperature and hence the equilibrium constant stay fixed. Choose D.

错误选项核对

- A　把浓度当常数
- B　误认为气体等量
- C　体积变化方向错

内容指纹 `9f137400c8daeea7fcf6663218752b5312b6e16eceddf3e4d35bd580f5e3562e`

### 第 3 组 · C-THEORY-003-V9 · 中等

某正向吸热的可逆反应已平衡，恒压升温后，正反应平衡常数如何变化？

- A. 增大
- B. 变为零
- C. 保持原值
- D. 减小

**A**　升温有利于吸热的正向反应，新的平衡常数更大。选 A。

The forward direction absorbs heat. Starting at equilibrium, predict the change in the equilibrium constant when temperature rises at fixed pressure.

- A. It increases
- B. It falls to zero
- C. It is unchanged
- D. It decreases

**A**　A higher temperature favors products for an endothermic process, raising the equilibrium constant. Choose A.

错误选项核对

- B　认为反应终止
- C　认为恒压等于恒温
- D　吸放热反用

内容指纹 `54aadf2255e20d4751aafbdf7201a94dd8445be0ef75c60e44ee06c5a7045690`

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

**A**　Acetic acid establishes an equilibrium in which molecules coexist with ions because ionization is incomplete. Choose A.

错误选项核对

- B　强酸
- C　可溶盐
- D　非电解质

内容指纹 `52df2d09f368169a0a35250d5ad6b3cb618a9c5d6bd89dbbc707ab437f0f6dae`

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

### 第 3 组 · C-THEORY-004-V7 · 基础

以下哪种纯物质溶于水后仍主要以中性分子存在，按中学分类为非电解质？

- A. 乙酸
- B. 蔗糖
- C. 氢氧化钠
- D. 硝酸钾

**B**　蔗糖溶解时并不产生可观数量的离子，弱酸仍属于电解质。选 B。

A soluble compound enters water as intact neutral molecules without appreciable ion production. Identify this nonelectrolyte.

- A. Ethanoic acid
- B. Sucrose
- C. Sodium hydroxide
- D. Potassium nitrate

**B**　Sucrose dissolves as intact molecules. A weak acid still supplies ions. Choose B.

错误选项核对

- A　混淆弱电解质
- C　误选强碱
- D　误选强电解质盐

内容指纹 `2a3986b8c453d94e1f7d31dd5541b8e9096047c0b2e6e37ba27720e9f69e1482`

### 第 3 组 · C-THEORY-004-V8 · 中等

固定温度下加水稀释稀乙酸。按弱酸电离平衡，电离程度和氢离子浓度怎样改变？忽略水的电离。

- A. 电离程度增大，浓度减小
- B. 两者都增大
- C. 两者都减小
- D. 电离程度减小，浓度增大

**A**　稀释促进弱酸电离，但体积增大的效应更大，单位体积的氢离子反而减少。选 A。

Dilute a weak acetic acid solution at fixed temperature. Neglect water ionization. How do the dissociated fraction and hydrogen ion concentration change?

- A. Fraction rises and concentration falls
- B. Both rise
- C. Both fall
- D. Fraction falls and concentration rises

**A**　Dilution favors dissociation but spreads the ions over enough extra volume to lower their concentration. Choose A.

错误选项核对

- B　混同量与浓度
- C　忽略平衡移动
- D　两个方向均错

内容指纹 `d4b5b3eeaeb9dc2a4036908d1ef1eda8cdafa80482d52c7f9da2f4ad7a1b1b22`

### 第 3 组 · C-THEORY-004-V9 · 中等

常温下 Na₂CO₃ 水溶液呈碱性，哪项解释正确？

- A. 钠离子释放氢离子
- B. 碳酸根从水接受质子
- C. 盐直接电离出氢氧根
- D. 碳酸根不与水作用

**B**　碳酸根水解形成碳酸氢根和氢氧根，因此碱性增强。选 B。

Why is an aqueous solution of Na₂CO₃ basic at room temperature?

- A. Sodium ions release hydrogen ions
- B. Carbonate accepts protons from water
- C. Dissociation directly supplies hydroxide
- D. Carbonate does not interact with water

**B**　Proton transfer from water produces bicarbonate along with the hydroxide responsible for alkalinity. Choose B.

错误选项核对

- A　误判钠离子
- C　混淆水解和电离
- D　忽略水解

内容指纹 `68c76ed38fbd5bce1aac4ecfd6db9e3d3fdfc50961e1edbdd783341c86fb3a12`

## 化学 · C-EXP-001 实验室安全与仪器使用

### 第 1 组 · C-EXP-001-V1 · 基础

为量取大约 36 mL 水，现有以下量筒，能一次量取的最小量程是哪一个？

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

内容指纹 `5886ed8e615e6c1c73d5b15432006df9d8fadde286a206c5d3ba41ad63a2e4ee`

### 第 1 组 · C-EXP-001-V2 · 中等

量筒中的水形成凹液面，从正面水平读数，哪处对应记录值？

- A. 液面最低点
- B. 液柱高度的一半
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

内容指纹 `194e8b63416d13f9c7afaeb3957422faa436c2f74c35852bf23d22134303c30b`

### 第 1 组 · C-EXP-001-V3 · 中等

滴定管刻度向下增大，起始读数 1.35 mL，终读数 19.75 mL，无气泡，放出的体积是多少？

- A. 18.40 mL
- B. 21.10 mL
- C. -18.40 mL
- D. 19.75 mL

**A**　滴定管两次读数之差表示流出液体体积，刻度方向决定用终值减初值，19.75-1.35 = 18.40 mL。选 A。

A bubble-free burette is marked with larger numbers below smaller ones. The level moves from 1.35 mL to 19.75 mL. Calculate the volume dispensed.

- A. 18.40 mL
- B. 21.10 mL
- C. -18.40 mL
- D. 19.75 mL

**A**　Subtract the initial scale value from the final burette reading. 19.75-1.35 = 18.40 mL. Choose A.

错误选项核对

- B　读数相加
- C　差值反向
- D　只取终值

内容指纹 `03b00c29f4dc17e2aa7522e34b80894a958a56914eee348c4649c952f5c9e72d`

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

量筒近侧的刻度由下向上增大，眼睛高于水面向下读数，结果与实际值相比如何？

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

内容指纹 `fa43bc12e2264c0b97cb073fd6a2de8a66351c7b1248a02d9fb775cfe21876b6`

### 第 2 组 · C-EXP-001-V6 · 中等

量筒内水为 32 mL。完全浸没一块不吸水的石头和一个体积为 4 mL 的支架后读数为 53 mL，无气泡或液体损失。石头体积多大？

- A. 17 mL
- B. -17 mL
- C. 49 mL
- D. 81 mL

**A**　总排水量还包括支架，扣掉它得到 53−32−4=17 mL。选 A。

Water initially reads 32 mL. Submerging a nonporous stone and its 4 mL support gives 53 mL with no bubbles or loss. Find the stone volume.

- A. 17 mL
- B. -17 mL
- C. 49 mL
- D. 81 mL

**A**　Remove the support contribution from the rise, 53−32−4=17 mL. Choose A.

错误选项核对

- B　差值反向
- C　只减去支架
- D　加初值而非减去

内容指纹 `c2260d130afa32f8dfa30b8397b320d5f40f8e9a07cbb4e272466855bdc5ff0f`

### 第 3 组 · C-EXP-001-V7 · 基础

分析记录要求一次准确移取固定体积 10.00 mL 的溶液。下列哪件仪器最适合？

- A. 相应规格的单标线移液管
- B. 烧杯
- C. 漏斗
- D. 相同容量的容量瓶

**A**　移液管按流出体积校准，容量瓶标定的是容纳体积。选 A。

A record calls for a single precise transfer of 10.00 mL of solution. Which item is designed for that fixed delivery?

- A. Matching volumetric pipette
- B. Laboratory beaker
- C. Funnel
- D. Volumetric flask of the same capacity

**A**　The pipette delivers a known aliquot. The flask instead specifies the volume held at its mark. Choose A.

错误选项核对

- B　粗略估量
- C　只导流
- D　混淆量入量出

内容指纹 `1930d62f5ef2338b70841be218a6cbfec76d9fe4fcdb53a420aa1bdb6d7abc85`

### 第 3 组 · C-EXP-001-V8 · 中等

量筒近侧刻度向上递增。观察者眼睛低于水的凹液面最低点，向上看该点，记录的体积会怎样？

- A. 一定准确
- B. 偏高
- C. 必然翻倍
- D. 偏低

**D**　视线到达近侧刻度时仍低于液面最低点，读到的刻度较小。选 D。

On a graduated cylinder larger values are higher on the side facing you. Your eye is too low when sighting the lowest point of the water surface. Which bias results?

- A. Always exact
- B. Overestimated
- C. Exactly doubled
- D. Underestimated

**D**　The viewing line crosses the front wall below the actual level, where scale values are smaller. Choose D.

错误选项核对

- A　忽略视差
- B　视差方向颠倒
- C　虚构固定倍数

内容指纹 `8d471c0c329181d503381faa6126b1201bd246d1b87be7c72cde8a8f61779604`

### 第 3 组 · C-EXP-001-V9 · 中等

滴定管向下刻度递增，初读数 2.70 mL，放出 13.45 mL 液体，无气泡和漏液。终读数是多少？

- A. 15.15 mL
- B. 13.45 mL
- C. 16.15 mL
- D. 10.75 mL

**C**　放出后读数变大，2.70+13.45=16.15 mL。选 C。

Starting at 2.70 mL, a burette delivers 13.45 mL with neither trapped gas nor leakage. The numbers run from small at the top to large at the bottom. Where does the liquid now register?

- A. 15.15 mL
- B. 13.45 mL
- C. 16.15 mL
- D. 10.75 mL

**C**　The scale value rises with delivery, 2.70+13.45=16.15 mL. Choose C.

错误选项核对

- A　漏进位
- B　忽略初读数
- D　差值当终值

内容指纹 `96d6201f89b045bf0dd6137671a8b876b9c44bea8aaed6b7a42128c665f108fb`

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

某无泄漏装置用排水法收集一种不与水反应但能部分溶于水的气体，测得气体体积低于同温同压理论值，忽略水蒸气。何种解释成立？

- A. 部分气体留在水中
- B. 压强一定升高
- C. 气体总质量增大
- D. 分子自动消失

**A**　溶入水的部分不计入收集的气相体积，所以测得的体积会小于理论产气体积。选 A。

A leak-free setup collects a gas that dissolves partially but does not react with water over water. Dry volume is below prediction at matched temperature and pressure. Why?

- A. Some gas stays dissolved
- B. Pressure must increase
- C. Gas mass increases
- D. Molecules vanish

**A**　Only particles outside the liquid contribute to the collected volume. Choose A.

错误选项核对

- B　忽略等压
- C　质量无故改变
- D　违反守恒

内容指纹 `833be3744676f515359c2cb37a87c11f21070aa898e2c765e7dacdd9978dd42d`

### 第 3 组 · C-EXP-002-V7 · 基础

气体不与空气反应，密度大于空气且易溶于水。哪种收集原理与这些性质一致？

- A. 气体上升使空气向下排出
- B. 气体下沉使空气向上排出
- C. 用滤纸拦住气体
- D. 利用排水

**B**　密度较大使气体趋向下方，高溶解度会使排水收集损失较多。选 B。

Consider a heavy gas that sinks in air without reacting and dissolves readily in water. Which option allows it to accumulate as a gas?

- A. The gas rises and pushes air downward
- B. The gas sinks and pushes air upward
- C. Trap the gas on filter paper
- D. Collect by displacing water

**B**　Density favors the lower region while water would retain much of the sample. Choose B.

错误选项核对

- A　反用密度
- C　误当固体
- D　忽略溶解

内容指纹 `8e5e7332c9caef31aaf45632d5e48294b796e86d399823bdac815dcc5fda3764`

### 第 3 组 · C-EXP-002-V8 · 中等

两瓶纯气体分别为氮气和二氧化碳。记录中甲瓶少量气体使石灰水出现白色沉淀。乙瓶是什么？

- A. 氮气
- B. 无法区分
- C. 二氧化碳
- D. 氧气

**A**　先由碳酸钙沉淀确定甲中是二氧化碳，再排除得到乙中气体。选 A。

Two vessels contain pure nitrogen and carbon dioxide in unknown order. A small sample from the first produces a white precipitate in limewater. What is in the second?

- A. Nitrogen
- B. Insufficient information
- C. Carbon dioxide
- D. Oxygen

**A**　Calcium carbonate identifies the first sample as carbon dioxide, leaving nitrogen for the second. Choose A.

错误选项核对

- B　忽略沉淀信息
- C　把甲当乙
- D　增加候选气体

内容指纹 `fdf9cf3945ced52af4a8b3e6d6e1bd92a5e72f2bf780ccbf92e88701b514e816`

### 第 3 组 · C-EXP-002-V9 · 中等

实验报告把湿气体总压强直接当成干气体分压。若水蒸气分压大于零，按相同温度和体积计算的干气体物质的量会如何？按理想气体处理。

- A. 偏大
- B. 必然减半
- C. 无偏差
- D. 偏小

**A**　总压包含水蒸气分压，代入偏大的压强会按比例高估干气体的量。选 A。

A report uses total pressure of a wet gas in place of its dry partial pressure. Water vapor pressure is positive. For an ideal mixture at the measured volume and temperature, how is the dry amount biased?

- A. Overestimated
- B. Always halved
- C. Unaffected
- D. Underestimated

**A**　Counting the vapor pressure toward the dry component assigns extra moles to that component. Choose A.

错误选项核对

- B　假定等分
- C　忽略水蒸气
- D　误扣两次

内容指纹 `f52267a7d4baa178b2bb3abe6de803dbf5a0b692d49103dd51727240c867c7f3`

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

Start at saturation with 62 g dissolved in 100 g water. Cooling reduces the capacity to 26 g per 100 g water. No solvent escapes. Find the mass of anhydrous solid that separates.

- A. 88 g
- B. 36 g
- C. 26 g
- D. 62 g

**B**　Subtract the amount still dissolved at low temperature from the original salt mass. 62-26 = 36 g. Choose B.

错误选项核对

- A　比例计算错误
- C　取条件数值
- D　取原量

内容指纹 `e7d1d9f1fb5f81dd891425c114c6fa2d89422756f7e0a7e53df5cf341fbf68ba`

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

### 第 3 组 · C-EXP-003-V7 · 基础

两种互溶液体沸点相差很大且不形成共沸物。要回收较易挥发的组分，哪种方法合适？

- A. 蒸馏
- B. 磁选
- C. 过滤
- D. 分液漏斗分层

**A**　较低沸点的组分在蒸气中富集，冷凝后即可回收富含它的馏分。选 A。

Two miscible liquids have widely separated boiling points and form no azeotrope. Which method recovers the more volatile component?

- A. Distillation
- B. Magnetic sorting
- C. Filtering
- D. Separation by settling into layers

**A**　Vapor is enriched in the lower-boiling constituent and condensation recovers this fraction. Choose A.

错误选项核对

- B　无磁性依据
- C　误作悬浊液
- D　忽略互溶

内容指纹 `9b51e3b4f3d3a822f184929ef87f37bcc753e18dc6678218eb60da1ab7f016ce`

### 第 3 组 · C-EXP-003-V8 · 中等

水层与一种互不相溶的有机液体达到分配平衡。溶质在有机层中的浓度是水层的 3 倍，两层等体积。溶质总量中有多大比例在有机层？

- A. 3
- B. 0.25
- C. 0.75
- D. 0.5

**C**　两层体积相等，物质的量之比就是浓度比，3÷(3+1)=0.75。选 C。

A solute partitions between water and an immiscible organic phase of equal volume. At equilibrium its organic concentration is 3 times its aqueous concentration. What fraction is in the organic phase?

- A. 3
- B. 0.25
- C. 0.75
- D. 0.5

**C**　Equal volumes make the amount ratio equal to the concentration ratio, 3÷(3+1)=0.75. Choose C.

错误选项核对

- A　比值当分数
- B　取水层
- D　只比较体积

内容指纹 `601c5fc34ecb9544a620e9c13228ff908d135fa556d8ef5f351397101caecd13`

### 第 3 组 · C-EXP-003-V9 · 中等

热溶液含 150 g 水和 69 g 某盐。降温至平衡时溶解度为每 100 g 水溶 28 g 盐。若无蒸发，析出多少无水晶体？

- A. 41 g
- B. 27 g
- C. 69 g
- D. 42 g

**B**　按实际水量换算留在母液的盐，再相减，69−28×1.5=27 g。选 B。

Start with 150 g of hot water containing 69 g of dissolved salt. After cooling, solubility is 28 g per 100 g water. With no evaporation, how many grams of water-free solid separate at equilibrium?

- A. 41 g
- B. 27 g
- C. 69 g
- D. 42 g

**B**　Scale the dissolved capacity to the available water and subtract, 69−28×1.5=27 g. Choose B.

错误选项核对

- A　未换算水量
- C　全部析出
- D　只求留溶质量

内容指纹 `2df9bc39a35983d25ba1db74cb00df5ec19eaa305847a70ecb287c14413228ce`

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

某流程每轮转化当轮进料的 40%，未转化部分全部回到下一轮。最初投入 100 kg，两轮累计转化多少原料？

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

内容指纹 `b8d649d7ea021c099fd6131e96356cdf47e894ad1837071c6f56fd3b3ac889f5`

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

### 第 3 组 · C-EXP-004-V7 · 基础

某步骤产率为 75%，实际得到纯产品 54 kg。理论上应得到多少产品？

- A. 54 kg
- B. 72 kg
- C. 18 kg
- D. 40.5 kg

**B**　以理论值为基准，实际量除以产率，54÷0.75=72 kg。选 B。

A process step delivers 54 kg of pure material at 75% yield. What is the theoretical mass?

- A. 54 kg
- B. 72 kg
- C. 18 kg
- D. 40.5 kg

**B**　Recover the reference mass by dividing by fractional yield, 54÷0.75=72 kg. Choose B.

错误选项核对

- A　忽略产率
- C　只求损失
- D　误乘产率

内容指纹 `d14ed2bf3b530dd8138a85f4ab071ef2ec54cb7a8d8e5bc402f57a0888aff9e9`

### 第 3 组 · C-EXP-004-V8 · 中等

含目标金属 35% 的矿石共 400 kg，最后回收到纯金属 119 kg。该金属的回收率为百分之几？

- A. 140
- B. 85
- C. 15
- D. 29.75

**B**　用原有金属作分母，119÷(400×0.35)×100=85。选 B。

Of 400 kg of ore, 35% by mass is the target metal. A plant recovers 119 kg of pure metal. Give the recovery percentage.

- A. 140
- B. 85
- C. 15
- D. 29.75

**B**　Base recovery on the metal present, 119÷(400×0.35)×100=85. Choose B.

错误选项核对

- A　只算原含量
- C　求损失率
- D　以矿石为分母

内容指纹 `f71b3737b5b3c1948b57c744150f32fd20b1aced7a3b892dbba4ce77da5f9174`

### 第 3 组 · C-EXP-004-V9 · 中等

初始原料 160 kg，每次有一半转化，剩余原料全部回到下一次且不另补料。经过三次后累计转化多少？

- A. 20 kg
- B. 140 kg
- C. 120 kg
- D. 80 kg

**B**　剩余量连续减半三次，累计转化量为 160−160÷8=140 kg。选 B。

A batch begins with 160 kg of feed. Half converts each pass and the rest returns without makeup. How much has converted in total after three passes?

- A. 20 kg
- B. 140 kg
- C. 120 kg
- D. 80 kg

**B**　After three halvings subtract the remainder, 160−160÷8=140 kg. Choose B.

错误选项核对

- A　只求未转化
- C　漏最后一次
- D　只算第一轮

内容指纹 `d12a85bf5aa2cd47e98fb66bb4f20ff718f9dddc3e02b8ef363d101d0c0a0933`
