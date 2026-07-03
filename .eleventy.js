module.exports = (cfg) => {
    cfg.addPassthroughCopy({"public/style.css": "style.css"});
    cfg.addPassthroughCopy({"public/assets/garden-favicon.svg": "assets/garden-favicon.svg"});
    return {
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes"
        }
    };
};