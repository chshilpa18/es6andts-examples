enum EyeColor {Brown, Black , Blue}

// by default 0, 1, 2 values of  Brown, Black , Blue

enum EyeColor1 {Brown = 1, Black , Blue}
// black and blue has val 2 and 3 now

var myEyeColor = EyeColor.Black;

console.log(myEyeColor)

console.log(EyeColor[myEyeColor])


