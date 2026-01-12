// グローバル変数
let currentMode = 'self';

// モード選択
function selectMode(mode) {
    currentMode = mode;
    
    // ボタンのアクティブ状態を更新
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.mode-btn').classList.add('active');

    // フォームの表示切替
    if (mode === 'self') {
        document.getElementById('selfMode').classList.remove('hidden');
        document.getElementById('relationshipMode').classList.add('hidden');
    } else {
        document.getElementById('selfMode').classList.add('hidden');
        document.getElementById('relationshipMode').classList.remove('hidden');
    }

    // 結果をリセット
    document.getElementById('resultSection').style.display = 'none';
}

// フォームに戻る
function backToForm() {
    document.getElementById('resultSection').style.display = 'none';
    if (currentMode === 'self') {
        document.getElementById('selfMode').classList.remove('hidden');
    } else {
        document.getElementById('relationshipMode').classList.remove('hidden');
    }
}

// 自己分析処理
function handleSelfAnalysis(event) {
    event.preventDefault();
    
    const data = {
        mbti: document.getElementById('selfMbti').value,
        age: document.getElementById('selfAge').value,
        gender: document.getElementById('selfGender').value,
        city: document.getElementById('selfCity').value
    };

    showLoading();
    
    // ローディング演出のため少し遅延
    setTimeout(() => {
        const resultHtml = generateSelfAnalysis(data);
        showResult(resultHtml);
    }, 1500);
}

// 関係性アドバイス処理
function handleRelationshipAnalysis(event) {
    event.preventDefault();
    
    const data = {
        self: {
            mbti: document.getElementById('selfMbtiRel').value,
            age: document.getElementById('selfAgeRel').value,
            gender: document.getElementById('selfGenderRel').value,
            city: document.getElementById('selfCityRel').value
        },
        partner: {
            mbti: document.getElementById('partnerMbti').value,
            age: document.getElementById('partnerAge').value,
            gender: document.getElementById('partnerGender').value,
            city: document.getElementById('partnerCity').value
        },
        relationshipType: document.getElementById('relationshipType').value
    };

    showLoading();
    
    // ローディング演出のため少し遅延
    setTimeout(() => {
        const resultHtml = generateRelationshipAnalysis(data);
        showResult(resultHtml);
    }, 2000);
}

// ローディング表示
function showLoading() {
    document.getElementById(currentMode === 'self' ? 'selfMode' : 'relationshipMode').classList.add('hidden');
    document.getElementById('loading').style.display = 'block';
}

// 結果表示
function showResult(html) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('resultSection').style.display = 'block';
    document.getElementById('resultContent').innerHTML = html;
}

// 自己分析結果生成
function generateSelfAnalysis(data) {
    const mbtiInfo = MBTI_DATA[data.mbti];
    
    const ageAdvice = getAgeAdvice(parseInt(data.age));
    
    return `
        <div class="result-card">
            <h3>🎯 あなたの性格タイプ: ${data.mbti} - ${mbtiInfo.name}</h3>
            <p><strong>年齢:</strong> ${data.age}歳 | <strong>性別:</strong> ${data.gender} | <strong>居住地:</strong> ${data.city}</p>
            <p>あなたは${mbtiInfo.name}タイプです。${mbtiInfo.traits.join('、')}という特徴があります。</p>
        </div>

        <div class="result-card">
            <h3>💪 あなたの強み</h3>
            <ul>
                ${mbtiInfo.strengths.map(s => `<li>${s}</li>`).join('')}
            </ul>
            <p>${data.age}歳という年齢で、${data.city}での生活経験を通じて、これらの強みをさらに磨いていくことができます。</p>
        </div>

        <div class="result-card">
            <h3>🎓 成長のためのアドバイス</h3>
            <ul>
                ${mbtiInfo.challenges.map(c => `<li>${c}の改善に取り組みましょう</li>`).join('')}
            </ul>
            <p>${data.city}のような環境では、地域コミュニティや趣味のサークルに参加することで、新しい視点を得ることができます。</p>
        </div>

        <div class="result-card">
            <h3>💼 キャリアアドバイス</h3>
            <p>${mbtiInfo.career}</p>
            <p>${ageAdvice}</p>
        </div>

        <div class="result-card">
            <h3>❤️ 人間関係のアドバイス</h3>
            <p>${mbtiInfo.relationship}</p>
            <p>${data.gender === '男性' || data.gender === '女性' ? `${data.gender}として、` : ''}周囲の人々と健全な境界線を保ちながら、深い信頼関係を築いていきましょう。</p>
        </div>
    `;
}

