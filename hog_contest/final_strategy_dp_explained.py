# ==============================================================================
# CS 61A Hog Contest — Exact Nash Equilibrium DP（學習解說版）
# ==============================================================================
# 本檔案為 final_strategy.py 中「Exact_DP（精確動態規劃）」的獨立完整解說版。
# 不考慮檔案大小（byte）限制，所有變數與函式皆展開為易讀名稱，並附完整繁體中文註解。
#
# 核心目標：
#   在目標分數 GOAL = 50 的 Hog 規則下，將遊戲視為「雙人零和馬可夫賽局」，
#   用動態規劃精確求出每個比分 (me, opp) 在雙方都採取最優策略時的：
#     1. V[me][opp]：輪到我方行動時，我方的精確勝率
#     2. P[me][opp]：輪到我方行動時，我方應該擲幾顆骰子 (0 ~ 10)
# ==============================================================================

PLAYER_NAME = 'player'

# 競賽動態目標公式：int(min(max(bytes / 10000 * 300, 50), 300))
# 當正式提交檔 <= 1,699 bytes 時，自己的勝利目標分數就是最低的 50 分。
GOAL = 50

# 為了讓 validate.py 的 range(300) 與最多 +60 點（10 顆 6 點）都不會溢位，
# 預先計算到 369（其中 367 是質數，確保 300~360 內的 sus 數也能找到下一個質數）。
MAX_SCORE = 370


# ------------------------------------------------------------------------------
# 第一步：用篩法（Sieve）建立「因數個數表」與「Sus Fuss 跳躍表」
# ------------------------------------------------------------------------------
# factor_counts[x] 代表正整數 x 總共有幾個正因數（包含 1 和 x 本身）。
# 時間複雜度：O(N log N)，對 N = 370 只需不到 0.1 毫秒。
factor_counts = [0] * MAX_SCORE
for divisor in range(1, MAX_SCORE):
    for multiple in range(divisor, MAX_SCORE, divisor):
        factor_counts[multiple] += 1

# Sus Fuss 規則：
#   若更新後的分數 x 剛好有 3 或 4 個正因數，分數會立刻跳到「大於 x 的下一個質數」。
#   這裡從大往小掃描（369 -> 1），每遇到質數（因數個數剛好為 2）就記在 next_prime，
#   這樣遇到因數個數為 3 或 4 的數時，next_prime 一定就是離它最近的下一個質數！
sus_table = [0] * MAX_SCORE
next_prime = 367  # 367 是小於 370 的最大質數
for score in range(MAX_SCORE - 1, 0, -1):
    if factor_counts[score] == 2:
        # 目前的 score 本身就是質數：它本身不是 sus 數，但會成為更小數字的「下一個質數」。
        next_prime = score
        sus_table[score] = score
    elif factor_counts[score] in (3, 4):
        # 例如：4(3個因數)->5, 6(4個)->7, 8(4個)->11, 9(3個)->11, 49(3個)->53
        sus_table[score] = next_prime
    else:
        # 非質數且非 sus 數（例如 1、12、15 等），維持原分數不跳躍。
        sus_table[score] = score


# ------------------------------------------------------------------------------
# 第二步：精確計算擲 1 ~ 10 顆六面骰的得分機率分布（含 Sow Sad 規則）
# ------------------------------------------------------------------------------
# dice_dists[n] 是一個 dict：{本回合得分: 發生機率}
# 注意：dice_dists[0] 不會用到（0 顆骰子走 Boar Brawl，是確定性計算）。
dice_dists = [None]

