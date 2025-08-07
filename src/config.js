require("dotenv").config();

module.exports = {
    token: process.env.TOKEN || "",  
    clientID: process.env.CLIENT_ID || "", // your bot client id
    prefix: process.env.PREFIX || "", // bot prefix
    ownerID: [""], //your discord id
    SpotifyID: "", // spotify id
    SpotifySecret: "", // spotify secret
    mongourl: "", // MongoDb URL dalde bhai
    embedColor: '030303', // embed colour
    logs: "", // channel id for guild create and delete logs
    errorLogsChannel: "", //error logs channel id
    ratelimitlog: "", // ratelimit log
    removelog: "", // server remove log
    SearchPlatform: process.env.SEARCH_PLATFORM || "youtube", // Sets the Search Platform. Possibilities: youtube || youtube music || soundcloud 
    AggregatedSearchOrder: process.env.AGGREGATED_SEARCH_ORDER || "youtube music", // Sets the order of Slash command's AutoComplete results
    links: {
        img: process.env.IMG || '', //setup system background image  
        support: process.env.SUPPORT || '', //support server invite link
        invite: process.env.INVITE || '', //bot invite link
    }, 
  Webhooks: {
      player_create: '',
      player_delete: '',
      server_add: '',
    },
    nodes: [
         {
            host: process.env.NODE_HOST || "",
            port: parseInt(process.env.NODE_PORT || "80"),
            password: process.env.NODE_PASSWORD || "",
            secure: parseBoolean(process.env.NODE_SECURE || "false"),
        }
    ],
}

function parseBoolean(value) {
    if (typeof (value) === 'string') {
        value = value.trim().toLowerCase();
    }
    switch (value) {
        case true:
        case "true":
            return true;
        default:
            return false;
    }
}