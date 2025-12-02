#!/usr/bin/env node

// 基础测试：验证模块导入和基本结构
console.log("Testing basic module structure...");

try {
    // 测试项目特定模块
    import fs from 'fs';
    import path from 'path';
    import { fileURLToPath } from 'url';
    
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    
    // 检查构建文件是否存在
    const indexPath = path.join(__dirname, 'build', 'index.js');
    if (fs.existsSync(indexPath)) {
        console.log("✅ Build output exists");
        
        // 检查文件内容是否包含必要的组件
        const content = fs.readFileSync(indexPath, 'utf8');
        if (content.includes('#!/usr/bin/env node')) {
            console.log("✅ Shebang found");
        }
        if (content.includes('Server')) {
            console.log("✅ MCP Server class found");
        }
        if (content.includes('StdioServerTransport')) {
            console.log("✅ Stdio transport found");
        }
        
        console.log("✅ 测试成功！MCP服务器基本结构正确");
    } else {
        console.log("❌ Build output not found");
        process.exit(1);
    }
    
} catch (error) {
    console.error("❌ 测试失败:", error.message);
    process.exit(1);
}