(function(){
'use strict';
angular.module('creditCard.management').filter('cardMask',[function(){
return function(cardNumber){
if(!cardNumber||cardNumber.length<4)return '****';
const last4=cardNumber.slice(-4);
return '**** **** **** '+last4;
};
}]);
})();