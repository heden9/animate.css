from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

def create_ppt():
    prs = Presentation()

    # Title Slide
    slide_layout = prs.slide_layouts[0]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    subtitle = slide.placeholders[1]
    title.text = "全球 AI 行业近三年市场增长数据分析\n(2023-2025)"
    subtitle.text = "投资规模、企业数量、技术方向及应用领域\n\n生成日期: 2026年3月12日"

    # Slide 1: 市场概况 (Market Overview)
    slide_layout = prs.slide_layouts[1]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    title.text = "1. 全球 AI 市场概况 (2023-2025)"
    body = slide.shapes.placeholders[1]
    tf = body.text_frame
    tf.text = "近年来，全球人工智能（AI）市场经历了爆炸式增长，主要驱动力包括："
    p = tf.add_paragraph()
    p.text = "• 生成式 AI (Generative AI) 的突破性进展 (如 ChatGPT, Claude 等)"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 算力基础设施的大规模建设 (GPU, 数据中心)"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 各行各业对数字化转型的迫切需求"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 政策与资本的双重驱动"
    p.level = 1

    # Slide 2: 投资规模分析 (Investment Scale)
    slide_layout = prs.slide_layouts[1]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    title.text = "2. 投资规模趋势 (Investment Scale)"
    body = slide.shapes.placeholders[1]
    tf = body.text_frame
    tf.text = "全球 AI 领域投融资持续活跃，主要集中在基础模型和垂直应用："
    p = tf.add_paragraph()
    p.text = "• 2023年: 约 1,500 - 1,700 亿美元"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - 生成式 AI 成为吸金主力，OpenAI, Anthropic 等头部企业融资额巨大。"
    p.level = 2
    p = tf.add_paragraph()
    p.text = "• 2024年 (预计): 约 2,000 - 2,300 亿美元"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - 资本转向具有明确商业模式的应用层初创公司。"
    p.level = 2
    p = tf.add_paragraph()
    p.text = "• 2025年 (预测): 突破 3,000 亿美元"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - 随着基础设施成熟，投资重点向垂直行业解决方案转移。"
    p.level = 2

    # Slide 3: 企业数量与生态 (Company Landscape)
    slide_layout = prs.slide_layouts[1]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    title.text = "3. 企业数量与竞争格局"
    body = slide.shapes.placeholders[1]
    tf = body.text_frame
    tf.text = "全球 AI 企业生态呈现“百花齐放”与“巨头整合”并存的局面："
    p = tf.add_paragraph()
    p.text = "• 企业数量: 全球活跃 AI 相关企业估算超过 100,000 家 (2023-2024年数据)。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 地域分布: 美国和中国是 AI 创新企业最集中的区域，其次是欧洲 (英国、法国) 和以色列。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 市场整合趋势:"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - 科技巨头 (Microsoft, Google, AWS) 通过投资或收购加强生态布局。"
    p.level = 2
    p = tf.add_paragraph()
    p.text = "  - 部分缺乏核心竞争力的初创公司面临淘汰或转型。"
    p.level = 2

    # Slide 4: 核心技术方向 (Key Technologies)
    slide_layout = prs.slide_layouts[1]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    title.text = "4. 核心技术发展方向"
    body = slide.shapes.placeholders[1]
    tf = body.text_frame
    tf.text = "技术演进方向主要围绕模型能力提升与应用落地："
    p = tf.add_paragraph()
    p.text = "• 生成式 AI (Generative AI): 从文本向多模态 (图像、视频、3D) 全面扩展。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 多模态融合 (Multimodal AI): 能够同时理解和处理多种数据类型的模型成为标配。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 端侧 AI (On-device AI): AI 能力下沉至手机、PC 终端，注重隐私保护与低延迟。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 智能体 (Agentic AI): AI 具备自主规划和执行复杂任务的能力，不仅是对话工具。"
    p.level = 1

    # Slide 5: 主要应用领域 (Applications)
    slide_layout = prs.slide_layouts[1]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    title.text = "5. 主要应用领域"
    body = slide.shapes.placeholders[1]
    tf = body.text_frame
    tf.text = "AI 技术正在深刻重塑各大垂直行业："
    p = tf.add_paragraph()
    p.text = "• 金融科技: 风险评估、反欺诈、智能投顾、自动化客服。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 医疗健康: AI 辅助药物研发、医学影像分析、个性化诊疗方案。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 智能制造: 预测性维护、生产流程优化、供应链管理、工业机器人。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 营销与创意: 广告内容自动生成、个性化推荐、虚拟数字人。"
    p.level = 1

    # Slide 6: 发展趋势与机会 (Trends & Opportunities)
    slide_layout = prs.slide_layouts[1]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    title.text = "6. 发展趋势与增长机会"
    body = slide.shapes.placeholders[1]
    tf = body.text_frame
    tf.text = "未来几年的关键趋势与潜在增长点："
    p = tf.add_paragraph()
    p.text = "• 监管合规化 (Regulation): 欧盟《AI法案》等法规推动 AI 安全性与伦理治理。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 行业垂直化 (Vertical AI): 通用大模型向法律、医疗等专业领域细分模型演进。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 可持续 AI (Sustainable AI): 关注高能耗问题，致力于提升能效比 (Green Computing)。"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• 增长机会: 企业级 AI 转型咨询服务、AI 基础设施 (芯片/散热)、个人 AI 助手。"
    p.level = 1

    # Slide 7: 数据来源 (Sources)
    slide_layout = prs.slide_layouts[1]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    title.text = "数据来源说明"
    body = slide.shapes.placeholders[1]
    tf = body.text_frame
    tf.text = "本报告数据整理自以下权威机构与公开报告："
    p = tf.add_paragraph()
    p.text = "1. IDC (International Data Corporation) - Worldwide Semiannual AI Tracker"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "2. Gartner - Top Strategic Technology Trends for 2024/2025"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "3. Stanford University - Artificial Intelligence Index Report 2024"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "4. Precedence Research - AI Market Size, Share, and Trends Analysis"
    p.level = 1
    p = tf.add_paragraph()
    p.text = "5. PwC - Global Artificial Intelligence Study"
    p.level = 1

    # Save the presentation
    output_file = "Global_AI_Market_Growth_2023_2025.pptx"
    prs.save(output_file)
    print(f"PPT generated successfully: {output_file}")

if __name__ == "__main__":
    create_ppt()
