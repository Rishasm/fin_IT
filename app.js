let posts = [];
let totalLikes = 0;
let topicLikes = {tech:0, science:0, art:0, sports:0, politics:0, nature:0};

const topics = ['tech', 'science', 'art', 'sports', 'politics', 'nature'];
const topicNames = {
    tech: 'Технологии', science: 'Наука', art: 'Искусство',
    sports: 'Спорт', politics: 'Политика', nature: 'Природа'
};
const topicColors = {
    tech: '#667eea', science: '#0085ad', art: '#ed64a6',
    sports: '#f6ad55', politics: '#fc8181', nature: '#68d391'
};

const viralNews = [
    {topic: 'sports', title: '⚡ СБОРНАЯ РОССИИ ВЫИГРАЛА ЧЕМПИОНАТ МИРА ПО ФУТБОЛУ! ⚡', desc: 'Сенсация века: наша команда обыграла Бразилию в финале со счётом 3:2. Гол на 90+5 минуте забил молодой нападающий. Миллионы фанатов вышли на улицы. Президент поздравил команду и пообещал премиальные в 10 миллионов долларов.'},
    {topic: 'tech', title: '⚡ ВСЕРОССИЙСКИЙ СБОЙ ИНТЕРНЕТА: ЧТО СЛУЧИЛОСЬ? ⚡', desc: 'Сегодня в 14:00 по Москве рухнули YouTube, Telegram и WhatsApp. Специалисты устраняют проблему. По предварительным данным, причина — атака на серверы. Интернет вернётся через 2 часа. Россиян призывают не паниковать.'},
    {topic: 'nature', title: '⚡ ЗЕМЛЕТРЯСЕНИЕ В ТУРЦИИ: ПОСЛЕДНИЕ НОВОСТИ ⚡', desc: 'Магнитуда 7.8, разрушены сотни зданий. Погибли более 500 человек. Россия направила спасателей и гуманитарную помощь. Пострадавшим открыты счета для пожертвований. Путин выразил соболезнования.'},
    {topic: 'politics', title: '⚡ ПРЯМАЯ ЛИНИЯ С ПРЕЗИДЕНТОМ: ГЛАВНЫЕ ЗАЯВЛЕНИЯ ⚡', desc: 'Глава государства ответил на вопросы о пенсионной реформе, СВО и экономике. Анонсировал повышение МРОТ до 30 тысяч рублей. Трансляцию посмотрели 50 миллионов человек. Полная запись доступна на сайте Кремля.'},
    {topic: 'science', title: '⚡ РОССИЙСКИЕ УЧЁНЫЕ ОТКРЫЛИ НОВУЮ ПЛАНЕТУ ⚡', desc: 'Объект находится в обитаемой зоне всего в 20 световых годах. Есть вероятность наличия воды и атмосферы. Телескоп «Спектр-РГ» зафиксировал сигнал. Открытие названо «прорывом десятилетия» в астрономии.'},
    {topic: 'art', title: '⚡ УМЕР НАРОДНЫЙ АРТИСТ РОССИИ: СКОРБИТ ВСЯ СТРАНА ⚡', desc: 'Легендарный актёр театра и кино скончался на 85-м году жизни. Причина — продолжительная болезнь. Прощание пройдёт в Большом театре. Похоронен на Новодевичьем кладбище.'},
    {topic: 'sports', title: '⚡ УСИК НОКАУТИРОВАЛ ФЬЮРИ В 12-М РАУНДЕ ⚡', desc: 'Объединительный бой за звание абсолютного чемпиона собрал 80 тысяч зрителей. Украинский боксёр сохранил пояса WBA, WBO и IBF. Реванш запланирован на следующий год. Гонорар Усика составил 50 миллионов долларов.'},
    {topic: 'tech', title: '⚡ КУРС БИТКОИНА ОБНОВИЛ ИСТОРИЧЕСКИЙ МАКСИМУМ ⚡', desc: 'Криптовалюта достигла отметки в 100 тысяч долларов. Рост связан с одобрением ETF в США. Эксперты прогнозируют дальнейшее повышение до 150 тысяч. Инвесторы заработали миллиарды. Маск прокомментировал рост.'},
    {topic: 'nature', title: '⚡ ТАЙФУН ОБРУШИЛСЯ НА ПРИМОРЬЕ: ЭВАКУАЦИЯ ЖИТЕЛЕЙ ⚡', desc: 'Скорость ветра достигает 40 м/с. Подтоплены десятки домов. Спасатели вывозят людей в безопасные места. Введён режим ЧС. МЧС просит не покидать укрытия.'}
];

