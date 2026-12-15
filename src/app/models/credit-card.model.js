(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardModel',[function(){
function CreditCardModel(data){
this.cardId=data.cardId||'';
this.userId=data.userId||'';
this.cardNumber=data.cardNumber||'';
this.cardType=data.cardType||'';
this.cardName=data.cardName||'';
this.creditLimit=data.creditLimit||0;
this.availableCredit=data.availableCredit||0;
this.outstandingAmount=data.outstandingAmount||0;
this.expiryDate=data.expiryDate||'';
this.status=data.status||'Active';
}
return CreditCardModel;
}]);
})();