(function(){
'use strict';
angular.module('creditCardApp').filter('currency',[function(){
return function(input){
if(isNaN(input))return input;
return '$'+parseFloat(input).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
}]);
})();