const newsData = {
    tech: [
        {title: 'Apple представила iPhone 16 с искусственным интеллектом', desc: 'Новый флагман получил процессор A18 Pro, камеру 48 МП и экран с частотой 120 Гц. ИИ теперь работает на устройстве без отправки данных в облако. Стоимость начинается от 999 долларов. Предзаказ стартует на следующей неделе.'},
        {title: 'ИИ DeepMind научился предсказывать структуру всех известных белков', desc: 'Прорыв в биологии: алгоритм AlphaFold 3 теперь может моделировать взаимодействие белков с ДНК и РНК. Это ускорит разработку новых лекарств от рака и генетических заболеваний. Учёные по всему миру уже получили доступ к технологии.'},
        {title: 'Квантовый компьютер Google решил задачу за 5 минут', desc: 'Новый чип Willow совершил прорыв в квантовых вычислениях. Он способен исправлять ошибки в реальном времени. Задача заняла бы 10 септиллионов лет на обычном ПК. Google заявляет, что это шаг к созданию практических квантовых компьютеров.'},
        {title: 'Tesla показала человекоподобного робота Optimus второго поколения', desc: 'Робот теперь ходит плавнее, поднимает до 20 кг и может выполнять сложные задачи по дому. Маск заявил, что цена составит около 20 тысяч долларов. Производство планируют начать в 2026 году.'},
        {title: 'Microsoft встроила ИИ-агентов прямо в Windows 12', desc: 'Новая ОС получила Copilot, который работает с любыми приложениями и может автоматизировать рутинные задачи. Обновление выйдет осенью 2025 года. Системные требования выросли: потребуется 16 ГБ оперативной памяти.'}
    ],
    science: [
        {title: 'Учёные впервые полностью расшифровали геном человека без пробелов', desc: 'Международная команда завершила проект «Теломер-к-теломеру», добавив 200 миллионов недостающих букв ДНК. Это поможет понять механизмы старения и генетические болезни. Результаты опубликованы в журнале Science.'},
        {title: 'Астрономы нашли планету в обитаемой зоне всего в 20 световых годах от Земли', desc: 'HD 20794 d в 6 раз тяжелее Земли и получает столько же света от своей звезды. На ней может существовать жидкая вода. Следующий шаг — изучение атмосферы телескопом Джеймс Уэбб.'},
        {title: 'Российская вакцина от рака прошла второй этап клинических испытаний', desc: 'Препарат на основе мРНК-технологии показал эффективность против меланомы и рака лёгких. В испытаниях участвовали 200 пациентов, у 78% отмечена ремиссия. Третья фаза начнётся в 2026 году.'},
        {title: 'Физики подтвердили существование новой формы материи — время-кристаллов', desc: 'Эксперимент на квантовом процессоре показал, что атомы могут осциллировать без затрат энергии. Это открытие может привести к созданию стабильных квантовых компьютеров. Статья опубликована в Nature.'},
        {title: 'Марсоход Curiosity нашёл доказательства существования древнего океана на Марсе', desc: 'Анализ пород показал наличие карбонатов и солей, которые формируются только в воде. Зонд сделал снимки геологических структур, напоминающих пляжи. Это укрепляет теорию о том, что Марс был пригоден для жизни.'}
    ],
    art: [
        {title: 'В Лувре открылась выставка забытых шедевров Возрождения', desc: 'Посетители смогут увидеть 50 работ, которые 200 лет хранились в запасниках. Среди них — неизвестная картина Леонардо да Винчи и скульптуры Микеланджело. Выставка будет открыта до сентября 2025 года.'},
        {title: 'Фильм Каннского фестиваля получил Гран-при за лучший сценарий десятилетия', desc: 'Драма «Тени прошлого» рассказывает историю семьи на фоне исторических событий. Критики назвали сценарий «ударом в сердце». В российский прокат картина выйдет в феврале.'},
        {title: 'Бэнкси подтвердил авторство нового граффити в Лондоне', desc: 'Уличный художник опубликовал видео процесса создания работы «Девочка с воздушным шаром 2.0». Граффити появилось на стене заброшенного здания в центре города. Охрана уже установлена для защиты произведения.'},
        {title: 'YouTube-канал с лекциями по истории искусств собрал 10 миллионов подписчиков', desc: 'Проект «Арт-час» стал самым популярным образовательным каналом. Автор — искусствовед из Санкт-Петербурга. Лекции переведены на 15 языков. Канал планирует запуск мобильного приложения.'},
        {title: 'В Эрмитаже открылась иммерсивная выставка «Живой Ван Гог»', desc: 'Проекции картин на стенах и полу создают эффект присутствия внутри полотен. Зрители могут «войти» в «Звёздную ночь» и «Подсолнухи». Билеты раскуплены на месяц вперёд.'}
    ],
    sports: [
        {title: 'Сборная Аргентины выиграла чемпионат мира по футболу в серии пенальти', desc: 'В финале обыграна Франция со счётом 3:3 (4:2 по пенальти). Месси забил дубль и признан лучшим игроком турнира. Матч посмотрели 1,5 миллиарда зрителей по всему миру.'},
        {title: 'Российский теннисист вышел в финал Australian Open, обыграв первую ракетку мира', desc: 'Пятисетовый матч длился 4 часа 20 минут. Следующий соперник — прошлогодний чемпион из Сербии. Если победит, это будет первый титул Большого шлема для России за 15 лет.'},
        {title: 'Новый рекорд мира в беге на 100 метров — 9.76 секунды', desc: 'Американский спринтер побил достижение, которое держалось 12 лет. Забег прошёл на этапе Бриллиантовой лиги в Дохе. Атлет заявил, что намерен улучшить результат до 9.70.'},
        {title: 'Владелец «Челси» объявил о строительстве самого современного стадиона в мире', desc: 'Арена на 60 тысяч зрителей будет иметь раздвижную крышу и поле с подогревом. Проект оценивается в 2 миллиарда фунтов. Открытие запланировано на сезон 2028/29.'},
        {title: 'Олимпийский комитет добавил сквош и флаг-футбол в программу Игр 2028', desc: 'Решение принято на сессии МОК. Также в шорт-листе были крикет, бейсбол и карате. Российские спортсмены смогут участвовать в нейтральном статусе.'}
    ],
    politics: [
        {title: 'Президент подписал закон о налоговой реформе: ставка НДФЛ вырастет до 18%', desc: 'Новые ставки начнут действовать с 1 января 2026 года. Повышение затронет доходы свыше 5 миллионов рублей в год. Освобождены от уплаты участники СВО и многодетные семьи.'},
        {title: 'ЕС согласовал 12-й пакет санкций против России', desc: 'Ограничения затронут алмазы, сжиженный газ и IT-сектор. Запрет на импорт урана вступит в силу через 6 месяцев. Россия пообещала асимметричный ответ.'},
        {title: 'Госдума приняла закон о регулировании криптовалют в России', desc: 'Майнинг станет легальным с 1 ноября 2025 года при условии регистрации в реестре. Операции с биткоином разрешены через банки. Оборот запрещён в образовании и здравоохранении.'},
        {title: 'МИД РФ вызвал посла США из-за поставок оружия Украине', desc: 'Нота протеста вручена в связи с передачей ракет ATACMS. Российская сторона предупредила о «прямых последствиях». Посол уведомил Вашингтон о содержании беседы.'},
        {title: 'В России запустили программу льготной ипотеки под 3% для IT-специалистов', desc: 'Льготу могут получить сотрудники аккредитованных компаний в возрасте до 35 лет. Максимальная сумма кредита — 9 миллионов рублей в регионе и 12 миллионов в Москве и Петербурге.'}
    ],
    nature: [
        {title: 'В России создан новый национальный парк «Каменные грибы» на Алтае', desc: 'Особо охраняемая территория площадью 50 тысяч гектаров включает уникальные скальные образования. Посетителей ждут экотропы и визит-центр. В парке обитают снежный барс и алтайский аргали.'},
        {title: 'Учёные зафиксировали рекордное таяние ледников в Антарктиде за последние 1000 лет', desc: 'За год потеряно 280 миллиардов тонн льда. Причина — повышение температуры океана на 1,5 градуса. Если темпы сохранятся, уровень моря поднимется на 10 см к 2030 году.'},
        {title: 'В Красную книгу России внесено 15 новых видов животных и растений', desc: 'Среди них — перевязка (млекопитающее семейства куньих), венерин башмачок и скорпионница. Популяции сокращаются из-за вырубки лесов и строительства автодорог.'},
        {title: 'Крупнейшая в мире солнечная электростанция запущена в Сахаре', desc: 'Станция мощностью 2 гигаватта обеспечит энергией миллион домов. Панели оснащены роботами для очистки от песка. Проект реализован при участии России и ОАЭ.'},
        {title: 'В Сочи открыли центр спасения дельфинов и китообразных', desc: 'Ветеринары и биологи будут реабилитировать животных, пострадавших от браконьерских сетей и разливов нефти. Центр оборудован бассейнами и медицинской техникой. Открыт для экскурсий по выходным.'}
    ]
};

