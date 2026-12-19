// 発達心理学クイズ用追加スクリプト。元の app.js の後に読み込んでください。
// Part 4 の Week 1～6 に第1章～第6章を割り当てます。
const psychologyChapters = {
  "1": {
    "title": "人生への出発",
    "questions": [
      {
        "question": "「こころの発達」について、講義資料で示されている特徴はどれか。",
        "choices": [
          "肉体の発達よりも目に見えやすい",
          "肉体の発達と比較して見えにくいが、大事である",
          "幼児期以降は発達しない",
          "身体的な成長と完全に同じものである"
        ],
        "answer": 1
      },
      {
        "question": "「身体的二重人格状態」とは、どのような状態を指すか。",
        "choices": [
          "母親と子どもが互いに影響し合う状態",
          "母親と子どもが互いに関心を持たない状態",
          "子どもが母親から完全に独立した状態",
          "母親と子どもの身体的特徴が同じになる状態"
        ],
        "answer": 0
      },
      {
        "question": "講義資料において、妊娠に関する人間と動物の違いとして挙げられているものはどれか。",
        "choices": [
          "人間の妊娠は単純な本能だけで説明できる",
          "人間の妊娠には単純な喜びや本能だけでは説明できない側面がある",
          "動物には妊娠に伴う身体的変化がない",
          "人間の妊娠には心理的な意味がない"
        ],
        "answer": 1
      },
      {
        "question": "メラニー・クラインが提唱した「良いおっぱい・悪いおっぱい」は、何に関係する考え方か。",
        "choices": [
          "乳児の世界認識",
          "幼児の言語能力",
          "青年期の自我同一性",
          "成人期の職業選択"
        ],
        "answer": 0
      },
      {
        "question": "「良いおっぱい・悪いおっぱい」に関する説明として適切なものはどれか。",
        "choices": [
          "良いものと悪いものは、最後まで別々の存在として認識される",
          "別々のものだと思っていたものが、同じものだと理解されていく",
          "乳児は対象を一切認識できない",
          "大人には対象の二面性を理解する能力がない"
        ],
        "answer": 1
      },
      {
        "question": "メラニー・クラインの理論に関連して、講義で取り上げられた重要な考え方はどれか。",
        "choices": [
          "不完全さを受け入れること",
          "他者を完全に否定すること",
          "自分以外の存在を認めないこと",
          "対象の一面だけを重視すること"
        ],
        "answer": 0
      },
      {
        "question": "授乳について、講義資料ではどのような意味があると説明されているか。",
        "choices": [
          "栄養を補給するだけの行為",
          "心理的な意味合いも持つ行為",
          "身体の成長とは無関係な行為",
          "社会性を失わせる行為"
        ],
        "answer": 1
      },
      {
        "question": "講義資料で、ほほえみについて説明されている特徴はどれか。",
        "choices": [
          "人間独自の特徴であり、強力な信号となる",
          "人間以外の動物だけに見られる",
          "社会性の発達とは無関係である",
          "相手に敵意を示すための行動である"
        ],
        "answer": 0
      },
      {
        "question": "赤ちゃんについて、講義資料で示されている考え方はどれか。",
        "choices": [
          "赤ちゃんは完全に無力な存在である",
          "赤ちゃんは周囲の世界に何も影響を与えない",
          "赤ちゃんは自分の世界を動かす存在でもある",
          "赤ちゃんは他者との関係を必要としない"
        ],
        "answer": 2
      },
      {
        "question": "赤ちゃんが周囲の環境に働きかける行動として、講義資料で挙げられているものはどれか。",
        "choices": [
          "泣き、ほほえみ、共応",
          "読書、会話、計算",
          "仕事、学習、運動",
          "判断、反省、計画"
        ],
        "answer": 0
      },
      {
        "question": "赤ちゃんが環境との相互作用を通じて育んでいくものはどれか。",
        "choices": [
          "世界への信頼感",
          "他者への不信感だけ",
          "社会からの孤立",
          "自己への無関心"
        ],
        "answer": 0
      },
      {
        "question": "エリクソンは何段階からなる発達段階説を提唱したか。",
        "choices": [
          "4段階",
          "5段階",
          "6段階",
          "8段階"
        ],
        "answer": 3
      },
      {
        "question": "エリクソンの発達段階説において、乳児期の発達課題はどれか。",
        "choices": [
          "自律性 対 恥と疑惑",
          "基本的信頼 対 基本的不信感",
          "自発性 対 罪悪感",
          "勤勉性 対 劣等感"
        ],
        "answer": 1
      },
      {
        "question": "エリクソンの発達段階説において、幼児前期の発達課題はどれか。",
        "choices": [
          "自律性 対 恥と疑惑",
          "基本的信頼 対 基本的不信感",
          "自我同一性の確立 対 拡散",
          "親密性 対 孤立"
        ],
        "answer": 0
      },
      {
        "question": "エリクソンの発達段階説において、幼児後期の発達課題はどれか。",
        "choices": [
          "勤勉性 対 劣等感",
          "自発性 対 罪悪感",
          "基本的信頼 対 基本的不信感",
          "統合性 対 絶望"
        ],
        "answer": 1
      },
      {
        "question": "エリクソンの発達段階説において、児童期の発達課題はどれか。",
        "choices": [
          "親密性 対 孤立",
          "自律性 対 恥と疑惑",
          "勤勉性 対 劣等感",
          "生殖性 対 停滞性"
        ],
        "answer": 2
      },
      {
        "question": "エリクソンの発達段階説において、青年期の発達課題はどれか。",
        "choices": [
          "基本的信頼 対 基本的不信感",
          "自我同一性の確立 対 自我同一性の拡散",
          "自発性 対 罪悪感",
          "統合性 対 絶望"
        ],
        "answer": 1
      },
      {
        "question": "エリクソンの発達段階説において、初期成人期の発達課題はどれか。",
        "choices": [
          "親密性 対 孤立",
          "勤勉性 対 劣等感",
          "自律性 対 恥と疑惑",
          "生殖性 対 停滞性"
        ],
        "answer": 0
      },
      {
        "question": "エリクソンの発達段階説において、成人後期の発達課題はどれか。",
        "choices": [
          "統合性 対 絶望",
          "自発性 対 罪悪感",
          "生殖性（生産性）対 停滞性",
          "基本的信頼 対 基本的不信感"
        ],
        "answer": 2
      },
      {
        "question": "エリクソンの発達段階説において、老年期の発達課題はどれか。",
        "choices": [
          "自我同一性 対 拡散",
          "親密性 対 孤立",
          "勤勉性 対 劣等感",
          "統合性 対 絶望・嫌悪"
        ],
        "answer": 3
      }
    ]
  },
  "2": {
    "title": "人間らしさの獲得",
    "questions": [
      {
        "question": "「個体発達＝系統発達」という考え方に関連する説明として適切なものはどれか。",
        "choices": [
          "個人の発達と人類の進化・発達を関連づけて考える",
          "個人の発達と人類の歴史は完全に無関係である",
          "個体発達は身体的な成長だけを意味する",
          "人間の発達は生まれた時点で終了する"
        ],
        "answer": 0
      },
      {
        "question": "フロイトの発達理論において、口を中心とした欲求が関係する時期はどれか。",
        "choices": [
          "肛門期",
          "口唇期",
          "男根期",
          "潜在期"
        ],
        "answer": 1
      },
      {
        "question": "フロイトの発達理論において、排泄に関係する時期はどれか。",
        "choices": [
          "口唇期",
          "男根期",
          "肛門期",
          "潜在期"
        ],
        "answer": 2
      },
      {
        "question": "エリクソンの発達理論において、乳児期の重要な発達課題はどれか。",
        "choices": [
          "基本的信頼",
          "自我同一性",
          "生殖性",
          "統合性"
        ],
        "answer": 0
      },
      {
        "question": "エリクソンの発達理論において、幼児前期に関係する発達課題はどれか。",
        "choices": [
          "統合性",
          "自立性",
          "親密性",
          "生殖性"
        ],
        "answer": 1
      },
      {
        "question": "ピアジェの発達理論において、乳児期に関係する段階はどれか。",
        "choices": [
          "形式的操作期",
          "具体的操作期",
          "感覚運動期",
          "前操作期"
        ],
        "answer": 2
      },
      {
        "question": "感覚運動期について、適切な説明はどれか。",
        "choices": [
          "感覚と運動を通じて周囲の世界を理解していく",
          "抽象的な理論だけを使って世界を理解する",
          "他者との会話だけで発達する",
          "身体の動きとは無関係に発達する"
        ],
        "answer": 0
      },
      {
        "question": "乳児の発達において、運動と感覚の関係について適切なものはどれか。",
        "choices": [
          "運動と感覚機能は互いに関係しない",
          "運動と感覚機能は結びついている",
          "感覚機能は成人後に初めて発達する",
          "運動機能は感覚機能より常に先に完成する"
        ],
        "answer": 1
      },
      {
        "question": "乳児の発達について、成長の早さや遅れを考える際に重要な視点はどれか。",
        "choices": [
          "すべての子どもは同じ速度で発達する",
          "遅れや早さには個人差がある",
          "早く発達することだけが望ましい",
          "遅れがあれば必ず問題がある"
        ],
        "answer": 1
      },
      {
        "question": "ホスピタリズムについて、講義資料で示されている説明はどれか。",
        "choices": [
          "集団保育に関係する問題",
          "青年期の反抗に関する問題",
          "成人期の職業選択に関する問題",
          "老年期の孤立に関する問題"
        ],
        "answer": 0
      },
      {
        "question": "乳幼児の養育について、講義資料で重要とされているものはどれか。",
        "choices": [
          "スキンシップ",
          "他者との接触を避けること",
          "常に一人で過ごさせること",
          "身体的な関わりを減らすこと"
        ],
        "answer": 0
      },
      {
        "question": "講義資料で、3歳までの保育について示されている考え方はどれか。",
        "choices": [
          "毎日必ず保育者を変える",
          "同じ保育者が関わることが望ましい",
          "保育者との関わりをなくす",
          "集団での生活だけを重視する"
        ],
        "answer": 1
      },
      {
        "question": "乳児の遊びについて、講義資料で示されている発達の流れはどれか。",
        "choices": [
          "イメージからリアルへ",
          "リアルからイメージへ",
          "言語から運動へ",
          "抽象から具体へ"
        ],
        "answer": 1
      },
      {
        "question": "乳児の遊びにおける初期の特徴として、講義資料で示されているものはどれか。",
        "choices": [
          "視覚、触覚、自分への好奇心",
          "抽象的な思考",
          "社会的なルールの理解",
          "複雑な言語表現"
        ],
        "answer": 0
      },
      {
        "question": "乳児が周囲の人の行動をまねることについて、講義資料ではどのように扱われているか。",
        "choices": [
          "新しい経験の獲得につながる発達の一つ",
          "発達を妨げるだけの行動",
          "言語発達とは無関係な行動",
          "成人期にしか見られない行動"
        ],
        "answer": 0
      },
      {
        "question": "「喃語」とは何か。",
        "choices": [
          "赤ちゃんが発する「ウーウー」などの声",
          "赤ちゃんが書く文字",
          "赤ちゃんが行う複雑な計算",
          "赤ちゃんが理解する社会のルール"
        ],
        "answer": 0
      },
      {
        "question": "「三項関係」を構成する三つの要素はどれか。",
        "choices": [
          "母親、父親、教師",
          "養育者、子ども、もの自体",
          "子ども、友人、学校",
          "自分、社会、文化"
        ],
        "answer": 1
      },
      {
        "question": "「相貌知覚」とは何か。",
        "choices": [
          "音を聞き分ける能力",
          "顔を見る・認識する能力",
          "文字を読む能力",
          "身体の動きを調整する能力"
        ],
        "answer": 1
      },
      {
        "question": "講義資料において、8か月頃の社会性の発達として挙げられているものはどれか。",
        "choices": [
          "母親への執着と人見知り",
          "抽象的な思考の完成",
          "他人の心を完全に理解すること",
          "社会的なルールの習得"
        ],
        "answer": 0
      },
      {
        "question": "講義資料で示されている感情発達の流れに含まれないものはどれか。",
        "choices": [
          "原始的感情",
          "愛情・同情",
          "自我感情",
          "職業意識"
        ],
        "answer": 3
      }
    ]
  },
  "3": {
    "title": "三つ子の魂",
    "questions": [
      {
        "question": "第3章で扱われる幼児期の年齢として、講義資料に示されているものはどれか。",
        "choices": [
          "0～2歳",
          "3～6歳",
          "6～11歳",
          "11～18歳"
        ],
        "answer": 1
      },
      {
        "question": "自律と反抗の関係について、講義資料の説明に最も近いものはどれか。",
        "choices": [
          "自律と反抗は無関係である",
          "反抗は自律を妨げるだけである",
          "反抗と自律は裏返しの関係にある",
          "反抗は青年期にのみ生じる"
        ],
        "answer": 2
      },
      {
        "question": "「自律」とは、どのようなことを指すか。",
        "choices": [
          "他人の指示に従うこと",
          "自分で自分を統制し、方向付けること",
          "他人との関係を避けること",
          "欲求をすべて満たすこと"
        ],
        "answer": 1
      },
      {
        "question": "「メタ認知」とは、どのような能力か。",
        "choices": [
          "自分の身体能力を高める能力",
          "自分の記憶を完全に保存する能力",
          "自分自身の認知や行動を客観的に捉える能力",
          "他人の行動を模倣する能力"
        ],
        "answer": 2
      },
      {
        "question": "「主我」と「客我」の説明として適切なものはどれか。",
        "choices": [
          "主我は見る自分、客我は見られる自分",
          "主我は他人、客我は自分",
          "主我は身体、客我は環境",
          "主我と客我は同じ意味である"
        ],
        "answer": 0
      },
      {
        "question": "幼児期における反抗の発達的な意味として、適切なものはどれか。",
        "choices": [
          "自我の芽生えを促進する",
          "知的発達を完全に停止させる",
          "他人への関心をなくす",
          "社会性を必ず失わせる"
        ],
        "answer": 0
      },
      {
        "question": "フロイトの発達理論において、3～6歳頃に該当する段階はどれか。",
        "choices": [
          "口唇期",
          "肛門期",
          "男根期",
          "潜在期"
        ],
        "answer": 2
      },
      {
        "question": "フロイトの男根期に関連する重要な概念はどれか。",
        "choices": [
          "エディプス・コンプレックス",
          "基本的信頼感",
          "勤勉性",
          "親密性"
        ],
        "answer": 0
      },
      {
        "question": "エディプス・コンプレックスについて、講義資料に示された説明に近いものはどれか。",
        "choices": [
          "子どもが友人との競争を避けること",
          "男の子が父親に敵意を持ち、母親を自分の側に引きつけようとすること",
          "子どもが学校で勤勉になること",
          "子どもが親から完全に独立すること"
        ],
        "answer": 1
      },
      {
        "question": "エリクソンの発達段階説で、幼児後期の発達課題はどれか。",
        "choices": [
          "基本的信頼 対 基本的不信感",
          "自律性 対 恥と疑惑",
          "自発性 対 罪悪感",
          "勤勉性 対 劣等感"
        ],
        "answer": 2
      },
      {
        "question": "ピアジェの発達理論において、3～6歳頃に該当する段階はどれか。",
        "choices": [
          "感覚運動期",
          "前操作期",
          "具体的操作期",
          "形式的操作期"
        ],
        "answer": 1
      },
      {
        "question": "前操作期の子どもの特徴として、適切なものはどれか。",
        "choices": [
          "抽象的な論理的思考が完全にできる",
          "感覚と運動だけで世界を理解する",
          "象徴的な思考が発達する一方、論理的操作には限界がある",
          "他人の視点を常に正確に理解できる"
        ],
        "answer": 2
      },
      {
        "question": "「社会化」とは、どのような過程を指すか。",
        "choices": [
          "社会から離れて生活する過程",
          "社会のルールや価値観を身につける過程",
          "身体能力だけを高める過程",
          "自分の欲求だけを優先する過程"
        ],
        "answer": 1
      },
      {
        "question": "講義資料で、3～6歳頃に身につける社会の基本ルールとして挙げられているものはどれか。",
        "choices": [
          "食べることや排泄すること",
          "職業を選択すること",
          "結婚生活を営むこと",
          "社会的地位を獲得すること"
        ],
        "answer": 0
      },
      {
        "question": "講義資料では、家族は社会との関係においてどのように位置づけられているか。",
        "choices": [
          "社会から独立した最後の段階",
          "社会を経験する第1段階",
          "学校教育を終えた後の段階",
          "職業生活を始める段階"
        ],
        "answer": 1
      },
      {
        "question": "幼児期のしつけについて、講義資料の説明に近いものはどれか。",
        "choices": [
          "青年期には一切影響しない",
          "青年期に再検討されることがある",
          "幼児期に完成し変更されない",
          "学校だけで行われるべきである"
        ],
        "answer": 1
      },
      {
        "question": "講義資料における「安全基地としての母」の役割として、最も適切なものはどれか。",
        "choices": [
          "子どもの探索や独立を支える安心できる存在",
          "子どもの行動をすべて制限する存在",
          "子どもの友人関係を代わりに作る存在",
          "子どもの自律を妨げる存在"
        ],
        "answer": 0
      },
      {
        "question": "黒丸のプレイルームでの独立行動の分類において、Aは何を示すか。",
        "choices": [
          "母から独立できる",
          "ほとんど独立できない",
          "家でもプレイルームでも独立できない",
          "母親と常に一緒にいる"
        ],
        "answer": 0
      },
      {
        "question": "幼児期の性の分化について、講義資料の説明に近いものはどれか。",
        "choices": [
          "男女の性質は完全に二分される",
          "男女の区別は割合の問題として捉えられる",
          "男性と女性の性質は一切共通しない",
          "性の分化は学童期にのみ起こる"
        ],
        "answer": 1
      },
      {
        "question": "幼児期の子育てについて、講義資料で重要とされている考え方はどれか。",
        "choices": [
          "子どもには女性原理が不要である",
          "子育てには女性原理が大事である",
          "子育ては知識の伝達だけで十分である",
          "子どもは社会との関係を持つ必要がない"
        ],
        "answer": 1
      }
    ]
  },
  "4": {
    "title": "ホモ・ディスケンス（学ぶ人）",
    "questions": [
      {
        "question": "「ホモ・ディスケンス」の意味として正しいものはどれか。",
        "choices": [
          "働く人",
          "遊ぶ人",
          "学ぶ人",
          "考える人"
        ],
        "answer": 2
      },
      {
        "question": "第4章で扱われる学童期の年齢として、講義資料に示されているものはどれか。",
        "choices": [
          "0～3歳",
          "3～6歳",
          "6～11歳",
          "18～25歳"
        ],
        "answer": 2
      },
      {
        "question": "学童期における重要な発達課題として、最も適切なものはどれか。",
        "choices": [
          "基本的な文化の習得",
          "親からの完全な独立",
          "職業の選択",
          "老いの受容"
        ],
        "answer": 0
      },
      {
        "question": "講義資料における「文化」の説明として適切なものはどれか。",
        "choices": [
          "世界にまとまりと意味を与えるもの",
          "個人の身体能力だけを表すもの",
          "社会から独立した個人的な趣味",
          "生まれつき決まっている性格"
        ],
        "answer": 0
      },
      {
        "question": "心身の安定が学童期の発達に与える影響として、適切なものはどれか。",
        "choices": [
          "知的発達を促す",
          "社会性を失わせる",
          "運動能力を必ず低下させる",
          "学習への関心をなくす"
        ],
        "answer": 0
      },
      {
        "question": "講義資料で、握力と関連づけて説明されている能力はどれか。",
        "choices": [
          "文字を書く力",
          "音楽を聴く力",
          "他人の感情を読む力",
          "抽象的な概念を考える力"
        ],
        "answer": 0
      },
      {
        "question": "日本の学童について、講義資料で指摘されている問題はどれか。",
        "choices": [
          "知育への偏重",
          "遊びへの偏重",
          "社会性への偏重",
          "身体活動への偏重"
        ],
        "answer": 0
      },
      {
        "question": "学童期における個性の形成に重要なものとして挙げられているのはどれか。",
        "choices": [
          "遊びや友人との交流",
          "一人で勉強することだけ",
          "親からの指示に従うことだけ",
          "競争に勝つことだけ"
        ],
        "answer": 0
      },
      {
        "question": "遊びの本質として、講義資料で取り上げられているものはどれか。",
        "choices": [
          "社会ルールの獲得",
          "他人との関係の遮断",
          "知識の暗記",
          "身体的成長の停止"
        ],
        "answer": 0
      },
      {
        "question": "子どもが遊びを通じて学ぶこととして、適切なものはどれか。",
        "choices": [
          "他人との協力方法",
          "他人を避ける方法",
          "規則を無視する方法",
          "自分の欲求だけを優先する方法"
        ],
        "answer": 0
      },
      {
        "question": "遊びが子どもの発達に与える影響として、講義資料に示されているものはどれか。",
        "choices": [
          "想像力を伸ばす",
          "記憶力を必ず低下させる",
          "他人への関心をなくす",
          "社会ルールを忘れさせる"
        ],
        "answer": 0
      },
      {
        "question": "学齢期における学校生活と家庭生活の関係について、正しいものはどれか。",
        "choices": [
          "両者は完全に独立している",
          "学校生活は家庭生活とつながっている",
          "家庭生活は学校生活に影響しない",
          "学校生活だけが発達を決定する"
        ],
        "answer": 1
      },
      {
        "question": "講義資料で、発達上の節目として挙げられている年齢の組み合わせはどれか。",
        "choices": [
          "1歳と5歳",
          "2歳と10歳",
          "3歳と7歳",
          "6歳と12歳"
        ],
        "answer": 2
      },
      {
        "question": "学童期において、家庭生活で重要とされているものはどれか。",
        "choices": [
          "安心感のある生活",
          "常に競争する環境",
          "親との関係をなくすこと",
          "学校の成績だけを重視すること"
        ],
        "answer": 0
      },
      {
        "question": "フロイトの発達理論において、学童期に該当する段階はどれか。",
        "choices": [
          "口唇期",
          "男根期",
          "潜在期",
          "性器期"
        ],
        "answer": 2
      },
      {
        "question": "フロイトの潜在期の特徴として、講義資料に示されているものはどれか。",
        "choices": [
          "性的興味の低下",
          "性的興味の急激な高まり",
          "基本的信頼感の形成",
          "自我同一性の確立"
        ],
        "answer": 0
      },
      {
        "question": "エリクソンの発達段階説における学童期の課題はどれか。",
        "choices": [
          "自律性 対 恥と疑惑",
          "自発性 対 罪悪感",
          "勤勉性 対 劣等感",
          "親密性 対 孤立"
        ],
        "answer": 2
      },
      {
        "question": "エリクソンの学童期の発達課題において、勤勉性が十分に育たない場合に関係するものはどれか。",
        "choices": [
          "基本的不信感",
          "劣等感",
          "孤立",
          "停滞性"
        ],
        "answer": 1
      },
      {
        "question": "講義資料で、ピアジェの学童期の発達について説明されているものはどれか。",
        "choices": [
          "感覚運動期",
          "前操作期",
          "具体的操作期",
          "形式的操作期"
        ],
        "answer": 2
      },
      {
        "question": "学童期の子どもの問題行動について、講義資料の説明に最も近いものはどれか。",
        "choices": [
          "すべて重大な問題として扱うべきである",
          "必ず将来の問題につながる",
          "過度に重大視しなくてもよい場合がある",
          "問題行動は発達と無関係である"
        ],
        "answer": 2
      }
    ]
  },
  "5": {
    "title": "人間性の開花",
    "questions": [
      {
        "question": "教科書では、思春期をおよそ何歳から何歳までの時期としているか。",
        "choices": [
          "5歳から10歳",
          "11歳から18歳",
          "18歳から25歳",
          "25歳から30歳"
        ],
        "answer": 1
      },
      {
        "question": "青年期を二つに分けた場合、青年前期に当たる年齢はどれか。",
        "choices": [
          "5歳から10歳",
          "11歳から14歳",
          "15歳から18歳",
          "20歳から25歳"
        ],
        "answer": 2
      },
      {
        "question": "青年後期に当たる年齢として、教科書で示されているものはどれか。",
        "choices": [
          "11歳から14歳",
          "15歳から18歳",
          "18歳から22歳",
          "25歳から30歳"
        ],
        "answer": 2
      },
      {
        "question": "思春期に見られる特徴として、最も適切なものはどれか。",
        "choices": [
          "身体や心に大きな変化が生じる",
          "身体の成長が完全に止まる",
          "他者との関係を必要としなくなる",
          "学習能力が失われる"
        ],
        "answer": 0
      },
      {
        "question": "思春期に起こる身体的な変化に関係するものはどれか。",
        "choices": [
          "第二次性徴",
          "老化現象",
          "運動機能の消失",
          "感覚機能の衰退"
        ],
        "answer": 0
      },
      {
        "question": "青年期という言葉を使う際に、注意すべきことはどれか。",
        "choices": [
          "すべての人が同じ年齢で青年期を終える",
          "青年期の年齢区分には個人差や社会的背景が関係する",
          "青年期は身体的成長だけを指す",
          "青年期は小学校入学前の時期を指す"
        ],
        "answer": 1
      },
      {
        "question": "青年期における心理的な特徴として適切なものはどれか。",
        "choices": [
          "自分自身について考える機会が増える",
          "他人の考えを一切気にしなくなる",
          "自分の将来について考えなくなる",
          "感情の変化が完全になくなる"
        ],
        "answer": 0
      },
      {
        "question": "青年期における親子関係について、適切な説明はどれか。",
        "choices": [
          "親子関係は必ず悪化する",
          "親から完全に独立することだけが重要である",
          "自立に向かうなかで親子関係が変化する",
          "親の考えを常にそのまま受け入れる"
        ],
        "answer": 2
      },
      {
        "question": "青年期に見られる親への反発や反抗は、何と関係していると考えられるか。",
        "choices": [
          "自立への欲求",
          "身体機能の低下",
          "記憶力の消失",
          "社会的関心の消失"
        ],
        "answer": 0
      },
      {
        "question": "青年期における友人関係の特徴として適切なものはどれか。",
        "choices": [
          "友人関係は発達に影響しない",
          "友人との関係を通して自分の考えや価値観を形成する",
          "友人関係は幼児期だけに重要である",
          "友人との交流は自立を妨げるだけである"
        ],
        "answer": 1
      },
      {
        "question": "青年期における自己理解について、適切なものはどれか。",
        "choices": [
          "自分の性格や能力、価値観などを考える",
          "自分について考える必要がなくなる",
          "他者との比較だけで自分を決定する",
          "自分の過去をすべて忘れる"
        ],
        "answer": 0
      },
      {
        "question": "青年期に将来の進路について考えることが重要なのはなぜか。",
        "choices": [
          "社会との関わりを持たなくてよくなるから",
          "自分の生き方や社会での役割を考える機会になるから",
          "身体の成長を止めるため",
          "他者の意見を聞かなくてよくなるから"
        ],
        "answer": 1
      },
      {
        "question": "青年期における性的な関心や意識について、適切なものはどれか。",
        "choices": [
          "発達とは無関係である",
          "身体的・心理的な発達と関係している",
          "成人になってから初めて生じる",
          "すべての人に同じ形で現れる"
        ],
        "answer": 1
      },
      {
        "question": "青年期における身体的な発達について、教科書の説明に合致するものはどれか。",
        "choices": [
          "身体的な発達は幼児期で完全に終了する",
          "身体の成長と心理的な発達は無関係である",
          "身体の成長には個人差がある",
          "男女の身体的な発達には違いがない"
        ],
        "answer": 2
      },
      {
        "question": "青年期の発達を考えるうえで重要な視点はどれか。",
        "choices": [
          "身体面だけを考える",
          "心理面だけを考える",
          "身体面・心理面・社会面を総合的に考える",
          "年齢だけで発達を判断する"
        ],
        "answer": 2
      },
      {
        "question": "青年期における自立の説明として適切なものはどれか。",
        "choices": [
          "他者との関係をすべて断つこと",
          "自分で考え、判断し、行動する力を身につけること",
          "周囲の人の指示に必ず従うこと",
          "社会的な責任を避けること"
        ],
        "answer": 1
      },
      {
        "question": "青年期における価値観の形成について、適切な説明はどれか。",
        "choices": [
          "家庭環境だけで完全に決まる",
          "友人や社会との関わりなどを通じて形成される",
          "成人後には変化しない",
          "身体的な成長とは関係がない"
        ],
        "answer": 1
      },
      {
        "question": "青年期における不安や葛藤について、適切なものはどれか。",
        "choices": [
          "発達において一切生じない",
          "将来や自分自身について考えるなかで生じることがある",
          "必ず病気を意味する",
          "すべての人に同じ原因で生じる"
        ],
        "answer": 1
      },
      {
        "question": "青年期の発達を理解する際に、社会や文化を考慮する必要があるのはなぜか。",
        "choices": [
          "青年期の過ごし方や社会的役割は社会によって異なるため",
          "どの社会でも青年期の特徴は完全に同じだから",
          "社会環境は発達に影響しないため",
          "文化によって身体の仕組みが変化するため"
        ],
        "answer": 0
      },
      {
        "question": "青年期を理解するうえで、最も適切な考え方はどれか。",
        "choices": [
          "身体の成長だけを見れば十分である",
          "年齢だけで発達の程度を決める",
          "心理的・社会的な変化も含めて考える",
          "青年期には個人差が存在しない"
        ],
        "answer": 2
      }
    ]
  },
  "6": {
    "title": "人生本番への関所",
    "questions": [
      {
        "question": "教科書では、青年後期をどのような年齢の時期として扱っているか。",
        "choices": [
          "5歳から10歳",
          "11歳から14歳",
          "18歳から22歳",
          "35歳から45歳"
        ],
        "answer": 2
      },
      {
        "question": "教科書で扱われている「成人前期」とは、どのような時期か。",
        "choices": [
          "幼児期に当たる時期",
          "成人としての生活や社会的役割を担い始める時期",
          "身体の成長が始まる時期",
          "老年期に当たる時期"
        ],
        "answer": 1
      },
      {
        "question": "成人期の発達を考える際に重要な視点はどれか。",
        "choices": [
          "身体的な発達だけを考える",
          "心理的・社会的な役割の変化も考える",
          "学習や経験は関係ないと考える",
          "成人後は発達が完全に終了すると考える"
        ],
        "answer": 1
      },
      {
        "question": "成人期における社会的な役割として適切なものはどれか。",
        "choices": [
          "仕事や家庭などに関わる役割",
          "遊びだけを中心とする役割",
          "他者との関係を持たない役割",
          "社会から離れる役割"
        ],
        "answer": 0
      },
      {
        "question": "成人期における職業生活の意味として適切なものはどれか。",
        "choices": [
          "収入を得ることだけに限定される",
          "社会との関わりや自己実現にもつながる",
          "心理的な発達には影響しない",
          "人間関係を必要としない"
        ],
        "answer": 1
      },
      {
        "question": "成人期における結婚や家庭生活について、適切な説明はどれか。",
        "choices": [
          "すべての人が同じ時期に結婚する",
          "人生の選択や社会的な環境と関係する",
          "発達とは無関係である",
          "結婚すれば心理的な問題はなくなる"
        ],
        "answer": 1
      },
      {
        "question": "成人期における親としての役割について、適切なものはどれか。",
        "choices": [
          "子どもの成長に関わる責任を担う",
          "子どもの発達に関わる必要はない",
          "親になると学習する必要がなくなる",
          "子どもの自立を妨げることだけが役割である"
        ],
        "answer": 0
      },
      {
        "question": "成人期における人間関係の特徴として適切なものはどれか。",
        "choices": [
          "家族との関係だけが重要になる",
          "職場や地域など、多様な人間関係が形成される",
          "人間関係は発達に影響しない",
          "他者との関係は必ず減少する"
        ],
        "answer": 1
      },
      {
        "question": "成人期における責任について、適切な説明はどれか。",
        "choices": [
          "自分の行動や社会的役割に対する責任が求められる",
          "他者にすべての責任を任せる",
          "責任を持つ必要がなくなる",
          "責任は子どもにだけ求められる"
        ],
        "answer": 0
      },
      {
        "question": "成人期において、仕事や家庭などの複数の役割を担うことについて適切なものはどれか。",
        "choices": [
          "役割が増えることは一切ない",
          "役割の間で調整が必要になることがある",
          "すべての役割は同じ性質を持つ",
          "役割の違いは心理面に影響しない"
        ],
        "answer": 1
      },
      {
        "question": "成人期の発達に影響を与えるものとして適切なものはどれか。",
        "choices": [
          "これまでの経験や生活環境",
          "生まれたときの身体的特徴だけ",
          "年齢だけ",
          "学校教育だけ"
        ],
        "answer": 0
      },
      {
        "question": "成人期における学習について、適切な説明はどれか。",
        "choices": [
          "成人になると学習能力は完全になくなる",
          "成人後も経験や学習を通じて発達する",
          "学習は子どもにしか必要ない",
          "成人期の学習は身体の成長だけを目的とする"
        ],
        "answer": 1
      },
      {
        "question": "成人期における心理的な発達について、適切なものはどれか。",
        "choices": [
          "成人後は心理的な変化が起こらない",
          "生活上の経験や人間関係を通じて変化する",
          "年齢が同じなら全員同じ発達をする",
          "社会的な環境とは無関係である"
        ],
        "answer": 1
      },
      {
        "question": "成人期の生活を考えるうえで、個人差が重要なのはなぜか。",
        "choices": [
          "人によって経験や生活環境、選択が異なるため",
          "すべての人の人生は同じ順序で進むため",
          "成人期には選択の余地がないため",
          "年齢だけで人生の内容が決まるため"
        ],
        "answer": 0
      },
      {
        "question": "成人期における社会との関わりについて、適切なものはどれか。",
        "choices": [
          "社会との関係は発達に影響しない",
          "仕事や地域活動などを通じて社会と関わる",
          "成人期には社会的な役割がなくなる",
          "社会との関係は幼児期だけに重要である"
        ],
        "answer": 1
      },
      {
        "question": "人生の各段階を理解するうえで重要な考え方はどれか。",
        "choices": [
          "各段階は完全に独立している",
          "それまでの発達や経験が後の人生にも関係する",
          "成人期以降は発達を考える必要がない",
          "すべての人が同じ発達経路をたどる"
        ],
        "answer": 1
      },
      {
        "question": "成人期における生活上の変化について、適切な説明はどれか。",
        "choices": [
          "仕事や家庭などの状況によって変化する",
          "一度決まれば一生変化しない",
          "心理的な発達には影響しない",
          "すべての人に同じ変化が起こる"
        ],
        "answer": 0
      },
      {
        "question": "成人期の人間関係を考える際に、重要なものはどれか。",
        "choices": [
          "他者との協力や相互理解",
          "他者との関係を避けること",
          "自分の考えだけを押し通すこと",
          "人間関係をすべて同じものとして扱うこと"
        ],
        "answer": 0
      },
      {
        "question": "ピアジェの認知発達理論において、抽象的な思考が可能になる段階はどれか。",
        "choices": [
          "感覚運動期",
          "前操作期",
          "具体的操作期",
          "形式的操作期"
        ],
        "answer": 3
      },
      {
        "question": "人生の発達を考える際に、最も適切な考え方はどれか。",
        "choices": [
          "発達は子ども時代だけに起こる",
          "成人後は発達が完全に止まる",
          "人間は生涯にわたって変化・発達する",
          "発達は身体面だけで決まる"
        ],
        "answer": 2
      }
    ]
  }
};
for (const [week, chapter] of Object.entries(psychologyChapters)) {
  partWords[4][week] = chapter.questions.map((q, index) => ({
    en: `psychology_ch${week}_q${index+1}`,
    jp: q.question,
    choices: q.choices.slice(),
    answer: q.choices[q.answer],
    answerIndex: q.answer
  }));
}
// 元の画面・ナビゲーションを活かすため、Part 4 の出題時だけ関数を差し替えます。
const originalShowQuestion = showQuestion;
const originalStartQuiz = startQuiz;
const originalNextQuestion = nextQuestion;
const originalShowResult = showResult;
let psychologyAnswered = false;

