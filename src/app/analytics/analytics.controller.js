(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['AnalyticsService','DataAggregationService','$scope',function(AnalyticsService,DataAggregationService,$scope){
const vm=this;
vm.loading=true;
vm.error=null;
vm.monthlyTrends=[];
vm.cardWiseData=[];
vm.categoryWiseData=[];
vm.init=function(){
AnalyticsService.getSpendingData().then(function(transactions){
vm.monthlyTrends=DataAggregationService.aggregateByMonth(transactions);
vm.cardWiseData=DataAggregationService.aggregateByCard(transactions);
vm.categoryWiseData=DataAggregationService.aggregateByCategory(transactions);
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();