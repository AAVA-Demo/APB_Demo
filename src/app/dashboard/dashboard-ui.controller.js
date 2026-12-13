(function(){
'use strict';
angular.module('dashboard.kpiMgmt',[]).controller('DashboardUIController',['DashboardService','CreditCardDataService','UserAuthenticationService','$scope','$interval',function(DashboardService,CreditCardDataService,UserAuthenticationService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.authenticated=false;
function init(){
UserAuthenticationService.authenticate()
.then(function(){
vm.authenticated=true;
loadKPIs();
},function(error){
vm.error='Authentication failed';
vm.loading=false;
});
}
function loadKPIs(){
vm.loading=true;
DashboardService.getKPIs()
.then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs';
vm.loading=false;
});
}
init();
var refreshInterval=$interval(function(){
if(vm.authenticated){loadKPIs();}
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();