#################################################################################################################################
#
# Addressing definitions for Fractal Audio FM3.
#
#################################################################################################################################

from ..adafruit.AdafruitSwitch import AdafruitSwitch as _AdafruitSwitch
import board as _board

# At the moment, this is a placeholder to allow the application to load the device.
# The actual GPIO mappings will need to be added later.
FA_FM3_SWITCH_1 = { "model": _AdafruitSwitch(_board.GP0), "name": "1" }
FA_FM3_SWITCH_2 = { "model": _AdafruitSwitch(_board.GP1), "name": "2" }
FA_FM3_SWITCH_3 = { "model": _AdafruitSwitch(_board.GP2), "name": "3" }
