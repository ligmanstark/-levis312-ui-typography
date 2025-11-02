type Size = '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '1000';
type Weight = 'light' | 'normal' | 'semibold' | 'bold';
type Position = 'left' | 'center' | 'right';

type Props = {
  tag?: string;
  size?: Size;
  weight?: Weight;
  color?: string;
  position?: Position;
}
export type { Props,Size,Weight,Position };