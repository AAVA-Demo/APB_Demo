(function(){
'use strict';
angular.module('cardManagement.module').factory('cardComparisonFactory',[function(){
return{
compare:function(cards){
var comparisons=[];
cards.forEach(function(card){
var utilizationRate=card.creditLimit>0?(card.outstandingAmount/card.creditLimit)*100:0;
comparisons.push({cardId:card.cardId,cardType:card.cardType,utilizationRate:utilizationRate,availableCredit:card.availableBalance,monthlySpend:0,creditLimit:card.creditLimit,outstandingAmount:card.outstandingAmount});
});
return comparisons;
}
};
}]);})();