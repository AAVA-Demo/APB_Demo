(function(){
'use strict';
angular.module('trends.module').controller('spendTrendsController',['trendAnalyticsService','$scope','$filter',function(trendAnalyticsService,$scope,$filter){
const vm=this;
vm.trendData=null;
vm.cardComparison=null;
vm.loading=true;
vm.error=null;
vm.startDate='2023-01-01';
vm.endDate='2023-12-31';
vm.cardFilter=null;
vm.loadTrends=function(){
vm.loading=true;
trendAnalyticsService.getMonthlyTrends('user123',vm.startDate,vm.endDate,vm.cardFilter).then(function(data){
vm.trendData=data;
vm.loading=false;
$scope.$broadcast('trendDataUpdated',data);
},function(error){
vm.error='Failed to load trend data';
vm.loading=false;
});
};
vm.loadCardComparison=function(){
trendAnalyticsService.getCardComparison('user123',vm.startDate,vm.endDate).then(function(data){
vm.cardComparison=data;
$scope.$broadcast('cardComparisonUpdated',data);
},function(error){
console.error('Failed to load card comparison',error);
});
};
vm.loadTrends();
vm.loadCardComparison();
}]);
})();