function generatePosts() {
    posts = [];
    let id = 0;
    
    for (let topic of topics) {
        for (let i = 0; i < newsData[topic].length; i++) {
            let news = newsData[topic][i];
            posts.push({
                id: id++,
                topic: topic,
                title: news.title,
                desc: news.desc,
                liked: false,
                isSurprise: false,
                isViral: false
            });
        }
    }
    
    for (let i = 0; i < viralNews.length; i++) {
        let viral = viralNews[i];
        posts.push({
            id: id++,
            topic: viral.topic,
            title: viral.title,
            desc: viral.desc,
            liked: false,
            isSurprise: false,
            isViral: true
        });
    }
    
    for (let i = posts.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [posts[i], posts[j]] = [posts[j], posts[i]];
    }
}

function showNotification(msg) {
    let n = document.getElementById('notification');
    n.textContent = msg;
    n.classList.add('show');
    setTimeout(() => n.classList.remove('show'), 2000);
}

function getBubblePercent() {
    let total = 0, max = 0;
    for (let t in topicLikes) {
        total += topicLikes[t];
        if (topicLikes[t] > max) max = topicLikes[t];
    }
    return total === 0 ? 0 : Math.round((max / total) * 100);
}

function getMainTopic() {
    let max = 0, main = '-';
    for (let t in topicLikes) {
        if (topicLikes[t] > max) {
            max = topicLikes[t];
            main = topicNames[t];
        }
    }
    return main;
}

