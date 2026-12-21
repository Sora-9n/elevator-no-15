import type {
  GarmentArchetype,
  HairArchetype,
  PoseArchetype,
  VisitorAppearance,
} from '../../types/game';

export interface ColorPalette {
  base: string;
  mid: string;
  light: string;
  rim: string;
  shadow: string;
  deep: string;
  collar: string;
  tie?: string;
}

export function resolveClothingPalette(color: string, isKeyWoman: boolean): ColorPalette {
  const c = color.toLowerCase();
  if (isKeyWoman || c === '#36393d') {
    return {
      base: '#2b2e31',
      mid: '#393d42',
      light: '#52575e',
      rim: '#828891',
      shadow: '#151719',
      deep: '#070809',
      collar: '#43484e',
      tie: '#1e1919',
    };
  }
  if (c === '#1d4ed8' || c === '#1e40af' || c === '#1e3a8a') {
    return {
      base: '#182c54',
      mid: '#213c70',
      light: '#325696',
      rim: '#5c7db5',
      shadow: '#0c162b',
      deep: '#060a14',
      collar: '#27457d',
      tie: '#0b0f18',
    };
  }
  if (c === '#991b1b') {
    return {
      base: '#4e1417',
      mid: '#6b1c20',
      light: '#91292e',
      rim: '#b64d52',
      shadow: '#22080a',
      deep: '#0e0405',
      collar: '#7d2126',
    };
  }
  if (c === '#18181b' || c === '#27272a') {
    return {
      base: '#18191c',
      mid: '#24262b',
      light: '#3a3d45',
      rim: '#636875',
      shadow: '#0b0c0e',
      deep: '#050507',
      collar: '#2e3038',
    };
  }
  if (c === '#44403c' || c === '#78716c' || c === '#57534e') {
    return {
      base: '#312d28',
      mid: '#433d36',
      light: '#5e554b',
      rim: '#82776b',
      shadow: '#171512',
      deep: '#0a0908',
      collar: '#504840',
      tie: '#381717',
    };
  }
  return {
    base: '#292b30',
    mid: '#383b42',
    light: '#50545e',
    rim: '#737885',
    shadow: '#141519',
    deep: '#08090b',
    collar: '#444852',
    tie: '#1c1a38',
  };
}

export function resolveHairArchetype(
  visitorId: string,
  appearance: VisitorAppearance,
  isKeyWoman: boolean
): HairArchetype {
  if (appearance.hairStyle) return appearance.hairStyle;
  if (isKeyWoman || visitorId === 'v-ch3-key-woman') return 'KEY_WOMAN_LONG';
  if (visitorId === 'v-any-neck-anomaly') return 'ANOMALY_WET_LONG';
  if (visitorId === 'v-ch3-floor4-valid-resident' || visitorId === 'v-ch2-sick-fan-resident') {
    return 'SHOULDER_LONG';
  }
  if (visitorId.includes('red-coat')) {
    return 'FEMALE_COAT_BOB';
  }
  if (visitorId === 'v-ch3-floor3-room-ghost') {
    return 'SLICKED_BACK';
  }
  if (
    visitorId === 'v-ch1-blue-coat-intruder' ||
    visitorId === 'v-ch1-sleeper-resident' ||
    visitorId === 'v-ch1-floor12-phantom' ||
    visitorId === 'v-ch3-room-number-ghost'
  ) {
    return 'HEAVY_BANGS';
  }
  if (appearance.silhouetteType === 'SUIT') return 'PARTED_NEAT';
  return 'MESSY_SHORT';
}

export function resolveGarmentArchetype(
  visitorId: string,
  appearance: VisitorAppearance,
  isKeyWoman: boolean
): GarmentArchetype {
  if (appearance.garment) return appearance.garment;
  if (isKeyWoman || visitorId === 'v-ch3-key-woman') return 'FORMER_INSPECTOR_UNIFORM';
  const c = appearance.clothingColor.toLowerCase();
  if (c === '#991b1b') return 'RED_TRENCH_COAT';
  if (c === '#1e40af' || c === '#1e3a8a' || visitorId === 'v-ch2-blue-no-cap-imposter') {
    return 'SECURITY_UNIFORM';
  }
  if (appearance.silhouetteType === 'SUIT') return 'TAILORED_SUIT';
  if (visitorId.includes('delivery')) return 'DELIVERY_JACKET';
  if (
    visitorId === 'v-ch1-floor12-phantom' ||
    visitorId.startsWith('v-ch3-floor5-')
  ) {
    return 'LOUNGE_HOODIE';
  }
  return 'OVERCOAT_CARDIGAN';
}

export function resolveHasGlasses(visitorId: string, appearance: VisitorAppearance): boolean {
  if (appearance.hasGlasses !== undefined) return appearance.hasGlasses;
  return (
    visitorId === 'v-ch2-polite-resident' ||
    visitorId === 'v-ch3-floor3-room-ghost' ||
    visitorId === 'v-ch1-sleeper-resident' ||
    visitorId === 'v-ch2-sick-fan-resident'
  );
}

export function resolvePoseArchetype(appearance: VisitorAppearance): PoseArchetype {
  if (appearance.pose) return appearance.pose;
  return appearance.hasPackage ? 'CARRYING_PACKAGE' : 'ARMS_DOWN';
}
