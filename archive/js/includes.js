// Determine base path (works from file:// and http://)
// Checks if we're in a subfolder by looking at the script's own src path
var basePath = (function() {
  // Find our own script tag to determine where includes.js lives
  var scripts = document.getElementsByTagName('script');
  for (var i = 0; i < scripts.length; i++) {
    var src = scripts[i].getAttribute('src') || '';
    if (src.indexOf('includes.js') !== -1) {
      // If src starts with '../' we're in a subfolder
      if (src.indexOf('../') === 0) return '../';
      return './';
    }
  }
  return './';
})();

// Build a link to a page that works from file:// (points to index.html directly)
function pg(folder) {
  if (!folder) return basePath + 'index.html';
  return basePath + folder + '/index.html';
}

// Primary CTA: the online Door Designer
var DESIGNER_URL = 'https://bmapprocaldoorportalretail.azurewebsites.net/BrandedDoorDesigner.aspx?Code=Hertfordshiredoors';

function getHeader() {
  return '<header class="site-header">' +
    '<div class="header-top">' +
      '<a href="' + pg() + '" class="header-logo"><img src="' + basePath + 'images/Hertfordshire-Doors.png" alt="Hertfordshire Doors" height="50"></a>' +
      '<div class="header-right">' +
        '<span class="header-tagline">Secure external doors for Hertfordshire</span>' +
        '<span class="header-phone">Call us on <a href="tel:07786556885">07786 556885</a></span>' +
        '<a href="https://www.checkatrade.com/trades/hertfordshiredoorslimited" class="checkatrade-badge" target="_blank" rel="noopener"><img src="' + basePath + 'images/checkatrade-300x106.jpg" alt="Checkatrade" height="35"></a>' +
      '</div>' +
    '</div>' +
    '<nav class="site-nav">' +
      '<div class="nav-inner">' +
        '<button class="mobile-menu-btn" aria-label="Menu">\u2630</button>' +
        '<div class="nav-links">' +
          '<a href="' + pg('brochures') + '">Brochures</a>' +
          '<a href="' + pg('about') + '">About Us</a>' +
          '<a href="' + pg('contact-us') + '">Contact Us</a>' +
          '<a href="' + pg('gallery') + '">Gallery</a>' +
          '<a href="' + DESIGNER_URL + '" class="talk-to-jo" target="_blank" rel="noopener">Design Your Door</a>' +
        '</div>' +
      '</div>' +
    '</nav>' +
  '</header>';
}

function getFooter() {
  return '<footer class="site-footer">' +
    '<div class="container">' +
      '<div class="footer-grid">' +
        '<div class="footer-col">' +
          '<div class="footer-logo"><img src="' + basePath + 'images/Hertfordshire-Doors-300x82.png" alt="Hertfordshire Doors" height="40"></div>' +
          '<p>22b Hyde Lane, Bovingdon, Hertfordshire, HP3 0EG</p>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Quick Links</h4>' +
          '<div class="footer-links">' +
            '<a href="' + pg() + '">Home</a>' +
            '<a href="' + pg('brochures') + '">Brochures</a>' +
            '<a href="' + pg('about') + '">About Us</a>' +
            '<a href="' + pg('privacy-policy') + '">Privacy Policy</a>' +
            '<a href="' + pg('contact-us') + '">Contact Us</a>' +
            '<a href="' + pg('locations') + '">Locations</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Contact</h4>' +
          '<p><a href="tel:07786556885">07786 556885</a></p>' +
          '<p><a href="mailto:hello@hertfordshiredoors.co.uk">hello@hertfordshiredoors.co.uk</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<p>&copy; Copyright 2026 All rights reserved. Hertfordshire Doors | Website by <a href="https://hertfordshirewebsites.co.uk" target="_blank" rel="noopener">Hertfordshire Websites</a></p>' +
      '</div>' +
    '</div>' +
  '</footer>' +
  '<div class="modal-overlay">' +
    '<div class="modal">' +
      '<button class="modal-close">&times;</button>' +
      '<h2>Request a callback</h2>' +
      '<p style="margin-bottom:18px;color:#64748b">Leave your details and we&rsquo;ll get back to you for a friendly, no-pressure chat about your new door.</p>' +
      '<form>' +
        '<div class="form-group"><label for="modal-name">First Name</label><input type="text" id="modal-name" name="name" required></div>' +
        '<div class="form-group"><label for="modal-phone">Phone</label><input type="tel" id="modal-phone" name="phone" required></div>' +
        '<div class="form-group"><label for="modal-email">Email Address</label><input type="email" id="modal-email" name="email" required></div>' +
        '<div class="form-group"><label for="modal-message">Message</label><textarea id="modal-message" name="message" maxlength="350"></textarea><div class="char-count">0 of 350</div></div>' +
        '<button type="submit" class="btn btn-primary" style="width:100%">Request a callback</button>' +
      '</form>' +
    '</div>' +
  '</div>' +
  '<div class="cookie-banner">' +
    '<p>We are using cookies to give you the best experience on our website. You can find out more about which cookies we are using or switch them off in settings.</p>' +
    '<button class="btn btn-primary btn-sm cookie-accept">Accept</button>' +
  '</div>';
}

// Insert header and footer
document.addEventListener('DOMContentLoaded', function() {
  var headerPlaceholder = document.getElementById('site-header');
  var footerPlaceholder = document.getElementById('site-footer');
  if (headerPlaceholder) headerPlaceholder.outerHTML = getHeader();
  if (footerPlaceholder) footerPlaceholder.outerHTML = getFooter();
});
