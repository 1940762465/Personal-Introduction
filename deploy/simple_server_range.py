#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
支持 HTTP Range 请求的本地静态文件服务器
=========================================
作用：Python 自带的 http.server 不支持 Range 请求，导致浏览器无法
      拖动视频进度条。本服务器支持 Range，视频可正常 seek。

用法：
    python deploy/simple_server_range.py [端口] [目录]
    例：
        python deploy/simple_server_range.py 8001
        python deploy/simple_server_range.py 8001 "D:/正式工作寻找/个人网页制作"

说明：
    默认端口 8001，默认目录为脚本所在项目的上一级（即项目根目录）。
    如果你已经用 http.server 起了服务，请先停掉再运行本脚本。
"""

import os
import sys
import re
import mimetypes
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

# ---------- 支持 Range 的请求处理器 ----------
class RangeHTTPRequestHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        """处理 Range 请求，返回 206 和 Content-Range"""
        path = self.translate_path(self.path)

        # 检查是否包含 Range 请求头
        range_header = self.headers.get('Range')

        if os.path.isdir(path):
            return super().send_head()

        try:
            f = open(path, 'rb')
        except OSError:
            self.send_error(404, "File not found")
            return None

        try:
            fs = os.fstat(f.fileno())
            total_size = fs.st_size
            ctype = self.guess_type(path)

            # ---------- 处理 Range 请求 ----------
            if range_header:
                m = re.match(r'bytes=(\d*)-(\d*)', range_header)
                if m:
                    start = m.group(1)
                    end = m.group(2)
                    if start:
                        start = int(start)
                        if start >= total_size:
                            # 起始位置越界，返回 416
                            self.send_error(416, "Requested Range Not Satisfiable")
                            self.send_header('Content-Range', f'bytes */{total_size}')
                            self.end_headers()
                            f.close()
                            return None
                        if end:
                            end = min(int(end), total_size - 1)
                        else:
                            end = total_size - 1
                    else:
                        # 格式如 bytes=-500，表示最后 500 字节
                        length = int(end) if end else 0
                        start = max(total_size - length, 0)
                        end = total_size - 1

                    length = end - start + 1
                    f.seek(start)

                    self.send_response(206)  # Partial Content
                    self.send_header('Content-type', ctype)
                    self.send_header('Content-Range',
                                     f'bytes {start}-{end}/{total_size}')
                    self.send_header('Accept-Ranges', 'bytes')
                    self.send_header('Content-Length', str(length))
                    self.send_header('Last-Modified', self.date_time_string(fs.st_mtime))
                    self.end_headers()
                    return f

            # ---------- 无 Range 请求，返回完整文件 ----------
            self.send_response(200)
            self.send_header('Content-type', ctype)
            self.send_header('Accept-Ranges', 'bytes')  # 声明支持 Range
            self.send_header('Content-Length', str(total_size))
            self.send_header('Last-Modified', self.date_time_string(fs.st_mtime))
            self.end_headers()
            return f

        except Exception:
            f.close()
            raise

    def guess_type(self, path):
        ctype, _ = mimetypes.guess_type(path)
        if ctype is None or ctype.startswith('text/plain'):
            # 确保常见视频类型正确
            if path.endswith('.mp4'):
                return 'video/mp4'
            if path.endswith('.mov'):
                return 'video/quicktime'
        return ctype or 'application/octet-stream'


# ---------- 中文路径处理（默认目录） ----------
def default_dir():
    """默认目录 = 本脚本所在目录的上一级（项目根目录）"""
    script_dir = os.path.dirname(os.path.abspath(__file__))
    return os.path.dirname(script_dir)


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8001
    directory = sys.argv[2] if len(sys.argv) > 2 else default_dir()

    os.chdir(directory)
    server = ThreadingHTTPServer(('0.0.0.0', port), RangeHTTPRequestHandler)
    print(f"支持 Range 的服务器已启动: http://localhost:{port}")
    print(f"服务目录: {directory}")
    print("按 Ctrl+C 停止")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()
        print("\n服务器已停止")
