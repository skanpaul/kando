//////////////////////////////////////////////////////////////////////////////////////////
//   _  _ ____ _  _ ___  ____                                                           //
//   |_/  |__| |\ | |  \ |  |    This file belongs to Kando, the cross-platform         //
//   | \_ |  | | \| |__/ |__|    pie menu. Read more on github.com/kando-menu/kando     //
//                                                                                      //
//////////////////////////////////////////////////////////////////////////////////////////

// SPDX-FileCopyrightText: Simon Schneegans <code@simonschneegans.de>
// SPDX-License-Identifier: MIT

// On macOS, the Alt and Meta keys are called Option and Command. The methods below
// translate between the names which are stored in the settings and the names which are
// shown to the user. The stored names are never changed, as menus which share the same
// shortcut are found by comparing these strings. Both methods work for key names ("Alt")
// as well as for key codes ("AltLeft").

/** Translates the modifiers of a stored shortcut to the names used on macOS. */
export function toMacDisplay(shortcut: string): string {
  return shortcut
    .split('+')
    .map((part) =>
      part
        .replace(/^Alt(Left|Right)?$/, 'Option$1')
        .replace(/^Meta(Left|Right)?$/, 'Command$1')
    )
    .join('+');
}

/** Inverse of toMacDisplay(). As users may type the names, the case is ignored. */
export function fromMacDisplay(shortcut: string): string {
  return shortcut
    .split('+')
    .map((part) =>
      part
        .replace(/^\s*(?:option|opt)(left|right)?\s*$/i, 'Alt$1')
        .replace(/^\s*(?:command|cmd)(left|right)?\s*$/i, 'Meta$1')
    )
    .join('+');
}
