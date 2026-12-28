---
title: Visualising the spread of a hypothetical pandemic | Prasanta Kumar Dutta

description: Visualising a simulated contagion spill from the Amazon rainforest that could lead to the next pandemic.

keywords: Globe visualisation, Simulation, Pandemic visualisation, Data Journalist, Graphics Journalist, Reuters Graphics Journalist, Data Visualisation Developer, Data Visualization Developer, Narrative Cartographer, User Interface Designer, User Experience Designer, Communication Designer, Data Storyteller, Information Designer, Graphic Designer, Art Director, User-centered design, UX, UI, Data Artist, Web Designer, Web Developer, Front-end Web Developer, Photographer, Traveller, Creative writer, Electronics and Communication Engineer, National Institute of Design, National Institute of Technology Durgapur, Prasanta, PrasantaKrDutta, Prasanta Kumar Dutta, Prasanta KrDutta, pkddapacific, pkd.dapacific, pkd_da_pacific, daPacific.

image: bats-pandemic.webp
type: project
date: '2023-05-16'
modified: '2026-10-12'
published: true

categories:
  - Reuters
  - Data Visualisation
  - Infographics


links: 
  - type: project
    url: https://www.reuters.com/investigates/special-report/global-pandemic-bats-spread/
    label: 📔 View Project
    target: _blank

  - type: doc
    url: projects/bats-pandemic/
    label: 🗒️ Read more

awards:
  - type: Society of Environmental Journalists (SEJ) Awards
    logo: awards/sej.webp
    url: https://www.sej.org/kevin-carmody-award-outstanding-investigative-reporting-large-sej-23rd-annual-awards-reporting
    label: 🏆 Winner, Investigative Reporting, 2024

  - type: Online Journalism Awards (OJAs)
    logo: awards/oja.webp
    url: https://awards.journalists.org/entries/the-bat-lands/
    label: 🏆 Winner, Truth in Science Award, 2024

  - type: Scripps Howard Journalism Awards
    logo: awards/scripps.webp
    url: https://scripps.com/fund/news/scripps-howard-fund-announces-winners-of-71st-scripps-howard-journalism-awards/#:~:text=Excellence%20in%20Multimedia%20Journalism
    label: 🏆 Winner, Excellence in Multimedia Journalism, 2024

  - type: The Sigma Awards
    logo: awards/sigma.webp
    url: https://www.sigmaawards.org/shortlist-2024/
    label: ⭐ Finalist, 2024

  - type: The Whitman Bassow Award
    logo: awards/whitman.webp
    url: http://web.archive.org/web/20260215071544/https://opcofamerica.org/Awardarchive/the-whitman-bassow-award-2023/
    label: 🏆 Winner, International Environmental Reporting, 2023

  - type: Association of Healthcare Journalists
    logo: awards/ahcj.webp
    url: https://healthjournalism.org/contest-entry/the-bat-lands/
    label: 🏆 Winner, Public Health Reporting, 2023

  - type: John B. Oakes Award
    logo: awards/oakes.webp
    url: https://journalism.columbia.edu/news/2024-oakes-award
    label: ⭐ Finalist, 2023


intro:

  hed: Visualising a future pandemic

  dek: "Reuters published a five-part special report that dives deep into how human destruction of wild areas is amplifying pandemic risk from bats. For the project, data reporters worked with specialists to develop an epidemiological simulation using disease dynamics, population size and density, regional commuting patterns, and worldwide airline traffic to understand how a contagion spill from the Amazon might prove catastrophic—a scenario scientists say could easily happen.

  <br/>
  I had the opportunity to design and develop this visualisation for the story. "

  img: projects/bats-pandemic/hero.webp

  duration: 10 weeks

  url: 'https://www.reuters.com/investigates/special-report/global-pandemic-bats-spread/#bats-brazil-scrolling-section'

  client: Reuters

  quote: “If you’re not looking for a novel virus, you’re not seeing it” — Ana Pastore y Piontti, co-author, Charting the Next Pandemic
---

<script>
  import Container from '$lib/components/ui/Container/index.svelte';
  import LinkButton from '$lib/components/ui/LinkButton/index.svelte';
  import OverflowImage from '$lib/components/ui/OverflowingImage/index.svelte';
  import ReferralCard from '$lib/components/ui/ReferralCard/index.svelte';
  import Video from '$lib/components/ui/Video/index.svelte';
</script>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## Creative brief

</div>
<div class="dek col-span-md-7">

To understand how a novel pathogen spilling out of the Amazon might spark the next pandemic, Reuters used an epidemiological model to simulate the spread of a virus even more contagious than COVID-19 – a scenario scientists say could easily happen. I was tasked with coming up with a visualisation that shows the phenomenon and its global impact using the narration of the hypothetical virus.

</div>
</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## Understanding the data

</div>
<div class="dek col-span-md-7">

