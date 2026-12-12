(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['SpendingAggregationService','CategoryService','$scope',function(SpendingAggregationService,CategoryService,$scope){
const vm=this;
vm.loading=true;
vm.analytics=null;
vm.userId='user123';
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-6)),endDate:new Date()};
vm.init=function(){
loadAnalytics();
};
function loadAnalytics(){
vm.loading=true;
SpendingAggregationService.getAnalytics(vm.userId,vm.dateRange).then(function(analytics){
vm.analytics=analytics;
vm.loading=false;
$scope.$broadcast('analyticsLoaded',analytics);
},function(error){
console.error('Error loading analytics:',error);
vm.loading=false;
});
}
vm.init();
}]);
})();