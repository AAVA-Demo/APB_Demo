(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsDashboardController',['$scope','$filter','AnalyticsService','NotificationService',function($scope,$filter,AnalyticsService,NotificationService){
const vm=this;
vm.analyticsSummary=null;
vm.loading=true;
vm.selectedCardId=null;
vm.dateRange={start:new Date(new Date().setMonth(new Date().getMonth()-12)),end:new Date()};
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(vm.dateRange,vm.selectedCardId).then(function(summary){
vm.analyticsSummary=summary;
vm.loading=false;
NotificationService.success('Analytics loaded successfully');
}).catch(function(error){
vm.loading=false;
NotificationService.error('Failed to load analytics');
console.error('Analytics load error:',error);
});
};
vm.onCategorySelected=function(category){
NotificationService.info('Category selected: '+category);
};
vm.loadAnalytics();
$scope.$on('cardSelected',function(event,data){
vm.selectedCardId=data.cardId;
vm.loadAnalytics();
});
}]);
})();