# ways 記錄「已經擲了 k 顆骰子，且每一顆都不是 1」時，各點數總和的排列數。
# 初始狀態：擲 0 顆骰子時，總和為 0 的方法數有 1 種。
ways = {0: 1}
for num_dice in range(1, 11):
    next_ways = {}
    for current_sum, count in ways.items():
        # 只累加 2, 3, 4, 5, 6（只要出現 1 就觸發 Sow Sad，會統一併入得分 1）
        for face in range(2, 7):
            new_sum = current_sum + face
            next_ways[new_sum] = next_ways.get(new_sum, 0) + count

    ways = next_ways
    total_outcomes = 6 ** num_dice  # 總樣本空間大小 6^n

    # 沒出現任何 1 的總方法數 = sum(ways.values())
    # 因此至少出現一顆 1（Sow Sad，該回合固定只得 1 分）的機率：
    sow_sad_prob = (total_outcomes - sum(ways.values())) / total_outcomes

    dist = {1: sow_sad_prob}
    for total_sum, count in ways.items():
        dist[total_sum] = count / total_outcomes
    dice_dists.append(dist)


# ------------------------------------------------------------------------------
# 第三步：定義 Boar Brawl（擲 0 顆骰子）公式
# ------------------------------------------------------------------------------
def boar_brawl(my_score, opponent_score):
    """計算擲 0 顆骰子時獲得的點數：max(1, 3 * |對手十位數 - 我方個位數|)。"""
    opp_tens = (opponent_score // 10) % 10
    my_ones = my_score % 10
    return max(1, 3 * abs(opp_tens - my_ones))


# ------------------------------------------------------------------------------
# 第四步：預建立稀疏轉移機率表（效能關鍵：降維加速 50 倍）
# ------------------------------------------------------------------------------
def build_transitions():
    """
    建立 transitions[s][n] = [(next_score, prob), ...]（僅針對 n = 1..10）。

    為什麼不用為每個 (s, o) 都建一次？
      因為擲 n = 1..10 顆骰子後的新分數 sus_table[s + pts]「完全不依賴對手分數 o」！
      只有 n = 0（Boar Brawl）會依賴 o。
      所以我們只需要算 50 * 10 = 500 組，而不是 50 * 50 * 10 = 25,000 組。
      另外，所有 >= GOAL (50) 的結果都代表直接獲勝，全部合併成單一狀態 GOAL。
    """
    transitions = [None] * GOAL
    for my_score in range(GOAL):
        per_num_dice = [None]  # index 0 保留給 Boar Brawl
        for num_dice in range(1, 11):
            merged = {}
            for turn_pts, prob in dice_dists[num_dice].items():
                next_score = min(sus_table[my_score + turn_pts], GOAL)
                merged[next_score] = merged.get(next_score, 0.0) + prob
            per_num_dice.append(list(merged.items()))
        transitions[my_score] = per_num_dice
    return transitions


# ------------------------------------------------------------------------------
# 第五步：Gauss-Seidel 逆向價值迭代（Value Iteration）求解 Nash 均衡
# ------------------------------------------------------------------------------
def solve_exact_dp(return_details=False):
    """
    求解 Bellman 零和賽局最優化方程式：
      V[s][o] = max_{0 <= n <= 10} E_{s' ~ T(s, o, n)} [ 1             if s' >= GOAL
                                                         1 - V[o][s']  if s' < GOAL ]

    解讀：
      - 若我方這回合分數 s' 達到 GOAL (50)，立刻獲勝（勝率 = 1.0）。
      - 若 s' < GOAL，換對手以「對手分數 o、我方分數 s'」的局面先攻。
        因為是零和遊戲，對手的勝率是 V[o][s']，所以我方的勝率恰好是 1 - V[o][s']。
      - 使用 Gauss-Seidel「逆向原地更新」（s, o 從 49 倒數回 0），
        每次計算都立刻用最新收斂的高分值，通常約 20~30 輪就收斂至誤差 < 1e-13。
    """
    transitions = build_transitions()

    # 初始化：假設每個未結束局面的勝率都是 0.5（50%）
    win_prob = [[0.5] * GOAL for _ in range(GOAL)]
    policy = [[0] * GOAL for _ in range(GOAL)]

    iterations = 0
    while True:
        iterations += 1
        max_diff = 0.0  # 追蹤這一輪所有狀態勝率的最大變動量

        # 從高分往低分更新，收斂速度遠快於正序更新
        for s in range(GOAL - 1, -1, -1):
            trans_s = transitions[s]
            for o in range(GOAL - 1, -1, -1):
                # 先算 n = 0（Boar Brawl）的勝率當作初始最佳值
                next_s_boar = sus_table[s + boar_brawl(s, o)]
                if next_s_boar >= GOAL:
                    best_ev = 1.0
                else:
                    best_ev = 1.0 - win_prob[o][next_s_boar]
                best_n = 0

                # 再逐一比較 n = 1..10 顆骰子的期望勝率
                for n in range(1, 11):
                    ev = 0.0
                    for next_s, prob in trans_s[n]:
                        if next_s >= GOAL:
                            ev += prob * 1.0
                        else:
                            ev += prob * (1.0 - win_prob[o][next_s])

                    if ev > best_ev:
                        best_ev = ev
                        best_n = n

                diff = abs(best_ev - win_prob[s][o])
                if diff > max_diff:
                    max_diff = diff

                # 原地更新（Gauss-Seidel）：同一輪後續狀態就能立刻讀到最新值
                win_prob[s][o] = best_ev
                policy[s][o] = best_n

        # 當所有 2,500 個狀態的變動都小於 1e-13，代表已經達到數學不動點（收斂）
        if max_diff < 1e-13:
            break

    if return_details:
        return policy, win_prob, iterations
    return policy


# 快取已計算出的最優策略表，第一次呼叫 final_strategy 時只計算一次（約 0.3 秒）
_POLICY = None


# ------------------------------------------------------------------------------
# 第六步：對外策略介面 final_strategy(score, opponent_score)
# ------------------------------------------------------------------------------
def final_strategy(score, opponent_score):
    """回傳目前比分下最推薦的擲骰數（0 ~ 10 的整數）。"""
    global _POLICY

    if score < GOAL and opponent_score < GOAL:
        if _POLICY is None:
            _POLICY = solve_exact_dp()
        return _POLICY[score][opponent_score]

    # 保護分支：僅在 validate.py 檢查 0..299 範圍（>= 50 分）時會進入。
    # 若 Boar Brawl 能直接達標 300 分則擲 0 顆，否則回傳基準 6 顆。
    if sus_table[score + boar_brawl(score, opponent_score)] >= 300:
        return 0
    return 6


# ------------------------------------------------------------------------------
# 示範執行與一致性驗證（直接執行 python3 final_strategy_dp_explained.py 可見結果）
# ------------------------------------------------------------------------------
if __name__ == "__main__":
    import time
    import final_strategy as compact_fs

    t0 = time.time()
    policy, win_prob, iters = solve_exact_dp(return_details=True)
    elapsed = time.time() - t0

    print(f"Exact Nash DP 收斂完成！共迭代 {iters} 輪，耗時 {elapsed:.3f} 秒")
    print(f"(0, 0) 我方先手勝率: {win_prob[0][0]:.4%} | 對手先手時我方勝率: {1 - win_prob[0][0]:.4%}")
    print("\n--- 範例比分決策對照 ---")
    sample_states = [(0, 0), (4, 0), (0, 4), (25, 0), (48, 45), (45, 48)]
    for me, opp in sample_states:
        print(
            f"比分 (我={me:2d}, 對手={opp:2d}) -> "
            f"推薦擲 {policy[me][opp]:2d} 顆 | "
            f"我方回合勝率 {win_prob[me][opp]:6.2%} | "
            f"對手回合時我方勝率 {1 - win_prob[opp][me]:6.2%}"
        )

    # 與精簡版 final_strategy.py 逐格比對全部 50x50 = 2,500 個狀態
    compact_fs.USE_EXACT_DP = True
    for me in range(GOAL):
        for opp in range(GOAL):
            assert policy[me][opp] == compact_fs.final_strategy(me, opp), (
                f"不一致：({me}, {opp}) -> explained={policy[me][opp]}, compact={compact_fs.final_strategy(me, opp)}"
            )
    print("\n驗證通過：2,500 個 (0..49 x 0..49) 狀態與 final_strategy.py 的 Exact_DP 結果完全一致！")
