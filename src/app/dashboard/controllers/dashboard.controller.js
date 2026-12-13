(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','KPIService',function($scope,$interval,KPIService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
const loadKPIs=function(){
KPIService.getKPIs().then(kpis=>{
vm.kpis=kpis;
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Failed to load KPIs';
vm.loading=false;
console.error(err);
$scope.$apply();
});
};
loadKPIs();
const refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();