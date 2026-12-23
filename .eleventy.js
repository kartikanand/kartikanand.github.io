const { feedPlugin } = require("@11ty/eleventy-plugin-rss");

module.exports = function(eleventyConfig) {

  // Eleventy 3 disables indented code blocks by default; our posts rely on them.
  eleventyConfig.amendLibrary("md", (mdLib) => mdLib.enable("code"));

  eleventyConfig.addFilter("inSeries", (posts, series) =>
    posts.filter((post) => post.data.series === series));
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("_posts/*.md")
      .filter((post) => post.data.category === "blog" && post.data.hidden !== true)
      .sort((a, b) => a.date - b.date)
  );

  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 0 },
    metadata: {
      language: "en",
      title: "Kartik Anand",
      subtitle: "Notes on Python, C, terminals and the web.",
      base: "https://www.kartikanand.com/",
      author: { name: "Kartik Anand" },
    },
  });

  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("assets/images/");

  return {
    dir: {
      input: ".",
      includes: "_includes",
      layouts: "_layouts",
      htmlTemplateEngine: "liquid",
      dataTemplateEngine: "html",
      output: "_site",
    },
  };
};
