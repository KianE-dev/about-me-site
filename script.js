class Song
{
  constructor (title,link1,link2,link3,imagefile,description)
  {
    this.title=title;
    this.link1=link1;
    this.link2=link2;
    this.link3=link3;
    this.imagefile=imagefile;
    this.description=description;
  }
  getTitle()
  {
    return this.title;
  }
  getLink1()
  {
    return this.link1;
  }
  getLink2()
  {
    return this.link2;
  }
  getLink3()
  {
    return this.link3;
  }
  getImageFile()
  {
    return this.imagefile;
  }
  getDescription()
  {
    return this.description;
  }
}
  const song1= new Song('Heaven to Me by Tyler The Creator', 'https://open.spotify.com/track/4Z1ZlABSKDlVByJL3y5OVs', 'https://music.apple.com/us/song/heaven-to-me/1679455199', 'https://www.youtube.com/watch?v=wm_hfvgakcM', 'Heaven to Me Cover.png', "This has been my favorite song ever since its release in Spring 2023. Tyler raps what heaven means now, how he sees it in the future when he has kids, and when he was a kid. He raps over a sample of John Legend's 2006 song called Heaven which is mixed with drums and background vocals to create a very bright and warm instrumental. Tyler has very different values/priorites at each stage of life but they all defined heaven for him and I find that very inspiring. I believe that every one should strive for their heaven.");

  const song2= new Song('A GOD (There Is) by Common & Pete Rock featuring Jennifer Hudson', 'https://open.spotify.com/track/4J1m22XgEXH9rzqDwFzQSf', 'https://music.apple.com/us/song/a-god-there-is-feat-jennifer-hudson/1748203031', 'Image File goes here', 'https://www.youtube.com/watch?v=4rNaTG3EgN0', "As a christian, this song is extremely welcome in my daily rotation. My favorite part is the chorus where Jennifer Hudson sings 'There is a God, in the spirit of you'. I believe the Lord's kindness and compassion is in everyone and is expressed in many different ways. Common's lyricism combined with Pete Rock's production quality crafts a very beautiful song about the christian faith.");

const song3= new Song('Sons (Young Kings) by Nas & DJ Premier', 'https://open.spotify.com/track/4gYtcmRZl4L2ysnzsKh8wK','https://music.apple.com/us/song/sons-young-kings/1857807889','https://www.youtube.com/watch?v=yPt5MKKWJpQ','Image File goes here', "This song off of Nas' collab album with DJ Premier talks about Nas having his son and the life lessons that he learnt from being a dad. This song hits for me as young man myself and seeing my own father grow into the person he is through spending time with my sister and I and learning from his mistakes. This song feels like my own father is speaking to me about his parental journey and that is very heartwarming for me.");

const song4=new Song('Suspended by Sampha','https://open.spotify.com/track/1maIZ0gsjVbdANLvl4v0ao', 'https://music.apple.com/us/song/suspended/1702663308', 'https://www.youtube.com/watch?v=3SlvAyvmEE8', 'Image File goes here', "My enjoyment of this song comes from its instrumentation. It combines electronic sounds with organic live performances and acoustics to create a wonderful blend of instrumentation. This song shows off Sampha's production talent while experimenting with new sounds that he may use in his future albums.");

const song5= new Song('BANDIT by Don Toliver', 'https://open.spotify.com/track/7sTyAjxDXq9afwfSQy6D0s', 'https://music.apple.com/us/song/bandit/1753900896', 'https://www.youtube.com/watch?v=FauDn2LkeQ4', 'Image file goes here', "Don Toliver samples the Tame Impala song 'One More Hour' and creates this rock rap fusion of a song that is unlike anything I heard at the time. One of my favoriye parts about hip hop is the ability to take these samples and completely flip it on its head to create a new musical experience and this song does that very well.");

