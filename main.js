/**
 * 占いアプリ ロジック
 */

// 1. 質問データ
const questions = [
    "新しい環境や仕組みに慣れるのは比較的早い方だと思う",
    "チャンスが来たら多少不安でも飛び込んだ方が得だと思う",
    "たとえ親しい相手でも、適度な距離感は必要だと感じる",
    "誰かと関係が深まると、つい相手の方を優先してしまう",
    "自分の気持ちを後回しにしてでも、周囲を優先することが多い",
    "自分の意見を曲げてまで空気を読もうとは思わない",
    "人から感謝や評価があると、やる気が大きく変わる",
    "SNSの反応や人の視線は、あまり気にしない方だ",
    "不満や喜びを、表情や言葉に出す方だ",
    "悩みがあっても自分の中で整理することが多い"
];

// 2. 結果マスタデータ (31タイプ)
// CSVデータの内容と、仕様書のスコア定義をマージしたものです。
const resultTypes = [
    {
        code: "PK321",
        name: "ひとひら",
        axes: { change: 2, distance: 2, self: 2, approval: 3, emotion: 2 },
        description: "小さな変化や違和感にもすぐ気づき、さりげなく場を整えていける人です。\n一気に決めるよりも、様子を見ながら少しずつ形にしていく方が得意なタイプ。",
        fortune2026: "2026年は、急がず小さな一歩を重ねるほど、気づけば大きな転機につながります。"
    },
    {
        code: "BR322",
        name: "森の毛皮",
        axes: { change: 1, distance: 2, self: 2, approval: 2, emotion: 1 },
        description: "家や職場など、自分のいる場所をあたたかく育てていく「土台づくり」の名人です。\n頼られると放っておけず、気がつけば周りの安心の拠りどころになっています。",
        fortune2026: "2026年は、自分の心がほっとする時間を最優先にすると、自然と人も豊かさも集まってきます。"
    },
    {
        code: "OR300",
        name: "みちしるべ",
        axes: { change: 2, distance: 2, self: 3, approval: 2, emotion: 2 },
        description: "誰かの背中をそっと押したり、迷っている人にヒントを渡すのが得意な案内役タイプです。\n自分のことよりも、つい人の進路や選択を気にかけてしまいがち。",
        fortune2026: "2026年は、自分自身の「これから」の方向にも矢印を向けると、道しるべがはっきり見えてきます。"
    },
    {
        code: "PK300",
        name: "おつかい",
        axes: { change: 1, distance: 2, self: 1, approval: 2, emotion: 1 },
        description: "頼まれごとをきちんとこなし、小さなタスクを積み重ねて信頼を育てていく人です。\n目立つよりも、約束を守ることで周囲との絆を大事にしていく慎重派。",
        fortune2026: "2026年は、「無理な荷物は持たない」と決めることで、本当に届けたい相手に力を注げます。"
    },
    {
        code: "RD303",
        name: "すずめ",
        axes: { change: 2, distance: 3, self: 2, approval: 2, emotion: 3 },
        description: "人との会話や雑談からヒントを見つける、軽やかなコミュニケータータイプです。\n深刻になりすぎず、日常の楽しさを見つけて周りの空気をやわらげます。",
        fortune2026: "2026年は、気軽な誘いや思いつきの行動に乗るほど、思いがけないチャンスが舞い込みます。"
    },
    {
        code: "BR703",
        name: "コナ",
        axes: { change: 1, distance: 2, self: 2, approval: 1, emotion: 1 },
        description: "細かなところまで目が行き届き、地味に見える作業も粘り強く続けられる人です。\n一度始めたことは、形になるまで整えていきたい職人肌の一面があります。",
        fortune2026: "2026年は、「完璧より提出」を合言葉にすると、あなたの積み重ねが評価される流れになります。"
    },
    {
        code: "BE203",
        name: "綿菓子",
        axes: { change: 2, distance: 3, self: 1, approval: 2, emotion: 2 },
        description: "ふんわりした雰囲気で、人の本音をやわらかく受け取れる優しいクッションのような人です。\n自分の気持ちよりも、場の空気や相手の感情を優先しがちなところも。",
        fortune2026: "2026年は、「これはイヤ」と思うことにだけははっきり線を引くと、心地よいご縁だけが残っていきます。"
    },
    {
        code: "BE330",
        name: "マサラチャイ",
        axes: { change: 3, distance: 2, self: 2, approval: 2, emotion: 2 },
        description: "違う価値観や環境を混ぜ合わせて、新しい楽しみ方を見つける調合上手なタイプです。\n仕事・趣味・人間関係も、ひとつに決めつけずにミックスして味わいたい人。",
        fortune2026: "2026年は、気になることを一つ足す勇気が、新しい収入やつながりのスパイスになります。"
    },
    {
        code: "BR331",
        name: "シナモン",
        axes: { change: 2, distance: 2, self: 2, approval: 1, emotion: 1 },
        description: "落ち着いた中に少しクセのある魅力があり、一度仲良くなると長く付き合える人です。\n表向きは控えめでも、自分なりのこだわりや美意識をしっかり持っています。",
        fortune2026: "2026年は、「好き嫌い」を丁寧に選び直すほど、あなたに合う人とモノだけが残っていきます。"
    },
    {
        code: "BR332",
        name: "胡桃",
        axes: { change: 1, distance: 1, self: 2, approval: 1, emotion: 1 },
        description: "じっくり考え、必要なときにだけ殻を割って本音を見せる堅実なタイプです。\n簡単には心を開かないぶん、一度信じた相手や仕事には粘り強く向き合います。",
        fortune2026: "2026年は、小さな挑戦を自分に課すことで、固く守ってきた世界にうれしいひびが入ります。"
    },
    {
        code: "PK421",
        name: "貴婦人",
        axes: { change: 2, distance: 2, self: 2, approval: 3, emotion: 1 },
        description: "品よく振る舞おうとする意識が高く、自分なりの「こうありたい姿」を大切にする人です。\n人前では弱みを見せにくい反面、ひとりの時間にそっと疲れが出やすいところも。",
        fortune2026: "2026年は、「頼る相手を一人決める」と心がゆるみ、本来の魅力がいっそう伝わりやすくなります。"
    },
    {
        code: "GR162",
        name: "青いバカンス",
        axes: { change: 3, distance: 1, self: 2, approval: 2, emotion: 2 },
        description: "どこか心の一部で「いつでも環境を変えられる」と感じている、自由度の高いタイプです。\n非日常や旅先での自分に、本音が見えやすい傾向があります。",
        fortune2026: "2026年は、いつもと違う場所で過ごす時間を増やすほど、次に進むヒントが手に入ります。"
    },
    {
        code: "YE232",
        name: "カナリヤ",
        axes: { change: 2, distance: 3, self: 2, approval: 3, emotion: 3 },
        description: "明るい言葉やリアクションで場を和ませる、ムードメーカー気質の人です。\n自分の落ち込みを見せないように、軽い冗談で包み込んでしまうところも。",
        fortune2026: "2026年は、「笑えないことは笑わなくていい」と決めることで、本当に大切な関係が残っていきます。"
    },
    {
        code: "WT963",
        name: "光る樹液",
        axes: { change: 2, distance: 1, self: 2, approval: 2, emotion: 1 },
        description: "すぐには目立たない努力を、静かに少しずつ蓄えていく粘り強さを持つ人です。\nふとした瞬間に、周りの人があなたの実力に気づいて驚くことが多いタイプ。",
        fortune2026: "2026年は、水面下で続けてきたことが評価に変わる年なので、あと一歩だけ粘ると道が開けます。"
    },
    {
        code: "BE121",
        name: "恋の達人",
        axes: { change: 2, distance: 3, self: 3, approval: 3, emotion: 3 },
        description: "人の表情や空気の変化に敏感で、好意も距離感も上手に調整できる対人センスの持ち主です。\n恋愛だけでなく、仕事や友人関係でも「今この一言」をつかむ勘が冴えています。",
        fortune2026: "2026年は、自分から好意を示す側に回るほど、欲しかった関係性が手に入りやすくなります。"
    },
    {
        code: "BE286",
        name: "ゴージャス姉妹",
        axes: { change: 2, distance: 2, self: 3, approval: 3, emotion: 3 },
        description: "どうせやるなら楽しく華やかに、と自分の機嫌を上げる工夫が得意なタイプです。\n節目には少し背伸びしたご褒美を用意して、人生を演出する感覚を持っています。",
        fortune2026: "2026年は、「ここぞ」という場面に投資を惜しまないことで、次のステージへの扉が開きます。"
    },
    {
        code: "BK922",
        name: "黒蜥蜴",
        axes: { change: 3, distance: 1, self: 3, approval: 1, emotion: 1 },
        description: "人と同じやり方に違和感を覚え、自分だけのルールやペースを大切にする個性派です。\n静かに観察しながら、内側ではしたたかに戦略を練るクールさも持っています。",
        fortune2026: "2026年は、多数派に合わせるよりも少数派の道を選ぶことで、思いがけない味方が現れます。"
    },
    {
        code: "GD822",
        name: "ゴールデン",
        axes: { change: 3, distance: 2, self: 2, approval: 3, emotion: 3 },
        description: "ここぞという場面で存在感を発揮できる、スター性とタイミング運を併せ持つ人です。\n普段は控えめでも、本気を出すと一気に周囲を巻き込む力があります。",
        fortune2026: "2026年は、「勝負どころ」を一年に一回決めて集中することで、大きな結果と自信を手にできます。"
    },
    {
        code: "OR481",
        name: "マリー",
        axes: { change: 1, distance: 2, self: 1, approval: 1, emotion: 1 },
        description: "人にも物事にも丁寧に向き合い、日々の小さなルーティンを大切に育てる人です。\n派手さはなくても、積み重ねが美しさや安心感につながっていくタイプ。",
        fortune2026: "2026年は、続けていることの中から「残したいもの」を絞り込むほど、心も時間もゆとりが生まれます。"
    },
    {
        code: "VI482",
        name: "トワイライト",
        axes: { change: 2, distance: 1, self: 2, approval: 1, emotion: 1 },
        description: "一日の終わりや静かな時間に、自分の心とゆっくり対話する内省型タイプです。\n過去の出来事を振り返り、そこから次の選択を慎重に選び直す賢さがあります。",
        fortune2026: "2026年は、急いで決めず一晩寝かせる習慣が、失敗を減らしベストな選択へ導いてくれます。"
    },
    {
        code: "BE384",
        name: "コルク",
        axes: { change: 2, distance: 2, self: 2, approval: 1, emotion: 2 },
        description: "周囲と自分とのあいだに、ほどよいクッションをつくる境界線上手な人です。\n深入りしすぎず、でも冷たくはならない距離感を保つバランス感覚があります。",
        fortune2026: "2026年は、「ここは踏み込まない」と決めるラインを明確にするほど、心地よいつながりだけが残ります。"
    },
    {
        code: "BR583",
        name: "テディ",
        axes: { change: 2, distance: 3, self: 1, approval: 2, emotion: 3 },
        description: "安心感や親しみやすさで人を包み込み、つい甘えられやすいタイプです。\n自分の弱さも人の弱さも否定せず、「そのままでいいよ」と受け止められます。",
        fortune2026: "2026年は、甘えさせるだけでなく自分も甘えられる相手を選ぶことで、関係性がいっそう深まります。"
    },
    {
        code: "BL761",
        name: "水の砂",
        axes: { change: 2, distance: 2, self: 2, approval: 2, emotion: 2 },
        description: "一見さらりとしていても、内側では常に感情や考えが動いている繊細なタイプです。\n状況に応じて形を変えられる柔軟さがあり、どんな場にもなじむ力があります。",
        fortune2026: "2026年は、「合わない場所」から静かに離れる決断が、次の心地よい流れを呼び込みます。"
    },
    {
        code: "GD862",
        name: "月の砂",
        axes: { change: 2, distance: 1, self: 2, approval: 2, emotion: 2 },
        description: "夜の静けさや一人の時間に、自分の世界を丁寧に掘り進めるロマンチストです。\n人には見せないこだわりや夢を、水面下で大切に温めています。",
        fortune2026: "2026年は、その内緒の計画を一つだけ表に出してみることで、頼れる協力者が現れます。"
    },
    {
        code: "WT901",
        name: "くすだま",
        axes: { change: 2, distance: 3, self: 2, approval: 2, emotion: 3 },
        description: "普段は静かでも、節目やイベントで一気に華やかさを放つ「サプライズ体質」の人です。\n周りを喜ばせる演出を考えるのが好きで、記憶に残る場面作りが得意です。",
        fortune2026: "2026年は、小さなお祝いごとを増やすほど、自分自身のモチベーションと運気も一緒に弾みます。"
    },
    {
        code: "GD802",
        name: "鐘の音",
        axes: { change: 3, distance: 1, self: 2, approval: 2, emotion: 2 },
        description: "大事なタイミングで「もう終わりにしよう」「そろそろ始めよう」と区切りをつけられる人です。\n感覚的に、変わり目の気配を察知しやすいところがあります。",
        fortune2026: "2026年は、「終わらせる勇気」を優先すると、新しく鳴り響くチャンスの音が聞こえてきます。"
    },
    {
        code: "BE202",
        name: "ラクダの背中",
        axes: { change: 1, distance: 2, self: 1, approval: 2, emotion: 1 },
        description: "一度決めたことを長く続けられる持久力があり、責任感も強いタイプです。\n多少の負担でも「自分なら運べる」と抱え込んでしまうところがあります。",
        fortune2026: "2026年は、荷物を半分に減らすイメージで役割を見直すと、思った以上に身軽に進めます。"
    },
    {
        code: "OR202",
        name: "熱砂",
        axes: { change: 3, distance: 2, self: 3, approval: 2, emotion: 3 },
        description: "穏やかに見えて、実は内側に強い情熱と競争心を秘めたタイプです。\nやると決めたことには、途中で投げ出さずにとことん向き合う粘り強さがあります。",
        fortune2026: "2026年は、エネルギーを注ぐ相手や仕事を一つに絞ることで、結果が一気に加速していきます。"
    },
    {
        code: "VI101",
        name: "ヒヤシンス",
        axes: { change: 2, distance: 1, self: 2, approval: 2, emotion: 3 },
        description: "繊細な感受性と、美しいものへのアンテナを持った感性豊かな人です。\n香りや色、言葉のニュアンスに敏感で、日常の中にささやかな喜びを見つけられます。",
        fortune2026: "2026年は、「きれいだと思うもの」に囲まれる時間を増やすほど、自然と自信と出会いが整っていきます。"
    },
    {
        code: "PK401",
        name: "ダリア",
        axes: { change: 2, distance: 2, self: 3, approval: 3, emotion: 2 },
        description: "自分なりの華やかさやスタイルを大切にし、「こうありたい姿」を追いかけるタイプです。\n周囲からどう見られるかも意識しつつ、自分の美意識との折り合いを探しています。",
        fortune2026: "2026年は、新しいヘア・服・肩書きなど外側のアップデートが、内側の変化を後押ししてくれます。"
    },
    {
        code: "BR701",
        name: "花言葉",
        axes: { change: 2, distance: 2, self: 2, approval: 2, emotion: 3 },
        description: "言葉選びやタイミングに敏感で、相手に合わせたメッセージを届けられる人です。\n直接言いにくい本音も、やわらかく包んで伝えるセンスがあります。",
        fortune2026: "2026年は、「一言多く」ではなく「一言深く」を意識すると、信頼とご縁が静かに広がっていきます。"
    }
];

