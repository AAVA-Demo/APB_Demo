(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,$filter,AnalyticsService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.filter={};
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(vm.filter).then(function(data){
vm.categoryData=data.categoryData;
vm.trendData=data.trendData;
vm.loading=false;
if(!$scope.$$phase){$scope.$apply();}
}).catch(function(err){
console.error('Error loading analytics:',err);
vm.loading=false;
if(!$scope.$$phase){$scope.$apply();}
});
};
vm.applyFilter=function(){
vm.loadAnalytics();
};
vm.loadAnalytics();
}]);
})();