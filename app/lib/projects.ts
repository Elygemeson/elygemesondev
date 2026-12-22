import type { FlowArtName } from '../components/FlowArt';

export type Shot = { src: string; alt: string; caption: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  sector: string;
  headline: string;
  summary: string;
  role: string;
  stack: string[];
  link?: string;
  /** Explica por que não há link, quando o sistema é restrito. */
  access?: string;
  stats: { value: string; label: string }[];
  problem: string[];
  /** Caminho da informação, mostrado na animação da página do projeto. */
  flow: { title: string; stops: { art: FlowArtName; title: string; text: string }[] };
  solution: { title: string; text: string }[];
  outcome: string;
  cover: Shot;
  shots: Shot[];
  seoTitle: string;
  seoDescription: string;
};

const shot = (path: string, width: number, height: number, caption: string, alt: string): Shot => ({
  src: `/projetos/${path}.webp`,
  width,
  height,
  caption,
  alt,
});

export const projects: Project[] = [
  {
    slug: 'cronoar',
    name: 'Cronoar',
    sector: 'Cronometragem esportiva',
    headline: 'Mais de 10 mil inscrições pagas em corridas de rua',
    summary:
      'Site e sistema de uma empresa de cronometragem que cresce na Paraíba e no Rio Grande do Norte. O atleta se inscreve, paga e consulta o resultado no mesmo lugar em que a equipe administra a prova.',
    role: 'Análise de requisitos, experiência do usuário e interface, em parceria com um desenvolvedor back-end',
    stack: ['Site', 'Sistema de gestão', 'Pagamentos'],
    link: 'https://cronoar.com.br',
    stats: [
      { value: '+10.000', label: 'inscrições pagas' },
      { value: '+50', label: 'provas atendidas' },
      { value: '2', label: 'estados: Paraíba e Rio Grande do Norte' },
    ],
    problem: [
      'Uma corrida de rua junta, em poucas semanas, centenas de inscrições, pagamentos, categorias e atletas esperando o resultado. Quando a inscrição é confusa, o atleta desiste. Quando a gestão é confusa, a equipe perde tempo.',
      'A Cronoar precisava de um sistema fácil para quem corre e prático para quem organiza.',
    ],
    flow: {
      title: 'Da inscrição ao resultado, sem trocar de sistema',
      stops: [
        { art: 'signup', title: 'Inscrição', text: 'O atleta escolhe a prova e se inscreve pelo site.' },
        { art: 'payment', title: 'Pagamento', text: 'Ele paga no mesmo lugar, e a situação aparece para a equipe.' },
        { art: 'panel', title: 'Gestão', text: 'A organização acompanha inscritos, cupons e categorias no painel.' },
        { art: 'results', title: 'Resultado', text: 'Depois da prova, o atleta busca a classificação por nome ou número.' },
      ],
    },
    solution: [
      {
        title: 'Requisitos antes das telas',
        text: 'Mapeei o caminho completo, da abertura das inscrições à publicação dos resultados, antes de desenhar a interface.',
      },
      {
        title: 'Inscrição sem atrito',
        text: 'Cada prova tem a própria página, com data, local, valor, premiação e botão de inscrição em destaque.',
      },
      {
        title: 'Gestão da prova em um painel',
        text: 'A equipe acompanha inscritos, pagamentos, cupons, categorias e resultados, e exporta a lista quando precisa.',
      },
      {
        title: 'Resultados fáceis de consultar',
        text: 'O atleta busca por nome ou número e filtra por faixa etária, sexo e cidade.',
      },
    ],
    outcome:
      'A plataforma já passou de 10 mil inscrições pagas em mais de 50 provas, e a parceria continua evoluindo o sistema.',
    cover: shot('cronoar/inscricoes', 1920, 1053, 'Provas com inscrições abertas', 'Página de inscrições da Cronoar com seis corridas de rua'),
    shots: [
      shot('cronoar/corrida', 1920, 1086, 'Página de uma prova', 'Página da 10ª Corrida Natalina com valor, data e botão de inscrição'),
      shot('cronoar/inscritos', 1920, 1107, 'Gestão de inscritos, com dados pessoais ocultos', 'Painel com totais de inscritos por sexo e situação do pagamento'),
      shot('cronoar/resultados', 1920, 959, 'Resultados por faixa etária, com nomes ocultos', 'Classificação de uma corrida com filtros por faixa etária e sexo'),
      shot('cronoar/inicio', 1920, 907, 'Página inicial do site', 'Página inicial da Cronoar, cronometragem esportiva'),
    ],
    seoTitle: 'Cronoar: site e sistema de inscrições para corridas',
    seoDescription:
      'Como o site e o sistema da Cronoar passaram de 10 mil inscrições pagas em mais de 50 corridas de rua na Paraíba e no Rio Grande do Norte.',
  },
  {
    slug: 'cronoar-sensor',
    name: 'Cronoar Sensor',
    sector: 'Automação e hardware',
    headline: 'Do chip do atleta ao resultado no site com um botão',
    summary:
      'Programa para computador, feito em C#, que conversa com os leitores RFID durante a corrida e envia a classificação para o site da Cronoar.',
    role: 'Desenvolvimento do sistema e da tela de resultados no site',
    stack: ['C#', 'RFID', 'Leitores Impinj', 'Integração com banco de dados'],
    access: 'Sistema local, instalado nos computadores da equipe de prova. Não tem link público.',
    stats: [
      { value: '1', label: 'botão para enviar os resultados ao site' },
      { value: 'Centenas', label: 'de chips lidos nas corridas da Cronoar' },
      { value: 'Centenas', label: 'de atletas inscritos e vinculados aos seus chips' },
    ],
    problem: [
      'Na linha de chegada não existe segunda chance: o atleta passa e o tempo precisa ser registrado naquele instante.',
      'Depois da prova, todos querem o resultado. Levar os tempos do leitor para o site não podia depender de uma sequência de tarefas manuais.',
    ],
    flow: {
      title: 'O caminho do tempo, da chegada ao site',
      stops: [
        { art: 'chip', title: 'Chip no atleta', text: 'Cada inscrito é ligado ao seu próprio chip RFID antes da prova.' },
        { art: 'antenna', title: 'Antena', text: 'O atleta passa, e o leitor capta o chip naquele instante.' },
        { art: 'laptop', title: 'Computador', text: 'O Cronoar Sensor recebe as leituras e organiza a prova em uma tela.' },
        { art: 'results', title: 'Site', text: 'Com um botão, a classificação vai para a página que os atletas consultam.' },
      ],
    },
    solution: [
      {
        title: 'Atleta vinculado ao chip',
        text: 'O programa busca os inscritos no banco de dados da Cronoar e associa cada pessoa ao seu chip RFID.',
      },
      {
        title: 'Conexão direta com o leitor',
        text: 'Ele se conecta a equipamentos como os da Impinj e recebe as leituras das antenas durante a corrida.',
      },
      {
        title: 'Controle da prova em uma tela',
        text: 'Largada por categoria, situação dos leitores, chips lidos e atletas aguardando aparecem no mesmo painel.',
      },
      {
        title: 'Publicação imediata',
        text: 'Ao encerrar a corrida, um botão envia os resultados para a página que os atletas consultam.',
      },
    ],
    outcome:
      'Inscrição, cronometragem e resultado passaram a funcionar como um só processo, do cadastro do atleta à publicação do tempo.',
    cover: shot('cronoar-sensor/corrida', 1363, 767, 'Controle da prova e dos leitores', 'Tela do Cronoar Sensor com leitores, estatísticas e largada por categoria'),
    shots: [
      shot('cronoar-sensor/leituras', 1357, 767, 'Leituras durante a prova, com nomes ocultos', 'Lista de passagens registradas pelos chips dos atletas'),
      shot('cronoar-sensor/resultados', 1356, 767, 'Conferência antes de publicar, com nomes ocultos', 'Tela de resultado prévio com filtros por faixa etária, sexo e categoria'),
    ],
    seoTitle: 'Cronoar Sensor: cronometragem RFID em C#',
    seoDescription:
      'Sistema em C# que conecta leitores RFID Impinj, registra a passagem dos atletas e publica os resultados da corrida no site com um botão.',
  },
  {
    slug: 'pac-cisternas',
    name: 'PAC Cisternas',
    sector: 'Governo do Estado da Paraíba',
    headline: 'Mais de 2 mil análises de cisternas em um só sistema',
    summary:
      'Sistema da Secretaria de Estado do Desenvolvimento Humano para analisar cisternas construídas na Paraíba por meio de contratos com o MDS.',
    role: 'Levantamento de requisitos com a equipe do Programa Cisternas da Paraíba e desenvolvimento do sistema',
    stack: ['Sistema web', 'Aplicativo de campo', 'Correio eletrônico', 'Dashboards'],
    access: 'Uso exclusivo da Secretaria de Estado do Desenvolvimento Humano. Não tem link público.',
    stats: [
      { value: '2.354', label: 'inspeções registradas até dezembro de 2026' },
      { value: '52', label: 'municípios com inspeções' },
      { value: '6', label: 'tipos de cisterna e de captação de água' },
    ],
    problem: [
      'Cada cisterna construída precisa ser conferida. Se algo está fora do padrão, a entidade construtora tem de ser avisada e corrigir.',
      'São milhares de obras espalhadas pelo estado, com convênios, entidades e municípios diferentes. Sem um lugar único, fica difícil saber o que foi aprovado e o que falta corrigir.',
      'Por isso o sistema nasceu de conversas com a própria equipe do Programa Cisternas, que definiu comigo o que ele precisava fazer.',
    ],
    flow: {
      title: 'Da análise da cisterna ao acompanhamento da obra',
      stops: [
        { art: 'review', title: 'Análise', text: 'A equipe analisa a cisterna no sistema e vê o que está fora do padrão.' },
        { art: 'phone', title: 'Campo', text: 'No local, a equipe registra a conferência pelo celular e envia para a base.' },
        { art: 'mail', title: 'Aviso', text: 'A entidade construtora recebe o pedido de correção por e-mail, pelo próprio sistema.' },
        { art: 'dashboard', title: 'Acompanhamento', text: 'Aprovações, municípios e evolução por mês aparecem no dashboard.' },
      ],
    },
    solution: [
      {
        title: 'Análises organizadas',
        text: 'Cada cisterna tem sua análise, com filtros por convênio, entidade, município, data e situação.',
      },
      {
        title: 'Correio eletrônico do Estado integrado',
        text: 'A equipe avisa a entidade construtora sobre as correções e acompanha a resposta sem sair do sistema.',
      },
      {
        title: 'Dashboards e exportação',
        text: 'Aprovação, municípios e evolução por mês aparecem em gráficos, e os dados podem ser exportados.',
      },
      {
        title: 'Aplicativo para o trabalho de campo',
        text: 'As análises também são registradas pelo celular e enviadas para a base do programa.',
      },
    ],
    outcome:
      'A equipe analisa, comunica e acompanha as correções no mesmo lugar, o que mudou a forma de trabalhar da secretaria.',
    cover: shot('pac-cisternas/dashboard', 1920, 982, 'Dashboard das inspeções', 'Dashboard do PAC Cisternas com 2.354 inspeções e gráficos por município'),
    shots: [
      shot('pac-cisternas/analises', 1920, 981, 'Lista de análises, com beneficiários ocultos', 'Tabela de análises de cisternas com situação de aprovação'),
      shot('pac-cisternas/correio', 1920, 987, 'Correio eletrônico dentro do sistema, com remetentes ocultos', 'Caixa de e-mails integrada ao sistema de cisternas'),
      shot('pac-cisternas/app', 672, 1456, 'Aplicativo de campo', 'Aplicativo do Programa Cisternas com análises pendentes e enviadas'),
    ],
    seoTitle: 'PAC Cisternas: sistema para o Governo da Paraíba',
    seoDescription:
      'Sistema com dashboards, aplicativo de campo e correio eletrônico integrado para analisar mais de 2 mil cisternas na Paraíba.',
  },
  {
    slug: 'rma',
    name: 'RMA',
    sector: 'Assistência social',
    headline: 'O relatório mensal dos CREAS, do preenchimento à gestão',
    summary:
      'Ferramenta para os CREAS regionais e municipais da Paraíba registrarem os atendimentos do mês e para o Estado acompanhar os dados.',
    role: 'Tech lead: defini o trabalho de back-end e front-end, conectei as partes, testei e validei',
    stack: ['Liderança técnica', 'Sistema web', 'Perfis de acesso', 'Dashboards'],
    access: 'Uso exclusivo dos CREAS da Paraíba. O endereço não é divulgado.',
    stats: [
      { value: '385', label: 'campos organizados no relatório mostrado nas telas' },
      { value: '3', label: 'blocos de preenchimento' },
      { value: '1', label: 'painel para acompanhar as unidades' },
    ],
    problem: [
      'Todo mês, os CREAS precisam informar quantas pessoas atenderam, qual é o perfil delas e como foi o atendimento. São dados que o Estado usa para cumprir as políticas públicas.',
      'O relatório é extenso e vem de muitas unidades. Quem preenche precisa de clareza, e quem acompanha precisa saber o que já chegou.',
    ],
    flow: {
      title: 'Do atendimento no CREAS aos dados do Estado',
      stops: [
        { art: 'form', title: 'Preenchimento', text: 'O CREAS informa os atendimentos do mês em blocos guiados.' },
        { art: 'progress', title: 'Painel', text: 'A gestão vê quem enviou, quem começou e quem está pendente.' },
        { art: 'chat', title: 'Ajuste', text: 'A secretaria aponta a pergunta exata, e a unidade responde ali mesmo.' },
        { art: 'charts', title: 'Dados consolidados', text: 'Os relatórios viram gráficos e indicadores para o Estado.' },
      ],
    },
    solution: [
      {
        title: 'Formulário guiado',
        text: 'O relatório é dividido em blocos, com orientações nas perguntas, totais automáticos e indicação do que falta.',
      },
      {
        title: 'Painel de acompanhamento',
        text: 'A gestão vê quais municípios enviaram, quais começaram e quais ainda estão pendentes.',
      },
      {
        title: 'Conversa dentro do relatório',
        text: 'A secretaria pede um ajuste apontando a pergunta exata, e a unidade responde ali mesmo.',
      },
      {
        title: 'Acesso conforme o perfil',
        text: 'Cada pessoa vê o que cabe à sua função, de quem preenche a quem analisa os dados do estado.',
      },
    ],
    outcome:
      'O Estado passa a contar com relatórios, gráficos e dados consolidados dos atendimentos em uma ferramenta própria.',
    cover: shot('rma/painel', 1920, 983, 'Painel de acompanhamento', 'Painel do RMA com a situação dos relatórios por município'),
    shots: [
      shot('rma/formulario', 1920, 980, 'Formulário do relatório mensal', 'Formulário do RMA dividido em blocos, com progresso de preenchimento'),
      shot('rma/mensagens', 1920, 975, 'Conversa entre a secretaria e o CREAS', 'Janela de mensagens ligada a uma pergunta do relatório'),
      shot('rma/inicio', 1920, 979, 'Tela inicial', 'Tela de boas-vindas do RMA'),
    ],
    seoTitle: 'RMA: relatório mensal para os CREAS da Paraíba',
    seoDescription:
      'Atuação como tech lead no RMA, sistema em que os CREAS da Paraíba registram atendimentos e o Estado acompanha relatórios e indicadores.',
  },
  {
    slug: 'sga-agro',
    name: 'SGA',
    sector: 'Agronegócio',
    headline: 'Perdas na colheita medidas e comparadas, safra a safra',
    summary:
      'Sistema de gerenciamento agrícola por assinatura, já em uso por uma grande usina, para controlar perdas e apontamentos de máquinas.',
    role: 'Desenvolvimento do produto, em parceria com um engenheiro agrônomo',
    stack: ['SaaS', 'Next.js', 'Dashboards', 'Relatórios em PDF'],
    link: 'https://www.sgaagro.com.br/',
    stats: [
      { value: '9.328', label: 'registros de perdas na colheita em apenas uma usina' },
      { value: '5', label: 'tipos de perda analisados na colheita manual' },
      { value: '3', label: 'módulos: colheita manual, mecanizada e plantio' },
    ],
    problem: [
      'Cana que fica no campo é dinheiro que não chega à usina. Para reduzir a perda é preciso saber onde ela acontece: em qual frente, com qual máquina, em qual turno.',
      'Com boletins em papel, essa resposta demora a chegar e é difícil de comparar.',
      'O SGA foi criado em parceria com um engenheiro agrônomo, para unir o conhecimento do campo à tecnologia.',
    ],
    flow: {
      title: 'Da cana no campo à decisão na usina',
      stops: [
        { art: 'cane', title: 'Campo', text: 'A perda é registrada por turma, fazenda, talhão, frente e colhedora.' },
        { art: 'gauge', title: 'Medição', text: 'O sistema calcula as médias e separa a perda por tipo.' },
        { art: 'compare', title: 'Comparação', text: 'Cada colhedora é comparada com o próprio desempenho no ano anterior.' },
        { art: 'share', title: 'Relatório', text: 'O PDF segue pelo WhatsApp para quem decide.' },
      ],
    },
    solution: [
      {
        title: 'Perdas na colheita manual e mecanizada',
        text: 'O registro é feito por turma, fazenda, talhão, frente e colhedora, com análise por tipo de perda.',
      },
      {
        title: 'Qualidade do plantio',
        text: 'Gemas viáveis, sementes por hectare e profundidade do sulco entram na mesma base.',
      },
      {
        title: 'Comparativo entre anos',
        text: 'A gestão compara o desempenho de cada colhedora com o ano anterior e vê onde agir primeiro.',
      },
      {
        title: 'Relatórios que circulam',
        text: 'Os relatórios saem em PDF e podem ser enviados pelo WhatsApp para quem decide.',
      },
    ],
    outcome:
      'A usina acompanha suas perdas com indicadores e gráficos no dia a dia e decide com base no que foi medido no campo.',
    cover: shot('sga-agro/dashboard', 1920, 978, 'Dashboard de perdas na colheita manual', 'Dashboard do SGA com média de perdas e qualidade'),
    shots: [
      shot('sga-agro/comparativo', 1920, 980, 'Comparativo anual por colhedora', 'Gráficos comparando perdas por colhedora entre dois anos'),
      shot('sga-agro/consulta', 1920, 981, 'Consulta de perdas mecanizadas', 'Consulta de relatórios de perdas por data e equipamento'),
      shot('sga-agro/inicio', 1920, 978, 'Site do produto', 'Página inicial do SGA, controle das operações agrícolas do plantio à colheita'),
    ],
    seoTitle: 'SGA: sistema agrícola para controle de perdas',
    seoDescription:
      'SaaS agrícola usado por uma grande usina para medir perdas na colheita de cana, comparar safras e acompanhar máquinas com dashboards.',
  },
  {
    slug: 'contimiza',
    name: 'Contimiza',
    sector: 'Contabilidade',
    headline: 'Do extrato bancário ao arquivo contábil em cinco passos',
    summary:
      'Sistema por assinatura que ajuda escritórios de contabilidade a importar extratos, classificar lançamentos e fechar a conciliação.',
    role: 'Desenvolvimento do produto, em parceria com um desenvolvedor front-end e um especialista em contabilidade',
    stack: ['SaaS', 'Importação OFX e PDF', 'Regras automáticas'],
    link: 'https://www.contimiza.com.br/',
    stats: [
      { value: '3', label: 'formatos de extrato: OFX, PDF e planilha' },
      { value: '4', label: 'sistemas contábeis na exportação' },
      { value: '5', label: 'passos entre o cadastro e o arquivo final' },
    ],
    problem: [
      'Conciliar extratos é um trabalho repetitivo: conferir linha por linha, classificar e digitar de novo no sistema contábil.',
      'Multiplicado por todos os clientes do escritório, esse processo toma o tempo que o contador deveria dedicar a quem ele atende.',
    ],
    flow: {
      title: 'Os cinco passos, do cadastro ao arquivo final',
      stops: [
        { art: 'company', title: 'Empresa', text: 'O escritório cadastra a empresa e o plano de contas.' },
        { art: 'link', title: 'Vínculo', text: 'A conta bancária é ligada ao código contábil.' },
        { art: 'statement', title: 'Extrato', text: 'O arquivo em OFX, PDF ou planilha entra com validação automática.' },
        { art: 'sort', title: 'Classificação', text: 'Regras automáticas separam débitos e créditos.' },
        { art: 'export', title: 'Exportação', text: 'O arquivo sai pronto para o sistema contábil.' },
      ],
    },
    solution: [
      {
        title: 'Importação do extrato',
        text: 'O escritório envia o arquivo em OFX, PDF ou planilha, e o sistema faz a validação automática.',
      },
      {
        title: 'Classificação com regras',
        text: 'Débitos e créditos são classificados por regras automáticas, ligados ao plano de contas de cada empresa.',
      },
      {
        title: 'Visão de todas as empresas',
        text: 'Um painel mostra quanto da conciliação de cada cliente está pronto, mês a mês.',
      },
      {
        title: 'Exportação para o sistema contábil',
        text: 'O arquivo final é exportado para Domínio, Fortes, Alterdata e Questor.',
      },
    ],
    outcome:
      'O escritório concentra a conciliação de todos os clientes em um fluxo único e sabe, a qualquer momento, o que falta fechar.',
    cover: shot('contimiza/empresas', 1920, 980, 'Conciliação por empresa, com dados ocultos', 'Painel do Contimiza com o percentual conciliado por empresa'),
    shots: [
      shot('contimiza/plano-de-contas', 1920, 979, 'Plano de contas importado', 'Plano de contas com 641 contas importadas'),
      shot('contimiza/inicio', 1920, 983, 'Apresentação do produto', 'Página inicial do Contimiza com os cinco passos da conciliação'),
    ],
    seoTitle: 'Contimiza: sistema de conciliação contábil',
    seoDescription:
      'SaaS para escritórios de contabilidade que importa extratos, classifica lançamentos e exporta para Domínio, Fortes, Alterdata e Questor.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
