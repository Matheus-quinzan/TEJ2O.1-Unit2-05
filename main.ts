/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Matheus
 * Created on: Sep 2025
 * This program Gets the current temperature ,in K.
*/

let currentTempInKelvin: number = input.temperature()

basic.clearScreen()
basic.showIcon(IconNames.Happy)

// Shows real life temperature in  Kelvin

input.onButtonPressed(Button.A, function () {
    currentTempInKelvin = input.temperature()
    basic.showString('The temperature is:' + (currentTempInKelvin + 273).toString() + 'K')
})

basic.clearScreen()
basic.showIcon(IconNames.Happy)