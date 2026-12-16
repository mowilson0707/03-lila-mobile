(() => {
  'use strict';
  const config=window.NAIL_MOBILE_CONFIG||{};
  const $=id=>document.getElementById(id);
  const make=(tag,text)=>{const element=document.createElement(tag);if(text!==undefined)element.textContent=text;return element;};
  const businessName=typeof config.name==='string'&&config.name.trim()?config.name.trim():'Lila Nails';
  const city=typeof config.city==='string'?config.city:'Bogotá, Colombia';
  const address=typeof config.address==='string'?config.address.trim():'';
  $('business-name').replaceChildren(document.createTextNode(businessName));
  const dot=make('span','.');dot.setAttribute('aria-hidden','true');$('business-name').append(dot);
  $('footer-name').textContent=businessName;
  $('tagline').textContent=config.tagline||'Un color nuevo. Así de fácil.';
  $('city').textContent=city;$('location-city').textContent=city;
  $('year').textContent=new Date().getFullYear();
  document.title=businessName+' · Agenda tu próximo corte';
  document.querySelector('meta[name="description"]').content=`${businessName} en ${city}. Consulta la ubicación y los horarios y pide tu cita por WhatsApp.`;
  if(address)$('address').textContent=address;
  if(config.exampleMode===false){$('example-label').hidden=true;$('footer-label').hidden=true;}
  const mapUrl=typeof config.mapsUrl==='string'&&/^https:\/\//.test(config.mapsUrl)?config.mapsUrl:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address?[address,city].join(', '):city);
  $('quick-map').href=mapUrl;$('directions').href=mapUrl;
  if(address||config.mapsUrl){$('directions').replaceChildren(document.createTextNode('Abrir mapa'),Object.assign(make('span',' (abre otra pestaña)'),{className:'sr-only'}));}
  else $('directions').replaceChildren(document.createTextNode('Abrir mapa de '+city.split(',')[0]),Object.assign(make('span',' (abre otra pestaña)'),{className:'sr-only'}));
  if(typeof config.phone==='string'&&/\d/.test(config.phone)){const phone=$('phone-link');phone.textContent='Llamar: '+config.phone;phone.href='tel:'+config.phone.replace(/[^+\d]/g,'');phone.hidden=false;}
  if(Array.isArray(config.hours)&&config.hours.length){$('hours-list').replaceChildren(...config.hours.filter(row=>row&&typeof row.days==='string'&&typeof row.time==='string').map(row=>{const div=make('div');div.append(make('dt',row.days),make('dd',row.time));return div;}));}
  if(typeof config.hoursNote==='string')$('hours-note').textContent=config.hoursNote;
  const number=typeof config.whatsapp==='string'?config.whatsapp:'';
  const configured=/^\d{10,15}$/.test(number);
  const message=typeof config.bookingMessage==='string'&&config.bookingMessage.trim()?config.bookingMessage:'Hola, me gustaría agendar una cita. ¿Qué horarios tienen disponibles?';
  document.querySelectorAll('[data-booking]').forEach(link=>{
    if(configured){link.href='https://wa.me/'+number+'?text='+encodeURIComponent(message);link.target='_blank';link.rel='noopener noreferrer';link.append(Object.assign(make('span',' (abre WhatsApp)'),{className:'sr-only'}));}
    else link.addEventListener('click',event=>{event.preventDefault();const note=$('booking-notice');note.hidden=false;note.textContent='Esta es una plantilla. Añade el número real de WhatsApp en config.js para activar las reservas. No se ha enviado ningún mensaje.';note.focus();});
  });
  let imageTrigger=null;
  const dialog=$('photo-dialog');
  $('close-photo').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{if(imageTrigger?.isConnected)imageTrigger.focus();});
  const photos=Array.isArray(config.photos)?config.photos.filter(photo=>photo&&typeof photo.src==='string'&&typeof photo.alt==='string'&&photo.alt.trim()&&!/^(?:javascript|data|file|blob):/i.test(photo.src)).slice(0,3):[];
  if(config.showGallery===false||!photos.length)$('galeria').hidden=true;
  else{
    const cards=photos.map((photo,index)=>{const figure=make('figure');figure.className='photo';const button=make('button');button.type='button';button.setAttribute('aria-label','Ampliar foto: '+(photo.caption||'Foto '+(index+1)));const image=make('img');image.src=photo.src;image.alt=photo.alt;image.width=480;image.height=480;image.loading='lazy';image.decoding='async';image.addEventListener('error',()=>{image.src='assets/logo.svg';image.alt='Fotografía no disponible.';image.className='image-unavailable';button.disabled=true;},{once:true});button.append(image);button.addEventListener('click',()=>{imageTrigger=button;$('photo-title').textContent=photo.caption||'Fotografía';$('full-photo').src=photo.src;$('full-photo').alt=photo.alt;dialog.showModal();});figure.append(button,make('figcaption',photo.caption||'Foto '+(index+1)));return figure;});
    $('gallery').replaceChildren(...cards);
    if(typeof config.galleryNote==='string')$('gallery-note').textContent=config.galleryNote;
  }
})();
