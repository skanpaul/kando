//////////////////////////////////////////////////////////////////////////////////////////
//   _  _ ____ _  _ ___  ____                                                           //
//   |_/  |__| |\ | |  \ |  |    This file belongs to Kando, the cross-platform         //
//   | \_ |  | | \| |__/ |__|    pie menu. Read more on github.com/kando-menu/kando     //
//                                                                                      //
//////////////////////////////////////////////////////////////////////////////////////////

// SPDX-FileCopyrightText: Simon Schneegans <code@simonschneegans.de>
// SPDX-License-Identifier: MIT

import { fromMacDisplay, toMacDisplay } from '../src/common/shortcut';
import { expect } from 'chai';

describe('macOS shortcut names', () => {
  it('should show Option and Command', () => {
    expect(toMacDisplay('Shift+Control+Alt+Meta+A')).to.equal(
      'Shift+Control+Option+Command+A'
    );
    expect(toMacDisplay('AltLeft+MetaRight+KeyA')).to.equal(
      'OptionLeft+CommandRight+KeyA'
    );
  });

  it('should restore the stored names', () => {
    for (const stored of [
      'Shift+Control+Alt+Meta+A',
      'AltRight+MetaLeft+KeyA',
      '',
      'F5',
    ]) {
      expect(fromMacDisplay(toMacDisplay(stored))).to.equal(stored);
    }
  });

  it('should accept typed names', () => {
    expect(fromMacDisplay('opt + cmd+A')).to.equal('Alt+Meta+A');
  });

  it('should not touch other names', () => {
    for (const other of ['AltGr+A', 'CommandOrControl+A', 'Not bound']) {
      expect(toMacDisplay(other)).to.equal(other);
      expect(fromMacDisplay(other)).to.equal(other);
    }
  });
});
