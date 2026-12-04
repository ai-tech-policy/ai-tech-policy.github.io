---
layout: page
title: Projects
permalink: /projects/
description: Research projects by theme
nav: true
nav_order: 3
display_categories: [Government-Society Relations, Data Ecologies, Information and Communication Governance]
horizontal: false
---

The group's work is organized around three themes. Each project below belongs to one of them.

**Government-Society Relations.** How AI reshapes the boundaries between government and society: human-machine partnerships in governance, AI's effects on democratic accountability, and regulatory structures for AI. Papers: [Deep Canvassing with Automated Conversational Agents](https://doi.org/10.1177/20531680251414926) (Research & Politics 2026); [Prompting as Scientific Inquiry](https://arxiv.org/abs/2507.00163) (NeurIPS 2025).

**Data Ecologies.** The legal, social and technical mechanisms for generating, controlling, sharing and protecting data, including data separation, market dynamics and responsible data linkage. Papers: The Structural Law of Data (U. Chicago Law Review 2026); [Pneuma](https://arxiv.org/abs/2504.09207) (SIGMOD 2025); What is the Value of Data? (ACM/IMS Journal of Data Science 2025).

**Information and Communication Governance.** Content moderation, government as both regulator and producer of information, and intellectual property frameworks for AI-generated content. Papers: ["I Cannot Write This Because It Violates Our Content Policy"](https://www.usenix.org/conference/usenixsecurity25/presentation/gao-lan) (USENIX Security 2025); [Governance of AI-Generated Content](https://doi.org/10.1145/3772318.3790415) (CHI 2026); [Dark Patterns in the Opt-Out Process](https://doi.org/10.1145/3706598.3714138) (CHI 2025); Can Consumers Protect Themselves Against Privacy Dark Patterns? (UNH Law Review 2025); [Blameless Users in a Clean Room](https://arxiv.org/abs/2506.19881) (NeurIPS 2025); [Watermarking Language Models for Many Adaptive Users](https://arxiv.org/abs/2405.11109) (IEEE S&P 2025).

<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>