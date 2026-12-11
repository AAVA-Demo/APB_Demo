(function(){
'use strict';
angular.module('dashboard.module').controller('dashboardController',['$scope','$interval','kpiService',function($scope,$interval,kpiService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
var refreshInterval;
function loadKPIData(forceRefresh){
vm.loading=true;
vm.error=null;
kpiService.getKPISummary(forceRefresh).then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;
});
}
vm.refresh=function(){
loadKPIData(true);
};
loadKPIData(false);
refreshInterval=$interval(function(){
loadKPIData(true);
},120000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();