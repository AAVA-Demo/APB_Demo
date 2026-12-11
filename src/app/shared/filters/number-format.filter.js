(function(){
'use strict';
angular.module('creditCardApp').filter('numberFormat',[function(){
return function(input,decimals){
if(isNaN(input))return input;
var dec=decimals||0;
return parseFloat(input).toFixed(dec).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
}]);
})();