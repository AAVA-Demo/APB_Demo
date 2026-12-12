(function(){
'use strict';
angular.module('creditCardApp').filter('customCurrency',function(){return function(input,symbol){if(!input)return symbol+'0.00';return symbol+parseFloat(input).toFixed(2);};});
})();