// 関係性分析結果生成
function generateRelationshipAnalysis(data) {
    const selfInfo = MBTI_DATA[data.self.mbti];
    const partnerInfo = MBTI_DATA[data.partner.mbti];
    
    const compatibility = calculateCompatibility(data.self.mbti, data.partner.mbti);
    const strengths = getRelationshipStrengths(data.self.mbti, data.partner.mbti);
    const communicationTips = getCommunicationTips(data);
    const conflicts = getPotentialConflicts(data.self.mbti, data.partner.mbti);
    const growthTips = getGrowthTips(data);
    
    return `
        <div class="result-card">
            <h3>👥 関係性の概要</h3>
            <p><strong>あなた:</strong> ${data.self.mbti} - ${selfInfo.name} (${data.self.age}歳、${data.self.city})</p>
            <p><strong>相手:</strong> ${data.partner.mbti} - ${partnerInfo.name} (${data.partner.age}歳、${data.partner.city})</p>
            <p><strong>関係性:</strong> ${data.relationshipType}</p>
            <div class="compatibility-score">${compatibility}/100</div>
            <p style="text-align: center; color: #667eea; font-weight: bold;">相性スコア</p>
        </div>

        <div class="result-card">
            <h3>✨ この関係の強み</h3>
            ${strengths}
        </div>

        <div class="result-card">
            <h3>💬 効果的なコミュニケーション方法</h3>
            ${communicationTips}
        </div>

        <div class="result-card">
            <h3>⚠️ 注意すべき点</h3>
            ${conflicts}
        </div>

        <div class="result-card">
            <h3>🌱 関係を深めるためのヒント</h3>
            ${growthTips}
        </div>
    `;
}

// 年齢別アドバイス
function getAgeAdvice(age) {
    if (age < 25) {
        return "若い今のうちに、様々な経験を積んで自分の適性を見極めましょう。失敗を恐れず、挑戦することが大切です。";
    } else if (age < 40) {
        return "キャリアの中核を形成する重要な時期です。専門性を高めることに注力し、自分の強みを確立しましょう。";
    } else if (age < 60) {
        return "豊富な経験を活かし、後進の育成やメンターとしての役割も検討してみてください。これまでの知見を次世代に伝えることも価値があります。";
    } else {
        return "長年の経験と知恵を活かし、自分のペースで充実した生活を送りましょう。趣味や社会貢献活動も良い選択肢です。";
    }
}

// 相性スコア計算
function calculateCompatibility(mbti1, mbti2) {
    let score = 0;
    
    // E/I軸
    if (mbti1[0] === mbti2[0]) {
        score += 20;
    } else {
        score += 25; // 補完関係
    }
    
    // S/N軸（重要）
    if (mbti1[1] === mbti2[1]) {
        score += 30;
    } else {
        score += 15;
    }
    
    // T/F軸
    if (mbti1[2] === mbti2[2]) {
        score += 20;
    } else {
        score += 25; // 補完関係
    }
    
    // J/P軸
    if (mbti1[3] === mbti2[3]) {
        score += 15;
    } else {
        score += 20; // 補完関係
    }
    
    return Math.min(score, 100);
}

