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
  const song= new Song('Bussdown Rollie Avalance', 'https://codingbat.com/java', 'https://codingbat.com/java', 'https://codingbat.com/java', 'Kian_Edwards_ServerRoom.JPG', 'KC3');
  // create instances of song class here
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
      //console.log("success");
      // retrieve array element based on passed in song num here
      songTitle.textContent=song.getTitle();
      songImage.src=song.getImageFile();
      songDescription.textContent=song.getDescription();
      songLink1.href=song.getLink1();
      songLink2.href=song.getLink2();
      songLink3.href=song.getLink3();
      document.querySelector('#song-display').style.display='block';
    }
    else
    {
      // msg.classlist.add('error'); <- adds the error class from css file
      message.innerHTML='Invalid Song Number';
      setTimeout(() => message.textContent='', 3000);
    }  
}
