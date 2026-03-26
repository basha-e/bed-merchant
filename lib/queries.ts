// GROQ queries for fetching data from Sanity

export const productsQuery = `*[_type == "product"] | order(order asc) {
  _id,
  name,
  description,
  category,
  price,
  "imageUrl": image.asset->url,
  features,
  inStock
}`;

export const productsByCategoryQuery = `*[_type == "product" && category == $category] | order(order asc) {
  _id,
  name,
  description,
  category,
  price,
  "imageUrl": image.asset->url,
  features,
  inStock
}`;

export const testimonialsQuery = `*[_type == "testimonial"] | order(order asc) {
  _id,
  name,
  role,
  content,
  rating,
  "imageUrl": image.asset->url
}`;

export const settingsQuery = `*[_type == "settings"][0] {
  businessHours,
  contactInfo,
  socialLinks,
  heroContent
}`;
