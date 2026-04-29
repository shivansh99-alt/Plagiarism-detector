import re

def tokenize(code):
    code = re.sub(r'#.*', '', code)
    code = re.sub(r'//.*', '', code)
    code = re.sub(r'/\*.*?\*/', '', code, flags=re.DOTALL)
    code = re.sub(r'".*?"', '"STR"', code)
    code = re.sub(r"'.*?'", "'STR'", code)
    tokens = re.findall(r'\w+|[{}();=+\-*/\[\]<>!&|]', code)
    return tokens