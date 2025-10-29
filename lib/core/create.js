const{ program }=require('commander');
const { createProjectAction, addComponentAction,addPageAndRoute,addStoreAction }=require("./action");

const createCommands=()=>{
    program
        .command('create <projectName>')
        .description('clone a repository into a folder')
        .action(createProjectAction)
    program
        .command('addcpn <componentsName>')
        .description('addcpn vue component, 例如：jwq addcpn HelloWorld [-d src/components]')
        .action((name)=>{
            //新版 commander（v7+）需通过 program.opts() 获取选项值：
            addComponentAction(name,program.opts().dest||'src/components')
        })   
    
    program
        .command('addpage <page>')
        .description('add vue page and router config, 例如：jwq addpage Home [-d src/pages]')
        .action((page)=>{
            addPageAndRoute(page,program.opts().dest||'src/pages')
        }) 
    program
        .command('addstore <store>')
        .description('add vue store and types config, 例如：jwq addstore Home')
        .action((page)=>{
            addStoreAction(page,program.opts().dest||'src/store/modules')
        })        
}
module.exports={
    createCommands
}