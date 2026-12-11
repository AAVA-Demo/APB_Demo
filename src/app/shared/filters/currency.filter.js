(function(){
'use strict';
angular.module('creditCardApp').filter('customCurrency',[function(){
return function(input,symbol){
if(isNaN(input))return input;
var formatted=parseFloat(input).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
return(symbol||'₹')+' '+formatted;
};
}]);
})();