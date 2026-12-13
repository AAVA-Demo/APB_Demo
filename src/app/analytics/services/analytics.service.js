(function(){
'use strict';
angular.module('creditCard.analytics').service('AnalyticsService',['AnalyticsAPIFactory','$q',function(AnalyticsAPIFactory,$q){
var self=this;
self.getSpendingAnalytics=getSpendingAnalytics;
function getSpendingAnalytics(criteria){
return AnalyticsAPIFactory.fetchCategorySpending(criteria).then(function(response){
var rawData=response.data;
return processAnalyticsData(rawData);
});
}
function processAnalyticsData(data){
var totalSpend=data.totalSpend||0;
var categorySpending=data.categorySpending.map(function(cat){
return angular.extend({},cat,{percentage:totalSpend>0?(cat.totalSpend/totalSpend*100).toFixed(2):0});
});
return{userId:data.userId,categorySpending:categorySpending,monthlyTrends:data.monthlyTrends||[],dateRange:data.dateRange,totalSpend:totalSpend};
}
}]);
})();