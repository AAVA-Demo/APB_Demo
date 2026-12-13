(function(){
'use strict';
angular.module('cardManagementModule').service('CardComparisonService',[function(){
this.calculateMetrics=function(cards){
return cards.map(function(card){
var utilizationRate=(card.currentBalance/card.creditLimit)*100;
var spendRate=(card.monthlySpend/card.creditLimit)*100;
var normalizedScore=(utilizationRate*0.6)+(spendRate*0.4);
return{cardId:card.cardId,cardName:card.cardName,utilizationRate:utilizationRate.toFixed(2),spendRate:spendRate.toFixed(2),normalizedScore:normalizedScore.toFixed(2)};
});
};
}]);
})();