const PROTECTED_VC_ID = '1519767112309014759';
const REQUIRED_ROLE_ID = '1519818772444352602';

module.exports = {
    name: 'voiceStateUpdate',

    async execute(client, oldState, newState) {

        if (!newState.channel) return;
        if (newState.channel.id !== PROTECTED_VC_ID) return;

        const member = newState.member;

        if (member.id === newState.guild.ownerId) return;
        if (member.roles.cache.has(REQUIRED_ROLE_ID)) return;

        try {

            try {
                await member.send(
                    `⚠️yu were removed bc yu lame asl n dont got da required role.`
                );
            } catch {}

            await member.voice.disconnect();

        } catch (err) {
            console.error('VC ERROR:', err);
        }
    }
};