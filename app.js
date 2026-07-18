/* ==========================================
   NexusToons JavaScript Logic
   ========================================== */

// --- Manhwa Mock Database ---
const manhwaDatabase = [
    {
        id: 1,
        title: "O Retorno do Rei Caçador de Rank-SSS",
        genre: "system",
        genreText: "Sistema / Portal",
        chapters: 124,
        views: "4.8M",
        rating: "4.9",
        status: "Ativo",
        scheduleDay: "seg",
        synopsis: "Após ser traído na masmorra mais profunda de rank Divino, o caçador mais forte da humanidade acorda 10 anos no passado. Munido com o conhecimento do futuro e um sistema exclusivo de evolução, sua vingança acaba de começar.",
        image: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/hero_banner_1784402366159.jpg"
    },
    {
        id: 2,
        title: "O Imperador da Lâmina de Fogo",
        genre: "action",
        genreText: "Ação / Murim",
        chapters: 86,
        views: "3.2M",
        rating: "4.8",
        status: "Ativo",
        scheduleDay: "seg",
        synopsis: "Nascido como o filho bastardo de uma família nobre de guerreiros, ele foi banido para as montanhas geladas. Lá, ele encontra a lendária Lâmina do Imperador do Fogo e começa seu caminho de volta para dominar o Murim.",
        image: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg"
    },
    {
        id: 3,
        title: "A Reencarnação da Imperatriz Sombria",
        genre: "romance",
        genreText: "Romance / Reencarnação",
        chapters: 48,
        views: "1.9M",
        rating: "4.9",
        status: "Ativo",
        scheduleDay: "qua",
        synopsis: "Traída por seu noivo e envenenada pela própria irmã, a Imperatriz morre com um ódio profundo. Ela desperta no corpo de uma jovem de uma família caída e promete usar magia proibida para destruir todos que a machucaram.",
        image: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg"
    },
    {
        id: 4,
        title: "Caçador de Masmorras Autônomo",
        genre: "system",
        genreText: "Sistema / Portal",
        chapters: 112,
        views: "2.7M",
        rating: "4.7",
        status: "Ativo",
        scheduleDay: "ter",
        synopsis: "Em um mundo dominado por portais e caçadores, nosso protagonista ganha a habilidade de criar clones autônomos para farmar masmorras em segundo plano enquanto ele dorme. Agora ele está enriquecendo sem levantar um dedo.",
        image: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg"
    },
    {
        id: 5,
        title: "O Mago Supremo da Academia Imperial",
        genre: "fantasy",
        genreText: "Fantasia / Magia",
        chapters: 93,
        views: "2.1M",
        rating: "4.6",
        status: "Concluído",
        scheduleDay: "qui",
        synopsis: "Reencarnado no corpo do pior aluno de magia da prestigiada Academia Imperial, ele descobre que possui afinidade mágica absoluta com todos os elementos clássicos. Ele ascenderá silenciosamente até se tornar o Mago Supremo.",
        image: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg"
    }
];

