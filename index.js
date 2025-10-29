#!/usr/bin/env node
//上面写法固定的  表示自动用node执行index.js下面代码
const { program }= require("commander");
const {helpOptions} =require("./lib/core/help.js")
const {createCommands} =require("./lib/core/create.js")

// 新增自己的options
helpOptions();
// 执行命令
createCommands()

program
    .version(require('./package.json').version)
    .parse(process.argv)
 
// dest 目标路径 通过 opts() 获取值
// const { dest } = program.opts();
// console.log('目标路径:', dest);  