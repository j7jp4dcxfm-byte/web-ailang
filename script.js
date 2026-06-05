(function () {
  'use strict';

  var regionSelect = document.getElementById('regionSelect');
  var geoTitle = document.getElementById('geoTitle');
  var regionField = document.getElementById('field-region');
  var langToggle = document.getElementById('langToggle');
  var currentLang = 'zh';
  var inquiryEmail = 'ailangdianqi@188.com';
  var formEndpoint = window.AILANG_FORM_ENDPOINT || '';

  var i18n = {
    zh: {
      'brand.short': '艾朗电器',
      'nav.products': '产品中心',
      'nav.capabilities': '核心能力',
      'nav.manufacturing': '制造实力',
      'nav.cases': '合作案例',
      'nav.cooperation': '合作模式',
      'nav.contact': '联系我们',
      'hero.eyebrow': '佛山市顺德区艾朗电器有限公司',
      'hero.title': '艾朗电器',
      'hero.subtitle': '专注换气扇与电工电气产品 OEM/ODM 定制研发与精益制造，为品牌客户提供高性价比、品质稳定的一站式贴牌制造解决方案。',
      'hero.primaryCta': '获取定制方案',
      'hero.secondaryCta': '拨打客户热线',
      'hero.stat1': '需求响应',
      'hero.stat2': '初步方案',
      'hero.stat3': '年产能',
      'hero.stat4': '建厂年份',
      'trust.oem': '贴牌制造与定制研发',
      'trust.locationTitle': '佛山顺德',
      'trust.location': '珠三角家电制造产业带',
      'trust.productsTitle': '多品类覆盖',
      'trust.products': '浴霸、管道扇、工业换气扇',
      'trust.qcTitle': '全流程品控',
      'trust.qc': '打样、试产、量产、交付',
      'breadcrumb.home': '首页',
      'breadcrumb.current': '换气扇 OEM/ODM 定制',
      'geo.label': '区域服务',
      'service.title': '面向全国重点产业带的换气扇 OEM/ODM 服务',
      'service.prdTitle': '珠三角',
      'service.prd': '佛山、广州、深圳、东莞、中山等家电与电工电气客户',
      'service.yrdTitle': '长三角',
      'service.yrd': '上海、苏州、杭州、宁波、南京等品牌与渠道客户',
      'service.bthTitle': '京津冀',
      'service.bth': '北京、天津、河北工程与渠道项目',
      'service.southTitle': '华南 / 华东',
      'service.south': '支持打样、量产、包装、物流协同与复购交付',
      'about.title': '佛山顺德换气扇 OEM/ODM 制造商',
      'about.summary': '<strong>艾朗电器（Ailang Electric）成立于 2010 年</strong>，专注换气扇与电工电气产品的定制研发和品牌代工，总部位于广东佛山顺德，服务国内外品牌、渠道与工程客户。',
      'about.stat1': '成立年份',
      'about.stat2': '年产能',
      'about.stat3': '认证体系',
      'about.stat4': '团队规模',
      'about.point1': '<strong>规格适配</strong>：按风量、噪音、功率、安装尺寸与包装要求协同评估',
      'about.point2': '<strong>打样到量产</strong>：样品确认、试产验证、批量排产节点清晰',
      'about.point3': '<strong>供应链协同</strong>：依托顺德家电产业带，提升成本与交期可控性',
      'about.point4': '<strong>质量闭环</strong>：从来料、装配、测试到出货建立过程检查',
      'about.caption': '佛山顺德制造基地，面向品牌客户提供换气扇与电工电气产品定制制造服务。',
      'products.title': '产品中心',
      'products.desc': '覆盖浴霸、管道式换气扇、天花式换气扇、百叶窗式换气扇、厨窗式换气扇与工业换气扇等系列。',
      'products.bathTitle': '浴霸系列',
      'products.bath': '代表型号：JD-F4008、JD-F4006、JD-F2001。支持照明、换气、取暖等组合方案。',
      'products.ductTitle': '管道式换气扇',
      'products.duct': '覆盖 BPT 系列，适配集成吊顶、方形管道、圆形管道等不同安装场景。',
      'products.ceilingTitle': '天花式换气扇',
      'products.ceiling': '适用于办公、家居、厨卫空间，强调低噪音、大风量和易安装。',
      'products.louverTitle': '百叶窗式换气扇',
      'products.louver': '覆盖全塑、半金属等结构，适配墙面、窗式通风与家居换气场景。',
      'products.kitchenTitle': '厨窗式换气扇',
      'products.kitchen': '面向厨房、卫生间与小空间通风，支持多尺寸、多外观结构定制。',
      'products.industrialTitle': '工业换气扇',
      'products.industrial': '覆盖高速风机、轴流式圆筒工业换气扇、开放式方形工业换气扇。',
      'products.note1': '适合厨卫集成吊顶与品牌套系定制',
      'products.note2': '支持风量、尺寸、管径与包装定制',
      'products.note3': '适合工程与渠道标准化采购',
      'products.note4': '可按安装方式调整结构与外观',
      'products.note5': '适合小空间通风与高性价比 SKU',
      'products.note6': '面向仓储、车间、工程通风场景',
      'guide.title': '让采购更快判断是否适配',
      'guide.desc': '参考成熟通风品牌的选型逻辑，艾朗官网把询盘前最关键的判断条件提前展示，减少反复沟通。',
      'guide.item1Title': '安装场景',
      'guide.item1': '确认吊顶、墙窗、管道、厨房、工商业空间等应用场景。',
      'guide.item2Title': '性能参数',
      'guide.item2': '围绕风量、噪音、功率、寿命和电机稳定性制定方案。',
      'guide.item3Title': '定制边界',
      'guide.item3': '明确结构、外观、包装、Logo、认证和目标成本。',
      'guide.item4Title': '交付计划',
      'guide.item4': '根据试产数量、首批订单和复购节奏安排产能。',
      'cap.title': '核心能力',
      'cap.item1Title': '定制化研发适配',
      'cap.item1': '快速响应品牌产品规格、性能、结构与包装需求，形成从需求到量产的闭环。',
      'cap.item2Title': '精益制造与成本优化',
      'cap.item2': '通过工艺优化、供应链整合与生产损耗控制，提供更具竞争力的制造成本。',
      'cap.item3Title': '电机稳定工艺',
      'cap.item3': '围绕换气扇核心部件稳定性优化，降低故障率，提升产品寿命与终端口碑。',
      'cap.item4Title': '全流程品控',
      'cap.item4': '从原材料、生产巡检到成品检测，按品牌要求建立稳定一致的交付标准。',
      'mfg.title': '制造实力与供应链保障',
      'mfg.desc': '自建标准化生产基地，多条专业生产线，配合稳定供应商体系，支撑品牌客户从试产到批量生产的全流程需求，每一环节均有质量节点把控。',
      'mfg.stat1': '换气扇制造经验',
      'mfg.stat2': '年产能（台）',
      'mfg.stat3': '核心产品线',
      'mfg.check1': '支持小批量试产与大批量量产',
      'mfg.check2': '支持产品结构、参数、包装定制',
      'mfg.check3': '支持品牌方质量标准与检测要求',
      'mfg.check4': '提供从打样到交付的一站式服务',
      'quality.title': '采购信任来自可验证的过程',
      'quality.item1Title': '认证资料',
      'quality.item1': 'ISO 9001 / CCC / CE 等资料建议后续补充证书编号与图片。',
      'quality.item2Title': '过程检测',
      'quality.item2': '原材料、生产巡检、成品抽检按项目要求设置质量节点。',
      'quality.item3Title': '量产一致性',
      'quality.item3': '通过样件确认、试产优化和批量标准控制批次波动。',
      'cases.title': '面向品牌客户的长期制造协同',
      'cases.desc': '围绕品牌方的规格、成本、交期与质量要求，提供从方案评估、打样测试到批量交付的 OEM/ODM 协作。',
      'cases.item1Title': '品牌贴牌制造',
      'cases.item1': '支持客户品牌、外观、包装与参数定制，适合渠道商、品牌方和工程项目批量采购。',
      'cases.item2Title': '产品结构适配',
      'cases.item2': '根据安装场景、风量、噪音、功率、尺寸等要求，协同完成产品结构与材料方案。',
      'cases.item3Title': '稳定复购交付',
      'cases.item3': '通过供应链、生产计划和品控节点管理，降低批次波动，提升品牌客户复购稳定性。',
      'brands.title': '合作品牌',
      'brands.desc': '以下为根据品牌官网与公开资料核准后的合作品牌展示。',
      'process.title': '标准化合作流程',
      'process.step1Title': '需求对接',
      'process.step1': '明确规格、场景、预算、交期与品牌要求',
      'process.step2Title': '方案报价',
      'process.step2': '输出产品方案、结构建议、成本与打样计划',
      'process.step3Title': '定制打样',
      'process.step3': '完成样件制作、性能测试与品牌确认',
      'process.step4Title': '批量生产',
      'process.step4': '进入试产、量产、巡检、成品检测与包装',
      'process.step5Title': '交付售后',
      'process.step5': '按约定交付，并响应后续质量与复购需求',
      'faq.title': '常见合作问题',
      'faq.q1': '艾朗电器提供哪些产品的 OEM/ODM 服务？',
      'faq.a1': '提供浴霸、管道式换气扇、天花式换气扇、百叶窗式换气扇、厨窗式换气扇、工业换气扇等系列产品的贴牌制造与定制研发服务。',
      'faq.q2': '最小起订量和打样周期如何确认？',
      'faq.a2': '起订量会根据产品类型、结构复杂度、包装与品牌定制要求评估；可先沟通规格和目标数量，再输出打样、报价与量产计划。',
      'faq.q3': '支持哪些定制方式？',
      'faq.a3': '支持风量、功率、尺寸、安装方式、外观材质、包装和品牌 Logo 等定制，也可根据目标成本进行结构与供应链方案优化。',
      'faq.q4': '艾朗电器适合哪些客户合作？',
      'faq.a4': '适合换气扇、浴霸、电工电气领域的品牌方、渠道商、工程客户与跨境/外贸客户，尤其适合需要稳定量产和长期复购的项目。',
      'contact.title': '获取 OEM/ODM 定制方案',
      'contact.desc': '欢迎品牌方、渠道商与工程客户咨询换气扇、电工电气产品定制研发与贴牌制造合作。',
      'contact.foundedLabel': '成立时间',
      'contact.founded': '2010年（深耕换气扇行业超15年）',
      'contact.companyLabel': '公司全称',
      'contact.company': '佛山市顺德区艾朗电器有限公司',
      'contact.addressLabel': '注册地址',
      'contact.address': '广东省佛山市顺德区勒流街道新安村富安工业区（一期）10-6号地块之13号',
      'contact.hotlineLabel': '客户热线',
      'contact.phoneLabel': '联系电话',
      'contact.faxLabel': '传真号码',
      'contact.emailLabel': '企业邮箱',
      'form.name': '姓名',
      'form.company': '公司',
      'form.phone': '电话',
      'form.demand': '需求',
      'form.placeholder': '例如：需要厨窗式换气扇 ODM 打样，计划首批 3000 台',
      'form.submit': '提交合作需求',
      'form.success': '提交成功，我们将在 24 小时内与您联系。',
      'form.mailto': '已生成询盘邮件，请在打开的邮件客户端中点击发送。',
      'form.mailtoCopied': '已生成询盘邮件，并复制了询盘内容；请在打开的邮件客户端中点击发送。',
      'form.sending': '正在提交，请稍候...',
      'form.failed': '在线提交暂时不可用，已为您生成邮件发送方式。',
      'floating.phone': '电话咨询',
      'floating.submit': '提交需求',
      'footer.company': '佛山市顺德区艾朗电器有限公司',
      'footer.desc': '换气扇 OEM/ODM 定制研发与精益制造服务商｜ISO 9001 认证工厂｜年产能 100万+ 台'
    },
    en: {
      'brand.short': 'Ailang Electric',
      'nav.products': 'Products',
      'nav.capabilities': 'Capabilities',
      'nav.manufacturing': 'Manufacturing',
      'nav.cases': 'Cases',
      'nav.cooperation': 'OEM / ODM',
      'nav.contact': 'Contact',
      'hero.eyebrow': 'Foshan Shunde Ailang Electric Co., Ltd.',
      'hero.title': 'Ailang Electric',
      'hero.subtitle': 'OEM/ODM ventilation fan and electrical appliance manufacturing from Foshan, China. We help brands turn product requirements into stable, cost-effective private-label production.',
      'hero.primaryCta': 'Get a Custom Plan',
      'hero.secondaryCta': 'Call Sales',
      'hero.stat1': 'Response',
      'hero.stat2': 'Initial Plan',
      'hero.stat3': 'Annual Capacity',
      'hero.stat4': 'Founded',
      'trust.oem': 'Private-label manufacturing and custom development',
      'trust.locationTitle': 'Foshan, China',
      'trust.location': 'Pearl River Delta appliance manufacturing base',
      'trust.productsTitle': 'Multi-category Supply',
      'trust.products': 'Bath heaters, duct fans, industrial exhaust fans',
      'trust.qcTitle': 'Process Control',
      'trust.qc': 'Sampling, trial run, mass production, delivery',
      'breadcrumb.home': 'Home',
      'breadcrumb.current': 'Ventilation Fan OEM/ODM',
      'geo.label': 'Service Area',
      'service.title': 'OEM/ODM ventilation fan service for key industrial regions',
      'service.prdTitle': 'Pearl River Delta',
      'service.prd': 'Foshan, Guangzhou, Shenzhen, Dongguan and nearby appliance buyers',
      'service.yrdTitle': 'Yangtze River Delta',
      'service.yrd': 'Shanghai, Suzhou, Hangzhou, Ningbo, Nanjing brand and channel clients',
      'service.bthTitle': 'Beijing-Tianjin-Hebei',
      'service.bth': 'Engineering and channel projects across North China',
      'service.southTitle': 'South / East China',
      'service.south': 'Sampling, mass production, packaging, logistics and repeat-order support',
      'about.title': 'Ventilation Fan OEM/ODM Manufacturer in Foshan',
      'about.summary': '<strong>Ailang Electric was founded in 2010.</strong> Based in Shunde, Foshan, the company focuses on custom development and private-label manufacturing for ventilation fans and electrical products, serving brand, channel and project customers.',
      'about.stat1': 'Founded',
      'about.stat2': 'Annual Capacity',
      'about.stat3': 'Certifications',
      'about.stat4': 'Team Size',
      'about.point1': '<strong>Specification fit</strong>: airflow, noise, power, mounting size and packaging are reviewed together',
      'about.point2': '<strong>Sample to production</strong>: sample approval, pilot run and mass-production milestones stay clear',
      'about.point3': '<strong>Supply-chain coordination</strong>: Shunde manufacturing resources help control cost and lead time',
      'about.point4': '<strong>Quality loop</strong>: incoming materials, assembly, testing and shipment are checked through the process',
      'about.caption': 'Shunde, Foshan manufacturing base for custom ventilation fan and electrical product production.',
      'products.title': 'Product Center',
      'products.desc': 'Bath heaters, duct fans, ceiling fans, louver window fans, kitchen window fans and industrial exhaust fans.',
      'products.bathTitle': 'Bath Heater Series',
      'products.bath': 'Representative models include JD-F4008, JD-F4006 and JD-F2001, supporting lighting, ventilation and heating combinations.',
      'products.ductTitle': 'Duct Ventilation Fans',
      'products.duct': 'BPT series for integrated ceilings, square ducts and round duct installation scenarios.',
      'products.ceilingTitle': 'Ceiling Ventilation Fans',
      'products.ceiling': 'For offices, homes, kitchens and bathrooms, with attention to low noise, airflow and installation efficiency.',
      'products.louverTitle': 'Louver Window Fans',
      'products.louver': 'Plastic and semi-metal structures for wall, window and home ventilation applications.',
      'products.kitchenTitle': 'Kitchen Window Fans',
      'products.kitchen': 'For kitchens, bathrooms and compact spaces, with multiple sizes and exterior structures available.',
      'products.industrialTitle': 'Industrial Exhaust Fans',
      'products.industrial': 'High-speed fans, axial cylindrical exhaust fans and open square industrial exhaust fans.',
      'products.note1': 'For integrated ceilings and branded bathroom sets',
      'products.note2': 'Airflow, size, duct diameter and packaging customization',
      'products.note3': 'For engineering projects and channel procurement',
      'products.note4': 'Structure and appearance can be adapted by installation type',
      'products.note5': 'Cost-effective SKUs for compact ventilation spaces',
      'products.note6': 'For warehouses, workshops and engineering ventilation',
      'guide.title': 'Help buyers qualify fit faster',
      'guide.desc': 'Inspired by mature ventilation brands, we surface the decision criteria buyers need before sending an inquiry.',
      'guide.item1Title': 'Installation',
      'guide.item1': 'Confirm ceiling, wall/window, duct, kitchen, commercial or industrial use cases.',
      'guide.item2Title': 'Performance',
      'guide.item2': 'Define airflow, noise, power, lifespan and motor-stability requirements.',
      'guide.item3Title': 'Customization',
      'guide.item3': 'Clarify structure, appearance, packaging, logo, certification and target cost.',
      'guide.item4Title': 'Delivery Plan',
      'guide.item4': 'Plan capacity around pilot runs, first orders and repeat-order rhythm.',
      'cap.title': 'Core Capabilities',
      'cap.item1Title': 'Custom R&D Adaptation',
      'cap.item1': 'Respond to brand requirements on specs, performance, structure and packaging, forming a closed loop from need to mass production.',
      'cap.item2Title': 'Lean Manufacturing & Cost',
      'cap.item2': 'Optimize process, supply chain and production loss to deliver more competitive manufacturing cost.',
      'cap.item3Title': 'Motor Stability Process',
      'cap.item3': 'Improve core ventilation fan component stability to reduce failure risk and support product lifespan.',
      'cap.item4Title': 'Full-process QC',
      'cap.item4': 'Control raw materials, in-process inspection and finished product testing according to brand requirements.',
      'mfg.title': 'Manufacturing and Supply-chain Support',
      'mfg.desc': 'A standardized production base, professional production lines and supplier coordination support brand customers from trial production to mass delivery.',
      'mfg.stat1': 'Ventilation fan experience',
      'mfg.stat2': 'Annual capacity',
      'mfg.stat3': 'Core product lines',
      'mfg.check1': 'Small-batch pilot runs and mass production',
      'mfg.check2': 'Product structure, parameters and packaging customization',
      'mfg.check3': 'Brand-specific quality standards and testing requirements',
      'mfg.check4': 'One-stop service from sampling to delivery',
      'quality.title': 'Trust comes from a verifiable process',
      'quality.item1Title': 'Certification Files',
      'quality.item1': 'ISO 9001 / CCC / CE certificate numbers and images should be added later for stronger buyer trust.',
      'quality.item2Title': 'Process Inspection',
      'quality.item2': 'Raw materials, production patrol checks and finished goods sampling can be configured by project.',
      'quality.item3Title': 'Batch Consistency',
      'quality.item3': 'Sample approval, pilot-run optimization and production standards help reduce batch variation.',
      'cases.title': 'Long-term manufacturing collaboration for brand customers',
      'cases.desc': 'We support OEM/ODM collaboration from solution evaluation and sample testing to batch delivery around specs, cost, lead time and quality.',
      'cases.item1Title': 'Private-label Manufacturing',
      'cases.item1': 'Brand, appearance, packaging and parameter customization for channel, brand and engineering buyers.',
      'cases.item2Title': 'Structure Adaptation',
      'cases.item2': 'Collaborative structure and material planning based on airflow, noise, power, size and installation needs.',
      'cases.item3Title': 'Repeat-order Delivery',
      'cases.item3': 'Supplier coordination, production planning and QC checkpoints help stabilize repeat-order delivery.',
      'brands.title': 'Partner Brands',
      'brands.desc': 'Partner brand marks are displayed after checking official websites and public brand references.',
      'process.title': 'Standard Cooperation Process',
      'process.step1Title': 'Requirement Review',
      'process.step1': 'Confirm specs, scenario, budget, lead time and brand requirements',
      'process.step2Title': 'Proposal & Quote',
      'process.step2': 'Provide product solution, structure advice, cost and sampling plan',
      'process.step3Title': 'Custom Sampling',
      'process.step3': 'Build samples, run performance tests and confirm with the brand',
      'process.step4Title': 'Mass Production',
      'process.step4': 'Pilot run, mass production, inspection, finished goods testing and packaging',
      'process.step5Title': 'Delivery & Support',
      'process.step5': 'Deliver as agreed and respond to quality or repeat-order needs',
      'faq.title': 'FAQ',
      'faq.q1': 'What OEM/ODM products does Ailang Electric provide?',
      'faq.a1': 'Bath heaters, duct ventilation fans, ceiling fans, louver window fans, kitchen window fans and industrial exhaust fans.',
      'faq.q2': 'How are MOQ and sampling lead time confirmed?',
      'faq.a2': 'MOQ depends on product type, structure complexity, packaging and brand customization. Share specs and target quantity first, then we evaluate sampling, quote and mass-production plan.',
      'faq.q3': 'What customization is supported?',
      'faq.a3': 'Airflow, power, size, installation method, appearance, materials, packaging and brand logo can be customized. Structure and supply-chain plans can also be optimized for target cost.',
      'faq.q4': 'Which buyers are a good fit?',
      'faq.a4': 'Brand owners, channel distributors, engineering buyers and export customers in ventilation fans, bath heaters and electrical appliances, especially projects requiring stable production and repeat orders.',
      'contact.title': 'Get an OEM/ODM Plan',
      'contact.desc': 'Brand owners, distributors and engineering buyers are welcome to discuss ventilation fan and electrical appliance OEM/ODM cooperation.',
      'contact.foundedLabel': 'Founded',
      'contact.founded': '2010',
      'contact.companyLabel': 'Company',
      'contact.company': 'Foshan Shunde Ailang Electric Co., Ltd.',
      'contact.addressLabel': 'Address',
      'contact.address': 'No.13, Block 10-6, Fu’an Industrial Zone, Xin’an Village, Leliu Subdistrict, Shunde District, Foshan, Guangdong, China',
      'contact.hotlineLabel': 'Hotline',
      'contact.phoneLabel': 'Phone',
      'contact.faxLabel': 'Fax',
      'contact.emailLabel': 'Email',
      'form.name': 'Name',
      'form.company': 'Company',
      'form.phone': 'Phone',
      'form.demand': 'Requirement',
      'form.placeholder': 'Example: Kitchen window fan ODM sample, first order 3,000 units',
      'form.submit': 'Submit Inquiry',
      'form.success': 'Submitted. We will contact you within 24 hours.',
      'form.mailto': 'An inquiry email has been prepared. Please click send in your email client.',
      'form.mailtoCopied': 'An inquiry email has been prepared and the inquiry content has been copied. Please click send in your email client.',
      'form.sending': 'Submitting, please wait...',
      'form.failed': 'Online submission is temporarily unavailable. An email fallback has been prepared.',
      'floating.phone': 'Call',
      'floating.submit': 'Inquiry',
      'footer.company': 'Foshan Shunde Ailang Electric Co., Ltd.',
      'footer.desc': 'Ventilation fan OEM/ODM custom R&D and lean manufacturing partner | ISO 9001 factory | 1M+ annual capacity'
    }
  };

  var regionText = {
    zh: {
      '全国': '为全国品牌客户提供换气扇 OEM/ODM 定制制造服务',
      '珠三角': '为珠三角品牌客户提供佛山顺德换气扇 OEM/ODM 定制制造服务',
      '长三角': '为长三角品牌客户提供换气扇贴牌制造与定制研发服务',
      '京津冀': '为京津冀品牌客户提供电工电气与换气扇 ODM 解决方案',
      '华南': '为华南品牌客户提供换气扇 OEM/ODM 与批量生产服务',
      '华东': '为华东品牌客户提供高性价比换气扇 ODM 定制服务'
    },
    en: {
      '全国': 'OEM/ODM ventilation fan manufacturing service for brand customers across China',
      '珠三角': 'Foshan-based OEM/ODM ventilation fan manufacturing for Pearl River Delta buyers',
      '长三角': 'Ventilation fan private-label manufacturing and custom development for Yangtze River Delta buyers',
      '京津冀': 'Electrical appliance and ventilation fan ODM solutions for Beijing-Tianjin-Hebei buyers',
      '华南': 'Ventilation fan OEM/ODM and batch production service for South China buyers',
      '华东': 'Cost-effective ventilation fan ODM customization service for East China buyers'
    }
  };

  var regionDescriptions = {
    zh: {
      '全国': '佛山市顺德区艾朗电器有限公司位于广东佛山顺德，专注换气扇、电工电气产品 OEM/ODM 贴牌制造、定制研发与精益生产，覆盖浴霸、管道式换气扇、工业换气扇等系列。',
      '珠三角': '艾朗电器为佛山、广州、深圳、东莞、中山等珠三角客户提供换气扇 OEM/ODM 贴牌制造、打样、量产、包装和品牌定制服务。',
      '长三角': '艾朗电器面向上海、苏州、杭州、宁波、南京等长三角品牌客户提供换气扇 ODM 定制研发、成本优化和批量生产服务。',
      '京津冀': '艾朗电器面向北京、天津、河北等京津冀工程与渠道客户提供换气扇、电工电气产品 OEM/ODM 制造方案。',
      '华南': '艾朗电器依托佛山顺德制造基地，为华南客户提供浴霸、管道式换气扇、工业换气扇等产品打样与量产服务。',
      '华东': '艾朗电器为华东品牌与渠道客户提供换气扇 ODM 定制、供应链协同、精益制造与稳定交付服务。'
    },
    en: {
      '全国': 'Ailang Electric is a Foshan, China based OEM/ODM manufacturer specializing in ventilation fans and electrical appliances, supporting private-label production, custom R&D, sampling and mass production.',
      '珠三角': 'Ailang Electric provides Pearl River Delta buyers with ventilation fan OEM/ODM manufacturing, sampling, mass production, packaging and brand customization.',
      '长三角': 'Ailang Electric serves Yangtze River Delta brand customers with ventilation fan ODM development, cost optimization and batch production.',
      '京津冀': 'Ailang Electric provides Beijing-Tianjin-Hebei engineering and channel buyers with ventilation fan and electrical appliance OEM/ODM manufacturing plans.',
      '华南': 'Based in Shunde, Foshan, Ailang Electric supports South China buyers with bath heater, duct fan and industrial exhaust fan sampling and mass production.',
      '华东': 'Ailang Electric supports East China buyers with ventilation fan ODM customization, supply-chain coordination, lean manufacturing and stable delivery.'
    }
  };

  var regionLabels = {
    zh: {
      '全国': '全国',
      '珠三角': '珠三角',
      '长三角': '长三角',
      '京津冀': '京津冀',
      '华南': '华南',
      '华东': '华东'
    },
    en: {
      '全国': 'China',
      '珠三角': 'Pearl River Delta',
      '长三角': 'Yangtze River Delta',
      '京津冀': 'Beijing-Tianjin-Hebei',
      '华南': 'South China',
      '华东': 'East China'
    }
  };

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage restrictions in privacy-focused browsers.
    }
  }

  function updateMetaDescription(region) {
    var meta = document.querySelector('meta[name="description"]');
    if (meta && regionDescriptions[currentLang][region]) {
      meta.setAttribute('content', regionDescriptions[currentLang][region]);
    }
  }

  function updateRegion(region, options) {
    var next = regionText[currentLang][region] ? region : '全国';
    var shouldPersistUrl = !options || options.persistUrl !== false;

    if (regionSelect) regionSelect.value = next;
    if (geoTitle) geoTitle.textContent = regionText[currentLang][next];
    if (regionField) regionField.value = next;

    document.title = getPageTitle(next);

    updateMetaDescription(next);
    safeStorageSet('ailang-region', next);

    if (shouldPersistUrl && window.URL && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set('region', next);
      url.searchParams.set('lang', currentLang);
      window.history.replaceState({}, '', url.toString());
    }
  }

  function getPageTitle(region) {
    if (currentLang === 'en') {
      var label = regionLabels.en[region] || 'China';
      return region === '全国'
        ? 'Ailang Electric | Ventilation Fan OEM/ODM Manufacturer in Foshan, China'
        : 'Ailang Electric | ' + label + ' Ventilation Fan OEM/ODM Manufacturing';
    }
    return region === '全国'
      ? '佛山市顺德区艾朗电器有限公司｜换气扇 OEM/ODM 定制研发与精益制造服务商'
      : '艾朗电器｜' + region + '换气扇 OEM/ODM 定制研发与精益制造服务商';
  }

  function applyLanguage(lang, options) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (i18n[currentLang][key]) el.innerHTML = i18n[currentLang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (i18n[currentLang][key]) el.setAttribute('placeholder', i18n[currentLang][key]);
    });

    if (regionSelect) {
      Array.prototype.forEach.call(regionSelect.options, function (option) {
        if (regionLabels[currentLang][option.value]) option.textContent = regionLabels[currentLang][option.value];
      });
    }

    if (langToggle) {
      langToggle.textContent = currentLang === 'en' ? '中文' : 'EN';
      langToggle.setAttribute('aria-label', currentLang === 'en' ? '切换到中文' : 'Switch to English');
    }

    safeStorageSet('ailang-lang', currentLang);
    var region = regionSelect ? regionSelect.value : '全国';
    updateRegion(region, options);
  }

  function i18nText(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || (i18n.zh && i18n.zh[key]) || key;
  }

  if (regionSelect && geoTitle) {
    var params = new URLSearchParams(window.location.search);
    var fromLang = params.get('lang');
    var fromUrl = params.get('region');
    var saved = safeStorageGet('ailang-region');
    var savedLang = safeStorageGet('ailang-lang');
    currentLang = fromLang === 'en' || fromLang === 'zh' ? fromLang : (savedLang === 'en' ? 'en' : 'zh');
    applyLanguage(currentLang, { persistUrl: Boolean(fromLang || fromUrl) });
    updateRegion(regionText[currentLang][fromUrl] ? fromUrl : saved, { persistUrl: Boolean(fromLang || fromUrl) });

    regionSelect.addEventListener('change', function (e) {
      updateRegion(e.target.value);
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'zh' : 'en');
    });
  }

  var navToggle = document.getElementById('navToggle');
  var mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var reveals = document.querySelectorAll('.section, .service-area, .quality-band, .service-area li, .product-card, .guide-grid article, .feature-grid article, .quality-grid article, .process li, .process li article, .case-grid article, .brand-list li, .faq-list details, .parts-strip > div');

  reveals.forEach(function (el) {
    el.classList.add('reveal');
  });

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var allowMotion = !motionQuery || !motionQuery.matches;
  var fanAssemblies = document.querySelectorAll('[data-fan-assembly]');
  var partModules = document.querySelectorAll('.part-module');
  var motionCards = document.querySelectorAll('.service-area li, .product-card, .guide-grid article, .feature-grid article, .quality-grid article, .case-grid article, .brand-list li, .process li article, .faq-list details');
  var scrollTicking = false;

  motionCards.forEach(function (card) {
    card.classList.add('motion-card');
  });

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function updatePartMotion() {
    scrollTicking = false;
    if (!allowMotion) return;

    var doc = document.documentElement;
    var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    var scrollRatio = window.scrollY / maxScroll;

    doc.style.setProperty('--spin', String(Math.round(scrollRatio * 1080)));
    doc.style.setProperty('--explode', String(0.18 + scrollRatio * 0.82));

    fanAssemblies.forEach(function (assembly) {
      var rect = assembly.getBoundingClientRect();
      var center = rect.top + rect.height / 2;
      var viewportCenter = window.innerHeight / 2;
      var distance = Math.abs(center - viewportCenter);
      var visibility = clamp(1 - distance / (window.innerHeight * 0.72), 0, 1);
      assembly.style.setProperty('--spin', String(Math.round((scrollRatio * 980) + visibility * 120)));
      assembly.style.setProperty('--explode', String(0.2 + visibility * 0.92));
    });

    partModules.forEach(function (module) {
      var rect = module.getBoundingClientRect();
      var progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
      module.style.setProperty('--module-progress', progress.toFixed(3));
    });

    motionCards.forEach(function (card) {
      var rect = card.getBoundingClientRect();
      var center = rect.top + rect.height / 2;
      var viewportCenter = window.innerHeight / 2;
      var distance = clamp((center - viewportCenter) / window.innerHeight, -1, 1);
      card.style.setProperty('--card-offset', (distance * -8).toFixed(2) + 'px');
      card.style.setProperty('--card-rotate', (distance * 0.35).toFixed(3) + 'deg');
    });
  }

  function requestPartMotion() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updatePartMotion);
  }

  if (allowMotion) {
    updatePartMotion();
    window.addEventListener('scroll', requestPartMotion, { passive: true });
    window.addEventListener('resize', requestPartMotion);
  }

  var form = document.getElementById('inquiryForm');
  var formSuccess = document.getElementById('formSuccess');

  if (form) {
    var submitButton = form.querySelector('button[type="submit"]');

    function showError(fieldId, msg) {
      var errEl = document.getElementById('error-' + fieldId.replace('field-', ''));
      var input = document.getElementById(fieldId);
      if (errEl) errEl.textContent = msg;
      if (input) input.classList.add('is-invalid');
    }

    function clearError(fieldId) {
      var errEl = document.getElementById('error-' + fieldId.replace('field-', ''));
      var input = document.getElementById(fieldId);
      if (errEl) errEl.textContent = '';
      if (input) input.classList.remove('is-invalid');
    }

    function validateForm() {
      var valid = true;
      var nameField = document.getElementById('field-name');
      var telField = document.getElementById('field-tel');

      clearError('field-name');
      clearError('field-tel');

      if (!nameField.value.trim()) {
        showError('field-name', currentLang === 'en' ? 'Please enter your name' : '请填写姓名');
        valid = false;
      }

      if (!telField.value.trim()) {
        showError('field-tel', currentLang === 'en' ? 'Please enter your phone number' : '请填写电话');
        valid = false;
      } else if (!/^[0-9+\-\s]{7,20}$/.test(telField.value.trim())) {
        showError('field-tel', currentLang === 'en' ? 'Please enter a valid phone number' : '请填写有效的电话号码');
        valid = false;
      }

      return valid;
    }

    function setFormStatus(key) {
      if (!formSuccess) return;
      formSuccess.textContent = i18nText(key);
      formSuccess.hidden = false;
      if (key !== 'form.sending') {
        setTimeout(function () { formSuccess.hidden = true; }, 7000);
      }
    }

    function setSubmitState(isSubmitting) {
      if (!submitButton) return;
      submitButton.disabled = isSubmitting;
      submitButton.textContent = isSubmitting ? i18nText('form.sending') : i18nText('form.submit');
    }

    function buildInquiry(formData) {
      return {
        name: formData.get('姓名') || '',
        company: formData.get('公司') || '',
        phone: formData.get('电话') || '',
        region: formData.get('区域') || '全国',
        requirement: formData.get('需求') || '',
        page: window.location.href,
        submittedAt: new Date().toISOString()
      };
    }

    function buildMailBody(inquiry) {
      return [
        '姓名: ' + inquiry.name,
        '公司: ' + inquiry.company,
        '电话: ' + inquiry.phone,
        '区域: ' + inquiry.region,
        '需求: ' + inquiry.requirement,
        '来源页面: ' + inquiry.page,
        '提交时间: ' + inquiry.submittedAt
      ].join('\n');
    }

    function openMailFallback(inquiry, statusKey) {
      var bodyText = buildMailBody(inquiry);
      var subject = encodeURIComponent('【网站询盘】' + inquiry.name + ' 提交合作需求');
      var mailtoBody = encodeURIComponent(bodyText);
      var mailtoLink = 'mailto:' + inquiryEmail + '?subject=' + subject + '&body=' + mailtoBody;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(bodyText)
          .then(function () { setFormStatus('form.mailtoCopied'); })
          .catch(function () { setFormStatus(statusKey || 'form.mailto'); });
      } else {
        setFormStatus(statusKey || 'form.mailto');
      }

      window.location.href = mailtoLink;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm()) return;

      var formData = new FormData(form);
      var inquiry = buildInquiry(formData);

      if (!formEndpoint) {
        openMailFallback(inquiry);
        return;
      }

      setSubmitState(true);
      setFormStatus('form.sending');

      fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry)
      }).then(function (response) {
        if (!response.ok) throw new Error('Form endpoint failed');
        form.reset();
        if (regionSelect && regionField) regionField.value = regionSelect.value;
        form.querySelectorAll('.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
        form.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
        setFormStatus('form.success');
      }).catch(function () {
        openMailFallback(inquiry, 'form.failed');
      }).finally(function () {
        setSubmitState(false);
      });
    });

    ['field-name', 'field-tel'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', function () { clearError(id); });
      }
    });
  }
})();
