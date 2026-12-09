(function () {
  const base = 'assets/november-2026/';
  const image = (slug, caption) => ({ src: base + slug + '.webp', thumb: base + slug + '-thumb.webp', caption });
  window.DPS_ALBUMS = {
    'children-ministry': {
      title: 'CM 그룹 주일학교 사역 사진 앨범',
      photos: [
        image('cm-group-1-harsh-karnal', 'CM group 1 Harsh, Karnal'),
        image('cm-group-2-kishan-rana-karnal', 'CM group 2, Kishan Rana, Karnal'),
        image('cm-group-3-alok-kumar-nalanda', 'CM group 3 Alok Kumar, Nalanda'),
        image('cm-group-4-shambhu-nalanda', 'CM group 4 Shambhu, Nalanda'),
        image('cm-group-5-samuel-patiala', 'CM group 5 Samuel, Patiala'),
        image('cm-group-6-neeraj-kumar-patiala', 'CM group 6 Neeraj Kumar, Patiala'),
        image('cm-group-7-kulvir-lal-amritsar', 'CM group 7 Kulvir Lal, Amritsar'),
        image('cm-group-8-abhinay-gupta-varanasi', 'CM group 8 Abhinay Gupta, Varanasi'),
        image('cm-group-9-adarsh-kumar-varanasi', 'CM group 9 Adarsh Kumar, Varanasi'),
        image('cm-group-10-ajay-patel-varanasi', 'CM group 10 Ajay Patel, Varanasi'),
        image('cm-group-11-gangaram-varanasi', 'CM group 11 Gangaram, Varanasi'),
        image('cm-group-12-gulab-prasad-varanasi', 'CM group 12 Gulab Prasad, Varanasi'),
        image('cm-group-13-rajdev-varanasi', 'CM group 13 Rajdev, Varanasi'),
        image('cm-group-14-raj-kumar-varanasi', 'CM group 14 Raj Kumar, Varanasi'),
        image('cm-group-15-satrudra-sharma-varanasi', 'CM group 15 Satrudra Sharma, Varanasi'),
        image('cm-group-16-sudheer-varanasi', 'CM group 16 Sudheer, Varanasi'),
        image('cm-group-17-vikrama-prasad-varanasi', 'CM group 17 Vikrama Prasad, Varanasi')
      ]
    }
  };
})();
