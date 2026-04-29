import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from tokenizer import tokenize

def lcs_length(tokens1, tokens2):
    m = len(tokens1)
    n = len(tokens2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if tokens1[i-1] == tokens2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]

def similarity_score(code1, code2):
    tokens1 = tokenize(code1)
    tokens2 = tokenize(code2)
    if not tokens1 or not tokens2:
        return 0.0
    lcs = lcs_length(tokens1, tokens2)
    score = lcs / max(len(tokens1), len(tokens2))
    return round(score, 4)