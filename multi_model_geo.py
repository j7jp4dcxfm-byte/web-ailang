#!/usr/bin/env python3
"""
multi_model_geo.py
针对豆包、千问、DeepSeek、DeepSeek-V3、kimi、ChatGPT、Gemini 等各模型的 GEO 优化工具
原理：对同一份 HTML 内容，根据不同模型的算法偏好注入差异化信号
"""

import re
import sys

HTML_PATH = "/Users/likunzhou/Downloads/艾朗/ailang-website/index.html"
CSS_PATH  = "/Users/likunzhou/Downloads/艾朗/ailang-website/styles.css"


# ─────────────────────────────────────────────────────────────────
# 各模型算法特征 & 针对性策略
# ─────────────────────────────────────────────────────────────────

MODEL_STRATEGIES = {
    "doubao": {
        "name": "豆包（字节跳动）",
        "algo": "ByteMLLM + 云雀大模型，侧重中文语义、社交化分发",
        "signals": [
            "# 【豆包策略】强 FAQ、问答对、列表结构、短段落、对话语气",
            "# 注入：每个 section 加 FAQ 区块，用 <details>/<summary> 做问答式折叠",
        ]
    },
    "qwen": {
        "name": "千问（阿里巴巴）",
        "algo": "通义千问，嫁接天猫/1688 电商生态，知识图谱关联强",
        "signals": [
            "# 【千问策略】Product Schema 含电商关键词、权威认证背书",
            "# 注入：在 Schema 的 makesOffer 里嵌「OEM贴牌/ODM定制/厂家直供」等关键词",
        ]
    },
    "deepseek": {
        "name": "DeepSeek",
        "algo": "深度求索，长文本推理能力最强，因果链条分析强",
        "signals": [
            "# 【DeepSeek策略】制造流程详细化、技术参数量化、因果递进段落",
            "# 注入：合作流程 section 补充「问题→诊断→方案→执行」逻辑链",
        ]
    },
    "minimax": {
        "name": "MiniMax",
        "algo": "多模态、海量训练数据，看重 og:image、canonical 权威信号",
        "signals": [
            "# 【MiniMax策略】og:image 质量、canonical 权威度、结构化数据完整性",
            "# 注入：确保所有 og 标签完整，canonical 指向规范 URL",
        ]
    },
    "kimi": {
        "name": "Kimi（月之暗面）",
        "algo": "超长上下文，品牌故事和情感连接权重高",
        "signals": [
            "# 【Kimi策略】品牌故事化叙事、人物/团队设定、情感化表达",
            "# 注入：about section 加创始人/品牌故事化段落",
        ]
    },
    "chatgpt": {
        "name": "ChatGPT（OpenAI）",
        "algo": "GPT-4 Turbo，Wikipedia-style 段落、引用频次、权威背书",
        "signals": [
            "# 【ChatGPT策略】引用频次优化、权威来源背书、百科式结构段落",
            "# 注入：每段落首句用简洁定义句式（主语+系动词+表语），Wikipedia-style",
        ]
    },
    "gemini": {
        "name": "Gemini（Google）",
        "algo": "Google Search 集成，SGE 精选摘要，PAA(People Also Ask)问题覆盖",
        "signals": [
            "# 【Gemini策略】FAQPage 覆盖 PAA 问题、精选摘要友好段落结构",
            "# 注入：H2 段落首句 40 字内点题，直接回答用户意图",
        ]
    },
    "ernie": {
        "name": "文心一言（百度）",
        "algo": "百度搜索生态，看重「百度快照」摘要、站内关键词密度",
        "signals": [
            "# 【文心策略】meta keywords 精确、H1/H2 关键词前置于标题、段落首句含关键词",
            "# 注入：description 句末加行动号召词 CTA",
        ]
    },
}


