class Song
{
  constructor (t,l1,l2,l3,imagef,description)
  {
    title=t;
    link1=l1;
    link2=l2;
    link3=l3;
    imagefile=imagef;
    this.description=description;
  }
  getTitle()
  {
    return `${title}`;
  }
  getLink1()
  {
    return `${link1}`;
  }
  getLink2()
  {
    return `${link2}`;
  }
  getLink3()
  {
    return `${link3}`;
  }
  getImageFile()
  {
    return `${imagefile}`;
  }
  getDescription()
  {
    return `${description}`;
  }
}
  // create instances of song class here
  // put them all in an array here
  const myForm=document.querySelector('.input-form');
  const numInput=document.querySelector('#songNum');
  const message=document.querySelector('.msg');
  myForm.addEventListener('submit', onSubmit);
  function onSubmit(e)
  {
    e.preventDefault();
    if (numInput.value>0 && numInput.value<=100)
    {
      console.log("success");
      // retrieve array element based on passed in song num here and display it below the form
    }
    else
    {
      // msg.classlist.add('error'); <- adds the error class from css file
      message.innerHTML='Invalid Song Number';
      setTimeout(() => message.remove(), 3000);
    }  
}
