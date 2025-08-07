const { EmbedBuilder, version, Message, ButtonStyle, ButtonBuilder, ActionRowBuilder } = require("discord.js");
const moment = require("moment");
require("moment-duration-format");
const os = require("os");
const Presto = require("../../structures/Client");

module.exports = {
  name: "stats",
  category: "Information",
  aliases: ['status'],
  description: "Displays bot stats.",
  args: false,
  usage: "",
  userPerms: [],
  owner: false,
  /**
   *
   * @param {Message} message
   * @param {string[]} args
   * @param {Presto} client
   * @param {string} prefix
   */
  execute: async (message, args, client, prefix) => {
      
    const duration1 = moment
      .duration(message.client.uptime)
      .format(" d [days], h [hrs], m [mins], s [secs]");
      let guildsCounts = await client.guilds.cache;
    let channelsCounts = await client.channels.cache;
    let usercount = client.guilds.cache.reduce(
      (acc, guild) => acc + guild.memberCount,
      0
    );
    let userCounts2 = usercount + usercount + usercount;
    const ping = client.ws.ping;

    const embed = new EmbedBuilder()
      .setColor('#00FF72')
      .setAuthor({ name: `${client.user.username} Information`, iconURL: client.user.displayAvatarURL()})
      .setThumbnail(message.client.user.displayAvatarURL())
      .setFooter({text: `Pompi Music ❤️`, iconURL: message.author.displayAvatarURL({ dynamic: true })})
      .setDescription(`<a:pompi_dot:1120352209331298405>** Name :** ${client.user.username}\n<a:pompi_dot:1120352209331298405>** Servers :** ${guildsCounts.size}\n<a:pompi_dot:1120352209331298405>** Channels :** ${channelsCounts.size}\n<a:pompi_dot:1120352209331298405>** Users :** ${usercount}\n<a:pompi_dot:1120352209331298405>** Discord.js :** v${version}\n<a:pompi_dot:1120352209331298405>** Commands :** 54\n<a:pompi_dot:1120352209331298405>** Uptime :** ${duration1}\n<a:pompi_dot:1120352209331298405>** Ping :** ${client.ws.ping}ms
            `)
            .addFields([
              { name: '<a:pompi_developer:1120929372245852230> Developer(s)', value: '[harshu_fy](https://discord.com/users/853235930978320426)', inline: true },
            { name: 'Friend(s)', value: '[soon](https://discord.gg/KKnPZwS99F)', inline: false },
          ])

    let notherposeidon = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setStyle(ButtonStyle.Primary).setCustomId(`notherposeidon`).setEmoji(`<:pompi_servers:1126116463544119389>`).setLabel(`${guildsCounts.size} Servers`).setDisabled(true),
            new ButtonBuilder().setStyle(ButtonStyle.Secondary).setCustomId(`notherposeidon2`).setEmoji(`<:pompi_users:1126116277195387021>`).setLabel(`${usercount} Users`).setDisabled(true),
            new ButtonBuilder().setStyle(ButtonStyle.Danger).setCustomId(`notherposeidon3`).setEmoji(`<:pompi_ping:1126106196584169584>`).setLabel(`${ping}ms`).setDisabled(true)
        );
    message.reply({ embeds: [embed], components: [notherposeidon] });
  },
};
