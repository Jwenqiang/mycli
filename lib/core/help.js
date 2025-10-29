const {program} = require('commander')
const helpOptions=()=>{
    //添加自己的options
    program.option('-j --jwq','a jwq cli');
    program.option('-d --dest <dest>','a destination folder,列如：-d /src/components');
    program.option('-f --framework <framework>','your framework(选择的模板)');
    program.on('option:help', ()=>{
        console.log('');
        console.log("Other")
        console.log(" Other options~")
    })
}
module.exports={helpOptions}