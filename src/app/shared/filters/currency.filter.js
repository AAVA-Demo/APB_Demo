(function(){
'use strict';
angular.module('creditCardApp.shared')
.filter('ccCurrency',[function(){
return function(input,symbol){
if(!angular.isNumber(input))return'N/A';
var formatted=input.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
return(symbol||'$')+formatted;
};
}]);
})();