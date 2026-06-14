const {Telegraf} = require("telegraf");
const {message} = require("telegraf/filters");
const {GoogleGenAI}=require("@google/genai");
require("dotenv").config();
const client=new GoogleGenAI(
    {
        apikey:process.env.GEMINI_API_KEY
    }
)
const bot=new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply("Welcome to Nishant's Bot! Ask me anything.");
});

bot.help((ctx) => {
  ctx.reply("Just send me a message and I'll answer it.");
});

bot.on("text",async(ctx)=>{
    try{
const response=await client.models.generateContent(
    {
        model:"gemini-2.5-flash",
        contents:ctx.message.text
    }
);
const answer=response.text;
ctx.reply(answer);
    }catch(err){
        console.log("error",err);
    }
})

bot.catch((err)=>console.log("error",err));
bot.launch()
console.log("bot is running");