import { getImageProps } from "next/image";

type Source = { src: string; width: number; height: number };

type Props = {
  alt: string;
  desktop: Source;
  mobile: Source;
  className?: string;
  priority?: boolean;
};

/** 桌機與手機使用不同素材（Figma 中各自裁切）的圖片 */
export default function ResponsiveImage({ alt, desktop, mobile, className, priority }: Props) {
  const common = { alt, sizes: "100vw", priority };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, ...desktop });
  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, ...mobile });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
      <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
      <img {...rest} alt={alt} className={className} />
    </picture>
  );
}
