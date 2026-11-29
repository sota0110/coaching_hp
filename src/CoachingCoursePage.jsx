import React from 'react';
import { LineLink, TextLink } from './CallToAction';
import SalonPhoto from './SalonPhoto';
import schedule from './course-schedule.json';
import { localUrl } from './paths';
import { therapyInquiryPath } from './site-config';

function courseMonth(date) {
  return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月`;
}

function BeginnerSchedule() {
  return (
    <section id="course-schedule" className="gentle-callout">
      <h2>初級コースの開催概要</h2>
      <h3>第{schedule.cohort}期・{courseMonth(new Date(schedule.dates[0]))}スタート</h3>
      <p>全{schedule.dates.length}回・対面グループ講座</p>
      <dl className="service-facts course-facts">
        <div><dt>開催日程</dt><dd>
          <ol className="course-dates">
            {schedule.dates.map((isoDate, index) => {
              const date = new Date(isoDate);
              const weekday = '日月火水木金土'[date.getUTCDay()];
              return (
                <li key={isoDate}>
                  <span>第{index + 1}回</span>
                  <time dateTime={isoDate}>{courseMonth(date)}{date.getUTCDate()}日（{weekday}）</time>
                </li>
              );
            })}
          </ol>
        </dd></div>
        <div><dt>開催時間</dt><dd>全日程 {schedule.startTime}〜{schedule.endTime}</dd></div>
        <div><dt>開催場所</dt><dd>東京都渋谷区代々木の自宅サロン</dd></div>
        <div><dt>定員</dt><dd>3名</dd></div>
      </dl>
      <p className="small-note">※開催場所の詳しい住所は、防犯上の理由からお申し込みいただいた方に個別にお知らせしています。</p>
      <h3>お休みの場合もご安心ください</h3>
      <p>やむを得ずお休みされる場合は、オンライン教材と講座当日の録画をお届けします。</p>
      <p>また、参加される皆さんの日程が合えば、開催日を調整することも可能です。</p>
      <p className="small-note">※上記は第{schedule.cohort}期の日程です。今後の募集時には、開催日程を最新のものに更新します。</p>
    </section>
  );
}

export default function CoachingCoursePage() {
  return (
    <div className="editorial-page coaching-course-page">
      <header className="course-opening">
        <div className="course-intro">
          <p className="section-kicker">自分を整え、人を癒す</p>
          <h2>心と身体の仕組みを知り、自分らしく幸せに生きる力を育てる</h2>
          <p className="intro-paragraph">悩みがあるから学ぶのではなく、これからの人生をもっと豊かにするために、自分を知る。</p>
          <div className="action-group">
            <a className="action-button" href="#beginner-course">初級コースについて見る</a>
            <LineLink>公式LINEで募集案内を受け取る</LineLink>
          </div>
        </div>
        <SalonPhoto scene="small-group-workshop"/>
      </header>
      <div className="course-introduction">
        <p>自分の心の仕組みや身体の働きを知り、自分に合った心の整え方を身につけてみませんか？</p>
        <p>この講座では、心理学・コーチング・セラピーなどの学びを通して、自分自身を理解し、心と身体を整える方法を実践的に学んでいきます。</p>
        <p>自分を整えることは、自分自身の幸せだけでなく、子どもやパートナー、家族、職場など、周りの人との関係にもつながっていきます。</p>
        <p>まずは自分を大切にすることから。そして、その学びを大切な人との関わりにも広げていく。</p>
        <p>一度きりの人生を、もっと自分らしく、心地よく歩んでいくための学びです。</p>
      </div>
      <nav id="course-levels" className="topic-links" aria-label="講座のご案内">
        <a href="#course-schedule">初級の開催日程</a>
        <a href="#course-fees">受講料</a>
        <a href="#course-voices">受講生さんのご感想</a>
        <a href="#advanced-course">中上級コース</a>
      </nav>

      <section>
        <h2>このようなことはありませんか？</h2>
        <ul className="concern-list">
          <li>ついイライラしたり、感情に振り回されたりしてしまう</li>
          <li>物事を考えすぎて、頭の中がぐるぐるしてしまう</li>
          <li>周りの人を優先して、自分の気持ちを後回しにしてしまう</li>
          <li>自分に自信を持ち、もっと自分らしく生きたい</li>
          <li>子どもやパートナーとの関係を、より心地よいものにしたい</li>
          <li>心配しすぎず、相手を信じて見守れるようになりたい</li>
          <li>心理学やコーチングに興味があり、日常で使える知識を身につけたい</li>
          <li>家族や周りの人の力になれるようになりたい</li>
          <li>人を支援する仕事に、心の学びを生かしたい</li>
          <li>これからの人生をもっと豊かに、自分らしく楽しみたい</li>
        </ul>
        <p>一つでも当てはまる方に、ぜひ知っていただきたい講座です。</p>
        <p>悩みを抱えている方だけでなく、今の自分をさらに成長させたい方にもおすすめです。</p>
      </section>

      <section>
        <h2>この講座で大切にしている3つのこと</h2>
        <ol className="numbered-flow">
          <li>
            <h3>まずは、自分を知り、自分を整えることから</h3>
            <p>誰かの力になりたいと思ったとき、まず大切なのは自分自身を理解すること。</p>
            <p>自分の心の動きや考え方の癖、身体の反応に気づき、自分に合った整え方を知ることで、日常のさまざまな場面で自分を助けられるようになります。</p>
            <p>私自身も心について学び、日々実践する中で、物事の見方や人との関わり方が変わり、以前より穏やかに幸せを感じながら過ごせるようになりました。</p>
            <p>これまで学んできたことや、15年以上の子育て支援・コーチングの実践経験を生かし、専門的な内容もできるだけ分かりやすくお伝えします。</p>
          </li>
          <li>
            <h3>知識を学ぶだけでなく、実際に体験する</h3>
            <p>講義を聞くだけで終わらないのが、この講座の特徴です。</p>
            <p>対話やワーク、セルフケアの実践を通して、自分の心と身体の状態を感じながら学んでいきます。</p>
            <p>学んだことを日常で試し、自分に合った方法を見つけていく。</p>
            <p>知識を知っているだけではなく、実際に使えるようになることを大切にしています。</p>
          </li>
          <li>
            <h3>自分が整ったら、周りの人へ</h3>
            <p>自分の心を整える方法を身につけると、家族や周りの人との関わり方にも変化が生まれていきます。</p>
            <p>相手を変えようとするのではなく、まず自分の受け止め方や関わり方を見つめてみる。</p>
            <p>心配するだけでなく、相手の力を信じて見守る。</p>
            <p>自分も相手も大切にできる関係を育てていきましょう。</p>
            <p>そして、さらに学びを深めたい方は、中上級コースへと進み、人を支えるためのコーチング技術を身につけていくこともできます。</p>
          </li>
        </ol>
      </section>

      <section id="beginner-course" className="course-level">
        <h2>初級コース</h2>
        <h3>まずは、自分を整える力を育てる</h3>
        <p>人を癒し、誰かに寄り添っていくためには、まず自分自身を知ることが大切です。</p>
        <p>初級コースでは、心の仕組みだけでなく、脳や自律神経系など身体の働きについても学びます。</p>
        <p>そして、さまざまなセルフケア法・セルフセラピーを実際に体験しながら、自分で自分を整える力を育てていきます。</p>
        <h3>具体的に学ぶ内容</h3>
        <details className="faq-item" open>
          <summary>心の仕組みを知る</summary>
          <ul>
            <li>心の仕組み</li>
            <li>顕在意識と潜在意識</li>
            <li>思考の習性・思い込み</li>
            <li>心と身体の境界線</li>
            <li>人一倍敏感な気質（HSP）への理解</li>
          </ul>
          <p>自分がなぜそのように感じたり、考えたりするのか。</p>
          <p>心の仕組みを知ることで、自分の考え方や感じ方の癖に気づき、今までとは違った視点で自分を理解できるようになります。</p>
        </details>
        <details className="faq-item">
          <summary>心と身体の働きを知る</summary>
          <ul>
            <li>脳の働き</li>
            <li>自律神経系の働き</li>
            <li>自律神経系に関する理論</li>
            <li>アタッチメント（愛着）</li>
            <li>ストレスとトラウマ</li>
          </ul>
          <p>心の状態は、身体の働きとも深く関係しています。</p>
          <p>身体の仕組みを知ることで、自分の状態に気づき、無理を重ねる前に自分をケアする方法を学びます。</p>
        </details>
        <details className="faq-item">
          <summary>セルフケア法・セルフセラピーを身につける</summary>
          <ul>
            <li>自分の状態を知る方法</li>
            <li>心の軸・心の土台を育てるエクササイズ</li>
            <li>困難を乗り越える力を育てる</li>
            <li>自律神経系を整えるセルフケア法</li>
            <li>感情のセルフコントロール法</li>
            <li>ぐるぐる思考から抜け出す方法</li>
            <li>自分も相手も尊重するコミュニケーション</li>
            <li>気がかりから距離を取る方法</li>
            <li>マインドフルネス</li>
            <li>心を整えるノート術</li>
            <li>感情解放・感情受容のワーク</li>
            <li>自分とつながる方法</li>
            <li>自分の内側の声を聴く方法</li>
          </ul>
          <p>さまざまな方法を実際に体験しながら、自分に合った心の整え方を見つけていきます。</p>
          <p>一度学んで終わりではなく、日常生活の中で繰り返し実践することで、自分を整える力を育てていきましょう。</p>
        </details>
        <p className="small-note">※講座内容は、学びの進展に合わせてブラッシュアップしています。</p>
      </section>

      <section>
        <h2>学んだことを、日常生活に生かす</h2>
        <p>この講座で大切にしているのは、学んだ知識を日々の暮らしの中で使えるようになることです。</p>
        <p>例えば、子どもが思い通りに動いてくれないとき。</p>
        <p>以前なら、心配になったり、イライラしたり、何度も声をかけたりしていた場面でも、自分の心の動きに気づくことで、少し違った関わり方ができるようになります。</p>
        <p>パートナーとの関係でも、相手を変えようとするのではなく、自分の受け止め方や伝え方を見直すことで、関係性が変わっていくことがあります。</p>
        <p>仕事や人間関係でも同じです。</p>
        <p>自分の心を整える方法を知っていると、さまざまな場面で自分を助けることができます。</p>
        <p>この学びは、子育てだけでなく、夫婦関係、家族との関わり、仕事、介護、そしてこれからの人生にも生かせる、一生ものの知識とスキルです。</p>
      </section>

      <section>
        <h2>講座の進め方・受講スタイル</h2>
        <h3>全5回の対面グループ講座</h3>
        <p>一方的に講義を聞くのではなく、対話やワーク、セルフケアの実践を取り入れながら、学んだことを自分の中に落とし込んでいきます。</p>
        <p>講座の時間は、実際に体験したり、自分の気づきを言葉にしたりするアウトプットを大切にしています。</p>
        <p>また、予習・復習に活用できるオンライン動画教材を取り入れているため、対面講座では質問や対話、実践にじっくり時間を使うことができます。</p>
        <div className="course-dialogue">
          <SalonPhoto scene="shared-dialogue"/>
          <div>
            <h3>少人数だからこそ、一人ひとりを大切に</h3>
            <p>講座は、定員3名までの少人数制です。</p>
            <p>一人ひとりの経験や気づきを大切にしながら、それぞれのペースに合わせて学びを深めていきます。</p>
            <p>3名という人数だからこそ、お一人おひとりと丁寧に関わることができ、参加者同士のつながりも深まります。</p>
            <p>初めての方も、どうぞ安心してご参加ください。</p>
            <p>講師と受講生という垣根を越えて、お互いの学びを応援し合える温かな場を大切にしています。</p>
          </div>
        </div>
      </section>

      <section>
        <h2>講座期間中の3つのサポート</h2>
        <p>講座の時間だけでなく、日常での実践につながるよう、次のサポートをご用意しています。</p>
        <ol className="numbered-flow">
          <li>
            <h3>オンライン動画教材60本</h3>
            <p>講座の予習や復習に活用できるオンライン動画教材を60本お届けします。</p>
            <p>講座で学んだことを繰り返し確認したり、ご自身のペースで学びを深めたりすることができます。</p>
          </li>
          <li>
            <h3>LINEでの質問・フォロー</h3>
            <p>講座と講座の間も、LINEで質問していただけます。</p>
            <p>ワークを実践して分からなかったことや、日常で気づいたことなど、気軽にご相談ください。</p>
            <p>学んだことを一人で抱え込まず、実践につなげられるようサポートします。</p>
          </li>
          <li>
            <h3>75分のプライベートセッション</h3>
            <p>講座期間中、または講座前後に、75分のプライベートコーチングセッションを1回ご用意しています。</p>
            <p>ご自身のテーマに合わせて個別に向き合うことで、学びをさらに深めていきます。</p>
          </li>
        </ol>
      </section>

      <BeginnerSchedule/>

      <section id="course-fees">
        <h2>受講料</h2>
        <h3>初級コース（全5回）</h3>
        <p className="course-price">通常受講料 <strong>88,000円</strong>（税込）</p>
        <p>受講料には、全5回の対面講座、オンライン動画教材60本、講座期間中のLINEフォロー、75分のプライベートコーチングセッション1回が含まれます。</p>
        <div className="gentle-callout">
          <h3>公式LINE登録者限定特典</h3>
          <p>公式LINEにご登録いただいている方には、受講料10,000円引きの特別価格をご用意しています。</p>
          <p className="course-price">通常88,000円 → 特別価格<strong>78,000円</strong>（税込）</p>
          <p>ぜひ公式LINEから募集情報をご確認ください。</p>
        </div>
        <TextLink href={therapyInquiryPath + '?course=beginner'}>初級コースについて問い合わせる</TextLink>
      </section>

      <section id="course-voices">
        <h2>受講生さんのご感想</h2>
        <p>実際に講座を受講された方から、嬉しいご感想をいただいています。</p>
        <h3>心も頭の中も身体も、ほぐれて楽になりました</h3>
        <blockquote className="testimonial-body">
          <p>「心も頭の中も体も、ほぐれて楽になった感じ、手放せて軽くなった感じです。</p>
          <p className="sentence-lines"><span>リソースを得ることをたくさんやっています！</span><span>そうすると、心も体も調子がいいです。</span></p>
          <p>講座前よりイライラや爆発も格段に少ないです！」</p>
        </blockquote>
        <p>受講後の変化を実感していただけて、とても嬉しいです。</p>
        <p>一人ひとりの気づきや変化を大切にしながら、これからも丁寧にお伝えしていきます。</p>
        <a className="action-button secondary-button" href={localUrl('/お客様の声/#voice-group-1')}>受講生さんのご感想をもっと見る</a>
      </section>

      <section id="advanced-course" className="course-level">
        <h2>中上級コース</h2>
        <h3>自分を整えたら、次は周りの人へ</h3>
        <p className="subtle-note">中上級コースは全6回。初級コースを修了された方を対象にご案内しています。</p>
        <p>初級コースで身につけた、自分を理解し整える力。</p>
        <p>その学びを土台に、今度は周りの人の力になれるよう、コーチングの知識や技術を深めていきます。</p>
        <p>誰かの悩みを解決してあげようとするのではなく、その人自身が自分の力に気づき、自分らしい一歩を踏み出せるように関わる。</p>
        <p>そんなコーチとしての在り方やコミュニケーションを学んでいきます。</p>
        <h3>中上級コースで学ぶこと</h3>
        <ul>
          <li>コーチとしてのマインドセット</li>
          <li>相手を尊重するコミュニケーションの方法</li>
          <li>アドラー心理学</li>
          <li>子どものやる気や自主性を育てるコミュニケーション</li>
          <li>潜在意識についての理解と活用</li>
          <li>話すことへの苦手意識との向き合い方</li>
          <li>さまざまなコーチング技術</li>
          <li>使命につながる目的・目標の立て方</li>
          <li>スイミー式コーチングセッションの実践</li>
        </ul>
        <p>知識を身につけるだけでなく、実際にセッションを行うなど、実践を通してコーチとしての力を育てていきます。</p>
        <h3>こんな方におすすめです</h3>
        <ul>
          <li>初級コースでの学びをさらに深めたい</li>
          <li>家族や周りの人の力になりたい</li>
          <li>子育て支援や対人支援の仕事に生かしたい</li>
          <li>人の可能性を引き出す関わり方を身につけたい</li>
          <li>コーチングを実践できるようになりたい</li>
          <li>自分の経験や学びを誰かの役に立てたい</li>
        </ul>
        <TextLink href={therapyInquiryPath + '?course=advanced'}>中上級コースについて問い合わせる</TextLink>
      </section>

      <section>
        <h2>講師より</h2>
        <p className="quiet-quote">自分を整え、人を癒す。その学びを、もっと多くの女性へ。</p>
        <p>私自身、これまで心理学やコーチング、セラピーなど、さまざまな心の学びを重ねてきました。</p>
        <p>学びを深め、日々の暮らしの中で実践していくうちに、自分の考え方や物事の受け止め方が変わり、人との関わり方も変わっていきました。</p>
        <p>以前の私には想像できなかったほど、穏やかに、幸せを感じながら過ごせるようになったのです。</p>
        <p>そして、15年以上にわたる子育て支援や、850名を超える方々とのセッション・講座での出会いを通して、心を整えることの大切さを実感してきました。</p>
        <p>だからこそ、この学びをもっと多くの女性に届けたいと思っています。</p>
        <p>悩みを解決するためだけではなく、これからの人生をもっと豊かにするために。</p>
        <p>自分を知り、自分を大切にし、周りの人との関係も育んでいく。</p>
        <p>自分が幸せになることから、家族や周りの人へ幸せを広げていく。</p>
        <p>そんな学びを、温かな場でご一緒できたら嬉しいです。</p>
        <p className="sentence-lines"><span>ファミリーシフトコーチ</span><span>すみいみゆき</span></p>
        <TextLink href="/すみいみゆきについて/">講師プロフィールを見る</TextLink>
      </section>

      <section className="gentle-callout">
        <h2>コーチング＆セラピー講座についてのお問い合わせ</h2>
        <p className="sentence-lines"><span>「自分に合っているかな？」</span><span>「どんなことを学ぶの？」</span><span>「初級コースと中上級コースはどう違うの？」</span></p>
        <p>講座について詳しく知りたい方は、どうぞお気軽にお問い合わせください。</p>
        <p>開催日程や募集のお知らせは、公式LINEでもご案内しています。</p>
        <p>これからの人生をもっと豊かにするために。</p>
        <p>自分を整える学びを、ここから始めてみませんか？</p>
        <div className="action-group">
          <LineLink>公式LINEで募集案内を受け取る</LineLink>
          <a className="action-button secondary-button" href={localUrl(therapyInquiryPath)}>講座について問い合わせる</a>
        </div>
      </section>
    </div>
  );
}
