(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService','$scope','$routeParams',function(AnalyticsService,$scope,$routeParams){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.cardId=$routeParams.cardId||null;
vm.dateRange={startDate:'',endDate:''};
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(vm.cardId,vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load analytics';
vm.loading=false;
$scope.$apply();
});
};
vm.loadAnalytics();
}]);
})();