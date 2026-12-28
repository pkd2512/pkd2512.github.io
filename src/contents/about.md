---
# Metadata
title: About | Prasanta Kumar Dutta

description: Meet Prasanta Kumar Dutta, an engineer turned information designer from India, working where design, code and journalism meet at Reuters.

keywords: Data Journalist, Graphics Journalist, Reuters Graphics Journalist, Data Visualisation Developer, Data Visualization Developer, Narrative Cartographer, User Interface Designer, User Experience Designer, Communication Designer, Data Storyteller, Information Designer, Graphic Designer, Art Director, User-centered design, UX, UI, Data Artist, Web Designer, Web Developer, Front-end Web Developer, Photographer, Traveller, Creative writer, Electronics and Communication Engineer, National Institute of Design, National Institute of Technology Durgapur, Prasanta, PrasantaKrDutta, Prasanta Kumar Dutta, Prasanta KrDutta, pkddapacific, pkd.dapacific, pkd_da_pacific, daPacific.

image: share.webp

type: page

intro:
  hed: Prasanta Kumar Dutta

  dek: Prasanta Kumar Dutta is an award-winning Information Experience Designer from India, working at the intersection of design, code, and journalism at Reuters. With a background in engineering and design, he crafts data-driven pieces that visually narrate important stories and solve problems in an aesthetically engaging way. Outside the newsroom, Prasanta writes and performs poetry and comedy, and dabbles in generative art, photography, and zine-making. He co-hosts a creative coding meetup in London that brings together artists, technologists, and enthusiasts. He also teaches and speaks on data visualisation, design, and narrative cartography at leading institutions across&nbsp;India.

  img: hero.webp

published: true
---

<script>
  import Container from '$lib/components/ui/Container/index.svelte';
  import LinkButton from '$lib/components/ui/LinkButton/index.svelte';
  import BioCard from '$lib/components/custom/about/BioCard/index.svelte';
  import ReferralCard from '$lib/components/ui/ReferralCard/index.svelte';
  import awards from '$contents/data/awards.csv';

</script>

<BioCard hed={intro.hed} dek={intro.dek}/>

<Container width=md style="text-align: center; margin-top: var(--space-m); margin-bottom: var(--space-xl);">

 <LinkButton solid="{true}"   url="https://prasantakrdutta.notion.site/Prasanta-Kumar-Dutta-7e14ed79579f40bdab9d739a8a576ea2" label="View My Resume" />

</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## A storyteller, passionate about data visualisation

</div>
<div class="dek col-span-md-7">

At <LinkButton  label='Reuters' url='https://www.reuters.com/authors/prasanta-kumar-dutta/' />, I work mainly with the Europe desk covering breaking news as well as graphics-driven stories. My work typically involves a combination of research and data analysis, data gathering, ideating visuals, making maps and charts, and putting them all together on a responsive webpage.

I combine my knowledge of designing interfaces with my love for coding (HTML/CSS/JS). I have extensively used D3 to develop interactive dataviz along with other libraries for canvas-based graphics. For data analysis, I mainly rely on Excel, Observable Notebooks and a pinch of Python when required. I also
enjoy working with spatial datasets and a big part of my work needs me to make maps from raw datasets using tools like QGIS. For design, I mainly use Adobe Illustrator and Figma, along with other photo and video tools in the suite.

Based in London, I give talks, teach, and run workshops and masterclasses on data visualisation, information design and maps, both in person and online.

My work has been recognised with <LinkButton  label='numerous awards' url='https://www.linkedin.com/in/pkddapacific/details/honors/' /> including:

<ul>
{#each awards as award}
<li>{award.alt}</li>
{/each}
</ul>

<ReferralCard url="https://datajournalism.com/read/blog/best-data-journalism-projects-2021#vaccination-tracker-reuters" image="https://s3.eu-central-1.amazonaws.com/datajournalismcom/long-reads/best-data-journalism-projects-2021/roundup2021-2.jpg" title="Data journalism roundup 2021" description="Featuring the Reuters COVID-19 vaccination tracker"
/>

</div>
</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## An engineer turned information designer

</div>
<div class="dek col-span-md-7">

I began my journey as most Indians do -- by pursuing an undergrad in engineering. I graduated from <LinkButton  label='National Institute of Technology Durgapur, India' url='https://nitdgp.ac.in/' /> with a Bachelor of Technology in Electronics & Communication Engineering in 2015. During that time, I developed an interest in <LinkButton  label='robotics' url='https://www.slideshare.net/secret/FYLgD09ElKVZ7F' />, <LinkButton  label='movie-making' url='https://www.youtube.com/watch?v=KEBk9fZOdEY' /> and of course <LinkButton  label='graphic design' url='https://www.behance.net/gallery/22482999/MOTOR-Zundung-5' />. A year later, I decided to seek a formal education in design which led me to pursue a Master's in Information Design from <LinkButton  label='National Institute of Design Bangalore, India' url='https://nid.edu/academics/programmes/master-of-design-mdes/information-design-mdes.html' />.

In the meanwhile, I briefly worked as --

- An Assistant Manager at an e-learning startup, where I managed the creation and curation of high school maths and science content among other things.

- A Graphic Designer at a digital marketing agency, where I designed ads, infographics and other <LinkButton  label='promotional materials' url='https://www.facebook.com/eklakshyatransformations/videos/1623378141305834' />.

- A freelance UX-UI designer for a digital commerce app, where I ideated user journeys and designed app screens and other <LinkButton  label='UI assets' url='https://www.behance.net/gallery/52114777/Icon-Design-for-local-shopping-app-Bottleview' />.

</div>
</Container>

<Container grid style="margin-block-start:var(--space-xl)">
<div class="hed col-span-md-5">

## An aspiring artist and an avid experimenter

</div>
<div class="dek col-span-md-7">

I love to dabble in generative and digital art when I can. You can find some of my explorations on <LinkButton  label='Instagram' url='https://www.instagram.com/thebongartista/' /> or on my <LinkButton  label='blog' url='https://medium.com/diarium-da-pacific/tagged/projects' />. As I come across new technology, I love to try it out for fun and see how it might be useful for my area of work. <LinkButton label='Reach out' url='#contact' /> if you would like to buy or exhibit my artwork!

</div>
</Container>

<Container width=md>

<figure>

![My logo, reading PKD, imagined as islands in the Pacific generated using ControlNet v1.1.](/media/pkd-islands.webp)

<figcaption>
My logo, imagined as islands in the Pacific generated using ControlNet v1.1.
</figcaption>

</figure>

</Container>

<Container width=md style="text-align: center; margin-top: var(--space-m); margin-bottom: var(--space-xl);">

 <LinkButton solid="{true}"   url="https://www.redbubble.com/people/daPacificArt/shop" label="Shop art prints" />

</Container>

<Container width=md>

My experiments don't stop in the digital realm. When I am not working, you can find me exploring places and indulging in the <LinkButton  label='culinary arts' url='https://www.instagram.com/thebongbawarchi/' />.

<div style=text-align:center;><ReferralCard url="https://medium.com/diarium-da-pacific/cooking-is-therapy-424efbdc4570" image="/media/cooking.webp" title="Cooking is therapy" description="How a designer finds solace in the culinary arts to exercise his creative senses"
/></div>

</Container>
