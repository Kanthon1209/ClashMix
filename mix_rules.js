const gemini_group = {
    name: "💫Gemini",
    type: "select",
    proxies: [
        "🇯🇵 Basic-日本-BGP-01",
        "🇯🇵 Basic-日本-BGP-02",
        "🇯🇵 Pro-日本-BGP-01",
        "🇯🇵 Pro-日本-BGP-02",
        "🇯🇵 Pro-日本-BGP-03",
        "🇯🇵 Pro-日本-BGP-04",
        "🇯🇵 Pro-日本-BGP-05",
        "🇯🇵 Pro-日本-BGP-06",
        "🔰国外流量",
    ]
}

const extra_rules = [
    "DOMAIN-KEYWORD,gemini,💫Gemini",
    "DOMAIN-SUFFIX, smtp, DIRECT",
    "DOMAIN-KEYWORD, aria2, DIRECT",
    "DOMAIN-KEYWORD, msn, DIRECT",
    "DOMAIN-KEYWORD, login.live, DIRECT",
    "DOMAIN-KEYWORD, steamcommunity,🔰国外流量",
    "DOMAIN-KEYWORD, store.steampowered.com,🔰国外流量",
    "DOMAIN-KEYWORD, adblock,🔰国外流量",
    "DOMAIN-KEYWORD, mmomm,🔰国外流量",
    "DOMAIN-KEYWORD, downgit.github.io,🔰国外流量",
    "DOMAIN-KEYWORD, byrut,🔰国外流量",
    "DOMAIN-KEYWORD, arxiv.org,🔰国外流量",
    "DOMAIN-KEYWORD, reddit,🔰国外流量",
    "DOMAIN-KEYWORD, docker,🔰国外流量",
    "DOMAIN-KEYWORD, huggingface,🔰国外流量",
    "DOMAIN-KEYWORD, llama,🔰国外流量",
]

module.exports.parse = async (
    { content, name, url },
    { axios, yaml, notify }
) => {
    if (content && content.dns) {
        delete content.dns; // 如果下载的配置文件中有DNS配置, 则删除掉
    }
    if (content['proxy-groups']) { // 如果有代理组
        if (content['proxy-groups'].find(group => group.name === gemini_group.name)) {
            // map 方法返回一个新的数组
            content['proxy-groups'] = content['proxy-groups'].map(group => {
                if (group.name === gemini_group.name) { // 如果原来的代理组中有 Gemini 配置
                    // 那么删除掉, 用我们自己定义的组
                    return gemini_group; // 替换现有的 Gemini 组
                }
                return group; // 保持其他组不变
            });
        } else {
            content['proxy-groups'].push(gemini_group); // 没有 Gemini 代理组, 那么就添加我们自己的
        }
    }
    if (content && content.rules) {
        content.rules = extra_rules.concat(content.rules) // 合并额外规则, extra 在前
    }
    return content; // 展开 content, 
};