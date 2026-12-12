(function(){
'use strict';
angular.module('analyticsModule').filter('currencyFormat',function(){
return function(value,symbol){
if(!value)return symbol?symbol+'0.00':'0.00';
var formatted=parseFloat(value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
return symbol?symbol+formatted:formatted;
};
});
})();