(function(){
'use strict';
angular.module('portfolioModule').controller('PortfolioController',['$scope','$interval','DashboardService','AuthService',function($scope,$interval,DashboardService,AuthService){
var vm=this;
vm.portfolioData=null;
vm.isLoading=true;
vm.errorMessage='';
vm.loadPortfolioData=function(){
vm.isLoading=true;
DashboardService.loadPortfolioData().then(function(data){
vm.portfolioData=data;
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load portfolio data. Please try again.';
vm.isLoading=false;
});
};
vm.init=function(){
if(!AuthService.isAuthenticated()){vm.errorMessage='Please log in to view portfolio.';vm.isLoading=false;return;}
vm.loadPortfolioData();
var refreshInterval=$interval(function(){
DashboardService.loadPortfolioData().then(function(data){
vm.portfolioData=data;
});
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
};
vm.init();
}]);
})();