The simulation, modelled by the data team using <LinkButton label='GleamViz'  url='https://www.gleamviz.org/' /> – a simulator for epidemiological modelling, produced two simple datasets --

- <p>Seedings: a list of source and target cities that the virus spread to from day 0 to day 180.</p>
- <p>Infections: cases estimated in every city and daily global totals.</p>

If you are curious about how the data was generated by the simulation, you can read more about it <LinkButton label='here'  url='https://www.reuters.com/investigates/special-report/global-pandemic-bats-methodology/' />.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=720 maxWidth='180%' shadow="{true}" url='media/projects/bats-pandemic/fig_2.webp' alt="Spreadsheet preview of the two datasets, seedings and infections, as viewed on Google Sheets." caption="Preview of the two datasets as viewed on Google Sheets." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

</div>
<div class="dek col-span-md-7">

Since the data included geographic coordinates, my first response was to load it up in QGIS–a geospatial analysis tool– to see what the spread of the cities looked like. It was evident that there was quite an overlap of cities—the same city turned into a transmitter once it was infected with the virus.

</div>
<div class="hed col-span-md-5">

### What does the transmission look like?

</div>
<div class="dek col-span-md-7">

I split the seedings into source and destination datasets and ran them through the hub-spoke algorithm in QGIS to generate virus “flight paths.” Animating those paths with the QGIS Temporal Controller tool gave me an overview of what was happening over a period of 180 days.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=480 maxWidth='150%' shadow="{true}" url='media/projects/bats-pandemic/fig_3.gif' alt="Animated QGIS map of virus seedings over time, starting in Brazil and spreading across the world." caption="Animated view of the virus seedings in QGIS. It is evident that the transmission starts slowly in Brazil and then speeds up as it spreads all over the world." />

<OverflowImage breakpoint=480 maxWidth='150%' shadow="{true}" url='media/projects/bats-pandemic/fig_4.webp' alt="Static map of all seedings at the end of the 180 day period, with dense clusters of lines around major cities." caption="All seedings at the end of the 180 day period. It highlights that some cities (like national capitals, and tourist destinations) are hotspots of transmission." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="col-start-md-6 col-span-md-7">

Now that I had an overview of the data, I wanted to delve into the numbers for insights into the dynamics of the hypothetical spread. I loaded it up in an <LinkButton label='Observable Notebook'  url='https://observablehq.com/' /> —my tool of choice for data analysis beyond Microsoft Excel. I can use javascript array functions or d3-array methods to quickly transform and understand the data and then visualise insights using the Plot library.

The result, shown below, was a connected dot plot that served as a timeline for the spread. Each dot represents a city, and is coloured by country. The y-axis is the time scale—the number of days since the original outbreak. (Note that the lower values on the y-axis are early days, so the only dots are in grey, the colour of Brazil.) The x-axis is the number ID assigned to the cities for easy mapping of source and targets.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=720 maxWidth='180%' shadow="{false}" url='media/projects/bats-pandemic/fig_5.webp' alt="Connected dot plot with cities on the x-axis and days on the y-axis, dots coloured by country and lines showing transmissions." caption="A connected dot plot with cities (identified by a numeric ID) on the x-axis and days on the y-axis. Dots show the target city, coloured by country. A line shows a transmission on a particular day. This view helped visually narrow down when transmissions went international (longer lines) from Brazil (around day 60)." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

### When do most seedings occur around the world?

</div>
<div class="dek col-span-md-7">

The data showed that the outbreak starts in South America and spreads first to North America before moving to Europe, Asia, and Africa. Transmissions peak after about three months of circulation.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=720 maxWidth='180%' shadow="{false}" url='media/projects/bats-pandemic/fig_6.webp' alt="Bar charts of the seedings grouped by continent over time." caption="Distribution of the seedings grouped by continent." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

### What do infection trends look like?

</div>
<div class="dek col-span-md-7">

The spread of new cases follows an exponential trend as expected from a viral outbreak.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=720 maxWidth='180%' shadow="{false}" url='media/projects/bats-pandemic/fig_7.webp' alt="Two charts of daily global infections: new cases on the left and cumulative cases on the right." caption="Daily global infections–new cases (left) and cumulative (right)." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## Ideating the narrative and the visuals

</div>
<div class="dek col-span-md-7">

The primary aspect of the data was how the virus spreads over time and space. By focusing on these variables in the data, I drafted an outline, as follows:

- The virus started from Altamira, Brazil and got transmitted locally
- The virus broke free and moved to the US
- Eventually, it spread to Europe and Asia
- Cities emerged as viral hotspots
- Nearly the entire world is affected by the hypothetical pandemic

</div>
<div class="hed col-span-md-5">

</div>
<div class="dek col-span-md-7">

