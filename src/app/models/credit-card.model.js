(function(){
'use strict';
class CreditCard{
constructor(){
this.cardId='';
this.cardNumber='';
this.cardType='';
this.cardHolderName='';
this.creditLimit=0;
this.availableCredit=0;
this.outstandingBalance=0;
this.monthlySpend=0;
this.expiryDate='';
this.status='';
}
}
class CardPortfolio{
constructor(){
this.userId='';
this.cards=[];
this.totalCards=0;
}
}
angular.module('creditCardApp').value('CreditCard',CreditCard).value('CardPortfolio',CardPortfolio);
})();