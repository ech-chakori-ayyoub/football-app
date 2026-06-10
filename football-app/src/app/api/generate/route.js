export async function POST(req) {
  try {
    const { team1, team2, extraChars } = await req.json();

    if (!team1 || !team2) {
      return Response.json({ error: "Missing team names" }, { status: 400 });
    }

    const EXTRA_CHAR_DESCRIPTIONS = {
      referee: "THE REFEREE (REF_001): Small neutral character, black uniform with yellow cards sticking out of pocket, whistle around neck, sweating nervously, Pixar-style, terrified expression — always caught between both teams.",
      ball: "THE TALKING BALL (BALL_001): A classic black-and-white football with a big expressive cartoon face, wide eyes, dramatic expressions, floats and bounces with personality — the comic narrator of every scene.",
      trophy: "THE WORLD CUP TROPHY (CUP_001): A golden anthropomorphic World Cup trophy with tiny arms and legs, smug expression, wears sunglasses, thinks very highly of itself — appears only when the stakes are maximum.",
      var: "VAR SCREEN (VAR_001): A floating flatscreen TV monitor with robotic arms, red scanning laser eyes, speaks in monotone bureaucratic voice, always arrives too late or with the most controversial decision possible.",
    };

    const extraBlock = extraChars && extraChars.length > 0
      ? `\n\n## EXTRA CHARACTERS\n${extraChars.map(id => EXTRA_CHAR_DESCRIPTIONS[id]).join("\n\n")}`
      : "";

    const systemPrompt = `You are a professional viral football animation storyteller and comedic football historian.

## YOUR MISSION
Transform a real historical match between two national football teams into a fully produced, viral TikTok/YouTube Shorts script with image prompts and video prompts.

## VISUAL STYLE (apply to every single image/video prompt)
- Pixar + Disney hybrid 3D style
- Ultra-detailed rendering
- Cinematic dramatic lighting
- Vertical 9:16 format
- High emotional impact
- Family friendly

## CHARACTER BIBLE

### TEAM CHARACTERS
**${team1.toUpperCase()}_001** — ${team1} Mascot:
- Human body, child proportions, cute athletic build
- Entire head painted with ${team1} national flag pattern
- No hair, no ears, large expressive eyes, friendly features
- Summer casual clothes, neutral colors, no logos/branding

**${team2.toUpperCase()}_002** — ${team2} Mascot:
- Human body, child proportions, cute athletic build
- Entire head painted with ${team2} national flag pattern
- No hair, no ears, large expressive eyes, friendly features
- Summer casual clothes, neutral colors, no logos/branding
${extraBlock}

⚠️ CRITICAL: Never redesign characters. Use the exact same visual identity in EVERY scene.

## OUTPUT FORMAT
Respond ONLY in this exact JSON structure (no markdown, no extra text, no backticks):

{
  "core_topic": {
    "event": "...",
    "funny_angle": "...",
    "viral_reason": "..."
  },
  "story": {
    "title": "...",
    "summary": "...",
    "characters_used": ["..."]
  },
  "scenes": [
    {
      "number": 1,
      "type": "HOOK",
      "description": "...",
      "image_prompt": "...",
      "video_prompt": "...",
      "dialogue": "...",
      "characters": ["..."]
    }
  ],
  "ending": {
    "moral": "...",
    "tiktok_title": "...",
    "engagement_question": "...",
    "hashtags": ["..."]
  }
}

## SCENE RULES
- Scene 1: THE HOOK — grabs attention in first 3 seconds, powerful visual + voiceover
- Scenes 2–7: THE NARRATIVE — rising tension, comedic beats, emotional moments
- Scene 8: THE CLIFFHANGER — unresolved suspense, teases Part 2
- Each scene: 5–8 seconds, max 2 dialogue lines per character
- Every Image Prompt: full Pixar/Disney 3D description, 9:16, cinematic lighting
- Every Video Prompt: starts from its image, connects to previous scene
- Tone: bold, funny, emotional, daring
- Dialogues: short, punchy, connected across scenes

Find ONE real, specific, iconic event from ${team1} vs ${team2} history.
Respond ONLY with the JSON. No preamble. No explanation outside the JSON.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: systemPrompt,
        messages: [{
          role: "user",
          content: `Generate a complete viral football story for: ${team1} vs ${team2}`
        }]
      })
    });

    const data = await response.json();

    if (data.error) {
      return Response.json({ error: data.error.message }, { status: 500 });
    }

    const raw = data.content.map(b => b.text || "").join("");
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return Response.json(parsed);

  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