// アプリケーションの状態管理
let currentQuestionIndex = 0;
let answers = new Array(10).fill(0); // 10問分の回答（0で初期化）

// DOM要素
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const ui = {
    startBtn: document.getElementById('start-btn'),
    questionText: document.getElementById('question-text'),
    qNum: document.getElementById('q-num'),
    progressFill: document.getElementById('progress-fill'),
    options: document.querySelectorAll('input[name="answer"]'),
    resultTitle: document.getElementById('result-title'),
    resultImg: document.getElementById('result-img'),
    resultDesc: document.getElementById('result-desc'),
    resultFortune: document.getElementById('result-fortune')
};

/**
 * 画面切り替え関数
 */
function switchScreen(screenName) {
    // 全スクリーンを非表示
    Object.values(screens).forEach(el => el.classList.remove('active'));
    
    // 指定スクリーンを表示（少し遅らせてフェードイン効果）
    setTimeout(() => {
        screens[screenName].classList.add('active');
    }, 100);

    // スクロールをトップへ
    window.scrollTo(0, 0);
}

/**
 * クイズ開始
 */
function startQuiz() {
    currentQuestionIndex = 0;
    answers.fill(0);
    showQuestion();
    switchScreen('quiz');
}

/**
 * 質問表示
 */
function showQuestion() {
    // 質問文更新
    ui.questionText.textContent = questions[currentQuestionIndex];
    ui.qNum.textContent = currentQuestionIndex + 1;
    
    // プログレスバー更新
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    ui.progressFill.style.width = `${progressPercent}%`;

    // ラジオボタンの選択解除
    ui.options.forEach(input => {
        input.checked = false;
        // イベントリスナー再設定
        input.onclick = () => handleAnswer(parseInt(input.value));
    });
}

