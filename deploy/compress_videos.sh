#!/usr/bin/env bash
# ============================================================
# Ubuntu 22.04 视频批量压缩脚本
# 作用：把大体积视频压缩为适合网页播放的 H.264 720p 格式
#       解决 2GB 服务器 + 大视频导致的内存卡死问题
#
# 用法：
#   1. 在服务器上安装 ffmpeg：sudo apt update && sudo apt install -y ffmpeg
#   2. 把本脚本放到项目根目录（与「个人成果」同级）
#   3. 运行：bash compress_videos.sh
#   4. 压缩后的视频会保存到「个人成果_compressed/」目录（保留同名）
#   5. 把网页里的视频路径改指向压缩后的目录
# ============================================================

set -e

# 视频源目录（含子目录）
SRC_DIR="个人成果"
# 压缩输出目录
OUT_DIR="个人成果_compressed"

# 目标：720p，H.264，中等质量。可调整：
#   - 更高压缩比：把 crf 从 28 调到 30（画质略降，文件更小）
#   - 更低分辨率：把 -2:-2 前的 1280 改小，如 854（720p→480p）
CRF=28
WIDTH=1280

echo "开始压缩视频…"
echo "源目录: $SRC_DIR"
echo "输出目录: $OUT_DIR"

# 找到所有视频文件（mp4 和 mov，大小写忽略）
find "$SRC_DIR" -type f \( -iname "*.mp4" -o -iname "*.mov" \) | while read -r src; do
    # 计算相对路径和输出路径
    rel="${src#$SRC_DIR/}"
    out="$OUT_DIR/$rel"
    # 输出目录用 .mp4 后缀
    out="${out%.*}.mp4"

    mkdir -p "$(dirname "$out")"

    echo "----------------------------------------"
    echo "压缩: $src"
    echo "输出: $out"

    # 关键参数说明：
    #   -c:v libx264  : H.264 编码（浏览器兼容性最好）
    #   -preset medium: 编码速度/压缩率平衡
    #   -crf 28       : 质量参数，越小越清晰、文件越大
    #   -vf scale=-2  : 缩放到 720p，-2 保持宽高比（偶数）
    #   -c:a aac -b:a 96k : 音频转 aac，96kbps 足够
    #   -movflags +faststart : 让视频可快速开始播放（关键优化！）
    ffmpeg -y -i "$src" \
        -vf "scale=-2:${WIDTH}" \
        -c:v libx264 -preset medium -crf "$CRF" \
        -c:a aac -b:a 96k \
        -movflags +faststart \
        -threads 2 \
        "$out"

    # 打印压缩前后大小
    src_size=$(du -h "$src" | cut -f1)
    out_size=$(du -h "$out" | cut -f1)
    echo "完成: $src_size → $out_size"
done

echo "========================================"
echo "全部压缩完成！输出目录: $OUT_DIR"
echo "压缩后大小约缩小 80%-90%。"
