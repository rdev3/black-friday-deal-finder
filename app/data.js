// Black Friday and Cyber Monday deals, checked on 28 November 2026.
// Every price below was read in a deals roundup that named the store
// on 27 or 28 November 2026, and the site says where. Prices can
// change, so each deal links to the product at its store.
// signal: new-low means the lowest price the roundups had tracked;
// strong means a deep cut on a real usual price; routine means a
// small cut, worth knowing before you buy.

export const CHECKED = '2026-11-28T00:35:00Z';
export const CHECKED_TEXT = 'Checked 28 Nov 2026, 08:35 WITA';

export const DEALS = [
  { id: 'airpods-pro-3', title: 'Apple AirPods Pro 3', store: 'Amazon', category: 'Audio', price: 149, was: 249, url: 'https://www.amazon.com/s?k=Apple+AirPods+Pro+3', source: '9to5Mac, Amazon Black Friday main event', signal: 'new-low', note: 'Lowest price 9to5Mac had tracked, $100 off, in stock 26 Nov.' },
  { id: 'sony-xm5', title: 'Sony WH-1000XM5 headphones', store: 'Best Buy', category: 'Audio', price: 170, was: 398, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5', source: 'The Shortcut, Black Friday deals', signal: 'strong', note: '$228 off, the cheapest of the big headphone deals this weekend.' },
  { id: 'beats-studio-pro', title: 'Beats Studio Pro headphones', store: 'Walmart', category: 'Audio', price: 99, was: 299, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro', source: 'The Shortcut, Black Friday deals', signal: 'strong', note: 'Two thirds off, $200 saved.' },
  { id: 'beats-solo-4', title: 'Beats Solo 4 on-ear headphones', store: 'Best Buy', category: 'Audio', price: 100, was: 200, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Solo+4', source: 'Yahoo Shopping, Black Friday deals live blog', signal: 'strong', note: 'Half price, $100 off.' },
  { id: 'pixel-buds-pro-2', title: 'Google Pixel Buds Pro 2', store: 'Amazon', category: 'Audio', price: 167, was: 229, url: 'https://www.amazon.com/s?k=Google+Pixel+Buds+Pro+2', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: '$62 off the $229 list price.' },
  { id: 'airtags-2', title: 'Apple AirTag, 2nd generation, single', store: 'Amazon', category: 'Audio', price: 18, was: 29, url: 'https://www.amazon.com/s?k=Apple+AirTag+2nd+generation', source: 'CNN Underscored, Black Friday deals', signal: 'new-low', note: 'New all-time low for the new tracker, $11 off.' },
  { id: 'hisense-98-qd5', title: 'Hisense 98-inch QD5 4K TV', store: 'Best Buy', category: 'TV', price: 800, was: 2500, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5', source: 'The Shortcut, Black Friday deals', signal: 'strong', note: '68% off, the biggest TV saving in the roundups, $1,700 off.' },
  { id: 'lg-77-c6', title: 'LG 77-inch C6 OLED 4K TV', store: 'Amazon', category: 'TV', price: 1900, was: 2500, url: 'https://www.amazon.com/s?k=LG+77+C6+OLED+TV', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: '$600 off the 77-inch OLED.' },
  { id: 'lg-65-c6', title: 'LG 65-inch C6 OLED 4K TV', store: 'Best Buy', category: 'TV', price: 1400, was: 2700, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+65+C6+OLED', source: 'The Shortcut, Black Friday deals', signal: 'strong', note: '$1,300 off, half price near enough.' },
  { id: 'lg-55-b6e', title: 'LG 55-inch B6E OLED 4K TV', store: 'Best Buy', category: 'TV', price: 700, was: 1400, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+55+B6E+OLED', source: 'AppleInsider, Black Friday OLED TV deals', signal: 'strong', note: 'Half price, the cheapest OLED in the roundups.' },
  { id: 'samsung-65-s84h', title: 'Samsung 65-inch S84H OLED 4K TV', store: 'Best Buy', category: 'TV', price: 1000, was: 2100, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+65+S84H+OLED', source: 'The Tech Hacker, Black Friday tech deals', signal: 'strong', note: '$1,100 off against the comparable value Best Buy shows.' },
  { id: 'hisense-75-u6', title: 'Hisense 75-inch U6 Pro Mini-LED 4K TV', store: 'Amazon', category: 'TV', price: 700, was: 1400, url: 'https://www.amazon.com/s?k=Hisense+75+U6+Pro+TV', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: 'Half price, $700 off.' },
  { id: 'sony-77-bravia-6', title: 'Sony 77-inch BRAVIA 6 OLED 4K TV', store: 'Amazon', category: 'TV', price: 1798, was: 3000, url: 'https://www.amazon.com/s?k=Sony+77+BRAVIA+6+OLED+TV', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: '$1,202 off, 40% off.' },
  { id: 'switch-2-bundle', title: 'Nintendo Switch 2 with Mario Kart World', store: 'Walmart', category: 'Gaming', price: 499, was: 550, url: 'https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle', source: 'The Shortcut, Black Friday deals', signal: 'routine', note: 'Only $51 off, but the bundle is the one to buy if you want a Switch 2.' },
  { id: 'meta-quest-3s', title: 'Meta Quest 3S, 128 GB', store: 'Walmart', category: 'Gaming', price: 297, was: 350, url: 'https://www.walmart.com/search?q=Meta+Quest+3S+128GB', source: 'The Shortcut, Black Friday deals', signal: 'routine', note: '$53 off, a modest cut on the entry VR headset.' },
  { id: 'dualsense', title: 'PlayStation DualSense wireless controller', store: 'Walmart', category: 'Gaming', price: 54, was: 75, url: 'https://www.walmart.com/search?q=PlayStation+DualSense+controller', source: 'The Shortcut, Black Friday deals', signal: 'routine', note: '$21 off, the usual Black Friday controller cut.' },
  { id: 'dualsense-edge', title: 'PlayStation DualSense Edge controller', store: 'Amazon', category: 'Gaming', price: 169, was: 200, url: 'https://www.amazon.com/s?k=PlayStation+DualSense+Edge', source: 'The Shortcut, Black Friday deals', signal: 'routine', note: '$31 off, 16% off the pro controller.' },
  { id: 'galaxy-s26-ultra', title: 'Samsung Galaxy S26 Ultra, 256 GB', store: 'Amazon', category: 'Phones', price: 950, was: 1400, url: 'https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB', source: 'The Shortcut, Black Friday deals', signal: 'strong', note: '$450 off, the biggest phone saving in the roundups.' },
  { id: 'macbook-air-m5', title: 'Apple MacBook Air, M5 chip, 13-inch', store: 'Amazon', category: 'Laptops', price: 989, was: 1299, url: 'https://www.amazon.com/s?k=MacBook+Air+M5+13-inch', source: '9to5Mac, Black Friday deals', signal: 'strong', note: '$310 off, lowest price in nearly six months.' },
  { id: 'omen-16-oled', title: 'HP HyperX OMEN 16 OLED laptop', store: 'Amazon', category: 'Laptops', price: 2399, was: 3199, url: 'https://www.amazon.com/s?k=HP+OMEN+16+OLED+laptop', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: '$800 off the OLED gaming laptop.' },
  { id: 'samsung-9100-pro-2tb', title: 'Samsung 9100 PRO 2 TB PCIe 5.0 SSD', store: 'Amazon', category: 'Storage', price: 350, was: 680, url: 'https://www.amazon.com/s?k=Samsung+9100+PRO+2TB+SSD', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: '$330 off, nearly half price.' },
  { id: 'acer-predator-x32', title: 'Acer Predator X32 X 4K QD-OLED monitor', store: 'Amazon', category: 'Monitors', price: 650, was: 1000, url: 'https://www.amazon.com/s?k=Acer+Predator+X32+X+monitor', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: '$350 off the 240 Hz QD-OLED monitor.' },
  { id: 'logitech-g502x', title: 'Logitech G502 X gaming mouse', store: 'Amazon', category: 'Gaming', price: 40, was: 100, url: 'https://www.amazon.com/s?k=Logitech+G502+X+mouse', source: 'PC Guide, Black Friday deals live', signal: 'strong', note: '60% off, $60 off.' },
  { id: 'dyson-v9', title: 'Dyson V9 cordless stick vacuum', store: 'Walmart', category: 'Home', price: 270, was: 600, url: 'https://www.walmart.com/search?q=Dyson+V9', source: 'Yahoo Shopping, Black Friday deals live blog', signal: 'strong', note: '$330 off, more than half price.' },
  { id: 'ring-doorbell-2k', title: 'Ring Battery Doorbell 2K', store: 'Amazon', category: 'Smart home', price: 40, was: 100, url: 'https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K', source: 'Yahoo Shopping, Black Friday deals live blog', signal: 'strong', note: '60% off, $60 off.' },
  { id: 'crock-pot-7qt', title: 'Crock-Pot 7-quart slow cooker', store: 'Walmart', category: 'Kitchen', price: 32, was: 80, url: 'https://www.walmart.com/search?q=Crock-Pot+7+quart+slow+cooker', source: 'Yahoo Shopping, Black Friday deals live blog', signal: 'strong', note: '60% off, $48 off.' },
  { id: 'ninja-flip', title: 'Ninja Flip toaster oven and air fryer', store: 'Amazon', category: 'Kitchen', price: 140, was: 250, url: 'https://www.amazon.com/s?k=Ninja+Flip+Toaster+Oven+Air+Fryer', source: 'Yahoo Shopping, Black Friday deals live blog', signal: 'strong', note: '$110 off, 44% off.' },
];

export const SIGNAL_LABEL = {
  'new-low': 'New low',
  strong: 'Strong price',
  routine: 'Routine deal',
};