I looked at visualisations from Gleamviz and other sources for inspiration around epidemic visualisation. I found many geo-visualisations or network diagrams that show viral propagation.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=480 maxWidth='150%' shadow="{false}" url='media/projects/bats-pandemic/fig_8.webp' alt="Collage of epidemic visualisations from Gleamviz and other sources, showing maps and network diagrams of viral spread." caption="Epidemic visualisation inspiration." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

</div>
<div class="dek col-span-md-7">

I plotted the seedings using a d3-graph on Observable. One thing this graph doesn’t show is geography, which makes it hard to demonstrate some of the points in the narrative. It looks good though, as it visually resonates with the form of a virus.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=720 maxWidth='180%' shadow="{false}" url='media/projects/bats-pandemic/fig_9.webp' alt="Seedings drawn as force-directed network graphs that resemble virus particles." caption="Seedings as force-directed graphs." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="col-start-md-6 col-span-md-7">

Placing the seedings on a globe solved the geography problem. A globe is a familiar form and carries a lot of impact for a story about something that touches the entire world, so I drew the infections as circles over the cities.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=720 maxWidth='180%' shadow="{false}" url='media/projects/bats-pandemic/fig_10.webp' alt="Seedings drawn as lines on a globe, with infections shown as circles over the cities." caption="Seedings on a globe, with infections as circles." />

<OverflowImage breakpoint=480 maxWidth='150%' shadow="{true}" url='media/projects/bats-pandemic/fig_11.gif' alt="Animated mockup of the transmission narrative playing out on the globe." caption="A mockup of the transmission narrative on the globe." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## Building the globe visualisation

</div>
<div class="dek col-span-md-7">

I built the chart as a standalone module that could be dropped into the story and driven by the narrative. It needed a long list of features.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=720 maxWidth='180%' shadow="{false}" url='media/projects/bats-pandemic/fig_12.webp' alt="Eight sticky notes listing the planned features: animated seeding lines, local and international transmission, lofted flight paths, pulsing beacons, infection symbols, text labels, globe design effects, and fly to location, spin, drag and zoom." caption="The feature list for the globe chart." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="col-start-md-6 col-span-md-7">

A flat circle does not look like a globe, so I used layers of light and shadow gradients to give it depth and a 3D feel.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=480 maxWidth='150%' shadow="{false}" url='media/projects/bats-pandemic/fig_13.webp' alt="A globe built from layered light and shadow gradients." caption="The globe, built from layered light and shadow gradients." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="col-start-md-6 col-span-md-7">

Rendering the 2,000+ animated lines on a canvas dropped the frame rate below 10 FPS. Instead of learning three.js from scratch, I moved the drawing to PIXI.js, a WebGL renderer, and kept d3 for the projections and the data. The chart became a stack of layers, each rendered on its own.

</div>
</Container>

<Container width="lg">

<OverflowImage breakpoint=480 maxWidth='150%' shadow="{false}" url='media/projects/bats-pandemic/fig_14.webp' alt="Diagram of the rendering layers that make up the visualisation." caption="The layers of the visualisation." />

<Video id="video-globe-demo" url="media/projects/bats-pandemic/fig_15.mp4" poster="media/projects/bats-pandemic/fig_15-poster.webp" caption="A demo of the chart module with all its features." />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## Designing for the story

</div>
<div class="dek col-span-md-7">

The chart module could do a lot, but the story needed only some of it. As the art direction moved to dark mode, I settled on a grayscale palette with red as the single spot colour, and scaled back the exploratory features so the visualisation would serve the narration. The final piece is a scrollytelling experience built with Svelte and tuned to run smoothly on laptops.

Compelling stories can be told with familiar tools. A few well-chosen ones, QGIS, Observable, d3, PIXI.js and Svelte, were enough to take a spreadsheet of seedings to a globe that readers could scroll through.

The visualisation is part of Reuters' five-part special report on how the destruction of wild areas amplifies pandemic risk from bats. This case study was first written up on <LinkButton label='Nightingale' url='https://nightingaledvs.com/visualising-the-spread-of-a-hypothetical-pandemic/' />, the journal of the Data Visualization Society.

<ReferralCard
    url="https://www.reuters.com/investigates/special-report/global-pandemic-bats-spread/"
    image="https://www.reuters.com/investigates/special-report/assets/global-pandemic-bats-spread/mastheads/spread.jpg?v=471801180823"
    title="Deep in the Amazon, scientists race to find unknown bat viruses"
    description="Researchers are racing to study the Amazon’s bats, the viruses they carry and the epidemiological risks we could unleash as we destroy their little-known habitats."
  />

</div>
</Container>

<Container width="xl">

<Video id="video-final-story" url="media/projects/bats-pandemic/scroll-section.mp4" poster="media/projects/bats-pandemic/scroll-section-poster.webp" caption="Scrolling through the final story: the virus leaves Altamira, reaches Mexico City and Miami, and spreads across the globe over 180 days." />

</Container>
