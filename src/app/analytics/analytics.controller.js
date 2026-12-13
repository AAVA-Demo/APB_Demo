(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['AnalyticsService','CategoryClassificationService',function(AnalyticsService,CategoryClassificationService){
const vm=this;
vm.analytics=null;
vm.monthlyTrends=null;
vm.categoryBreakdown=null;
vm.loading=true;
vm.error=null;
vm.categories=CategoryClassificationService.getCategories();
function init(){
vm.loading=true;
AnalyticsService.getSpendingData('user_123',12).then(function(data){
vm.analytics=data.analytics;
vm.monthlyTrends=data.monthlyTrends;
vm.categoryBreakdown=data.categoryBreakdown;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
init();
}]);
})();