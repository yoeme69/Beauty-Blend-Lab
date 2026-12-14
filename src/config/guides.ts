import shadeMatch from "../assets/campaign/foundation-shade-match.png";
import studio from "../assets/editorial-cosmetics-studio.png";

export const guides = [
  {
    slug: "custom-blend",
    heading: "Understanding the",
    emphasis: "Custom Blend Concept",
    description: "See how Estela matches your skin tone and undertone, then adjusts the coverage and finish of your custom liquid or powder foundation.",
    intro: "You might love the shade of one foundation and the feel of another. During your consultation, Estela blends pigments to match your skin tone and undertone, then adjusts the coverage and finish as you try it on.",
    pdf: "/guides/beauty-blend-lab-understanding-the-custom-blend-concept.pdf",
    pages: 7,
    image: shadeMatch,
    alt: "A makeup brush blending foundation swatches along the jawline",
    position: "46% center"
  },
  {
    slug: "foundation-ingredients",
    heading: "Liquid & Mineral",
    emphasis: "Foundation Ingredients",
    description: "Explore the bases, pigments and optional ingredients Estela uses to customize the texture, coverage and finish of liquid and mineral powder foundations.",
    intro: "A little kaolin can give liquid foundation a soft matte finish. A touch of pearl can add a dewy glow. Explore the bases, pigments and optional ingredients that shape the color, coverage and feel of your liquid or mineral powder foundation.",
    pdf: "/guides/beauty-blend-lab-liquid-mineral-foundation-ingredients.pdf",
    pages: 22,
    image: studio,
    alt: "Mineral powders and liquid foundation shades on a studio mixing palette",
    position: "87% center"
  }
] as const;
