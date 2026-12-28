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
  const song1= new Song('Heaven to Me', 'https://open.spotify.com/track/4Z1ZlABSKDlVByJL3y5OVs', 'https://music.apple.com/us/song/heaven-to-me/1679455199', 'https://www.youtube.com/watch?v=wm_hfvgakcM', 'Heaven to Me Cover.png', "This has been my favorite song ever since its release in Spring 2023. Tyler raps what heaven means now, how he sees it in the future when he has kids, and when he was a kid. He raps over a sample of John Legend's 2006 song called Heaven which is mixed with drums and background vocals to create a very bright and warm instrumental. Tyler has very different values/priorites at each stage of life but they all defined heaven for him and I find that very inspiring. I believe that every one should strive for their heaven.");
  // create instances of song class here (Every 10-15 song, put a song from top 5 (Tyler, Kanye, Kali, Bruno or Anderson)
  // put them all in an array here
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
      // retrieve array element based on passed in song num here
      songTitle.textContent=song.getTitle();
      songImage.src=song.getImageFile();
      songDescription.textContent=song.getDescription();
      songLink1.href=song.getLink1();
      songLink2.href=song.getLink2();
      songLink3.href=song.getLink3();
      document.querySelector('#song-display').style.display='block';
      numInput.value='';
    }
    else
    {
      // msg.classlist.add('error'); <- adds the error class from css file
      message.innerHTML='Invalid Song Number';
      setTimeout(() => message.textContent='', 3000);
    }  
}
