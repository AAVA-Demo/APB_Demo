(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['CreditCardApiFactory','$q',function(CreditCardApiFactory,$q){
let cachedCards=null;
this.getAllCards=function(){
if(cachedCards){return $q.resolve(cachedCards);}
return CreditCardApiFactory.fetchCreditCards().then(cards=>{
cachedCards=cards.map(card=>({
...card,
availableCredit:card.creditLimit-card.outstandingAmount,
monthlySpend:card.outstandingAmount
}));
return cachedCards;
});
};
this.clearCache=function(){cachedCards=null;};
}]);
})();