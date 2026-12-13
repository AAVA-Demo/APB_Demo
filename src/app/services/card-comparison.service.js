(function(){
'use strict';
angular.module('creditCardApp').service('CardComparisonService',['CardDataService',function(CardDataService){
var service=this;
service.compareCards=function(selectedCards){
var comparison=selectedCards.map(function(card){
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
cardType:card.cardType,
monthlySpend:card.monthlySpend,
creditLimit:card.creditLimit,
availableCredit:card.availableCredit,
outstandingAmount:card.outstandingAmount,
utilizationRate:((card.outstandingAmount/card.creditLimit)*100).toFixed(2)
};
});
return comparison;
};
}]);
})();