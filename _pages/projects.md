---
layout: page
title: People
permalink: /people/
description: People involved in AI and Tech Policy @ UChicago
nav: true
nav_order: 2
display_categories: [Leadership, Members]
horizontal: false
---

{% for category in page.display_categories %}
<h2 class="category">{{ category }}</h2>
{% assign people = site.people | where: "category", category | sort: "importance" %}
<div class="row justify-content-center text-center my-4">
  {% for person in people %}
  <div class="col-6 col-md-3 mb-4 px-3">
    <a href="{{ person.redirect }}"><img src="{{ person.img | relative_url }}" alt="{{ person.title }}" class="img-fluid rounded z-depth-1" style="width: 150px; height: 150px; object-fit: cover; object-position: center top;"></a>
    <div class="mt-3" style="line-height: 1.3;"><a href="{{ person.redirect }}"><strong>{{ person.title }}</strong></a></div>
    <div class="mt-1" style="line-height: 1.3;"><small>{{ person.description }}</small></div>
  </div>
  {% endfor %}
</div>
{% endfor %}
