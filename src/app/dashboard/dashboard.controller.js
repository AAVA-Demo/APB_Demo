(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['DashboardService','AuthService','$scope','$interval',function(DashboardService,AuthService,$scope,$interval){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
const userId='user123';
let refreshInterval;
const loadKPIs=function(){
vm.loading=true;
AuthService.validateToken().then(function(){
return DashboardService.fetchKPIs(userId);
}).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load KPIs';
vm.loading=false;
$scope.$apply();
});
};
loadKPIs();
refreshInterval=$interval(function(){
loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();