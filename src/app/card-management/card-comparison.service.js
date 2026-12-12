(function(){
'use strict';
angular.module('creditCard.management').service('CardComparisonService',[function(){
this.compare=function(selectedCards){
if(!selectedCards||selectedCards.length===0)return null;
var bestUtilization=selectedCards.reduce(function(best,c){
return(c.utilizationRate<best.utilizationRate)?c:best;
});
var highestSpend=selectedCards.reduce(function(highest,c){
return(c.monthlySpend>highest.monthlySpend)?c:highest;
});
return{
cards:selectedCards,
bestUtilization:bestUtilization,
highestSpend:highestSpend
};
};
}]);
})();