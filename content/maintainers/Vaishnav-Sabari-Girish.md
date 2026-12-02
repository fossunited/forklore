---
layout: maintainer.njk
tags: maintainer
permalink: /maintainers/Vaishnav-Sabari-Girish/
username: "Vaishnav-Sabari-Girish"
full_name: "Vaishnav Sabari Girish"
photo: "/images/Vaishnav-Sabari-Girish_photo.jpg"
designation: "Software Engineer"
created_on: "2026-05-22T21:42:38.874492+05:30"
socials:
  - label: "GitHub"
    link: "https://github.com/Vaishnav-Sabari-Girish"
  - label: "Codeberg"
    link: "https://codeberg.org/Vaishnav-Sabari-Girish/"
  - label: "Mastodon"
    link: "https://elk.zone/mastodon.social/@vaishnavs"
  - label: "Web"
    link: "https://vaishnavs.is-a.dev"
projects:
  - name: "miru"
    project_link: "https://codeberg.org/Vaishnav-Sabari-Girish/miru"
    website_link: "https://blog.vaishnavs.is-a.dev/miru/"
    logo: "/images/Vaishnav-Sabari-Girish_miru.png"
    short_description: "Wayland-native zooming daemon"
    description: |-
     Miru is a Wayland-native zooming daemon for `wl-roots` based compositors (`niri`, `hyprland`, `mangowm` etc). Apart from zooming in/out it also allows for annotations, cursor highlighting, exporting the current view as an image. It also has a config-file based workflow and uses a basic `config.toml` file which is auto-generated on the first run. It is also keyboard centric and tries to use the keyboard as much as possible over the mouse. 
  - name: "ComChan"
    project_link: "https://github.com/Vaishnav-Sabari-Girish/ComChan"
    website_link: "https://blog.vaishnavs.is-a.dev/comchan/"
    logo: "/images/Vaishnav-Sabari-Girish_comchan.png"
    short_description: "A Blazingly Fast Minimal Serial Monitor with serial plottter TUI and more"
    description: |-
      ComChan is a blazingly fast minimal serial monitor built in Rust for embedded and hardware developers, featuring a terminal-first workflow with real-time serial plotting, hex dump modes, logging, CSV export, auto port detection, and low-latency serial communication for boards like ESP32, STM32, RP2040, Arduino, and Teensy — designed as a lightweight alternative to bloated GUI serial tools while still providing powerful debugging and telemetry analysis capabilities.

  - name: "aoc-tui"
    project_link: "https://github.com/craftty-org/aoc-tui"
    website_link: "https://github.com/craftty-org/aoc-tui"
    logo: "/images/Vaishnav-Sabari-Girish_aoc.png"
    short_description: "A TUI interface for Advent of Code"
    description: |-
      `aoc-tui` is a terminal UI for Advent of Code. Browse years/days, view the puzzle text with basic HTML styling, download your personal input, edit a solution in your $EDITOR, run it, and submit answers — all from one TUI. Submission and stars require a session Token.
---

## How to support

Please feel free to explore the projects, and if you find any issues, have suggestions, or see areas for improvement, feel free to raise an issue. If you’re interested in contributing, PRs are always welcome.

## A small brief about your project

ComChan is a blazingly fast minimal serial monitor built in Rust for embedded and hardware developers, featuring a terminal-first workflow with real-time serial plotting, hex dump modes, logging, CSV export, auto port detection, and low-latency serial communication for boards like ESP32, STM32, RP2040, Arduino, and Teensy — designed as a lightweight alternative to bloated GUI serial tools while still providing powerful debugging and telemetry analysis capabilities.

NextStd is an experimental effort to explore safer, well-defined, and modern alternatives to traditional C standard library components. The project focuses on correctness, explicit behavior, and performance, while remaining practical for real-world systems and embedded use.

## One FOSS maintainer lesson for your younger self

Consistency matters more than intensity. A small release shipped every week teaches you more than a “perfect” project sitting unfinished for months.

## Why do you do it? Why do you bother maintaining a FOSS project?

Partly because I needed better tools for myself and got tired of waiting for them to exist. But mostly because open source lets one person build something that quietly becomes useful to people they may never meet.

There’s also something satisfying about turning frustration into software instead of complaints.

## If your repo had a theme song, what would it be?

https://www.youtube.com/watch?v=kIwmrk7LoDk&list=RDkIwmrk7LoDk&start_radio=1

## Which file in your project would you most like to set on fire?

Probably the parser or compatibility layer that exists only because different devices can’t agree on what “serial output” should look like.

Half of embedded development is engineering.
The other half is archaeology.

## What's your open-source villain origin story?

My open-source villain origin story was realizing I spent more time fighting bad tooling than building actual projects.

So now I write the tools myself out of spite.

## If you had to use one emoji to convey what it is like to be a FOSS maintainer, what would it be?

🔥
