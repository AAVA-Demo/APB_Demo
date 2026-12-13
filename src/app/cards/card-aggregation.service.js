(function(){
'use strict';
angular.module('cardManagementModule').service('CardAggregationService',[function(){
const self=this;
self.aggregatePortfolio=function(cards){
let totalSpend=0,totalLimit=0;
cards.forEach(function(card){
totalSpend+=(card.monthlySpend||0);
totalLimit+=(card.totalLimit||0);
});
return{totalCards:cards.length,totalSpend:totalSpend,totalLimit:totalLimit};
};
}]);
})();