/**
 * 回答処理
 */
function handleAnswer(value) {
    // 回答を保存
    answers[currentQuestionIndex] = value;

    // 少し待ってから次へ（アニメーション用）
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else {
            calculateAndShowResult();
        }
    }, 400);
}

/**
 * スコア計算と結果判定
 */
function calculateAndShowResult() {
    // 1. 各軸のスコア計算
    const q = answers; // [q1, q2, ..., q10] ※インデックスは0始まりなので注意
    
    // 仕様書の計算式：
    // change: Q1 + Q2
    // distance: Q3 + Q4
    // self: (6 - Q5) + Q6
    // approval: Q7 + (6 - Q8)
    // emotion: Q9 + (6 - Q10)
    
    const rawScores = {
        change:   q[0] + q[1],
        distance: q[2] + q[3],
        self:     (6 - q[4]) + q[5],
        approval: q[6] + (6 - q[7]),
        emotion:  q[8] + (6 - q[9])
    };

    // 2. レベル変換 (1〜3)
    // <=4 -> 1, <=7 -> 2, else -> 3
    const toLevel = (score) => {
        if (score <= 4) return 1;
        if (score <= 7) return 2;
        return 3;
    };

    const userAxes = {
        change:   toLevel(rawScores.change),
        distance: toLevel(rawScores.distance),
        self:     toLevel(rawScores.self),
        approval: toLevel(rawScores.approval),
        emotion:  toLevel(rawScores.emotion)
    };

    console.log("User Levels:", userAxes); // デバッグ用

    // 3. マッチング (最小距離法)
    let bestMatch = null;
    let minDistance = Infinity;

    for (const type of resultTypes) {
        // ユークリッド距離の二乗計算
        const dist = 
            Math.pow(userAxes.change   - type.axes.change, 2) +
            Math.pow(userAxes.distance - type.axes.distance, 2) +
            Math.pow(userAxes.self     - type.axes.self, 2) +
            Math.pow(userAxes.approval - type.axes.approval, 2) +
            Math.pow(userAxes.emotion  - type.axes.emotion, 2);

        if (dist < minDistance) {
            minDistance = dist;
            bestMatch = type;
        }
    }

    // 結果表示
    showResultScreen(bestMatch);
}

