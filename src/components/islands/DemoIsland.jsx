import React from "react";

const tabs = [
  {
    label: "慰謝料計算",
    tag: "DEMO 01 / 慰謝料",
    title: "自賠責・任意・弁護士基準を一括試算",
    desc: "通院期間・症状・後遺障害等級を入力するだけで、3つの基準による慰謝料目安を即座に提示。弁護士基準との差額を可視化することで、相談動機を強く喚起します。",
    list: ["3基準（自賠責/任意/弁護士）の比較表示", "後遺障害等級1〜14級に対応", "休業損害・逸失利益も同時試算"],
    messages: [
      { body: "通院期間と症状を選んでください" },
      { body: "通院90日／むちうち", mine: true },
    ],
    rows: [["自賠責基準", "¥387,000"], ["任意基準", "¥520,000"]],
    result: "¥1,160,000",
    resultNote: "弁護士基準",
  },
  {
    label: "車両鑑定",
    tag: "DEMO 02 / 車両",
    title: "事故車の修理費・時価額を自動算出",
    desc: "車種・年式・走行距離・損傷部位を選択するだけで、修理費用と中古車市場の時価額を比較。経済的全損のリスクを視覚的に提示し、相談・鑑定依頼へとつなげます。",
    list: ["国産・輸入車30,000台以上のDB", "経済的全損ライン自動判定", "レッドブック準拠の時価評価"],
    messages: [
      { body: "車種と損傷部位を教えてください" },
      { body: "トヨタ プリウス／前面・右側面", mine: true },
    ],
    rows: [["修理見積額", "¥980,000"], ["市場時価額", "¥850,000"]],
    result: "経済的全損",
    resultNote: "の可能性あり",
    warn: true,
  },
  {
    label: "保険料試算",
    tag: "DEMO 03 / 保険料",
    title: "等級・補償内容で保険料を即比較",
    desc: "事故有等級・運転歴・希望補償を入力すると、複数の保険会社の概算保険料を一覧で表示。比較表からそのまま代理店相談へと誘導でき、CV率が向上します。",
    list: ["主要15社の保険料を概算表示", "等級ダウンによる増額試算", "補償内容のカスタマイズ可能"],
    messages: [
      { body: "事故有等級と希望補償をお選びください" },
      { body: "12等級／対人対物無制限", mine: true },
    ],
    rows: [["A社", "¥84,200/年"], ["B社", "¥78,900/年"], ["C社", "¥91,500/年"]],
  },
  {
    label: "示談金トータル",
    tag: "DEMO 04 / 示談金",
    title: "示談金トータル額を一画面で可視化",
    desc: "慰謝料・治療費・休業損害・逸失利益・物損をまとめて算出し、想定される示談金トータル額を提示。受け取れる金額の全体像が見えることで、相談率が大きく向上します。",
    list: ["7項目の損害内訳を一画面で表示", "弁護士介入時の増額試算", "PDFレポート自動生成"],
    messages: [{ body: "情報の入力ありがとうございました" }],
    rows: [["傷害慰謝料", "¥1,160,000"], ["休業損害", "¥420,000"], ["逸失利益", "¥980,000"]],
    result: "¥2,560,000",
    resultNote: "示談金 想定額",
  },
];

function PhoneMock({ children }) {
  return (
    <div className="phone-mock">
      <div className="phone-mock__notch" />
      <div className="phone-mock__screen">{children}</div>
    </div>
  );
}

function LineHeader() {
  return (
    <div className="line-header">
      <div className="line-header__avatar">L</div>
      <span>L-Simu 自動診断</span>
    </div>
  );
}

export default function DemoIsland() {
  const [tab, setTab] = React.useState(0);
  const current = tabs[tab];

  return (
    <section className="demo" id="demo">
      <div className="container demo__inner">
        <div className="demo__head">
          <div className="sec__eyebrow">DEMO</div>
          <h2 className="sec__title demo__title"><em>4つの主要シミュレーション</em>に対応</h2>
          <p className="sec__lead demo__lead">業務に直結する4種類のシミュレーションを標準搭載。実際のLINE画面でご覧ください。</p>
        </div>
        <div className="demo__tabs">
          {tabs.map((item, index) => (
            <button
              className={`demo__tab ${tab === index ? "is-active" : ""}`}
              key={item.label}
              onClick={() => setTab(index)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="demo__stage">
          <div className="demo__stage-phone">
            <PhoneMock>
              <LineHeader />
              <div className="line-chat">
                {current.messages.map((message) => (
                  <div className={`line-msg ${message.mine ? "line-msg--me" : ""}`} key={message.body}>
                    {message.body}
                  </div>
                ))}
                <div className="line-msg line-msg--card">
                  <div className="line-msg__head">{current.label} 試算結果</div>
                  <div className="line-msg__body">
                    {current.rows.map(([label, value]) => (
                      <div className="line-msg__row" key={label}><span>{label}</span><b>{value}</b></div>
                    ))}
                    {current.result && (
                      <div className="line-msg__big" style={current.warn ? { color: "var(--c-warn)" } : undefined}>
                        {current.result}<small>{current.resultNote}</small>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </PhoneMock>
          </div>
          <div className="demo__stage-info">
            <span className="demo__stage-tag">{current.tag}</span>
            <h3 className="demo__stage-title">{current.title}</h3>
            <p className="demo__stage-desc">{current.desc}</p>
            <ul className="demo__stage-list">
              {current.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
