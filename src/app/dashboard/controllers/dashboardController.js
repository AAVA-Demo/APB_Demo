(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','DashboardService',function($scope,DashboardService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
DashboardService.loadKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.init();
}]);
})();