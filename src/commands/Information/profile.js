const { EmbedBuilder, version, ActionRowBuilder, ButtonBuilder } = require("discord.js");

module.exports = {
    name: "profile",
    category: "Information",
    description: "Show the user's profile",
    args: false,
    aliases: ["badges","pr"],
    usage: "",
    permission: [],
    caching: true,
    owner: false,
    execute: async (message, args, client, prefix) => {
      
      var support = client.config.links.support;
      
      let user = message.mentions.users.first() || client.users.cache.get(args[0]) || message.author;
      
      const notherposeidon = user.id === "1095038359480574102" ? true : false;
        
      const guildd = await client.guilds.fetch("1148520640756863037"); // add guild id
      const sus = await guildd.members.fetch(user.id).catch((e) => {});
        
      let badges = "";

      
      if(notherposeidon === true) badges = badges + `\n<:pompi_champion:1127433449737830491> • **Developer**`; //🥀 remove kar sakte ho ye
      
      const own = sus.roles.cache.has("1149680328391278762"); //add bot developer role id
      if(own === true) badges = badges+`\n<a:pompi_developer:1120929372245852230> • **Developer**`;  
        
      const dev = sus.roles.cache.has("1149672401177686118"); // add owner role id
      if(dev === true) badges = badges+`\n<a:pompi_ownerr:1127428594403135589> • **Owner**`;
    
      const mod = sus.roles.cache.has("1149680339581677658"); //add official role id
      if(mod === true) badges = badges+`\n<:pompi_officials:1127434304323080253> • **Official**`;
	  
	  const staff = sus.roles.cache.has("1149680345277538345"); //add friends role id
      if(staff === true) badges = badges+`\n<:pompi_friends:1127434614407954453> • **Friend**`;
        
      const botuser = sus.roles.cache.has("1149680351963267182"); //add family role id
      if(botuser === true) badges = badges+`\n<:pompi_bot_user:1127434614852554772> • **Bot User**`;


      const embed = new EmbedBuilder()
      .setAuthor({ name: `${user.tag}`, iconURL: user.displayAvatarURL({dynamic: true})})
      .setThumbnail(user.displayAvatarURL({dynamic: true}))
      .setColor(client.config.embedColor)
      .setTimestamp()
      .addFields([{ name: `**__Badges__**`, value: `${badges ? badges : `Oops! Looks Like You Don't Have Any Type Of Badge To Be Displayed! You Can Get One By Joining Our [Support Server](${support})`}`}])
 .setTimestamp();

      
      message.channel.send({embeds: [embed]})
    }
}