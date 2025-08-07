const { EmbedBuilder, ButtonBuilder, ActionRowBuilder, ButtonStyle } = require("discord.js");

module.exports = {
    name: "about",
    category: "Information",
    aliases: ["botinfo", "info","bi"],
    description: "See information about this project.",
    args: false,
    usage: "",
    userPerms: [],
    owner: false,
    execute: async (message, args, client, prefix) => {
          var support = client.config.links.support;
          var invite = client.config.links.invite;

      const notherposeidon = new EmbedBuilder()
        
            .setAuthor({ name: `${client.user.username}`, iconURL: client.user.displayAvatarURL()})
            .setDescription(`Hey, I am ${client.user.username}, A Music Bot With Some Extraordinary Features And Best Sound Quality Features You Can View All My Commands By Doing \`${prefix}help\``)
            .addFields([ { name: 'Developer', value: '[harshu_.ly](https://discord.com/users/853235930978320426)', inline: false },
            ])
            .setThumbnail(client.user.displayAvatarURL())
            .setFooter({text: `Pompi Music ❤`, iconURL: client.user.displayAvatarURL()})
            .setColor(client.embedColor)

      
      const row = new ActionRowBuilder().addComponents(new ButtonBuilder().setLabel("Invite").setStyle(ButtonStyle.Link).setURL(invite),
      new ButtonBuilder().setLabel("Support").setStyle(ButtonStyle.Link).setURL(support))
        return message.reply({embeds: [notherposeidon], components: [row]});
    }
}