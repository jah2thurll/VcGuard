const fs = require('fs');
const path = require('path');
const { EmbedBuilder } = require('discord.js');

const filePath = path.join(__dirname, '../data/autoreacts.json');

function load() {
    if (!fs.existsSync(filePath)) return {};
    return JSON.parse(fs.readFileSync(filePath));
}

module.exports = {
    name: 'autoreactlist',

    async execute(client, message) {

        if (!message.member.permissions.has('Administrator')) {
            return message.reply('❌ Admin only.');
        }

        const data = load();
        const keys = Object.keys(data);

        if (keys.length === 0) {
            return message.reply('No autoreacts set.');
        }

        const embed = new EmbedBuilder()
            .setColor(0x3498db)
            .setTitle('📋 AutoReact List')
            .setTimestamp()
            .setThumbnail(client.user.displayAvatarURL());

        for (const k of keys) {
            embed.addFields({
                name: `🔹 ${k}`,
                value: `${data[k]}`,
                inline: true
            });
        }

        embed.setFooter({ text: `Total: ${keys.length} triggers` });

        message.reply({ embeds: [embed] });
    }
};