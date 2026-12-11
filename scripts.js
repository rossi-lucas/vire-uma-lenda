const nomeElemento = document.querySelector('.nome');
const personagemElemento = document.querySelector('.personagem');
const statusFoto = document.querySelector('.status-foto');
const seletorFoto = document.querySelector('.foto');
const formatosPermitidos = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function selecionarPersonagem(nome, personagem, cor) {
    nomeElemento.textContent = nome;
    personagemElemento.src = personagem;
    personagemElemento.alt = `Personagem ${nome}`;
    nomeElemento.style.color = cor;
}

async function selecionarPersonagemFromFile(input) {
    const foto = input.files && input.files[0];
    if (!foto) return;

    if (!formatosPermitidos.includes(foto.type)) {
        statusFoto.textContent = 'Escolha uma imagem PNG, JPG, WebP ou GIF.';
        input.value = '';
        return;
    }

    if (foto.size > 32 * 1024 * 1024) {
        statusFoto.textContent = 'A imagem deve ter no máximo 32 MB.';
        input.value = '';
        return;
    }

    if (!window.puter || !puter.ai || typeof puter.ai.txt2img !== 'function') {
        statusFoto.textContent = 'Não foi possível carregar a IA. Atualize a página e tente novamente.';
        input.value = '';
        return;
    }

    input.disabled = true;
    seletorFoto.classList.add('is-processing');
    statusFoto.textContent = 'Transformando sua foto em personagem...';

    const prompt = `Transform the person in the reference photograph into a highly detailed character illustration that faithfully captures the visual art direction and aesthetic of Grand Theft Auto VI (GTA 6) promotional artwork.

ART DIRECTION AND VISUAL STYLE:
Recreate the distinctive GTA VI visual identity, featuring its vibrant tropical color palette, cinematic realism, polished digital painting aesthetic, and highly refined illustrated appearance. Use rich, saturated colors, warm Florida-inspired tones, intense pink and orange highlights, turquoise and cyan accents, deep shadows, and carefully balanced contrast.

COLOR GRADING:
Apply the characteristic GTA VI color treatment: vivid yet sophisticated saturation, warm golden-hour lighting, sun-kissed highlights, rich skin tones, subtle magenta undertones, vibrant color separation, and deep but detailed shadows. Avoid washed-out colors, excessive HDR, or artificial neon effects.

CHARACTER DETAILS:
Preserve the exact identity, facial features, facial proportions, hairstyle, expression, clothing, accessories, body proportions, and pose of the original person. Transform photographic details into the refined digital illustration style of GTA VI promotional character artwork. Use precise facial rendering, smooth tonal transitions, realistic anatomy, sophisticated highlights, and carefully defined details.

LIGHTING AND SHADING:
Use cinematic directional lighting, realistic ambient illumination, subtle rim lighting, soft yet defined shadows, glossy highlights, and professional digital painting techniques. The final result should look like an official GTA VI character promotional illustration.

EDGES AND FINISH:
Create exceptionally clean, precise, and naturally defined edges around the entire character. No rough outlines, sketch effects, white borders, glow, halos, or unwanted artifacts.

BACKGROUND — CRITICAL REQUIREMENT:
Completely remove the original background. Output only the isolated character on a fully transparent background with a genuine alpha channel. Every area outside the character must be 100% transparent. Do not add a background, scenery, gradient, shadow, floor, frame, text, logo, or decorative elements.

FINAL QUALITY:
Ultra-high resolution, premium GTA VI promotional artwork quality, sophisticated digital illustration, detailed textures, cinematic color grading, polished rendering, and professional character artwork.

The final image must look like the original person has been transformed into a character from the visual universe of GTA VI, while remaining immediately recognizable.`;

    try {
        const imagemGerada = await puter.ai.txt2img(prompt, {
            model: 'gpt-image-2.6-flare',
            input_image: foto,
            ratio: { w: 2, h: 3 },
            quality: 'medium'
        });

        const imagemPersonalizada = document.querySelector('.foto-gerada') || document.createElement('img');
        imagemPersonalizada.className = 'imagem foto-gerada';
        imagemPersonalizada.src = imagemGerada.src;
        imagemPersonalizada.alt = 'Sua foto transformada em personagem';
        imagemPersonalizada.title = 'Sua versão de personagem';
        imagemPersonalizada.onclick = () => selecionarPersonagem('Você', imagemGerada.src, '#ff8c42');

        if (!imagemPersonalizada.isConnected) {
            document.querySelector('.imagens').insertBefore(imagemPersonalizada, seletorFoto);
        }

        selecionarPersonagem('Você', imagemGerada.src, '#ff8c42');
        statusFoto.textContent = 'Pronto! Sua foto agora é uma personagem.';
    } catch (erro) {
        console.error('Falha ao transformar a foto:', erro);
        const mensagemErro = erro instanceof Error ? erro.message : String(erro);
        statusFoto.textContent = `Não foi possível transformar a foto: ${mensagemErro}`;
    } finally {
        input.disabled = false;
        seletorFoto.classList.remove('is-processing');
        input.value = '';
    }
}