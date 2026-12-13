(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController',['$scope','$interval','DashboardService','AuthFactory',function($scope,$interval,DashboardService,AuthFactory){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
function init(){
AuthFactory.validateAuth().then(function(authData){
vm.userId=authData.userId;
loadDashboard();
setupAutoRefresh();
},function(error){
vm.error='Authentication failed';
vm.loading=false;
});
}
function loadDashboard(){
vm.loading=true;
DashboardService.loadKPIs(vm.userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
function setupAutoRefresh(){
$interval(function(){
DashboardService.refreshKPIs().then(function(kpis){
vm.kpis=kpis;
});
},300000);
}
vm.refresh=function(){
loadDashboard();
};
init();
}]);
})();