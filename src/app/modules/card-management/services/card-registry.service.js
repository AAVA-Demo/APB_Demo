(function(){
'use strict';
angular.module('cardManagementModule').service('CardRegistryService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var vm=this;
vm.getAllCards=function(){
return CreditCardDataFactory.fetchCards().then(function(cards){
var totalCreditLimit=0;
var totalOutstanding=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
totalOutstanding+=card.outstandingBalance||0;
});
return{cards:cards,totalCards:cards.length,totalCreditLimit:totalCreditLimit,totalOutstanding:totalOutstanding};
});
};
vm.getCardById=function(cardId){
return CreditCardDataFactory.fetchCardById(cardId);
};
}]);
CardRegistryService.$inject=['CreditCardDataFactory','$q'];
})();