# garden

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fadarsh-garden.pages.dev&label=Status&style=flat-square&up_message=live&down_message=down)](https://adarsh-garden.pages.dev)
[![Deployed on Cloudflare Pages](https://img.shields.io/badge/Deployed%20on-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)
[![Built with 11ty](https://img.shields.io/badge/Built%20with-11ty-000000?style=flat-square&logo=eleventy&logoColor=white)](https://www.11ty.dev/)

```
https://adarsh-garden.pages.dev/
```

A personal website for ME, built with [11ty](https://www.11ty.dev/).

Tends to be a collection of my projects, blogs on moody days (non-existent), and other stuff.



## Major Pages

| Page     | Description                                      | Link (copy it yourself)                     |
|----------|--------------------------------------------------|---------------------------------------------|
| homepage | Essentially the landing page                     | `https://adarsh-garden.pages.dev/`          |
| me       | Portfolio page, hello recruiters/stalkers        | `https://adarsh-garden.pages.dev/me/`       |   
| projects | A list of all the projects I am confident in     | `https://adarsh-garden.pages.dev/projects/` |
| blogs    | Pretty self explanatory (and empty atm)          | `https://adarsh-garden.pages.dev/blogs/`    |
| contacts | A copy-tree(?) sort of contact me and my socials | `https://adarsh-garden.pages.dev/contact/`  |



## Build

**1.** Clone the repository and cd to it
  ```bash
  git clone https://github.com/ad4rsh2701/garden.git
  cd garden
  ```

**2.** Install dependencies
  ```bash
  npm install
  ```

**3.** Build the output files (in `_site`)
  ```bash
  npx @11ty/eleventy    # out dir: _site
  ```

**4.** Run locally
  ```bash
  eleventy --serve
  ```
  ```bash
  # alternatively
  npm run dev
  ```



## Deployment
The entirety of the website (in `_site` dir) is deployed at [Cloudflare Pages](https://pages.cloudflare.com/). It has a
likeable free tier, and it made sense for a static only website like garden. Plus, the better CDN helps reachability.

> [!TIP]
> To deploy your own static website on Cloudflare pages (which is on Git),
> check out the guide here: [Git integration for Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/)



## Why 11ty?
11ty (or eleventy) is a static site generator. It's possibly one of the simplest to use static site generators out there.
And for a personal website, which is entirely static, it's a perfect fit. No need to load more than the bare minimum.

Why set up all that Astro stuff when I can just use 11ty and build the same thing? I am not denying Astro's advantages,
nor do I have the knowledge to comment against it. I just tried Astro before and didn't really enjoy it.

11ty is genuinely one of the best no-frills static site generators out there! Check it out: [11ty.dev](https://www.11ty.dev/)


> [!NOTE]
> LLMs were used in the making of this site. Majorly for cleaning up the darn CSS file, getting the hang of nunjucks
> and initial prototyping. Though admittedly, I ignored most of its nitpicks and advice (and it shows, as rough edges
> and bad practices(?)).
>
> However, I recommend going through the 11ty docs first; it provides the basics accurately: [11ty Docs](https://www.11ty.dev/docs/)



## License
Licensed under the MIT License. See [License](LICENSE).
The projects listed on this site are licensed under their respective licenses.