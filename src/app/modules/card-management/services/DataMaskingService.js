(function(){
'use strict';
angular.module('creditCardApp')
.service('DataMaskingService',[function(){
this.maskSensitiveData=function(card){
const maskedCard=angular.copy(card);
if(maskedCard.cardNumber&&maskedCard.cardNumber.length>=4){
const last4=maskedCard.cardNumber.slice(-4);
maskedCard.cardNumber='**** **** **** '+last4;
}
return maskedCard;
};
this.maskCardNumber=function(cardNumber){
if(!cardNumber||cardNumber.length<4)return cardNumber;
const last4=cardNumber.slice(-4);
return'**** **** **** '+last4;
};
}]);
})();