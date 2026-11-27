# Items that need confirmation

Source for everything below: amaecomstores.com (shop, category, product, locations, about and contact pages), read on 27 November 2026.

## Brand
- Colours were sampled from the supplied logo: blue #166dee, green #039e5c, red #ff4647, orange #f8993f. No official brand guide was found, so the neutrals and the dark navy (#0d1b30) are design choices. All values live in the :root block of css/style.css.

## Contact
- Telephone 08105086444 and info@amaecomglobal.com are published on the contact page under "Complaints", Monday to Friday, 8am to 5pm. Confirm whether this is also the general sales and enquiry line.
- The contact page still shows placeholder Latin text. It was not used.
- No WhatsApp number is published. whatsapp is null for every branch in data/stores.js. The interface shows a WhatsApp button as soon as a number is added.
- No FAQ content exists on the source site, so the site has no FAQ section.
- Privacy policy and terms pages were not found, so no legal links are shown.
- Forms are not connected to any mail service. Set FORM_ENDPOINT at the top of js/contact.js. Until then the form says so plainly and offers a mailto link.

## Branches (data/stores.js)
- The /our-locations/ page is out of date (Abuja, Benue, Borno, Katsina, Niger, Sokoto and many phone numbers are blank). The /about/ page is complete and was used. No address on the two pages conflicts where both exist.
- Cross River and Delta list two addresses and two phone numbers in one cell. Phones were paired to addresses in the order shown (Calabar then Ogoja, Asaba then Warri). Confirm.
- "Jos" is treated as Plateau State, "Port Harcourt" as Rivers and "Abuja" as FCT.
- No opening hours are published for any branch.
- No branch is listed for Gombe, Jigawa, Kebbi, Osun, Taraba, Yobe or Zamfara. The site shows an honest empty state for these.
- Maps use a keyless Google Maps embed built from the address text. No coordinates were invented. Confirm each address resolves to the right place.

## Products (data/products.js)
- 28 products. Prices are the figures on the source site. Ranges are shown as "from to".
- Only three products have written descriptions on the source site: AM 270L Freezer, Amaecom Water Dispenser with mini fridge (both used, lightly condensed). The other 25 have no confirmed description, so the interface hides the description section for them.
- The source "Additional information" tables are leftover template data (clothing sizes 30 to 36 on a freezer, for example) and were ignored. Specifications were limited to values that appear in the product name or the variant list (litres, kW, watts, inch, kg). No technical specifications were invented.
- Water dispenser description on the source site: the meta description is placeholder Latin text. The on-page description was used.
- AM 270L page text says "200 Liters" in one heading and "270 Liters" elsewhere. Only 270 is used.
- Best seller flags come from the source site's own "Our Best Sellers" list (water dispenser, orthopedic mattresses, 32 inch TV, XBOOM CJ45, AM 270L). The old Bolt catalogue showed different best sellers and was not used.
- Availability: only the LG ARX10 is marked out of stock on the source. Everything else is shown as in stock because the source offers it for sale. The water dispenser page shows "99 in stock", which looks like a default and is not displayed. Confirm real stock policy.
- AMF 305L Refrigerator & Freezer is filed under Freezer on the source and also appears under Refrigerator. It is listed in both categories here.
- The source files washing machines and the iron under "Home Improvement". Washing machines have their own category here. The iron stays under Home Improvement, which leaves that category with one product. Confirm a better home for it.
- Washing machine brand options are listed as LG and Hisense as variants. They are shown as "LG / Hisense". Confirm which sizes belong to which brand.
- Gas cooker brand "MAXI" comes from the product name. Mattress brand is not stated, so none is shown. The product is literally named "Mattresses" on the source. Confirm a proper name.
- The source product URLs are template leftovers (for example /product/basic-blue-jeans-2/). They are recorded in the source field of each product for traceability only.

## Images
- Photos are loaded from amaecomstores.com/wp-content/uploads using the original file where the source shows one, with the 300px thumbnail as automatic fallback. Neither was loaded in the test environment, so real image rendering is untested.
- Before launch, download the images into assets/products/ and update the paths, so the site does not depend on the old site staying online.
- The three generators share one image (LT6500B-4.png). The mattresses listing uses a graphic called "minimalist-clean-interior-designer-new-blog-instagram-post". The 32 and 43 inch TV images are named "generated-images", which suggests computer-generated artwork. The MAXI gas cooker image filename references another retailer's site. Replace all of these with real product photography.
- The source carries a single image per product, so the gallery and zoom show one photo. The gallery code accepts more.
