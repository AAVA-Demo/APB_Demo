(function(){
'use strict';
angular.module('cardManagement').factory('CardComparisonFactory',[function(){
return{
compareCards:function(cards){
var comparison=cards.map(function(card){
return{
cardId:card.cardId,
cardName:card.cardName,
utilization:parseFloat(card.utilization),
monthlySpend:card.monthlySpend||0
};
});
comparison.sort(function(a,b){return b.monthlySpend-a.monthlySpend;});
comparison.forEach(function(c,idx){c.rank=idx+1;});
return comparison;
}
};
}]);
})();