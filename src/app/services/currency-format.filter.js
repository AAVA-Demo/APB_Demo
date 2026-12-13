(function(){
'use strict';
angular.module('creditCardApp').filter('currencyFormat',function(){
return function(input,symbol){
if(isNaN(input))return input;
var sym=symbol||'$';
var num=parseFloat(input);
if(num>=1000000){
return sym+(num/1000000).toFixed(1)+'M';
}else if(num>=1000){
return sym+(num/1000).toFixed(1)+'K';
}
return sym+num.toFixed(2);
};
});
})();