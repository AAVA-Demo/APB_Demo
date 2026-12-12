(function(){
'use strict';
angular.module('creditCardApp').service('SpendAnalysisService',[function(){
this.calculateSpend=function(cards){
return cards.map(function(card){
var monthlySpend=card.balance*0.3;
var utilizationRate=(card.balance/card.creditLimit)*100;
return{
cardId:card.cardId,
monthlySpend:monthlySpend,
utilizationRate:utilizationRate.toFixed(2),
transactionCount:Math.floor(Math.random()*20)+5
};
});
};
}]);
})();