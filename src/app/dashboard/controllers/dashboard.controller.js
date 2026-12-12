(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['CreditCardService','DataRefreshFactory','AuthService','$scope'];
function DashboardController(CreditCardService,DataRefreshFactory,AuthService,$scope){
var vm=this;
vm.loading=true;
vm.error=null;
vm.dashboardData=null;
vm.init=function(){
var userId=AuthService.getUserId();
vm.loadData(userId);
DataRefreshFactory.startAutoRefresh(function(){
vm.loadData(userId);
},300000);
};
vm.loadData=function(userId){
vm.loading=true;
vm.error=null;
CreditCardService.getConsolidatedData(userId).then(function(data){
vm.dashboardData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
$scope.$on('$destroy',function(){
DataRefreshFactory.stopAutoRefresh();
});
vm.init();
}
})();