const express=require("express");
const app=express();
require('dotenv').config()
const PORT = process.env.PORT || 5000;
const GithubUser={
  "login": "Yash9-web",
  "id": 114758858,
  "node_id": "U_kgDOBtcUyg",
  "avatar_url": "https://avatars.githubusercontent.com/u/114758858?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Yash9-web",
  "html_url": "https://github.com/Yash9-web",
  "followers_url": "https://api.github.com/users/Yash9-web/followers",
  "following_url": "https://api.github.com/users/Yash9-web/following{/other_user}",
  "gists_url": "https://api.github.com/users/Yash9-web/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Yash9-web/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Yash9-web/subscriptions",
  "organizations_url": "https://api.github.com/users/Yash9-web/orgs",
  "repos_url": "https://api.github.com/users/Yash9-web/repos",
  "events_url": "https://api.github.com/users/Yash9-web/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Yash9-web/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 15,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2022-09-30T15:19:02Z",
  "updated_at": "2025-09-29T07:33:40Z"
}
app.get("/",(req,res)=>{
    res.send("Learning from Chai aur Development To Deploy a Backend");
})

app.get("/github",(req,res)=>{
    res.json(GithubUser);
})
app.listen(PORT,()=>{
    console.log(`Server listening at ${process.env}`);
})