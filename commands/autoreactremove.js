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
    name: 'autoreactremove',

    async execute(client, message, args) {

        if (!message.member.permissions.has('Administrator')) {
            return message.reply('❌ Admin only.');
        }

        const trigger = args[0];

        if (!trigger) {
            return message.reply('Usage: .autoreactremove <trigger>');
        }

        const data = load();

        if (!data[trigger.toLowerCase()]) {
            return message.reply('❌ not found.');
        }

        delete data[trigger.toLowerCase()];
        save(data);

        const embed = new EmbedBuilder()
            .setColor(0xe74c3c)
            .setTitle('🗑️ AutoReact Removed')
            .setDescription(`**Trigger:** \`${trigger}\``)
            .setTimestamp()
            .setThumbnail(client.user.displayAvatarURL());

        message.reply({ embeds: [embed] });
    }
};