startQuiz = function () {
  if (selectedPart !== 4) return originalStartQuiz();
  const countInput = document.getElementById('questionCount');
  const count = Math.min(20, Math.max(1, Number(countInput.value) || 20));
  countInput.value = count;
  clearInterval(timer);
  quizList = shuffle(words.slice()).slice(0,count);
  currentIndex = 0; correctCount = 0;
  document.getElementById('settingsArea').style.display = 'none';
  document.getElementById('quizArea').style.display = 'block';
  document.getElementById('progressArea').style.display = 'block';
  document.getElementById('totalNum').textContent = quizList.length;
  showQuestion();
  timeLeft = Math.max(1,Number(document.getElementById('timeLimit').value)||30);
  startTimer();
};

showQuestion = function(mode) {
  if(selectedPart !== 4) return originalShowQuestion(mode);
  const q = quizList[currentIndex];
  if(!q) return;
  psychologyAnswered = false;
  document.getElementById('nowNum').textContent = currentIndex+1;
  const box=document.getElementById('question');
  box.replaceChildren();
  const text=document.createElement('span');text.className='question-main';text.textContent=q.jp;
  box.appendChild(text);
  const key='psychologyPins';
  const pins=JSON.parse(localStorage.getItem(key)||'[]');
  const pin=document.createElement('button');pin.type='button';pin.className='toggle-fusen-btn';
  const renderPin=()=>{pin.textContent=pins.includes(q.en)?'📌 付箋を外す':'付箋をつける';};
  renderPin();pin.addEventListener('click',()=>{
    const index=pins.indexOf(q.en);
    if(index<0)pins.push(q.en);else pins.splice(index,1);
    localStorage.setItem(key,JSON.stringify(pins));renderPin();
  });box.appendChild(pin);
  const area=document.getElementById('choices');area.replaceChildren();
  q.choices.forEach((choice,i)=>{
    const b=document.createElement('button');b.type='button';b.className='choice-btn';
    b.textContent=['①','②','③','④'][i]+' '+choice;
    b.addEventListener('click',()=>{
      if(psychologyAnswered)return;
      psychologyAnswered=true;
      [...area.children].forEach((button,j)=>{
        button.disabled=true;
        if(j===q.answerIndex)button.style.backgroundColor='#c9f5d4';
        if(j===i && i!==q.answerIndex)button.style.backgroundColor='#ffd6d6';
      });
      nextQuestion(i===q.answerIndex);
    });area.appendChild(b);
  });
};

