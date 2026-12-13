(function(){
'use strict';
angular.module('creditCardApp').filter('maskCardNumber',[maskCardNumber]);
function maskCardNumber(){
return function(cardNumber){
if(!cardNumber||cardNumber.length<4)return'****';
var lastFour=cardNumber.slice(-4);
return'**** **** **** '+lastFour;
};
}
})();