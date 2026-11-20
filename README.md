# 💻 シェアっと (Sharetto) 📱

スマートフォンとPCの間でファイルやURLを簡単に転送できるWebアプリケーション。QRコードスキャンで即座に接続し、リアルタイムでデータを共有できます。

## 🎨 特徴

- **Liquid Glass UI**: 美しいガラス効果を使った現代的なデザイン
- **QRコード連携**: PCでQRコードを表示、モバイルで読み取ってファイル共有
- **PC間共有**: セッションコードを使って複数のPC間で直接ファイル共有
- **画像プレビュー**: アップロードした画像をサムネイル＆フルサイズプレビュー
- **リアルタイム同期**: Firebase Realtime Databaseによる即座のデータ同期
- **ファイル転送**: ドラッグ&ドロップまたはタップでファイルアップロード
- **URL共有**: WebページのURLを簡単に共有
- **認証システム**: セキュアなアクセス制御
- **レスポンシブデザイン**: PC・スマートフォン両対応
- **完全無料**: Firebase無料プランで運用

## 🚀 本番環境

- **URL**: https://sharetto.web.app
- **ホスティング**: Firebase Hosting
- **データベース**: Firebase Realtime Database
- **自動デプロイ**: Firebase CLI

## 🛠 技術スタック

- **Frontend**: HTML5, CSS3, JavaScript (ES6 Modules)
- **Backend**: Firebase Realtime Database (リアルタイムデータ同期)
- **Hosting**: Firebase Hosting (高速配信)
- **External Libraries**: QRCode Generator (QRコード生成)
- **Authentication**: カスタム認証システム
- **Design**: モダンマテリアルデザイン

## 🏗 アーキテクチャ

```
PC側 (ブルーUI) ←→ Firebase Realtime Database ←→ モバイル側 (オレンジUI)
                            ↓
                   Firebase Hosting (ホスティング)
```

## 📱 使い方

### 基本的な使い方
1. **PC側**: https://sharetto.web.app にアクセス
2. **新しいセッション**: 「新しいセッションを開始」をクリック
3. **QRコード表示**: 自動生成されたQRコードが表示
4. **スマホでスキャン**: QRコードリーダーでスキャン
5. **自動認証**: QRコードからのアクセスは自動で認証される

### ファイル転送
1. **📁 ファイルタブ**: デフォルトで選択済み
2. **ファイル選択**: タップまたはドラッグ&ドロップでファイル選択
3. **アップロード**: 「アップロード」ボタンをクリック
4. **PC側で受信**: リアルタイムでファイルが表示、ダウンロード可能

### URL共有
1. **🔗 URLタブ**: タブを切り替え
2. **URL入力**: 共有したいWebページのURLを入力
3. **プレビュー**: URLのプレビューが自動表示
4. **共有**: 「URLを共有」ボタンをクリック
5. **PC側で受信**: リアルタイムでURLが表示、クリック可能

### PC間共有
1. **🖥️ PC間共有**: PC側で「PC間共有」ボタンをクリック
2. **セッション作成**: 6桁のセッションコードが生成される
3. **コード共有**: セッションコードを他のPCに伝える
4. **参加**: 他のPCで同じセッションコードを入力
5. **ファイル共有**: 複数のPCで同時にファイルをアップロード・ダウンロード

## 🔧 ローカル開発

### 前提条件
- 最新のWebブラウザ
- Firebase CLI (デプロイ/エミュレータ用)
- Firebase プロジェクト設定

### セットアップ手順

1. リポジトリをクローン
```bash
git clone https://github.com/yuk1-kondo/sharetto.git
cd sharetto
```

2. ローカルでテスト（静的ホスティング）
```bash
# public ディレクトリを配信
npx serve public
# または（プロジェクトルートで）
python3 -m http.server 8000
# ブラウザで http://localhost:8000/public/ にアクセス
```

### Firebase デプロイ (本番環境)

1. Firebase CLIをインストール
```bash
npm install -g firebase-tools
```

2. Firebaseにログイン
```bash
firebase login
```

3. プロジェクトを選択
```bash
firebase use sharetto
```

4. デプロイ
```bash
firebase deploy
```

Functions を利用する場合は、後述の「セッションの有効期限」セクションも参照してください。

## 📝 ファイル構成

```
├── public/                     # ホスティング対象
│   ├── index.html             # PC側UI (QR表示/閲覧)
│   ├── upload.html            # モバイルUI (アップロード/URL共有)
│   ├── pc-share.html          # PC間共有UI（6桁コード）
│   ├── join-session.html      # セッション参加UI（コード入力）
│   ├── config.js              # Firebase公開設定（共通化）
│   └── upload-liquid-glass.html # 互換: upload.html にリダイレクト
├── firebase.json               # Firebase Hosting 設定
├── database.rules.json         # Realtime Database セキュリティルール
├── functions/                  # Cloud Functions（自動削除の定期実行）
│   ├── index.js
│   └── package.json
├── cost-optimization-plan.md   # コスト最適化方針
├── limitations-spec.md         # 制限事項・既知の制約 仕様書
├── icon-design-brief.md        # アイコンデザイン企画
└── README.md                   # このファイル
```

