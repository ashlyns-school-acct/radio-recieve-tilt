function show_clock (num: number) {
    // this large logic function is just a replacement for the missing "show clock" function. it behaves as an array, but has to be formatted this long because "show icon" cannot call array items.
    if (num == 0) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 1) {
        basic.showLeds(`
            . . . # .
            . . . # .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 2) {
        basic.showLeds(`
            . . . . .
            . . . # #
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 3) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # # #
            . . . . .
            . . . . .
            `)
    } else if (num == 4) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . # #
            . . . . .
            `)
    } else if (num == 5) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . # .
            . . . # .
            `)
    } else if (num == 6) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . # . .
            . . # . .
            `)
    } else if (num == 7) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . # . . .
            . # . . .
            `)
    } else if (num == 8) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            # # . . .
            . . . . .
            `)
    } else if (num == 9) {
        basic.showLeds(`
            . . . . .
            . . . . .
            # # # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 10) {
        basic.showLeds(`
            . . . . .
            # # . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 11) {
        basic.showLeds(`
            . # . . .
            . # . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    }
}
radio.onReceivedValue(function (name, value) {
    if (name != "") {
        if (name == "x") {
            x = value
        } else if (name == "y") {
            y = value
        } else if (name == "needle") {
            needle = value
        }
        show_clock(needle)
        basic.pause(500)
    }
})
let needle = 0
let y = 0
let x = 0
radio.setGroup(7)
basic.pause(1000)
