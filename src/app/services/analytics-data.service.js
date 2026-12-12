(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsDataService',['$q','APIFactory',function($q,APIFactory){
const self=this;
self.getAnalytics=function(dateRange){
const params={start:dateRange.start,end:dateRange.end};
return APIFactory.get('/analytics/spending',params).then(function(response){
return{
monthlyTrends:response.monthlyTrends||[],
categoryBreakdown:response.categoryBreakdown||[],
totalTransactions:response.totalTransactions||0,
dateRange:dateRange
};
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();