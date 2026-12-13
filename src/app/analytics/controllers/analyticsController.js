(function(){
'use strict';
angular.module('analytics').controller('analyticsController',['$scope','analyticsService',function($scope,analyticsService){
const vm=this;
$scope.analyticsSummary=null;
$scope.loading=true;
$scope.error=null;
$scope.selectedPeriod='12months';
const userId='user123';
function loadAnalytics(){
$scope.loading=true;
analyticsService.getSpendingAnalytics(userId,$scope.selectedPeriod).then(function(data){
$scope.analyticsSummary=data;
$scope.loading=false;
$scope.error=null;
},function(error){
$scope.error='Failed to load analytics data. Please try again.';
$scope.loading=false;
});
}
$scope.changePeriod=function(period){
$scope.selectedPeriod=period;
loadAnalytics();
};
loadAnalytics();
}]);
})();