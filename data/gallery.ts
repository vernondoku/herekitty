// Here Kitty gallery — real grooms, our own photos
import images from "@/data/images.json";

type ImgName = keyof typeof images;

export const gallery: { name: ImgName; alt: string }[] = [
  { name: "gallery-lynx-point", alt: "A freshly groomed grey lynx-point cat resting on a pink grooming table" },
  { name: "gallery-holiday-orange", alt: "An orange tabby cat posed with wrapped gifts for the holidays after grooming" },
  { name: "gallery-tuxedo", alt: "A long-haired tuxedo cat groomed and relaxed on the table" },
  { name: "gallery-calico-cuddle", alt: "A groomer gently cuddling a calico cat wrapped after its bath" },
  { name: "gallery-himalayan", alt: "A fluffy seal-point Himalayan cat with blue eyes after a full groom" },
  { name: "gallery-heart-trim", alt: "A cat with a decorative heart pattern shaved into its freshly trimmed coat" },
  { name: "gallery-kitten-rengar", alt: "A tabby kitten named Rengar sitting calmly during its first groom" },
  { name: "gallery-persian-grey", alt: "A silver Persian cat with a full freshly-brushed coat" },
  { name: "gallery-orange-towel", alt: "An orange cat wrapped snugly in a purple grooming towel after its bath" },
  { name: "gallery-persian-tux", alt: "Close-up of a clean black-and-white Persian cat's face" },
  { name: "gallery-kitten-tabby", alt: "A fluffy tabby kitten relaxed on the grooming table" },
  { name: "gallery-orange-cozy", alt: "A cream-and-orange cat tucked cozily in a soft blanket after grooming" },
];
