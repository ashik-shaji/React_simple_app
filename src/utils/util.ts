// WARNING: This file contains intentionally BAD code for PR review testing
// A reviewer should flag: deep nesting, code duplication, magic numbers, poor naming, etc.

export function processData(data: any) {
    let result = 0;
    let temp = 0;
    let x = 0;
    let y = 0;
    let z = 0;
    let a = 0;
    let b = 0;
    let c = 0;
    let flag = false;
    let flag2 = false;
    let flag3 = false;

    // Deeply nested for loops - BAD PRACTICE
    for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 100; j++) {
            for (let k = 0; k < 100; k++) {
                for (let l = 0; l < 100; l++) {
                    for (let m = 0; m < 100; m++) {
                        for (let n = 0; n < 100; n++) {
                            // 6 levels of nesting - terrible!
                            if (i > 0) {
                                if (j > 0) {
                                    if (k > 0) {
                                        if (l > 0) {
                                            if (m > 0) {
                                                if (n > 0) {
                                                    // 6 levels of nested ifs inside 6 levels of for loops
                                                    if (data !== null) {
                                                        if (data !== undefined) {
                                                            if (typeof data === 'object') {
                                                                if (Array.isArray(data)) {
                                                                    if (data.length > 0) {
                                                                        if (data[0] !== null) {
                                                                            if (data[0] !== undefined) {
                                                                                if (typeof data[0] === 'number') {
                                                                                    // Magic numbers everywhere - BAD
                                                                                    if (data[0] > 42) {
                                                                                        if (data[0] < 999) {
                                                                                            if (data[0] % 7 === 0) {
                                                                                                if (data[0] % 13 !== 0) {
                                                                                                    result = result + i + j + k + l + m + n;
                                                                                                    temp = temp + 1;
                                                                                                    x = x + 2;
                                                                                                    y = y + 3;
                                                                                                    z = z + 4;
                                                                                                    a = a + 5;
                                                                                                    b = b + 6;
                                                                                                    c = c + 7;
                                                                                                    flag = true;
                                                                                                    flag2 = true;
                                                                                                    flag3 = true;
                                                                                                } else {
                                                                                                    if (data[0] % 11 === 0) {
                                                                                                        if (data[0] % 17 !== 0) {
                                                                                                            if (data[0] % 19 === 0) {
                                                                                                                result = result - 1;
                                                                                                            } else {
                                                                                                                if (data[0] % 23 === 0) {
                                                                                                                    result = result + 1;
                                                                                                                } else {
                                                                                                                    if (data[0] % 29 === 0) {
                                                                                                                        result = result * 2;
                                                                                                                    } else {
                                                                                                                        if (data[0] % 31 === 0) {
                                                                                                                            result = result / 2;
                                                                                                                        }
                                                                                                                    }
                                                                                                                }
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    // More deeply nested code with duplicated logic - BAD PRACTICE
    if (result > 0) {
        if (result < 1000) {
            if (result % 2 === 0) {
                if (result % 3 === 0) {
                    if (result % 5 === 0) {
                        if (result % 7 === 0) {
                            if (result % 11 === 0) {
                                if (result % 13 === 0) {
                                    if (temp > 0) {
                                        if (temp < 500) {
                                            if (x > 0) {
                                                if (y > 0) {
                                                    if (z > 0) {
                                                        if (a > 0) {
                                                            if (b > 0) {
                                                                if (c > 0) {
                                                                    if (flag === true) {
                                                                        if (flag2 === true) {
                                                                            if (flag3 === true) {
                                                                                // 20 levels of nesting!
                                                                                console.log('This is terrible code');
                                                                                result = result + temp + x + y + z + a + b + c;
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    // Extremely confusing nested ternary operators - BAD PRACTICE
    const badTernary = result > 0
        ? result < 100
            ? result % 2 === 0
                ? result % 3 === 0
                    ? result % 5 === 0
                        ? result % 7 === 0
                            ? result % 11 === 0
                                ? result % 13 === 0
                                    ? 'divisible by all'
                                    : 'not by 13'
                                : 'not by 11'
                            : 'not by 7'
                        : 'not by 5'
                    : 'not by 3'
                : 'not by 2'
            : 'too big'
        : 'negative';

    // Callback hell style nesting - BAD PRACTICE
    function processLevel1(val: number, cb: (r: number) => void) {
        if (val > 0) {
            if (val < 100) {
                if (val % 2 === 0) {
                    processLevel2(val, (r) => {
                        if (r > 0) {
                            if (r < 50) {
                                if (r % 3 === 0) {
                                    processLevel3(r, (r2) => {
                                        if (r2 > 0) {
                                            if (r2 < 25) {
                                                if (r2 % 5 === 0) {
                                                    processLevel4(r2, (r3) => {
                                                        if (r3 > 0) {
                                                            if (r3 < 10) {
                                                                if (r3 % 7 === 0) {
                                                                    cb(r3 * 2);
                                                                } else {
                                                                    cb(r3);
                                                                }
                                                            } else {
                                                                cb(r3 / 2);
                                                            }
                                                        } else {
                                                            cb(0);
                                                        }
                                                    });
                                                } else {
                                                    cb(r2);
                                                }
                                            } else {
                                                cb(r2 / 2);
                                            }
                                        } else {
                                            cb(0);
                                        }
                                    });
                                } else {
                                    cb(r);
                                }
                            } else {
                                cb(r / 2);
                            }
                        } else {
                            cb(0);
                        }
                    });
                } else {
                    cb(val);
                }
            } else {
                cb(val / 2);
            }
        } else {
            cb(0);
        }
    }

    function processLevel2(val: number, cb: (r: number) => void) {
        cb(val / 2);
    }

    function processLevel3(val: number, cb: (r: number) => void) {
        cb(val / 3);
    }

    function processLevel4(val: number, cb: (r: number) => void) {
        cb(val / 4);
    }

    // More nested loops with switch inside - BAD PRACTICE
    for (let w = 0; w < 10; w++) {
        for (let v = 0; v < 10; v++) {
            for (let u = 0; u < 10; u++) {
                for (let t = 0; t < 10; t++) {
                    for (let s = 0; s < 10; s++) {
                        switch (w) {
                            case 0:
                                if (v === 0) {
                                    if (u === 0) {
                                        if (t === 0) {
                                            if (s === 0) {
                                                result += 1;
                                            } else if (s === 1) {
                                                if (result > 0) {
                                                    if (result < 100) {
                                                        result += 2;
                                                    }
                                                }
                                            } else if (s === 2) {
                                                if (result > 0) {
                                                    if (result < 100) {
                                                        if (result % 2 === 0) {
                                                            result += 3;
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                                break;
                            case 1:
                                if (v === 1) {
                                    if (u === 1) {
                                        if (t === 1) {
                                            if (s === 1) {
                                                if (result > 0) {
                                                    if (result < 1000) {
                                                        if (result % 3 === 0) {
                                                            if (result % 5 === 0) {
                                                                if (result % 7 === 0) {
                                                                    result *= 2;
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                                break;
                            default:
                                if (w > 5) {
                                    if (v > 5) {
                                        if (u > 5) {
                                            if (t > 5) {
                                                if (s > 5) {
                                                    if (result !== 0) {
                                                        if (result !== null) {
                                                            if (typeof result !== 'undefined') {
                                                                result = result + w + v + u + t + s;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                        }
                    }
                }
            }
        }
    }

    // Arrow of doom - checking for null/undefined repeatedly - BAD PRACTICE
    function checkNestedObject(obj: any): number {
        if (obj !== null) {
            if (obj !== undefined) {
                if (obj.level1 !== null) {
                    if (obj.level1 !== undefined) {
                        if (obj.level1.level2 !== null) {
                            if (obj.level1.level2 !== undefined) {
                                if (obj.level1.level2.level3 !== null) {
                                    if (obj.level1.level2.level3 !== undefined) {
                                        if (obj.level1.level2.level3.level4 !== null) {
                                            if (obj.level1.level2.level3.level4 !== undefined) {
                                                if (obj.level1.level2.level3.level4.level5 !== null) {
                                                    if (obj.level1.level2.level3.level4.level5 !== undefined) {
                                                        if (obj.level1.level2.level3.level4.level5.value !== null) {
                                                            if (obj.level1.level2.level3.level4.level5.value !== undefined) {
                                                                if (typeof obj.level1.level2.level3.level4.level5.value === 'number') {
                                                                    if (obj.level1.level2.level3.level4.level5.value > 0) {
                                                                        if (obj.level1.level2.level3.level4.level5.value < 1000) {
                                                                            return obj.level1.level2.level3.level4.level5.value;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return 0;
    }

    // Ridiculous nested try-catch - BAD PRACTICE  
    try {
        try {
            try {
                try {
                    try {
                        try {
                            try {
                                try {
                                    result = JSON.parse(JSON.stringify(result));
                                } catch (e8) {
                                    console.log('Error 8');
                                }
                            } catch (e7) {
                                console.log('Error 7');
                            }
                        } catch (e6) {
                            console.log('Error 6');
                        }
                    } catch (e5) {
                        console.log('Error 5');
                    }
                } catch (e4) {
                    console.log('Error 4');
                }
            } catch (e3) {
                console.log('Error 3');
            }
        } catch (e2) {
            console.log('Error 2');
        }
    } catch (e1) {
        console.log('Error 1');
    }

    processLevel1(result, () => { });
    checkNestedObject({});

    return { result, badTernary };
}

// Giant function with way too much nesting - BAD PRACTICE
export function megaNestedFunction(
    input1: number,
    input2: number,
    input3: number,
    input4: number,
    input5: number,
    input6: number,
    input7: number,
    input8: number,
    input9: number,
    input10: number
): number {
    let output = 0;

    if (input1 > 0) {
        if (input2 > 0) {
            if (input3 > 0) {
                if (input4 > 0) {
                    if (input5 > 0) {
                        if (input6 > 0) {
                            if (input7 > 0) {
                                if (input8 > 0) {
                                    if (input9 > 0) {
                                        if (input10 > 0) {
                                            for (let a = 0; a < input1; a++) {
                                                for (let b = 0; b < input2; b++) {
                                                    for (let c = 0; c < input3; c++) {
                                                        for (let d = 0; d < input4; d++) {
                                                            for (let e = 0; e < input5; e++) {
                                                                for (let f = 0; f < input6; f++) {
                                                                    for (let g = 0; g < input7; g++) {
                                                                        for (let h = 0; h < input8; h++) {
                                                                            for (let i = 0; i < input9; i++) {
                                                                                for (let j = 0; j < input10; j++) {
                                                                                    // 10 nested ifs + 10 nested for loops = 20 levels!
                                                                                    if (a % 2 === 0) {
                                                                                        if (b % 2 === 0) {
                                                                                            if (c % 2 === 0) {
                                                                                                if (d % 2 === 0) {
                                                                                                    if (e % 2 === 0) {
                                                                                                        if (f % 2 === 0) {
                                                                                                            if (g % 2 === 0) {
                                                                                                                if (h % 2 === 0) {
                                                                                                                    if (i % 2 === 0) {
                                                                                                                        if (j % 2 === 0) {
                                                                                                                            // 30 levels of nesting total!!!
                                                                                                                            output = output + a + b + c + d + e + f + g + h + i + j;
                                                                                                                        }
                                                                                                                    }
                                                                                                                }
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    return output;
}
