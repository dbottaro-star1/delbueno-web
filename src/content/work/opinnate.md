---
title: "Turning 152 firewalls into a map that answers questions"
seoTitle: "Opinnate: Network Security Topology UX Case Study"
description: "How we redesigned Opinnate's network topology view: 152 firewall devices grouped into 11 readable zones, three zoom levels and answers in plain words."
client: "Opinnate"
summary: "We redesigned the network topology view of Opinnate, a European platform for managing firewall policies. 152 devices now read as 11 zones, and the three questions security teams actually ask are the way in."
industry: "Network security"
services: ["Product design", "User interviews", "Client survey", "Competitive research", "Data visualization", "Interaction design"]
metrics:
  - value: "152"
    label: "firewall devices in one readable map"
  - value: "11"
    label: "zones that group them all"
  - value: "3"
    label: "zoom levels: site, zone and node"
cover: "../../assets/work/opinnate/cover.webp"
coverAlt: "Opinnate network topology with eleven zones drawn as numbered circles, in front of a second screen that traces an allowed path"
theme: 'zones'
signature:
  heading: "152 devices. 11 zones. One answer."
  text: "Security engineers never talked about 152 firewalls. They talked about the DMZ, the core, the extranet. So we stopped tuning the layout and changed what a dot on the map means."
story:
  heading: "From the whole estate to a single rule"
  frame: "desktop"
  steps:
    - title: "Start with the sites"
      text: "The widest view shows four sites and what each one is made of. Every small tile is a real device and its vendor, so the whole estate fits in one look."
      src: "../../assets/work/opinnate/step-sites.webp"
      alt: "Opinnate topology grouped by site, with four blocks of vendor tiles and their device counts"
    - title: "Move in to the zones"
      text: "Each zone is a circle with its device count. The lines carry the number of connections, and alerts from the devices inside rise to the edge of the circle."
      src: "../../assets/work/opinnate/step-zones.webp"
      alt: "Opinnate topology grouped by zone, with eleven numbered circles joined by lines and red alert badges"
    - title: "Reach the device"
      text: "Only now do individual firewalls appear, with vendor, zone, number of rules and risk. The detail was never removed. It waits until someone asks for it."
      src: "../../assets/work/opinnate/step-nodes.webp"
      alt: "Opinnate topology at node level, with six firewalls and a card showing vendor, zone, rules and risk"
    - title: "Get the verdict"
      text: "Rule Check lights up the path and says the result in words: allowed, four hops, permitted end to end. Everything off the path fades back."
      src: "../../assets/work/opinnate/step-verdict.webp"
      alt: "Opinnate rule check with a green path across the network and an allowed result with four hops"
gallery:
  - src: "../../assets/work/opinnate/camino.webp"
    alt: "Close view of an Opinnate rule check, with the traced path in green and the allowed verdict below it"
  - src: "../../assets/work/opinnate/sitios.webp"
    alt: "Close view of the four Opinnate sites, each one built from small vendor tiles"
  - src: "../../assets/work/opinnate/nodos.webp"
    alt: "Close view of six Opinnate firewalls with one selected and its details open"
year: 2026
order: 3
---

## Overview

Opinnate is a European network security company. Its platform manages firewall policies for large organizations that run equipment from several vendors at once. The topology view is meant to be their map of all of it.

With a demo network the map looked fine. With a real customer, more than 150 devices and their connections turned into overlapping labels and crossing lines. We redesigned the experience so it holds up at that size.

## The challenge

The people who open this screen are firewall administrators in the middle of a change and analysts in the middle of an incident. That is the worst moment to misread a diagram.

It was also an open problem across the category. We studied the main products in the market and found the same failure in all of them: a network graph that works in a demo and stops carrying information past a few dozen devices.

## What we did

We interviewed Opinnate users one by one and ran a survey with the company's clients. Two things came back every time. Nobody opens the map to browse, they arrive with a question. And they think in zones, not in devices. That gave us the direction:

- **Zoom that changes meaning.** Sites, then zones, then devices. Each level shows what is useful at that distance and nothing else.
- **Questions first.** Find IP, Find Path and Rule Check moved out of a hidden menu to the top of the screen.
- **Alerts that travel up.** A problem on one device is visible from the zone that contains it.
- **A result in words.** The path is drawn, and the verdict is written next to it.

We also weighed improving the automatic layout and asking for a filter before drawing anything. The first only delays the collapse. The second removes the map altogether.

## Results

The topology went from a picture that got worse with every new device to a tool that stays readable at any size. The data and the engine underneath are the same. What changed is what each shape means at each level.

Part of the clients who answered the survey also joined an advisory panel, so the product team has real users to test the next decisions with.
