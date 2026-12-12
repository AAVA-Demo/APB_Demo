(function(){
'use strict';
angular.module('dashboard.module')
.controller('dashboardController',['$scope','$interval','dashboardService','authService',function($scope,$interval,dashboardService,authService){
const userId=authService.getUserId();
$scope.kpiData=null;
$scope.loading=false;
const loadKPIs=function(){
$scope.loading=true;
dashboardService.getKPIs(userId).then(function(data){
$scope.kpiData=data;
$scope.loading=false;
});
};
loadKPIs();
const refreshInterval=$interval(function(){
loadKPIs();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();