const {promisify}=require('util');
const path=require('path');

const download=promisify(require('download-git-repo'));
const open=require('open');//第三方库  打开浏览器

const { vueRepoUrl } = require('../config/vueRepo');
const {commandSpawn}=require('../utils/terminal')
const { compile,writeToFile,createDirSync }=require("../utils/utils");

const createProjectAction=async (project)=>{
    console.log(project)
    //1.git clone 项目
    // 用这个download-git-repo库去下载clone git上面的模板  vue-cli也是用这个库去下的 npm install download-git-repo
    await download(vueRepoUrl,project,{clone:true})
    //2.执行npm install
    let npmCommand=process.platform==='win32'?'npm.cmd':'npm';
    await commandSpawn(npmCommand,['install'],{cwd:`./${project}`});
    //3.运行npm run serve
    commandSpawn(npmCommand,['run','serve'],{cwd:`./${project}`});
    
    //4.cjs中打开浏览器
    open("http://localhost:8080/")
    //cjs中使用ES module库打开浏览器  只能用这种异步动态导入 import()
    // import('open').then(module => {
    //     const open = module.default; // 注意：ESM 默认导出在 default 属性下
    //     // 使用 open 的代码
    //     open("http://localhost:8080/")
    // });

}

// 添加组件的action
const addComponentAction = async(name , dest )=>{
    //编译ejs模板 result
    const result = await compile("vue-component.ejs",{name, lowerName:name.toLowerCase()})
    //写入到文件中
    const targetPath=path.resolve(dest,`${name}.vue`)
    writeToFile(targetPath,result);
}
//添加页面和路由
const addPageAndRoute=async (name,dest)=>{
    const data ={name, lowerName:name.toLowerCase()};
    //编译ejs模板 result
    const pageResult = await compile("vue-component.ejs",data);
    const routeResult = await compile("vue-router.ejs",data);
    //写入到文件中
    const targetDest=path.resolve(dest,name.toLowerCase())
    if(createDirSync(targetDest)){//判断路径是否存在  存在再写入
        console.log('要写入的文件：',targetDest);
        const pageTargetPath=path.resolve(targetDest,`${name}.vue`)
        const routeTargetPath=path.resolve(targetDest,'router.js')
        writeToFile(pageTargetPath,pageResult);
        writeToFile(routeTargetPath,routeResult);
    }
    
}
// 添加store
const addStoreAction=async (name,dest)=>{
    //编译ejs模板 result
    const storeResult = await compile("vue-store.ejs",{});
    const typesResult = await compile("vue-types.ejs",{});

    //写入到文件中
    const targetDest=path.resolve(dest,name.toLowerCase())
    if(createDirSync(targetDest)){//判断路径是否存在  存在再写入
        console.log('要写入的文件：',targetDest);
        const storeTargetPath=path.resolve(targetDest,`${name}.js`)
        const typesTargetPath=path.resolve(targetDest,'types.js')
        writeToFile(storeTargetPath,storeResult);
        writeToFile(typesTargetPath,typesResult);
    }
    
}

module.exports={
    createProjectAction,
    addComponentAction,
    addPageAndRoute,
    addStoreAction
}