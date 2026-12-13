(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['DataAggregationService',function(DataAggregationService){
this.computeCategoryInsights=function(transactions){
var catSummary=DataAggregationService.aggregateByCategory(transactions);
var total=_.sumBy(catSummary,'totalAmount');
return catSummary.map(function(c){
c.percentage=total>0?((c.totalAmount/total)*100).toFixed(2):0;
return c;
});
};
this.computeCardWiseSpend=function(transactions){
var grouped=_.groupBy(transactions,'cardId');
var result=[];
angular.forEach(grouped,function(txns,cardId){
var catBreakdown=DataAggregationService.aggregateByCategory(txns);
result.push({cardId:cardId,cardName:txns[0].cardName||'Unknown',categoryBreakdown:catBreakdown});
});
return result;
};
this.computeMonthlyTrends=function(transactions){
return DataAggregationService.aggregateByMonth(transactions);
};
}]);
})();