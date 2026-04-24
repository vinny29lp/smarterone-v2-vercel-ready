const franchisees = [
  { name: 'Unidade Campinas', owner: 'Mariana Alves', score: 1840, vacancies: 18, contracts: 9, crm: 92, badge: '1º' },
  { name: 'Unidade Recife', owner: 'Carlos Mendes', score: 1610, vacancies: 15, contracts: 7, crm: 88, badge: '2º' },
  { name: 'Unidade Toledo', owner: 'Tamires Sena', score: 1475, vacancies: 13, contracts: 6, crm: 81, badge: '3º' }
];

const alerts = [
  '4 contratos aguardando assinatura digital',
  '7 empresas sem follow-up há mais de 10 dias',
  '3 franqueados não acessam o sistema há mais de 5 dias',
  '12 avaliações semestrais pendentes no painel da empresa'
];

const candidates = [
  { name: 'Ana Beatriz', role: 'Auxiliar Administrativo', match: '94%', disc: 'Comunicadora' },
  { name: 'Lucas Martins', role: 'Marketing Digital', match: '89%', disc: 'Executor' },
  { name: 'Julia Santos', role: 'Recursos Humanos', match: '86%', disc: 'Planejadora' }
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">S</div>
          <div>
            <strong>Smarter One</strong>
            <span>Franchise Platform V2</span>
          </div>
        </div>
        <nav>
          <a className="active">Dashboard</a>
          <a>Franqueados</a>
          <a>Gamificação</a>
          <a>Empresas</a>
          <a>Estudantes</a>
          <a>Vagas</a>
          <a>Processos Seletivos</a>
          <a>Financeiro</a>
          <a>CRM</a>
          <a>Relatórios</a>
        </nav>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Painel Franqueadora</p>
            <h1>Central de Performance da Rede</h1>
          </div>
          <button>Enviar cobrança Pix</button>
        </header>

        <section className="hero">
          <div>
            <p className="eyebrow">Visão da Semana</p>
            <h2>Transforme franqueados em operadores de alta performance.</h2>
            <p>
              Ranking, contratos, CRM, vagas, cobranças Pix, matching candidato-vaga e alertas de ação em uma experiência SaaS moderna.
            </p>
          </div>
          <div className="score-card">
            <span>Pontuação geral da rede</span>
            <strong>18.420</strong>
            <p>+21% vs semana anterior</p>
          </div>
        </section>

        <section className="metrics">
          <article><span>Receita prevista</span><strong>R$ 42.800</strong><p>mensalidade + contratos</p></article>
          <article><span>Vagas abertas</span><strong>126</strong><p>+32 nesta semana</p></article>
          <article><span>Contratos gerados</span><strong>48</strong><p>14 aguardando assinatura</p></article>
          <article><span>Uso do CRM</span><strong>78%</strong><p>média da rede</p></article>
        </section>

        <div className="grid two">
          <section className="panel">
            <div className="panel-head"><h3>Top 3 Franqueados</h3><span>Ranking semanal</span></div>
            <div className="ranking">
              {franchisees.map((item) => (
                <div className="rank" key={item.name}>
                  <div className="medal">{item.badge}</div>
                  <div className="grow"><strong>{item.name}</strong><span>{item.owner}</span></div>
                  <div className="numbers"><strong>{item.score}</strong><span>{item.vacancies} vagas • {item.contracts} contratos</span></div>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head"><h3>Alertas de ação</h3><span>Para equipe da franqueadora</span></div>
            <div className="alerts">
              {alerts.map((alert) => <div className="alert" key={alert}>{alert}<button>Resolver</button></div>)}
            </div>
          </section>
        </div>

        <div className="grid three">
          <section className="panel finance">
            <div className="panel-head"><h3>Cobrança de Franqueados</h3><span>Pix + e-mail</span></div>
            <p>Selecione o franqueado, confirme valor e vencimento, e envie e-mail com QR Code Pix e Pix copia e cola.</p>
            <button>Gerar cobrança</button>
          </section>

          <section className="panel">
            <div className="panel-head"><h3>Matching Inteligente</h3><span>Candidato x vaga</span></div>
            {candidates.map((candidate) => (
              <div className="candidate" key={candidate.name}>
                <div><strong>{candidate.name}</strong><span>{candidate.role} • DISC: {candidate.disc}</span></div>
                <b>{candidate.match}</b>
              </div>
            ))}
          </section>

          <section className="panel student">
            <div className="panel-head"><h3>Portal do Estudante</h3><span>Captação rápida</span></div>
            <p>Cadastro mobile, currículo automático, teste DISC e aplicação em vagas com poucos cliques.</p>
            <div className="progress"><span style={{width: '76%'}} /></div>
            <small>76% dos cadastros completos</small>
          </section>
        </div>
      </section>
    </main>
  );
}