nextQuestion = function(isCorrect) {
  if(selectedPart!==4)return originalNextQuestion(isCorrect);
  if(psychologyAnswered && document.getElementById('nextBtn').style.display==='block')return;
  psychologyAnswered=true;
  clearInterval(timer);
  if(isCorrect)correctCount++;
  const judge=document.getElementById('judge');
  const q=quizList[currentIndex];
  judge.textContent=isCorrect?'〇':`× 正解：${['①','②','③','④'][q.answerIndex]} ${q.answer}`;
  judge.className=isCorrect?'correct show':'wrong show';
  const status=JSON.parse(localStorage.getItem('psychologyStatus')||'{}');
  status[q.en]=!!isCorrect;
  localStorage.setItem('psychologyStatus',JSON.stringify(status));
  document.querySelectorAll('#choices .choice-btn').forEach((button,i)=>{
    button.disabled=true;
    if(i===q.answerIndex)button.style.backgroundColor='#c9f5d4';
  });
  document.getElementById('nextBtn').style.display='block';
};

showResult = function() {
  if(selectedPart!==4)return originalShowResult();
  document.getElementById('quizArea').style.display='none';
  document.getElementById('progressArea').style.display='none';
  const result=document.getElementById('resultArea');result.style.display='block';
  const rate=quizList.length?Math.round(correctCount/quizList.length*100):0;
  localStorage.setItem(`part4_week${selectedWeek}_rate`,String(rate));
  result.replaceChildren();
  const h=document.createElement('h2');h.textContent=`第${selectedWeek}章 結果`;
  const p=document.createElement('p');p.textContent=`正解数：${correctCount} / ${quizList.length}（正答率：${rate}%）`;
  const btn=document.createElement('button');btn.className='result-btn';btn.textContent='スタート画面に戻る';
  btn.addEventListener('click',returnToStart);
  result.append(h,p,btn);
};

if(selectedPart===4 && selectedWeek>=1 && selectedWeek<=6){
  const title=document.querySelector('#settingsArea h2');
  if(title)title.textContent=`第${selectedWeek}章 ${psychologyChapters[selectedWeek].title} 四択クイズ`;
  words.length=0;words.push(...partWords[4][selectedWeek]);
  const input=document.getElementById('questionCount');
  if(input){input.max='20';if(Number(input.value)>20)input.value='20';}
}
