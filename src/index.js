function bmi(weightKg,heightM){if(weightKg<=0||heightM<=0)throw new Error('positive values required');return +(weightKg/(heightM*heightM)).toFixed(1);}
function category(v){return v<18.5?'Underweight':v<25?'Normal':v<30?'Overweight':'Obese';}
function healthyRange(heightM){return {min:+(18.5*heightM*heightM).toFixed(1),max:+(24.9*heightM*heightM).toFixed(1)};}
module.exports={bmi,category,healthyRange};
