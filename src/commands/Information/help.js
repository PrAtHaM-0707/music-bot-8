const { EmbedBuilder, ActionRowBuilder, ButtonStyle, ButtonBuilder, SelectMenuBuilder } = require("discord.js");

module.exports = {
    name: "help",
    category: "Information",
    aliases: [ "h" ],
    description: "Help with all commands, or one specific command.",
    args: false,
    usage: "",
    userPerms: [],
    owner: false,
 execute: async (message, args, client, prefix) => {

   var icon = client.config.links.icon;
   const ping = message.client.emoji.ping;
   const music = message.client.emoji.music;
   const filter = message.client.emoji.filter;
   const playlist = message.client.emoji.playlist;
   const info = message.client.emoji.info;
   const utility = message.client.emoji.utility;
   const setting = message.client.emoji.setting;

  const embed = new EmbedBuilder()
    .setAuthor({ name: `${client.user.username}`})
    .setDescription(`**Hey **<@${message.author.id}>\n**Welcome To The Help Menu Of** <@${client.user.id}>\n\n<a:pompi_pink_arrow:1120331144387383326> **Prefix for this server is: \`${prefix}\`**\n<a:pompi_pink_arrow:1120331144387383326> **Total Commands: \`${client.commands.size}\`**\n<a:pompi_pink_arrow:1120331144387383326> **Ping:  \`${client.ws.ping}ms\` ${ping}**`)
    .addFields([ { name: 'Music :', value: `${music} : **Music**\n${filter} : **Filters**\n${playlist} : **Playlist**`, inline: false },
      ])  
    .setThumbnail(client.user.displayAvatarURL())
.setImage("https://cdn.discordapp.com/attachments/1120264282639192214/1120350548957343875/standard.gif")
    .setColor(client.embedColor)
    .setFooter({
        text: `Pompi Music ❤️`,
        iconURL: client.user.displayAvatarURL({ dynamic: true }),
      });
                
   let notherposeidon2 = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId(`music`).setEmoji(`${music}`),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId(`filters`).setEmoji(`${filter}`),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId(`playlist`).setEmoji(`${playlist}`),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId(`info`).setEmoji(`${info}`),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId(`utility`).setEmoji(`${utility}`)
        );
   
    const notherposeidon3 = new ActionRowBuilder()
      .addComponents(
    new SelectMenuBuilder()
        .setCustomId("help_pop")
        .setPlaceholder('Select Here')
        .addOptions([
          {
              label: 'Music',
              value: 'music1',
              emoji: `${music}`,
          },
          {
              label: 'Filters',
              value: 'filters1',
              emoji: `${filter}`,
          },
          {
              label: 'Playlist',
              value: 'playlist1',
              emoji: `${playlist}`,
            },
            {
              label: 'Information',
              value: 'info1',
              emoji: `${info}`,
            },
            {
              label: 'Utility',
              value: 'utility1',
              emoji: `${utility}`,
            },
            {
              label: 'Settings',
              value: 'config1',
              emoji: `${setting}`,
            }
        ])
      )

   let _commands;
   
    const msg = await message.reply({ embeds: [embed], components: [notherposeidon2, notherposeidon3]});

   let page = 0;
   _commands1 = client.commands.filter((x) => x.category && x.category === "Music").map((x) => `\`${x.name}\``);
   _commands2 = client.commands.filter((x) => x.category && x.category === "Filters").map((x) => `\`${x.name}\``);
   _commands3 = client.commands.filter((x) => x.category && x.category === "Playlist").map((x) => `\`${x.name}\``);
   _commands4 = client.commands.filter((x) => x.category && x.category === "Information").map((x) => `\`${x.name}\``);
   _commands5 = client.commands.filter((x) => x.category && x.category === "utility").map((x) => `\`${x.name}\``);
   _commands6 = client.commands.filter((x) => x.category && x.category === "Config").map((x) => `\`${x.name}\``);

         let embed1 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands1.join(", ")).setAuthor({name : `Music Commands` , iconURL : message.member.displayAvatarURL()}).setFooter({text: `Love From Pompi Music ❤️`, iconURL: client.user.displayAvatarURL({dynamic:true})})
        let embed2 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands2.join(", ")).setAuthor({name : `Filters Commands` , iconURL : message.member.displayAvatarURL()}).setFooter({text: `Love From Pompi Music ❤️`, iconURL: client.user.displayAvatarURL({dynamic:true})})
        let embed3 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands3.join(", ")).setAuthor({name : `Playlist Commands` , iconURL : client.user.displayAvatarURL()}).setFooter({text: `Love From Pompi Music ❤️`, iconURL: client.user.displayAvatarURL({dynamic:true})})
        let embed4 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands4.join(", ")).setAuthor({name : `Information Commands` , iconURL : client.user.displayAvatarURL()}).setFooter({text: `Love From Pompi Music ❤️`, iconURL: client.user.displayAvatarURL({dynamic:true})})
        let embed5 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands5.join(", ")).setAuthor({name : `Utility Commands` , iconURL : client.user.displayAvatarURL()}).setFooter({text: `Love From Pompi Music ❤️`, iconURL: client.user.displayAvatarURL({dynamic:true})})
   let embed6 = new EmbedBuilder().setColor(client.embedColor).setDescription(_commands6.join(", ")).setAuthor({name : `Settings Commands` , iconURL : client.user.displayAvatarURL()}).setFooter({text: `Love From Pompi Music ❤️`, iconURL: client.user.displayAvatarURL({dynamic:true})})
        var embeds = [];
        embeds.push(embed1);embeds.push(embed2);embeds.push(embed3);embeds.push(embed4);embeds.push(embed5);embeds.push(embed6);

        const collector = await msg.createMessageComponentCollector({
            filter :(i) => {
                if(message.author.id === i.user.id) return true;
                else{
                    i.reply({content : `<:cross1:1074564046134718474> | That's not your session run : \`${prefix}help\` to create your own.` , ephemeral : true})
                }
            },
            time : 1000000,
            idle : 1000000/2
        });

        collector.on('collect', async(i) => {
            if(i.isSelectMenu())
            {
                for(const value of i.values)
                {
                    if(value === `music1`)
                    {
                        return i.reply({embeds : [embed1], ephemeral: true });
                    }
                    if(value === `filters1`)
                    {
                        return i.reply({embeds : [embed2], ephemeral: true });
                    }
                    if(value === `playlist1`)
                    {
                        return i.reply({embeds : [embed3], ephemeral: true });
                    }
                    if(value === `info1`)
                    {
                        return i.reply({embeds : [embed4], ephemeral: true });
                    }
                    if(value === `utility1`)
                    {
                        return i.reply({embeds : [embed5], ephemeral: true });
                    }
                    if(value === `config1`)
                    {
                        return i.reply({embeds : [embed6], ephemeral: true })
                    }
                }
            }
            if(i.isButton())
            {
                if(i.customId === `music`)
                {
                    return i.reply({embeds : [embed1], ephemeral: true });
                }
                if(i.customId === `filters`)
                {
                    return i.reply({embeds : [embed2], ephemeral: true });
                }
                if(i.customId === `playlist`)
                {
                    return i.reply({embeds : [embed3], ephemeral: true })
                }
                if(i.customId === `info`)
                {
                    return i.reply({embeds : [embed4], ephemeral: true })
                }
                if(i.customId === `utility`)
                {
                    return i.reply({embeds : [embed5], ephemeral: true });
                }
            }
        });
   }
  }