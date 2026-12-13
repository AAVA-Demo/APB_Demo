(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',[function(){
this.computeInsights=function(transactions){
var insights={categoryBreakdown:[],monthlyTrends:[],totalSpend:0,transactionCount:transactions.length};
var categoryMap={};
transactions.forEach(function(t){
insights.totalSpend+=t.amount;
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
});
for(var cat in categoryMap){
categoryMap[cat].percentage=(categoryMap[cat].totalAmount/insights.totalSpend)*100;
insights.categoryBreakdown.push(categoryMap[cat]);
}
return insights;
};
}]);
})();