(function(){
'use strict';
angular.module('creditCardApp').factory('CardModel',[function(){
function CardModel(data){
this.cardId=data.cardId||'';
this.cardNumber=data.cardNumber||'';
this.maskedCardNumber=data.maskedCardNumber||this.maskCardNumber(data.cardNumber);
this.cardType=data.cardType||'';
this.creditLimit=data.creditLimit||0;
this.currentBalance=data.currentBalance||0;
this.availableCredit=data.availableCredit||0;
this.expiryDate=data.expiryDate||'';
this.cardHolderName=data.cardHolderName||'';
}
CardModel.prototype.maskCardNumber=function(cardNumber){
if(!cardNumber||cardNumber.length<4)return '****';
return cardNumber.replace(/.(?=.{4})/g,'*');
};
return CardModel;
}]);
})();