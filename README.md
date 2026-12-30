# Shopora - E-commerce Website

A professional e-commerce website inspired by Amazon, Flipkart and Meesho, with the glass UI, floating pill navigation and smooth animations of a modern mobile app.

## Features
- Animated expanding search bar with live product search
- Category filter, sorting, flash deals with live countdown
- Product cards with rating, discount, wishlist and Buy Now
- Product detail popup with blurred background
- Cart drawer with quantity, bill, free-delivery logic
- Checkout with UPI / Cash on Delivery / Card options and order success
- Profile panel with Continue with Google (Firebase ready), orders and wishlist
- Emerald (default), Dark, Ocean and Lavender themes
- Toggleable snow falling effect
- Floating pill bottom navigation
- Blog v5 / Recipe v5 style animations: tab opening cascade with blur and scale, search pill expands into a popup in 1000ms with trending chips staggering in, profile and settings panels grow from their own top-right buttons with inner items staggering, sliding bottom-pill indicator, theme colour crossfade in 800ms with ripple from the tapped theme card
- General panel/tab animation 700ms, search opening 1000ms, interruptible transitions, transform/opacity/filter based for 144Hz smoothness

## Tech Stack
- HTML5
- CSS3 (separate themes, animations and style files)
- JavaScript (separate products, cart and app files)
- LocalStorage for cart, wishlist, orders and theme
- Firebase ready (see js/firebase-config.js)

## Project Structure
```
index.html
css/style.css
css/themes.css
css/animations.css
js/products.js
js/cart.js
js/app.js
js/firebase-config.js
images/
```

## How to Run
Open `index.html` in a browser, or deploy the full folder on Netlify / GitHub Pages.