function renderFeed() {
    let feedDiv = document.getElementById('feed');
    let activeFilter = document.querySelector('.filter-btn.active');
    let filter = activeFilter ? activeFilter.getAttribute('data-topic') : 'all';
    
    let filtered = [];
    for (let i = 0; i < posts.length; i++) {
        if (filter === 'all' || posts[i].topic === filter) {
            filtered.push(posts[i]);
        }
    }
    
    feedDiv.innerHTML = '';
    for (let i = 0; i < Math.min(filtered.length, 50); i++) {
        let p = filtered[i];
        let card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-id', p.id);
        
        let viralBadge = p.isViral ? '<div class="surprise-badge" style="background:#ff6600;">ГОРЯЧАЯ НОВОСТЬ</div>' : '';
        
        card.innerHTML = `
            <div class="card-img" style="background: ${topicColors[p.topic]}30;">
            </div>
            <div class="card-content">
                <div class="card-topic">${topicNames[p.topic]}</div>
                ${viralBadge}
                ${p.isSurprise ? '<div class="surprise-badge">СЮРПРИЗ</div>' : ''}
                <div class="card-title">${p.title}</div>
                <div class="card-desc">${p.desc}</div>
                <button class="like-btn ${p.liked ? 'liked' : ''}" data-id="${p.id}">${p.liked ? '❤️' : '🤍'}</button>
            </div>
        `;
        feedDiv.appendChild(card);
    }
    
    document.getElementById('likesCount').innerText = totalLikes;
    document.getElementById('bubblePercent').innerText = getBubblePercent() + '%';
    document.getElementById('mainTopic').innerText = getMainTopic();
    let percent = getBubblePercent();
    document.getElementById('bubbleIcon').innerHTML = percent < 30 ? '🟢' : (percent < 60 ? '🟡' : '🔴');
}

