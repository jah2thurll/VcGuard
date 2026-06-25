const fs = require('fs');
const path = require('path');
const { EmbedBuilder } = require('discord.js');

const filePath = path.join(__dirname, '../data/autoreacts.json');

function load() {
    if (!fs.existsSync(filePath)) return {};
    return JSON.parse(fs.readFileSync(filePath));
}

function save(data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
    name: 'autoreactset',

    async execute(client, message, args) {

        if (!message.member.permissions.has('Administrator')) {
            return message.reply('❌ Admin only.');
        }

        const trigger = args[0];
        const emoji = args[1];

        if (!trigger || !emoji) {
            return message.reply('Usage: .autoreactset <trigger> <emoji>');
        }

        const data = load();
        data[trigger.toLowerCase()] = emoji;
        save(data);

        const embed = new EmbedBuilder()
            .setColor(0x2ecc71)
            .setTitle('✨ AutoReact Added')
            .setDescription(`**Trigger:** \`${trigger}\`\n**Reaction:** ${emoji}`)
            .setTimestamp()
            .setThumbnail(client.user.displayAvatarURL());

        message.reply({ embeds: [embed] });
    }
};