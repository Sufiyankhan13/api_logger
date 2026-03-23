const chalk = require('chalk');
const fs= require('fs');

function logger(){

    return function(req,res,next){
        

        const startTime = Date.now();

       

        const method= req.method;
        const url=req.url
        

      
        const realResult= res.send;
        res.send = function(...args) {
        const endTime = Date.now()
        const timeDiff = endTime - startTime

        //logging the date and time
        const now=new Date();
        const day= now.getDate();
        const month=now.getMonth();
        const year=now.getFullYear();
        const hour= now.getHours();
        const minutes=now.getMinutes();
        
        const currentTime=`${day}/${month}/${year} time ${hour}:${minutes}`;
        
        const status=Math.floor(res.statusCode/100)
        const logLine=` ${currentTime} | ${method} | ${url} | ${timeDiff}ms | ${res.statusCode}`
            
        if(status===2){
            console.log(chalk.green(logLine));
            fs.appendFile('access.log', logLine + '\n', () => {})
        }else if (status===4){
            console.log(chalk.yellow(logLine));
            fs.appendFile('access.log', logLine + '\n', () => {})
        }else if(status===5){
            console.log(chalk.red(logLine));
            fs.appendFile('access.log', logLine + '\n', () => {})
        }
        
        realResult.apply(res, args)
     }
        
        
         next();
        }
        
  
    }




module.exports=logger;