/**
 * 結果画面描画
 */
function showResultScreen(result) {
    ui.resultTitle.textContent = `${result.code} ${result.name}`;
    ui.resultDesc.textContent = result.description;
    ui.resultFortune.textContent = result.fortune2026;
    
    // 画像ロードのロジック： jpg -> jpeg -> エラー処理
    const baseSrc = `img/${result.code}`;
    
    // 1. まず表示状態をリセット（再試行時などのため）
    ui.resultImg.style.display = 'block';
    if (ui.resultImg.nextElementSibling) {
        ui.resultImg.nextElementSibling.style.display = 'none';
    }

    // 2. エラー時の挙動を定義（.jpgがダメなら.jpegを試す）
    ui.resultImg.onerror = function() {
        // 今読み込もうとしたファイルが .jpg だった場合
        if (this.src.endsWith('.jpg')) {
            // .jpeg に書き換えて再トライ
            this.src = `${baseSrc}.jpeg`;
        } 
        // .jpeg もダメだった場合（諦めてプレースホルダーを表示）
        else {
            this.style.display = 'none';
            // 隣にある要素（Image Areaという文字）を表示
            if (this.nextElementSibling) {
                this.nextElementSibling.style.display = 'flex';
            }
        }
    };

    // 3. 最初に .jpg をセットして読み込み開始
    ui.resultImg.src = `${baseSrc}.jpg`;

    switchScreen('result');
}

// 初期化
ui.startBtn.addEventListener('click', startQuiz);