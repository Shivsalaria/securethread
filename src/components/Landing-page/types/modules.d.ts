declare module "tailwind-merge" {
  export type ClassNameValue =
    | ClassNameArray
    | string
    | null
    | undefined
    | 0
    | false;
  export type ClassNameArray = ClassNameValue[];

  export function twMerge(...classLists: ClassNameValue[]): string;
  export function twJoin(...classLists: ClassNameValue[]): string;

  export type Config = {
    cacheSize?: number;
    prefix?: string;
    separator?: string;
  };

  export function extendTailwindMerge(config: Config): typeof twMerge;
  export function createTailwindMerge(
    ...createConfig: ((config: Config) => Config)[]
  ): typeof twMerge;
}
