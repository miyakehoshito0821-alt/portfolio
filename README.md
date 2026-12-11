# portfolio

作品のリンク集サイト。HTML と CSS だけの静的サイトで、ビルドはありません。

| ファイル | 中身 |
|---|---|
| `index.html` | ページ本体（作品カードと連絡先） |
| `style.css` | 見た目（スマホ対応・ダークモード対応） |
| `slides/` | 発表資料の PDF |
| `favicon.svg` | タブのアイコン |

## 更新のしかた

1. `index.html` を編集する。作品を足すときは `<article class="work">…</article>` を1つコピーして書き換える
2. 発表資料は `slides/` に PDF を置き、`href="slides/ファイル名.pdf"` でリンクする
3. `git push` すると Vercel が自動で公開し直す

## 手元で見る

```bash
python3 -m http.server 8000   # http://localhost:8000
```
