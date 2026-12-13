(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['AnalyticsApiFactory','$q',function(AnalyticsApiFactory,$q){
var self=this;
self.getSpendingAnalytics=function(dateRange){
var params=dateRange||{start:new Date(new Date().setMonth(new Date().getMonth()-12)),end:new Date()};
return AnalyticsApiFactory.fetchAnalytics(params).then(function(data){
var totalSpend=data.categorySpending.reduce(function(sum,cat){return sum+cat.amount;},0);
data.categorySpending.forEach(function(cat){
cat.percentage=totalSpend>0?((cat.amount/totalSpend)*100).toFixed(2):0;
});
return data;
});
};
}]);
})();