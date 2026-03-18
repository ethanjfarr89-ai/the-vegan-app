import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { title, ingredients, instructions } = req.body || {};

  if (!title || !ingredients) {
    return res.status(400).json({ error: 'Title and ingredients are required' });
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `You are a vegan cooking expert. Analyze the following recipe and suggest vegan substitutions for any non-vegan ingredients. Return ONLY valid JSON with no markdown formatting.

Recipe Title: ${title}

Ingredients:
${ingredients}

${instructions ? `Instructions:\n${instructions}` : ''}

Return this exact JSON structure:
{
  "veganized_title": "a creative vegan version of the recipe title",
  "substitutions": [
    {
      "original": "the non-vegan ingredient",
      "substitute": "the vegan replacement",
      "explanation": "brief explanation of why this works"
    }
  ],
  "veganized_instructions": "the full recipe instructions rewritten to use the vegan substitutes${instructions ? '' : ' (create basic instructions based on the ingredients)'}"
}

If the recipe is already fully vegan, return an empty substitutions array and note that in veganized_title.`,
        },
      ],
    });

    const text = message.content[0].type === 'text' ? message.content[0].text : '';
    const parsed = JSON.parse(text);

    return res.status(200).json(parsed);
  } catch (err) {
    console.error('Veganize API error:', err);
    return res.status(500).json({ error: 'Failed to veganize recipe. Please try again.' });
  }
}
