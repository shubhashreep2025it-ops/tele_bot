let dotenv=require('dotenv')
dotenv.config()
const callai=require('./gemini')
const {Telegraf}=require('telegraf')
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply("Hi there")
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation( 10.82696,77.06015)
})
bot.on('text',async (ctx)=>{
    let response=await callai(ctx.message.text);
    console.log(response)
await ctx.reply(response)
})
bot.launch();
console.log("Bot is started")