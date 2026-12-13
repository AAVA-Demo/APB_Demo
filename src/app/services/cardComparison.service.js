(function(){
'use strict';
angular.module('creditCardApp').service('cardComparisonService',[function(){
const self=this;
self.analyzeCards=function(cards){
const comparisons=cards.map(function(card){
return{cardId:card.cardId,cardType:card.cardType,utilizationRate:card.getUtilizationRate(),monthlySpend:card.monthlySpend,rank:0};
});
comparisons.sort(function(a,b){return b.monthlySpend-a.monthlySpend;});
comparisons.forEach(function(c,index){c.rank=index+1;});
return comparisons;
};
}]);
})();