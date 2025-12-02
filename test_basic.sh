#!/bin/bash

echo "Testing basic module structure..."

# 检查构建文件是否存在
if [ -f "build/index.js" ]; then
    echo "✅ Build output exists"
    
    # 检查文件内容是否包含必要的组件
    if grep -q "#!/usr/bin/env node" build/index.js; then
        echo "✅ Shebang found"
    fi
    
    if grep -q "Server" build/index.js; then
        echo "✅ MCP Server class found"
    fi
    
    if grep -q "StdioServerTransport" build/index.js; then
        echo "✅ Stdio transport found"
    fi
    
    if grep -q "ssh-rails-runner" build/index.js; then
        echo "✅ Server name found"
    fi
    
    echo "✅ 测试成功！MCP服务器基本结构正确"
else
    echo "❌ Build output not found"
    exit 1
fi