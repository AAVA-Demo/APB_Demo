(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','CreditCardService',function($scope,CreditCardService){
var vm=this;
vm.loading=true;
vm.error=null;
vm.kpiData=null;
vm.init=function(){
CreditCardService.getKPIData().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
console.error('Dashboard error:',error);
});
};
vm.refreshData=function(){
vm.loading=true;
vm.error=null;
vm.init();
};
vm.init();
}]);
})();