function addPostsToEnd() {
    let feedDiv = document.getElementById('feed');
    
    let likedTopics = [];
    for (let t in topicLikes) {
        if (topicLikes[t] > 0) {
            likedTopics.push(t);
        }
    }

    if (likedTopics.length === 0) {
        likedTopics = [...topics];
    }

    let addViral = Math.random() < 0.2;
    
    if (addViral && viralNews.length > 0) {
        let randomViral = viralNews[Math.floor(Math.random() * viralNews.length)];
        let newPost = {
            id: posts.length,
            topic: randomViral.topic,
            title: randomViral.title,
            desc: randomViral.desc,
            liked: false,
            isSurprise: false,
            isViral: true
        };
        posts.push(newPost);
        
        let card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-id', newPost.id);
        card.innerHTML = `
            <div class="card-img" style="background: ${topicColors[randomViral.topic]}30;">
            </div>
            <div class="card-content">
                <div class="card-topic">${topicNames[randomViral.topic]}</div>
                <div class="surprise-badge" style="background:#ff6600;">ГОРЯЧАЯ НОВОСТЬ</div>
                <div class="card-title">${newPost.title}</div>
                <div class="card-desc">${newPost.desc}</div>
                <button class="like-btn" data-id="${newPost.id}">🤍</button>
            </div>
        `;
        feedDiv.appendChild(card);
        showNotification(`🔥 Горячая новость! В ленте появился популярный пост.`);
        
    } else {
        for (let i = 0; i < 2; i++) {
            let totalLikesCount = 0;
            for (let t of likedTopics) {
                totalLikesCount += topicLikes[t];
            }
            
            let selectedTopic;
            if (totalLikesCount > 0) {
                let rand = Math.random() * totalLikesCount;
                let sum = 0;
                for (let t of likedTopics) {
                    sum += topicLikes[t];
                    if (rand <= sum) {
                        selectedTopic = t;
                        break;
                    }
                }
            } else {
                selectedTopic = likedTopics[Math.floor(Math.random() * likedTopics.length)];
            }
            
            let availableNews = newsData[selectedTopic];
            let news = availableNews[Math.floor(Math.random() * availableNews.length)];
            let newPost = {
                id: posts.length,
                topic: selectedTopic,
                title: news.title,
                desc: news.desc,
                liked: false,
                isSurprise: false,
                isViral: false
            };
            posts.push(newPost);
            
            let card = document.createElement('div');
            card.className = 'card';
            card.setAttribute('data-id', newPost.id);
            card.innerHTML = `
                <div class="card-img" style="background: ${topicColors[selectedTopic]}30;">
                </div>
                <div class="card-content">
                    <div class="card-topic">${topicNames[selectedTopic]}</div>
                    <div class="card-title">${newPost.title}</div>
                    <div class="card-desc">${newPost.desc}</div>
                    <button class="like-btn" data-id="${newPost.id}">🤍</button>
                </div>
            `;
            feedDiv.appendChild(card);
        }
        
        showNotification(`❤️ Лайк!`);
    }
}

function likePost(id) {
    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id === id && !posts[i].liked) {
            posts[i].liked = true;
            totalLikes++;
            let likedTopic = posts[i].topic;
            topicLikes[likedTopic]++;
            
            let btn = document.querySelector(`.card[data-id="${id}"] .like-btn`);
            if (btn) {
                btn.textContent = '❤️';
                btn.classList.add('liked');
            }
            
            addPostsToEnd();
            
            document.getElementById('likesCount').innerText = totalLikes;
            document.getElementById('bubblePercent').innerText = getBubblePercent() + '%';
            document.getElementById('mainTopic').innerText = getMainTopic();
            let percent = getBubblePercent();
            document.getElementById('bubbleIcon').innerHTML = percent < 30 ? '🟢' : (percent < 60 ? '🟡' : '🔴');
            break;
        }
    }
}

function breakBubble() {
    for (let i = 0; i < posts.length; i++) posts[i].liked = false;
    totalLikes = 0;
    for (let t in topicLikes) topicLikes[t] = 0;
    generatePosts();
    renderFeed();
    showNotification('💥 Пузырь разрушен! Лента обновлена.');
}

function surprise() {
    let randomTopic = topics[Math.floor(Math.random() * topics.length)];
    let news = newsData[randomTopic][Math.floor(Math.random() * newsData[randomTopic].length)];
    let newPost = {
        id: posts.length,
        topic: randomTopic,
        title: '⚡ ' + news.title,
        desc: news.desc,
        liked: false,
        isSurprise: true,
        isViral: false
    };
    posts.unshift(newPost);
    renderFeed();
    showNotification('🎁 Сюрприз! Новый пост в начале ленты.');
}

function init() {
    generatePosts();
    renderFeed();
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderFeed();
        });
    });
    
    document.getElementById('breakBtn').onclick = breakBubble;
    document.getElementById('surpriseBtn').onclick = surprise;
    
    document.getElementById('feed').onclick = function(e) {
        let btn = e.target.closest('.like-btn');
        if (btn && !btn.classList.contains('liked')) {
            likePost(parseInt(btn.getAttribute('data-id')));
        }
    };
}

init();