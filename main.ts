pins.setPull(DigitalPin.P0, PinPullMode.PullDown)
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P0) == 1) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.clearScreen()
    }
})
