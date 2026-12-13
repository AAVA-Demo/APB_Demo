(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','DashboardService',function($scope,DashboardService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
DashboardService.getKPIs().then(function(data){
vm.kpis=data;
$scope.kpis=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.refresh=function(){
vm.loading=true;
vm.init();
};
vm.init();
}]);
})();