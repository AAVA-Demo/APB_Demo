(function(){
'use strict';
angular.module('creditCardApp')
.controller('DashboardController',['DashboardService','$scope',function(DashboardService,$scope){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
DashboardService.loadDashboardData().then(function(data){
vm.kpis=data.kpis;
vm.cards=data.cards;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.init();
}]);
})();