(function(){
'use strict';
angular.module('cardManagementModule').service('CardMetricsService',[function(){
var self=this;
self.calculateMetrics=function(card,spending){
if(!card)return null;
var utilizationRate=card.creditLimit>0?((card.outstandingAmount/card.creditLimit)*100).toFixed(2):0;
return{
utilizationRate:utilizationRate,
monthlySpend:spending?spending.monthlySpend:0,
availablePercentage:card.creditLimit>0?((card.availableCredit/card.creditLimit)*100).toFixed(2):0,
categoryBreakdown:spending?spending.categoryBreakdown:[]
};
};
}]);
})();