// 関係性の強み
function getRelationshipStrengths(selfMbti, partnerMbti) {
    const strengths = [];
    
    if (selfMbti[0] !== partnerMbti[0]) {
        strengths.push("外向性と内向性のバランスが取れており、互いに補完し合えます");
    } else if (selfMbti[0] === 'E') {
        strengths.push("両者とも外向的で、活発で楽しい関係を築けます");
    } else {
        strengths.push("両者とも内向的で、深く落ち着いた関係を築けます");
    }
    
    if (selfMbti[1] === partnerMbti[1]) {
        strengths.push("情報の受け取り方が似ており、コミュニケーションがスムーズです");
    }
    
    if (selfMbti[2] !== partnerMbti[2]) {
        strengths.push("論理と感情の両面から物事を見ることができ、バランスの取れた判断が可能です");
    }
    
    if (selfMbti[3] !== partnerMbti[3]) {
        strengths.push("計画性と柔軟性のバランスが取れており、様々な状況に対応できます");
    }
    
    return `<ul>${strengths.map(s => `<li>${s}</li>`).join('')}</ul>`;
}

// コミュニケーションのヒント
function getCommunicationTips(data) {
    const tips = [];
    const selfMbti = data.self.mbti;
    const partnerMbti = data.partner.mbti;
    
    // E/I軸
    if (selfMbti[0] === 'E' && partnerMbti[0] === 'I') {
        tips.push("相手に一人の時間を与え、静かな環境でのコミュニケーションを心がけましょう。押しつけがましくならないよう注意が必要です");
    } else if (selfMbti[0] === 'I' && partnerMbti[0] === 'E') {
        tips.push("相手は会話でエネルギーを得るタイプなので、積極的に対話の時間を作りましょう。自分のペースも大切にしてください");
    }
    
    // T/F軸
    if (selfMbti[2] === 'T' && partnerMbti[2] === 'F') {
        tips.push("相手の感情に配慮した言葉選びを意識しましょう。論理だけでなく共感も大切です");
    } else if (selfMbti[2] === 'F' && partnerMbti[2] === 'T') {
        tips.push("感情だけでなく、具体的な理由や根拠も伝えると相手に伝わりやすいです");
    }
    
    // 関係性別
    const relType = data.relationshipType;
    if (relType === "恋人・パートナー") {
        tips.push("定期的なデートや二人だけの時間を大切にし、お互いの成長をサポートし合いましょう");
    } else if (relType === "友人") {
        tips.push("共通の趣味や関心事を通じて絆を深め、困った時に支え合える関係を築きましょう");
    } else if (relType === "家族") {
        tips.push("家族ならではの深い理解を大切にし、お互いの違いを尊重しましょう");
    } else if (relType === "同僚・上司・部下") {
        tips.push("プロフェッショナルな距離感を保ちつつ、効果的な協力関係を築きましょう");
    }
    
    // 年齢差
    const ageDiff = Math.abs(parseInt(data.self.age) - parseInt(data.partner.age));
    if (ageDiff > 10) {
        tips.push(`年齢差（${ageDiff}歳）による経験や価値観の違いを互いの強みとして活かしましょう。世代間の視点の違いは豊かな学びをもたらします`);
    }
    
    // 地域
    if (data.self.city !== data.partner.city) {
        tips.push(`異なる地域（${data.self.city}と${data.partner.city}）に住んでいるからこそ、定期的な連絡を大切にし、お互いの地域の文化や特性を理解し合いましょう`);
    } else {
        tips.push(`同じ${data.self.city}に住んでいるので、地域のイベントや場所を一緒に楽しみ、共通の思い出を作りましょう`);
    }
    
    return `<ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>`;
}

