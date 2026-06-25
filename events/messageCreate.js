const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/autoreacts.json');

function loadReacts() {
    if (!fs.existsSync(filePath)) return {};
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

module.exports = {
    name: 'messageCreate',

    async execute(client, message) {

        if (!message.guild) return;
        if (message.author.bot) return;

        const content = message.content.toLowerCase();

        // AUTO REACT SYSTEM
        const reacts = loadReacts();

        for (const trigger of Object.keys(reacts)) {
            if (content.includes(trigger.toLowerCase())) {
                await message.react(reacts[trigger]).catch(() => {});
                break;
            }
        }

        // COMMAND HANDLER
        if (!content.startsWith('.')) return;

        const args = message.content.slice(1).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();

        const command = client.commands.get(commandName);
        if (!command) return;

        try {
            await command.execute(client, message, args);
        } catch (err) {
            console.error(err);
            message.reply('❌ error running command.');
        }
    }
};