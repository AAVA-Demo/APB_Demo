(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['DashboardService','$scope'];
function DashboardController(DashboardService,$scope){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
DashboardService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.init();
}
})();