const song6=new Song('Tallying Strangers by Leslie Vincent', 'https://open.spotify.com/track/0xGSN8AnXbEumC1vX09PgN', 'https://music.apple.com/us/song/tallying-strangers/1880781178', 'https://www.youtube.com/watch?v=40JfUEHqK6g', 'Image file goes here', "In this romantic song, Leslie longs for a future lover by meeting strangers until she finds them. I believe that this is a social commentary on the current dating atmosphere where people often feel like they are ticking 'tally marks' of people to find their true soul mate.");

const song7=new Song('SHEDDINGWEIGHT by Domo Genesis & Graymatter', 'https://open.spotify.com/track/3WLjcblqCIXgyf7Uf8zoSH', 'https://music.apple.com/az/song/sheddingweight/1852348238', 'https://www.youtube.com/watch?v=9RC7LjMbR_k', 'Image file goes here', "This song and its accompanied album 'SCRAM' defined my senior year of high school. I would listen to this album almost every day after school during the drive back home. This is the intro song and Domo talks about getting away from bad influences, old circles and just focusing on himself. He does not see this as losing ground but rather 'shedding weight' as the title states. This short and consise song perfectly illustates a man that knows that growth can only happen from moving on from the past.");

const song8=new Song('LA MuDANZA by Bad Bunny', 'https://open.spotify.com/track/3G7agPwWfcORnWCAGMDOpm', 'https://music.apple.com/us/song/la-mudanza/1787024161', 'https://www.youtube.com/watch?v=qYAONSDnMrc', 'Image file goes here', "I was one of the people who started listening to Bad Bunny after his super bowl performance and I am glad that I did. This guy sounds amazing and I'm not even hispanic to fully understand his music. Bad Bunny decicates this lively song to his parents and Puerto Rico for raising him to be the person he is today.");

const song9=new Song('How to Impress God by Saba & No ID', 'https://open.spotify.com/track/1A9NdpGfoDP1369R1xZ4mZ','https://music.apple.com/us/album/how-to-impress-god-single/1773434450','https://www.youtube.com/watch?v=5uCA0kiSsT0','Image file goes here', "A lot of people to not get the meaning of this song. Saba tries his hardest to 'impress' the Lord by stating his musical feats and how he has helped his community but the Lord's answer is always 'I'm not impressed'. This may seem disingenuous at first but at the last verse, the Lord states 'Saba, you showed love and that all I require'. The Lord does not need to be 'impressed' by your actions because he loves all unconditionally; all he wants to see that you treat others with love and respect.");

const song10=new Song('Touch The Sky by Kanye West featuring Lupe Fiasco', 'https://open.spotify.com/track/2dxjKgT0li4qBI3QwuN9Ih', 'https://music.apple.com/us/song/touch-the-sky-feat-lupe-fiasco/1440763831', 'Image files goes here', "This very upbeat and motivational song talks about how Kanye is always going to the top until he stops breathing, a message that I live by everyday. Kanye's flow combined with the triumpant horns creates this atmosphere where the listener feels untouchable. This song also features Lupe Fiasco's debut verse and he sounds like he has been rapping for years, showcasing how Kanye brought the best out of everyone during his early career.");

const song11=new Song('F.I.C.O by Clipse & Stove God Cooks', 'https://open.spotify.com/track/6X5sXeRwqbqPsZ8FFFae0F', 'https://music.apple.com/us/song/f-i-c-o/1816313948', 'https://www.youtube.com/watch?v=veSg0RjgbX4', 'Image files goes here', "This song is a masterclass of lyricism along with the other songs on its accompanied album. Pusha T and Malice are very open about their time in the drug game when they were younger to survive their low-income neighborhood in Virginia and in this song, they rap about it through clever punchlines and metaphors. Through Pharrell William's production and Stove God Cooks' chorus, Pusha and Malice create this very gritty and hard-hitting piece of hip-hop that is my daily rotation to this day.");

