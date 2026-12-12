(function(){
'use strict';
angular.module('analyticsModule')
.controller('analyticsController',['$scope','analyticsService',function($scope,analyticsService){
$scope.analyticsData={};
$scope.loading=true;
$scope.error=null;
$scope.filters={cardId:null,startDate:null,endDate:null};
$scope.loadAnalytics=function(){
$scope.loading=true;
$scope.error=null;
var dateRange={startDate:$scope.filters.startDate,endDate:$scope.filters.endDate};
analyticsService.loadAnalytics(dateRange,$scope.filters.cardId).then(function(data){
$scope.analyticsData=data;
$scope.loading=false;
},function(error){
$scope.error='Failed to load analytics data. Please try again.';
$scope.loading=false;
});
};
$scope.applyFilter=function(){
$scope.loadAnalytics();
};
$scope.loadAnalytics();
}]);
})();