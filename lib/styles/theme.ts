import { colors, defaultTheme, spacing, Theme } from '@fortum/elemental-ui';

export const elementalTheme: Theme = defaultTheme;
const cellPadding = {
  top: spacing.xxxs,
  bottom: spacing.xxxs,
  left: spacing.xxs,
  right: spacing.xxs,
};

elementalTheme.table.web.fontSize = 16;
elementalTheme.table.web.sizings.small.cellPadding = cellPadding;
elementalTheme.table.web.sizings.medium.cellPadding = cellPadding;
elementalTheme.table.web.sizings.large.cellPadding = cellPadding;
elementalTheme.table.web.sizings.small.rowHeight = '38px';
elementalTheme.table.web.sizings.medium.rowHeight = '38px';
elementalTheme.table.web.sizings.large.rowHeight = '38px';

elementalTheme.linearProgress.web.bar.inactiveColor = colors.mistGrey;

export const appTheme = {
  colors: {
    ...elementalTheme.colors,
    primary: elementalTheme.colors.primary,
    primaryDark: colors.ivyGreen900,
    bodyBackground: colors.lightGrey,
  },
};

export type VasTheme = typeof appTheme;

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends VasTheme {}
}
