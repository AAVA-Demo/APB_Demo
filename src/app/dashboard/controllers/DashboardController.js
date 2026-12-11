(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','DashboardService','CreditCardDataFactory','AuthService',function($scope,DashboardService,CreditCardDataFactory,AuthService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.kpiData=null;
vm.cards=[];
vm.init=function(){
AuthService.validateSession().then(function(){
const userId=AuthService.getUserId();
DashboardService.getKPIData(userId).then(function(data){
vm.kpiData=data;
vm.cards=data.cards||[];
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}).catch(function(){
vm.error='Session expired. Please login again.';
vm.loading=false;
});
};
vm.init();
}]);
})();