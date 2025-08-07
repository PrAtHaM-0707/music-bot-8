const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "skipto",
    aliases: ["jump"],
    category: "Music",
    description: "Skip to a specific song.",
    args: true,
    usage: "<song # in queue>",
    userPerms: [],
    dj: true,
    owner: false,
    player: true,
    inVoiceChannel: true,
    sameVoiceChannel: true,
 execute: async (message, args, client, prefix) => {
  
		const player = client.manager.get(message.guild.id);

        if (!player.queue.current) {
            let thing = new EmbedBuilder()
                .setColor(client.embedColor)
                .setDescription("**There is no music playing.**")
          .setTimestamp();
            return message.reply({embeds: [thing]});
        }

        const position = Number(args[0]);
		
		if (!position || position < 0 || position > player.queue.size) { 
			let thing = new EmbedBuilder()
                .setColor(client.embedColor)
				.setDescription(`Usage: \`${message.client.prefix}skipto\` <song # in queue>`)
            return message.reply({embeds: [thing]});
		}

        player.queue.remove(0, position);
        player.stop();
		
		let thing = new EmbedBuilder()
			.setDescription(`Skipped to song **${position}**.`)
			.setColor(client.embedColor)
			.setTimestamp()
			
		return message.reply({embeds: [thing]});
	
    }
};
