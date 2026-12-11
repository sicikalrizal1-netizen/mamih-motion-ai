import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const photo = formData.get('photo');
    const video = formData.get('video');
    if (!photo || !video) {
      return NextResponse.json({ error: 'Foto + video harus diupload' }, { status: 400 });
    }

    const toDataUrl = async (file) => {
      const bytes = await file.arrayBuffer();
      const base64 = Buffer.from(bytes).toString('base64');
      return `data:${file.type};base64,${base64}`;
    };

    const imageUrl = await toDataUrl(photo);
    const videoUrl = await toDataUrl(video);

    const res = await fetch('https://fal.run/fal-ai/wan/v2.2-14b/animate/move', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${process.env.FAL_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image_url: imageUrl,
        video_url: videoUrl,
        prompt: 'Animate this person with the same movement, dance and expression as in the reference video. Keep same face, same clothes, same body.',
      }),
    });

    const data = await res.json();
    console.log(data);

    const outUrl = data?.video?.url || data?.output?.[0] || data?.video_url;
    if (!outUrl) return NextResponse.json({ error: 'Gagal dari fal.ai: ' + JSON.stringify(data).slice(0, 500) }, { status: 500 });

    return NextResponse.json({ success: true, videoUrl: outUrl });
  } catch (e) {
    return NextResponse.json({ error: 'Gagal: ' + e.message }, { status: 500 });
  }
}