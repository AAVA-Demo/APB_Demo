(function(){
'use strict';
angular.module('multiCardModule').service('CardComparisonService',CardComparisonService);
CardComparisonService.$inject=[];
function CardComparisonService(){
this.compareCards=function(cards){
if(!cards||cards.length===0){
return null;
}
return{cards:cards,metrics:{utilizationRates:cards.map(c=>c.utilizationRate),monthlySpends:cards.map(c=>c.outstandingAmount),availableCredits:cards.map(c=>c.availableCredit)}};
};
}
})();