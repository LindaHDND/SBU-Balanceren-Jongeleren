const acroVideos = [
  {
    "name": "Bolk",
    "group": "Tweetal",
    "url": "https://www.youtube.com/watch?v=lVLPu8YljKw"
  },
  {
    "name": "Vliegtuig",
    "group": "Tweetal",
    "url": "https://www.youtube.com/watch?v=STVsDj8wv-s"
  },
  {
    "name": "Schouderstand",
    "group": "Tweetal",
    "url": "https://www.youtube.com/watch?v=raqRC5p4oOI"
  },
  {
    "name": "V-hang",
    "group": "Tweetal",
    "url": "https://www.youtube.com/watch?v=eQIDbaA4Ht4"
  },
  {
    "name": "Omgekeerde v-hang met opsprong",
    "group": "Tweetal",
    "url": "https://www.instagram.com/reel/DAitUEeg_tY/?igsh=NmkzOWd4aXVsZ2Zm"
  },
  {
    "name": "2 tal vliegtuig",
    "group": "Tweetal",
    "url": "https://www.instagram.com/reel/DATaecBS_aS/?igsh=MXRsdjV6ZDhraXMwbQ%3D%3D"
  },
  {
    "name": "Triple balance challenge",
    "group": "Drietal",
    "url": "https://www.instagram.com/reel/DA0t5FByC9-/?igsh=MTJicmQ0dXJ5d2RraA%3D%3D"
  },
  {
    "name": "Duo plank challenge",
    "group": "Tweetal",
    "url": "https://www.instagram.com/reel/C_nct-xoBsk/?igsh=MTFmM2J3ZjZ5OHlqMQ%3D%3D"
  },
  {
    "name": "Om alleen te kijken 😉",
    "group": "Drietal",
    "url": "https://www.instagram.com/reel/C4FlMvcs05Z/?igsh=MW5pamhmNnlsaDdhaQ%3D%3D"
  },
  {
    "name": "Verschillende eenvoudige opties",
    "group": "Tweetal",
    "url": "https://www.youtube.com/watch?v=XH0OoEsWKAg&list=PLsVnR89e6oKQ-pHBAiF6Ch44VjLGL1iOj"
  },
  {
    "name": "Reverse plank",
    "group": "Tweetal",
    "url": "https://www.youtube.com/shorts/ou6iYLHlgNQ"
  },
  {
    "name": "Koprol achteruit naar titanic",
    "group": "Tweetal",
    "url": "https://www.youtube.com/shorts/X7-cmBcLSpQ"
  },
  {
    "name": "Flip airplane",
    "group": "Tweetal",
    "url": "https://www.youtube.com/shorts/cioxzqMjvpQ"
  },
  {
    "name": "Verschillende 3 tal oefeningen",
    "group": "Drietal",
    "url": "https://www.youtube.com/watch?v=cSxvRJoP_Zw"
  },
  {
    "name": "Dubbele bolk pyramide",
    "group": "Meertal",
    "url": "https://www.youtube.com/watch?v=GtzTMhIPFRw"
  }
];
function acroFurtherWatching(){return '<section id="acro-verder-kijken"><h3>Verder kijken · Acro · Week 7</h3><p class="sub">Videovoorbeelden uit Acro tabel.docx.</p>'+['Tweetal','Drietal','Meertal'].map(group=>'<h4>'+group+'</h4><ul>'+acroVideos.filter(v=>v.group===group).map(v=>'<li><a href="'+esc(v.url)+'" target="_blank" rel="noopener noreferrer">'+esc(v.name)+'</a> <span class="save">'+(v.url.includes('instagram.com')?'Instagram':'YouTube')+'</span></li>').join('')+'</ul>').join('')+'</section>'}
