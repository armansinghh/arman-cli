const fetch = require("node-fetch");

module.exports = async function () {
  const res = await fetch("https://api.github.com/users/armansinghh");
  const data = await res.json();

  console.log(`
📊 GitHub Stats:

👤 Name: ${data.name}
⭐ Repos: ${data.public_repos}
👥 Followers: ${data.followers}
🔗 Profile: ${data.html_url}
`);
};