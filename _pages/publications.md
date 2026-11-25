---
layout: single
title: "Selected Publications"
permalink: /publications/
author_profile: true
---

<p class="publication-author-note">* denotes equal contribution; # denotes corresponding author.</p>

[Agents](#agents) · [Reasoning](#reasoning) · [Evaluation](#evaluation) · [Multimodalities](#multimodalities)

{% assign previous_area = "" %}
{% for group in site.data.publication_groups %}
{% if group.area != previous_area %}
<h2 id="{{ group.area | downcase }}">{{ group.area }}</h2>
{% assign previous_area = group.area %}
{% endif %}
{% if group.topic != "" %}<h3>{{ group.topic | escape }}</h3>{% endif %}
{% assign papers = site.data.publications | where: "area", group.area | where: "topic", group.topic %}
{% for paper in papers %}{% include publication.html %}{% endfor %}
{% endfor %}

For the full publication list, please see my [Google Scholar profile](https://scholar.google.com/citations?user=Ca08I6AAAAAJ&hl=en).
