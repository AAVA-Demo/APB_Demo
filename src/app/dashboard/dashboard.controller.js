(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
var vm=this;
vm.kpis={};
vm.loading=true;
var loadKPIs=function(){
DashboardService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
});
};
loadKPIs();
var refreshInterval=$interval(loadKPIs,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();