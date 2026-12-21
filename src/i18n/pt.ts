/**
 * Portuguese (Brazil). Keys are the English source text exactly as it appears in the code.
 * "{n} …" keys translate counted labels such as "15 open roles".
 * Text without an entry falls back to English.
 */
import { ptLife } from './ptLife'
import { ptPlaces } from './ptPlaces'

const core: Record<string, string> = {
  // Global / header / menus
  'Careers at Bluehost': 'Carreiras na Bluehost',
  "Imagine where you'll go.": 'Imagine aonde você vai chegar.',
  'Build it here.': 'Construa aqui.',
  'Life at Bluehost': 'Vida na Bluehost',
  'Life at bluehost': 'Vida na Bluehost',
  'Our team': 'Nossos times',
  'Around the World': 'Ao redor do mundo',
  'View open roles': 'Ver vagas abertas',
  Overview: 'Visão geral',
  'Open menu': 'Abrir menu',
  'Close menu': 'Fechar menu',
  Language: 'Idioma',
  'Purpose, mission & values': 'Propósito, missão e valores',
  Benefits: 'Benefícios',
  'Affinity groups': 'Grupos de afinidade',
  'Affinity Groups': 'Grupos de afinidade',
  'Our promise to you': 'Nossa promessa para você',
  'Awards & recognition': 'Prêmios e reconhecimentos',

  // Teams
  'Customer Service': 'Atendimento ao Cliente',
  Engineering: 'Engenharia',
  Executive: 'Executivo',
  Facilities: 'Facilities',
  Finance: 'Finanças',
  Fulfillment: 'Fulfillment',
  'Human Resources': 'Recursos Humanos',
  Legal: 'Jurídico',
  Marketing: 'Marketing',
  Product: 'Produto',
  Sales: 'Vendas',
  'Technology and Engineering': 'Tecnologia e Engenharia',
  'Technology & Engineering': 'Tecnologia e Engenharia',
  'Tech & Engineering': 'Tecnologia e Engenharia',
  'View Tech & Engineering roles': 'Ver vagas de Tecnologia e Engenharia',
  'The human voice behind trust': 'A voz humana por trás da confiança',
  'Setting a clear direction, together': 'Definindo uma direção clara, juntos',
  'Where great work has a place to happen': 'Onde o grande trabalho tem lugar para acontecer',
  'The discipline behind sustainable growth': 'A disciplina por trás do crescimento sustentável',
  'Where a promise becomes proof': 'Onde a promessa vira prova',
  'Shaping the culture, programs, and experiences that make Bluehost a great place to grow.':
    'Moldando a cultura, os programas e as experiências que fazem da Bluehost um ótimo lugar para crescer.',
  'Legal that moves at the speed of business': 'Um jurídico que acompanha a velocidade do negócio',
  'The voice that gets small businesses to believe': 'A voz que faz os pequenos negócios acreditarem',
  'Shaping product vision and roadmaps to deliver real value to millions of small businesses around the world.':
    'Moldando a visão e os roadmaps de produto para entregar valor real a milhões de pequenos negócios no mundo todo.',
  'Powering the people behind the websites': 'Impulsionando as pessoas por trás dos sites',
  'The engine behind every business built online': 'O motor por trás de cada negócio construído online',

  // Countries
  'United States': 'Estados Unidos',
  Argentina: 'Argentina',
  Brazil: 'Brasil',
  Canada: 'Canadá',
  India: 'Índia',
  Netherlands: 'Holanda',
  Philippines: 'Filipinas',
  'United Kingdom': 'Reino Unido',
  Italy: 'Itália',
  Spain: 'Espanha',
  'Spain (Tenerife)': 'Espanha (Tenerife)',
  'Our countries': 'Nossos países',

  // Home hero + search
  'Find your next role': 'Encontre sua próxima vaga',
  'A place where people can': 'Um lugar onde as pessoas podem',
  'Search by role team or keyword...': 'Busque por vaga, time ou palavra-chave...',
  'Search by role, team or keyword': 'Busque por vaga, time ou palavra-chave',
  'Search Roles': 'Buscar vagas',
  Location: 'Localização',
  Team: 'Time',
  'Work type': 'Modalidade',
  Remote: 'Remoto',
  Hybrid: 'Híbrido',
  'On-site': 'Presencial',

  // Why Bluehost
  'Why Bluehost': 'Por que a Bluehost',
  'A place built by people who believe in': 'Um lugar construído por pessoas que acreditam no',
  'what they do': 'que fazem',
  'For more than 20 years, our brands have helped small businesses succeed online. Today, Bluehost Group brings together Bluehost, HostGator, Yoast, and YITH. Each brand offers its own products and services, and together they help business builders build anything, host anything, and run their business, with real people ready to help whenever they need us. That work starts with our own people. When you join us, you join a team that puts customers first, trusts you with real challenges, and celebrates what we achieve together.':
    'Há mais de 20 anos, nossas marcas ajudam pequenos negócios a terem sucesso online. Hoje, o Bluehost Group reúne Bluehost, HostGator, Yoast e YITH. Cada marca oferece seus próprios produtos e serviços e, juntas, ajudam empreendedores a construir qualquer coisa, hospedar qualquer coisa e administrar seus negócios, com pessoas reais prontas para ajudar sempre que precisarem. Esse trabalho começa com o nosso próprio time. Ao se juntar a nós, você entra em um time que coloca o cliente em primeiro lugar, confia a você desafios reais e celebra o que conquistamos juntos.',
  'Learn more': 'Saiba mais',
  'Build anything.': 'Construa tudo.',
  'Host anything.': 'Hospede tudo.',
  Run: 'Administre',
  'your business.': 'seu negócio.',
  'You belong here from day one': 'Você pertence aqui desde o primeiro dia',
  'Across countries, cultures, and time zones, we are real people who show up for each other. Your voice is heard, your perspective matters, and your story becomes part of ours.':
    'Entre países, culturas e fusos horários, somos pessoas reais que estão presentes umas para as outras. Sua voz é ouvida, sua perspectiva importa e sua história passa a fazer parte da nossa.',
  'Build what helps businesses think big': 'Construa o que ajuda os negócios a pensar grande',
  'Your work reaches the florist launching her first website, the creator shipping a new app with AI, the online store growing with WooCommerce, and the small business climbing in search results. We test the limits of AI and pair it with real human expertise, so every business gets a real chance to compete.':
    'Seu trabalho chega à florista lançando seu primeiro site, ao criador publicando um novo app com IA, à loja online crescendo com WooCommerce e ao pequeno negócio subindo nos resultados de busca. Testamos os limites da IA e a combinamos com expertise humana real, para que todo negócio tenha uma chance real de competir.',
  'Grow in more than one direction': 'Cresça em mais de uma direção',
  'Many of our people have grown from their first role into new teams and leadership positions. We invest in learning, mentorship, and internal mobility, so your ambition is always matched by opportunity.':
    'Muitas das nossas pessoas cresceram da primeira função para novos times e posições de liderança. Investimos em aprendizado, mentoria e mobilidade interna, para que sua ambição sempre encontre oportunidade.',
  'Shine for what you bring': 'Brilhe pelo que você traz',
  'Great ideas can come from anyone on the team. We give you the ownership to experiment and the support to embrace innovation, and we invite you to be the brand, sharing the work you are proud of with the world.':
    'Grandes ideias podem vir de qualquer pessoa do time. Damos a você autonomia para experimentar e apoio para abraçar a inovação, e convidamos você a ser a marca, compartilhando com o mundo o trabalho de que se orgulha.',

  // By the numbers
  'By the Numbers': 'Em números',
  'Real people': 'Pessoas reais',
  'creating real impact around the world': 'gerando impacto real no mundo todo',
  'The numbers behind a team that earns trust every day, from our customers and from each other.':
    'Os números por trás de um time que conquista confiança todos os dias, dos nossos clientes e uns dos outros.',
  '1 in': '1 em cada',
  'Of our people': 'Das nossas pessoas',
  'have been with us for five years or more': 'estão conosco há cinco anos ou mais',
  Employees: 'Colaboradores',
  'working across 16 countries': 'trabalhando em 16 países',
  Customers: 'Clientes',
  'who trust our brands worldwide': 'que confiam nas nossas marcas no mundo todo',
  Years: 'Anos',
  'helping businesses succeed online': 'ajudando negócios a terem sucesso online',

  // Teams carousel
  'our teams': 'nossos times',
  'Our teams': 'Nossos times',
  'Find the team': 'Encontre o time',
  'where you belong': 'onde você pertence',
  'Eleven teams across our brands share one purpose: helping every small business succeed online. Explore what each team does and where your skills can make a difference.':
    'Onze times em todas as nossas marcas compartilham um propósito: ajudar cada pequeno negócio a ter sucesso online. Descubra o que cada time faz e onde suas habilidades podem fazer a diferença.',
  'Discover the team': 'Conheça o time',
  Show: 'Mostrar',
  'Previous team': 'Time anterior',
  'Next team': 'Próximo time',
  Teams: 'Times',
  '{n} open roles': '{n} vagas abertas',
  '{n} open role': '{n} vaga aberta',
  '— open roles': '— vagas abertas',

  // Globe
  'One team, connected across the globe': 'Um só time, conectado ao redor do mundo',
  'From Cebu to Florianópolis and from Mumbai to Jacksonville, our people bring different cultures, languages, and ideas to one shared purpose.':
    'De Cebu a Florianópolis e de Mumbai a Jacksonville, nossas pessoas trazem culturas, idiomas e ideias diferentes para um propósito em comum.',
  'Click a country · drag to rotate': 'Clique em um país · arraste para girar',
  'Interactive globe showing Bluehost locations': 'Globo interativo com as localidades da Bluehost',
  employees: 'colaboradores',
  '{n} employees': '{n} colaboradores',
  'open roles': 'vagas abertas',
  'Benefits:': 'Benefícios:',
  'Resume rotation': 'Retomar rotação',
  'Previous country': 'País anterior',
  'Next country': 'Próximo país',

  // Life banner
  'A culture you can feel every day': 'Uma cultura que você sente todos os dias',
  'Discover the purpose and values that guide us, the benefits that support you where you live, the 33 affinity groups that bring people together, and the recognition our teams have earned along the way.':
    'Descubra o propósito e os valores que nos guiam, os benefícios que apoiam você onde você vive, os 33 grupos de afinidade que aproximam as pessoas e os reconhecimentos que nossos times conquistaram pelo caminho.',
  'Bluehost team members at a conference booth': 'Integrantes do time Bluehost em um estande de conferência',
  'Purpose, mission, and values': 'Propósito, missão e valores',

  // Testimonials
  'Our People': 'Nossas pessoas',
  'Stories from the people': 'Histórias das pessoas',
  'who make Bluehost': 'que fazem a Bluehost',
  'Hear from colleagues around the world about what it means to belong, build, grow, and shine here.':
    'Ouça colegas do mundo todo sobre o que significa pertencer, construir, crescer e brilhar aqui.',
  'Stories from our people': 'Histórias das nossas pessoas',
  'Previous story': 'História anterior',
  'Next story': 'Próxima história',
  'System Administrator · Argentina': 'Administrador de Sistemas · Argentina',
  'Director, Customer Advocacy · United States': 'Diretor, Customer Advocacy · Estados Unidos',
  'Product Marketing Specialist · Canada': 'Especialista em Marketing de Produto · Canadá',
  'Content Marketing · India': 'Marketing de Conteúdo · Índia',
  'Product Support Specialist · Philippines': 'Especialista em Suporte de Produto · Filipinas',
  'My journey here started 14 years ago. What I love most is how the company has evolved so many times. It feels like starting a new job every few years, but with the same great people by your side. Roles may change, but the sense of community stays the same.':
    'Minha jornada aqui começou há 14 anos. O que eu mais amo é como a empresa evoluiu tantas vezes. É como começar um novo trabalho a cada poucos anos, mas com as mesmas pessoas incríveis ao seu lado. As funções podem mudar, mas o senso de comunidade continua o mesmo.',
  'I joined Bluehost in 2016 and have seen firsthand how deeply the company lives its customer-first culture. What has kept me here is the people and the purpose. If you are looking for a place where you feel valued and proud of the difference your work makes, you will find it here.':
    'Entrei na Bluehost em 2016 e vi de perto o quanto a empresa vive sua cultura de colocar o cliente em primeiro lugar. O que me mantém aqui são as pessoas e o propósito. Se você procura um lugar onde se sinta valorizado e orgulhoso da diferença que seu trabalho faz, vai encontrá-lo aqui.',
  "I joined as a Sales Agent, and less than a year later I was part of the Bluehost marketing team. Growth here isn't just possible, it's encouraged. This is a place where your ambition is matched by opportunity.":
    'Entrei como Agente de Vendas e, menos de um ano depois, já fazia parte do time de marketing da Bluehost. Crescer aqui não é só possível, é incentivado. Este é um lugar onde sua ambição encontra oportunidade.',
  'My favorite part of my job is the people. I get to work with teams not just in India, but across the globe. Working with people from different cultural backgrounds brings fresh perspectives and little learning moments every day.':
    'A melhor parte do meu trabalho são as pessoas. Trabalho com times não só na Índia, mas no mundo todo. Conviver com pessoas de diferentes culturas traz novas perspectivas e pequenos aprendizados todos os dias.',
  'What keeps me going is knowing that every effort we make, every customer we help, and every solution we find contributes to something bigger than ourselves. We are here to grow, support each other, and make a difference.':
    'O que me motiva é saber que cada esforço que fazemos, cada cliente que ajudamos e cada solução que encontramos contribui para algo maior do que nós. Estamos aqui para crescer, apoiar uns aos outros e fazer a diferença.',

  // Join CTA
  'join us': 'junte-se a nós',
  'Your next chapter': 'Seu próximo capítulo',
  'starts here': 'começa aqui',
  "Bring your curiosity and your courage. We'll bring the team, the tools, and the support to help you grow and shine.":
    'Traga sua curiosidade e sua coragem. Nós trazemos o time, as ferramentas e o apoio para você crescer e brilhar.',
  'View All open roles': 'Ver todas as vagas',
  'Meet Our Teams': 'Conheça nossos times',
  'join our socials': 'siga nossas redes',

  // Chat
  'Chat with Blu': 'Converse com a Blu',
  Online: 'Online',
  'Close chat': 'Fechar chat',
  'Open chat': 'Abrir chat',
  'Blu is typing…': 'A Blu está digitando…',
  'Type your question': 'Digite sua pergunta',
  Send: 'Enviar',
  'Find open roles': 'Encontrar vagas',
  'Benefits in my country': 'Benefícios no meu país',
  'How to apply': 'Como se candidatar',
  'Meet our teams': 'Conheça nossos times',
  "Hi, I'm Blu. I can help you find open roles, learn about our teams, or answer questions about life at Bluehost. What would you like to explore? 😊":
    'Oi, eu sou a Blu. Posso ajudar você a encontrar vagas, conhecer nossos times ou responder dúvidas sobre a vida na Bluehost. O que você gostaria de explorar? 😊',
  'Great! You can browse every open role on our job search page — filter by team, country, and work type to narrow it down.':
    'Ótimo! Você pode ver todas as vagas na nossa página de busca — filtre por time, país e modelo de trabalho para refinar.',
  'Benefits vary by country. Pick a country on our Around the World page to see what’s offered there.':
    'Os benefícios variam por país. Escolha um país na página Ao redor do mundo para ver o que é oferecido.',
  'Thanks for your message! A recruiter-reviewed answer is coming soon. In the meantime, try one of the quick links above.':
    'Obrigada pela mensagem! Uma resposta revisada por recrutadores chegará em breve. Enquanto isso, experimente um dos atalhos acima.',

  // Jobs page
  'Build your future with us': 'Construa seu futuro com a gente',
  'Where people': 'Onde as pessoas',
  'as one team': 'como um só time',
  'Filter jobs': 'Filtrar vagas',
  'Search by skill': 'Buscar por habilidade',
  'e.g. developer': 'ex.: desenvolvedor',
  'City or ZIP code': 'Cidade ou CEP',
  'Use my location': 'Usar minha localização',
  Country: 'País',
  'All countries': 'Todos os países',
  'Radius in miles': 'Raio em milhas',
  'All teams': 'Todos os times',
  'All work types': 'Todas as modalidades',
  Search: 'Buscar',
  'Clear Filters': 'Limpar filtros',
  'Searching…': 'Buscando…',
  'We couldn’t load jobs right now. Please try again later.': 'Não foi possível carregar as vagas agora. Tente novamente mais tarde.',
  'No roles match your search': 'Nenhuma vaga corresponde à sua busca',
  'Try removing a filter or searching for a broader skill.': 'Tente remover um filtro ou buscar por uma habilidade mais ampla.',
  'Recently viewed jobs': 'Vagas vistas recentemente',
  'Get job alerts for this search by email': 'Receba alertas de vagas desta busca por e-mail',
  'Create alert': 'Criar alerta',
  'Email address': 'Endereço de e-mail',
  'Saving…': 'Salvando…',
  Subscribe: 'Inscrever-se',
  'Something went wrong. Please try again.': 'Algo deu errado. Tente novamente.',
  'You’re subscribed! We’ll email new matching roles.': 'Inscrição feita! Enviaremos por e-mail as novas vagas compatíveis.',
  'Build your future': 'Construa seu futuro',
  'with us': 'com a gente',
  "Come build what's next": 'Venha construir o que vem a seguir',
  'View Open Roles': 'Ver vagas abertas',
  'Browse open roles across all our teams and regions. Your next opportunity is waiting.':
    'Explore vagas em todos os nossos times e regiões. Sua próxima oportunidade está esperando.',
  Apply: 'Candidatar-se',
  Pagination: 'Paginação',
  Prev: 'Anterior',
  Next: 'Próxima',
  "Your browser can't share your location here. Type a city instead.": 'Seu navegador não pode compartilhar sua localização aqui. Digite uma cidade.',
  'Finding your location…': 'Buscando sua localização…',
  "We couldn't match your location to an office. Type a city instead.": 'Não encontramos um escritório perto de você. Digite uma cidade.',
  'Showing roles in': 'Mostrando vagas em',
  'nearest office': 'escritório mais próximo',
  about: 'a cerca de',
  'Location access is blocked. Allow it in your browser settings, or type a city instead.':
    'O acesso à localização está bloqueado. Permita nas configurações do navegador ou digite uma cidade.',
  "We couldn't get your location right now. Try again, or type a city instead.": 'Não foi possível obter sua localização agora. Tente novamente ou digite uma cidade.',
}

/** Every translation: interface labels plus page copy (ptLife.ts, ptPlaces.ts). */
export const pt: Record<string, string> = { ...ptLife, ...ptPlaces, ...core }
