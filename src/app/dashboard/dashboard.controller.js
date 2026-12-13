(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','KPIService',function($scope,$interval,KPIService){
var vm=this;
vm.kpis={};
vm.isLoading=true;
vm.error=null;
vm.lastRefreshTime=null;
var refreshInterval=null;
vm.$onInit=function(){
loadKPIs();
startAutoRefresh();
};
function loadKPIs(){
vm.isLoading=true;
KPIService.getKPIs().then(function(data){
vm.kpis=data;
vm.lastRefreshTime=new Date();
vm.isLoading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.isLoading=false;
});
}
function startAutoRefresh(){
refreshInterval=KPIService.startAutoRefresh(function(data){
vm.kpis=data;
vm.lastRefreshTime=new Date();
},30000);
}
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
vm.refresh=function(){
loadKPIs();
};
}]);
})();