// 潜在的な対立点
function getPotentialConflicts(selfMbti, partnerMbti) {
    const conflicts = [];
    
    // J/P軸
    if (selfMbti[3] === 'J' && partnerMbti[3] === 'P') {
        conflicts.push("計画性 vs 柔軟性：あなたは計画的ですが、相手は柔軟性を好みます。互いのスタイルを尊重し、バランスを取りましょう");
    } else if (selfMbti[3] === 'P' && partnerMbti[3] === 'J') {
        conflicts.push("柔軟性 vs 計画性：相手は計画的ですが、あなたは柔軟性を好みます。時には計画に従うことも大切です");
    }
    
    // S/N軸
    if (selfMbti[1] === 'S' && partnerMbti[1] === 'N') {
        conflicts.push("現実的 vs 理想的：具体的な事実と抽象的なアイデア、両方の視点を認め合いましょう");
    } else if (selfMbti[1] === 'N' && partnerMbti[1] === 'S') {
        conflicts.push("理想的 vs 現実的：ビジョンと実行可能性のバランスを取ることが重要です");
    }
    
    // T/F軸
    if (selfMbti[2] !== partnerMbti[2]) {
        conflicts.push("意思決定のアプローチの違い：論理と感情、両方を考慮することで、より良い決定ができます");
    }
    
    if (conflicts.length === 0) {
        conflicts.push("大きな対立点は少ないですが、個人差には常に配慮が必要です");
    }
    
    return `<ul>${conflicts.map(c => `<li>${c}</li>`).join('')}</ul>`;
}

// 成長のヒント
function getGrowthTips(data) {
    const tips = [];
    const selfMbti = data.self.mbti;
    const partnerMbti = data.partner.mbti;
    const relType = data.relationshipType;
    
    // MBTI組み合わせ
    if (selfMbti[1] === 'N' && partnerMbti[1] === 'N') {
        tips.push("新しいアイデアや概念について語り合う時間を持ちましょう。哲学的な議論や創造的な活動を一緒に楽しむのも良いでしょう");
    }
    
    if (selfMbti[1] === 'S' && partnerMbti[1] === 'S') {
        tips.push("具体的な体験を共有しましょう。料理、スポーツ、手作業など、五感を使う活動がお勧めです");
    }
    
    if (selfMbti[0] === 'E' && partnerMbti[0] === 'E') {
        tips.push("社交的な活動を一緒に楽しみましょう。パーティーやイベント、グループ活動が絆を深めます");
    }
    
    if (selfMbti[0] === 'I' && partnerMbti[0] === 'I') {
        tips.push("静かで深い対話の時間を大切にしましょう。二人だけの落ち着いた空間で心を開き合えます");
    }
    
    // 関係性別
    if (relType === "恋人・パートナー") {
        tips.push("お互いの愛の言語（言葉、行動、贈り物、時間、スキンシップ）を理解し、相手が喜ぶ方法で愛情を表現しましょう");
        tips.push("将来のビジョンを共有し、共通の目標に向かって進むことで絆が深まります");
    } else if (relType === "友人") {
        tips.push("定期的に連絡を取り合い、お互いの近況を共有しましょう。小さなことでも報告し合える関係が理想です");
    } else if (relType === "家族") {
        tips.push("家族の伝統や思い出を大切にしつつ、新しい思い出も作っていきましょう");
        tips.push("世代や価値観の違いを学びの機会として捉え、互いに尊重し合いましょう");
    } else if (relType === "同僚・上司・部下") {
        tips.push("お互いの強みを活かした協力関係を築き、プロジェクトの成功を共に喜びましょう");
        tips.push("建設的なフィードバックを交換し、共に成長する関係を目指しましょう");
    }
    
    // 地域
    if (data.self.city === data.partner.city) {
        tips.push(`同じ${data.self.city}に住んでいる利点を活かし、地域のイベントや新しい場所を一緒に探索することで絆が深まります`);
    } else {
        tips.push(`お互いの地域（${data.self.city}と${data.partner.city}）を訪問し合い、相手の生活環境を理解することで、より深い関係が築けます`);
    }
    
    return `<ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>`;
}