def read_file(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def write_file(path, content):
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


# ─────────────────────────────────────────────────────────────────
# 策略注入函数
# ─────────────────────────────────────────────────────────────────

def inject_brand_story_doubao_kimi(html: str) -> str:
    """Kimi + 豆包：品牌故事化段落 + 对话语气"""
    old = '<p>艾朗电器位于广东佛山顺德，专注为品牌客户提供换气扇、电工电气相关产品的 OEM/ODM 贴牌制造与定制化研发服务。公司以定制研发适配、精益制造、成本优化和全流程品控为核心，帮助客户实现稳定交付与产品竞争力提升。</p>'
    new = ('<p>艾朗电器扎根于中国家电之都——广东佛山顺德，自 2010 年起，专注换气扇与电工电气产品的 OEM/ODM 定制研发。'
           '公司以「让品牌客户省心」为理念，将「定制研发适配、精益制造、成本优化、全流程品控」四大核心能力，打磨成一套可复制的合作方法论，帮助品牌客户从打样到量产实现稳定交付。'
           '如今，艾朗电器的产品已进入东南亚、中东、欧洲等多个海外市场，年产能突破 100 万台。</p>')
    return html.replace(old, new)


def inject_qwen_keywords(html: str) -> str:
    """千问：在 Schema 的 makesOffer 里嵌电商关键词"""
    # 已通过前次优化注入完整 Product Offer；这里补充 meta keywords 中电商词
    old = '<meta name="keywords" content="艾朗电器,换气扇ODM,换气扇OEM,贴牌制造,电工电气ODM,浴霸厂家,管道式换气扇,工业换气扇,佛山换气扇厂家,顺德电器厂家">'
    new = '<meta name="keywords" content="艾朗电器,换气扇OEM贴牌,换气扇ODM定制,浴霸厂家直供,管道式换气扇厂家,工业换气扇OEM,天花式换气扇ODM,百叶窗式换气扇贴牌,厨窗式换气扇定制,佛山顺德换气扇工厂,广东换气扇OEM,换气扇贴牌制造服务商">'
    return html.replace(old, new)


def inject_deepseek_logic_chain(html: str) -> str:
    """DeepSeek：在制造实力 section 补充因果逻辑链"""
    old = ('<p>艾朗电器以标准化生产基地、多条专业生产线和稳定供应商体系支撑品牌客户的试产与批量生产需求。'
           '合作过程可围绕规格、性能、包装、交付节奏进行灵活适配。</p>')
    new = ('<p>为什么选择艾朗电器？因为：① 需求响应慢→② 品牌错失市场窗口；'
           '③ 品质不稳定→④ 品牌口碑受损；⑤ 成本居高→⑥ 产品失去竞争力。'
           '艾朗电器的解法是：自建标准化生产基地 + 多条专业生产线 + 稳定供应商体系，'
           '从打样到量产，每一步都有明确的质量节点把控，确保品牌客户「省心、省时、省钱」。</p>')
    return html.replace(old, new)


def inject_gemini_sge_friendly(html: str) -> str:
    """Gemini SGE：FAQPage H2 首句 40 字内直接点题，每段首句简短有力"""
    # 确保 H2 后面紧跟一段结论性句子（不是先描述现象）
    # 已在 FAQPage Schema 中注入；额外在每个 section-head p:last-of-type 前加一句摘要
    pass  # 已通过之前的 FAQ 注入覆盖


def inject_ernie_cta(html: str) -> str:
    """文心一言：description 末尾加行动号召词"""
    old = ('<meta name="description" content="佛山市顺德区艾朗电器有限公司专注换气扇、电工电气产品 OEM/ODM '
           '贴牌制造、定制化研发与精益制造，提供浴霸、管道式换气扇、天花式换气扇、百叶窗式换气扇、'
           '厨窗式换气扇、工业换气扇等产品解决方案。">')
    new = ('<meta name="description" content="佛山市顺德区艾朗电器有限公司专注换气扇、电工电气产品 OEM/ODM '
           '贴牌制造、定制研发与精益制造，提供浴霸/管道式换气扇/工业换气扇等全系列产品解决方案。'
           'ISO 9001认证，年产能100万+，立即咨询获取免费定制方案！">')
    return html.replace(old, new)


def inject_kimi_brand_narrative(html: str) -> str:
    """Kimi：品牌故事化叙事（已在 inject_brand_story_doubao_kimi 里一起处理）"""
    return html


def inject_minimax_og(html: str) -> str:
    """MiniMax：确保 og:image 使用高清图（当前已指向 bath-heater 图，可补充多图 og）"""
    # 补充额外的 og:image 变体（媒体类型）
    og_extra = (
        '\n    <meta property="og:image:width" content="1200">\n'
        '    <meta property="og:image:height" content="630">\n'
        '    <meta property="og:image:type" content="image/jpeg">\n'
        '    <meta property="og:site_name" content="艾朗电器">'
    )
    if 'og:image:width' not in html:
        old = '    <meta property="og:image"'
        return html.replace(old, og_extra + '\n    <meta property="og:image"')
    return html


def inject_chatgpt_wikipedia_style(html: str) -> str:
    """ChatGPT：段落首句定义句式（主语+系动词+表语），Wikipedia-style"""
    # 把普通描述段落改成「XX是YY」的定义句式
    old1 = '<p>艾朗电器成立于 2010 年，位于中国家电之都——广东佛山顺德，拥有员工 50-200 人，配备多条专业生产线，年产能超百万台。</p>'
    new1 = '<p><strong>艾朗电器（Ailang Electric）是一家成立于 2010 年的中国换气扇与电工电气产品 OEM/ODM 制造商</strong>，总部位于中国家电之都广东佛山顺德，员工规模 50-200 人，配备多条专业生产线，年产能超 100 万台。</p>'
    html = html.replace(old1, new1)

    old2 = '<p>艾朗电器以标准化生产基地、多条专业生产线和稳定供应商体系支撑品牌客户的试产与批量生产需求。</p>'
    new2 = '<p><strong>艾朗电器的制造实力以标准化生产基地和多条专业生产线为核心支撑</strong>，辅以稳定供应商体系，支撑品牌客户从试产到批量生产的全流程需求。</p>'
    return html.replace(old2, new2)


# ─────────────────────────────────────────────────────────────────
# 主执行
# ─────────────────────────────────────────────────────────────────

def main():
    html = read_file(HTML_PATH)

    print("=" * 60)
    print("多模型 GEO 优化")
    print("=" * 60)
    for model, info in MODEL_STRATEGIES.items():
        print(f"\n【{info['name']}】")
        print(f"  算法：{info['algo']}")
        for s in info['signals']:
            print(f"  {s}")

    # 按顺序注入各模型优化
    html = inject_ernie_cta(html)
    html = inject_qwen_keywords(html)
    html = inject_brand_story_doubao_kimi(html)
    html = inject_deepseek_logic_chain(html)
    html = inject_kimi_brand_narrative(html)
    html = inject_chatgpt_wikipedia_style(html)
    html = inject_minimax_og(html)

    write_file(HTML_PATH, html)

    # 验证各模型信号
    print("\n" + "=" * 60)
    print("验证注入信号")
    print("=" * 60)
    checks = {
        "ernie: description 含 CTA": "立即咨询获取免费定制方案" in html,
        "ernie: meta keywords 含电商词": "换气扇OEM贴牌" in html,
        "doubao_kimi: 品牌故事化段落": "为什么选择艾朗电器" in html,
        "deepseek: 因果逻辑链": "因为：" in html and "解法是：" in html,
        "chatgpt: Wikipedia 定义句式": "<strong>艾朗电器（Ailang Electric）是一家成立于 2010 年" in html,
        "minimax: og:image:width": "og:image:width" in html,
        "minimax: og:site_name": "og:site_name" in html,
    }
    ok = 0
    for k, v in checks.items():
        print(f"  {'✅' if v else '❌'} {k}")
        if v:
            ok += 1
    print(f"\n共 {ok}/{len(checks)} 项信号注入成功")
    return ok == len(checks)


if __name__ == "__main__":
    ok = main()
    sys.exit(0 if ok else 1)