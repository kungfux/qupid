<a name="top"></a>

<div align="center">

<img src="https://github.com/kungfux/qupid/blob/main/public/logo.png" alt="Qupid logo" title="Qupid" height="96">

# Qupid

Effortlessly build landing page for your product with declarative configuration and customizable sections. Qupid is made to prepare and build the landing page quickly.

🚀 [Demo](https://kungfux.github.io/qupid/) | 📚 [Storybook](https://kungfux.github.io/qupid/storybook/) | ⚡️ [Stackbitz](https://stackblitz.com/github/kungfux/qupid?file=configuration.yaml) | 🐙 [GitHub](https://github.com/kungfux/qupid)

\*\*\*

Qupid is a React project that is constructed from your configuration definition where you describe what sections of the website you need and in which order. Then, your static website is being generated that you can publish.

\*\*\*

All you need is to choose what sections do you need and specify the content like titles, subtitles, pictures in a single YAML configuration file like below.

</div>

```yml
site:
  title: Qupid
  description: >
    Effortlessly build landing page for your product
    with declarative configuration and customizable sections.
  faviconUrl: /favicon.ico

sections:
  header:
    type: header
  hero:
    type: hero
  features:
    type: features
  footer:
    type: footer
```

## 📃 Table of contents

- ✅ [Features](#-features)
  - 🥇 [Sections](#-sections)
  - 🥈 [Built-in capabilities](#-built-in-capabilities)
- 🚀 [How to Use](#️-how-to-use)
- 🛠️ [Configuration](#-configuration)
  - 🕸️ [Site block](#-site-block)
  - 🧱 [Sections block](#-sections-block)
  - 🎨 [Theme block](#-theme-block)
  - ⚓ [Section anchors](#-section-anchors)
  - Ⓜ️ [Markdown support](#ⓜ️-markdown-support)
  - 🔣 [Font Awesome support](#-font-awesome-support)
  - 🖼️ [Images and light/dark themes](#️-images-and-lightdark-themes)
- 🤝 [Feedback and Contributions](#-feedback-and-contributions)
- 📃 [License](#-license)

## ✅ Features

### 🥇 Sections

> [!TIP]
> See [Storybook](https://kungfux.github.io/qupid/storybook/) for live demo of each section and how to configure them or use [Stackblitz](https://stackblitz.com/github/kungfux/qupid?file=configuration.yaml) to play with the configuration.

| Type   | HTML Element | Elements available                                |
| ------ | ------------ | ------------------------------------------------- |
| header | `<header>`   | Logo                                              |
|        |              | Title                                             |
|        |              | Navigation links                                  |
|        |              | Light/dark theme switcher                         |
| footer | `<footer>`   | Logo                                              |
|        |              | Description                                       |
|        |              | Icon links                                        |
|        |              | Copyright text                                    |
| hero   | `<section>`  | Image                                             |
|        |              | Title                                             |
|        |              | Subtitle                                          |
|        |              | Primary and secondary buttons                     |
| cards  | `<section>`  | Title                                             |
|        |              | Subtitle                                          |
|        |              | Cards (icons with title and description)          |
| steps  | `<section>`  | Title                                             |
|        |              | Subtitle                                          |
|        |              | Steps (numbered icons with title and description) |
| faq    | `<section>`  | Title                                             |
|        |              | Subtitle                                          |
|        |              | Questions with answers                            |

> [!NOTE]
> Most of the elements are optional. Omit property declaration in the configuration if you don't need a section to display particular element.

### 🥈 Built-in capabilities

| Area | Capability                          |
| ---- | ----------------------------------- |
| UI   | Dark theme support                  |
|      | Responsive design                   |
|      | Customizable themes (colors, fonts) |
|      | Markdown support                    |
|      | Font Awesome support                |
|      | Image inversion for light/dark mode |

## 🚀 How to Use

TODO: Complete 'How to Use' section.

## 🛠️ Configuration

Configuration that describes the structure and the content of the website to be generated should be defined in the `configuration.yaml` file in the root of the project. There are 3 main configuration blocks: `site`, `sections`, and optinally `theme`.

### 🕸️ Site block

`Site` block is used to define site's title, description, favicon, and SEO-related settings.

```yml
site:
  title: Qupid
  description: >
    Effortlessly build landing page for your product
    with declarative configuration and customizable sections.
  faviconUrl: /favicon.ico
```

### 🧱 Sections block

Use `sections` block to define which sections should display and in which order. Each section has it's own configuration entries.

```yml
sections:
  header:
    type: header
  hero:
    type: hero
  features:
    type: features
  footer:
    type: footer
```

### 🎨 Theme block

`Theme` block can be used to override the default theme including colors and fonts.

```yml
theme:
  colors:
    background: 'oklch(1.0000 0 0)'
    foreground: 'oklch(0.1884 0.0128 248.5103)'
    ...
    font-sans: 'Open Sans, sans-serif'
    font-serif: 'Georgia, serif'
    font-mono: 'Menlo, monospace'
    dark:
      background: 'oklch(0 0 0)'
      foreground: 'oklch(0.9328 0.0025 228.7857)'
      ...
      font-sans: 'Open Sans, sans-serif'
      font-serif: 'Georgia, serif'
      font-mono: 'Menlo, monospace'
```

The easiest way to customize a theme is to use online tools like https://tweakcn.com/ or https://ui.shadcn.com/themes to generate all necessary keys and values.

### ⚓ Section anchors

Section to render is identified from the section type e.g. `type: hero` as in the example below while section key `hero1` is converted into section's `id` that can be used in anchor links. Let's say you want to add a header links poiting to a section. Then, the configuration may looks like the following.

```yml
sections:
 header:
    type: header
    links:
      hero:
        text: Link to Hero Section
        href: '#hero1'

  hero1:
    type: hero
```

### Ⓜ️ Markdown support

Configuration settings under `sections` block that expect the text to display as a value (e.g. `title`, `subtitle`, `description`, `copyright`, `question`, `answer`), support [markdown](https://www.markdownguide.org/) format. This is useful to make the text bold, or add a link instead of a text.

```yml
sections:
  faq:
    type: faq
    title: Frequently Asked Questions
    subtitle: '**Answers** to common questions.'
    items:
      - question: '*Can I use Markdown with Qupid?*'
        answer: >
          Yes! You can use Markdown for:
          - **Bold text**
          - _Italic text_
          - [Links](https://example.com)
          - `Inline code`
          - Lists and more
```

### 🔣 Font Awesome support

Image settings like `image`, `logo`, `icon` support [Font Awesome](https://fontawesome.com/icons).

```yml
sections:
  header:
    type: header
    logo:
      href: # Omit image path for Font Awesome icon
      fa: fas fa-rocket
```

### 🖼️ Images and light/dark themes

To make images adapt to light/dark themes, you can specify `invert-on` setting with either `light` or `dark` value. The image will be inverted when the specified theme is active.

```yml
sections:
  hero:
    type: hero
    image:
      href: /hero-light.png
      invert-on: dark
```

## 🤝 Feedback and Contributions

Feel free to contribute by reporting issues, suggesting features, or submitting pull requests on the [GitHub repository](https://github.com/kungfux/qupid).

## 📃 License

The project is free to use and licensed under [MIT License](LICENSE).

[🔝 Back to top](#top)
