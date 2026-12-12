(function(){
'use strict';
angular.module('creditCardModule').filter('maskCard',function(){
return function(cardNumber){
if(!cardNumber||cardNumber.length<4){
return cardNumber;
}
var lastFour=cardNumber.slice(-4);
return'**** **** **** '+lastFour;
};
});
})();