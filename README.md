<a name="top"></a>

<div align="center">

<img src="https://github.com/kungfux/qupid/blob/main/public/logo.png" alt="Qupid logo" title="Qupid" height="256">

# Qupid

Effortlessly build landing page for your product with declarative configuration and customizable sections. Qupid is made to prepare and build the landing page quickly.

Qupid is a React project that is constructed from your configuration definition where you describe what sections of the website you need and in which order. Then, your static website is being generated that you can publish.

All you need is to choose what sections do you need and specify the content like titles, subtitles, pictures in a single YAML configuration file like the following.

</div>

```yml
site:
  title: Qupid
  description: Effortlessly build landing page for your product with declarative configuration and customizable sections.
  faviconUrl: /favicon.ico

sections:
  header: ...
  hero: ...
  features: ...
  footer: ...
```

## 📃 Table of contents

- [✅ Features](#-features)
  - [🥇 Sections](#-sections)
  - [🥈 Built-in capabilities](#-built-in-capabilities)
- [🚀 How to Use](#️-how-to-use)
- [🛠️ Configuration](#-configuration)
  - [⚓ Section anchors](#-section-anchors)
- [🤝 Feedback and Contributions](#-feedback-and-contributions)
- [📃 License](#-license)

## ✅ Features

### 🥇 Sections

> [!NOTE]
> Most of the components are optional. Omit property declaration in the configuration if you don't need a section to display particular component.

| Type   | HTML Element | Components available                              |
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

### 🥈 Built-in capabilities

| Area | Capability                          |
| ---- | ----------------------------------- |
| UI   | Dark theme support                  |
|      | Responsive design                   |
|      | Customizable themes (colors, fonts) |
|      | Markdown support                    |

## 🚀 How to Use

## 🛠️ Configuration

### ⚓ Section anchors

Section to render is being identified from the section type e.g. `type: hero` as in the example below while section key `hero1` is converted into section's `id` that can be used in anchor links. Let's say you want to add a header links poiting to the section.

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

## 🤝 Feedback and Contributions

## 📃 License

The project is free to use and licensed under [MIT License](LICENSE).

[🔝 Back to top](#top)

```

```
