const menu = document.querySelector('.mobile-menu');
if (menu) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
      event.preventDefault();
    }
    // Let native links, buttons and the menu work without moving the 3D scene.
    if (event.target.closest('header')) event.stopPropagation();
  }, true);
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
}

const workPicker=document.querySelector('.work-picker');
if(workPicker)workPicker.addEventListener('click',event=>{if(event.target.closest('a'))workPicker.open=false});
if(workPicker)document.addEventListener('keydown',event=>{
  if(!workPicker.contains(event.target))return;
  if(event.key==='Escape'){workPicker.open=false;workPicker.querySelector('summary').focus();event.preventDefault()}
  event.stopPropagation();
},true);
