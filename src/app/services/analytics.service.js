(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['AggregationService','CategoryService',function(AggregationService,CategoryService){
const self=this;
self.generateAnalytics=function(aggregatedData){
if(!aggregatedData||!Array.isArray(aggregatedData))return null;
const totalSpend=aggregatedData.reduce((sum,cat)=>sum+cat.totalAmount,0);
const transactionCount=aggregatedData.reduce((sum,cat)=>sum+cat.transactionCount,0);
const monthlyTrends=[];
return{categoryBreakdown:aggregatedData,monthlyTrends:monthlyTrends,totalSpend:totalSpend,transactionCount:transactionCount};
};
}]);
})();