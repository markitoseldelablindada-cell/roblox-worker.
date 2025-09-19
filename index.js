addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const url = new URL(request.url)
  const id = url.searchParams.get('id')

  if (!id) {
    return new Response(JSON.stringify({ error: 'No se proporcionó ID' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  try {
    // Obtener el asset de Roblox
    const assetResponse = await fetch(`https://assetdelivery.roblox.com/v1/asset/?id=${id}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    })

    if (!assetResponse.ok) {
      return new Response(JSON.stringify({ error: 'No se pudo obtener la plantilla' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // Convertir a ArrayBuffer para enviarlo como PNG
    const arrayBuffer = await assetResponse.arrayBuffer()

    return new Response(arrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="template_${id}.png"`
      }
    })

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
