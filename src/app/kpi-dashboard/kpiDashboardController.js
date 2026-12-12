(function(){
'use strict';
angular.module('creditCardApp').controller('KpiDashboardController',['$scope','$interval','KpiService','AuthService',function($scope,$interval,KpiService,AuthService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.loadKPIs=function(){
AuthService.validateSession();
vm.loading=true;
vm.error=null;
KpiService.fetchKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs. Please try again.';
vm.loading=false;
});
};
vm.loadKPIs();
var refreshInterval=$interval(function(){
vm.loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();