(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('DashboardIntegrationService',DashboardIntegrationService);
DashboardIntegrationService.$inject=['AnalyticsService','$q'];
function DashboardIntegrationService(AnalyticsService,$q){
this.getKPIData=function(userId){
const deferred=$q.defer();
AnalyticsService.getSpendingAnalytics(userId,null).then(function(analytics){
const kpiData={totalSpend:analytics.totalSpend,topCategory:analytics.categoryBreakdown.length>0?analytics.categoryBreakdown[0].categoryName:'N/A'};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}
})();