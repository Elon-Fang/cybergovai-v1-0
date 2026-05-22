import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  { path: '/', label: '首页' },
  { path: '/capabilities', label: '产品能力' },
  { path: '/service-package', label: '服务包' },
  { path: '/scenarios', label: '演示场景' },
  { path: '/contact', label: '预约演示' },
];

const modules = [
  {
    id: 'blueprint',
    name: '智图・业务蓝图',
    phase: '地基工程',
    summary: '梳理组织战略、流程、职责、制度与数据资产，形成体系建设的统一底图。',
    output: '业务架构图、流程资产清单、制度关联图、体系建设路线图',
    value: '让管理体系建设从经验判断转为结构化规划，避免后续整改和运行脱节。',
    icon: '01',
  },
  {
    id: 'assessment',
    name: '智评・差距洞察',
    phase: '诊断环节',
    summary: '对照法规、标准、客户要求和内部制度，识别当前体系的缺口、冲突与薄弱点。',
    output: '差距诊断报告、成熟度评分、问题优先级矩阵、整改建议清单',
    value: '精准定位管理短板，把有限资源投向最影响合规、效率和经营风险的位置。',
    icon: '02',
  },
  {
    id: 'risk',
    name: '智控・全域风控',
    phase: '风险前置环节',
    summary: '围绕关键业务场景建立风险库、控制点和预警机制，提前识别隐患。',
    output: '风险地图、控制矩阵、预警规则、责任闭环台账',
    value: '把风险管理嵌入业务运行，减少事后补救和被动应对。',
    icon: '03',
  },
  {
    id: 'strategy',
    name: '智策・体系策划',
    phase: '设计环节',
    summary: '基于组织现状和目标要求，定制制度、流程、角色和运行机制。',
    output: '体系策划方案、制度框架、流程优化建议、实施里程碑',
    value: '让解决方案贴合组织真实运行方式，而不是停留在模板化文件。',
    icon: '04',
  },
  {
    id: 'operation',
    name: '智行・运行监控',
    phase: '执行环节',
    summary: '跟踪任务、证据、指标和责任落实情况，确保体系在日常工作中持续运行。',
    output: '运行看板、任务闭环记录、证据库、指标跟踪表',
    value: '把体系要求转化为可执行、可追踪、可复盘的日常动作。',
    icon: '05',
  },
  {
    id: 'optimization',
    name: '智优・闭环优化',
    phase: '改进环节',
    summary: '基于内审、管理评审、事件复盘和运行数据，持续优化体系有效性。',
    output: '改进机会清单、纠正预防措施、复盘报告、版本迭代记录',
    value: '形成发现问题、分析原因、落实改进、验证效果的持续提升机制。',
    icon: '06',
  },
  {
    id: 'talent',
    name: '智学・人才赋能',
    phase: '人才支撑环节',
    summary: '围绕岗位、流程和制度要求建立学习路径、考试测评和能力画像。',
    output: '岗位学习地图、培训计划、测评题库、能力达标报告',
    value: '确保体系有人懂、有人会用，并能在组织扩张中复制能力。',
    icon: '07',
  },
  {
    id: 'knowledge',
    name: '智库・知识中枢',
    phase: '知识沉淀环节',
    summary: '汇聚标准、制度、案例、审计证据和改进经验，形成可检索的管理知识库。',
    output: '知识分类体系、智能问答入口、案例库、体系资产库',
    value: '让管理经验从个人经验沉淀为组织资产，支撑长期复用和快速响应。',
    icon: '08',
  },
];

const serviceSteps = [
  { title: '现状建模', tag: '智图', text: '统一业务、流程、制度和职责底图，明确建设边界。' },
  { title: '差距诊断', tag: '智评', text: '对标法规标准与管理目标，输出优先级整改路径。' },
  { title: '风险前置', tag: '智控', text: '建立风险库、控制矩阵和预警规则，嵌入关键业务。' },
  { title: '体系设计', tag: '智策', text: '形成制度、流程、角色、指标和实施节奏的完整方案。' },
  { title: '运行落地', tag: '智行', text: '通过看板、任务和证据管理推动日常运行闭环。' },
  { title: '持续优化', tag: '智优', text: '基于运行数据、内审和复盘结果持续提升体系有效性。' },
];

