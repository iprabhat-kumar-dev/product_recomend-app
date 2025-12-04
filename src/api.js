import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
});

export async function getRecommendations(userInput, products) {
  const productList = products.map(p => `${p.name} ($${p.price})`).join(", ");

  const prompt = `
  User preference: "${userInput}"
  Available products: ${productList}
  Recommend the best matching products from the list.
  Return product names only.
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const aiText = response.choices[0].message.content;

  // Match AI response with product list
  return products.filter(p => aiText.includes(p.name));
}