# Hero portrait

The built-in image generation tool used [Sai’s original photo](Profile-Photo.JPG) as its reference. The website uses [the generated portrait](sai-scan.webp) as both a still image and the color source for the WebGL particles.

The black backdrop lets the portrait blend into the scene. If the silhouette changes, adjust the clip path in `HeroSection.vue` so the rear orbit stays behind the face.

## Generation prompt

Create one isolated bust artwork for a developer's 3D portfolio. Use the supplied photo as the identity reference for Sai. Preserve his exact identity, facial structure, age, eyes, and dark straight hair with textured fringe. A striking digital art portrait of him as a futuristic creative technologist. Centered symmetrical chest-up composition in a square canvas with comfortably clear headroom, shoulders visible, against absolute pure black #000000. His shoulders face forward, his head turned just slightly toward viewer left (15 degrees), chin up slightly, looking into the distance, thoughtful, confident and cool. Replace formal shirt with a matte black high standing collar technical shell jacket, subtly detailed seams and folds, with a tiny vivid orange fabric tab. Dramatically sculpted black-and-white photographic portrait rendered as a high detail white on black 3D laser-scan POINT CLOUD of hundreds of thousands of extremely fine luminous white grains, sharp and distinct. Like a tactile risograph stipple print crossed with a 3D particle sculpture. Hard, bright silvery white key light from upper left on the face and hair, deep rich ink black shadows on the right. A very thin, dramatic hot vermilion orange rim light along the viewer RIGHT silhouette of the hair, ear and jacket, only. Make the face mostly luminous and clearly readable, textured, very recognizable, piercing eyes. Fine white particles subtly break off and scatter around the edges of his hair and jacket like dust especially along the right. Jacket and shoulders gradually disintegrate into sparse grainy point cloud dust fading away into pure black below the upper chest. Clean black background, no gray backdrop, no other objects, no graphics, no headwear, no text, no border, no holographic lines or halo. Premium, tightly art directed, hyper-detailed black and white silk screen poster quality.

## About portrait

The built-in image tool extracted [the About portrait](sai-about.webp) from the supplied studio headshot. Its transparent background sits over solid charcoal (`#191919`) in AboutSection.vue. The original photo and hero artwork are unchanged.

### Generation prompt

Precise background extraction of the supplied original studio headshot. Remove the grey background completely and replace it with actual transparency (transparent PNG cutout). Preserve the subject exactly as photographed. Keep the hair with fine wispy edges, ears, face, skin texture, expression, pose, tie, shirt and dark suit completely unchanged and fully opaque. Keep original vertical framing, scale and margins. No glow, no backlight, no outline, no objects, no light streaks, no retouching, no drop shadow. The cutout will be placed on a solid charcoal background.