// --- Mockup Chapters Database with polished PT-BR translations ---
const manhwaChapters = {
    1: [ // O Retorno do Rei Caçador SSS
        {
            chapter: 1,
            title: "O Despertar do Retornado",
            pages: [
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/hero_banner_1784402366159.jpg", caption: "Prólogo: A traição cruel na masmorra mais profunda de Rank Divino." },
                { type: "panel", title: "O Fim e o Recomeço", text: "Após 10 anos lutando na pior masmorra da Terra, o caçador mais forte da humanidade é covardemente traído por seus aliados... Mas a morte não seria o seu fim.", bg: "linear-gradient(180deg, #12141c, #0a0b0e)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/hero_banner_1784402366159.jpg", caption: "A masmorra enche-se de ecos de traição enquanto ele lembra cada rosto." },
                { type: "dialogue", character: "Rei Caçador", text: "Se eu tiver outra chance... Eu vou esmagar cada um de vocês, seus traidores malditos!", side: "left" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/hunter_time_travel_1784403445099.jpg", caption: "O Despertar: Kang Jin-Woo acorda confuso em seu antigo quarto de adolescente." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/hero_banner_1784402366159.jpg", caption: "Jin-Woo revive a traição e jura vingança enquanto a fúria o domina." },
                { type: "dialogue", character: "Rei Caçador", text: "Eu jurei que retornaria mais forte e que ninguém escaparia da minha fúria!", side: "left" }
            ]
        },
        {
            chapter: 2,
            title: "O Sistema Evolutivo de Rank SSS",
            pages: [
                { type: "panel", title: "Interface do Usuário", text: "Inicializando o Sistema de Regressão... Carregando registros da alma... Sincronização completa.", bg: "linear-gradient(180deg, #0a0b0e, #1a0b2e)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "Aviso do Sistema: Atributos exclusivos de Rank SSS liberados na visão do caçador." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "O painel mostra os novos status Rank SSS exatamente quando Jin-Woo descobre seu poder." },
                { type: "dialogue", character: "Jin-Woo", text: "Habilidade Única de Rank SSS: Auto-Evolução Infinita! Na minha vida passada eu era apenas um Rank F inútil... Mas agora, eu consigo ver os status de tudo!", side: "left" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "Tela do Sistema: cada atributo e missão aparecem claramente para seu novo caminho." },
                { type: "dialogue", character: "Sistema de Evolução", text: "Missão Diária Iniciada: Complete 100 flexões e limpe a Masmorra Rank E local para desbloquear sua recompensa de atributos.", side: "center" }
            ]
        },
        {
            chapter: 3,
            title: "Limpeza de Masmorras Solo",
            pages: [
                { type: "panel", title: "Dungeon Rank E - Ruínas das Catacumbas", text: "O jovem caçador entra no portal sozinho à noite. Monstros Goblins de Elite aparecem nas sombras das ruínas do calabouço!", bg: "linear-gradient(180deg, #0a0b0e, #131b15)" },
                { type: "dialogue", character: "Goblin de Elite", text: "Kreeeeeeek! Um humano fraco e sozinho! É hora do banquete, rapaziada!", side: "right" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/hero_banner_1784402366159.jpg", caption: "A porta da dungeon se fecha e os monstros começam a cercá-lo na escuridão." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/hero_banner_1784402366159.jpg", caption: "Jin-Woo desembainha sua adaga de combate e conecta sua mana ao ataque." },
                { type: "dialogue", character: "Jin-Woo", text: "Vocês são apenas monstros de rank E. Não passam de pontos de experiência para o meu recomeço.", side: "left" }
            ]
        }
    ],
    2: [ // O Imperador da Lâmina de Fogo
        {
            chapter: 1,
            title: "O Garoto Banido e a Espada",
            pages: [
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "Vale Gélido: O exílio cruel do jovem bastardo." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "Os guardas o deixam para trás enquanto o frio congela seus sonhos de sobrevivência." },
                { type: "panel", title: "O Filho Bastardo", text: "Humilhado e exilado pela própria seita de nobres guerreiros, o jovem bastardo caminha à beira da morte em meio a uma nevasca implacável nas montanhas geladas.", bg: "linear-gradient(180deg, #0d0e12, #1b1313)" },
                { type: "dialogue", character: "Jovem Banido", text: "Eu não vou morrer nesse gelo... Eu juro que farei toda aquela seita queimar aos meus pés!", side: "left" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "A neve se mistura ao sangue e à determinação enquanto ele ergue a espada quebrada." }
            ]
        },
        {
            chapter: 2,
            title: "O Fogo do Imperador",
            pages: [
                { type: "panel", title: "A Caverna Subterrânea", text: "Ao cair em uma fenda congelada profunda, ele encontra uma caverna com o túmulo do antigo Deus do Fogo e sua Lâmina Sagrada flamejante.", bg: "linear-gradient(180deg, #1b1313, #2e0b0b)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "A Lâmina do Imperador do Fogo desperta ao toque de seu sangue e começa a arder." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "Runas flamejantes surgem na espada enquanto o pacto ancestral se sela com poder." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "O juramento ecoa na caverna enquanto ele assume o poder do fogo eterno." },
                { type: "dialogue", character: "Espírito da Lâmina", text: "Aceite as chamas eternas e consuma seus inimigos, ou seja reduzido a cinzas.", side: "center" },
                { type: "dialogue", character: "Jovem Banido", text: "Eu aceito o pacto! Dê-me o poder para queimar a Seita Sagrada da Espada!", side: "left" }
            ]
        },
        {
            chapter: 3,
            title: "Retorno Triunfal à Seita",
            pages: [
                { type: "panel", title: "Três Anos Depois", text: "O bastardo banido retorna ao pátio principal da seita real. Seus passos agora derretem a neve e sua lâmina brilha vermelha.", bg: "linear-gradient(180deg, #2e0b0b, #0d0e12)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "O olhar frio do Imperador da Lâmina de Fogo atravessa seus inimigos como aço quente." },
                { type: "dialogue", character: "Guerreiro da Seita", text: "Quem ousa invadir nosso pátio sagrado?! Espera... você é aquele bastardo inútil que nós banimos?!", side: "right" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "As chamas vermelhas consomem os últimos vestígios do passado humilhado." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_action_1784402376304.jpg", caption: "A vitória ardente ecoa como um trovão nos salões da seita." },
                { type: "dialogue", character: "Jovem do Fogo", text: "O Imperador da Lâmina de Fogo retornou para reivindicar o que é dele por direito. Curvem-se ou queimem até a morte.", side: "left" }
            ]
        }
    ],
    3: [ // A Reencarnação da Imperatriz Sombria
        {
            chapter: 1,
            title: "O Envenenamento e a Vingança",
            pages: [
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg", caption: "A Imperatriz Charlotte em seus momentos finais no palácio gótico." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg", caption: "Ela vê cada falsidade enquanto o veneno corre por seu corpo." },
                { type: "panel", title: "A Traição Real", text: "Traída por seu noivo, o Imperador, e envenenada pela própria meia-irmã, a Imperatriz Charlotte é executada sob falsas acusações de bruxaria.", bg: "linear-gradient(180deg, #130a1c, #0a0b0e)" },
                { type: "dialogue", character: "Charlotte", text: "Se eu puder voltar... eu farei cada um de vocês implorar pela guilhotina!", side: "left" }
            ]
        },
        {
            chapter: 2,
            title: "Acordando no Corpo da Jovem Nobre",
            pages: [
                { type: "panel", title: "O Despertar de Elena", text: "Charlotte abre os olhos no passado, encarnada no corpo da frágil Lady Elena, herdeira de um ducado falido.", bg: "linear-gradient(180deg, #0a0b0e, #1a122e)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg", caption: "Elena estuda magias proibidas nas sombras de sua biblioteca abandonada." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg", caption: "Um lampejo do passado cruza sua mente enquanto ela decide sua nova identidade." },
                { type: "dialogue", character: "Elena (Charlotte)", text: "Eu não sou mais Charlotte. Sou Elena agora. O teatro da minha vingança começa hoje.", side: "left" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg", caption: "O corpo de Elena treme ao sentir a presença do passado dentro de si." },
                { type: "dialogue", character: "Criada", text: "Lady Elena! O Grão-Duque Sombrio do Norte acaba de enviar um mensageiro com uma proposta de casamento político!", side: "right" }
            ]
        },
        {
            chapter: 3,
            title: "O Pacto com o Grão-Duque Sombrio",
            pages: [
                { type: "panel", title: "O Castelo de Gelo do Norte", text: "Elena viaja para o território do norte para selar seu acordo com o Grão-Duque, um homem temido por suas maldições de escuridão.", bg: "linear-gradient(180deg, #1a122e, #130a1c)" },
                { type: "dialogue", character: "Grão-Duque", text: "Elena, se você se casar comigo, terá o exército do norte ao seu dispor, mas também herdará as minhas maldições. Tem certeza disso?", side: "right" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg", caption: "Os olhos do duque brilham com uma promessa sombria enquanto o pacto é selado." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_romance_1784402388450.jpg", caption: "Elena segura a aliança como se fosse uma arma para sua vingança futura." },
                { type: "dialogue", character: "Elena", text: "Duque, eu já estive no próprio inferno. Suas maldições são apenas brinquedos para mim.", side: "left" }
            ]
        }
    ],
    4: [ // Caçador de Masmorras Autônomo
        {
            chapter: 1,
            title: "A Descoberta da Skill Passiva",
            pages: [
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "Min-Soo trabalhando de carregador em uma masmorra de alta tecnologia." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "A escuridão da masmorra revela sua nova habilidade oculta." },
                { type: "panel", title: "O Carregador Abandonado", text: "Kang Min-Soo carrega bolsas de caçadores ricos até que um soterramento na masmorra o força a despertar uma habilidade oculta.", bg: "linear-gradient(180deg, #0a0e14, #0b1a2e)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "O túnel desaba e revela a fenda onde sua habilidade oculta desperta." },
                { type: "dialogue", character: "Min-Soo", text: "Aqueles malditos caçadores fugiram e me deixaram para trás... Se eu sair vivo dessa masmorra, nunca mais vou baixar a cabeça para ninguém!", side: "left" }
            ]
        },
        {
            chapter: 2,
            title: "Invocando o Primeiro Clone de Farm",
            pages: [
                { type: "panel", title: "Painel do Sistema Ativado", text: "Habilidade Única: Administrador de Clones Autônomos. Crie avatares de mana para farmar portais de forma off-line.", bg: "linear-gradient(180deg, #0b1a2e, #102e1c)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "O clone surge dentro da dungeon enquanto Min-Soo observa o sistema ativar." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "O cronômetro do sistema mostra o tempo restante do avatar trabalhando automaticamente." },
                { type: "dialogue", character: "Min-Soo", text: "Espera... Isso quer dizer que meu clone pode farmar e upar por mim na dungeon enquanto eu fico de boa dormindo no hotel?! Isso é apelação pura!", side: "left" }
            ]
        },
        {
            chapter: 3,
            title: "Enriquecendo Dormindo",
            pages: [
                { type: "panel", title: "Resultados da Caça Automática", text: "Seu clone limpou a masmorra de goblins. XP coletada com sucesso. Recompensas: 30 pedras rústicas, 1 adaga mágica.", bg: "linear-gradient(180deg, #102e1c, #0a0e14)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "O inventário agora está cheio de itens valiosos enquanto o clone continua a farmar." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_system_1784402398887.jpg", caption: "O sistema mostra o XP ganho e anuncia o próximo nível desbloqueado." },
                { type: "dialogue", character: "Min-Soo", text: "Subi 9 níveis em uma única noite sem fazer o menor esforço! Esse sistema é uma trapaça maravilhosa!", side: "left" }
            ]
        }
    ],
    5: [ // O Mago Supremo da Academia Imperial
        {
            chapter: 1,
            title: "O Pior Aluno da Academia",
            pages: [
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "O jovem mago reencarnado folheando pergaminhos na biblioteca sagrada." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "O olhar dele se torna ardente ao descobrir segredos além da magia comum." },
                { type: "panel", title: "Sem Magia Comum", text: "Reencarnado no pior aluno da Academia de Magia Imperial, ridicularizado por ser incapaz de invocar mana elemental básica.", bg: "linear-gradient(180deg, #130a1c, #1a1a0b)" },
                { type: "dialogue", character: "Mago do Caos", text: "Eles medem o poder mágico com base nos elementos comuns... Mal sabem eles que eu domino o elemento primordial do Caos absoluto.", side: "left" }
            ]
        },
        {
            chapter: 2,
            title: "A Magia sem Conjuração",
            pages: [
                { type: "panel", title: "A Aula Prática", text: "O professor de magia pede que recitem fórmulas longas para acender fogo. O garoto simplesmente estala os dedos.", bg: "linear-gradient(180deg, #1a1a0b, #2b1f0e)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "A sala de aula explode em energia quando a magia irrompe." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "Os olhos dos alunos se arregalam enquanto o fogo surge do nada." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "O calor da labareda dança ao redor dos alunos atônitos." },
                { type: "dialogue", character: "Professor", text: "Magia sem conjuração?! Isso é feitiçaria de nível lendário! Como o pior aluno da academia conseguiu fazer isso?!", side: "right" },
                { type: "dialogue", character: "Mago do Caos", text: "Conjurar feitiços em voz alta é coisa de magos iniciantes que dependem de livros. A mana deve obedecer diretamente à minha mente.", side: "left" }
            ]
        },
        {
            chapter: 3,
            title: "Desafio na Biblioteca Proibida",
            pages: [
                { type: "panel", title: "A Seção Proibida", text: "À meia-noite, Elena, a melhor aluna da academia imperial, o segue de forma oculta até as salas lacradas.", bg: "linear-gradient(180deg, #2b1f0e, #130a1c)" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "O corredor silencioso treme enquanto elas avançam entre velhos selos." },
                { type: "dialogue", character: "Elena", text: "O que você pensa que está fazendo aqui? Esses selos imperiais disparam alarmes que chamam a guarda inteira se forem tocados!", side: "right" },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "O Mago do Caos quebra as amarras imperiais com um leve toque mágico." },
                { type: "image", src: "C:/Users/Vitor Teo/.gemini/antigravity-cli/brain/041504c4-4f06-452d-bfe9-57f00ad0d552/manhwa_fantasy_1784402409203.jpg", caption: "O selo imperial racha sob a pressão brutal da magia do Caos." },
                { type: "dialogue", character: "Mago do Caos", text: "Selos imperiais são como fechaduras de brinquedo para a minha mana do Caos. Fique quieta e observe, Elena.", side: "left" }
            ]
        }
    ]
};

// Keep track of user state
let userFavorites = new Set([1]); // default start with hero favorited
let currentActiveManhwaId = 1;
let currentActiveChapterNum = 1;

document.addEventListener("DOMContentLoaded", () => {
    // --- DOM Elements ---
    const mainHeader = document.getElementById("mainHeader");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const themeToggle = document.getElementById("themeToggle");
    
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");
    
    const heroBgImage = document.getElementById("heroBgImage");
    const heroTitle = document.querySelector(".hero-title");
    const heroDescription = document.querySelector(".hero-description");
    const heroChapters = document.querySelector(".hero-stats .stat-item:nth-child(1) .stat-value");
    const heroViews = document.querySelector(".hero-stats .stat-item:nth-child(2) .stat-value");
    const heroStatus = document.querySelector(".hero-stats .stat-item:nth-child(3) .stat-value");
    const heroBadgeGenre = document.querySelector(".hero-content .badge-outline");
    const heroRating = document.querySelector(".hero-content .rating");
    const btnReadHero = document.getElementById("btnReadHero");
    const btnFavoriteHero = document.getElementById("btnFavoriteHero");
    
    const trendingSlider = document.getElementById("trendingSlider");
    const btnPrevTrend = document.getElementById("btnPrevTrend");
    const btnNextTrend = document.getElementById("btnNextTrend");
    
    const genreTabs = document.getElementById("genreTabs");
    const genresGrid = document.getElementById("genresGrid");
    
    const scheduleDayTabs = document.getElementById("scheduleDayTabs");
    const scheduleGrid = document.getElementById("scheduleGrid");
    
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterEmail = document.getElementById("newsletterEmail");
    const newsletterSuccess = document.getElementById("newsletterSuccess");
    
    // Reader Modal Elements
    const readerModal = document.getElementById("readerModal");
    const btnModalClose = document.getElementById("btnModalClose");
    const btnPrevModalChapter = document.getElementById("btnPrevModalChapter");
    const btnNextModalChapter = document.getElementById("btnNextModalChapter");
    const modalTitle = document.getElementById("modalTitle");
    const modalSubtitle = document.getElementById("modalSubtitle");
    const readerChapterSelect = document.getElementById("readerChapterSelect");
    const readerPagesContainer = document.getElementById("readerPagesContainer");
    const readerPageIndicator = document.getElementById("readerPageIndicator");
    
    const btnRegister = document.getElementById("btnRegister");
    const authModal = document.getElementById("authModal");
    const btnAuthClose = document.getElementById("btnAuthClose");
    const tabLogin = document.getElementById("tabLogin");
    const tabRegister = document.getElementById("tabRegister");
    const authForm = document.getElementById("authForm");
    const registerOnlyFields = document.querySelectorAll(".register-only");
    const btnSubmitAuth = document.getElementById("btnSubmitAuth");

    // Initialize Pages
    renderGenreGrid("all");
    updateHeroFavoriteButtonState();

    // --- Header Scroll Effect ---
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add("scrolled");
        } else {
            mainHeader.classList.remove("scrolled");
        }
    });

    // --- Mobile Navigation Menu Toggle ---
    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close mobile nav when clicking a link
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            
            menuToggle.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // --- Theme Toggle ---
    themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        
        // Update Icon
        const icon = themeToggle.querySelector("i");
        if (newTheme === "light") {
            icon.className = "fas fa-sun";
        } else {
            icon.className = "fas fa-moon";
        }
    });

    // --- Search Autocomplete ---
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        searchResults.innerHTML = "";
        
        if (query === "") {
            searchResults.classList.remove("active");
            return;
        }
        
        const filtered = manhwaDatabase.filter(m => 
            m.title.toLowerCase().includes(query) || 
            m.genreText.toLowerCase().includes(query)
        );
        
        if (filtered.length === 0) {
            const noResults = document.createElement("div");
            noResults.className = "search-result-item";
            noResults.innerHTML = `<div class="search-result-details"><h4>Nenhum resultado encontrado</h4></div>`;
            searchResults.appendChild(noResults);
        } else {
            filtered.forEach(item => {
                const resultItem = document.createElement("div");
                resultItem.className = "search-result-item";
                resultItem.innerHTML = `
                    <img src="${item.image}" alt="${item.title}">
                    <div class="search-result-details">
                        <h4>${item.title}</h4>
                        <span>${item.genreText} • Rating ${item.rating}</span>
                    </div>
                `;
                resultItem.addEventListener("click", () => {
                    setHeroManhwa(item);
                    searchResults.classList.remove("active");
                    searchInput.value = "";
                });
                searchResults.appendChild(resultItem);
            });
        }
        searchResults.classList.add("active");
    });

    // Close search dropdown on click outside
    document.addEventListener("click", (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove("active");
        }
    });

    // --- Hero Set Manhwa Details Function ---
    function setHeroManhwa(manhwa) {
        // Add fade out animation
        document.querySelector(".hero-content").style.opacity = 0;
        heroBgImage.style.opacity = 0;
        
        setTimeout(() => {
            heroBgImage.src = manhwa.image;
            heroTitle.textContent = manhwa.title;
            heroDescription.textContent = manhwa.synopsis;
            heroChapters.textContent = manhwa.chapters;
            heroViews.textContent = manhwa.views;
            heroStatus.textContent = manhwa.status;
            heroBadgeGenre.textContent = manhwa.genreText;
            heroRating.innerHTML = `<i class="fas fa-star text-gold"></i> ${manhwa.rating}`;
            
            // Update active variables
            currentActiveManhwaId = manhwa.id;
            btnReadHero.setAttribute("data-manhwa-id", manhwa.id);
            btnFavoriteHero.setAttribute("data-manhwa-id", manhwa.id);
            
            updateHeroFavoriteButtonState(manhwa.id);

            // Fade back in
            document.querySelector(".hero-content").style.opacity = 1;
            heroBgImage.style.opacity = 1;
            document.querySelector(".hero-content").style.transition = "opacity 0.4s ease";
            heroBgImage.style.transition = "opacity 0.4s ease";
        }, 300);
    }

    // --- Hero Favorites Toggle ---
    btnFavoriteHero.addEventListener("click", () => {
        const id = parseInt(btnFavoriteHero.getAttribute("data-manhwa-id") || 1);
        
        if (userFavorites.has(id)) {
            userFavorites.delete(id);
        } else {
            userFavorites.add(id);
        }
        updateHeroFavoriteButtonState(id);
        
        // Find corresponding trending and grid buttons and update them as well
        document.querySelectorAll(`.btn-card-action[data-manhwa-id="${id}"]`).forEach(btn => {
            btn.classList.toggle("active");
            const icon = btn.querySelector("i");
            if (btn.classList.contains("active")) {
                icon.className = "fas fa-heart";
            } else {
                icon.className = "far fa-heart";
            }
        });
    });

    function updateHeroFavoriteButtonState(currentId = 1) {
        btnFavoriteHero.setAttribute("data-manhwa-id", currentId);
        if (userFavorites.has(currentId)) {
            btnFavoriteHero.classList.add("active");
            btnFavoriteHero.innerHTML = `<i class="fas fa-heart"></i> Na sua Lista`;
        } else {
            btnFavoriteHero.classList.remove("active");
            btnFavoriteHero.innerHTML = `<i class="far fa-heart"></i> Adicionar à Lista`;
        }
    }

    // --- Trending Cards Shift / Slide simulation ---
    let trendingShift = 0;
    btnNextTrend.addEventListener("click", () => {
        const maxShift = (trendingSlider.children.length - 3) * 200; // shift approx
        if (trendingShift > -maxShift) {
            trendingShift -= 280;
            trendingSlider.style.transform = `translateX(${trendingShift}px)`;
        }
    });

    btnPrevTrend.addEventListener("click", () => {
        if (trendingShift < 0) {
            trendingShift += 280;
            trendingSlider.style.transform = `translateX(${trendingShift}px)`;
        }
    });

    // --- Genre Dynamic Grid Render & Filter ---
    function renderGenreGrid(filter) {
        genresGrid.innerHTML = "";
        
        const itemsToRender = filter === "all" 
            ? manhwaDatabase 
            : manhwaDatabase.filter(m => m.genre === filter);
            
        itemsToRender.forEach(m => {
            const isFavorited = userFavorites.has(m.id);
            const card = document.createElement("div");
            card.className = "manhwa-card";
            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${m.image}" alt="${m.title}">
                    <div class="card-overlay">
                        <span class="card-rating"><i class="fas fa-star text-gold"></i> ${m.rating}</span>
                        <div class="card-hover-actions">
                            <button class="btn-card-action ${isFavorited ? 'active' : ''}" data-manhwa-id="${m.id}" aria-label="Favoritar">
                                <i class="${isFavorited ? 'fas' : 'far'} fa-heart"></i>
                            </button>
                            <button class="btn btn-primary btn-sm btn-read-card" data-manhwa-id="${m.id}">Ler</button>
                        </div>
                    </div>
                </div>
                <div class="card-info">
                    <span class="card-genre">${m.genreText}</span>
                    <h3 class="card-title">${m.title}</h3>
                    <div class="card-footer">
                        <span class="card-chapters">Cap. ${m.chapters}</span>
                        <span class="card-status ${m.status === 'Ativo' ? 'status-active' : 'status-completed'}">${m.status}</span>
                    </div>
                </div>
            `;
            
            // Add favoriting functionality to grid card
            const favBtn = card.querySelector(".btn-card-action");
            favBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                const id = m.id;
                if (userFavorites.has(id)) {
                    userFavorites.delete(id);
                    favBtn.classList.remove("active");
                    favBtn.querySelector("i").className = "far fa-heart";
                } else {
                    userFavorites.add(id);
                    favBtn.classList.add("active");
                    favBtn.querySelector("i").className = "fas fa-heart";
                }
                const activeHeroId = parseInt(btnFavoriteHero.getAttribute("data-manhwa-id") || 1);
                if (id === activeHeroId) {
                    updateHeroFavoriteButtonState(id);
                }
            });

            // Add reading click
            card.querySelector(".btn-read-card").addEventListener("click", () => {
                openReaderModal(m);
            });
            
            genresGrid.appendChild(card);
        });
    }

    genreTabs.querySelectorAll(".genre-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            genreTabs.querySelectorAll(".genre-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderGenreGrid(tab.getAttribute("data-filter"));
        });
    });

    // --- Weekly Updates Day Switcher (For responsive views) ---
    scheduleDayTabs.querySelectorAll(".day-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            scheduleDayTabs.querySelectorAll(".day-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const selectedDay = tab.getAttribute("data-day");
            scheduleGrid.querySelectorAll(".schedule-column").forEach(col => {
                col.classList.remove("active");
                if (col.getAttribute("data-day") === selectedDay) {
                    col.classList.add("active");
                }
            });
        });
    });

    // Attach reader click events to already defined cards in trending list
    document.querySelectorAll(".trending-cards-wrapper .btn-read-card").forEach((btn, index) => {
        btn.addEventListener("click", () => {
            const manhwa = manhwaDatabase[index] || manhwaDatabase[0]; // Match index correctly
            openReaderModal(manhwa);
        });
    });
    
    document.querySelectorAll(".trending-cards-wrapper .btn-card-action").forEach((btn, index) => {
        const mId = index + 1; // 1-indexed to match data structure
        btn.setAttribute("data-manhwa-id", mId);
        btn.addEventListener("click", () => {
            if (userFavorites.has(mId)) {
                userFavorites.delete(mId);
                btn.classList.remove("active");
                btn.querySelector("i").className = "far fa-heart";
            } else {
                userFavorites.add(mId);
                btn.classList.add("active");
                btn.querySelector("i").className = "fas fa-heart";
            }
            const activeHeroId = parseInt(btnFavoriteHero.getAttribute("data-manhwa-id") || 1);
            if (mId === activeHeroId) {
                updateHeroFavoriteButtonState(mId);
            }
        });
    });

    // --- Reader Preview Modal Handlers ---
    btnReadHero.addEventListener("click", (e) => {
        e.preventDefault();
        const id = parseInt(btnReadHero.getAttribute("data-manhwa-id") || 1);
        const manhwa = manhwaDatabase.find(m => m.id === id);
        openReaderModal(manhwa);
    });

    // Open Reader Modal and Load Chapter 1
    function openReaderModal(manhwa) {
        currentActiveManhwaId = manhwa.id;
        currentActiveChapterNum = 1;
        
        modalTitle.textContent = manhwa.title;
        readerModal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent scrolling main page
        
        loadReaderChapter(currentActiveManhwaId, 1);
    }

    // Dynamic Chapter Loader
    function loadReaderChapter(manhwaId, chapterNum) {
        const manhwa = manhwaDatabase.find(m => m.id === manhwaId);
        const chaptersList = manhwaChapters[manhwaId] || manhwaChapters[1];
        const chapterData = chaptersList.find(c => c.chapter === chapterNum) || chaptersList[0];
        
        currentActiveChapterNum = chapterNum;
        
        // Update Title & Select Value
        modalSubtitle.textContent = `Lendo Capítulo ${chapterNum} de 3 • ${manhwa.genreText} : ${chapterData.title}`;
        readerPageIndicator.textContent = `Capítulo ${chapterNum} / 3`;
        readerChapterSelect.value = chapterNum;
        
        // Empty previous contents
        readerPagesContainer.innerHTML = "";
        
        // Append dynamic pages
        chapterData.pages.forEach(page => {
            if (page.type === "image") {
                const imgPlaceholder = document.createElement("div");
                imgPlaceholder.className = "reader-art-placeholder";
                imgPlaceholder.innerHTML = `
                    <img src="${page.src}" alt="${page.caption}" class="reader-img">
                    <div class="reader-caption">${page.caption}</div>
                `;
                readerPagesContainer.appendChild(imgPlaceholder);
            } 
            else if (page.type === "panel") {
                const txtPanel = document.createElement("div");
                txtPanel.className = "reader-panel";
                txtPanel.style.background = page.bg;
                txtPanel.innerHTML = `
                    <h4>${page.title}</h4>
                    <p>${page.text}</p>
                `;
                readerPagesContainer.appendChild(txtPanel);
            } 
            else if (page.type === "dialogue") {
                const dialogueBlock = document.createElement("div");
                dialogueBlock.className = `dialogue-panel-container ${page.side}`;
                dialogueBlock.innerHTML = `
                    <div class="dialogue-character">${page.character}</div>
                    <div class="speech-bubble">${page.text}</div>
                `;
                readerPagesContainer.appendChild(dialogueBlock);
            }
        });
        
        // Scroll to top of the modal reader body
        document.querySelector(".modal-body-reader").scrollTop = 0;
        
        // Disable/Enable buttons
        if (chapterNum === 1) {
            btnPrevModalChapter.classList.add("disabled");
            btnPrevModalChapter.setAttribute("disabled", "true");
        } else {
            btnPrevModalChapter.classList.remove("disabled");
            btnPrevModalChapter.removeAttribute("disabled");
        }
        
        if (chapterNum === 3) {
            btnNextModalChapter.innerHTML = `Cadastrar p/ Ler Mais <i class="fas fa-user-plus"></i>`;
        } else {
            btnNextModalChapter.innerHTML = `Próximo Capítulo <i class="fas fa-arrow-right"></i>`;
        }
    }

    // Modal select change handler
    readerChapterSelect.addEventListener("change", (e) => {
        loadReaderChapter(currentActiveManhwaId, parseInt(e.target.value));
    });

    // Previous Chapter Action
    btnPrevModalChapter.addEventListener("click", () => {
        if (currentActiveChapterNum > 1) {
            loadReaderChapter(currentActiveManhwaId, currentActiveChapterNum - 1);
        }
    });

    // Next Chapter Action (with signup prompt on chapter 3)
    btnNextModalChapter.addEventListener("click", () => {
        if (currentActiveChapterNum < 3) {
            loadReaderChapter(currentActiveManhwaId, currentActiveChapterNum + 1);
        } else {
            alert("Você leu os 3 capítulos gratuitos de demonstração! Crie sua conta grátis na NexusToons para acessar todos os outros capítulos!");
            closeReaderModal();
            openAuthModal(false);
        }
    });

    function closeReaderModal() {
        readerModal.classList.remove("active");
        document.body.style.overflow = "";
    }

    btnModalClose.addEventListener("click", closeReaderModal);
    
    // Close modal when clicking outside content
    readerModal.addEventListener("click", (e) => {
        if (e.target === readerModal) {
            closeReaderModal();
        }
    });

    // --- Authentication Modals Handling ---
    btnRegister.addEventListener("click", () => {
        openAuthModal(true);
    });

    function openAuthModal(isLogin = true) {
        authModal.classList.add("active");
        switchAuthTab(isLogin);
        document.body.style.overflow = "hidden";
    }

    function closeAuthModal() {
        authModal.classList.remove("active");
        document.body.style.overflow = "";
    }

    btnAuthClose.addEventListener("click", closeAuthModal);
    
    authModal.addEventListener("click", (e) => {
        if (e.target === authModal) {
            closeAuthModal();
        }
    });

    function switchAuthTab(isLogin) {
        if (isLogin) {
            tabLogin.classList.add("active");
            tabRegister.classList.remove("active");
            registerOnlyFields.forEach(f => f.style.display = "none");
            btnSubmitAuth.textContent = "Entrar na Plataforma";
        } else {
            tabLogin.classList.remove("active");
            tabRegister.classList.add("active");
            registerOnlyFields.forEach(f => f.style.display = "flex");
            btnSubmitAuth.textContent = "Criar Conta Grátis";
        }
    }

    tabLogin.addEventListener("click", () => switchAuthTab(true));
    tabRegister.addEventListener("click", () => switchAuthTab(false));

    authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("authEmail").value;
        const isLogin = tabLogin.classList.contains("active");
        
        if (isLogin) {
            alert(`Bem-vindo de volta! Login efetuado com: ${email}`);
            btnRegister.textContent = "Olá, Hunter!";
            btnRegister.className = "btn btn-secondary";
        } else {
            alert(`Conta criada com sucesso para: ${email}! Agora você é um membro oficial da NexusToons.`);
            btnRegister.textContent = "Olá, Hunter!";
            btnRegister.className = "btn btn-secondary";
        }
        closeAuthModal();
    });

    // --- Newsletter Form Submission ---
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = newsletterEmail.value;
        
        newsletterForm.style.display = "none";
        newsletterSuccess.style.display = "flex";
        
        console.log(`Newsletter sub registrada para: ${email}`);
    });
});
