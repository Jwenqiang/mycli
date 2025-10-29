const path = require('path')
const fs = require('fs');
const ejs = require('ejs')

const compile= (template,data)=>{
    const templatePosition =`../templates/${template}`
    const templatePath=path.resolve(__dirname,templatePosition);

    return new Promise((resolve,reject)=>{
        ejs.renderFile(templatePath,{data},(err,result)=>{
            if(err){
                reject(err);
                return;
            }
            resolve(result);
        })
    })
    
}
//判断文件的路径是否存在 递归判断  例如：source/components/car
const createDirSync=(pathName)=>{
    if(fs.existsSync(pathName)){//判断当前路径或文件是否存在
        return true
    }else{
        if(createDirSync(path.dirname(pathName))){//判断当前pathName的父路径是否存在
            fs.mkdirSync(pathName)//创建文件夹
            return true;
        }
    }
}
//写入文件
const writeToFile=(filePath,content)=>{
    return fs.promises.writeFile(filePath,content);
}
module.exports={
    compile,
    writeToFile,
    createDirSync
}