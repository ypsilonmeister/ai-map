# AIの関連地図

チューリングの問いから Transformer、拡散モデル、対話する大規模言語モデルまで。AIの論文とモデルの系譜をたどる3D関連地図です。

- ノード187件（論文／モデル／人物／組織／概念・手法）、エッジ264件（系譜／派生／師弟／影響／確立／可能にした）
- 歴史的に確立した到達点だけを収録し、製品名だけのノードは作っていません
- 論文・モデルには一次資料へのリンク（arXiv／DOI 等）を付けています（122ノード分）
- データの作成は材料集め→突き合わせ→作成者以外による交叉精査→拡充→再精査という工程を経ており、統合判断は `RECONCILIATION.md` に記録しています

描画エンジンは [map-engine](https://github.com/ypsilonmeister/map-engine) を submodule で共有しています。地図ごとの差分は `config.js`／`palette.json`／`map_config.json` に寄せています。

## 開発

```sh
python3 engine/build_data.py   # nodes_merged.csv / edges_merged.csv から data.json を生成
node engine/tools/validate_stories.mjs  # ストーリー定義とデータの照合
```
