let dotenv=require('dotenv')
dotenv.config()
const {Telegraf}=require('telegraf')
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply("Hi there")
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation( 10.82696,77.06015)
})
bot.launch();
console.log("Bot is started")