const song12=new Song('Get You by Daniel Caesar featuring Kali Uchis', 'https://open.spotify.com/track/2uP6t2J5MEwhr9rDkAAzwh', 'https://music.apple.com/us/song/get-you-feat-kali-uchis/1799080775', 'https://www.youtube.com/watch?v=uQFVqltOXRg', 'Image file goes here', "This is just another feel-good romantic song about Daniel being surprised that he found someone that he 'gets' or relates to so much. The smooth drums, guitar and both Daniel's and Kali's vocals makes this song a breeze to listen to.");

const song13=new Song('Dreams Once Buried Beneath The Dungeon Floor... by Andre 3000', 'https://open.spotify.com/track/5lvdCRZG3XyQ7Ea0oKclCP', 'https://music.apple.com/us/song/dreams-once-buried-beneath-the-dungeon-floor-slowly/1716102007', 'https://music.youtube.com/watch?v=Q1XlCrBQkiU&si=cJMk0_yyWJ61Q5BV&drli=1', 'Image file goes here', "This is the outro of one of the most beautiful sounding albums I have ever heard. Andre, accompanied by other musicians, create this 17 minute ethereal experience with only instruments (woodwind, drums, etc.). Everytime I listen to this song, I feel free and at peace. If there were any album experience I were to recommend from this generator, it would be New Blue Sun by Andre 3000. Everyone needs to feel how soothing the sounds on this album are.

const song14=new Song('Lithonia by Childish Gambino', 'https://open.spotify.com/album/1hfI7lik7Q3ENibeUxfsf3', 'https://music.apple.com/us/album/lithonia-single/1754041211', 'https://www.youtube.com/watch?v=yD9Xo0V-hPw', 'Image file goes here', "One of my top songs in 2024 and I am still unsure of the meaning. It is on an album that is tied to a movie so maybe it makes sense in the context of that movie. Either way, its one of my favorite rock songs of all time. Gambino sings his ASS off in this song and with the powerful drums and strong piano in the background, you can FEEL the emotion with every line of this song and I love that so much. I just wish it was longer lol.");

const song15=new Song('Walkin by Denzel Curry', 'https://open.spotify.com/track/1q8DwZtQen5fvyB7cKbShC', 'https://music.apple.com/us/album/walkin-single/1856377091', 'https://www.youtube.com/watch?v=fOO1mWLGhh8', 'Image file goes here', "Denzel uses strong imagery with the background sounds and lyricism to let the listener visualze where Denzel is walking. He talks about walking a road filled with challenging terrian as a metaphor of life. Life is not an easy road to walk and Denzel explains how he keeps going even after the challenges he has had to face. A very inspirational track and my personal favorite from Denzel.");

const song16=new Song('Tomato/Tomáto by Swae Lee', 'https://open.spotify.com/track/1Qz7ku6wQMUv6k8kgGRGNX', 'https://music.apple.com/us/song/tomato-tom%C3%A1to-same-difference/1885914718', 'https://www.youtube.com/watch?v=AHdn0N_IntU', 'Image file goes here', "I have been a fan of Swae Lee for a long time but I was a little sad that he did not have a solo album. You can prolly guess how excited I was during early 2026 when he was teasing his first solo album. This song was the intro track and it is SO good. The beat alone made this my favorite song in 2026, combined with Swae Lee's cadence and wordplay is just the cherry on top. The rest of the album was okay for me but this song makes up for it heavily.");

const song17=new Song('Tommorrow Will Never Know by Mac Miller', 'https://open.spotify.com/track/7e2EekCKjjntMR2ZMAMau0', 'https://music.apple.com/us/song/tomorrow-will-never-know/1780891690', 'https://www.youtube.com/watch?v=TZnlmi5ofcc', 'Image file goes here', "As the outro to Mac Miller's posthumous album 'Balloonerism', this song is so heartbreaking to listen to. It starts with the line 'Do you fear that you'll have no control' with a voicemail cutting it off in the middle. The song keeps this voicemail motif through its entirity due to Mac Miller not being about to answer calls anymore. In the latter half of the song, the phone rings and rings with voices of children playing in the background. Mac can only watch as life continues without him and this relavation hits the listener deep. Whenever this song comes on, I am reminded again how valueable life truly is.");

const song18=new Song('Eventually by Tame Impala', 'https://open.spotify.com/track/5M4yti0QxgqJieUYaEXcpw', 'https://music.apple.com/us/song/eventually/1440838298', 'https://www.youtube.com/watch?v=GHe8kKO8uds', 'Image file goes here', "Aside from this song's beautiful message of breaking off a relationship for the betterment of both parties, this song's instrumentals is on a different level. It starts subtle with some drums and electronic sounds but later, the song EXPLODES into a stunning blend of electric guitar and drums. This carries on throughout the song and has a wonderful fade out at the end of the song to further extend the theme of 'We will turn out better, eventually'");

const song19=new Song('The Fall-Off is Inevitable by J.Cole', 'https://open.spotify.com/track/3kUHIvjJ8p9UzeaeeqHkfg', 'https://music.apple.com/us/song/the-fall-off-is-inevitable/1875081094', 'https://www.youtube.com/watch?v=SXX-YotJDVU', 'Image file goes here', "In this song, J. Cole raps about his life IN REVERSE. This is not a new concept in hip hop but it hits everytime due to how backward you have to think about lines for the song. Good thing J. Cole is one the best lyricists in the game. One of the best showcases of hip-hop talent in 2026");

const song20=new Song('Daggers by Kali Uchis', 'https://open.spotify.com/track/5OHwNOD7QVfwbxulaNw0go', 'https://music.apple.com/us/song/daggers/1843007452', 'https://www.youtube.com/watch?v=4omO2Zwxhuw', 'Image file goes here', "Kali sings about one of her friends that were in an abusive/toxic relationship and wishing that she saw herself the way that Kali sees her and realizes her self-worth. Through Kali's vocals and a smooth instrumental, this song preaches a great message about self-worth and self-reflection");

const song21=new Song('Therapy by Rex Orange County', 'https://open.spotify.com/track/75FQnbNzIeX9QAl21BEnKI', 'https://music.apple.com/us/song/therapy/1757507099', 'www.youtube.com/watch?v=JIFs44KesgQ', 'Image file goes here', "Rex talks about his relationship with, you guess it, therapy. He talks about how it helped it his music career and personal life. This song hits for me personally because I do want to go to therapy regarding me and my mother's relationship as we have had very bad arguments in the past and I do not want that to happen again. This song serves as a reminder on how helpful therapy can be if you are willing to commit to self-growth.");

const song22=new Song('Need It by Migos & YoungBoy Never Broke Again', 'https://open.spotify.com/track/1cMMVJ4FDqhCci9efd1BU6', 'https://music.apple.com/us/album/need-it-feat-youngboy-never-broke-again-single/1514307223', 'https://www.youtube.com/watch?v=u0LaoQks5mY', 'Image file goes here', "This is just a fun upbeat song that I like to listen to while I am playing videogames or cooking. The chemistry between the Migos and YB is super surprising and hearing Takeoff (one of the members of the Migos who passed away in 2022) rap is so bittersweet. Very catchy song that further cements the Migos' legacy in hip-hop");

const song23=new Song('California and Me by Laufey & The Philharmonica Orchestra', 'https://open.spotify.com/track/768tjNAwyH3nIFee5BIdcl', 'https://music.apple.com/us/song/california-and-me-feat-philharmonia-orchestra/1690608490', 'https://www.youtube.com/watch?v=b3sJ001W4OM', 'Image file goes here', "Laufey reflects on her past lover leaving her on a very simple piano and violin instrumental and uses lower pitched vocals to give the song sad undertones.");

const song24=new Song('Ocho Rios by Daniel Caeser', 'https://open.spotify.com/track/5XUuMp2i5ojqcDOSusChqL', 'https://music.apple.com/ie/song/ocho-rios/1681332008', 'https://www.youtube.com/watch?v=FNmmO5hcKlE', 'Image file goes here', "This song explores how Daniel's lover was his savior, 'your my saving grace, grace, grace...' and how he would not be around without them. A listener can interpet this as a beautiful thing, a person that saved someone else, or they can interpet it as potientally toxic as the 'saving grace' can easily take advantage of the situation. This gives the song multiple layers and more complex than it may seem.");

const song25=new Song('Be (Intro) by Common', 'https://open.spotify.com/track/11aFVmFy8903RwDx4ohQiq','https://music.apple.com/us/song/be-intro/1440726301','https://www.youtube.com/watch?v=uNKbjXrX9Uw','Image file goes here', "This songs opens Common's magnum opus album 'Be'. Produced by Kanye West, Common goes in for only a minute, rapping about the 2005 political climate, its flaws and how him and his listeners should work toward a more equitable society.");

const song26=new Song('drive ME crazy! by Lil Yachty featuring Diana Gordon','https://open.spotify.com/track/6luBKkFUt5wTwz7hpLhp12','https://music.apple.com/us/song/drive-me-crazy/1667414177','https://www.youtube.com/watch?v=dGgBzSfgVsA','Image file goes here', "A fun romantic song how someone can drive you crazy in love. Lil Yachty extends on this theme in his verse and the 2nd half takes a instrumental turn featuring a violin and deeper/introspective lyrics from Yachty.");

const song27=new Song('NOKIA by Drake', 'https://open.spotify.com/track/2u9S9JJ6hTZS3Vf22HOZKg','https://music.apple.com/us/song/nokia/6814098030','https://www.youtube.com/watch?v=8ekJMC8OtGU','Image file goes here', "This song does not need much introduction. One of the most popular songs of 2025 and one of my favorite post-Skorpion Drake songs. I love the retro sound of the intrumentals and the chorus by his producer Elkan was an amazing touch. Great song to vibe out to.");

const song28=new Song('4:44 by Jay-Z', 'https://open.spotify.com/track/1gT5TGwbkkkUliNzHRIGi1?si=f6c3031c44314b86','https://music.apple.com/us/song/4-44/1440935736','https://www.youtube.com/watch?v=zLO_U_76p68','Image files goes here',"Over a sample of 'Late Nights and Heartbreak' by Hannah Williams and The Affirmations, Jay-Z reflects on his past regarding his personal life and career and his mistakes. He apologizes to the one that he has hurt over the years, including his wife Beyonce. This song stands out as one of his best due it its significance on his retirement album.");

const song29=new Song('Snowchild by The Weeknd', 'https://open.spotify.com/track/3WlbeuhfRSqU7ylK2Ui5U7','https://music.apple.com/us/song/snowchild/1499378588','https://www.youtube.com/watch?v=G0JKdFjWkLA','Image file goes here',"This deepcut from his 'After Hours' album goes into detail about The Weeknd's upbringing in the city of Toronto. He creates a narrative that the listener can easily follow through his imagery and simple instrumental");

const song30=new Song('Too Good to Say Goodbye by Bruno Mars','https://open.spotify.com/track/0B0tYbVp7pDQAqKDhgMeaL','https://music.apple.com/us/song/too-good-to-say-goodbye/1161504066','https://www.youtube.com/watch?v=SviE5fHCV0c','Image file goes here',"In this song, Bruno reflects on a past relationship and states that what they had can never be replicated. Bruno yearns for his past lover to come back over an instrumental made in heaven and turns this song into a very romantic way to say 'Take me back'.");

const song31=new Song('The Table by Rex Orange County','https://open.spotify.com/album/2vmyJbe35Nv4DDyOkTR5Ku','https://music.apple.com/us/song/the-table/1757507103','https://www.youtube.com/watch?v=7rHWVkhP8c0','Image file goes here', "Have you even looked at a simple everyday object like a chair or a table and wonder what I would say if it could speak? Rex looks at a table in a park and wonders this exact thing. He talks about how he wonders how many deep conversions where had here, its material, whether 2 lovers were at this table etc. He has a sonder-like feeling toward this table and make the listener think about how many stories something like a table holds. This is a very special song to me and whenever I go to the park near my house, I always wonder how many moments were shared between strangers and friends alike at the park.");

const song32=new Song('A Thousand Mountains by Freddie Gibbs & The Alchemist','https://open.spotify.com/track/1hZsH26IxBQAYyOZUKOuVF','https://music.apple.com/us/song/a-thousand-mountains/1824020102','https://www.youtube.com/watch?v=k3OTpuNep_o','Image file goes here',"Freddie, accompanied by a smooth flute-backed instrumental by The Alchemist, raps about his career so far and the stress that it puts on him, quoting that he might disapper in the mountains with a flute.");

const song33=new Song('Fly Away by Lyrical Lemonade w/ Sheck Wes, JID, and Ski Mask the Slump God','https://open.spotify.com/track/4FdlNCxdyXOXKIZNKcIqAs','https://music.apple.com/us/song/fly-away/1719359341','https://www.youtube.com/watch?v=n7eqL2vMBBw','Image file goes here', "This song's main theme is similiar to the previous one's, revolving wanting to be free from the very stressful and busy lives that each of these artists have. This song is also very cinematic through the echoing vocals and instrumental, which I enjoy greatly.");

const song34=new Song('dark days by 21 Savage featuring Mariah The Scientist','https://open.spotify.com/album/5Q27XBJt05funxrHAb27aK','https://music.apple.com/us/song/dark-days/1724495073','https://www.youtube.com/watch?v=CiFxS8JaUfM','Image file goes here',"21 preaches very important messages, especially toward young african-american teens. These includes not being a victim of peer pressure, staying in school, keeping good people around you etc. 21 also goes into detail about his personal struggle with suicide. Overall, this song is a great reminder that we only have 1 life and we need to live it to the fullest and be around people that want that for you.");

const song35=new Song('THE NOTEBOOK by millkzy','https://open.spotify.com/track/6rKeS2Q94VsbAcJBg0eSyj','https://music.apple.com/us/song/the-notebook/1785977318','https://www.youtube.com/watch?v=y-zax9z5hwQ','Image file goes here', "This song acts like a diary for millkzy, writing that he want a 'true love story' but also writing the reasons why he has not gotten that yet. He uses this song to reflect on his past actions and how he plans to work on his problems. With an amazing soul-backed instrumental, millkzy goes into his mind and writes down all of his thoughts in his notebook.");
  // create instances of song class here (Every 10 songs, put a song from top 7 (Tyler, Kanye, Kali, Bruno, Anderson, Zeshan and, Larry)
  // Try to make 50 instances a day                    
  // Make sure that song covers are 500x500 px
  // put them all in an array here (const songArray=new Array();)
  const myForm=document.querySelector('.input-form');
  const numInput=document.querySelector('#songNum');
  const message=document.querySelector('.msg');
  const songTitle=document.querySelector('#song-title');
  const songImage=document.querySelector('#song-image');
  const songDescription=document.querySelector('#song-description');
  const songLink1=document.querySelector('#link1');
  const songLink2=document.querySelector('#link2');
  const songLink3=document.querySelector('#link3');
  myForm.addEventListener('submit', onSubmit);
  function onSubmit(e)
  {
    e.preventDefault();
    if (numInput.value>0 && numInput.value<=1000)
    {
      console.log(Success);
      // retrieve array element based on passed in song num here
      /*songTitle.textContent=song.getTitle();
      songImage.src=song.getImageFile();
      songDescription.textContent=song.getDescription();
      songLink1.href=song.getLink1();
      songLink2.href=song.getLink2();
      songLink3.href=song.getLink3();
      document.querySelector('#song-display').style.display='block';
      numInput.value='';
      */
    }
    else
    {
      // msg.classlist.add('error'); <- adds the error class from css file
      message.innerHTML='Invalid Song Number';
      setTimeout(() => message.textContent='', 3000);
    }  
}