const scenarioCards = [
  {
    title: '集团型企业多体系融合',
    pain: '质量、环境、安全、数据安全等体系并行运行，制度重复、责任分散、审计证据难追溯。',
    solution: '用 CyberGovAI 建立统一业务蓝图和体系知识中枢，把多套要求映射到同一流程和岗位。',
    result: '减少重复建设，提升跨部门协同效率，让管理层看到体系运行的真实状态。',
  },
  {
    title: '监管与客户审核准备',
    pain: '审核前靠人工突击收集材料，风险点、整改项和证据分散在多个文件夹。',
    solution: '通过差距洞察、运行监控和证据库提前准备审核材料，持续跟踪问题闭环。',
    result: '审核准备从临时响应转为常态化管理，降低遗漏和反复整改的风险。',
  },
  {
    title: '新业务快速导入管理体系',
    pain: '新产品、新区域或新团队扩张时，制度和流程落地速度跟不上业务节奏。',
    solution: '复用已有体系资产和知识库，为新场景快速生成流程、控制点和培训路径。',
    result: '缩短体系复制周期，让新业务在扩张初期就具备可控、可审计的运行基础。',
  },
];

function useRoute() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath) => {
    if (nextPath === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { path, navigate };
}

function App() {
  const { path, navigate } = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  const page = useMemo(() => {
    if (path === '/capabilities') return <CapabilitiesPage navigate={navigate} />;
    if (path === '/service-package') return <ServicePackagePage navigate={navigate} />;
    if (path === '/scenarios') return <ScenariosPage navigate={navigate} />;
    if (path === '/contact') return <ContactPage />;
    return <HomePage navigate={navigate} />;
  }, [path]);

  return (
    <div className="site-shell">
      <Header
        activePath={path}
        navigate={navigate}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <main>{page}</main>
      <Footer navigate={navigate} />
    </div>
  );
}

function Header({ activePath, navigate, menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => navigate('/')} aria-label="返回首页">
        <span className="brand-mark">赛擘</span>
        <span>
          <strong>CyberGovAI</strong>
          <small>智能治理系统 V1.0</small>
        </span>
      </button>
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="打开导航菜单"
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="主导航">
        {navItems.map((item) => (
          <button
            key={item.path}
            className={activePath === item.path ? 'active' : ''}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frameId;
    let tick = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width;
      const h = rect.height;

      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#071832');
      gradient.addColorStop(0.45, '#103957');
      gradient.addColorStop(1, '#0f6b76');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(154, 212, 225, 0.14)';
      ctx.lineWidth = 1;
      const grid = 42;
      for (let x = -grid; x < w + grid; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x + (tick % grid) * 0.08, 0);
        ctx.lineTo(x - 80, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y + 60);
        ctx.stroke();
      }

      const nodes = [
        [0.15, 0.28], [0.34, 0.2], [0.54, 0.34], [0.75, 0.24],
        [0.2, 0.58], [0.43, 0.66], [0.64, 0.56], [0.83, 0.7],
      ];
      ctx.strokeStyle = 'rgba(102, 224, 236, 0.42)';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < nodes.length - 1; i += 1) {
        ctx.beginPath();
        ctx.moveTo(nodes[i][0] * w, nodes[i][1] * h);
        ctx.lineTo(nodes[i + 1][0] * w, nodes[i + 1][1] * h);
        ctx.stroke();
      }
      nodes.forEach(([nx, ny], index) => {
        const pulse = Math.sin(tick * 0.025 + index) * 3;
        ctx.beginPath();
        ctx.fillStyle = index % 2 ? '#d7f9ff' : '#58d8e8';
        ctx.arc(nx * w, ny * h, 5 + pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(215, 249, 255, 0.22)';
        ctx.arc(nx * w, ny * h, 18 + pulse * 2, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fillRect(w * 0.58, h * 0.16, w * 0.3, h * 0.12);
      ctx.fillRect(w * 0.62, h * 0.34, w * 0.23, h * 0.1);
      ctx.fillRect(w * 0.53, h * 0.52, w * 0.32, h * 0.13);

      tick += 1;
      frameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frameId);
  }, []);

  return <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />;
}

function HomePage({ navigate }) {
  return (
    <>
      <section className="hero">
        <HeroCanvas />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="eyebrow">管理体系全生命周期数字化建设与运维服务包</div>
          <h1>赛擘智治 CyberGovAI 智能治理系统 V1.0</h1>
          <p>
            面向政企与集团型组织，把管理体系建设、风险控制、运行监控、人才赋能和知识沉淀整合为一套可落地、可追踪、可持续优化的数字化治理方案。
          </p>
          <div className="hero-actions">
            <button className="primary" onClick={() => navigate('/contact')}>预约产品演示</button>
            <button className="secondary" onClick={() => navigate('/capabilities')}>查看八大模块</button>
          </div>
          <div className="hero-metrics" aria-label="产品亮点">
            <span><strong>8</strong> 大智能模块</span>
            <span><strong>6</strong> 阶段服务闭环</span>
            <span><strong>1</strong> 个知识中枢</span>
          </div>
        </div>
      </section>

      <section className="section intro-band">
        <div className="section-heading">
          <span>Why CyberGovAI</span>
          <h2>从体系文件建设，升级为管理能力运营</h2>
        </div>
        <div className="value-grid">
          <article>
            <strong>看清现状</strong>
            <p>打通流程、制度、岗位、证据和风险数据，形成可复用的治理底图。</p>
          </article>
          <article>
            <strong>管住风险</strong>
            <p>将风险识别、控制措施和预警规则前置到关键业务场景中。</p>
          </article>
          <article>
            <strong>推动落地</strong>
            <p>用任务、看板、证据和指标跟踪体系要求是否真正进入日常运行。</p>
          </article>
          <article>
            <strong>持续改进</strong>
            <p>沉淀审计、复盘和培训成果，让管理体系随着组织变化持续进化。</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span>Lifecycle Modules</span>
          <h2>八大模块覆盖体系建设与运维全周期</h2>
        </div>
        <div className="module-grid compact">
          {modules.map((module) => (
            <button
              className="module-card"
              key={module.id}
              onClick={() => {
                navigate('/capabilities');
                setTimeout(() => document.getElementById(module.id)?.scrollIntoView({ behavior: 'smooth' }), 40);
              }}
            >
              <span className="module-index">{module.icon}</span>
              <strong>{module.name}</strong>
              <small>{module.phase}</small>
              <p>{module.summary}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <div>
          <span>Ready for demo</span>
          <h2>把管理体系方案讲清楚，也把落地路径演示出来</h2>
        </div>
        <button className="primary light" onClick={() => navigate('/service-package')}>查看服务包路径</button>
      </section>
    </>
  );
}

function CapabilitiesPage({ navigate }) {
  return (
    <>
      <PageHero
        label="Product Capabilities"
        title="八大智能模块，覆盖从蓝图到知识沉淀的完整治理链路"
        text="CyberGovAI 将咨询方法论、管理体系标准和数字化工具组合在一起，帮助组织把体系建设变成长期可运营的管理能力。"
      />
      <section className="section">
        <div className="capability-list">
          {modules.map((module) => (
            <article className="capability-row" id={module.id} key={module.id}>
              <div className="capability-number">{module.icon}</div>
              <div>
                <span>{module.phase}</span>
                <h2>{module.name}</h2>
                <p>{module.summary}</p>
              </div>
              <div className="capability-detail">
                <strong>核心产出</strong>
                <p>{module.output}</p>
                <strong>业务价值</strong>
                <p>{module.value}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section split-band">
        <div>
          <span className="section-kicker">Integrated Governance</span>
          <h2>模块不是孤立工具，而是一条连续的管理链路</h2>
          <p>
            每个模块都向后续环节输出结构化资产：蓝图支撑诊断，诊断驱动策划，策划进入运行，运行数据反哺优化，最终沉淀为组织知识。
          </p>
        </div>
        <button className="primary" onClick={() => navigate('/service-package')}>查看服务流程</button>
      </section>
    </>
  );
}

function ServicePackagePage({ navigate }) {
  return (
    <>
      <PageHero
        label="Service Package"
        title="管理体系全生命周期数字化建设与运维服务包"
        text="以咨询诊断为入口，以数字化运行为载体，以持续优化和人才赋能为保障，帮助客户完成从建设到运营的转型。"
      />
      <section className="section">
        <div className="section-heading">
          <span>Delivery Roadmap</span>
          <h2>从诊断到运维的六阶段服务路径</h2>
        </div>
        <div className="timeline">
          {serviceSteps.map((step, index) => (
            <article key={step.title}>
              <div className="timeline-marker">{index + 1}</div>
              <span>{step.tag}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section service-grid-section">
        <div className="section-heading">
          <span>Consulting + Platform</span>
          <h2>服务包交付内容</h2>
        </div>
        <div className="service-grid">
          <article>
            <h3>咨询诊断工作坊</h3>
            <p>访谈关键角色，梳理业务链路，识别制度、流程、职责和证据管理中的关键问题。</p>
          </article>
          <article>
            <h3>体系方案设计</h3>
            <p>结合标准要求和组织目标，形成制度框架、流程优化、风险控制和实施路线图。</p>
          </article>
          <article>
            <h3>数字化运行配置</h3>
            <p>配置任务、指标、证据、风险、知识库和看板，让体系运行进入可追踪状态。</p>
          </article>
          <article>
            <h3>运维陪跑与复盘</h3>
            <p>围绕运行数据、审核结果和管理评审，持续优化体系机制并沉淀组织经验。</p>
          </article>
        </div>
      </section>
      <section className="section cta-band">
        <div>
          <span>Scenario Based</span>
          <h2>看看 CyberGovAI 如何进入真实业务场景</h2>
        </div>
        <button className="primary light" onClick={() => navigate('/scenarios')}>浏览演示场景</button>
      </section>
    </>
  );
}

function ScenariosPage({ navigate }) {
  return (
    <>
      <PageHero
        label="Demo Scenarios"
        title="用业务场景展示体系建设如何真正落地"
        text="以下场景适合在产品演示中讲清客户痛点、CyberGovAI 介入方式和可被管理层感知的改进结果。"
      />
      <section className="section">
        <div className="scenario-grid">
          {scenarioCards.map((card) => (
            <article className="scenario-card" key={card.title}>
              <h2>{card.title}</h2>
              <div>
                <span>典型痛点</span>
                <p>{card.pain}</p>
              </div>
              <div>
                <span>系统介入</span>
                <p>{card.solution}</p>
              </div>
              <div>
                <span>预期价值</span>
                <p>{card.result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section demo-flow">
        <div className="section-heading">
          <span>Demo Narrative</span>
          <h2>建议演示叙事</h2>
        </div>
        <ol>
          <li>先展示业务蓝图，让客户看到系统如何理解组织和流程。</li>
          <li>切入差距洞察和风险地图，说明问题从哪里来、优先级如何确定。</li>
          <li>展示体系策划、运行监控和证据闭环，证明方案不是停在文档层面。</li>
          <li>最后进入人才赋能和知识中枢，强调长期运维和能力复制。</li>
        </ol>
        <button className="primary" onClick={() => navigate('/contact')}>预约完整演示</button>
      </section>
    </>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        label="Book a Demo"
        title="预约 CyberGovAI 产品演示"
        text="填写演示需求后，页面会展示前端确认状态。当前版本不连接后端，也不会发送真实表单。"
      />
      <section className="section contact-layout">
        <div className="contact-copy">
          <span className="section-kicker">What you will see</span>
          <h2>一次演示讲清三个问题</h2>
          <ul>
            <li>如何把管理体系从文件建设转为数字化运行。</li>
            <li>八大模块如何串联诊断、策划、运行、优化和知识沉淀。</li>
            <li>企业如何通过服务包降低体系落地和长期运维成本。</li>
          </ul>
        </div>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <label>
            姓名
            <input required name="name" placeholder="请输入姓名" />
          </label>
          <label>
            公司
            <input required name="company" placeholder="请输入公司名称" />
          </label>
          <label>
            职务
            <input name="role" placeholder="请输入职务" />
          </label>
          <label>
            联系方式
            <input required name="contact" placeholder="手机或邮箱" />
          </label>
          <label>
            关注模块
            <select name="module" defaultValue="">
              <option value="" disabled>请选择关注模块</option>
              {modules.map((module) => (
                <option value={module.name} key={module.id}>{module.name}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            需求描述
            <textarea name="message" rows="5" placeholder="请简要描述当前体系建设或数字化治理需求" />
          </label>
          <button className="primary" type="submit">提交演示需求</button>
          {submitted && (
            <p className="form-success" role="status">
              已记录演示需求。当前为静态演示站，未向服务器发送数据。
            </p>
          )}
        </form>
      </section>
    </>
  );
}

function PageHero({ label, title, text }) {
  return (
    <section className="page-hero">
      <div>
        <span>{label}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div>
        <strong>赛擘智治 CyberGovAI</strong>
        <p>管理体系全生命周期数字化建设与运维服务包</p>
      </div>
      <div className="footer-links">
        {navItems.map((item) => (
          <button key={item.path} onClick={() => navigate(item.path)}>{item.label}</button>
        ))}
      </div>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
