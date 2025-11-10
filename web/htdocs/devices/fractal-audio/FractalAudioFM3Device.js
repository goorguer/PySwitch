/**
 * Implementations for Fractal Audio FM3 devices
 */
class FractalAudioFM3Device extends Device {

    #filename = null;

    constructor(filename) {
        super();
        this.#filename = filename;
    }

    /**
     * Returns the hardware definition script file name in the lib/pyswitch/hardware/devices/ folder
     */
    getHardwareImportPath() {
        return "pyswitch.hardware.devices." + this.#filename;
    }

    /**
     * Returns the class(es) to set on the device element
     */
    getDeviceClass() {
        return "fractal-audio fm3";
    }

    /**
     * Returns if the device has any additional inputs
     */
    hasAdditionalInputs() {
        return false;
    }

    /**
     * For a given input data model (as returned by parser.getHardwareInfo()), this returns if the
     * input is additional and should be rendered in a separate panel.
     */
    isAdditionalInput(model) {
        return false;
    }
}
