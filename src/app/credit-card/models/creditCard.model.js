(function(){
'use strict';
angular.module('creditCardModule').factory('CreditCardModel',[function(){
var CreditCardModel={};
CreditCardModel.create=function(data){
return{
cardId:data.cardId||'',
userId:data.userId||'',
cardType:data.cardType||'',
cardNumber:data.cardNumber||'',
cardHolderName:data.cardHolderName||'',
creditLimit:data.creditLimit||0,
currentBalance:data.currentBalance||0,
availableCredit:data.availableCredit||0,
monthlySpend:data.monthlySpend||0,
expiryDate:data.expiryDate||'',
status:data.status||'Active',
lastUpdated:data.lastUpdated||new Date()
};
};
CreditCardModel.validate=function(card){
return card.cardId&&card.userId&&card.creditLimit>0;
};
return CreditCardModel;
}]);
})();