## 🔐 認証・セキュリティ

- 認証: **なし**（セッションID / 参加コードを知っている端末のみアクセス）
- ルール: セッションIDの形式とタイムスタンプでアクセス制御（`database.rules.json` / `firestore.rules`）
- 設定の共通化: `public/config.js` にFirebase公開設定を集約

## 🧹 セッションの有効期限（2時間）

- QRコード・参加コードは参加後も表示し、複数端末で同じセッションに参加できます。
- 初期の有効時間は2時間。残り10分で案内し、PCの「2時間延長」で現在の期限に2時間追加します。
- 延長時もQRコード・参加コードは変わりません。
- 「セッションを終了」または期限切れで参加と転送を停止します。自動で新しいセッションには切り替えません。
- 有効期限は RTDB の `sessions/{sessionId}` で管理し、送受信・参加コードの照会にも反映します。
- 受信済みの端末上のファイルや保存済みデータは、終了しても取り消しません。
- 認証なしの既存方式を維持しているため、セッションIDを知る利用者を信頼する用途向けです。ホスト専用の管理権限はありません。

### 物理削除と反映手順

終了したデータの物理削除は Cloud Functions（Blazeプラン）で1分ごとに行います。延長されたセッションのデータは保持し、終了した `files` / `outbox` / `signal` / `presence` と期限切れコードを削除します。再利用を防ぐため、終了済みのセッション情報は残します。

Functions未デプロイ時も、**更新したルールが反映されていれば**終了後の送受信データの読書きは拒否されます。物理削除は実行されません。

今回の変更は Hosting・Database rules・Functions の同時更新が必要です。既存のセッションは新しいQRコードから参加し直してください。公開デプロイは別途行います。

```bash
cd functions
npm install
cd ..
firebase deploy --only hosting,database,functions
```

## 🤝 コントリビューション

プルリクエストや Issue の報告を歓迎します！

1. このリポジトリをフォーク
2. 新しいブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📄 ライセンス / 作者 / 謝辞

MIT License

作者: **YUKI KONDO**
- GitHub: [@yuk1-kondo](https://github.com/yuk1-kondo)

謝辞:

このプロジェクトの開発にあたり、以下の技術・サービスを使用させていただきました：

- [Firebase](https://firebase.google.com/) - リアルタイムデータベース・ホスティング
- [QRious.js](https://github.com/neocotic/qrious) - QRコード生成ライブラリ
- [GitHub Copilot](https://github.com/features/copilot) - AI プログラミングアシスタント

---

⭐ このプロジェクトが役に立った場合は、ぜひスターをお願いします！

## 🤝 コントリビューション

プルリクエストや Issue の報告を歓迎します！

## ローカル検証

```bash
# ターミナル1（本番には接続しない）
firebase emulators:start --only database --project demo-sharetto
# ターミナル2
node --test tests/session-timer.mjs tests/session-cleanup.mjs tests/session-rules.mjs
```

ルール検証は `demo-sharetto-default-rtdb` 名前空間を使用します。タイマーと削除処理のテストはエミュレーターなしでも実行できます。

### 端末互換性の確認（QR・ファイル選択）

QR生成ライブラリ（qrcode-generator 1.4.4、MIT）は `public/vendor/qrcode.js` に同梱しています。QR生成時のCDN接続は不要です。ファイル選択欄は標準のファイル入力を直接操作する構造にし、Androidでの非表示入力への疑似クリックと親へのクリックの再伝播を避けています。ファイル種別は制限せず、写真・動画・その他のファイルを複数選択できます。

```bash
node --test tests/qr-display.mjs tests/session-timer.mjs tests/session-cleanup.mjs tests/i18n.mjs
```

公開反映前後に次を実機で確認してください。

- WindowsのEdge・Chromeを複数台で開き、それぞれ別のQRコードと参加コードが表示されること。
- AndroidのChromeでQRから参加し、選択欄の文字部分・余白をタップしてファイル選択が1回だけ開くこと。写真と一般ファイルの選択・キャンセル・再選択・送信を確認すること。
- iPhoneのSafariでも同じ操作と複数選択・送信ができること。
- PCでTabキーからファイル選択欄へ移動でき、フォーカス枠とキーボードでの選択が使えること。

実機での事象の再現・解消確認と、公開デプロイは別途必要です。
