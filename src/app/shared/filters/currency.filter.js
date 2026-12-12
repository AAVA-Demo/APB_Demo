(function(){
'use strict';
angular.module('creditCardApp').filter('customCurrency',function(){
return function(amount){
if(!amount)return'$0.00';
return'$'+parseFloat(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
});
})();